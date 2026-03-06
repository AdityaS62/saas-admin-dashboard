import { useState } from 'react'
import { User, Bell, Lock, Globe, CreditCard, Shield, Save, Camera } from 'lucide-react'

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile')
    const [profile, setProfile] = useState({
        firstName: 'Aditya',
        lastName: 'Kumar',
        email: 'aditya@novalabs.io',
        phone: '+91 9812345678',
        bio: 'Full Stack Developer & Admin',
        timezone: 'Asia/Kolkata',
        language: 'English',
    })
    const [notifications, setNotifications] = useState({
        email_orders: true,
        email_users: false,
        email_alerts: true,
        push_orders: true,
        push_users: true,
        push_alerts: false,
        sms_orders: false,
        sms_users: false,
        sms_alerts: true,
    })
    const [saved, setSaved] = useState(false)

    const handleSave = () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'billing', label: 'Billing', icon: CreditCard },
    ]

    const Toggle = ({ checked, onChange }) => (
        <label className="toggle cursor-pointer">
            <input type="checkbox" checked={checked} onChange={onChange} />
            <span className="toggle-slider" />
        </label>
    )

    return (
        <div className="space-y-5 max-w-4xl">
            <div>
                <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Settings</h2>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Manage your account preferences</p>
            </div>

            <div className="flex flex-col md:flex-row gap-5">
                {/* Sidebar Tabs */}
                <div className="card p-3 md:w-56 h-fit flex flex-row md:flex-col gap-1">
                    {tabs.map(tab => {
                        const Icon = tab.icon
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-left w-full transition-all cursor-pointer ${activeTab === tab.id ? 'active' : ''} nav-item`}
                            >
                                <Icon size={16} className="flex-shrink-0" />
                                <span className="hidden md:inline">{tab.label}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-5">
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <>
                            {/* Avatar */}
                            <div className="card p-6">
                                <h3 className="text-base font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Profile Information</h3>
                                <div className="flex items-center gap-5 mb-6">
                                    <div className="relative">
                                        <div className="w-20 h-20 rounded-2xl gradient-accent flex items-center justify-center">
                                            <span className="text-white text-2xl font-bold">AD</span>
                                        </div>
                                        <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full gradient-accent flex items-center justify-center text-white shadow-lg cursor-pointer">
                                            <Camera size={12} />
                                        </button>
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Aditya Kumar</p>
                                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Administrator</p>
                                        <button className="text-sm font-medium mt-1 cursor-pointer" style={{ color: '#6366f1' }}>Change photo</button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { label: 'First Name', key: 'firstName', placeholder: 'First name' },
                                        { label: 'Last Name', key: 'lastName', placeholder: 'Last name' },
                                        { label: 'Email Address', key: 'email', placeholder: 'Email', type: 'email' },
                                        { label: 'Phone Number', key: 'phone', placeholder: 'Phone' },
                                    ].map(field => (
                                        <div key={field.key}>
                                            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{field.label}</label>
                                            <input
                                                type={field.type || 'text'}
                                                value={profile[field.key]}
                                                onChange={e => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                                                className="search-input w-full"
                                                placeholder={field.placeholder}
                                                style={{ paddingLeft: '12px' }}
                                            />
                                        </div>
                                    ))}
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Bio</label>
                                        <textarea
                                            value={profile.bio}
                                            onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                                            rows={3}
                                            className="w-full rounded-xl px-3 py-2.5 text-sm resize-none outline-none transition-all"
                                            style={{
                                                background: 'var(--bg-tertiary)',
                                                border: '1px solid var(--border-color)',
                                                color: 'var(--text-primary)'
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Preferences */}
                            <div className="card p-6">
                                <h3 className="text-base font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Preferences</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Timezone</label>
                                        <select
                                            value={profile.timezone}
                                            onChange={e => setProfile(p => ({ ...p, timezone: e.target.value }))}
                                            className="w-full rounded-xl px-3 py-2.5 text-sm cursor-pointer outline-none"
                                            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                                        >
                                            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                                            <option value="America/New_York">America/New_York (EST)</option>
                                            <option value="Europe/London">Europe/London (GMT)</option>
                                            <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Language</label>
                                        <select
                                            value={profile.language}
                                            onChange={e => setProfile(p => ({ ...p, language: e.target.value }))}
                                            className="w-full rounded-xl px-3 py-2.5 text-sm cursor-pointer outline-none"
                                            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                                        >
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Spanish</option>
                                            <option>French</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                        <div className="card p-6">
                            <h3 className="text-base font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Notification Preferences</h3>
                            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Choose how you receive notifications</p>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr>
                                            <th className="text-left py-3 pr-6 font-semibold" style={{ color: 'var(--text-muted)' }}>Notification</th>
                                            <th className="text-center py-3 px-4 font-semibold" style={{ color: 'var(--text-muted)' }}>Email</th>
                                            <th className="text-center py-3 px-4 font-semibold" style={{ color: 'var(--text-muted)' }}>Push</th>
                                            <th className="text-center py-3 px-4 font-semibold" style={{ color: 'var(--text-muted)' }}>SMS</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
                                        {[
                                            { label: 'Order updates', key: 'orders', desc: 'New orders, status changes' },
                                            { label: 'User activity', key: 'users', desc: 'New signups, profile changes' },
                                            { label: 'System alerts', key: 'alerts', desc: 'Server issues, downtime' },
                                        ].map(item => (
                                            <tr key={item.key}>
                                                <td className="py-4 pr-6">
                                                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
                                                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                                                </td>
                                                {['email', 'push', 'sms'].map(type => (
                                                    <td key={type} className="py-4 px-4 text-center">
                                                        <Toggle
                                                            checked={notifications[`${type}_${item.key}`]}
                                                            onChange={() => setNotifications(n => ({ ...n, [`${type}_${item.key}`]: !n[`${type}_${item.key}`] }))}
                                                        />
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="space-y-4">
                            <div className="card p-6">
                                <h3 className="text-base font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Change Password</h3>
                                <div className="space-y-4 max-w-sm">
                                    {['Current Password', 'New Password', 'Confirm New Password'].map((label, i) => (
                                        <div key={i}>
                                            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>{label}</label>
                                            <input type="password" className="search-input w-full" placeholder="••••••••" style={{ paddingLeft: '12px' }} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="card p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Two-Factor Authentication</h3>
                                        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Add an extra layer of security to your account</p>
                                    </div>
                                    <Toggle checked={false} onChange={() => { }} />
                                </div>
                            </div>
                            <div className="card p-6">
                                <h3 className="text-base font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Active Sessions</h3>
                                {[
                                    { device: 'MacBook Pro', location: 'Mumbai, India', time: 'Now', current: true },
                                    { device: 'iPhone 15 Pro', location: 'Mumbai, India', time: '2 hr ago', current: false },
                                ].map((session, i) => (
                                    <div key={i} className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                                        <div>
                                            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                                                {session.device}
                                                {session.current && <span className="ml-2 text-xs badge badge-active">Current</span>}
                                            </p>
                                            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{session.location} · {session.time}</p>
                                        </div>
                                        {!session.current && (
                                            <button className="text-xs font-medium cursor-pointer" style={{ color: '#ef4444' }}>Revoke</button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Billing Tab */}
                    {activeTab === 'billing' && (
                        <div className="space-y-4">
                            <div className="card p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Current Plan</h3>
                                        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Enterprise — $999/month</p>
                                    </div>
                                    <span className="badge badge-active">Active</span>
                                </div>
                                <div className="h-2 rounded-full mb-2" style={{ background: 'var(--bg-tertiary)' }}>
                                    <div className="h-2 rounded-full gradient-accent" style={{ width: '65%' }} />
                                </div>
                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>65 of 100 seats used</p>
                                <button className="btn btn-primary mt-4">Upgrade Plan</button>
                            </div>
                            <div className="card p-6">
                                <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Payment Method</h3>
                                <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
                                    <div className="w-12 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs gradient-accent">VISA</div>
                                    <div>
                                        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Visa ending •••• 4242</p>
                                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Expires 12/27</p>
                                    </div>
                                    <button className="ml-auto text-sm font-medium cursor-pointer" style={{ color: '#6366f1' }}>Update</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <button onClick={handleSave} className="btn btn-primary">
                            <Save size={15} />
                            {saved ? 'Saved!' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
