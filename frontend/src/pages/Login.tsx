import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { login, token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Check for registration success message
        if (localStorage.getItem('register_success')) {
            setSuccess('Mission Account Created! You can now Sign In.');
            localStorage.removeItem('register_success');
        }

        if (token) navigate('/dashboard');
    }, [token, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const resp = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
                email,
                password
            });
            const { accessToken, user } = resp.data;
            login(accessToken, user);
            navigate('/dashboard');
        } catch (err: any) {
            console.error(err);
            if (err.response?.status === 401) {
                setError('Authentication failed. Check your password or Register if you haven\'t yet.');
            } else if (err.response?.status === 404) {
                setError('Account not found. Please register first!');
            } else {
                setError('Internal mission failure. Is the backend online?');
            }
        }
    };

    return (
        <div className="auth-page">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="auth-card"
            >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                    <div style={{ padding: '16px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '20px', color: 'var(--primary)' }}>
                        <LogIn size={40} />
                    </div>
                </div>
                <h2>Mission Terminal</h2>
                <p>Identify yourself to continue</p>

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
                    {success && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{ 
                                background: 'rgba(34, 197, 94, 0.15)', 
                                border: '1px solid rgba(34, 197, 94, 0.2)', 
                                color: '#86efac', 
                                padding: '12px 16px', 
                                borderRadius: '16px', 
                                marginBottom: '20px',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                        >
                            <CheckCircle2 size={18} />
                            {success}
                        </motion.div>
                    )}
                </AnimatePresence>

                <form onSubmit={handleSubmit}>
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
                        />
                    </div>
                    <button type="submit" className="primary-btn">Engage Session</button>
                </form>
                <div style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    New to the mission? <Link to="/register" style={{ fontWeight: 700, color: 'var(--primary)' }}>Enlist Now</Link>
                </div>
            </motion.div>
        </div>
    );
};
