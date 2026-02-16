import { useDispatch } from 'react-redux';
import { updateTaskStatus, deleteTask } from '../redux/taskSlice';
import { Edit2, Trash2 } from 'lucide-react';

export default function TaskCard({ task, onEdit }) {
  const dispatch = useDispatch();

  const getStatusBadge = (status) => {
    const lowerStatus = status?.toLowerCase();
    switch (lowerStatus) {
      case 'completed':
        return <span className="badge-success">✓ Completed</span>;
      case 'pending':
        return <span className="badge-warning">⏱ Pending</span>;
      case 'failed':
        return <span className="badge-danger">✕ Failed</span>;
      case 'running':
        return <span className="badge-warning">🏃 Running</span>;
      default:
        return <span className="badge-warning">{status}</span>;
    }
  };

  const handleStatusChange = (newStatus) => {
    dispatch(updateTaskStatus({ id: task._id, status: newStatus }));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(task._id));
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900">{task.title}</h3>
          {getStatusBadge(task.status)}
        </div>
        <p className="text-gray-600 text-sm">{task.description}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        <button
          onClick={() => handleStatusChange('Pending')}
          className={`btn-ghost text-sm ${
            task.status?.toLowerCase() === 'pending' ? 'ring-2 ring-warning' : ''
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => handleStatusChange('Completed')}
          className={`btn-ghost text-sm ${
            task.status?.toLowerCase() === 'completed' ? 'ring-2 ring-success' : ''
          }`}
        >
          Completed
        </button>
        <button
          onClick={() => handleStatusChange('Failed')}
          className={`btn-ghost text-sm ${
            task.status?.toLowerCase() === 'failed' ? 'ring-2 ring-danger' : ''
          }`}
        >
          Failed
        </button>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 flex items-center justify-center gap-2 btn-secondary text-sm"
        >
          <Edit2 size={16} /> Edit
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 flex items-center justify-center gap-2 btn-danger text-sm"
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
}