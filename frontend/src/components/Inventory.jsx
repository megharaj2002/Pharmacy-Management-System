import React, { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'

export default function Inventory({ medicines, setMedicines }) {
    const [showAdd, setShowAdd] = useState(false)
    const [formData, setFormData] = useState({ name: '', batch: '', manufacturer: '', price: '', stock: '', expiryDate: '' })
    const [isEditing, setIsEditing] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const method = isEditing ? 'PUT' : 'POST'
        const body = {
            ...formData,
            id: isEditing ? isEditing.id : undefined,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock)
        }

        try {
            const res = await fetch('/api/medicines', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            })
            if (res.ok) {
                // Refresh medicines
                const newMeds = await fetch('/api/medicines').then(r => r.json())
                setMedicines(newMeds)
                setShowAdd(false)
                setIsEditing(null)
                setFormData({ name: '', batch: '', manufacturer: '', price: '', stock: '', expiryDate: '' })
            }
        } catch (err) {
            console.error(err)
            alert("Failed to save medicine")
        }
    }

    const handleDelete = async (id) => {
        if (!confirm("Delete this medicine?")) return
        try {
            await fetch(`/api/medicines/${id}`, { method: 'DELETE' })
            setMedicines(medicines.filter(m => m.id !== id))
        } catch (err) {
            console.error(err)
        }
    }

    const startEdit = (m) => {
        setFormData({
            name: m.name, batch: m.batchNumber || m.batch, manufacturer: m.manufacturer || '',
            price: m.price, stock: m.stock, expiryDate: m.expiryDate || ''
        })
        setIsEditing(m)
        setShowAdd(true)
    }

    return (
        <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-xl font-bold">Medicine Inventory</h2>
                <button className="btn btn-primary" onClick={() => { setIsEditing(null); setFormData({ name: '', batch: '', manufacturer: '', price: '', stock: '', expiryDate: '' }); setShowAdd(true); }}>
                    <Plus size={18} /> Add New
                </button>
            </div>

            {showAdd && (
                <div className="p-6 bg-white/5 border-b border-white/5">
                    <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4">
                        <input className="p-3 rounded bg-black/20 border border-white/10 text-white" placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                        <input className="p-3 rounded bg-black/20 border border-white/10 text-white" placeholder="Batch" value={formData.batch} onChange={e => setFormData({ ...formData, batch: e.target.value })} required />
                        <input className="p-3 rounded bg-black/20 border border-white/10 text-white" placeholder="Manufacturer" value={formData.manufacturer} onChange={e => setFormData({ ...formData, manufacturer: e.target.value })} />
                        <input className="p-3 rounded bg-black/20 border border-white/10 text-white" type="number" placeholder="Price" step="0.01" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                        <input className="p-3 rounded bg-black/20 border border-white/10 text-white" type="number" placeholder="Stock" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} required />
                        <input className="p-3 rounded bg-black/20 border border-white/10 text-white" type="date" placeholder="Expiry" value={formData.expiryDate} onChange={e => setFormData({ ...formData, expiryDate: e.target.value })} />
                        <div className="col-span-3 flex gap-2 justify-end">
                            <button type="button" className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button>
                            <button type="submit" className="btn btn-primary">Save Medicine</button>
                        </div>
                    </form>
                </div>
            )}

            <table className="w-full text-left">
                <thead>
                    <tr className="bg-white/5 border-b border-white/5">
                        <th className="p-4 text-sm font-semibold text-muted">ID</th>
                        <th className="p-4 text-sm font-semibold text-muted">Name</th>
                        <th className="p-4 text-sm font-semibold text-muted">Batch</th>
                        <th className="p-4 text-sm font-semibold text-muted">Stock</th>
                        <th className="p-4 text-sm font-semibold text-muted">Price</th>
                        <th className="p-4 text-sm font-semibold text-muted">Status</th>
                        <th className="p-4 text-sm font-semibold text-muted">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {medicines.map(m => (
                        <tr key={m.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="p-4 font-medium">#{m.id}</td>
                            <td className="p-4 font-bold">{m.name}</td>
                            <td className="p-4 text-muted">{m.batch || m.batchNumber}</td>
                            <td className="p-4">{m.stock}</td>
                            <td className="p-4 font-bold">₹{m.price.toFixed(2)}</td>
                            <td className="p-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${m.stock > 20 ? 'bg-accent/20 text-accent' :
                                    m.stock > 0 ? 'bg-warning/20 text-warning' : 'bg-danger/20 text-danger'
                                    }`}>
                                    {m.stock > 20 ? 'In Stock' : (m.stock > 0 ? 'Low Stock' : 'Out of Stock')}
                                </span>
                            </td>
                            <td className="p-4">
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-white/10 rounded-lg text-accent" onClick={() => startEdit(m)}><Plus size={16} /></button>
                                    <button className="p-2 hover:bg-danger/10 text-danger rounded-lg" onClick={() => handleDelete(m.id)}><Trash2 size={16} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <style>{`
        th { border-bottom: 1px solid rgba(255,255,255,0.05); }
        td { vertical-align: middle; }
        .bg-accent/20 { background-color: rgba(0, 255, 136, 0.1); }
        .text-accent { color: #00ff88; }
        .bg-warning/20 { background-color: rgba(255, 204, 0, 0.1); }
        .text-warning { color: #ffcc00; }
        .bg-danger/20 { background-color: rgba(255, 77, 77, 0.1); }
        .grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
      `}</style>
        </div>
    )
}
