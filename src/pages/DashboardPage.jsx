import { useEffect, useState } from 'react'
import {
    DollarSign, Users, ShoppingCart, TrendingUp,
    ArrowUpRight, ArrowDownRight, UserPlus, CheckCircle,
    AlertTriangle, UserX, ChevronRight
} from 'lucide-react'
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { statsData, revenueData, salesData, activityData } from '../data/mockData'
import { SkeletonCard, SkeletonChart } from '../components/Skeleton'

const icons = { DollarSign, Users, ShoppingCart, TrendingUp, UserPlus, CheckCircle, AlertTriangle, UserX }

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div
                className="glass rounded-xl px-4 py-3 shadow-xl"
                style={{ border: '1px solid var(--border-color)' }}
            >
                <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>{label}</p>
                {payload.map((p, i) => (
                    <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
                        {p.name}: {typeof p.value === 'number' && p.name.toLowerCase().includes('revenue')
                            ? `$${p.value.toLocaleString()}`
                            : p.value.toLocaleString()}
                    </p>
                ))}
            </div>
        )
    }
    return null
}

export default function DashboardPage() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 1000)
        return () => clearTimeout(t)
    }, [])

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {loading
                    ? [1, 2, 3, 4].map(i => <SkeletonCard key={i} />)
                    : statsData.map(stat => {
                        const Icon = icons[stat.icon]
                        return (
                            <div key={stat.id} className="card p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{stat.title}</p>
                                    </div>
                                    <div
                                        className="stat-icon"
                                        style={{ background: stat.lightBg }}
                                    >
                                        <Icon size={22} style={{ color: stat.color }} />
                                    </div>
                                </div>
                                <div className="flex items-end justify-between">
                                    <p className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{stat.value}</p>
                                    <span
                                        className="flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-lg"
                                        style={{
                                            color: stat.positive ? '#16a34a' : '#dc2626',
                                            background: stat.positive ? '#dcfce7' : '#fee2e2',
                                        }}
                                    >
                                        {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                        {stat.change}
                                    </span>
                                </div>
                                <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>vs last month</p>
                            </div>
                        )
                    })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                {/* Revenue Chart */}
                {loading ? (
                    <div className="xl:col-span-2"><SkeletonChart /></div>
                ) : (
                    <div className="card p-6 xl:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Revenue Trends</h3>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Monthly revenue vs target</p>
                            </div>
                            <select
                                className="text-sm px-3 py-1.5 rounded-xl cursor-pointer"
                                style={{
                                    background: 'var(--bg-tertiary)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)'
                                }}
                            >
                                <option>2025</option>
                                <option>2024</option>
                            </select>
                        </div>
                        <ResponsiveContainer width="100%" height={260}>
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#6366f1' }} />
                                <Area type="monotone" dataKey="target" name="Target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fill="url(#targetGrad)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Sales Bar Chart */}
                {loading ? (
                    <SkeletonChart />
                ) : (
                    <div className="card p-6">
                        <div className="mb-6">
                            <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Weekly Sales</h3>
                            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Online vs Offline</p>
                        </div>
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={salesData} barSize={12}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Bar dataKey="online" name="Online" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="offline" name="Offline" fill="#c7d2fe" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Recent Activity</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Latest events in your dashboard</p>
                    </div>
                    <button className="flex items-center gap-1 text-sm font-medium" style={{ color: '#6366f1' }}>
                        View all <ChevronRight size={14} />
                    </button>
                </div>
                <div className="space-y-4">
                    {activityData.map(item => {
                        const Icon = icons[item.icon]
                        return (
                            <div key={item.id} className="flex items-start gap-4">
                                <div
                                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: item.color + '18' }}
                                >
                                    <Icon size={16} style={{ color: item.color }} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{item.message}</p>
                                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.time}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
