import React from 'react';
import { Cpu, Terminal, ShieldCheck, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/UI/Button';
import ServiceCard from '../components/ServiceCard';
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

const ProductPage = () => {
  const services = [
    {
      icon: Cpu,
      title: "AI & LLM Solutions",
      description: "Custom AI models and LLM integrations that scale with your business logic. We build RAG systems that actually work.",
      features: ["Custom RAG Pipelines", "LLM Fine-tuning", "Autonomous Agents", "Prompt Engineering"]
    },
    {
      icon: Terminal,
      title: "Scaleable Web Apps",
      description: "High-performance web applications built with modern stacks (React, Node, Go) that handle millions of requests.",
      features: ["Microservices", "Real-time Systems", "Cloud-native Design", "API Engineering"]
    },
    {
      icon: ShieldCheck,
      title: "AI Security & Red Teaming",
      description: "Comprehensive threat analysis and hardening for LLM applications. We mitigate risks like prompt injection and data poisoning using OWASP frameworks.",
      features: ["OWASP LLM Hardening", "Adversarial Red Teaming", "Data Integrity Audits", "Safety & Governance"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-primary-50/40 via-white to-transparent -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.span 
              variants={itemVariants}
              className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-primary-600 bg-primary-100 uppercase mb-8"
            >
              The Future of Software
            </motion.span>
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-8xl font-display font-black text-slate-900 mb-8 leading-[1.05] tracking-tight"
            >
              Scale Your Vision with <br/>
              <span className="text-gradient">Intelligent Engineering.</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="max-w-2xl mx-auto text-xl text-slate-600 mb-12 leading-relaxed"
            >
              We build production-ready AI solutions, high-performance web apps, and modern mobile experiences for the world's most ambitious companies.
            </motion.p>
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Button size="lg" className="w-full sm:w-auto px-10">Start a Project</Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto flex items-center space-x-2 px-10 group">
                <span>See Our Work</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          >
            <div className="max-w-2xl">
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                Solutions built for <span className="text-primary-600">Impact.</span>
              </motion.h2>
              <motion.p variants={itemVariants} className="text-lg text-slate-600 leading-relaxed">
                We combine deep technical expertise with product-focused strategy to deliver software that drives real growth.
              </motion.p>
            </div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={itemVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features/Impact Section */}
      <section className="py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-8 leading-tight tracking-tight">
                Why Industry Leaders Choose <br/>
                <span className="text-primary-600 underline decoration-primary-200 underline-offset-8 decoration-4">LLMatScale.</span>
              </h2>
              <div className="space-y-10">
                {[
                  { title: "Velocity", desc: "Ship production-ready code in weeks, not months." },
                  { title: "Scalability", desc: "Systems designed to grow with your user base." },
                  { title: "Safety", desc: "Secure, private, and responsible AI implementations." },
                ].map((item) => (
                  <div key={item.title} className="flex space-x-5">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-8 w-8 rounded-full bg-primary-50 flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-primary-600" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square bg-primary-50 rounded-[4rem] flex items-center justify-center overflow-hidden shadow-2xl border border-primary-100">
                 <div className="p-12 text-center">
                    <Zap className="h-24 w-24 text-primary-600 mx-auto mb-8 animate-pulse" />
                    <p className="text-slate-800 font-display font-bold text-3xl mb-4 italic leading-snug">"Transforming benchmarks into business value."</p>
                    <p className="text-primary-600 font-bold tracking-widest font-mono text-sm">EST. 2024</p>
                 </div>
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-10 -right-8 w-56 h-56 bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl rotate-12 flex flex-col justify-between border border-white/10"
              >
                <div className="space-y-1">
                  <span className="text-white font-display font-black text-5xl">99.9%</span>
                  <div className="h-1 w-12 bg-primary-500 rounded-full" />
                </div>
                <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-black leading-tight">System<br/>Reliability</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-[120px] opacity-50 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-700 rounded-full blur-[120px] opacity-50 translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 leading-tight tracking-tight">
              Ready to Build the Future?
            </h2>
            <p className="text-xl text-primary-100 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
              Join the elite circle of companies leveraging LLMatScale for their core infrastructure and AI strategy.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto px-12 !text-primary-700 font-bold shadow-xl">Book Design Sprint</Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-12 !text-white !border-white/30 hover:!bg-white/10 backdrop-blur-sm">Read Whitepapers</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductPage;
