import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

export const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const resp = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
                username,
                password
            });
            const { access_token, user } = resp.data;
            login(access_token, user);
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert('Login failed! Check credentials.');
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
                <h2>Welcome Back</h2>
                <p>Sign in to manage your mission</p>
                <form onSubmit={handleSubmit}>
                    <div style={{ position: 'relative' }}>
                        <Mail style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
                        <input 
                            type="text" 
                            placeholder="Username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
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
                    <button type="submit" className="primary-btn">Sign In</button>
                </form>
                <div style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Don't have an account? <Link to="/register" style={{ fontWeight: 700, color: 'var(--primary)' }}>Register</Link>
                </div>
                <div style={{ marginTop: '32px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '16px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <CheckCircle size={14} color="var(--success)" />
                        <strong>Demo Admin:</strong> admin / adminpass
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircle size={14} color="var(--success)" />
                        <strong>Test Email:</strong> admin1@gmail.com
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
