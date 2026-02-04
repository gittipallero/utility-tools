import { useState, useMemo, useCallback } from 'react';
import type { ConversionMode, FileInfo } from '../../../services/base64Converter/types';
import {
  encodeToBase64,
  decodeFromBase64,
  encodeFileToBase64,
  formatFileSize,
} from '../../../services/base64Converter/base64Converter';
import { OptionsPanel } from './components/OptionsPanel';
import { TextInput } from './components/TextInput';
import { FileUpload } from './components/FileUpload';
import styles from './Base64Converter.module.css';

const SIZE_WARNING_THRESHOLD = 10 * 1024 * 1024; // 10MB

/**
 * Base64 Converter - Bi-directional Base64 encoding and decoding utility.
 * Supports URL-safe variant, line wrapping, and file upload.
 */
export function Base64Converter() {
  // State
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<ConversionMode>('encode');
  const [urlSafe, setUrlSafe] = useState(false);
  const [lineWrap, setLineWrap] = useState(false);
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);

  // Derive output from input
  const result = useMemo(() => {
    if (!input.trim()) {
      return { success: true, output: '', error: undefined };
    }

    if (mode === 'encode') {
      return encodeToBase64(input, { urlSafe, lineWrap });
    } else {
      return decodeFromBase64(input, { urlSafe });
    }
  }, [input, mode, urlSafe, lineWrap]);

  // Handle mode change - clear input and file
  const handleModeChange = useCallback((newMode: ConversionMode) => {
    setMode(newMode);
    setInput('');
    setFileInfo(null);
  }, []);

  // Handle file selection
  const handleFileSelect = useCallback(
    async (file: File) => {
      setIsProcessingFile(true);
      setFileInfo({
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        sizeFormatted: formatFileSize(file.size),
      });

      const result = await encodeFileToBase64(file, { urlSafe, lineWrap });

      if (result.success) {
        setInput(result.output);
      }

      setIsProcessingFile(false);
    },
    [urlSafe, lineWrap]
  );

  // Handle file clear
  const handleFileClear = useCallback(() => {
    setFileInfo(null);
    setInput('');
  }, []);

  // Handle copy to clipboard
  const handleCopy = useCallback(async () => {
    if (!result.output) return;

    try {
      await navigator.clipboard.writeText(result.output);
      setCopyFeedback('Copied!');
      setTimeout(() => setCopyFeedback(null), 2000);
    } catch {
      setCopyFeedback('Failed to copy');
      setTimeout(() => setCopyFeedback(null), 2000);
    }
  }, [result.output]);

  // Placeholder text based on mode
  const inputPlaceholder =
    mode === 'encode'
      ? 'Enter text to encode...\n\nExample: Hello, World!'
      : 'Paste Base64 to decode...\n\nExample: SGVsbG8sIFdvcmxkIQ==';

  const outputPlaceholder =
    mode === 'encode' ? 'Base64 output will appear here...' : 'Decoded text will appear here...';

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Base64 Converter</h2>
      <p className={styles.description}>
        Encode text to Base64 or decode Base64 back to text. Supports UTF-8, URL-safe variant, and
        line wrapping.
      </p>

      <OptionsPanel
        mode={mode}
        urlSafe={urlSafe}
        lineWrap={lineWrap}
        onModeChange={handleModeChange}
        onUrlSafeChange={setUrlSafe}
        onLineWrapChange={setLineWrap}
      />

      {mode === 'encode' && (
        <FileUpload
          onFileSelect={handleFileSelect}
          fileInfo={fileInfo}
          onClear={handleFileClear}
          showSizeWarning={fileInfo !== null && fileInfo.size > SIZE_WARNING_THRESHOLD}
        />
      )}

      <div className={styles.converterGrid}>
        <TextInput
          label={mode === 'encode' ? 'Input Text' : 'Base64 Input'}
          value={input}
          placeholder={inputPlaceholder}
          onChange={setInput}
          error={mode === 'decode' && result.error ? result.error : null}
        />

        <TextInput
          label={mode === 'encode' ? 'Base64 Output' : 'Decoded Text'}
          value={isProcessingFile ? 'Processing file...' : result.success ? result.output : ''}
          placeholder={outputPlaceholder}
          readOnly
          showCopyButton
          onCopy={handleCopy}
        />
      </div>

      {copyFeedback && <div className={styles.copyFeedback}>{copyFeedback}</div>}
    </div>
  );
}
