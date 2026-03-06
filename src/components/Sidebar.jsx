import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
    LayoutDashboard, Users, BarChart2, ShoppingCart, Settings,
    Bell, ChevronLeft, ChevronRight, Zap, Package, TrendingUp,
    HelpCircle, LogOut
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Users', icon: Users, path: '/users' },
    { label: 'Analytics', icon: BarChart2, path: '/analytics' },
    { label: 'Orders', icon: ShoppingCart, path: '/orders' },
    { label: 'Notifications', icon: Bell, path: '/notifications', badge: 3 },
    { label: 'Settings', icon: Settings, path: '/settings' },
]

export default function Sidebar({ collapsed, onToggle }) {
    return (
        <aside
            className="sidebar fixed left-0 top-0 h-screen z-30 flex flex-col"
            style={{ width: collapsed ? '72px' : '256px' }}
        >
            {/* Logo */}
            <div className="flex items-center px-4 py-5 gap-3" style={{ minHeight: 64 }}>
                <div className="gradient-accent w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Zap size={18} className="text-white" />
                </div>
                {!collapsed && (
                    <span className="font-bold text-xl tracking-tight" style={{ color: 'var(--text-primary)' }}>
                        Nova<span style={{ color: '#6366f1' }}>Admin</span>
                    </span>
                )}
            </div>

            {/* Toggle button */}
            <button
                onClick={onToggle}
                className="absolute -right-3 top-16 w-6 h-6 rounded-full flex items-center justify-center z-10 cursor-pointer transition-all hover:scale-110"
                style={{
                    background: '#6366f1',
                    color: 'white',
                    border: '2px solid var(--bg-primary)',
                    boxShadow: '0 2px 8px rgba(99,102,241,0.4)'
                }}
            >
                {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
            </button>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto overflow-x-hidden">
                {!collapsed && (
                    <p className="text-xs font-semibold px-3 py-2 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                        Main Menu
                    </p>
                )}
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                            clsx('nav-item relative', { 'active': isActive })
                        }
                        title={collapsed ? item.label : undefined}
                    >
                        <span className="flex-shrink-0 relative">
                            <item.icon size={20} />
                            {item.badge && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                                    {item.badge}
                                </span>
                            )}
                        </span>
                        {!collapsed && (
                            <span className="flex-1 truncate">{item.label}</span>
                        )}
                        {!collapsed && item.badge && (
                            <span className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                                {item.badge}
                            </span>
                        )}
                    </NavLink>
                ))}

                {!collapsed && (
                    <p className="text-xs font-semibold px-3 py-2 mt-4 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                        Support
                    </p>
                )}
                <button
                    className="nav-item w-full text-left"
                    title={collapsed ? 'Help Center' : undefined}
                >
                    <HelpCircle size={20} className="flex-shrink-0" />
                    {!collapsed && <span>Help Center</span>}
                </button>
            </nav>

            {/* User profile at bottom */}
            <div className="p-3 border-t" style={{ borderColor: 'var(--border-color)' }}>
                {collapsed ? (
                    <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center cursor-pointer mx-auto">
                        <span className="text-white text-sm font-bold">AD</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-[var(--bg-tertiary)] transition-colors">
                        <div className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-bold">AD</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>Aditya Kumar</p>
                            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>Admin</p>
                        </div>
                        <LogOut size={16} style={{ color: 'var(--text-muted)' }} />
                    </div>
                )}
            </div>
        </aside>
    )
}
