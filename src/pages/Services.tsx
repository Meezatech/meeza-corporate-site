import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Headphones, Monitor, Cloud, Server, Lightbulb, ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Headphones,
    title: "IT Support & Helpdesk",
    desc: "Multi-tier support delivered by German-speaking specialists. We resolve issues fast, document everything, and continuously improve service quality.",
    features: ["24/7 incident response", "Multi-channel support (phone, email, chat)", "ITIL-aligned processes", "Transparent SLA reporting"],
  },
  {
    icon: Monitor,
    title: "Desktop Support",
    desc: "End-user device management covering procurement, deployment, maintenance and lifecycle — keeping your workforce equipped and productive.",
    features: ["Workstation provisioning", "Remote troubleshooting", "Patch and asset management", "Hardware lifecycle services"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "Strategy, migration and managed operations across Microsoft Azure, AWS and private cloud environments — designed for security and scale.",
    features: ["Cloud strategy and assessment", "Migration planning and execution", "Managed cloud operations", "Cost optimization and FinOps"],
  },
  {
    icon: Server,
    title: "IT Infrastructure Management",
    desc: "Proactive management of servers, networks and data centers. We engineer for resilience, monitor 24/7, and act before issues affect your users.",
    features: ["Server and network operations", "Backup and disaster recovery", "Cybersecurity and monitoring", "Performance optimization"],
  },
  {
    icon: Lightbulb,
    title: "Business IT Consulting",
    desc: "Strategic guidance to align technology with business goals — from digital transformation roadmaps to vendor selection and architecture reviews.",
    features: ["Digital strategy advisory", "IT architecture reviews", "Vendor and tooling selection", "Compliance and governance"],
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Comprehensive IT services tailored to your business."
        description="From day-to-day support to enterprise infrastructure, we deliver end-to-end IT services engineered for European businesses that demand reliability and clarity."
      />

      <section className="section-padding bg-background">
        <div className="container-tight space-y-6">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="group grid lg:grid-cols-12 gap-8 p-8 lg:p-10 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-card transition-all duration-300"
            >
              <div className="lg:col-span-1">
                <div className="h-14 w-14 rounded-xl bg-gradient-hero flex items-center justify-center shadow-soft">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="text-xs font-semibold uppercase tracking-[0.15em] text-accent mb-2">0{i + 1}</div>
                <h2 className="text-2xl lg:text-3xl font-bold text-primary tracking-tight mb-3">{s.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-2.5">
                  {s.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />{f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.15),transparent_60%)]" />
        <div className="container-tight text-center relative max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground tracking-tight text-balance">Looking for a tailored solution?</h2>
          <p className="mt-5 text-primary-foreground/75 leading-relaxed">Tell us about your environment and goals. We'll respond within one business day.</p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/contact">Talk to an expert <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
