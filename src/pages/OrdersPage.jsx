import { useState } from 'react'
import { Search, Filter, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'
import { ordersData } from '../data/mockData'

const ITEMS_PER_PAGE = 6

const statusConfig = {
    Completed: { badge: 'badge-active', dot: '#16a34a' },
    Pending: { badge: 'badge-pending', dot: '#ca8a04' },
    Processing: { badge: '', dot: '#3b82f6', style: { background: '#dbeafe', color: '#1d4ed8' } },
    Refunded: { badge: '', dot: '#8b5cf6', style: { background: '#ede9fe', color: '#7c3aed' } },
    Failed: { badge: 'badge-suspended', dot: '#dc2626' },
}

export default function OrdersPage() {
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [statusFilter, setStatusFilter] = useState('All')
    const [sortField, setSortField] = useState('date')
    const [sortDir, setSortDir] = useState('desc')

    const handleSort = (field) => {
        if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
        else { setSortField(field); setSortDir('asc') }
    }

    const filtered = ordersData
        .filter(o => {
            const matchSearch = o.id.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase())
            const matchStatus = statusFilter === 'All' || o.status === statusFilter
            return matchSearch && matchStatus
        })

    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
    const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

    const totalRevenue = filtered.reduce((acc, o) => acc + parseFloat(o.amount.replace('$', '').replace(',', '')), 0)

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Orders & Transactions</h2>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                        {filtered.length} orders — Total: <span className="font-semibold" style={{ color: '#6366f1' }}>${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    </p>
                </div>
                <button className="btn btn-ghost">
                    <Filter size={15} /> Export
                </button>
            </div>

            {/* Filters */}
            <div className="card p-4 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                    <input
                        className="search-input"
                        placeholder="Search by Order ID or Customer..."
                        value={search}
                        onChange={e => { setSearch(e.target.value); setPage(1) }}
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
                    className="text-sm px-3 py-2 rounded-xl cursor-pointer"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                >
                    <option value="All">All Status</option>
                    <option>Completed</option>
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Refunded</option>
                    <option>Failed</option>
                </select>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>
                                    <button className="flex items-center gap-1 cursor-pointer" onClick={() => handleSort('id')}>
                                        Order ID <ArrowUpDown size={12} style={{ color: 'var(--text-muted)' }} />
                                    </button>
                                </th>
                                <th>Customer</th>
                                <th>Product</th>
                                <th>
                                    <button className="flex items-center gap-1 cursor-pointer" onClick={() => handleSort('amount')}>
                                        Amount <ArrowUpDown size={12} style={{ color: 'var(--text-muted)' }} />
                                    </button>
                                </th>
                                <th>Status</th>
                                <th>Method</th>
                                <th>
                                    <button className="flex items-center gap-1 cursor-pointer" onClick={() => handleSort('date')}>
                                        Date <ArrowUpDown size={12} style={{ color: 'var(--text-muted)' }} />
                                    </button>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
                                        No orders found.
                                    </td>
                                </tr>
                            ) : paginated.map(order => {
                                const sc = statusConfig[order.status] || {}
                                return (
                                    <tr key={order.id}>
                                        <td>
                                            <span className="font-mono text-sm font-semibold" style={{ color: '#6366f1' }}>{order.id}</span>
                                        </td>
                                        <td>
                                            <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{order.customer}</span>
                                        </td>
                                        <td>
                                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{order.product}</span>
                                        </td>
                                        <td>
                                            <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{order.amount}</span>
                                        </td>
                                        <td>
                                            <span
                                                className={`badge ${sc.badge || ''}`}
                                                style={sc.style || undefined}
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ background: sc.dot, display: 'inline-block' }} />
                                                {order.status}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{order.method}</span>
                                        </td>
                                        <td>
                                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{order.date}</span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-4 py-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                            Showing {(page - 1) * ITEMS_PER_PAGE + 1} – {Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
                        </p>
                        <div className="flex items-center gap-2">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn btn-ghost py-1.5 px-3 disabled:opacity-40">
                                <ChevronLeft size={16} />
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    className="w-8 h-8 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                                    style={{
                                        background: p === page ? '#6366f1' : 'transparent',
                                        color: p === page ? 'white' : 'var(--text-secondary)',
                                        border: p === page ? 'none' : '1px solid var(--border-color)'
                                    }}
                                >
                                    {p}
                                </button>
                            ))}
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn btn-ghost py-1.5 px-3 disabled:opacity-40">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
