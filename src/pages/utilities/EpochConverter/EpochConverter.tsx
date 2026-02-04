import { useState } from 'react'
import styles from './EpochConverter.module.css'
import {
    detectEpochFormat,
    epochToDate,
    formatDateForDisplay,
    dateToEpoch,
    validateEpochInput,
    getUserTimezone,
} from '../../../services/epochConverter/epochConverter'
import type { EpochFormat, TimezoneContext } from '../../../services/epochConverter/types'

/**
 * Epoch Time Converter utility component.
 * Provides bi-directional conversion between epoch timestamps and human-readable dates.
 */
export function EpochConverter() {
    // Epoch → Date state
    const [epochInput, setEpochInput] = useState('')
    const [formatOverride, setFormatOverride] = useState<Exclude<EpochFormat, 'ambiguous'> | null>(
        null
    )

    // Date → Epoch state
    const [dateTimeInput, setDateTimeInput] = useState('')
    const [inputTimezone, setInputTimezone] = useState<TimezoneContext>('local')

    // Compute derived values
    const detectedFormat = epochInput ? detectEpochFormat(epochInput) : null
    const effectiveFormat =
        detectedFormat === 'ambiguous' ? formatOverride : (detectedFormat as Exclude<EpochFormat, 'ambiguous'> | null)

    // Epoch to date conversion
    const epochValidation = epochInput ? validateEpochInput(epochInput) : null
    const epochResult =
        epochValidation?.valid && effectiveFormat ? epochToDate(epochInput, effectiveFormat) : null
    const formattedOutput = epochResult?.success ? formatDateForDisplay(epochResult.date) : null

    // Date to epoch conversion
    const reverseResult = dateTimeInput ? dateToEpoch(dateTimeInput, inputTimezone) : null

    // Get user timezone
    const userTimezone = getUserTimezone()

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Epoch Time Converter</h1>
            <p className={styles.description}>
                Convert between Unix epoch timestamps and human-readable date/time formats.
            </p>

            {/* Epoch → Date Section */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Epoch → Date/Time</h2>

                <div className={styles.inputGroup}>
                    <label htmlFor="epoch-input" className={styles.label}>
                        Enter epoch timestamp:
                    </label>
                    <input
                        id="epoch-input"
                        type="text"
                        className={styles.input}
                        value={epochInput}
                        onChange={(e) => {
                            setEpochInput(e.target.value)
                            setFormatOverride(null) // Reset override when input changes
                        }}
                        placeholder="e.g., 1609459200 or 1609459200000"
                        aria-describedby="epoch-format-hint"
                    />
                </div>

                {/* Format indicator / selector */}
                {detectedFormat && (
                    <div className={styles.formatIndicator} id="epoch-format-hint">
                        {detectedFormat === 'ambiguous' ? (
                            <div className={styles.formatSelector}>
                                <span className={styles.formatLabel}>Ambiguous format. Please select:</span>
                                <div className={styles.radioGroup}>
                                    <label className={styles.radioLabel}>
                                        <input
                                            type="radio"
                                            name="format"
                                            value="seconds"
                                            checked={formatOverride === 'seconds'}
                                            onChange={() => setFormatOverride('seconds')}
                                        />
                                        Seconds
                                    </label>
                                    <label className={styles.radioLabel}>
                                        <input
                                            type="radio"
                                            name="format"
                                            value="milliseconds"
                                            checked={formatOverride === 'milliseconds'}
                                            onChange={() => setFormatOverride('milliseconds')}
                                        />
                                        Milliseconds
                                    </label>
                                </div>
                            </div>
                        ) : (
                            <span className={styles.detectedFormat}>Detected: {detectedFormat}</span>
                        )}
                    </div>
                )}

                {/* Error display */}
                {epochInput && epochValidation && !epochValidation.valid && (
                    <div className={styles.error} role="alert">
                        {epochValidation.error}
                    </div>
                )}

                {/* Conversion results */}
                {formattedOutput && (
                    <div className={styles.results}>
                        <div className={styles.resultBlock}>
                            <h3 className={styles.resultTitle}>UTC</h3>
                            <div className={styles.resultRow}>
                                <span className={styles.resultLabel}>ISO 8601:</span>
                                <code className={styles.resultValue}>{formattedOutput.utcIso}</code>
                            </div>
                            <div className={styles.resultRow}>
                                <span className={styles.resultLabel}>Locale:</span>
                                <span className={styles.resultValue}>{formattedOutput.utcLocale}</span>
                            </div>
                        </div>

                        <div className={styles.resultBlock}>
                            <h3 className={styles.resultTitle}>Local Time ({userTimezone})</h3>
                            <div className={styles.resultRow}>
                                <span className={styles.resultLabel}>ISO 8601:</span>
                                <code className={styles.resultValue}>{formattedOutput.localIso}</code>
                            </div>
                            <div className={styles.resultRow}>
                                <span className={styles.resultLabel}>Locale:</span>
                                <span className={styles.resultValue}>{formattedOutput.localLocale}</span>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Date → Epoch Section */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Date/Time → Epoch</h2>

                <div className={styles.inputGroup}>
                    <label htmlFor="datetime-input" className={styles.label}>
                        Enter date and time:
                    </label>
                    <input
                        id="datetime-input"
                        type="datetime-local"
                        className={styles.input}
                        value={dateTimeInput}
                        onChange={(e) => setDateTimeInput(e.target.value)}
                        step="1"
                    />
                </div>

                <div className={styles.timezoneSelector}>
                    <span className={styles.timezoneLabel}>Input timezone:</span>
                    <div className={styles.radioGroup}>
                        <label className={styles.radioLabel}>
                            <input
                                type="radio"
                                name="timezone"
                                value="utc"
                                checked={inputTimezone === 'utc'}
                                onChange={() => setInputTimezone('utc')}
                            />
                            UTC
                        </label>
                        <label className={styles.radioLabel}>
                            <input
                                type="radio"
                                name="timezone"
                                value="local"
                                checked={inputTimezone === 'local'}
                                onChange={() => setInputTimezone('local')}
                            />
                            Local ({userTimezone})
                        </label>
                    </div>
                </div>

                {/* Reverse conversion results */}
                {reverseResult && reverseResult.success && (
                    <div className={styles.results}>
                        <div className={styles.resultBlock}>
                            <h3 className={styles.resultTitle}>Epoch Timestamp</h3>
                            <div className={styles.resultRow}>
                                <span className={styles.resultLabel}>Seconds:</span>
                                <code className={styles.resultValue}>{reverseResult.seconds}</code>
                            </div>
                            <div className={styles.resultRow}>
                                <span className={styles.resultLabel}>Milliseconds:</span>
                                <code className={styles.resultValue}>{reverseResult.milliseconds}</code>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error display for reverse conversion */}
                {reverseResult && !reverseResult.success && (
                    <div className={styles.error} role="alert">
                        {reverseResult.error}
                    </div>
                )}
            </section>
        </div>
    )
}

