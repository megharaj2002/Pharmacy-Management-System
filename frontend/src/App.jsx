import React, { useState, useEffect } from 'react'
import { Pill, Users, BarChart3, ShoppingCart, LogOut, Package, Search } from 'lucide-react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Inventory from './components/Inventory'
import Sales from './components/Sales'
import Customers from './components/Customers'

export default function App() {
    const [user, setUser] = useState(null)
    const [view, setView] = useState('dashboard')
    const [medicines, setMedicines] = useState([])

    useEffect(() => {
        if (user) {
            fetch('/api/medicines')
                .then(res => res.json())
                .then(data => setMedicines(data))
                .catch(err => console.error("Failed to fetch medicines:", err))
        }
    }, [user])

    if (!user) return <Login onLogin={setUser} />

    return (
        <div className="flex min-height-screen">
            {/* Sidebar */}
            <aside className="w-64 glass-card m-4 p-6 flex flex-col gap-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg">
                        <Pill className="text-primary" size={24} />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Anudip<br /><span className="text-muted text-sm font-medium">Pharmacy</span></h2>
                </div>

                <nav className="flex-grow flex flex-col gap-2">
                    <NavItem icon={<BarChart3 size={20} />} label="Dashboard" active={view === 'dashboard'} onClick={() => setView('dashboard')} />
                    <NavItem icon={<Package size={20} />} label="Inventory" active={view === 'inventory'} onClick={() => setView('inventory')} />
                    <NavItem icon={<ShoppingCart size={20} />} label="Sales" active={view === 'sales'} onClick={() => setView('sales')} />
                    {user.role === 'ADMIN' && (
                        <NavItem icon={<Users size={20} />} label="Customers" active={view === 'customers'} onClick={() => setView('customers')} />
                    )}
                </nav>

                <button className="btn btn-outline w-full justify-center text-danger hover:bg-danger/10" onClick={() => setUser(null)}>
                    <LogOut size={18} /> Logout
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold mb-1">Welcome back, {user.name}</h1>
                        <p className="text-muted">Here's what's happening today.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="glass-card px-4 py-2 flex items-center gap-2">
                            <Search size={18} className="text-muted" />
                            <input type="text" placeholder="Search anything..." className="bg-transparent border-none outline-none text-sm w-48" />
                        </div>
                    </div>
                </header>

                {view === 'dashboard' && <Dashboard />}
                {view === 'inventory' && <Inventory medicines={medicines} setMedicines={setMedicines} />}
                {view === 'sales' && <Sales medicines={medicines} />}
                {view === 'customers' && <Customers />}
            </main>

            <style>{`
        /* Global utility classes are now in index.css. 
           Keeping specific layout overrides here if any. */
        .flex { display: flex; } /* Ensure flex is available if not picked up */
      `}</style>
        </div>
    )
}

function NavItem({ icon, label, active, onClick }) {
    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${active ? 'btn-primary' : 'hover:bg-white/5'}`}
        >
            {icon}
            <span className="font-medium">{label}</span>
        </div>
    )
}
