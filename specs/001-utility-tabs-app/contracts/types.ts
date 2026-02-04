/**
 * Utility Tabs Application - Type Contracts
 * Branch: 001-utility-tabs-app
 * 
 * These interfaces define the contract for tab configuration and components.
 * Implementation MUST conform to these types.
 */

import type { ComponentType } from 'react';

/**
 * Configuration for a single utility tab.
 * 
 * @example
 * const placeholderTab: TabConfig = {
 *   id: 'placeholder',
 *   label: 'Placeholder',
 *   path: '/utility/placeholder',
 *   component: PlaceholderUtility,
 * };
 */
export interface TabConfig {
  /** Unique identifier, used as URL path segment. Must be URL-safe. */
  id: string;
  
  /** Display text shown in tab bar. Max 30 characters recommended. */
  label: string;
  
  /** URL path for routing. Must start with '/utility/'. */
  path: string;
  
  /** React component to render when tab is active. */
  component: ComponentType;
}

/**
 * Registry of all available utility tabs.
 * 
 * @example
 * const registry: TabRegistry = {
 *   tabs: [placeholderTab],
 *   defaultTabId: 'placeholder',
 * };
 */
export interface TabRegistry {
  /** Array of tab configurations. Must contain at least one tab. */
  tabs: TabConfig[];
  
  /** ID of tab to redirect to from root URL. Must exist in tabs array. */
  defaultTabId: string;
}

/**
 * Props for the TabBar component.
 */
export interface TabBarProps {
  /** Array of tabs to display in the navigation bar. */
  tabs: TabConfig[];
}

/**
 * Props for the Layout component.
 */
export interface LayoutProps {
  /** Array of tabs for the tab bar. */
  tabs: TabConfig[];
  
  /** React children (rendered in content area via Outlet). */
  children?: React.ReactNode;
}

/**
 * Props for individual utility page components.
 * Base interface - utilities may extend with specific props.
 */
export interface UtilityPageProps {
  /** Optional title override for the utility. */
  title?: string;
}

