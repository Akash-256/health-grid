import React from 'react';
import { Server, Lock, Users, BarChart3, Clock, Globe } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Server className="h-6 w-6 text-primary" />,
      title: "Multi-tenant Architecture",
      description: "HealthGrid utilizes a shared-nothing application layer with logically isolated database schemas for each tenant. This ensures that while resources are pooled for cost-efficiency, data leakage is architecturally impossible."
    },
    {
      icon: <Lock className="h-6 w-6 text-primary" />,
      title: "Patient Data Privacy",
      description: "Built-in compliance with standard healthcare regulations. All data is encrypted at rest and in transit (AES-256). Role-Based Access Control (RBAC) allows granular permissions for doctors, nurses, and admins."
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "Staff Management",
      description: "Comprehensive directory and scheduling tools. Manage shifts, track certifications, and handle internal communications within a single unified interface."
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: "Operational Analytics",
      description: "Real-time dashboards providing insights into bed occupancy, patient wait times, and inventory levels to optimize resource allocation."
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Automated Workflows",
      description: "Reduce administrative burden with automated patient intake forms, discharge summaries, and insurance claim pre-processing."
    },
    {
      icon: <Globe className="h-6 w-6 text-primary" />,
      title: "Telehealth Integration",
      description: "Native support for virtual consultations, allowing rural hospitals to extend their reach to remote patients without expensive third-party tools."
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="py-16 border-b border-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-4">Platform Capabilities</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            A comprehensive suite of tools designed specifically for the unique constraints of community and regional healthcare facilities.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col group bg-white/60 p-6 rounded-2xl border border-transparent hover:border-blue-100 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {/* We clone the element to change color on hover if needed, or rely on css */}
                  <div className="group-hover:text-white text-primary transition-colors">
                     {/* The icon itself uses currentColor usually, but here we set class explicitly in object */}
                     {/* Let's just use a wrapper div that controls color */}
                     {React.cloneElement(feature.icon as React.ReactElement, { className: "h-6 w-6" })}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-secondary">{feature.title}</h3>
              </div>
              <p className="text-slate-600 leading-relaxed flex-grow">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Deep Dive Section */}
      <div className="bg-secondary/95 backdrop-blur-sm py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                     <div className="relative">
                        <div className="absolute inset-0 bg-blue-600 rounded-lg transform rotate-3 opacity-20"></div>
                        <img 
                            src="https://picsum.photos/800/600?grayscale" 
                            alt="Medical Dashboard" 
                            className="relative rounded-lg shadow-2xl border border-slate-600 z-10"
                        />
                     </div>
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-6">Designed for Low-Resource Environments</h3>
                    <div className="space-y-6">
                        <p className="text-slate-300">
                            Many digital health solutions require high-speed, constant internet connectivity and powerful on-premise servers. HealthGrid is different.
                        </p>
                        <ul className="space-y-3 text-slate-300">
                            <li className="flex items-start gap-3">
                                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"></div>
                                <span>Offline-first progressive web app capabilities.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"></div>
                                <span>Optimized for 3G and low-bandwidth networks.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"></div>
                                <span>Runs on legacy hardware and basic tablets.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Features;