// Mock data for the dashboard

export const statsData = [
    {
        id: 1,
        title: 'Total Revenue',
        value: '$84,250',
        change: '+12.5%',
        positive: true,
        icon: 'DollarSign',
        gradient: 'gradient-accent',
        color: '#6366f1',
        lightBg: '#eef2ff',
    },
    {
        id: 2,
        title: 'Total Users',
        value: '24,521',
        change: '+8.2%',
        positive: true,
        icon: 'Users',
        gradient: 'gradient-success',
        color: '#10b981',
        lightBg: '#d1fae5',
    },
    {
        id: 3,
        title: 'Total Orders',
        value: '3,842',
        change: '+3.1%',
        positive: true,
        icon: 'ShoppingCart',
        gradient: 'gradient-warning',
        color: '#f59e0b',
        lightBg: '#fef3c7',
    },
    {
        id: 4,
        title: 'Growth Rate',
        value: '18.7%',
        change: '-2.4%',
        positive: false,
        icon: 'TrendingUp',
        gradient: 'gradient-info',
        color: '#3b82f6',
        lightBg: '#dbeafe',
    },
]

export const revenueData = [
    { month: 'Jan', revenue: 42000, target: 38000 },
    { month: 'Feb', revenue: 48000, target: 42000 },
    { month: 'Mar', revenue: 55000, target: 50000 },
    { month: 'Apr', revenue: 51000, target: 52000 },
    { month: 'May', revenue: 60000, target: 56000 },
    { month: 'Jun', revenue: 67000, target: 62000 },
    { month: 'Jul', revenue: 72000, target: 68000 },
    { month: 'Aug', revenue: 69000, target: 72000 },
    { month: 'Sep', revenue: 78000, target: 74000 },
    { month: 'Oct', revenue: 84000, target: 80000 },
    { month: 'Nov', revenue: 90000, target: 86000 },
    { month: 'Dec', revenue: 98000, target: 92000 },
]

export const salesData = [
    { day: 'Mon', online: 4200, offline: 2800 },
    { day: 'Tue', online: 5800, offline: 3200 },
    { day: 'Wed', online: 4900, offline: 2600 },
    { day: 'Thu', online: 6200, offline: 3800 },
    { day: 'Fri', online: 7400, offline: 4100 },
    { day: 'Sat', online: 8100, offline: 4800 },
    { day: 'Sun', online: 5600, offline: 3400 },
]

export const categoryData = [
    { name: 'Electronics', value: 35, color: '#6366f1' },
    { name: 'Clothing', value: 25, color: '#10b981' },
    { name: 'Food & Beverage', value: 20, color: '#f59e0b' },
    { name: 'Books', value: 12, color: '#3b82f6' },
    { name: 'Other', value: 8, color: '#8b5cf6' },
]

export const trafficData = [
    { month: 'Jan', organic: 3200, paid: 1800, referral: 900 },
    { month: 'Feb', organic: 3800, paid: 2100, referral: 1100 },
    { month: 'Mar', organic: 4200, paid: 2400, referral: 1300 },
    { month: 'Apr', organic: 3900, paid: 2200, referral: 1200 },
    { month: 'May', organic: 4800, paid: 2700, referral: 1500 },
    { month: 'Jun', organic: 5200, paid: 3100, referral: 1700 },
]

export const usersData = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah.j@example.com', role: 'Admin', status: 'Active', joined: 'Jan 12, 2024', avatar: 'SJ', orders: 142 },
    { id: 2, name: 'Michael Chen', email: 'm.chen@example.com', role: 'Manager', status: 'Active', joined: 'Feb 03, 2024', avatar: 'MC', orders: 89 },
    { id: 3, name: 'Emily Rodriguez', email: 'emily.r@example.com', role: 'User', status: 'Suspended', joined: 'Mar 18, 2024', avatar: 'ER', orders: 23 },
    { id: 4, name: 'James Wilson', email: 'j.wilson@example.com', role: 'Editor', status: 'Active', joined: 'Apr 05, 2024', avatar: 'JW', orders: 67 },
    { id: 5, name: 'Ava Thompson', email: 'ava.t@example.com', role: 'User', status: 'Active', joined: 'May 22, 2024', avatar: 'AT', orders: 34 },
    { id: 6, name: 'Liam Martinez', email: 'l.martinez@example.com', role: 'Manager', status: 'Active', joined: 'Jun 10, 2024', avatar: 'LM', orders: 112 },
    { id: 7, name: 'Olivia Brown', email: 'o.brown@example.com', role: 'User', status: 'Suspended', joined: 'Jul 01, 2024', avatar: 'OB', orders: 8 },
    { id: 8, name: 'Noah Davis', email: 'n.davis@example.com', role: 'Editor', status: 'Active', joined: 'Aug 14, 2024', avatar: 'ND', orders: 45 },
    { id: 9, name: 'Sophia Garcia', email: 's.garcia@example.com', role: 'Admin', status: 'Active', joined: 'Sep 28, 2024', avatar: 'SG', orders: 203 },
    { id: 10, name: 'Ethan Lee', email: 'e.lee@example.com', role: 'User', status: 'Active', joined: 'Oct 15, 2024', avatar: 'EL', orders: 19 },
    { id: 11, name: 'Isabella Clark', email: 'i.clark@example.com', role: 'Editor', status: 'Active', joined: 'Nov 02, 2024', avatar: 'IC', orders: 77 },
    { id: 12, name: 'Mason Lewis', email: 'm.lewis@example.com', role: 'User', status: 'Suspended', joined: 'Nov 20, 2024', avatar: 'ML', orders: 5 },
]

export const ordersData = [
    { id: '#ORD-001', customer: 'Sarah Johnson', product: 'Pro Plan Subscription', amount: '$299.00', status: 'Completed', date: 'Jan 15, 2025', method: 'Credit Card' },
    { id: '#ORD-002', customer: 'Michael Chen', product: 'Enterprise License', amount: '$999.00', status: 'Completed', date: 'Jan 16, 2025', method: 'PayPal' },
    { id: '#ORD-003', customer: 'Emily Rodriguez', product: 'Starter Pack', amount: '$49.00', status: 'Pending', date: 'Jan 18, 2025', method: 'Credit Card' },
    { id: '#ORD-004', customer: 'James Wilson', product: 'Team Plan', amount: '$599.00', status: 'Processing', date: 'Jan 20, 2025', method: 'Bank Transfer' },
    { id: '#ORD-005', customer: 'Ava Thompson', product: 'Pro Plan Subscription', amount: '$299.00', status: 'Completed', date: 'Jan 22, 2025', method: 'Credit Card' },
    { id: '#ORD-006', customer: 'Liam Martinez', product: 'Enterprise License', amount: '$999.00', status: 'Refunded', date: 'Jan 24, 2025', method: 'PayPal' },
    { id: '#ORD-007', customer: 'Olivia Brown', product: 'Starter Pack', amount: '$49.00', status: 'Failed', date: 'Jan 25, 2025', method: 'Credit Card' },
    { id: '#ORD-008', customer: 'Noah Davis', product: 'Team Plan', amount: '$599.00', status: 'Completed', date: 'Jan 27, 2025', method: 'Credit Card' },
    { id: '#ORD-009', customer: 'Sophia Garcia', product: 'Enterprise License', amount: '$999.00', status: 'Processing', date: 'Jan 28, 2025', method: 'Bank Transfer' },
    { id: '#ORD-010', customer: 'Ethan Lee', product: 'Pro Plan Subscription', amount: '$299.00', status: 'Completed', date: 'Feb 01, 2025', method: 'PayPal' },
    { id: '#ORD-011', customer: 'Isabella Clark', product: 'Starter Pack', amount: '$49.00', status: 'Pending', date: 'Feb 03, 2025', method: 'Credit Card' },
    { id: '#ORD-012', customer: 'Mason Lewis', product: 'Team Plan', amount: '$599.00', status: 'Failed', date: 'Feb 05, 2025', method: 'Bank Transfer' },
]

export const activityData = [
    { id: 1, type: 'user', message: 'New user Sarah Johnson registered', time: '2 min ago', icon: 'UserPlus', color: '#6366f1' },
    { id: 2, type: 'order', message: 'Order #ORD-002 completed successfully', time: '15 min ago', icon: 'CheckCircle', color: '#10b981' },
    { id: 3, type: 'alert', message: 'Server CPU usage exceeded 80%', time: '32 min ago', icon: 'AlertTriangle', color: '#f59e0b' },
    { id: 4, type: 'revenue', message: 'Revenue milestone $80K reached', time: '1 hr ago', icon: 'TrendingUp', color: '#3b82f6' },
    { id: 5, type: 'user', message: 'User Olivia Brown account suspended', time: '2 hr ago', icon: 'UserX', color: '#ef4444' },
    { id: 6, type: 'order', message: 'Order #ORD-001 payment received', time: '3 hr ago', icon: 'ShoppingCart', color: '#8b5cf6' },
]

export const notificationsData = [
    { id: 1, title: 'New subscription plan purchased', desc: 'Enterprise plan by Michael Chen', time: '5 min ago', read: false, icon: 'CreditCard', color: '#6366f1' },
    { id: 2, title: 'Server resource alert', desc: 'Database storage at 85% capacity', time: '20 min ago', read: false, icon: 'Server', color: '#f59e0b' },
    { id: 3, title: 'New support ticket', desc: 'Ticket #4521 from Ava Thompson', time: '1 hr ago', read: false, icon: 'MessageSquare', color: '#3b82f6' },
    { id: 4, title: 'Monthly report ready', desc: 'January 2025 analytics report', time: '3 hr ago', read: true, icon: 'FileText', color: '#10b981' },
    { id: 5, title: 'Security login alert', desc: 'New login from Chicago, USA', time: '5 hr ago', read: true, icon: 'Shield', color: '#ef4444' },
    { id: 6, title: 'Team member invited', desc: 'Noah Davis joined your workspace', time: '1 day ago', read: true, icon: 'UserPlus', color: '#8b5cf6' },
]

export const performanceData = [
    { month: 'Jan', pageViews: 42000, sessions: 28000, bounceRate: 42 },
    { month: 'Feb', pageViews: 48000, sessions: 32000, bounceRate: 39 },
    { month: 'Mar', pageViews: 55000, sessions: 38000, bounceRate: 36 },
    { month: 'Apr', pageViews: 51000, sessions: 35000, bounceRate: 38 },
    { month: 'May', pageViews: 62000, sessions: 42000, bounceRate: 34 },
    { month: 'Jun', pageViews: 68000, sessions: 47000, bounceRate: 31 },
]
