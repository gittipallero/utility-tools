# Data Model: Base64 Converter

**Feature**: 004-base64-converter  
**Date**: 2026-02-04

## Overview

This document defines the data entities and their relationships for the Base64 Converter utility. As a stateless client-side tool, there is no persistent storage - all entities exist only in React component state during user interaction.

## Entities

### ConversionMode

Represents the current operation direction.

| Value | Description |
|-------|-------------|
| `'encode'` | Convert plain text/file to Base64 |
| `'decode'` | Convert Base64 to plain text |

### EncodingVariant

Represents the Base64 alphabet variant in use.

| Value | Description |
|-------|-------------|
| `'standard'` | Standard Base64: A-Z, a-z, 0-9, +, / with = padding |
| `'url-safe'` | URL-safe Base64: A-Z, a-z, 0-9, -, _ without padding |

### EncodeOptions

Configuration for encoding operations.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `urlSafe` | `boolean` | `false` | Use URL-safe alphabet |
| `lineWrap` | `boolean` | `false` | Wrap output at 76 characters |

### DecodeOptions

Configuration for decoding operations.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `urlSafe` | `boolean` | `false` | Expect URL-safe alphabet input |

### EncodeResult

Result of an encoding operation.

| Field | Type | Description |
|-------|------|-------------|
| `success` | `boolean` | Whether encoding succeeded |
| `output` | `string` | Base64 encoded output (empty if failed) |
| `error` | `string \| undefined` | Error message if failed |

### DecodeResult

Result of a decoding operation.

| Field | Type | Description |
|-------|------|-------------|
| `success` | `boolean` | Whether decoding succeeded |
| `output` | `string` | Decoded plain text (empty if failed) |
| `error` | `string \| undefined` | Error message if failed |

### FileInfo

Metadata about an uploaded file.

| Field | Type | Description |
|-------|------|-------------|
| `name` | `string` | Original filename |
| `size` | `number` | File size in bytes |
| `type` | `string` | MIME type (if available) |
| `sizeFormatted` | `string` | Human-readable size (e.g., "2.5 MB") |

### FileEncodeResult

Result of encoding a file.

| Field | Type | Description |
|-------|------|-------------|
| `success` | `boolean` | Whether encoding succeeded |
| `output` | `string` | Base64 encoded file content |
| `fileInfo` | `FileInfo` | Metadata about the encoded file |
| `error` | `string \| undefined` | Error message if failed |

### ValidationResult

Result of validating Base64 input.

| Field | Type | Description |
|-------|------|-------------|
| `valid` | `boolean` | Whether input is valid Base64 |
| `error` | `string \| undefined` | Error message if invalid |

### ConverterState

Complete UI state for the Base64 Converter component.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `input` | `string` | `''` | Current input text |
| `mode` | `ConversionMode` | `'encode'` | Current operation mode |
| `urlSafe` | `boolean` | `false` | URL-safe variant enabled |
| `lineWrap` | `boolean` | `false` | Line wrapping enabled |
| `fileInfo` | `FileInfo \| null` | `null` | Uploaded file info (encode mode) |
| `error` | `string \| null` | `null` | Current error message |
| `copyFeedback` | `string \| null` | `null` | Copy confirmation message |

## State Transitions

### Mode Switch

```text
[encode] ←→ [decode]
          ↓
  Clear input and fileInfo
  Reset error state
```

### Encode Flow

```text
Input Text/File → Validate → Encode → Apply Options → Output
                              ↓              ↓
                         UTF-8 bytes    URL-safe / Line wrap
```

### Decode Flow

```text
Input Base64 → Validate → Normalize → Decode → Output
                  ↓            ↓
            Check chars   URL-safe → Standard
                          Strip line breaks
```

## Validation Rules

### Base64 Input Validation

| Rule | Condition | Error Message |
|------|-----------|---------------|
| Valid characters | Input matches `[A-Za-z0-9+/\-_=\s]*` | "Input contains invalid Base64 characters" |
| Valid padding | Length % 4 == 0 (or URL-safe without padding) | "Invalid Base64 padding" |
| Decodable | `atob()` doesn't throw | "Failed to decode Base64 input" |

### File Upload Validation

| Rule | Condition | Action |
|------|-----------|--------|
| Size warning | `file.size > 10MB` | Display warning, continue processing |
| Read error | FileReader error | Display error message |

## Derived State

These values are computed from state, not stored:

| Derived Value | Computation |
|---------------|-------------|
| `output` | `mode === 'encode' ? encodeToBase64(input, options) : decodeFromBase64(input, options)` |
| `isValid` | `mode === 'decode' ? validateBase64(input).valid : true` |
| `hasInput` | `input.trim().length > 0 \|\| fileInfo !== null` |
| `canCopy` | `output.length > 0 && error === null` |
