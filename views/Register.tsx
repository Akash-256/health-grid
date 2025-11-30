import React, { useState } from 'react';
import Button from '../components/Button';
import { Building2 } from 'lucide-react';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    hospitalName: '',
    adminEmail: '',
    licenseNumber: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.hospitalName || !formData.adminEmail || !formData.licenseNumber) {
      alert("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    // Simulate submission
    setTimeout(() => {
      setIsLoading(false);
      alert("Registration application submitted for review. Check your email for next steps.");
      setFormData({ hospitalName: '', adminEmail: '', licenseNumber: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-xl w-full space-y-8 bg-white/90 backdrop-blur-md p-10 rounded-2xl shadow-xl border border-blue-100">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 bg-blue-50 rounded-xl flex items-center justify-center">
            <Building2 className="h-7 w-7 text-primary" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-secondary">Register your Hospital</h2>
          <p className="mt-2 text-sm text-slate-500">
            Join the network of modern, efficient healthcare providers.
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            <div>
              <label htmlFor="hospitalName" className="block text-sm font-medium text-slate-700">
                Hospital / Clinic Name
              </label>
              <input
                id="hospitalName"
                name="hospitalName"
                type="text"
                required
                value={formData.hospitalName}
                onChange={handleChange}
                className="mt-1 appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition-all bg-white/50 focus:bg-white"
                placeholder="St. Mary's Community Hospital"
              />
            </div>
            
            <div>
              <label htmlFor="adminEmail" className="block text-sm font-medium text-slate-700">
                Administrator Email
              </label>
              <input
                id="adminEmail"
                name="adminEmail"
                type="email"
                autoComplete="email"
                required
                value={formData.adminEmail}
                onChange={handleChange}
                className="mt-1 appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition-all bg-white/50 focus:bg-white"
                placeholder="admin@hospital.org"
              />
              <p className="mt-1 text-xs text-slate-500">We will send a verification link to this address.</p>
            </div>

            <div>
              <label htmlFor="licenseNumber" className="block text-sm font-medium text-slate-700">
                Medical License / Registration Number
              </label>
              <input
                id="licenseNumber"
                name="licenseNumber"
                type="text"
                required
                value={formData.licenseNumber}
                onChange={handleChange}
                className="mt-1 appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm transition-all bg-white/50 focus:bg-white"
                placeholder="LIC-12345-AB"
              />
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
            <p className="text-xs text-blue-800">
              By registering, you agree to our Terms of Service and Data Processing Agreement. We strictly adhere to HIPAA and GDPR standards.
            </p>
          </div>

          <div>
            <Button type="submit" className="w-full shadow-lg shadow-blue-500/20" isLoading={isLoading}>
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;