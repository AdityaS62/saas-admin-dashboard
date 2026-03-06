import { useState } from 'react'
import { Bell, CreditCard, Server, MessageSquare, FileText, Shield, UserPlus, Check, Trash2, Filter } from 'lucide-react'
import { notificationsData } from '../data/mockData'

const iconMap = { CreditCard, Server, MessageSquare, FileText, Shield, UserPlus, Bell }

export default function NotificationsPage() {
    const [notifs, setNotifs] = useState(notificationsData)
    const [filter, setFilter] = useState('All')

    const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })))
    const deleteNotif = (id) => setNotifs(prev => prev.filter(n => n.id !== id))

    const filtered = filter === 'Unread' ? notifs.filter(n => !n.read) : notifs

    const unreadCount = notifs.filter(n => !n.read).length

    return (
        <div className="space-y-5 max-w-3xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        Notifications
                        {unreadCount > 0 && (
                            <span className="ml-3 text-base font-semibold px-2.5 py-0.5 rounded-full text-white" style={{ background: '#6366f1' }}>{unreadCount}</span>
                        )}
                    </h2>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Stay updated with your latest activity</p>
                </div>
                <div className="flex gap-3">
                    <div className="flex gap-2">
                        {['All', 'Unread'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className="px-4 py-1.5 rounded-xl text-sm font-medium transition-all cursor-pointer"
                                style={{
                                    background: filter === f ? '#6366f1' : 'var(--bg-tertiary)',
                                    color: filter === f ? 'white' : 'var(--text-secondary)',
                                    border: '1px solid var(--border-color)'
                                }}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    {unreadCount > 0 && (
                        <button onClick={markAllRead} className="btn btn-ghost text-sm">
                            <Check size={14} /> Mark all read
                        </button>
                    )}
                </div>
            </div>

            {/* Notifications list */}
            <div className="card overflow-hidden divide-y" style={{ borderColor: 'var(--border-color)' }}>
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <Bell size={36} className="mx-auto mb-3 opacity-30" style={{ color: 'var(--text-muted)' }} />
                        <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>No notifications</p>
                        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>You're all caught up!</p>
                    </div>
                ) : filtered.map(notif => {
                    const Icon = iconMap[notif.icon] || Bell
                    return (
                        <div
                            key={notif.id}
                            className="flex gap-4 px-5 py-4 transition-colors cursor-pointer"
                            style={{ background: notif.read ? 'transparent' : 'rgba(99,102,241,0.03)' }}
                            onClick={() => markRead(notif.id)}
                        >
                            {/* Icon */}
                            <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ background: notif.color + '18' }}
                            >
                                <Icon size={18} style={{ color: notif.color }} />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <p
                                        className="text-sm leading-tight"
                                        style={{
                                            color: 'var(--text-primary)',
                                            fontWeight: notif.read ? 400 : 600,
                                        }}
                                    >
                                        {notif.title}
                                    </p>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        {!notif.read && (
                                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#6366f1' }} />
                                        )}
                                        <button
                                            onClick={e => { e.stopPropagation(); deleteNotif(notif.id) }}
                                            className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:bg-red-50"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>
                                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{notif.desc}</p>
                                <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>{notif.time}</p>
                            </div>
                        </div>
                    )
                })}
            </div>

            {filtered.length > 0 && (
                <p className="text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                    Showing {filtered.length} notification{filtered.length !== 1 ? 's' : ''}
                </p>
            )}
        </div>
    )
}
