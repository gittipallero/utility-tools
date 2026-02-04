/**
 * FileUpload Component
 * Drag-and-drop file upload zone for encoding files to Base64.
 */

import { useState, useRef, useCallback } from 'react';
import type { FileInfo } from '../../../../services/base64Converter/types';
import styles from './FileUpload.module.css';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  fileInfo: FileInfo | null;
  onClear: () => void;
  showSizeWarning?: boolean;
}

const SIZE_WARNING_THRESHOLD = 10 * 1024 * 1024; // 10MB

export function FileUpload({
  onFileSelect,
  fileInfo,
  onClear,
  showSizeWarning = false,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        onFileSelect(files[0]);
      }
    },
    [onFileSelect]
  );

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        onFileSelect(files[0]);
      }
    },
    [onFileSelect]
  );

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onClear();
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    },
    [onClear]
  );

  return (
    <div className={styles.container}>
      <div
        className={`${styles.dropZone} ${isDragging ? styles.dragging : ''} ${fileInfo ? styles.hasFile : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="Upload file for Base64 encoding"
      >
        <input
          ref={fileInputRef}
          type="file"
          className={styles.fileInput}
          onChange={handleFileInputChange}
          accept="*/*"
        />

        {fileInfo ? (
          <div className={styles.fileInfo}>
            <span className={styles.fileName}>{fileInfo.name}</span>
            <span className={styles.fileSize}>{fileInfo.sizeFormatted}</span>
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              aria-label="Clear selected file"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.icon}>📁</span>
            <span className={styles.text}>
              Drag & drop a file here, or click to select
            </span>
          </div>
        )}
      </div>

      {showSizeWarning && fileInfo && fileInfo.size > SIZE_WARNING_THRESHOLD && (
        <div className={styles.warning}>
          ⚠️ Large file ({fileInfo.sizeFormatted}). Encoding may take a moment.
        </div>
      )}
    </div>
  );
}
