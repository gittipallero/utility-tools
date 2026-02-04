/**
 * OptionsPanel Component
 * Mode toggle (Encode/Decode) and option checkboxes (URL-safe, Line wrap).
 */

import type { ConversionMode } from '../../../../services/base64Converter/types';
import styles from './OptionsPanel.module.css';

interface OptionsPanelProps {
  mode: ConversionMode;
  urlSafe: boolean;
  lineWrap: boolean;
  onModeChange: (mode: ConversionMode) => void;
  onUrlSafeChange: (urlSafe: boolean) => void;
  onLineWrapChange: (lineWrap: boolean) => void;
}

export function OptionsPanel({
  mode,
  urlSafe,
  lineWrap,
  onModeChange,
  onUrlSafeChange,
  onLineWrapChange,
}: OptionsPanelProps) {
  return (
    <div className={styles.container}>
      <div className={styles.modeToggle}>
        <button
          type="button"
          className={`${styles.modeButton} ${mode === 'encode' ? styles.active : ''}`}
          onClick={() => onModeChange('encode')}
          aria-pressed={mode === 'encode'}
        >
          Encode
        </button>
        <button
          type="button"
          className={`${styles.modeButton} ${mode === 'decode' ? styles.active : ''}`}
          onClick={() => onModeChange('decode')}
          aria-pressed={mode === 'decode'}
        >
          Decode
        </button>
      </div>

      <div className={styles.options}>
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => onUrlSafeChange(e.target.checked)}
          />
          <span>URL-safe</span>
        </label>

        {mode === 'encode' && (
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={lineWrap}
              onChange={(e) => onLineWrapChange(e.target.checked)}
            />
            <span>Line wrap (76 chars)</span>
          </label>
        )}
      </div>
    </div>
  );
}
