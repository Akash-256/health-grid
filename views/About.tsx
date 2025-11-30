import React from 'react';
import { HeartHandshake } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-center justify-center mb-8">
          <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center shadow-sm">
            <HeartHandshake className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-secondary text-center mb-8">Tech for Good</h1>
        
        <div className="prose prose-lg prose-slate mx-auto bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-blue-50">
          <p className="lead text-xl text-slate-600 text-center mb-12">
            HealthGrid exists to bridge the digital divide in global healthcare. We believe that robust operational software is a human right, not a luxury for wealthy institutions.
          </p>
          
          <div className="space-y-8 text-slate-700 leading-relaxed">
            <p>
              In many parts of the world, hospitals still rely on paper records or fragmented, legacy systems that are prone to error and data loss. This inefficiency translates directly to poorer patient outcomes and wasted resources in environments where every dollar counts.
            </p>
            
            <p>
              Traditional hospital management systems (HMS) are prohibitively expensive, require on-site server rooms, and demand specialized IT staff to maintain. For a community clinic or a rural regional hospital, these barriers are insurmountable.
            </p>
            
            <h3 className="text-2xl font-semibold text-secondary mt-12 mb-4">Our Mission</h3>
            <p>
              We built HealthGrid as a "Platform Commons" — a shared digital infrastructure that drives down costs through multi-tenancy while maintaining the highest standards of data security. By democratizing access to top-tier management tools, we empower healthcare providers to focus on what truly matters: saving lives.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-primary p-6 my-8 italic text-slate-600 rounded-r-lg">
              "Technology works best when it brings people together and solves real human problems. HealthGrid is our contribution to a healthier, more equitable world."
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;