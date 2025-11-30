import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import { UserCircle, Lock, Mail } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      alert("Welcome back! Redirecting to your personal health dashboard...");
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/50 relative z-10 transform transition-all hover:scale-[1.01]">
        <div className="text-center">
          <div className="mx-auto h-20 w-20 bg-gradient-to-tr from-blue-100 to-blue-50 rounded-full flex items-center justify-center shadow-inner mb-6">
            <UserCircle className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-secondary tracking-tight">Patient Portal</h2>
          <p className="mt-2 text-sm text-slate-500">
            Secure access to your appointments, lab results, and history.
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 sm:text-sm"
                placeholder="patient@email.com"
              />
            </div>
            <div className="relative group">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 sm:text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-primary hover:text-blue-700 transition-colors">
                Forgot password?
              </a>
            </div>
          </div>

          <div>
            <Button type="submit" className="w-full text-lg h-12 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40" isLoading={isLoading}>
              Access Records
            </Button>
          </div>
        </form>
        
        <div className="text-center mt-4">
             <p className="text-xs text-slate-400">
                 Not a patient? <Link to="/register" className="text-primary hover:underline">Register your Hospital here</Link>.
             </p>
        </div>
      </div>
    </div>
  );
};

export default Login;