import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Plus, 
  CheckCircle, 
  Trash2, 
  LogOut, 
  Clock, 
  Layout, 
  X, 
  Edit, 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'done';
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editFormData, setEditFormData] = useState({ title: '', description: '' });
  
  const { user, logout, token, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && token) fetchTasks();
    // If not authenticated, skip fetch — AuthContext will redirect or handle state
  }, [token, loading]);

  const fetchTasks = async () => {
    try {
      const resp = await axios.get<Task[]>(`${import.meta.env.VITE_API_URL}/tasks`);
      setTasks(resp.data);
    } catch (err: any) {
      setError('Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resp = await axios.post<Task>(`${import.meta.env.VITE_API_URL}/tasks`, newTask);
      setTasks([resp.data, ...tasks]);
      setNewTask({ title: '', description: '' });
      setIsAddingTask(false);
    } catch (err: any) {
      setError('Failed to add task');
    }
  };

  const startEditing = (task: Task) => {
    setEditingTask(task);
    setEditFormData({ title: task.title, description: task.description || '' });
  };

  const handleUpdateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    try {
      const resp = await axios.patch<Task>(`${import.meta.env.VITE_API_URL}/tasks/${editingTask.id}`, editFormData);
      setTasks(tasks.map(t => t.id === editingTask.id ? resp.data : t));
      setEditingTask(null);
    } catch (err: any) {
      setError('Failed to update task');
    }
  };

  const toggleTaskStatus = async (task: Task) => {
    const nextStatus = task.status === 'done' ? 'open' : 'done';
    try {
      const resp = await axios.patch<Task>(`${import.meta.env.VITE_API_URL}/tasks/${task.id}`, { status: nextStatus });
      setTasks(tasks.map(t => t.id === task.id ? resp.data : t));
    } catch (err: any) {
      setError('Failed to update task status');
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/tasks/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err: any) {
      setError('Failed to delete task');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Stagger animation variants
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
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    show: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <div className="dashboard-page">
      <div className="container" style={{ maxWidth: '840px' }}>
        
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px', flexWrap: 'wrap', gap: '20px' }} className="animate-fade-in">
          <div>
            <h1 style={{ fontSize: '2.4rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 900, lineHeight: 1.1 }}>
              Mission Control
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '4px' }}>Welcome back, <strong>{user?.firstName}</strong>. You have {tasks.filter(t => t.status !== 'done').length} pending missions.</p>
          </div>
            <div style={{ display: 'flex', gap: '12px' }}>
                {user?.role === 'admin' && (
                    <Link to="/admin" className="logout-btn" style={{ background: 'rgba(192, 132, 252, 0.1)', color: 'var(--accent-purple)', borderColor: 'rgba(192, 132, 252, 0.2)' }}>
                        <Layout size={18} style={{ marginRight: '8px' }} /> Command Room
                    </Link>
                )}
                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={18} style={{ marginRight: '8px' }} /> Logout
                </button>
            </div>
        </header>

        {/* Create Task Button */}
        <div style={{ marginBottom: '40px' }}>
          {!isAddingTask ? (
            <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsAddingTask(true)} 
                className="create-task-trigger"
            >
              <Plus size={24} /> New Task Assignment
            </motion.button>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="task-form-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Initialize Mission</h3>
                <button onClick={() => setIsAddingTask(false)} style={{ background: 'none', color: 'var(--text-muted)' }}><X /></button>
              </div>
              <form onSubmit={addTask}>
                <input placeholder="Mission Name" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} required />
                <textarea placeholder="Mission Details (Technical Specs)" value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} style={{ minHeight: '100px' }} />
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <button type="submit" className="primary-btn" style={{ flex: 1 }}>Deploy Mission</button>
                  <button type="button" onClick={() => setIsAddingTask(false)} className="secondary-btn" style={{ flex: 1 }}>Abort</button>
                </div>
              </form>
            </motion.div>
          )}
        </div>

        {/* Tasks List */}
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          {isLoading ? (
            <div className="flex-center" style={{ padding: '80px' }}>
              <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  style={{ width: '44px', height: '44px', border: '5px solid rgba(255,255,255,0.05)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}
              />
            </div>
          ) : tasks.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-center" style={{ padding: '80px', flexDirection: 'column', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.02)', borderRadius: '32px', border: '1px dashed rgba(255,255,255,0.1)' }}>
              <Layout size={64} style={{ marginBottom: '20px', opacity: 0.2 }} />
              <p style={{ fontSize: '1.1rem' }}>No missions active. Ready for launch?</p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {tasks.map(task => (
                <motion.div 
                  key={task.id} 
                  variants={itemVariants}
                  layout
                  className={`task-card ${task.status === 'done' ? 'completed' : ''}`}
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.25rem', textDecoration: task.status === 'done' ? 'line-through' : 'none', fontWeight: 700, letterSpacing: '-0.02em' }}>{task.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '6px', lineHeight: 1.4 }}>{task.description}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '16px', fontSize: '0.85rem', fontWeight: 600 }}>
                      {task.status === 'done' ? (
                        <div style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 12px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CheckCircle size={14} /> Mission Accomplished
                        </div>
                      ) : (
                        <div style={{ color: 'var(--accent-blue)', background: 'rgba(56, 189, 248, 0.1)', padding: '4px 12px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Clock size={14} /> Active Deployment
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => toggleTaskStatus(task)} className="action-btn" style={{ color: task.status === 'done' ? 'var(--text-muted)' : 'var(--success)' }}>
                      <CheckCircle size={22} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => startEditing(task)} className="action-btn" style={{ color: 'var(--primary)' }}>
                      <Edit size={22} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => deleteTask(task.id)} className="action-btn" style={{ color: '#f43f5e' }}>
                      <Trash2 size={22} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </motion.div>

        {/* Edit Modal */}
        <AnimatePresence>
          {editingTask && (
            <div className="modal-overlay">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.9, y: 20 }} 
                className="modal-content"
                style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                  <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Reprogram Mission</h2>
                  <button onClick={() => setEditingTask(null)} style={{ background: 'none', color: 'var(--text-muted)' }}><X /></button>
                </div>
                <form onSubmit={handleUpdateTask}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Mission Name</label>
                    <input value={editFormData.title} onChange={e => setEditFormData({...editFormData, title: e.target.value})} required style={{ width: '100%' }} />
                  </div>
                  <div style={{ marginTop: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Technical Specifications</label>
                    <textarea value={editFormData.description} onChange={e => setEditFormData({...editFormData, description: e.target.value})} style={{ width: '100%', minHeight: '120px' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                    <button type="submit" className="primary-btn" style={{ flex: 1, height: '48px' }}>Apply Updates</button>
                    <button type="button" onClick={() => setEditingTask(null)} className="secondary-btn" style={{ flex: 1, height: '48px' }}>Cancel</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
        {error && <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} style={{ position: 'fixed', bottom: '40px', right: '40px', padding: '16px 24px', background: '#f43f5e', color: 'white', borderRadius: '16px', fontWeight: 700, boxShadow: '0 20px 40px rgba(244, 63, 94, 0.3)', zIndex: 1000 }}>{error}</motion.div>}
      </div>
      <footer style={{ marginTop: '60px', textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontSize: '0.85rem', paddingBottom: '40px' }}>
        Designed & Built by <strong>Raksha Soni</strong> &bull; 2026 Mission Control
      </footer>
    </div>
  );
}
