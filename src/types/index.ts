/**
 * Utility Tabs Application - Type Definitions
 * Based on contracts from specs/001-utility-tabs-app/contracts/types.ts
 */

import type { ComponentType } from 'react'

// Re-export epoch converter types
export type {
  EpochFormat,
  TimezoneContext,
  EpochToDateResult,
  DateToEpochResult,
  FormattedDateOutput,
  ValidationResult,
} from '../services/epochConverter/types'

// Re-export JWT converter types
export type {
  JwtHeader,
  JwtPayload,
  JwtDecodeResult,
  JwtDecodeSuccess,
  JwtDecodeFailure,
  JwtValidationError,
  JwtValidationResult,
  JwtErrorCode,
  TimestampDisplay,
  ClaimDefinition,
  ClaimCategory,
  EnrichedClaim,
} from '../services/jwtConverter/types'

/**
 * Configuration for a single utility tab.
 */
export interface TabConfig {
  /** Unique identifier, used as URL path segment. Must be URL-safe. */
  id: string

  /** Display text shown in tab bar. Max 30 characters recommended. */
  label: string

  /** URL path for routing. Must start with '/utility/'. */
  path: string

  /** React component to render when tab is active. */
  component: ComponentType
}

/**
 * Registry of all available utility tabs.
 */
export interface TabRegistry {
  /** Array of tab configurations. Must contain at least one tab. */
  tabs: TabConfig[]

  /** ID of tab to redirect to from root URL. Must exist in tabs array. */
  defaultTabId: string
}

/**
 * Props for the TabBar component.
 */
export interface TabBarProps {
  /** Array of tabs to display in the navigation bar. */
  tabs: TabConfig[]
}

/**
 * Props for the Layout component.
 */
export interface LayoutProps {
  /** Array of tabs for the tab bar. */
  tabs: TabConfig[]
}

/**
 * Props for individual utility page components.
 * Base interface - utilities may extend with specific props.
 */
export interface UtilityPageProps {
  /** Optional title override for the utility. */
  title?: string
}
