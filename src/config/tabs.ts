import type { TabRegistry } from '../types'
import { EpochConverter } from '../pages/utilities/EpochConverter/EpochConverter'
import { JwtConverter } from '../pages/utilities/JwtConverter/JwtConverter'
import { Base64Converter } from '../pages/utilities/Base64Converter'

/**
 * Tab registry configuration.
 * Add new utilities by registering them here.
 */
export const tabRegistry: TabRegistry = {
  tabs: [
    {
      id: 'epoch-converter',
      label: 'Epoch Converter',
      path: '/utility/epoch-converter',
      component: EpochConverter,
    },
    {
      id: 'jwt-converter',
      label: 'JWT Converter',
      path: '/utility/jwt-converter',
      component: JwtConverter,
    },
    {
      id: 'base64-converter',
      label: 'Base64',
      path: '/utility/base64-converter',
      component: Base64Converter,
    },
  ],
  defaultTabId: 'epoch-converter',
}

/**
 * Get the default tab configuration.
 */
export function getDefaultTab() {
  const defaultTab = tabRegistry.tabs.find((tab) => tab.id === tabRegistry.defaultTabId)
  if (!defaultTab) {
    throw new Error(`Default tab '${tabRegistry.defaultTabId}' not found in registry`)
  }
  return defaultTab
}
