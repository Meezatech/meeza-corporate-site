import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-tight py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="h-9 w-9 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">M</span>
              </div>
              <span className="font-semibold text-base">Meeza Technologies</span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Smart IT solutions engineered for modern European businesses.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" aria-label="LinkedIn" className="h-9 w-9 rounded-md bg-white/10 hover:bg-accent transition-colors flex items-center justify-center">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Twitter" className="h-9 w-9 rounded-md bg-white/10 hover:bg-accent transition-colors flex items-center justify-center">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-semibold mb-5 text-primary-foreground/60">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-primary-foreground/80 hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-semibold mb-5 text-primary-foreground/60">Services</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>IT Support & Helpdesk</li>
              <li>Cloud Solutions</li>
              <li>Infrastructure</li>
              <li>IT Consulting</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-semibold mb-5 text-primary-foreground/60">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" /><span>143 Badminton Road, Downend<br />Bristol, England, BS16 6NF</span></li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent shrink-0" /><span>info@meezatechnologies.com</span></li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-accent shrink-0" /><span>+44 117 1234 5678</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Meeza Technologies GmbH. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Imprint</a>
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
