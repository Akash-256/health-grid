import React from 'react';
import { Link } from 'react-router-dom';
import { Database, ShieldCheck, Zap, ArrowRight, Activity } from 'lucide-react';
import Button from '../components/Button';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-36 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-bold tracking-wide uppercase mb-8 shadow-sm animate-fade-in-up">
            <Activity className="w-3 h-3" />
            Public Good Technology
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-secondary mb-8 leading-tight">
            The Affordable, Integrated <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Digital Solution.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Empowering under-resourced hospitals with multi-tenant architecture, zero infrastructure overhead, and seamless operational management.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link to="/register">
              <Button className="w-full sm:w-auto h-14 px-8 text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 transform hover:-translate-y-1 transition-all">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/features">
              <Button variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg bg-white/50 backdrop-blur-sm border-blue-200 text-blue-700 hover:bg-white hover:text-primary">
                Explore Features
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Floating UI Elements decoration */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 hidden xl:block animate-float" style={{ animationDelay: '0s' }}>
            <div className="bg-white p-4 rounded-xl shadow-lg border border-blue-100 w-64 opacity-80 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <Activity className="w-4 h-4 text-primary" />
                    </div>
                    <div className="h-2 w-24 bg-slate-200 rounded-full"></div>
                </div>
                <div className="space-y-2">
                    <div className="h-2 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-3/4 bg-slate-100 rounded-full"></div>
                </div>
            </div>
        </div>
        <div className="absolute top-1/3 right-10 hidden xl:block animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="bg-white p-4 rounded-xl shadow-lg border border-blue-100 w-56 opacity-80 backdrop-blur-sm">
                 <div className="flex justify-between items-center mb-4">
                     <div className="h-2 w-16 bg-slate-200 rounded-full"></div>
                     <div className="h-2 w-8 bg-green-200 rounded-full"></div>
                 </div>
                 <div className="flex gap-1 items-end h-16">
                     <div className="w-1/4 bg-blue-200 h-[40%] rounded-t"></div>
                     <div className="w-1/4 bg-blue-300 h-[70%] rounded-t"></div>
                     <div className="w-1/4 bg-blue-400 h-[50%] rounded-t"></div>
                     <div className="w-1/4 bg-primary h-[90%] rounded-t"></div>
                 </div>
            </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="bg-white/50 backdrop-blur-sm py-24 border-y border-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-300">
                <Zap className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Instant Self-Registration</h3>
              <p className="text-slate-600 leading-relaxed">
                Onboard your entire facility in minutes. No complex sales cycles or lengthy implementation processes.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-300">
                <Database className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Multi-Tenant Isolation</h3>
              <p className="text-slate-600 leading-relaxed">
                Enterprise-grade logical separation ensures your hospital's data remains private, secure, and accessible only to you.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-300">
                <ShieldCheck className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Zero Ops Overhead</h3>
              <p className="text-slate-600 leading-relaxed">
                We handle the infrastructure, security, and updates. You focus on patient care and operational efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Social Proof / Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Trusted by Community Hospitals</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 hover:opacity-100 transition-opacity duration-500">
                <div className="flex items-center justify-center text-2xl font-black text-slate-800 tracking-tighter">Med<span className="text-primary">Core</span></div>
                <div className="flex items-center justify-center text-2xl font-black text-slate-800 tracking-tighter">Unity<span className="text-blue-400">Health</span></div>
                <div className="flex items-center justify-center text-2xl font-black text-slate-800 tracking-tighter">Civic<span className="text-slate-400">Care</span></div>
                <div className="flex items-center justify-center text-2xl font-black text-slate-800 tracking-tighter">Rural<span className="text-primary">Alliance</span></div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;