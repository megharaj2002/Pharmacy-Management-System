import React, { useState } from 'react'
import { Search, ShoppingCart, Trash2 } from 'lucide-react'

export default function Sales({ medicines }) {
    const [searchTerm, setSearchTerm] = useState('')
    const [cart, setCart] = useState([])
    const [loading, setLoading] = useState(false)

    // Filter medicines based on search
    const filteredMedicines = medicines.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) && m.stock > 0
    )

    const addToCart = (medicine) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === medicine.id)
            if (existing) {
                if (existing.quantity >= medicine.stock) return prev; // Stock limit
                return prev.map(item => item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item)
            }
            return [...prev, { ...medicine, quantity: 1 }]
        })
    }

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id))
    }

    const updateQuantity = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta)
                const stock = medicines.find(m => m.id === id)?.stock || 0
                return { ...item, quantity: Math.min(newQty, stock) }
            }
            return item
        }))
    }

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        setLoading(true);
        try {
            const salesData = {
                customerId: 1, // Default to generic customer for now
                totalAmount: cartTotal,
                items: cart.map(item => ({
                    medicineId: item.id,
                    quantity: item.quantity,
                    pricePerUnit: item.price,
                    totalPrice: item.price * item.quantity
                }))
            };

            const response = await fetch('/api/sales', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(salesData)
            });

            if (response.ok) {
                alert('Sale processed successfully!');
                setCart([]);
                // Reload to update stock
                window.location.reload();
            } else {
                alert('Failed to process sale.');
            }
        } catch (error) {
            console.error(error);
            alert('Error processing sale.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex gap-6 h-[calc(100vh-140px)]">
            {/* Left: Product Search */}
            <div className="flex-grow flex flex-col gap-4">
                <div className="glass-card p-4 flex items-center gap-3 max-w-2xl">
                    <Search className="text-muted" />
                    <input
                        className="bg-transparent border-none outline-none w-full text-lg"
                        placeholder="Search medicines to sell..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="grid grid-responsive-cards gap-4 overflow-y-auto pr-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
                    {filteredMedicines.map(m => (
                        <div key={m.id} className="glass-card p-4 flex justify-between items-center hover:bg-white/5 transition-colors cursor-pointer" onClick={() => addToCart(m)}>
                            <div>
                                <h3 className="font-bold">{m.name}</h3>
                                <div className="flex gap-3 text-sm text-muted mt-1">
                                    <span>Stock: {m.stock}</span>
                                    <span>Batch: {m.batchNumber}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-accent font-bold text-lg">₹{m.price.toFixed(2)}</div>
                                <button className="btn btn-outline text-xs mt-2 py-1 px-2">Add</button>
                            </div>
                        </div>
                    ))}
                    {filteredMedicines.length === 0 && (
                        <div className="col-span-2 text-center text-muted py-10">No medicines found</div>
                    )}
                </div>
            </div>

            {/* Right: Cart */}
            <div className="w-96 glass-card flex flex-col h-full">
                <div className="p-4 border-b border-white/5 bg-white/5">
                    <h2 className="font-bold text-lg flex items-center gap-2">
                        <ShoppingCart size={20} /> Current Sale
                    </h2>
                </div>

                <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3">
                    {cart.map(item => (
                        <div key={item.id} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                            <div className="flex-grow">
                                <div className="font-medium">{item.name}</div>
                                <div className="text-xs text-muted">₹{item.price.toFixed(2)} x {item.quantity}</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1 bg-black/20 rounded-lg">
                                    <button className="p-1 hover:text-accent" onClick={() => updateQuantity(item.id, -1)}>-</button>
                                    <span className="text-sm w-4 text-center">{item.quantity}</span>
                                    <button className="p-1 hover:text-accent" onClick={() => updateQuantity(item.id, 1)}>+</button>
                                </div>
                                <div className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</div>
                                <button className="text-danger hover:text-red-400" onClick={() => removeFromCart(item.id)}><Trash2 size={16} /></button>
                            </div>
                        </div>
                    ))}
                    {cart.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-full text-muted">
                            <ShoppingCart size={48} className="mb-2 opacity-50" />
                            <p className="font-medium">Cart is empty</p>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-white/5 bg-white/5">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-muted">Total</span>
                        <span className="text-3xl font-bold text-accent">₹{cartTotal.toFixed(2)}</span>
                    </div>
                    <button
                        className={`btn btn-primary w-full justify-center py-4 text-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={handleCheckout}
                        disabled={loading || cart.length === 0}
                    >
                        {loading ? 'Processing...' : 'Complete Sale'}
                    </button>
                </div>
            </div>

            <style>{`
                .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
                .col-span-2 { grid-column: span 2; }
                .h-\[calc\(100vh-140px\)\] { height: calc(100vh - 140px); }
                .w-96 { width: 24rem; }
                .h-full { height: 100%; }
                .bg-black\/20 { background-color: rgba(0, 0, 0, 0.2); }
                .overflow-y-auto { overflow-y: auto; }
            `}</style>
        </div>
    )
}
