import { NavLink } from 'react-router-dom'
import type { TabBarProps } from '../../types'
import styles from './TabBar.module.css'

/**
 * TabBar component for horizontal tab navigation.
 * Uses NavLink for URL-based routing with active state styling.
 */
export function TabBar({ tabs }: TabBarProps) {
  return (
    <nav className={styles.tabBar} role="tablist" aria-label="Utility navigation">
      {tabs.map((tab) => (
        <NavLink
          key={tab.id}
          to={tab.path}
          role="tab"
          aria-selected={undefined} // Let NavLink handle active state
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.active : ''}`
          }
        >
          {({ isActive }) => (
            <span aria-selected={isActive}>{tab.label}</span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

