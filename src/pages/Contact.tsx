import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const details = [
  { icon: MapPin, label: "Office", lines: ["143 Badminton Road, Downend", "Bristol, England, BS16 6NF"] },
  { icon: Mail, label: "Email", lines: ["info@meezatechnologies.com"] },
  { icon: Phone, label: "Phone", lines: ["+44 117 1234 5678"] },
  { icon: Clock, label: "Hours", lines: ["Mon – Fri: 08:00 – 18:00 GMT", "24/7 emergency support"] },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Thank you — we'll get back to you within one business day.");
      (e.target as HTMLFormElement).reset();
      setLoading(false);
    }, 700);
  };

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Let's discuss your IT goals."
        description="Whether you're looking for ongoing support or a strategic partner for transformation, our team is ready to help. Expect a response within one business day."
      />

      <section className="section-padding bg-background">
        <div className="container-tight grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="p-8 lg:p-10 rounded-2xl bg-card border border-border shadow-card">
              <h2 className="text-2xl font-bold text-primary mb-2">Send us a message</h2>
              <p className="text-sm text-muted-foreground mb-8">Fill out the form below and our team will reach out shortly.</p>
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" required placeholder="Anna" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" required placeholder="Müller" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required placeholder="anna@company.de" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your company" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required placeholder="How can we help?" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required rows={5} placeholder="Tell us about your project or requirements…" />
                </div>
                <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                  {loading ? "Sending…" : <>Send message <Send className="ml-2 h-4 w-4" /></>}
                </Button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {details.map(d => (
              <div key={d.label} className="p-6 rounded-2xl bg-gradient-subtle border border-border">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-accent-soft flex items-center justify-center shrink-0">
                    <d.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground mb-1.5">{d.label}</div>
                    {d.lines.map(l => <div key={l} className="text-sm text-foreground leading-relaxed">{l}</div>)}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-tight">
          <div className="rounded-2xl overflow-hidden border border-border shadow-card">
            <iframe
              title="Meeza Technologies office location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-2.545%2C51.490%2C-2.525%2C51.500&layer=mapnik&marker=51.495%2C-2.535"
              className="w-full h-[420px] grayscale-[0.3]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
