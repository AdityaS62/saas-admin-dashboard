import { useState } from 'react'
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { TrendingUp, Users, Eye, MousePointer } from 'lucide-react'
import { revenueData, categoryData, trafficData, performanceData } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass rounded-xl px-4 py-3 shadow-xl" style={{ border: '1px solid var(--border-color)' }}>
                <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>{label}</p>
                {payload.map((p, i) => (
                    <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
                        {p.name}: {p.value.toLocaleString()}
                    </p>
                ))}
            </div>
        )
    }
    return null
}

const CustomPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    return (
        <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    )
}

const performanceCards = [
    { label: 'Page Views', value: '68K', change: '+14.2%', positive: true, icon: Eye, color: '#6366f1' },
    { label: 'Sessions', value: '47K', change: '+9.8%', positive: true, icon: Users, color: '#10b981' },
    { label: 'Bounce Rate', value: '31%', change: '-8.3%', positive: true, icon: MousePointer, color: '#f59e0b' },
    { label: 'Avg Session', value: '3m 42s', change: '+1.2%', positive: true, icon: TrendingUp, color: '#3b82f6' },
]

export default function AnalyticsPage() {
    const [period, setPeriod] = useState('6m')

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Analytics</h2>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Performance metrics & data insights</p>
                </div>
                <div className="flex gap-2">
                    {['1m', '3m', '6m', '1y'].map(p => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className="px-4 py-1.5 rounded-xl text-sm font-medium transition-all cursor-pointer"
                            style={{
                                background: period === p ? '#6366f1' : 'var(--bg-tertiary)',
                                color: period === p ? 'white' : 'var(--text-secondary)',
                                border: '1px solid var(--border-color)'
                            }}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>

            {/* Performance metric cards */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {performanceCards.map((card, i) => {
                    const Icon = card.icon
                    return (
                        <div key={i} className="card p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: card.color + '18' }}>
                                    <Icon size={18} style={{ color: card.color }} />
                                </div>
                                <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                    style={{ background: card.positive ? '#dcfce7' : '#fee2e2', color: card.positive ? '#16a34a' : '#dc2626' }}>
                                    {card.change}
                                </span>
                            </div>
                            <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{card.value}</p>
                            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{card.label}</p>
                        </div>
                    )
                })}
            </div>

            {/* Traffic sources & Category breakdown */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                {/* Traffic */}
                <div className="card p-6 xl:col-span-2">
                    <div className="mb-6">
                        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Traffic Sources</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Organic, Paid, and Referral traffic</p>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={trafficData}>
                            <defs>
                                {['organic', 'paid', 'referral'].map((key, i) => {
                                    const colors = ['#6366f1', '#10b981', '#f59e0b']
                                    return (
                                        <linearGradient key={key} id={`tg${i}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={colors[i]} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={colors[i]} stopOpacity={0} />
                                        </linearGradient>
                                    )
                                })}
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Area type="monotone" dataKey="organic" name="Organic" stroke="#6366f1" strokeWidth={2} fill="url(#tg0)" />
                            <Area type="monotone" dataKey="paid" name="Paid" stroke="#10b981" strokeWidth={2} fill="url(#tg1)" />
                            <Area type="monotone" dataKey="referral" name="Referral" stroke="#f59e0b" strokeWidth={2} fill="url(#tg2)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Pie */}
                <div className="card p-6">
                    <div className="mb-6">
                        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Revenue by Category</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Product category breakdown</p>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={80}
                                paddingAngle={3}
                                dataKey="value"
                                labelLine={false}
                                label={CustomPieLabel}
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => `${value}%`} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 space-y-2">
                        {categoryData.map((cat, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-sm" style={{ background: cat.color }} />
                                    <span style={{ color: 'var(--text-secondary)' }}>{cat.name}</span>
                                </div>
                                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{cat.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Performance over time */}
            <div className="card p-6">
                <div className="mb-6">
                    <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Page Performance</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Page views and sessions over time</p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={performanceData} barSize={24}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar dataKey="pageViews" name="Page Views" fill="#6366f1" radius={[5, 5, 0, 0]} />
                        <Bar dataKey="sessions" name="Sessions" fill="#c7d2fe" radius={[5, 5, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
