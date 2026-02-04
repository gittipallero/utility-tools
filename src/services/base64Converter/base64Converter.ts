/**
 * Base64 Converter Service
 *
 * Pure functions for encoding and decoding Base64 with UTF-8 support.
 * Supports URL-safe variant, line wrapping, and file encoding.
 */

import type {
  EncodeOptions,
  DecodeOptions,
  EncodeResult,
  DecodeResult,
  FileInfo,
  FileEncodeResult,
  ValidationResult,
} from './types';

// ============================================================================
// UTF-8 Conversion Helpers
// ============================================================================

/**
 * Converts a string to UTF-8 bytes.
 */
export function stringToUtf8Bytes(input: string): Uint8Array {
  return new TextEncoder().encode(input);
}

/**
 * Converts UTF-8 bytes to a string.
 */
export function utf8BytesToString(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes);
}

// ============================================================================
// URL-Safe Conversion
// ============================================================================

/**
 * Converts standard Base64 to URL-safe Base64.
 * Replaces + with -, / with _, and removes padding.
 */
export function toUrlSafe(base64: string): string {
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Converts URL-safe Base64 to standard Base64.
 * Replaces - with +, _ with /, and restores padding.
 */
export function fromUrlSafe(urlSafeBase64: string): string {
  let base64 = urlSafeBase64.replace(/-/g, '+').replace(/_/g, '/');
  // Add padding if needed
  while (base64.length % 4 !== 0) {
    base64 += '=';
  }
  return base64;
}

// ============================================================================
// Line Wrapping
// ============================================================================

/**
 * Wraps Base64 output at specified line length (default 76 for MIME).
 */
export function wrapLines(base64: string, lineLength = 76): string {
  const lines: string[] = [];
  for (let i = 0; i < base64.length; i += lineLength) {
    lines.push(base64.slice(i, i + lineLength));
  }
  return lines.join('\n');
}

/**
 * Removes all line breaks from Base64 input.
 */
export function unwrapLines(wrappedBase64: string): string {
  return wrappedBase64.replace(/[\r\n]/g, '');
}

// ============================================================================
// Validation
// ============================================================================

/**
 * Validates Base64 input string.
 */
export function validateBase64(input: string): ValidationResult {
  if (!input.trim()) {
    return { valid: true }; // Empty is valid (no output)
  }

  // Remove whitespace for validation
  const cleaned = input.replace(/\s/g, '');

  // Check for valid Base64 characters (standard + URL-safe)
  const base64Regex = /^[A-Za-z0-9+/\-_=]*$/;
  if (!base64Regex.test(cleaned)) {
    return { valid: false, error: 'Input contains invalid Base64 characters' };
  }

  return { valid: true };
}

// ============================================================================
// File Size Formatting
// ============================================================================

/**
 * Formats file size in bytes to human-readable string.
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ============================================================================
// Core Encoding/Decoding
// ============================================================================

/**
 * Encodes a string to Base64 with UTF-8 support.
 */
export function encodeToBase64(
  input: string,
  options: EncodeOptions = {}
): EncodeResult {
  try {
    if (!input) {
      return { success: true, output: '' };
    }

    // Convert string to UTF-8 bytes, then to binary string for btoa
    const bytes = stringToUtf8Bytes(input);
    const binary = String.fromCharCode(...bytes);
    let base64 = btoa(binary);

    // Apply URL-safe conversion if requested
    if (options.urlSafe) {
      base64 = toUrlSafe(base64);
    }

    // Apply line wrapping if requested
    if (options.lineWrap) {
      base64 = wrapLines(base64);
    }

    return { success: true, output: base64 };
  } catch (error) {
    return {
      success: false,
      output: '',
      error: error instanceof Error ? error.message : 'Failed to encode',
    };
  }
}

/**
 * Decodes Base64 to a string with UTF-8 support.
 */
export function decodeFromBase64(
  input: string,
  options: DecodeOptions = {}
): DecodeResult {
  try {
    if (!input.trim()) {
      return { success: true, output: '' };
    }

    // Remove whitespace and line breaks
    let base64 = unwrapLines(input.trim());

    // Convert from URL-safe if requested
    if (options.urlSafe) {
      base64 = fromUrlSafe(base64);
    }

    // Validate the input
    const validation = validateBase64(base64);
    if (!validation.valid) {
      return { success: false, output: '', error: validation.error };
    }

    // Decode Base64 to binary string, then to UTF-8 bytes
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const output = utf8BytesToString(bytes);

    return { success: true, output };
  } catch (error) {
    return {
      success: false,
      output: '',
      error:
        error instanceof Error
          ? error.message
          : 'Failed to decode Base64 input',
    };
  }
}

// ============================================================================
// File Encoding
// ============================================================================

/**
 * Encodes a file to Base64.
 */
export async function encodeFileToBase64(
  file: File,
  options: EncodeOptions = {}
): Promise<FileEncodeResult> {
  const fileInfo: FileInfo = {
    name: file.name,
    size: file.size,
    type: file.type || 'application/octet-stream',
    sizeFormatted: formatFileSize(file.size),
  };

  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const bytes = new Uint8Array(reader.result as ArrayBuffer);
        const binary = String.fromCharCode(...bytes);
        let base64 = btoa(binary);

        // Apply URL-safe conversion if requested
        if (options.urlSafe) {
          base64 = toUrlSafe(base64);
        }

        // Apply line wrapping if requested
        if (options.lineWrap) {
          base64 = wrapLines(base64);
        }

        resolve({ success: true, output: base64, fileInfo });
      } catch (error) {
        resolve({
          success: false,
          output: '',
          fileInfo,
          error:
            error instanceof Error ? error.message : 'Failed to encode file',
        });
      }
    };

    reader.onerror = () => {
      resolve({
        success: false,
        output: '',
        fileInfo,
        error: 'Failed to read file',
      });
    };

    reader.readAsArrayBuffer(file);
  });
}
