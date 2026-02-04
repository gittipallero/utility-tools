/**
 * Type definitions for Base64 Converter service.
 *
 * Feature: 004-base64-converter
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
