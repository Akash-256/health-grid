import React from 'react';
import { Check } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  const tiers = [
    {
      name: "Community Health",
      price: "Free",
      description: "For small clinics and non-profits serving under 1,000 patients annually.",
      features: [
        "Patient Registration",
        "Basic Electronic Health Record",
        "1 Admin Account",
        "Community Support"
      ],
      cta: "Apply Now",
      highlight: false
    },
    {
      name: "Regional Hospital",
      price: "$499",
      period: "/month",
      description: "Standard integrated management for mid-sized facilities.",
      features: [
        "Everything in Community",
        "Inventory Management",
        "Staff Scheduling",
        "50 Staff Accounts",
        "Priority Email Support"
      ],
      cta: "Start Trial",
      highlight: true
    },
    {
      name: "Network Enterprise",
      price: "Custom",
      description: "For hospital networks requiring custom integration and SLA.",
      features: [
        "Everything in Regional",
        "Multi-site Aggregation",
        "Custom API Access",
        "Unlimited Accounts",
        "24/7 Dedicated Support"
      ],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-secondary mb-4">Transparent, Accessible Pricing</h2>
          <p className="text-slate-600 text-lg">
            We believe cost shouldn't be a barrier to quality healthcare management. Our tiered structure allows facilities to scale sustainably.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <div 
              key={tier.name} 
              className={`relative bg-white rounded-2xl p-8 border ${
                tier.highlight 
                  ? 'border-primary shadow-xl scale-105 z-10' 
                  : 'border-slate-200 shadow-sm hover:shadow-md transition-shadow'
              }`}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-lg font-semibold text-secondary">{tier.name}</h3>
              <div className="mt-4 flex items-baseline text-secondary">
                <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                {tier.period && <span className="ml-1 text-xl text-slate-500">{tier.period}</span>}
              </div>
              <p className="mt-4 text-slate-500 text-sm">{tier.description}</p>
              
              <ul className="mt-8 space-y-4">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mr-3" />
                    <span className="text-slate-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8">
                <Link to="/register">
                  <Button 
                    variant={tier.highlight ? 'primary' : 'outline'} 
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-slate-500 text-sm">
                Are you a government entity or NGO? <a href="#" className="text-primary font-medium underline">Contact us</a> for partnership grants.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;