import { motion } from "framer-motion";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export const PageHeader = ({ eyebrow, title, description }: Props) => (
  <section className="relative bg-gradient-subtle border-b border-border overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.06),transparent_60%)]" />
    <div className="container-tight py-20 lg:py-28 relative">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-5">
            <span className="h-px w-8 bg-accent" />
            {eyebrow}
          </div>
        )}
        <h1 className="text-4xl lg:text-5xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
      </motion.div>
    </div>
  </section>
);
