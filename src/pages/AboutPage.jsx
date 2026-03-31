import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Target, Users, Shield, Lightbulb, Eye } from 'lucide-react';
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

const AboutPage = () => {
  const values = [
    { title: "Precision", icon: Target, desc: "We don't just build software; we architect solutions that handle edge cases and extreme scale." },
    { title: "Innovation", icon: Lightbulb, desc: "Staying at the bleeding edge of AI research to ensure our clients are always ahead." },
    { title: "Transparency", icon: Eye, desc: "No black boxes. We iterate in the open with clear benchmarks and expectations." },
    { title: "Security", icon: Shield, desc: "Enterprise-grade data privacy and safety are woven into every line of code we write." }
  ];

  const team = [
    { name: "Sarah Chen", role: "Chief AI Architect", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200" },
    { name: "Marcus Thorne", role: "Head of Engineering", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200" },
    { name: "Aria Rodriguez", role: "Product Strategy", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-900/40 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center md:text-left"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-8xl font-display font-black mb-8 leading-tight tracking-tight"
            >
              Beyond Code. <br/>
              <span className="text-primary-400">Pure Intelligence.</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="max-w-2xl text-xl text-slate-400 leading-relaxed font-bold"
            >
              LLMatScale was founded to bridge the gap between AI research and production reality. We are a team of engineers, researchers, and product owners dedicated to the craft of scale.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-8 tracking-tight">Our Philosophy</h2>
              <div className="space-y-8 text-lg text-slate-600 leading-relaxed">
                <p>
                  At LLMatScale, we believe that AI should not be a bolt-on feature. It must be woven into the very fabric of your architecture. We focus on low-latency, high-availability systems that empower users rather than replacing them.
                </p>
                <p>
                  Our engineering culture is rooted in rigorous testing, performance benchmarking, and a deep respect for data privacy and security. 
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {values.map((v) => (
                <motion.div 
                  key={v.title} 
                  variants={itemVariants}
                  className="p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-primary-100 transition-all group"
                >
                  <v.icon className="h-10 w-10 text-primary-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{v.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">Meet the Experts</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">A multidisciplinary team of AI researchers and distributed systems engineers.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
            {team.map((t, i) => (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative inline-block mb-8">
                  <div className="absolute inset-0 bg-primary-600 rounded-[3rem] group-hover:rotate-6 transition-transform duration-500 opacity-20" />
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="relative w-56 h-56 rounded-[3rem] object-cover shadow-2xl group-hover:-rotate-3 transition-transform duration-500 grayscale group-hover:grayscale-0" 
                  />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-1">{t.name}</h4>
                <p className="text-primary-600 font-black uppercase tracking-widest text-xs">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Info Bar */}
      <section className="py-20 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all cursor-default text-slate-900 font-display font-black text-2xl tracking-tighter">
           <span>APPLE INTEGRATED</span>
           <span>NVIDIA GLOBAL</span>
           <span>AZURE GOLD</span>
           <span>AWS SELECT</span>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
