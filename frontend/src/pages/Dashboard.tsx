import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  CheckCircle, 
  Trash2, 
  LogOut, 
  Clock, 
  Layout, 
  X, 
  Edit, 
  Save 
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editFormData, setEditFormData] = useState({ title: '', description: '' });
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const resp = await axios.get<Task[]>(`${import.meta.env.VITE_API_URL}/tasks`);
      setTasks(resp.data);
    } catch (err: any) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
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

  return (
    <div style={{ flex: 1, backgroundColor: '#020617', padding: '40px 20px', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }} className="animate-fade-in">
          <div>
            <h1 style={{ fontSize: '2rem', background: 'linear-gradient(to right, #6366f1, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 800 }}>
              Welcome back, {user?.firstName}!
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>You have {tasks.filter(t => t.status !== 'done').length} pending tasks.</p>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18} style={{ marginRight: '8px' }} /> Logout
          </button>
        </header>

        {/* Create Task Button */}
        <div style={{ marginBottom: '32px' }}>
          {!isAddingTask ? (
            <button onClick={() => setIsAddingTask(true)} className="create-task-trigger">
              <Plus size={24} /> Create New Task
            </button>
          ) : (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="task-form-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>New Task</h3>
                <button onClick={() => setIsAddingTask(false)} style={{ background: 'none', color: 'var(--text-muted)' }}><X /></button>
              </div>
              <form onSubmit={addTask} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input placeholder="Task Title" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} required />
                <textarea placeholder="Description (Optional)" value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} />
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button type="submit" className="primary-btn">Save Task</button>
                  <button type="button" onClick={() => setIsAddingTask(false)} className="secondary-btn">Cancel</button>
                </div>
              </form>
            </motion.div>
          )}
        </div>

        {/* Tasks List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {loading ? (
            <div className="flex-center" style={{ padding: '60px' }}>
              <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="flex-center" style={{ padding: '60px', flexDirection: 'column', color: 'var(--text-muted)' }}>
              <Layout size={48} style={{ marginBottom: '16px', opacity: 0.3 }} />
              <p>No tasks yet. Start by adding one!</p>
            </div>
          ) : (
            <AnimatePresence>
              {tasks.map(task => (
                <motion.div 
                  key={task.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  className={`task-card ${task.status === 'done' ? 'completed' : ''}`}
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.2rem', textDecoration: task.status === 'done' ? 'line-through' : 'none', fontWeight: 600 }}>{task.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>{task.description}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '0.8rem' }}>
                      {task.status === 'done' ? (
                        <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle size={14} /> Completed
                        </span>
                      ) : (
                        <span style={{ color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={14} /> In Progress
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => toggleTaskStatus(task)} className="action-btn check" style={{ color: task.status === 'done' ? 'var(--text-muted)' : 'var(--success)' }}>
                      <CheckCircle size={22} />
                    </button>
                    <button onClick={() => startEditing(task)} className="action-btn edit" style={{ color: 'var(--primary)' }}>
                      <Edit size={22} />
                    </button>
                    <button onClick={() => deleteTask(task.id)} className="action-btn trash" style={{ color: 'var(--danger)' }}>
                      <Trash2 size={22} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Edit Modal */}
        <AnimatePresence>
          {editingTask && (
            <div className="modal-overlay">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="modal-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Edit Task</h2>
                  <button onClick={() => setEditingTask(null)} style={{ background: 'none', color: 'var(--text-muted)' }}><X /></button>
                </div>
                <form onSubmit={handleUpdateTask} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Title</label>
                    <input value={editFormData.title} onChange={e => setEditFormData({...editFormData, title: e.target.value})} required />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Description</label>
                    <textarea value={editFormData.description} onChange={e => setEditFormData({...editFormData, description: e.target.value})} style={{ minHeight: '120px' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <button type="submit" className="primary-btn" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <Save size={18} /> Update Task
                    </button>
                    <button type="button" onClick={() => setEditingTask(null)} className="secondary-btn" style={{ flex: 1 }}>Cancel</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
        {error && <div style={{ position: 'fixed', bottom: '40px', right: '40px', padding: '16px 24px', background: 'var(--danger)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', zIndex: 1000 }} className="animate-fade-in">{error}</div>}
      </div>
    </div>
  );
}
