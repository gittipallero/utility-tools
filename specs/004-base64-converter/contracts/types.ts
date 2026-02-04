/**
 * Type Contracts: Base64 Converter
 *
 * Feature: 004-base64-converter
 * Date: 2026-02-04
 *
 * These types define the contract between the UI components and the service layer.
 * They should be copied to src/services/base64Converter/types.ts during implementation.
 */

// ============================================================================
// Enums and Literal Types
// ============================================================================

/**
 * The current operation mode of the converter.
 */
export type ConversionMode = 'encode' | 'decode';

/**
 * The Base64 alphabet variant in use.
 */
export type EncodingVariant = 'standard' | 'url-safe';

// ============================================================================
// Service Layer Types
// ============================================================================

/**
 * Options for encoding text to Base64.
 */
export interface EncodeOptions {
  /** Use URL-safe alphabet (- instead of +, _ instead of /, no padding) */
  urlSafe?: boolean;
  /** Wrap output at 76 characters per line (MIME format) */
  lineWrap?: boolean;
}

/**
 * Options for decoding Base64 to text.
 */
export interface DecodeOptions {
  /** Expect URL-safe alphabet input */
  urlSafe?: boolean;
}

/**
 * Result of an encoding operation.
 */
export interface EncodeResult {
  /** Whether the encoding operation succeeded */
  success: boolean;
  /** The Base64 encoded output (empty string if failed) */
  output: string;
  /** Error message if the operation failed */
  error?: string;
}

/**
 * Result of a decoding operation.
 */
export interface DecodeResult {
  /** Whether the decoding operation succeeded */
  success: boolean;
  /** The decoded plain text output (empty string if failed) */
  output: string;
  /** Error message if the operation failed */
  error?: string;
}

/**
 * Metadata about an uploaded file.
 */
export interface FileInfo {
  /** Original filename */
  name: string;
  /** File size in bytes */
  size: number;
  /** MIME type (if available) */
  type: string;
  /** Human-readable file size (e.g., "2.5 MB") */
  sizeFormatted: string;
}

/**
 * Result of encoding a file to Base64.
 */
export interface FileEncodeResult {
  /** Whether the encoding operation succeeded */
  success: boolean;
  /** The Base64 encoded file content */
  output: string;
  /** Metadata about the encoded file */
  fileInfo: FileInfo;
  /** Error message if the operation failed */
  error?: string;
}

/**
 * Result of validating Base64 input.
 */
export interface ValidationResult {
  /** Whether the input is valid Base64 */
  valid: boolean;
  /** Error message if the input is invalid */
  error?: string;
}

// ============================================================================
// UI Component Types
// ============================================================================

/**
 * Props for the OptionsPanel component.
 */
export interface OptionsPanelProps {
  /** Current conversion mode */
  mode: ConversionMode;
  /** Whether URL-safe encoding is enabled */
  urlSafe: boolean;
  /** Whether line wrapping is enabled */
  lineWrap: boolean;
  /** Callback when mode changes */
  onModeChange: (mode: ConversionMode) => void;
  /** Callback when URL-safe toggle changes */
  onUrlSafeChange: (urlSafe: boolean) => void;
  /** Callback when line-wrap toggle changes */
  onLineWrapChange: (lineWrap: boolean) => void;
}

/**
 * Props for the TextInput component.
 */
export interface TextInputProps {
  /** Current input value */
  value: string;
  /** Placeholder text */
  placeholder: string;
  /** Whether the input is read-only (for output display) */
  readOnly?: boolean;
  /** Current error message (if any) */
  error?: string | null;
  /** Callback when input value changes */
  onChange?: (value: string) => void;
  /** Callback when copy button is clicked */
  onCopy?: () => void;
  /** Whether to show copy button */
  showCopyButton?: boolean;
  /** Label for the input area */
  label: string;
}

/**
 * Props for the FileUpload component.
 */
export interface FileUploadProps {
  /** Callback when a file is selected or dropped */
  onFileSelect: (file: File) => void;
  /** Current file info (if a file is selected) */
  fileInfo: FileInfo | null;
  /** Callback to clear the current file */
  onClear: () => void;
  /** Whether a file size warning should be shown */
  showSizeWarning?: boolean;
}

// ============================================================================
// Service Function Signatures (for reference)
// ============================================================================

/**
 * Service function signatures for implementation reference.
 * These are not exported types, just documentation.
 *
 * encodeToBase64(input: string, options?: EncodeOptions): EncodeResult
 * decodeFromBase64(input: string, options?: DecodeOptions): DecodeResult
 * encodeFileToBase64(file: File): Promise<FileEncodeResult>
 * validateBase64(input: string): ValidationResult
 * toUrlSafe(base64: string): string
 * fromUrlSafe(urlSafeBase64: string): string
 * wrapLines(base64: string, lineLength?: number): string
 * unwrapLines(wrappedBase64: string): string
 * formatFileSize(bytes: number): string
 */
