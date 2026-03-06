import { useState } from 'react'
import { Search, UserPlus, ChevronLeft, ChevronRight, Edit2, Trash2, MoreVertical } from 'lucide-react'
import { usersData } from '../data/mockData'

const ITEMS_PER_PAGE = 6

const roleColors = {
    Admin: { bg: '#eef2ff', text: '#6366f1' },
    Manager: { bg: '#f0fdf4', text: '#16a34a' },
    Editor: { bg: '#fff7ed', text: '#ea580c' },
    User: { bg: '#f8fafc', text: '#64748b' },
}

export default function UsersPage() {
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [roleFilter, setRoleFilter] = useState('All')
    const [statusFilter, setStatusFilter] = useState('All')

    const filtered = usersData.filter(u => {
        const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase())
        const matchRole = roleFilter === 'All' || u.role === roleFilter
        const matchStatus = statusFilter === 'All' || u.status === statusFilter
        return matchSearch && matchRole && matchStatus
    })

    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
    const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>All Users</h2>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{usersData.length} total users registered</p>
                </div>
                <button className="btn btn-primary">
                    <UserPlus size={16} />
                    Add User
                </button>
            </div>

            {/* Filters */}
            <div className="card p-4 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                    <input
                        className="search-input"
                        placeholder="Search users..."
                        value={search}
                        onChange={e => { setSearch(e.target.value); setPage(1) }}
                    />
                </div>
                <div className="flex gap-3">
                    <select
                        value={roleFilter}
                        onChange={e => { setRoleFilter(e.target.value); setPage(1) }}
                        className="text-sm px-3 py-2 rounded-xl cursor-pointer"
                        style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                    >
                        <option value="All">All Roles</option>
                        <option>Admin</option>
                        <option>Manager</option>
                        <option>Editor</option>
                        <option>User</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
                        className="text-sm px-3 py-2 rounded-xl cursor-pointer"
                        style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                    >
                        <option value="All">All Status</option>
                        <option>Active</option>
                        <option>Suspended</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Orders</th>
                                <th>Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
                                        No users found matching your criteria.
                                    </td>
                                </tr>
                            ) : paginated.map(user => {
                                const rc = roleColors[user.role] || roleColors.User
                                return (
                                    <tr key={user.id}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                                                    style={{ background: `hsl(${user.id * 45}, 70%, 55%)` }}
                                                >
                                                    {user.avatar}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{user.name}</p>
                                                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span
                                                className="badge"
                                                style={{ background: rc.bg, color: rc.text }}
                                            >
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge badge-${user.status.toLowerCase()}`}>
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full mr-1.5"
                                                    style={{ background: user.status === 'Active' ? '#16a34a' : '#dc2626', display: 'inline-block' }}
                                                />
                                                {user.status}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{user.orders}</span>
                                        </td>
                                        <td>
                                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user.joined}</span>
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <button className="btn btn-ghost py-1.5 px-3 text-xs">
                                                    <Edit2 size={13} /> Edit
                                                </button>
                                                <button className="btn btn-danger py-1.5 px-3 text-xs">
                                                    <Trash2 size={13} /> Delete
                                                </button>
                                            </div>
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
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="btn btn-ghost py-1.5 px-3 disabled:opacity-40"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    className="w-8 h-8 rounded-lg text-sm font-medium transition-colors"
                                    style={{
                                        background: p === page ? '#6366f1' : 'transparent',
                                        color: p === page ? 'white' : 'var(--text-secondary)',
                                        border: p === page ? 'none' : '1px solid var(--border-color)'
                                    }}
                                >
                                    {p}
                                </button>
                            ))}
                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="btn btn-ghost py-1.5 px-3 disabled:opacity-40"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
