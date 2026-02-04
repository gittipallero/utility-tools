import { describe, it, expect } from 'vitest';
import {
  encodeToBase64,
  decodeFromBase64,
  stringToUtf8Bytes,
  utf8BytesToString,
  toUrlSafe,
  fromUrlSafe,
  wrapLines,
  unwrapLines,
  validateBase64,
  formatFileSize,
} from './base64Converter';

describe('Base64 Converter', () => {
  describe('encodeToBase64', () => {
    it('should encode simple ASCII text', () => {
      const result = encodeToBase64('Hello, World!');
      expect(result.success).toBe(true);
      expect(result.output).toBe('SGVsbG8sIFdvcmxkIQ==');
    });

    it('should encode "Test" correctly', () => {
      const result = encodeToBase64('Test');
      expect(result.success).toBe(true);
      expect(result.output).toBe('VGVzdA==');
    });

    it('should return empty string for empty input', () => {
      const result = encodeToBase64('');
      expect(result.success).toBe(true);
      expect(result.output).toBe('');
    });

    it('should encode Unicode text (Japanese)', () => {
      const result = encodeToBase64('こんにちは');
      expect(result.success).toBe(true);
      expect(result.output).toBe('44GT44KT44Gr44Gh44Gv');
    });

    it('should encode emoji', () => {
      const result = encodeToBase64('🎉');
      expect(result.success).toBe(true);
      expect(result.output).toBe('8J+OiQ==');
    });

    it('should encode special characters (Ñoño)', () => {
      const result = encodeToBase64('Ñoño');
      expect(result.success).toBe(true);
      // UTF-8 encoding of Ñ (C391) o (6F) ñ (C3B1) o (6F)
      expect(result.output).toBe('w5Fvw7Fv');
    });
  });

  describe('decodeFromBase64', () => {
    it('should decode simple ASCII Base64', () => {
      const result = decodeFromBase64('SGVsbG8sIFdvcmxkIQ==');
      expect(result.success).toBe(true);
      expect(result.output).toBe('Hello, World!');
    });

    it('should decode "VGVzdA==" to "Test"', () => {
      const result = decodeFromBase64('VGVzdA==');
      expect(result.success).toBe(true);
      expect(result.output).toBe('Test');
    });

    it('should return empty string for empty input', () => {
      const result = decodeFromBase64('');
      expect(result.success).toBe(true);
      expect(result.output).toBe('');
    });

    it('should decode Unicode text (Japanese)', () => {
      const result = decodeFromBase64('44GT44KT44Gr44Gh44Gv');
      expect(result.success).toBe(true);
      expect(result.output).toBe('こんにちは');
    });

    it('should decode emoji', () => {
      const result = decodeFromBase64('8J+OiQ==');
      expect(result.success).toBe(true);
      expect(result.output).toBe('🎉');
    });

    it('should handle whitespace in input', () => {
      const result = decodeFromBase64('  SGVsbG8sIFdvcmxkIQ==  ');
      expect(result.success).toBe(true);
      expect(result.output).toBe('Hello, World!');
    });

    it('should handle line breaks in input', () => {
      const result = decodeFromBase64('SGVsbG8s\nIFdvcmxkIQ==');
      expect(result.success).toBe(true);
      expect(result.output).toBe('Hello, World!');
    });
  });

  describe('roundtrip encoding/decoding', () => {
    it('should roundtrip ASCII text', () => {
      const original = 'Hello, World!';
      const encoded = encodeToBase64(original);
      const decoded = decodeFromBase64(encoded.output);
      expect(decoded.output).toBe(original);
    });

    it('should roundtrip Unicode text', () => {
      const original = '你好世界 🌍 مرحبا';
      const encoded = encodeToBase64(original);
      const decoded = decodeFromBase64(encoded.output);
      expect(decoded.output).toBe(original);
    });
  });

  describe('URL-safe encoding', () => {
    it('should convert standard to URL-safe', () => {
      // Standard Base64 with + and /
      expect(toUrlSafe('a+b/c==')).toBe('a-b_c');
    });

    it('should convert URL-safe to standard', () => {
      expect(fromUrlSafe('a-b_c')).toBe('a+b/c=');
    });

    it('should encode with URL-safe option', () => {
      const result = encodeToBase64('test>data', { urlSafe: true });
      expect(result.success).toBe(true);
      expect(result.output).not.toContain('+');
      expect(result.output).not.toContain('/');
      expect(result.output).not.toContain('=');
    });

    it('should decode URL-safe input', () => {
      const encoded = encodeToBase64('test>data', { urlSafe: true });
      const decoded = decodeFromBase64(encoded.output, { urlSafe: true });
      expect(decoded.success).toBe(true);
      expect(decoded.output).toBe('test>data');
    });
  });

  describe('line wrapping', () => {
    it('should wrap lines at 76 characters', () => {
      const longString = 'a'.repeat(100);
      const wrapped = wrapLines(longString);
      const lines = wrapped.split('\n');
      expect(lines[0].length).toBe(76);
      expect(lines[1].length).toBe(24);
    });

    it('should unwrap lines', () => {
      const wrapped = 'SGVsbG8s\nIFdvcmxkIQ==';
      expect(unwrapLines(wrapped)).toBe('SGVsbG8sIFdvcmxkIQ==');
    });

    it('should encode with line wrap option', () => {
      const longInput = 'a'.repeat(100);
      const result = encodeToBase64(longInput, { lineWrap: true });
      expect(result.success).toBe(true);
      expect(result.output).toContain('\n');
    });
  });

  describe('validation', () => {
    it('should validate correct Base64', () => {
      expect(validateBase64('SGVsbG8=').valid).toBe(true);
    });

    it('should validate empty string as valid', () => {
      expect(validateBase64('').valid).toBe(true);
    });

    it('should reject invalid characters', () => {
      const result = validateBase64('Hello!@#');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Input contains invalid Base64 characters');
    });

    it('should accept URL-safe characters', () => {
      expect(validateBase64('a-b_c').valid).toBe(true);
    });
  });

  describe('UTF-8 conversion', () => {
    it('should convert string to UTF-8 bytes', () => {
      const bytes = stringToUtf8Bytes('A');
      expect(bytes.length).toBe(1);
      expect(bytes[0]).toBe(65);
    });

    it('should convert UTF-8 bytes to string', () => {
      const bytes = new Uint8Array([72, 101, 108, 108, 111]);
      expect(utf8BytesToString(bytes)).toBe('Hello');
    });

    it('should handle multi-byte characters', () => {
      const original = '日本語';
      const bytes = stringToUtf8Bytes(original);
      const result = utf8BytesToString(bytes);
      expect(result).toBe(original);
    });
  });

  describe('formatFileSize', () => {
    it('should format bytes', () => {
      expect(formatFileSize(500)).toBe('500 Bytes');
    });

    it('should format KB', () => {
      expect(formatFileSize(1024)).toBe('1 KB');
    });

    it('should format MB', () => {
      expect(formatFileSize(1048576)).toBe('1 MB');
    });

    it('should format with decimals', () => {
      expect(formatFileSize(1536)).toBe('1.5 KB');
    });

    it('should handle zero', () => {
      expect(formatFileSize(0)).toBe('0 Bytes');
    });
  });
});
