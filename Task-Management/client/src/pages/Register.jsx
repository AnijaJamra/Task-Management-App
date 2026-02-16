import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { register, reset } from '../redux/authSlice';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  useEffect(() => {
    if (isError) {
      alert(message);
      dispatch(reset());
    }
    if (isSuccess) {
      navigate('/dashboard');
      dispatch(reset());
    }
  }, [isError, isSuccess, message, dispatch, navigate]);

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name required';
    if (!formData.email.trim()) errors.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email';
    if (!formData.password.trim()) errors.password = 'Password required';
    else if (formData.password.length < 6) errors.password = 'Min 6 chars';
    if (formData.password !== formData.confirmPassword) errors.confirmPassword = 'Passwords do not match';
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationErrors[name]) setValidationErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    
    const registerData = {
      name: formData.name,
      email: formData.email,
      password: formData.password
    };
    dispatch(register(registerData));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="card w-full max-w-md bg-white p-6 rounded-xl shadow">
        <div className="text-center mb-6">
          <div className="flex justify-center items-center gap-2 mb-2">
            <UserPlus size={28} className="text-purple-600" />
            <h1 className="text-2xl font-bold">Register</h1>
          </div>
          <p className="text-gray-500">Create your task manager account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input 
              type="text"
              placeholder="Enter your name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange}
              autoComplete="name"
              disabled={isLoading}
              className="input-field w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none" 
            />
            {validationErrors.name && <p className="text-red-500 text-sm mt-1">{validationErrors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input 
              type="email"
              placeholder="you@example.com" 
              name="email" 
              value={formData.email} 
              onChange={handleChange}
              autoComplete="email"
              disabled={isLoading}
              className="input-field w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none" 
            />
            {validationErrors.email && <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input 
              type="password" 
              placeholder="Min 6 characters" 
              name="password" 
              value={formData.password} 
              onChange={handleChange}
              autoComplete="new-password"
              disabled={isLoading}
              className="input-field w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none" 
            />
            {validationErrors.password && <p className="text-red-500 text-sm mt-1">{validationErrors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input 
              type="password" 
              placeholder="Re-enter password" 
              name="confirmPassword" 
              value={formData.confirmPassword} 
              onChange={handleChange}
              autoComplete="new-password"
              disabled={isLoading}
              className="input-field w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none" 
            />
            {validationErrors.confirmPassword && <p className="text-red-500 text-sm mt-1">{validationErrors.confirmPassword}</p>}
          </div>

          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-purple-700 disabled:bg-purple-300 transition-colors font-medium"
          >
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-500 text-sm">
          Already have an account? <Link to="/login" className="text-purple-700 font-medium hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
}


