import React, { useState } from 'react'
import { Pill } from 'lucide-react'

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('admin')
    const [password, setPassword] = useState('admin123')

    return (
        <div className="min-height-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-accent/20 rounded-full blur-[100px]" />

            <div className="glass-card w-full max-w-5xl grid grid-cols-2 overflow-hidden min-h-[600px] shadow-2xl relative z-10">
                {/* Left Side - Hero */}
                <div className="p-12 flex flex-col justify-between bg-white/5 border-r border-white/5 relative">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/20 rounded-lg">
                            <Pill className="text-primary" size={24} />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Anudip Pharmacy</span>
                    </div>

                    <div className="space-y-6 z-10">
                        <h1 className="text-5xl font-bold leading-tight">
                            Smart <span className="text-gradient">Pharmacy</span><br />
                            Management
                        </h1>
                        <p className="text-lg text-muted max-w-md">
                            Streamline your inventory, manage customers, and track sales in real-time with our advanced platform.
                        </p>
                    </div>

                    <div className="flex gap-4 text-sm text-muted font-medium">
                        <span>© 2026 Anudip</span>
                        <span>v1.0.0</span>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-1/2 right-[-20%] w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
                </div>

                {/* Right Side - Form */}
                <div className="p-8 bg-black/20 backdrop-blur-md" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                    <div className="max-w-sm mx-auto w-full m-auto">
                        <div className="mb-10 text-center">
                            <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
                            <p className="text-muted">Please enter your details to sign in.</p>
                        </div>

                        <form onSubmit={(e) => { e.preventDefault(); onLogin({ role: 'ADMIN', name: 'Admin User' }); }} className="flex flex-col gap-5">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-muted px-1">Username</label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        value={username} onChange={e => setUsername(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-4 outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium"
                                        placeholder="Enter username"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-muted px-1">Password</label>
                                <div className="relative group">
                                    <input
                                        type="password"
                                        value={password} onChange={e => setPassword(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-4 outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <a href="#" className="text-sm text-primary hover:text-primary/80 transition-colors">Forgot password?</a>
                            </div>
                            <button type="submit" className="btn btn-primary w-full justify-center p-4 text-lg font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 mt-2">
                                Sign In →
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <style>{`
                .grid { display: grid; }
                .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
                .min-h-\[600px\] { min-height: 600px; }
                .text-5xl { font-size: 3rem; line-height: 1.1; }
                .space-y-6 > * + * { margin-top: 1.5rem; }
                .leading-tight { line-height: 1.25; }
                .max-w-5xl { max-width: 64rem; }
                .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
                .text-gradient { background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
                .blur-\[120px\] { filter: blur(120px); }
                .blur-\[100px\] { filter: blur(100px); }
                .blur-\[80px\] { filter: blur(80px); }
                .bg-gradient-to-br { background-image: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
                .from-gray-900 { --tw-gradient-from: #111827; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(17, 24, 39, 0)); }
                .to-black { --tw-gradient-to: #000000; }
                
                .grid-responsive-cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 16px;
                }
            `}</style>
        </div>
    )
}
