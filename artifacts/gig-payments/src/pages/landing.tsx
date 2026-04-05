import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Zap, Shield, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navbar */}
      <nav className="border-b border-border/40 backdrop-blur-md bg-background/80 fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground shadow-[0_0_15px_rgba(var(--primary),0.5)]">
              <span className="font-mono font-bold">G</span>
            </div>
            GlobalGig
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
            </Link>
            <Link href="/dashboard">
              <Button className="shadow-lg shadow-primary/20">Open Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <motion.div 
          className="max-w-4xl mx-auto text-center space-y-8"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-sm font-medium text-muted-foreground mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            The new standard for global payments
          </motion.div>
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Get paid <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">anywhere.</span><br />
            Keep what you earn.
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stop losing 5-7% of your freelance income to traditional cross-border fees. 
            GlobalGig uses premium blockchain infrastructure to settle payments in seconds, globally, for pennies.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-8 text-lg shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
                Start Receiving Payments <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 px-6 bg-secondary/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeIn} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The old system is broken.</h2>
              <p className="text-lg text-muted-foreground">
                Traditional payment processors route your hard-earned money through multiple intermediary banks, taking a cut at every step and hiding massive fees in bad exchange rates.
              </p>
              <ul className="space-y-4">
                {[
                  "5-7% average loss on cross-border transfers",
                  "3-5 business days for settlement",
                  "Opaque foreign exchange spreads",
                  "Arbitrary account freezes and holds"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive"></div>
                    {text}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Globe className="w-32 h-32" />
              </div>
              <h3 className="text-xl font-semibold mb-6">Traditional $1,000 Transfer</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm border-b border-border pb-4">
                  <span className="text-muted-foreground">Platform Fee (3%)</span>
                  <span className="font-mono text-destructive">-$30.00</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-border pb-4">
                  <span className="text-muted-foreground">FX Spread Markup (2%)</span>
                  <span className="font-mono text-destructive">-$20.00</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-border pb-4">
                  <span className="text-muted-foreground">Fixed Transfer Fee</span>
                  <span className="font-mono text-destructive">-$5.00</span>
                </div>
                <div className="flex justify-between items-center font-semibold pt-2">
                  <span>You receive:</span>
                  <span className="font-mono text-xl">$945.00</span>
                </div>
                <div className="mt-4 p-3 bg-destructive/10 text-destructive text-sm rounded-lg border border-destructive/20 text-center font-medium">
                  Total loss: $55.00 (5.5%)
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Built on blockchain rails.</h2>
            <p className="text-xl text-muted-foreground">
              By using stablecoins and blockchain networks, we bypass the legacy banking system entirely. Value moves directly from sender to receiver.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Zap,
                title: "Instant Settlement",
                desc: "Payments arrive in seconds, 24/7/365. No more waiting for banks to open on Monday morning."
              },
              {
                icon: Globe,
                title: "Flat Sub-1% Fees",
                desc: "We charge a transparent fraction of a percent. The FX rate you see is exactly the mid-market rate."
              },
              {
                icon: Shield,
                title: "Cryptographically Secure",
                desc: "Every transaction is verifiable on-chain. Your funds are secured by math, not bank policy."
              }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-card border border-border hover:border-primary/50 transition-colors p-8 rounded-2xl flex flex-col items-start gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-primary text-primary-foreground text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="max-w-3xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold">Ready to keep more of your money?</h2>
          <p className="text-primary-foreground/80 text-xl">
            Join thousands of global freelancers who have upgraded their payment infrastructure.
          </p>
          <Link href="/dashboard">
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg text-primary font-semibold hover:bg-white transition-colors">
              Open Your Dashboard <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-bold text-lg text-foreground">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground">
              <span className="font-mono text-xs">G</span>
            </div>
            GlobalGig
          </div>
          <p>&copy; {new Date().getFullYear()} GlobalGig Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
