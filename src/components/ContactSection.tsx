import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Linkedin, MapPin, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8816030152",
      subtext: "Call or WhatsApp",
      href: "tel:+918816030152",
      color: "hsl(175 80% 45%)",
    },
    {
      icon: Mail,
      label: "Email",
      value: "Chauhanshubham4455@gmail.com",
      subtext: "Best way to reach me",
      href: "mailto:Chauhanshubham4455@gmail.com",
      color: "hsl(260 60% 55%)",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/shubhamchauhan11",
      subtext: "Let's connect professionally",
      href: "https://www.linkedin.com/in/shubhamchauhan11/",
      color: "hsl(210 80% 55%)",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Jaipur, Rajasthan, India",
      subtext: "Open to remote & hybrid",
      href: null,
      color: "hsl(40 90% 55%)",
    },
  ];

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(175_80%_45%_/_0.08)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(260_60%_55%_/_0.06)_0%,_transparent_50%)]" />

      {/* Animated particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/40"
          style={{ left: `${10 + i * 12}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="container px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Open to new opportunities, collaborations, and project discussions. Feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Hero CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-2xl p-8 md:p-10 text-center mb-8 border-primary/15 relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse at center, hsl(175 80% 45% / 0.05) 0%, transparent 70%)" }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-5">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Ready to collaborate?</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Whether it's a project coordination role, BA opportunity, or just a chat about Agile delivery — I'm all ears.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 h-13 text-base font-semibold shadow-[0_0_30px_hsl(175_80%_45%_/_0.4)] hover:shadow-[0_0_50px_hsl(175_80%_45%_/_0.6)] transition-all duration-300"
                onClick={() => window.location.href = "mailto:Chauhanshubham4455@gmail.com"}
              >
                <Send className="w-5 h-5 mr-2" />
                Send Me an Email
              </Button>
            </div>
          </motion.div>

          {/* Contact grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactInfo.map((contact, index) => (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                {contact.href ? (
                  <a
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block group"
                  >
                    <div className="glass-card rounded-xl p-5 flex items-center gap-4 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_25px_hsl(175_80%_45%_/_0.08)]">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${contact.color}18` }}
                      >
                        <contact.icon className="w-6 h-6" style={{ color: contact.color }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground mb-0.5">{contact.label}</p>
                        <p className="text-foreground font-semibold text-sm group-hover:text-primary transition-colors truncate">
                          {contact.value}
                        </p>
                        <p className="text-xs text-muted-foreground/60">{contact.subtext}</p>
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="glass-card rounded-xl p-5 flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${contact.color}18` }}
                    >
                      <contact.icon className="w-6 h-6" style={{ color: contact.color }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{contact.label}</p>
                      <p className="text-foreground font-semibold text-sm">{contact.value}</p>
                      <p className="text-xs text-muted-foreground/60">{contact.subtext}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
