import React, { useState, useEffect } from 'react'
import { Plus, Users, Trash2 } from 'lucide-react'

export default function Customers() {
    const [customers, setCustomers] = useState([])
    const [showAdd, setShowAdd] = useState(false)
    const [formData, setFormData] = useState({ name: '', phone: '', email: '' })
    const [isEditing, setIsEditing] = useState(null)

    useEffect(() => {
        fetchCustomers()
    }, [])

    const fetchCustomers = () => {
        fetch('/api/customers').then(res => res.json()).then(data => setCustomers(data))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const method = isEditing ? 'PUT' : 'POST'
        const body = { ...formData, id: isEditing ? isEditing.id : undefined }

        try {
            await fetch('/api/customers', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            })
            fetchCustomers()
            setShowAdd(false)
            setFormData({ name: '', phone: '', email: '' })
            setIsEditing(null)
        } catch (err) {
            console.error(err)
        }
    }

    const handleDelete = async (id) => {
        if (!confirm("Delete this customer?")) return
        await fetch(`/api/customers/${id}`, { method: 'DELETE' })
        fetchCustomers()
    }

    const startEdit = (c) => {
        setFormData({ name: c.name, phone: c.phone, email: c.email })
        setIsEditing(c)
        setShowAdd(true)
    }

    return (
        <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-xl font-bold">Customer Management</h2>
                <button className="btn btn-primary" onClick={() => { setIsEditing(null); setFormData({ name: '', phone: '', email: '' }); setShowAdd(true); }}>
                    <Plus size={18} /> Add Customer
                </button>
            </div>

            {showAdd && (
                <div className="p-6 bg-white/5 border-b border-white/5">
                    <form onSubmit={handleSubmit} className="flex gap-4 items-end">
                        <div className="flex-grow">
                            <label className="text-xs text-muted mb-1 block">Full Name</label>
                            <input className="p-3 w-full rounded bg-black/20 border border-white/10 text-white" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                        </div>
                        <div className="flex-grow">
                            <label className="text-xs text-muted mb-1 block">Phone Number</label>
                            <input className="p-3 w-full rounded bg-black/20 border border-white/10 text-white" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
                        </div>
                        <div className="flex-grow">
                            <label className="text-xs text-muted mb-1 block">Email Address</label>
                            <input className="p-3 w-full rounded bg-black/20 border border-white/10 text-white" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                        </div>
                        <button type="submit" className="btn btn-primary h-[46px]">Save</button>
                        <button type="button" className="btn btn-outline h-[46px]" onClick={() => setShowAdd(false)}>Cancel</button>
                    </form>
                </div>
            )}

            <table className="w-full text-left">
                <thead>
                    <tr className="bg-white/5 border-b border-white/5">
                        <th className="p-4 text-sm font-semibold text-muted">ID</th>
                        <th className="p-4 text-sm font-semibold text-muted">Name</th>
                        <th className="p-4 text-sm font-semibold text-muted">Phone</th>
                        <th className="p-4 text-sm font-semibold text-muted">Email</th>
                        <th className="p-4 text-sm font-semibold text-muted">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map(c => (
                        <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="p-4 text-muted">#{c.id}</td>
                            <td className="p-4 font-bold">{c.name}</td>
                            <td className="p-4">{c.phone}</td>
                            <td className="p-4 text-muted">{c.email}</td>
                            <td className="p-4">
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-white/10 rounded-lg text-primary" onClick={() => startEdit(c)}><Users size={16} /></button>
                                    <button className="p-2 hover:bg-danger/10 text-danger rounded-lg" onClick={() => handleDelete(c.id)}><Trash2 size={16} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {customers.length === 0 && (
                        <tr><td colSpan="5" className="p-8 text-center text-muted">No customers found</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
