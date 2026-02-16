import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, setFilter } from '../redux/taskSlice';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { Plus } from 'lucide-react';

export default function Tasks() {
  const dispatch = useDispatch();
  const { tasks, filter, isLoading } = useSelector((state) => state.tasks);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filters = ['all', 'completed', 'pending', 'failed'];

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status?.toLowerCase() === filter.toLowerCase();
  });

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  const handleOpenForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Tasks</h1>
          <p className="text-gray-600">
            {filteredTasks.length} {filter === 'all' ? 'total' : filter} task
            {filteredTasks.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={handleOpenForm}
          className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <Plus size={20} /> Add Task
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => handleFilterChange(f)}
            className={`px-6 py-2 rounded-lg font-medium transition-colors capitalize ${
              filter === f
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="spinner"></div>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="card text-center py-12">
          <div className="mb-4">
            <span className="text-5xl">📋</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No tasks yet</h3>
          <p className="text-gray-600 mb-6">
            {filter === 'all'
              ? 'Start by creating your first task!'
              : `No ${filter} tasks found. Create one or change the filter.`}
          </p>
          {filter !== 'all' && (
            <button
              onClick={() => handleFilterChange('all')}
              className="btn-primary inline-block"
            >
              View All Tasks
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={handleEditTask}
            />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm onClose={handleCloseForm} editingTask={editingTask} />
      )}
    </div>
  );
}