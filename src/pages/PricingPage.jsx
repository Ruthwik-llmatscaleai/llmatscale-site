import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/UI/Button';
import { Check, Info, ShieldCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const PricingPage = () => {
  const plans = [
    {
      name: "MVP Rocket",
      price: "$5,000",
      description: "Ideal for startups needing a fast, high-quality prototype with core AI features.",
      features: ["AI Integration (RAG/API)", "Custom Web Frontend", "Cloud Deployment (AWS/Azure)", "2-week Design Sprint", "Post-launch Support"]
    },
    {
      name: "AI Scale Up",
      price: "$15,000",
      description: "Comprehensive software suite with advanced AI, fine-tuning, and robust security.",
      features: ["Custom LLM Fine-tuning", "Autonomous Agents", "Full-stack Scalability", "AI Security Threat Audit", "Performance Benchmarking", "Priority Support"],
      isFeatured: true
    },
    {
      name: "Enterprise Core",
      price: "Custom",
      description: "Bespoke systems design for mission-critical infrastructure and dedicated LLM hosting.",
      features: ["Private Hosting", "SLA-backed Uptime", "Zero-trust Security Architecture", "24/7 Dedicated Team", "On-premise Solutions", "Legacy System Migration"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-24 bg-gray-50/50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-primary-50/40 via-white to-transparent -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1 
              variants={itemVariants}
              className="text-6xl md:text-8xl font-display font-black text-slate-900 mb-8 leading-tight tracking-tight"
            >
              Transparent Pricing for <br/>
              <span className="text-gradient">High-Octane Growth.</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="max-w-xl mx-auto text-xl text-slate-500 font-medium leading-relaxed"
            >
              No hidden fees. No vendor lock-in. Just world-class engineering delivered at scale.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
          >
            {plans.map((p) => (
              <motion.div
                key={p.name}
                variants={itemVariants}
                className={`relative bg-white p-12 rounded-[3.5rem] border shadow-sm transition-all duration-500 hover:shadow-2xl flex flex-col ${
                  p.isFeatured ? 'border-primary-600 border-2 scale-105 z-10 shadow-primary-100 shadow-xl' : 'border-gray-100'
                }`}
              >
                {p.isFeatured && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 bg-primary-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg ring-4 ring-white">
                    Most Requested
                  </span>
                )}
                
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{p.name}</h3>
                <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">{p.description}</p>
                
                <div className="mb-12">
                  <span className="text-slate-900 font-display font-black text-6xl tracking-tight">
                    {p.price}
                  </span>
                  {p.price.includes('$') && <span className="text-slate-400 font-bold ml-2 text-sm uppercase tracking-wider">/ project</span>}
                </div>
                
                <ul className="space-y-5 mb-12 flex-grow">
                  {p.features.map((f, index) => (
                    <li key={index} className="flex items-start text-sm text-slate-600 font-medium">
                      <div className="h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mr-4 flex-shrink-0">
                        <Check className="h-3.5 w-3.5 text-primary-600 stroke-[3px]" />
                      </div>
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>
                
                <Button variant={p.isFeatured ? 'primary' : 'secondary'} size="lg" className="w-full !rounded-2xl py-4 font-bold text-base shadow-lg hover:animate-pulse">
                  Choose Plan
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-32 bg-slate-950 overflow-hidden relative">
         <div className="absolute inset-0 opacity-10 pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-20 tracking-tight">
               Why Enterprises Invest in <span className="text-primary-400">Quality.</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                  { icon: ShieldCheck, title: "Zero Latency", subtitle: "Architecture optimized core" },
                  { icon: Zap, title: "Edge Deployment", subtitle: "Deploy anywhere worldwide" },
                  { icon: Globe, title: "Cloud Scale", subtitle: "Built on hyperscale infrastructure" },
                  { icon: Info, title: "Dev Analytics", subtitle: "Full observability out of box" }
               ].map((item, i) => (
                  <motion.div 
                    key={item.title} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-10 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all group"
                  >
                     <item.icon className="h-12 w-12 text-primary-400 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                     <h4 className="text-white font-black text-xl mb-2">{item.title}</h4>
                     <p className="text-gray-400 text-xs tracking-[0.2em] uppercase font-bold">{item.subtitle}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* FAQ Extra Info */}
      <section className="py-40 bg-white">
        <div className="max-w-4xl mx-auto px-4">
           <h2 className="text-4xl font-display font-black text-slate-900 mb-16 text-center tracking-tight">Project FAQ</h2>
           <div className="space-y-4">
              {[
                 { q: "How fast can we start?", a: "Typically, we can kick off a new project within 3-5 business days after the initial deposit." },
                 { q: "What about ongoing maintenance?", a: "Every plan includes post-launch support. For larger tiers, we provide 24/7 dedicated engineering teams." },
                 { q: "Can we migrate our legacy LLM apps?", a: "Yes, our 'Enterprise Core' tier specializes in the secure migration and performance tuning of legacy AI systems." }
              ].map((faq, i) => (
                 <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-10 bg-gray-50 rounded-3xl border border-gray-100 hover:border-primary-200 transition-all"
                 >
                    <h4 className="text-lg font-black text-slate-900 mb-2">{faq.q}</h4>
                    <p className="text-slate-500 font-medium leading-relaxed italic">"{faq.a}"</p>
                 </motion.div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PricingPage;
