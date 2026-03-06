export function SkeletonCard() {
    return (
        <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="skeleton h-4 w-24" />
                <div className="skeleton w-12 h-12 rounded-xl" />
            </div>
            <div className="skeleton h-8 w-32 mb-2" />
            <div className="skeleton h-3 w-20" />
        </div>
    )
}

export function SkeletonRow() {
    return (
        <tr>
            {[1, 2, 3, 4, 5].map(i => (
                <td key={i} className="px-4 py-4">
                    <div className="skeleton h-4 w-full" style={{ width: `${60 + Math.random() * 40}%` }} />
                </td>
            ))}
        </tr>
    )
}

export function SkeletonChart() {
    return (
        <div className="card p-6">
            <div className="skeleton h-4 w-32 mb-6" />
            <div className="skeleton w-full h-48 rounded-xl" />
        </div>
    )
}
