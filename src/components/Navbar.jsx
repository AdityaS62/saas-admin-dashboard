import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, Bell, Sun, Moon, ChevronDown, X, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { notificationsData } from '../data/mockData'

const pageTitles = {
    '/': 'Dashboard Overview',
    '/users': 'User Management',
    '/analytics': 'Analytics',
    '/orders': 'Orders & Transactions',
    '/settings': 'Settings',
    '/notifications': 'Notifications',
}

export default function Navbar({ sidebarWidth }) {
    const { isDark, toggleTheme } = useTheme()
    const location = useLocation()
    const [search, setSearch] = useState('')
    const [showNotif, setShowNotif] = useState(false)
    const [notifs, setNotifs] = useState(notificationsData)
    const notifRef = useRef(null)

    const unread = notifs.filter(n => !n.read).length

    const title = pageTitles[location.pathname] || 'NovaAdmin'

    useEffect(() => {
        function handleClick(e) {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setShowNotif(false)
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })))

    return (
        <header
            className="fixed top-0 right-0 z-20 flex items-center gap-4"
            style={{
                left: sidebarWidth,
                height: 64,
                background: 'var(--bg-primary)',
                borderBottom: '1px solid var(--border-color)',
                padding: '0 24px',
                transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
        >
            {/* Page title */}
            <div className="flex-1">
                <h1 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{title}</h1>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>

            {/* Search */}
            <div className="relative hidden md:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                    className="search-input w-64"
                    placeholder="Search anything..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                {search && (
                    <button
                        onClick={() => setSearch('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        <X size={14} />
                    </button>
                )}
            </div>

            {/* Theme toggle */}
            <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                style={{
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)'
                }}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
                <button
                    onClick={() => setShowNotif(v => !v)}
                    className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer relative transition-all hover:scale-110"
                    style={{
                        background: 'var(--bg-tertiary)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-secondary)'
                    }}
                >
                    <Bell size={18} />
                    {unread > 0 && (
                        <span className="notif-dot" style={{ borderColor: 'var(--bg-primary)' }} />
                    )}
                </button>

                {showNotif && (
                    <div
                        className="absolute right-0 top-12 w-80 rounded-2xl shadow-2xl overflow-hidden z-50"
                        style={{
                            background: 'var(--card-bg)',
                            border: '1px solid var(--border-color)',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                        }}
                    >
                        <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
                            <div>
                                <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Notifications</span>
                                {unread > 0 && (
                                    <span className="ml-2 text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-semibold">{unread} new</span>
                                )}
                            </div>
                            {unread > 0 && (
                                <button
                                    onClick={markAllRead}
                                    className="text-xs font-medium cursor-pointer flex items-center gap-1"
                                    style={{ color: '#6366f1' }}
                                >
                                    <Check size={12} /> Mark all read
                                </button>
                            )}
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                            {notifs.slice(0, 5).map(n => (
                                <div
                                    key={n.id}
                                    onClick={() => setNotifs(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
                                    className="flex gap-3 px-4 py-3 cursor-pointer transition-colors"
                                    style={{
                                        background: n.read ? 'transparent' : 'rgba(99,102,241,0.04)',
                                        borderBottom: '1px solid var(--border-color)',
                                    }}
                                >
                                    <div
                                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white text-xs font-bold"
                                        style={{ background: n.color + '20', color: n.color }}
                                    >
                                        {n.title.charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium leading-tight truncate" style={{ color: 'var(--text-primary)' }}>{n.title}</p>
                                        <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>{n.desc}</p>
                                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{n.time}</p>
                                    </div>
                                    {!n.read && <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-1" />}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Profile */}
            <div
                className="flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-xl transition-colors hover:bg-[var(--bg-tertiary)]"
                style={{ border: '1px solid var(--border-color)' }}
            >
                <div className="w-7 h-7 rounded-lg gradient-accent flex items-center justify-center">
                    <span className="text-white text-xs font-bold">AD</span>
                </div>
                <span className="text-sm font-medium hidden md:block" style={{ color: 'var(--text-primary)' }}>Aditya</span>
                <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
        </header>
    )
}
