import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Globe, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

const values = [
  { icon: Award, title: "Excellence", desc: "Uncompromising standards in every engagement, from helpdesk tickets to enterprise transformations." },
  { icon: Heart, title: "Integrity", desc: "Transparent communication, honest pricing and accountability for outcomes." },
  { icon: Globe, title: "European Quality", desc: "Engineering rigor and service culture rooted in German business traditions." },
  { icon: Users, title: "Partnership", desc: "We invest in long-term relationships, not transactions. Your success is our metric." },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Meeza"
        title="A trusted IT partner for modern European enterprises."
        description="Founded in Germany with a focus on engineering excellence and service quality, Meeza Technologies helps businesses modernize, secure and scale their IT operations."
      />

      <section className="section-padding bg-background">
        <div className="container-tight grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-4">Our story</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight mb-6 text-balance">
              Built on engineering precision and a service-first mindset.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Meeza Technologies was founded with a simple principle: enterprise IT should be reliable, transparent and human. From our headquarters in Berlin, we serve companies across Germany and the EU with tailored IT services that match the rigor of German engineering with the agility of modern technology.</p>
              <p>Our multidisciplinary team brings together specialists in infrastructure, cloud, cybersecurity and end-user support — collaborating to deliver outcomes that matter to your business, not just tickets that get closed.</p>
              <p>We believe great IT is invisible when it works, and reassuring when you need it most. That belief shapes every process, every SLA, every conversation.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-5">
            {[["15+", "Years of experience"], ["200+", "Active clients"], ["50+", "Certified engineers"], ["24/7", "Service availability"]].map(([n, l], i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-7 rounded-2xl bg-gradient-subtle border border-border"
              >
                <div className="text-3xl lg:text-4xl font-bold text-primary">{n}</div>
                <div className="text-sm text-muted-foreground mt-2">{l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-subtle">
        <div className="container-tight grid md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-8 lg:p-10 rounded-2xl bg-card border border-border">
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center mb-5">
              <Target className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">To empower European businesses with dependable, secure and forward-thinking IT services that remove friction, reduce risk and unlock growth.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 lg:p-10 rounded-2xl bg-card border border-border">
            <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center mb-5">
              <Eye className="h-5 w-5 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">To be the most trusted IT services partner across Europe — defined by engineering quality, transparent partnerships and measurable client outcomes.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-4">
              <span className="h-px w-8 bg-accent" /> Our values
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight text-balance">The principles behind every engagement</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-border hover:border-accent/40 hover:shadow-card transition-all"
              >
                <v.icon className="h-6 w-6 text-accent mb-4" />
                <h3 className="font-semibold text-primary mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
