import { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ children }) {
    const [collapsed, setCollapsed] = useState(false)
    const sidebarWidth = collapsed ? 72 : 256

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
            <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
            <Navbar sidebarWidth={sidebarWidth} />
            <main
                className="transition-all duration-300"
                style={{
                    marginLeft: sidebarWidth,
                    marginTop: 64,
                    padding: '24px',
                    minHeight: 'calc(100vh - 64px)',
                }}
            >
                {children}
            </main>
        </div>
    )
}
