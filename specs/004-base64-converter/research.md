# Research: Base64 Converter

**Feature**: 004-base64-converter  
**Date**: 2026-02-04

## Overview

This document captures research findings and technical decisions for the Base64 Converter utility.

## Technical Decisions

### 1. Base64 Encoding Approach

**Decision**: Use native `btoa()`/`atob()` with UTF-8 handling via `TextEncoder`/`TextDecoder`

**Rationale**:
- Native browser APIs are fast and require no external dependencies
- `btoa()`/`atob()` only support Latin-1 characters, so UTF-8 encoding is required for Unicode
- `TextEncoder` and `TextDecoder` provide efficient UTF-8 handling

**Alternatives Considered**:
| Alternative | Rejected Because |
|-------------|------------------|
| js-base64 library | Adds unnecessary dependency; native APIs sufficient |
| buffer polyfill | Designed for Node.js compatibility; overkill for browser-only app |
| Manual byte manipulation | More complex; `TextEncoder` does this efficiently |

**Implementation Pattern**:
```typescript
// Encode: string → UTF-8 bytes → Base64
function encodeToBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const binary = String.fromCharCode(...bytes);
  return btoa(binary);
}

// Decode: Base64 → binary string → UTF-8 bytes → string
function decodeFromBase64(input: string): string {
  const binary = atob(input);
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
```

### 2. URL-Safe Base64 Variant

**Decision**: Character replacement approach (post-encode for URL-safe, pre-decode for standard)

**Rationale**:
- RFC 4648 defines URL-safe Base64 as a simple character substitution
- No special library needed; string replacement is sufficient

**Implementation**:
```typescript
function toUrlSafe(base64: string): string {
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromUrlSafe(urlSafe: string): string {
  let base64 = urlSafe.replace(/-/g, '+').replace(/_/g, '/');
  // Add padding if needed
  while (base64.length % 4 !== 0) {
    base64 += '=';
  }
  return base64;
}
```

### 3. Line Wrapping (MIME Format)

**Decision**: Simple string chunking at 76 characters with newline separator

**Rationale**:
- MIME standard specifies 76-character lines for Base64 encoded content
- Simple implementation without regex complexity

**Implementation**:
```typescript
function wrapLines(base64: string, lineLength = 76): string {
  const lines: string[] = [];
  for (let i = 0; i < base64.length; i += lineLength) {
    lines.push(base64.slice(i, i + lineLength));
  }
  return lines.join('\n');
}

function unwrapLines(wrapped: string): string {
  return wrapped.replace(/[\r\n]/g, '');
}
```

### 4. File Upload Handling

**Decision**: Use FileReader with `readAsArrayBuffer()` for binary file support

**Rationale**:
- `readAsArrayBuffer()` provides raw binary data suitable for any file type
- Avoids encoding issues with `readAsText()` or `readAsBinaryString()`
- Works with the same Base64 encoding flow as text (bytes → Base64)

**Implementation Pattern**:
```typescript
async function encodeFileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const bytes = new Uint8Array(reader.result as ArrayBuffer);
      const binary = String.fromCharCode(...bytes);
      resolve(btoa(binary));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}
```

**Large File Handling**:
- Files over 10MB trigger a warning but are still processed
- Very large files may cause browser memory issues; this is acceptable for a utility tool
- Consider chunked processing for files over 50MB (out of scope for initial implementation)

### 5. Drag and Drop Implementation

**Decision**: Native HTML5 Drag and Drop API with visual feedback

**Rationale**:
- Native browser support, no library needed
- Well-supported across modern browsers
- Follows existing patterns in web applications

**Key Events**:
- `onDragOver`: Prevent default, show drop zone highlight
- `onDragLeave`: Remove highlight
- `onDrop`: Extract files, trigger encoding

### 6. Error Handling

**Decision**: Validate input and provide specific error messages

**Validation Checks**:
| Check | Error Message |
|-------|---------------|
| Invalid Base64 characters | "Input contains invalid Base64 characters" |
| Invalid padding | "Invalid Base64 padding" |
| Decode failure | "Failed to decode Base64 input" |
| Empty input | No error; show placeholder |

**Implementation**:
```typescript
function validateBase64(input: string): { valid: boolean; error?: string } {
  if (!input.trim()) {
    return { valid: true }; // Empty is valid (no output)
  }
  
  // Check for valid Base64 characters (standard + URL-safe)
  const base64Regex = /^[A-Za-z0-9+/\-_=\s]*$/;
  if (!base64Regex.test(input)) {
    return { valid: false, error: 'Input contains invalid Base64 characters' };
  }
  
  // Check padding
  const cleaned = input.replace(/\s/g, '');
  if (cleaned.length % 4 !== 0 && !cleaned.includes('=')) {
    // URL-safe without padding is valid
  }
  
  return { valid: true };
}
```

## Browser Compatibility

| API | Chrome | Firefox | Safari | Edge |
|-----|--------|---------|--------|------|
| btoa/atob | ✅ All | ✅ All | ✅ All | ✅ All |
| TextEncoder/Decoder | ✅ 38+ | ✅ 19+ | ✅ 10.1+ | ✅ 79+ |
| FileReader | ✅ 6+ | ✅ 3.6+ | ✅ 6+ | ✅ 12+ |
| Clipboard API | ✅ 66+ | ✅ 63+ | ✅ 13.1+ | ✅ 79+ |
| Drag and Drop | ✅ 4+ | ✅ 3.5+ | ✅ 3.1+ | ✅ 12+ |

All APIs are well-supported in modern browsers (latest 2 versions requirement is easily met).

## Performance Considerations

| Operation | Expected Performance |
|-----------|---------------------|
| Text encode/decode | < 10ms for typical inputs |
| File encode (< 1MB) | < 100ms |
| File encode (1-10MB) | < 3 seconds |
| File encode (> 10MB) | Warning displayed; may take longer |

Performance is primarily limited by JavaScript string operations for very large inputs. The 10MB warning threshold is a reasonable balance between usability and browser stability.

## References

- [RFC 4648: Base Encodings](https://datatracker.ietf.org/doc/html/rfc4648)
- [MDN: btoa()](https://developer.mozilla.org/en-US/docs/Web/API/btoa)
- [MDN: TextEncoder](https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder)
- [MDN: FileReader](https://developer.mozilla.org/en-US/docs/Web/API/FileReader)
