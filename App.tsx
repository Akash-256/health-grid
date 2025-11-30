import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Features from './views/Features';
import Pricing from './views/Pricing';
import About from './views/About';
import Login from './views/Login';
import Register from './views/Register';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

const FlowingBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-50 pointer-events-none">
    {/* Gradient Overlay for depth */}
    <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-slate-100/50" />
    
    <div className="absolute inset-0 opacity-40">
       <svg viewBox="0 0 1440 900" className="w-full h-full preserve-3d" preserveAspectRatio="xMidYMid slice">
         <defs>
           <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
             <stop offset="0%" style={{stopColor:'#3B82F6', stopOpacity:0.1}} />
             <stop offset="50%" style={{stopColor:'#2563EB', stopOpacity:0.4}} />
             <stop offset="100%" style={{stopColor:'#1D4ED8', stopOpacity:0.1}} />
           </linearGradient>
           <filter id="glow">
             <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
             <feMerge>
               <feMergeNode in="coloredBlur"/>
               <feMergeNode in="SourceGraphic"/>
             </feMerge>
           </filter>
         </defs>
         
         {/* Abstract Flowing Lines mimicking the reference image */}
         <g className="animate-float" style={{animationDuration: '20s'}}>
            <path d="M-100,300 C200,100 400,600 800,450 C1200,300 1300,500 1600,400" 
                  stroke="url(#grad1)" strokeWidth="2" fill="none" className="opacity-50" />
            <path d="M-100,350 C250,150 450,650 850,500 C1250,350 1350,550 1600,450" 
                  stroke="url(#grad1)" strokeWidth="3" fill="none" className="opacity-40" />
            <path d="M-100,400 C300,200 500,700 900,550 C1300,400 1400,600 1600,500" 
                  stroke="url(#grad1)" strokeWidth="4" fill="none" className="opacity-30" />
            <path d="M-100,250 C150,50 350,550 750,400 C1150,250 1250,450 1600,350" 
                  stroke="#60A5FA" strokeWidth="1" fill="none" className="opacity-60" />
            
            {/* Converging lines shape */}
            <path d="M-100,600 C300,600 600,450 1000,450 C1400,450 1500,450 1600,450" 
                  stroke="url(#grad1)" strokeWidth="1.5" fill="none" className="opacity-40" />
             <path d="M-100,100 C300,100 600,450 1000,450 C1400,450 1500,450 1600,450" 
                  stroke="url(#grad1)" strokeWidth="1.5" fill="none" className="opacity-40" />
         </g>

         {/* Secondary floating elements */}
         <circle cx="80%" cy="20%" r="300" fill="url(#grad1)" className="opacity-5 animate-pulse" style={{animationDuration: '10s'}} />
         <circle cx="10%" cy="80%" r="200" fill="#93C5FD" className="opacity-10 animate-pulse" style={{animationDuration: '15s'}} />
       </svg>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <FlowingBackground />
      <div className="flex flex-col min-h-screen bg-transparent text-charcoal antialiased selection:bg-primary selection:text-white">
        <Navbar />
        <main className="flex-grow pt-16 relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;