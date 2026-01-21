import React, { useState, useEffect } from 'react'
import { Package, ShoppingCart, AlertCircle, Users } from 'lucide-react'

export default function Dashboard() {
    const [stats, setStats] = useState({ totalStock: 0, dailySales: 0, lowStockCount: 0, totalCustomers: 0 })

    useEffect(() => {
        fetch('/api/dashboard/stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error("Failed to fetch stats:", err))
    }, [])

    return (
        <div className="grid grid-responsive gap-6">
            <StatCard icon={<Package className="text-primary" />} label="Total Stock" value={stats.totalStock.toLocaleString()} trend="Live" />
            <StatCard icon={<ShoppingCart className="text-accent" />} label="Daily Sales" value={`₹${stats.dailySales.toFixed(2)}`} trend="Today" />
            <StatCard icon={<AlertCircle className="text-danger" />} label="Low Stock" value={stats.lowStockCount} trend="Action Needed" danger={stats.lowStockCount > 0} />
            <StatCard icon={<Users className="text-warning" />} label="Total Customers" value={stats.totalCustomers} trend="Active" />
        </div>
    )
}

function StatCard({ icon, label, value, trend, danger }) {
    return (
        <div className="glass-card p-6 flex flex-col gap-3">
            <div className="flex justify-between items-start">
                <div className="p-3 bg-white/5 rounded-xl">{icon}</div>
                <span className={`text-sm font-bold ${danger ? 'text-danger' : 'text-accent'}`}>{trend}</span>
            </div>
            <div>
                <p className="text-muted text-sm font-medium">{label}</p>
                <h3 className="text-3xl font-bold">{value}</h3>
            </div>
        </div>
    )
}
