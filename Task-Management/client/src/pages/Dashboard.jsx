import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTasks } from '../redux/taskSlice';
import { ListTodo, CheckCircle2, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { tasks, isLoading, isError, message } = useSelector(state => state.tasks);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  if (isLoading) return <p>Loading tasks...</p>;
  if (isError) return <p>Error: {message}</p>;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status.toLowerCase() === 'completed').length;
  const pendingTasks = tasks.filter(t => t.status.toLowerCase() === 'pending').length;
  const failedTasks = tasks.filter(t => t.status.toLowerCase() === 'failed').length;

  const cards = [
    { title: 'Total Tasks', value: totalTasks, icon: <ListTodo size={32} className="text-primary" />, bgColor: 'bg-blue-50' },
    { title: 'Completed Tasks', value: completedTasks, icon: <CheckCircle2 size={32} className="text-success" />, bgColor: 'bg-green-50' },
    { title: 'Pending Tasks', value: pendingTasks, icon: <BarChart3 size={32} className="text-warning" />, bgColor: 'bg-yellow-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="card p-6">
        <h1 className="text-4xl font-bold mb-2">Welcome, {user?.name || 'User'}! 👋</h1>
        <p>Here's an overview of your tasks. Keep tracking your progress!</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <div key={i} className={`card p-6 ${c.bgColor} hover:shadow-lg transition-shadow`}>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600 font-medium">{c.title}</p>
                <p className="text-5xl font-bold mt-2">{c.value}</p>
              </div>
              {c.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Task Statistics</h2>
        <div>
          <div className="flex justify-between mb-2">
            <span>Completion Rate</span>
            <span>{totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-success h-3 rounded-full"
              style={{ width: `${totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100}%` }}
            ></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
              <p className="text-yellow-700">Pending</p>
              <p className="text-3xl font-bold text-yellow-900">{pendingTasks}</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
              <p className="text-green-700">Completed</p>
              <p className="text-3xl font-bold text-green-900">{completedTasks}</p>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-center">
              <p className="text-red-700">Failed</p>
              <p className="text-3xl font-bold text-red-900">{failedTasks}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Motivational */}
      <div className="card p-6 bg-gradient-to-r from-primary to-secondary text-white">
        <h3 className="text-2xl font-bold mb-2">Stay Focused! 💪</h3>
        <p>{totalTasks === 0 ? 'Create your first task!' : `You've completed ${completedTasks} of ${totalTasks} tasks. Great progress!`}</p>
      </div>
    </div>
  );
}
