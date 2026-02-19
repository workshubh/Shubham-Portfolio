import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail, Phone, Linkedin, ChevronDown, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [5, -5]);
  const rotateY = useTransform(springX, [-300, 300], [-5, 5]);

  const containerRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "10+", label: "Projects Delivered" },
    { value: "7+", label: "Clients Served" },
    { value: "100%", label: "On-Time Delivery" },
  ];

  const particles = Array.from({ length: 30 });

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Deep dark bg layers */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,_hsl(175_80%_45%_/_0.12)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_80%,_hsl(260_60%_55%_/_0.1)_0%,_transparent_60%)]" />

      {/* Animated grid */}
      <div className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: "80px 80px"
        }}
      />

      {/* Scanline effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--primary) / 0.01) 2px, hsl(var(--primary) / 0.01) 4px)"
        }}
      />

      {/* Floating particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? "hsl(var(--primary))" : i % 3 === 1 ? "hsl(var(--accent))" : "hsl(var(--foreground))",
            opacity: Math.random() * 0.5 + 0.1,
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0.1, 0.6, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Large glowing orbs */}
      <motion.div
        className="absolute top-10 left-10 w-96 h-96 rounded-full bg-primary/8 blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, 20, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-accent/6 blur-3xl"
        animate={{ y: [0, 30, 0], x: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-primary/4 blur-3xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative z-10 px-6 pt-24">
        <div className="max-w-5xl mx-auto text-center">

          {/* Name */}
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="mb-6"
          >
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-none tracking-tight"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <motion.span
                className="block text-foreground"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Shubham
              </motion.span>
              <motion.span
                className="block gradient-text"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Chauhan
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Title */}
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <p className="text-lg md:text-2xl font-semibold text-muted-foreground tracking-wide">
              <span className="text-primary">Project Analyst</span>
              <span className="mx-3 text-border">•</span>
              <span>Project Management</span>
              <span className="mx-3 text-border">•</span>
              <span className="text-accent">Technology Delivery</span>
            </p>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-base md:text-lg text-muted-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Delivering enterprise and government digital solutions across web, mobile, and platform-based systems with Agile/Scrum excellence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-13 text-base font-semibold shadow-[0_0_30px_hsl(175_80%_45%_/_0.35)] hover:shadow-[0_0_50px_hsl(175_80%_45%_/_0.5)] transition-all duration-300"
              onClick={() => scrollToSection("contact")}
            >
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:border-primary/50 hover:bg-primary/5 h-13 px-8 text-base font-semibold backdrop-blur-sm transition-all duration-300"
              onClick={() => scrollToSection("experience")}
            >
              View Experience
            </Button>
          </motion.div>

          {/* Contact Links */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            {[
              { icon: Phone, text: "+91 8816030152", href: "tel:+918816030152" },
              { icon: Mail, text: "Chauhanshubham4455@gmail.com", href: "mailto:Chauhanshubham4455@gmail.com", hideOnMobile: true },
              { icon: Linkedin, text: "LinkedIn Profile", href: "https://www.linkedin.com/in/shubhamchauhan11/" },
            ].map(({ icon: Icon, text, href, hideOnMobile }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300"
              >
                <span className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-4 h-4" />
                </span>
                <span className={`text-sm ${hideOnMobile ? "hidden md:inline" : ""}`}>{text}</span>
              </a>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-card rounded-xl p-4 text-center hover:border-primary/30 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -4 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
              >
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-primary transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
