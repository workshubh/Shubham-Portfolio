import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, CheckCircle, Zap, TrendingUp, Globe } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Target,
      title: "Agile Delivery",
      description: "Expert in Scrum methodologies, sprint planning, and iterative delivery with velocity tracking.",
      color: "hsl(175 80% 45%)",
    },
    {
      icon: Users,
      title: "Stakeholder Management",
      description: "Bridging communication between business teams, clients, developers, QA, and design.",
      color: "hsl(260 60% 55%)",
    },
    {
      icon: CheckCircle,
      title: "Quality Governance",
      description: "Ensuring regulatory compliance, on-time delivery, and quality assurance across all projects.",
      color: "hsl(40 90% 55%)",
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "Driving enterprise innovation and legacy modernization for government & public sectors.",
      color: "hsl(175 80% 45%)",
    },
    {
      icon: TrendingUp,
      title: "PMO Support",
      description: "Preparing SRS, BRD, MOMs, project plans, status reports, UAT plans, and change management docs.",
      color: "hsl(260 60% 55%)",
    },
    {
      icon: Globe,
      title: "Enterprise Platforms",
      description: "Delivered solutions across web, mobile, and platform-based systems at enterprise scale.",
      color: "hsl(40 90% 55%)",
    },
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_hsl(260_60%_55%_/_0.06)_0%,_transparent_50%)]" />

      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">About Me</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            Professional <span className="gradient-text">Summary</span>
          </h2>
        </motion.div>

        {/* Summary card with animated border */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl mx-auto mb-20"
        >
          <div className="relative glass-card rounded-2xl p-8 md:p-10 overflow-hidden">
            {/* Animated corner accent */}
            <motion.div
              className="absolute top-0 left-0 w-32 h-32 rounded-br-full opacity-10"
              style={{ background: "var(--gradient-primary)" }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-full opacity-10"
              style={{ background: "var(--gradient-accent)" }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            <div className="relative">
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
                Project Management professional with <span className="text-foreground font-semibold">2+ years of experience</span> delivering enterprise and government digital solutions across web, mobile, and platform-based systems.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
                Strong exposure to <span className="text-primary font-medium">Agile/Scrum delivery</span>, stakeholder coordination, documentation, UAT, and quality governance. Based in <span className="text-foreground font-medium">Jaipur, India</span>, currently working at <span className="text-primary font-medium">Appentus Technologies Pvt Ltd</span>.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Proven ability to support large-scale projects, manage timelines, mitigate risks, track dependencies and change requests — ensuring on-time, within-scope delivery aligned to business goals.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {highlights.map((item) => (
            <motion.div key={item.title} variants={cardVariants} className="group">
              <div className="glass-card rounded-xl p-6 h-full hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_30px_hsl(175_80%_45%_/_0.08)] relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 0% 0%, ${item.color}08 0%, transparent 60%)` }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${item.color}18` }}
                >
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
