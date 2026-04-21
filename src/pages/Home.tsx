import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Headphones, Cloud, Server, Lightbulb, Shield, Zap, Users, CheckCircle2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Headphones, title: "IT Support & Helpdesk", desc: "Responsive multi-tier support keeping your teams productive across every timezone." },
  { icon: Server, title: "Infrastructure Management", desc: "Reliable on-premise and hybrid environments engineered for uptime and scale." },
  { icon: Cloud, title: "Cloud Solutions", desc: "Strategic migration and managed cloud operations on Azure, AWS and private clouds." },
  { icon: Lightbulb, title: "Business IT Consulting", desc: "Strategic guidance to align technology investments with business outcomes." },
];

const reasons = [
  { icon: Shield, title: "Enterprise Reliability", desc: "ISO-aligned processes and redundant systems engineered for 99.9% availability." },
  { icon: Zap, title: "Rapid Response", desc: "Average first response under 15 minutes with German-speaking specialists." },
  { icon: Users, title: "Certified Expertise", desc: "Microsoft, AWS and Cisco certified engineers with deep enterprise experience." },
];

const testimonials = [
  { quote: "Meeza transformed our IT operations. Their team is responsive, professional, and genuinely invested in our success.", author: "Dr. Anna Schmidt", role: "CIO, Industrial Manufacturing GmbH" },
  { quote: "A true partner. Their migration plan was meticulous and execution flawless. Highly recommended for any European business.", author: "Markus Weber", role: "Operations Director, FinServ AG" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden -mt-[72px] pt-[72px]">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        </div>
        <div className="container-tight relative z-10 py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-medium text-primary-foreground/90 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Trusted IT partner across Europe
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.05] tracking-tight text-balance">
              Smart IT Solutions for <span className="text-accent">Modern Businesses</span>
            </h1>
            <p className="mt-7 text-lg lg:text-xl text-primary-foreground/75 leading-relaxed max-w-2xl">
              From day-to-day support to enterprise infrastructure and cloud strategy — Meeza Technologies delivers reliable, secure and scalable IT services engineered to German standards.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow">
                <Link to="/contact">Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-white/25 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
            <div className="mt-14 grid grid-cols-3 gap-8 max-w-xl border-t border-white/10 pt-8">
              {[["15+", "Years experience"], ["200+", "Projects delivered"], ["99.9%", "Uptime SLA"]].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl lg:text-3xl font-bold text-primary-foreground">{n}</div>
                  <div className="text-xs text-primary-foreground/60 mt-1 uppercase tracking-wider">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-4">
                <span className="h-px w-8 bg-accent" /> What we do
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight text-balance">
                Comprehensive IT services, engineered for performance.
              </h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-primary hover:text-accent transition-colors inline-flex items-center gap-1.5">
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-7 rounded-2xl bg-card border border-border hover:border-accent/40 hover:shadow-card transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-accent-soft flex items-center justify-center mb-5 group-hover:bg-accent group-hover:scale-105 transition-all duration-300">
                  <s.icon className="h-5 w-5 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-semibold text-primary text-base mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-4">
                <span className="h-px w-8 bg-accent" /> Why Meeza
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight text-balance">
                Engineered for trust. Built for the long term.
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                We work as an extension of your team — combining German engineering precision with a service-first culture. Every engagement is built on transparency, accountability and measurable outcomes.
              </p>
              <ul className="mt-8 space-y-3">
                {["GDPR-compliant data handling", "EU-based teams and data centers", "Transparent SLA reporting", "Flexible engagement models"].map(t => (
                  <li key={t} className="flex items-center gap-3 text-sm text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />{t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-5">
              {reasons.map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-7 rounded-2xl bg-card border border-border shadow-soft"
                >
                  <div className="flex gap-5">
                    <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center shrink-0">
                      <r.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1.5">{r.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-4">
              <span className="h-px w-8 bg-accent" /> Client voices
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight text-balance">
              What our partners say about working with us
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 lg:p-10 rounded-2xl bg-gradient-subtle border border-border"
              >
                <Quote className="h-7 w-7 text-accent mb-5" />
                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6">"{t.quote}"</p>
                <footer>
                  <div className="font-semibold text-primary text-sm">{t.author}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.15),transparent_60%)]" />
        <div className="container-tight relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground tracking-tight text-balance">
              Ready to modernize your IT operations?
            </h2>
            <p className="mt-5 text-primary-foreground/75 text-lg leading-relaxed">
              Let's discuss how Meeza Technologies can support your business goals.
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link to="/contact">Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
