"use client";

import { motion } from "framer-motion";
import { 
  Terminal, 
  Server, 
  Lock, 
  Cpu, 
  Database,
  GitBranch,
  Layers,
  Shield,
  ArrowRight,
  Zap,
  Code2,
  Binary,
  Network,
  ChevronRight,
  ExternalLink,
  Check,
  Fingerprint,
  Eye,
  FileCode
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center justify-center">
                <Terminal className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="font-mono text-sm text-white tracking-tight">phantom.ai</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#infrastructure" className="text-sm text-zinc-400 hover:text-white transition-colors font-mono">Infrastructure</a>
              <a href="#models" className="text-sm text-zinc-400 hover:text-white transition-colors font-mono">Custom LLMs</a>
              <a href="#security" className="text-sm text-zinc-400 hover:text-white transition-colors font-mono">Security</a>
              <a href="#docs" className="text-sm text-zinc-400 hover:text-white transition-colors font-mono">Docs</a>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="ghost" className="text-sm text-zinc-400 hover:text-white font-mono">
                Console
              </Button>
              <Button className="bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-mono transition-all">
                Deploy Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-mono text-xs">
                v2.4.0 RELEASED
              </Badge>
              <span className="text-zinc-600 text-sm font-mono">|</span>
              <span className="text-zinc-400 text-sm font-mono flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                All systems operational
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 tracking-tight">
              Infrastructure for
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">Custom AI Models</span>
            </h1>
            
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed max-w-2xl font-light">
              Deploy, fine-tune, and scale proprietary LLMs on secure infrastructure. 
              Enterprise-grade AI without vendor lock-in.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black h-12 px-8 font-mono transition-all">
                Start Deploying
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-zinc-800 hover:border-zinc-700 text-white font-mono bg-transparent hover:bg-zinc-900">
                View Documentation
                <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          {/* Terminal Preview */}
          <motion.div 
            className="mt-16 bg-zinc-900/50 backdrop-blur border border-zinc-800/50 rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800/50 bg-zinc-900/80">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
              </div>
              <span className="text-xs text-zinc-500 font-mono ml-2">phantom deploy --model llama-3-70b</span>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="text-zinc-500">$ phantom deploy --model llama-3-70b --replicas 3</div>
              <div className="mt-2 text-emerald-400">✓ Model loaded: llama-3-70b-instruct</div>
              <div className="text-emerald-400">✓ Initializing 3 replicas across us-east-1</div>
              <div className="text-emerald-400">✓ Health checks passing</div>
              <div className="mt-2 text-zinc-400">
                <span className="text-zinc-500">→</span> Endpoint: <span className="text-emerald-400">https://api.phantom.ai/v1/llama-70b</span>
              </div>
              <div className="text-zinc-400">
                <span className="text-zinc-500">→</span> Latency: <span className="text-white">42ms p95</span>
              </div>
              <div className="mt-2 text-zinc-500">Ready to receive requests <span className="animate-pulse">▊</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section id="infrastructure" className="py-24 px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Badge className="bg-zinc-800 text-zinc-400 border-zinc-700 font-mono text-xs mb-4">
              INFRASTRUCTURE
            </Badge>
            <h2 className="text-3xl font-semibold text-white mb-4 tracking-tight">
              Built for Scale
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Enterprise-grade infrastructure designed for demanding AI workloads.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: Server, title: "GPU Clusters", description: "Access H100 and A100 clusters on-demand with auto-scaling.", stat: "10,000+", statLabel: "GPUs" },
              { icon: Network, title: "Global Edge", description: "Deploy models to edge locations worldwide. Sub-50ms latency.", stat: "45", statLabel: "Locations" },
              { icon: Database, title: "Vector Storage", description: "Petabyte-scale vector databases with instant search.", stat: "1B+", statLabel: "Vectors" },
              { icon: GitBranch, title: "Model Registry", description: "Version control for models. Track experiments, rollback instantly.", stat: "99.99%", statLabel: "Uptime" },
              { icon: Layers, title: "Pipeline Orchestration", description: "Complex AI workflows with parallel execution.", stat: "<100ms", statLabel: "Cold Start" },
              { icon: Code2, title: "SDK & APIs", description: "Python, TypeScript, REST. OpenAI-compatible endpoints.", stat: "6", statLabel: "Languages" },
            ].map((feature, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="bg-zinc-900/50 backdrop-blur border-zinc-800/50 hover:border-emerald-500/30 transition-all h-full">
                  <CardHeader>
                    <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <CardTitle className="text-lg text-white">{feature.title}</CardTitle>
                    <CardDescription className="text-zinc-400">{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-semibold text-emerald-400 font-mono">{feature.stat}</span>
                      <span className="text-xs text-zinc-500 font-mono">{feature.statLabel}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Custom LLMs Section */}
      <section id="models" className="py-24 px-6 lg:px-8 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="bg-zinc-800 text-zinc-400 border-zinc-700 font-mono text-xs mb-4">
                CUSTOM LLMS
              </Badge>
              <h2 className="text-3xl font-semibold text-white mb-6 tracking-tight">
                Fine-tune Models on Your Data
              </h2>
              <p className="text-zinc-400 mb-8">
                Train domain-specific models with your proprietary data. Full control over training, evaluation, and deployment.
              </p>
              <div className="space-y-4">
                {[
                  "Supervised fine-tuning with custom datasets",
                  "RLHF and DPO alignment techniques",
                  "Distributed training across GPU clusters",
                  "Automated evaluation and benchmarking",
                  "One-click deployment to production"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    <span className="text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="mt-8 bg-emerald-500 hover:bg-emerald-400 text-black font-mono">
                Start Training
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800/50 rounded-xl p-6 font-mono text-sm">
              <div className="text-zinc-500 mb-4"># Fine-tune Llama 3 on your data</div>
              <div className="text-zinc-300">
                <span className="text-emerald-400">from</span> phantom <span className="text-emerald-400">import</span> Trainer
              </div>
              <div className="mt-4 text-zinc-300">
                trainer = Trainer(
              </div>
              <div className="text-zinc-300 pl-4">
                model=<span className="text-amber-400">"llama-3-70b"</span>,
              </div>
              <div className="text-zinc-300 pl-4">
                dataset=<span className="text-amber-400">"s3://data/train.jsonl"</span>,
              </div>
              <div className="text-zinc-300 pl-4">
                method=<span className="text-amber-400">"lora"</span>,
              </div>
              <div className="text-zinc-300 pl-4">
                epochs=<span className="text-purple-400">3</span>
              </div>
              <div className="text-zinc-300">)</div>
              <div className="mt-4 text-zinc-300">
                trainer.train()
              </div>
              <div className="mt-2 text-emerald-400"># → Training complete in 2h 34m</div>
              <div className="text-emerald-400"># → Model saved: custom-llama-v1</div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-zinc-800 text-zinc-400 border-zinc-700 font-mono text-xs mb-4">
              SECURITY
            </Badge>
            <h2 className="text-3xl font-semibold text-white mb-4 tracking-tight">
              Enterprise-Grade Security
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Your models and data are protected by multiple layers of security.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Shield, title: "SOC 2 Type II", description: "Audited annually" },
              { icon: Lock, title: "End-to-End Encryption", description: "AES-256 at rest" },
              { icon: Fingerprint, title: "Zero Trust Architecture", description: "mTLS everywhere" },
              { icon: Eye, title: "Audit Logging", description: "Full observability" },
            ].map((item, i) => (
              <Card key={i} className="bg-zinc-900/50 border-zinc-800/50 text-center">
                <CardHeader>
                  <div className="w-12 h-12 mx-auto bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <CardTitle className="text-white">{item.title}</CardTitle>
                  <CardDescription className="text-zinc-400">{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-3xl font-semibold text-white mb-4 tracking-tight">
            Ready to Deploy?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
            Get started in minutes. No credit card required for the free tier.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black h-12 px-8 font-mono">
              Start Free Trial
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-zinc-800 text-white font-mono bg-transparent hover:bg-zinc-900">
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8 border-t border-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="font-mono text-sm text-white">phantom.ai</span>
              </div>
              <p className="text-sm text-zinc-500 max-w-xs">
                Infrastructure for the next generation of AI applications.
              </p>
            </div>
            {[
              { title: "Product", links: ["Infrastructure", "Custom LLMs", "Security", "Pricing"] },
              { title: "Developers", links: ["Documentation", "API Reference", "SDKs", "Status"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            ].map((section, i) => (
              <div key={i}>
                <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-wider mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Separator className="bg-zinc-800/50 my-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-600 font-mono">© 2024 Phantom AI. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-zinc-600 hover:text-white font-mono">Privacy</a>
              <a href="#" className="text-xs text-zinc-600 hover:text-white font-mono">Terms</a>
              <a href="#" className="text-xs text-zinc-600 hover:text-white font-mono">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
