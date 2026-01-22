"use client";

import { motion } from "framer-motion";
import { 
  ArrowRight, 
  ArrowUpRight, 
  Grid3X3, 
  Target, 
  Users, 
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Calendar,
  CheckCircle2,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] swiss-grid">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAFA] border-b-[5px] border-black">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-black flex items-center justify-center">
                <Grid3X3 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">STRATAI</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              {["Services", "Method", "Workshops", "Contact"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-bold uppercase tracking-widest hover:text-[#FF4F00] transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <Button className="bg-[#FF4F00] hover:bg-[#E64600] text-white font-bold uppercase tracking-wider px-6 py-2 rounded-none">
              Book Workshop
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 border-b-[5px] border-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="bg-black text-white rounded-none px-4 py-2 text-xs font-bold uppercase tracking-widest mb-8">
                  Strategic AI Transformation
                </Badge>
                
                <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black uppercase leading-[0.85] tracking-tighter mb-8">
                  AI IS NOT
                  <br />
                  <span className="text-[#FF4F00]">OPTIONAL</span>
                </h1>

                <p className="text-xl md:text-2xl font-medium text-gray-600 max-w-2xl leading-relaxed">
                  Your competitors are already integrating AI into their core operations. 
                  The question isn't if, but how fast you can transform.
                </p>
              </motion.div>
            </div>

            <div className="lg:col-span-4 flex items-end">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="border-l-[5px] border-black pl-8 py-4"
              >
                <div className="space-y-6">
                  <div>
                    <p className="text-5xl font-black">147%</p>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Average ROI</p>
                  </div>
                  <div>
                    <p className="text-5xl font-black">6mo</p>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500">To Full Integration</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row gap-4">
            <Button className="bg-[#FF4F00] hover:bg-[#E64600] text-white font-bold uppercase tracking-wider px-10 py-6 text-lg rounded-none">
              Start Transformation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="border-[3px] border-black font-bold uppercase tracking-wider px-10 py-6 text-lg rounded-none hover:bg-black hover:text-white">
              View Case Studies
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-20 px-6 border-b-[5px] border-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">01 — Services</p>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Strategic<br />Offerings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {[
              {
                icon: Target,
                title: "AI Strategy",
                description: "Comprehensive AI roadmap aligned with your business objectives. We identify high-impact opportunities and build executable transformation plans.",
                number: "01"
              },
              {
                icon: Lightbulb,
                title: "Executive Workshops",
                description: "Intensive sessions designed for C-suite and leadership teams. Demystify AI, understand implications, and make informed strategic decisions.",
                number: "02"
              },
              {
                icon: Zap,
                title: "Implementation",
                description: "End-to-end deployment of AI solutions. From pilot programs to enterprise-wide rollouts with change management support.",
                number: "03"
              },
              {
                icon: Users,
                title: "Team Training",
                description: "Upskill your workforce with practical AI literacy programs. From basic concepts to advanced prompt engineering.",
                number: "04"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-[3px] border-black rounded-none p-8 h-full hover:bg-black hover:text-white transition-colors group">
                  <div className="flex justify-between items-start mb-6">
                    <service.icon className="w-10 h-10 group-hover:text-[#FF4F00]" />
                    <span className="text-4xl font-black text-gray-200 group-hover:text-gray-700">{service.number}</span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{service.title}</h3>
                  <p className="text-gray-600 group-hover:text-gray-300 leading-relaxed">{service.description}</p>
                  <div className="mt-6 flex items-center gap-2 text-[#FF4F00] font-bold uppercase text-sm tracking-wider">
                    Learn More <ArrowUpRight className="w-4 h-4" />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Workshop Section */}
      <section id="workshops" className="py-20 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">02 — Flagship Program</p>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8">
                AI Leadership<br />
                <span className="text-[#FF4F00]">Workshop</span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed mb-8">
                A two-day intensive program designed for executive teams ready to lead 
                their organization's AI transformation. Limited to 12 participants per session.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Strategic AI assessment framework",
                  "Risk evaluation and governance models",
                  "Custom implementation roadmap",
                  "Post-workshop advisory support"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FF4F00]" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-[#FF4F00] hover:bg-[#E64600] text-white font-bold uppercase tracking-wider px-10 py-6 text-lg rounded-none">
                Reserve Your Seat
                <Calendar className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="border-[5px] border-white p-10">
              <div className="grid grid-cols-2 gap-8">
                <div className="border-r border-gray-700 pr-8">
                  <p className="text-6xl font-black text-[#FF4F00]">2</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Days</p>
                </div>
                <div>
                  <p className="text-6xl font-black text-[#FF4F00]">12</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Max Seats</p>
                </div>
                <div className="border-r border-gray-700 pr-8">
                  <p className="text-6xl font-black text-[#FF4F00]">1:1</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Follow-up</p>
                </div>
                <div>
                  <p className="text-6xl font-black text-[#FF4F00]">100%</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Actionable</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section id="method" className="py-20 px-6 border-b-[5px] border-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">03 — Our Method</p>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Transformation<br />Framework
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {[
              { phase: "01", title: "Audit", desc: "Deep-dive analysis of current operations and AI readiness" },
              { phase: "02", title: "Strategy", desc: "Custom roadmap with prioritized use cases and KPIs" },
              { phase: "03", title: "Pilot", desc: "Rapid prototyping and proof-of-concept deployment" },
              { phase: "04", title: "Scale", desc: "Enterprise rollout with continuous optimization" }
            ].map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`border-[3px] border-black p-8 ${index !== 3 ? 'md:border-r-0' : ''}`}
              >
                <span className="text-7xl font-black text-gray-200">{step.phase}</span>
                <h3 className="text-2xl font-black uppercase mt-4 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 px-6 border-b-[5px] border-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">04 — Credentials</p>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8">
                Track<br />Record
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Over 50 enterprise transformations completed. From Fortune 500 companies 
                to high-growth startups, we've helped organizations across every major industry 
                leverage AI for competitive advantage.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {[
                { value: "50+", label: "Transformations" },
                { value: "€2.3B", label: "Value Created" },
                { value: "15", label: "Industries" },
                { value: "98%", label: "Success Rate" }
              ].map((stat) => (
                <div key={stat.label} className="border-[3px] border-black p-6">
                  <p className="text-4xl md:text-5xl font-black">{stat.value}</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-16 border-t-[3px] border-black">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500 mb-8">Trusted By Industry Leaders</p>
            <div className="flex flex-wrap gap-12 items-center opacity-40">
              {["ACME Corp", "TechGiant", "FinanceHub", "HealthFirst", "RetailMax"].map((company) => (
                <span key={company} className="text-2xl font-black uppercase tracking-tight">{company}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-[#FF4F00] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/60 mb-4">05 — Let's Talk</p>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">
                Ready To<br />Transform?
              </h2>
              <p className="text-xl text-white/80 leading-relaxed mb-10">
                Every transformation starts with a conversation. 
                Let's discuss how AI can accelerate your business objectives.
              </p>
              
              <Button className="bg-black hover:bg-gray-900 text-white font-bold uppercase tracking-wider px-10 py-6 text-lg rounded-none">
                Schedule Discovery Call
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-1">Email</p>
                  <p className="text-xl font-bold">transform@stratai.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-1">Phone</p>
                  <p className="text-xl font-bold">+45 70 60 50 40</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-1">Location</p>
                  <p className="text-xl font-bold">Copenhagen, Denmark</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black text-white border-t-[5px] border-[#FF4F00]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#FF4F00] flex items-center justify-center">
                  <Grid3X3 className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase">STRATAI</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Strategic AI consulting for organizations ready to lead their industry's transformation.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm text-gray-500 mb-4">Services</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">AI Strategy</a></li>
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">Workshops</a></li>
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">Implementation</a></li>
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">Training</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm text-gray-500 mb-4">Company</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">About</a></li>
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[#FF4F00] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© 2025 STRATAI. All rights reserved.</p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
