import React from 'react';
import { Activity } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-slate-400" />
            <span className="text-slate-500 text-sm font-medium">HealthGrid &copy; {new Date().getFullYear()}</span>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Contact Support</a>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-slate-400">
          A "Platform Commons" initiative designed to bridge the healthcare digital divide.
        </div>
      </div>
    </footer>
  );
};

export default Footer;