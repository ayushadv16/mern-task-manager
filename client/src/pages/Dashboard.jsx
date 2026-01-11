import { useEffect, useState } from 'react';
import API from '../services/api';
import { LogOut, Plus, Trash2, Search, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [newTask, setNewTask] = useState('');

  // 1. Fetch Tasks from Backend
  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/tasks');
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Add Task (Create)
  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask) return;
    try {
      await API.post('/tasks', { title: newTask });
      setNewTask('');
      fetchTasks(); // Refresh list
    } catch (err) {
      alert("Error adding task");
    }
  };

  // 3. Delete Task (Delete)
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks(); // Refresh list
    } catch (err) {
      alert("Error deleting task");
    }
  };

  // 4. Filter Logic (Search)
  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-extrabold text-slate-800">My Tasks</h1>
          <button 
            onClick={handleLogout}
            className="flex items-center text-slate-500 hover:text-red-600 transition-colors font-medium"
          >
            <LogOut size={20} className="mr-2" /> Logout
          </button>
        </div>

        {/* Add Task Input */}
        <form onSubmit={addTask} className="flex gap-3 mb-8">
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What's your next goal?" 
            className="flex-1 p-4 rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-700"
          />
          <button className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 shadow-md transition-all active:scale-95">
            <Plus size={24} />
          </button>
        </form>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search your tasks..." 
            className="w-full pl-12 pr-4 py-3.5 bg-white border-none rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <div key={task._id} className="bg-white p-5 rounded-2xl shadow-sm flex justify-between items-center border border-slate-100 hover:border-blue-200 transition-all group">
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-slate-300" />
                  <span className="text-slate-700 text-lg">{task.title}</span>
                </div>
                <button 
                  onClick={() => deleteTask(task._id)} 
                  className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-400 mt-10">No tasks found. Start by adding one above!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;