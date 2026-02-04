import { Outlet } from 'react-router-dom'
import { TabBar } from '../TabBar/TabBar'
import type { LayoutProps } from '../../types'
import styles from './Layout.module.css'

/**
 * Layout component that wraps the application.
 * Contains the TabBar and renders child routes via Outlet.
 */
export function Layout({ tabs }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <TabBar tabs={tabs} />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

