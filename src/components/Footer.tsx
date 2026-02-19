import { motion } from "framer-motion";
import { Heart, Linkedin, Mail, Phone, ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(175_80%_45%_/_0.04)_0%,_transparent_70%)]" />

      <div className="container px-6 py-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-xs text-muted-foreground">Shubham Chauhan • Project Coordinator</p>
            <p className="text-xs text-muted-foreground/60">Jaipur, India</p>
          </div>

          {/* Quick links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Phone, href: "tel:+918816030152", label: "Phone" },
              { icon: Mail, href: "mailto:Chauhanshubham4455@gmail.com", label: "Email" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/shubhamchauhan11/", label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-9 h-9 rounded-full bg-card/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                title={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-xs text-muted-foreground/60">© {currentYear} Shubham Chauhan. All rights reserved.</p>
          </div>
        </motion.div>

        {/* Back to top */}
        <motion.button
          onClick={scrollToTop}
          className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex w-10 h-10 rounded-full border border-border/50 bg-card/60 items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
          whileHover={{ scale: 1.1, y: -2 }}
          title="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
