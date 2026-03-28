import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Users, BarChart, ShieldCheck, ArrowLeft, MoreVertical, Search, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

interface UserData {
    id: string;
    username: string;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
}

export const Admin = () => {
    const [users, setUsers] = useState<UserData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
                setUsers(res.data);
            } catch (err) {
                setError('Failed to fetch user list');
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1
          }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="dashboard-page" style={{ padding: '40px 20px' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <Link to="/dashboard" style={{ color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', borderRadius: '12px' }}>
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, background: 'linear-gradient(to right, #c084fc, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Admin Command
                            </h1>
                            <p style={{ color: 'var(--text-muted)' }}>Global system administration & user metrics</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ background: 'rgba(192, 132, 252, 0.1)', color: 'var(--accent-purple)', padding: '8px 16px', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <ShieldCheck size={14} /> Active Secure Mode
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="task-card" style={{ borderLeft: '4px solid var(--accent-purple)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>Global Users</p>
                                <h3 style={{ fontSize: '3rem', fontWeight: 900, marginTop: '8px' }}>{users.length}</h3>
                            </div>
                            <div style={{ background: 'rgba(192, 132, 252, 0.1)', borderRadius: '20px', padding: '16px', color: 'var(--accent-purple)', height: 'fit-content' }}>
                                <Users size={32} />
                            </div>
                        </div>
                    </motion.div>
                    
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1, transition: { delay: 0.1 } }} className="task-card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>System Health</p>
                                <h3 style={{ fontSize: '3rem', fontWeight: 900, marginTop: '8px' }}>100%</h3>
                            </div>
                            <div style={{ background: 'rgba(56, 189, 248, 0.1)', borderRadius: '20px', padding: '16px', color: 'var(--accent-blue)', height: 'fit-content' }}>
                                <BarChart size={32} />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Users List */}
                <div style={{ background: 'rgba(30, 41, 59, 0.5)', backdropFilter: 'blur(20px)', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.05)', padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Registered Personnel</h2>
                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', padding: '0 16px', borderRadius: '12px' }}>
                            <Search size={18} color="var(--text-muted)" />
                            <input placeholder="Search records..." style={{ background: 'transparent', border: 'none', borderBottom: 'none', color: 'white', padding: '12px', fontSize: '0.9rem', width: '180px' }} />
                        </div>
                    </div>

                    <motion.div variants={containerVariants} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {loading ? (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px' }}>Accessing database...</p>
                        ) : users.map(u => (
                            <motion.div variants={itemVariants} key={u.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: `linear-gradient(135deg, ${u.role === 'admin' ? 'var(--accent-purple)' : 'var(--primary)'}, transparent)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.2rem', color: 'white' }}>
                                        {u.firstName?.[0] || 'U'}
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{u.firstName} {u.lastName}</h4>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>@{u.username} • {u.email}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', background: u.role === 'admin' ? 'rgba(192, 132, 252, 0.15)' : 'rgba(255,255,255,0.05)', color: u.role === 'admin' ? 'var(--accent-purple)' : 'var(--text-muted)', padding: '4px 12px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        {u.role === 'admin' && <ShieldAlert size={12} />} {u.role}
                                    </span>
                                    <button style={{ color: 'var(--text-muted)', background: 'none' }}><MoreVertical size={20} /></button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
            {error && <div style={{ position: 'fixed', bottom: '20px', right: '20px', background: 'var(--danger)', color: 'white', padding: '12px 24px', borderRadius: '12px' }}>{error}</div>}
        </div>
    );
};
