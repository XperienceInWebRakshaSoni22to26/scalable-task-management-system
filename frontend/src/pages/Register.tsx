import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {
                username, 
                email, 
                password,
                firstName,
                lastName
            });
            navigate('/login');
        } catch (err) {
            console.error(err);
            alert('Registration failed! Please check your fields.');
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
                <h2>Join Mission</h2>
                <p>Start your journey to productivity</p>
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
                        <User style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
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
                        <Mail style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--text-muted)' }} size={20} />
                        <input 
                            type="email" 
                            placeholder="Email" 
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
                    <button type="submit" className="primary-btn">Create Account</button>
                </form>
                <div style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Already have an account? <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary)' }}>Login</Link>
                </div>
            </motion.div>
        </div>
    );
};
