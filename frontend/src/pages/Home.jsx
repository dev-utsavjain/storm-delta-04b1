import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const GlassCard = ({ children, className = '' }) => (
  <div
    className={`bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-soft transition-all duration-300 hover:bg-white/15 ${className}`}
  >
    {children}
  </div>
);

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => (
  <GlassCard className="p-4 flex items-center gap-4">
    <button
      onClick={() => onToggle(task.id)}
      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
        task.completed
          ? 'bg-accent border-accent'
          : 'border-white/40 hover:border-accent'
      }`}
    >
      {task.completed && <Icon name="Check" className="w-4 h-4 text-white" />}
    </button>
    <span
      className={`flex-1 text-white transition-all duration-300 ${
        task.completed ? 'line-through opacity-50' : ''
      }`}
    >
      {task.text}
    </span>
    <button
      onClick={() => onEdit(task)}
      className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300"
      aria-label="Edit task"
    >
      <Icon name="Pencil" className="w-4 h-4 text-white/80" />
    </button>
    <button
      onClick={() => onDelete(task.id)}
      className="p-2 rounded-lg hover:bg-red-500/20 transition-all duration-300"
      aria-label="Delete task"
    >
      <Icon name="Trash2" className="w-4 h-4 text-white/80" />
    </button>
  </GlassCard>
);

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('All');
  const [editing, setEditing] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks') || '[]');
    setTasks(saved.map((t, i) => ({ ...t, id: t.id || i })));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;
    const task = { id: Date.now(), text: newTask.trim(), completed: false };
    setTasks(prev => [task, ...prev]);
    setNewTask('');
  };

  const toggleTask = id => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = id => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const startEdit = task => {
    setEditing(task.id);
    setEditText(task.text);
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    setTasks(prev =>
      prev.map(t => (t.id === editing ? { ...t, text: editText.trim() } : t))
    );
    setEditing(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditing(null);
    setEditText('');
  };

  const filtered = tasks.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percentage = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050506] via-[#0A0A0B] to-[#111113] text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        {/* Hero */}
        <section className="relative text-center mb-16 md:mb-24">
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/30 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl opacity-25" />
          <h1 className="text-5xl md:text-8xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-secondary">
            TaskFlow
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-prose mx-auto">
            Organize your day with seamless task management and intuitive design.
          </p>
        </section>

        {/* Add Task */}
        <section className="mb-12">
          <GlassCard className="p-6 flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTask()}
              placeholder="Add a new task..."
              className="flex-1 bg-transparent border-b border-white/20 focus:border-accent outline-none px-2 py-2 text-white placeholder-white/40 transition-all duration-300"
            />
            <button
              onClick={addTask}
              className="px-6 py-2 bg-accent hover:bg-[#00b595] rounded-lg font-semibold transition-all duration-300 active:scale-95"
            >
              Add Task
            </button>
          </GlassCard>
        </section>

        {/* Filter Tabs */}
        <section className="mb-8">
          <div className="flex gap-2 justify-center">
            {['All', 'Active', 'Completed'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  filter === tab
                    ? 'bg-primary text-white'
                    : 'bg-white/10 text-white/60 hover:bg-white/20'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Task List */}
        <section className="mb-12">
          {filtered.length === 0 ? (
            <GlassCard className="p-12 text-center">
              <Icon name="ClipboardList" className="w-12 h-12 mx-auto mb-4 text-white/40" />
              <p className="text-white/60">No tasks here. Add one to get started!</p>
            </GlassCard>
          ) : (
            <div className="space-y-4">
              {filtered.map(task =>
                editing === task.id ? (
                  <GlassCard key={task.id} className="p-4 flex items-center gap-4">
                    <input
                      type="text"
                      value={editText}
                      onChange={e => setEditText(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') saveEdit();
                        if (e.key === 'Escape') cancelEdit();
                      }}
                      className="flex-1 bg-transparent border-b border-white/20 focus:border-accent outline-none px-2 py-1 text-white"
                      autoFocus
                    />
                    <button
                      onClick={saveEdit}
                      className="p-2 rounded-lg bg-accent hover:bg-[#00b595] transition-all duration-300"
                    >
                      <Icon name="Check" className="w-4 h-4 text-white" />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300"
                    >
                      <Icon name="X" className="w-4 h-4 text-white" />
                    </button>
                  </GlassCard>
                ) : (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onEdit={startEdit}
                    onDelete={deleteTask}
                  />
                )
              )}
            </div>
          )}
        </section>

        {/* Stats Footer */}
        <footer className="text-center">
          <GlassCard className="inline-block px-6 py-3">
            <div className="flex items-center gap-6 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <Icon name="ListChecks" className="w-4 h-4" />
                Total: {total}
              </span>
              <span className="flex items-center gap-2">
                <Icon name="CheckCircle2" className="w-4 h-4" />
                Completed: {completed}
              </span>
              <span className="flex items-center gap-2">
                <Icon name="Percent" className="w-4 h-4" />
                {percentage}%
              </span>
            </div>
          </GlassCard>
        </footer>
      </div>
    </div>
  );
}