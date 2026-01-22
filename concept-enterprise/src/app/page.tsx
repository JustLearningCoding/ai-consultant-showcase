"use client";

import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Brain, 
  LineChart, 
  Shield, 
  Zap, 
  Building2, 
  CheckCircle2,
  ChevronRight,
  BarChart3,
  Users,
  Clock,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1A56DB] rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-slate-900">Nexus AI</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Services</a>
              <a href="#case-studies" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Case Studies</a>
              <a href="#roi" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">ROI Calculator</a>
              <a href="#about" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">About</a>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-sm">Sign In</Button>
              <Button className="bg-[#1A56DB] hover:bg-[#1e40af] text-sm">
                Book Discovery Call
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 text-[#1A56DB] bg-blue-50 border-0">
              Trusted by Fortune 500 Companies
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-semibold text-slate-900 leading-tight mb-6">
              Enterprise AI Solutions That Drive 
              <span className="text-[#1A56DB]"> Measurable Results</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              We implement production-ready AI systems that transform operations, 
              reduce costs, and create competitive advantage. From strategy to deployment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-[#1A56DB] hover:bg-[#1e40af] h-12 px-8">
                Schedule Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-slate-200">
                View Case Studies
              </Button>
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-slate-100"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {[
              { value: "$2.4B+", label: "Client Revenue Impact" },
              { value: "150+", label: "Enterprise Deployments" },
              { value: "40%", label: "Avg. Cost Reduction" },
              { value: "98%", label: "Client Retention" },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl font-semibold text-slate-900 mb-4">
              End-to-End AI Implementation
            </h2>
            <p className="text-lg text-slate-600">
              From initial assessment to production deployment, we handle every aspect 
              of your AI transformation journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "RAG Pipeline Development",
                description: "Custom Retrieval-Augmented Generation systems for legal-tech, healthcare, and financial services.",
                features: ["Document Intelligence", "Semantic Search", "Knowledge Graphs"]
              },
              {
                icon: Zap,
                title: "Agentic Workflow Orchestration",
                description: "Autonomous AI agents that handle complex multi-step business processes with human oversight.",
                features: ["Process Automation", "Decision Trees", "Approval Workflows"]
              },
              {
                icon: Shield,
                title: "Enterprise LLM Fine-tuning",
                description: "Domain-specific model optimization for your unique data, ensuring accuracy and compliance.",
                features: ["Custom Training", "Data Privacy", "Model Evaluation"]
              },
              {
                icon: LineChart,
                title: "AI Strategy & Assessment",
                description: "Comprehensive evaluation of AI readiness with actionable implementation roadmaps.",
                features: ["Gap Analysis", "ROI Modeling", "Technology Selection"]
              },
              {
                icon: Building2,
                title: "MLOps & Infrastructure",
                description: "Scalable infrastructure for training, deploying, and monitoring AI models in production.",
                features: ["CI/CD Pipelines", "Model Monitoring", "Auto-scaling"]
              },
              {
                icon: Users,
                title: "AI Governance & Training",
                description: "Establish responsible AI practices and upskill your teams for long-term success.",
                features: ["Policy Framework", "Team Workshops", "Best Practices"]
              },
            ].map((service, index) => (
              <Card key={index} className="border-slate-200 hover:border-slate-300 transition-colors hover:shadow-sm">
                <CardHeader>
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-5 h-5 text-[#1A56DB]" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription className="text-slate-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, i) => (
                      <span key={i} className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold text-slate-900 mb-4">
                Proven Results Across Industries
              </h2>
              <p className="text-lg text-slate-600">
                See how leading enterprises have transformed their operations with our AI solutions.
              </p>
            </div>
            <Button variant="outline" className="hidden md:flex">
              View All Case Studies
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {[
              {
                company: "Global Investment Bank",
                industry: "Financial Services",
                result: "73% reduction in document processing time",
                description: "Implemented an intelligent document processing system handling 50,000+ legal documents daily with 99.2% accuracy.",
                metrics: [
                  { label: "Processing Time", value: "-73%" },
                  { label: "Accuracy Rate", value: "99.2%" },
                  { label: "Annual Savings", value: "$4.2M" }
                ]
              },
              {
                company: "Fortune 100 Healthcare",
                industry: "Healthcare & Life Sciences",
                result: "42% improvement in diagnostic accuracy",
                description: "Deployed AI-assisted diagnostic tools across 200+ facilities, improving patient outcomes and reducing misdiagnosis rates.",
                metrics: [
                  { label: "Accuracy Gain", value: "+42%" },
                  { label: "Facilities", value: "200+" },
                  { label: "Patients Helped", value: "1.2M" }
                ]
              },
            ].map((study, index) => (
              <Card key={index} className="border-slate-200 overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge variant="outline" className="mb-2">{study.industry}</Badge>
                      <CardTitle className="text-lg">{study.company}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-2xl font-semibold text-[#1A56DB] mb-4">{study.result}</p>
                  <p className="text-slate-600 mb-6">{study.description}</p>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                    {study.metrics.map((metric, i) => (
                      <div key={i}>
                        <p className="text-lg font-semibold text-slate-900">{metric.value}</p>
                        <p className="text-xs text-slate-500">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section id="roi" className="py-20 px-6 lg:px-8 bg-[#1A56DB]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-semibold text-white mb-4">
                Calculate Your AI ROI
              </h2>
              <p className="text-blue-100 text-lg mb-8">
                Most enterprises see positive ROI within 6 months of implementation. 
                Get a personalized assessment of potential savings and efficiency gains.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Target, text: "Custom ROI modeling based on your data" },
                  { icon: Clock, text: "Implementation timeline projections" },
                  { icon: BarChart3, text: "Benchmark against industry peers" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white">{item.text}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="mt-8 bg-white text-[#1A56DB] hover:bg-blue-50 h-12 px-8">
                Get Your Free ROI Assessment
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <div className="text-center mb-8">
                <p className="text-blue-100 mb-2">Average First-Year ROI</p>
                <p className="text-6xl font-semibold text-white">340%</p>
              </div>
              <Separator className="bg-white/20 my-6" />
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-semibold text-white">6 mo</p>
                  <p className="text-sm text-blue-100">Avg. Time to ROI</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-semibold text-white">$1.8M</p>
                  <p className="text-sm text-blue-100">Avg. Annual Savings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">
            Ready to Transform Your Enterprise?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Join 150+ enterprises that have accelerated their AI journey with our 
            proven methodology and expert implementation teams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#1A56DB] hover:bg-[#1e40af] h-12 px-8">
              Book Discovery Call
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8">
              Download AI Readiness Guide
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#1A56DB] rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-slate-900">Nexus AI</span>
              </div>
              <p className="text-sm text-slate-600">
                Enterprise AI solutions that deliver measurable business outcomes.
              </p>
            </div>
            {[
              {
                title: "Services",
                links: ["RAG Development", "LLM Fine-tuning", "AI Strategy", "MLOps"]
              },
              {
                title: "Company",
                links: ["About Us", "Case Studies", "Careers", "Contact"]
              },
              {
                title: "Resources",
                links: ["Documentation", "Blog", "Whitepapers", "Webinars"]
              }
            ].map((section, index) => (
              <div key={index}>
                <h4 className="font-medium text-slate-900 mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2024 Nexus AI Consulting. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-slate-500 hover:text-slate-900">Privacy Policy</a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-900">Terms of Service</a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-900">SOC 2 Certified</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
