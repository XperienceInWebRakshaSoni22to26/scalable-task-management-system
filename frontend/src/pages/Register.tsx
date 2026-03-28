import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {
                email, 
                password,
                firstName,
                lastName
            });
            // Setting a flag so the Login page shows a success message
            localStorage.setItem('register_success', 'true');
            navigate('/');
        } catch (err: any) {
            console.error(err);
            if (err.response?.status === 409) {
                setError('Email is already registered. Try logging in!');
            } else if (err.response?.status === 400) {
                setError('Mission profile incomplete. Fill all fields.');
            } else {
                setError('Database connection offline. Check backend.');
            }
        }
    };

    return (
        <div className="auth-page">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card"
                style={{ maxWidth: '500px' }}
            >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                    <div style={{ padding: '16px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '20px', color: 'var(--primary)' }}>
                        <UserPlus size={40} />
                    </div>
                </div>
                <h2>Establish ID</h2>
                <p>Register to begin your mission</p>

                <AnimatePresence>
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{ 
                                background: 'rgba(239, 68, 68, 0.15)', 
                                border: '1px solid rgba(239, 68, 68, 0.2)', 
                                color: '#fca5a5', 
                                padding: '12px 16px', 
                                borderRadius: '16px', 
                                marginBottom: '20px',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                        >
                            <AlertCircle size={18} />
                            {error}
                        </motion.div>
                    )}
                </AnimatePresence>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <User style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
                            <input 
                                type="text" 
                                placeholder="First Name" 
                                value={firstName} 
                                onChange={(e) => setFirstName(e.target.value)} 
                                style={{ paddingLeft: '44px', width: '100%' }}
                                required
                            />
                        </div>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <User style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
                            <input 
                                type="text" 
                                placeholder="Last Name" 
                                value={lastName} 
                                onChange={(e) => setLastName(e.target.value)} 
                                style={{ paddingLeft: '44px', width: '100%' }}
                                required
                            />
                        </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Mail style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
                        <input 
                            type="email" 
                            placeholder="Email Address" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            style={{ paddingLeft: '44px', width: '100%' }}
                            required
                        />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Lock style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            style={{ paddingLeft: '44px', width: '100%' }}
                            required
                            minLength={6}
                        />
                    </div>
                    <button type="submit" className="primary-btn">Finalize ID</button>
                </form>
                <div style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Already have an ID? <Link to="/" style={{ fontWeight: 700, color: 'var(--primary)' }}>Authenticate Here</Link>
                </div>
            </motion.div>
        </div>
    );
};
