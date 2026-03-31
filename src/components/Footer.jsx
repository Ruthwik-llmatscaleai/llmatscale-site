import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 pt-24 pb-12 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-display font-black tracking-tighter text-white mb-8 block">
              LLM<span className="text-primary-500">at</span>Scale
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xs font-medium">
              Architecting the future of software with high-performance AI and robust engineering.
            </p>
            <div className="flex space-x-5">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-600 transition-all border border-white/10">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary-500 mb-8">Solutions</h4>
            <ul className="space-y-4">
              {['AI Strategy', 'Custom RAG', 'LLM Fine-tuning', 'Autonomous Agents', 'AI Security'].map((item) => (
                <li key={item}><Link to="/product" className="text-slate-400 hover:text-white transition-colors text-lg font-medium">{item}</Link></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary-500 mb-8">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Case Studies', 'Pricing', 'Whitepapers'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'About Us' ? '/about' : item === 'Pricing' ? '/pricing' : '#'} 
                    className="text-slate-400 hover:text-white transition-colors text-lg font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary-500 mb-8">Newsletter</h4>
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <p className="text-slate-400 mb-6 text-sm leading-relaxed font-medium">Get the latest insights on LLM engineering and scale delivered to your inbox.</p>
              <div className="flex flex-col space-y-3">
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="bg-white/10 border-transparent rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 transition-all"
                />
                <button className="bg-primary-600 hover:bg-primary-700 text-white font-black py-3 rounded-xl transition-all shadow-lg text-sm uppercase tracking-widest">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-xs mb-4 md:mb-0">
            © 2026 LLMatScale AI Solutions. All rights reserved. Built with precision for the modern era.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-slate-500 hover:text-primary-600 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-primary-600 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
