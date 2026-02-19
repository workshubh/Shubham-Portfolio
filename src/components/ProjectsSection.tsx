import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Ship, Building2, GraduationCap, Receipt, Shield, ArrowRight, UtensilsCrossed, Tv } from "lucide-react";

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      icon: Ship,
      title: "Indian Navy – Website Revamp",
      category: "Government",
      categoryColor: "hsl(175 80% 45%)",
      description:
        "Coordinated end-to-end delivery for India's premier naval force official website, operating under stringent government security, compliance standards, and classified environment protocols.",
      highlights: [
        "Government compliance & security audits",
        "Stakeholder coordination with Navy officials",
        "Web platform architecture oversight",
      ],
      tags: ["Government Security", "Compliance", "Web Platform"],
    },
    {
      icon: Building2,
      title: "NHFDC – Loan Mgmt System & CMS",
      category: "Enterprise",
      categoryColor: "hsl(260 60% 55%)",
      description:
        "Full lifecycle delivery for the National Handicapped Finance & Development Corporation including complex workflows, role-based access control, CMS integration, and third-party system integration.",
      highlights: [
        "Role-based access control design",
        "Loan workflow digitization",
        "System integrations & UAT",
      ],
      tags: ["Loan Management", "Role-Based Access", "Full Lifecycle", "CMS"],
    },
    {
      icon: GraduationCap,
      title: "Teesas – E-Learning Platform",
      category: "EdTech",
      categoryColor: "hsl(40 90% 55%)",
      description:
        "Sprint-wise delivery management across Android, iOS, and Web platforms for a comprehensive e-learning solution serving thousands of students with video content, quizzes, and progress tracking.",
      highlights: [
        "Android, iOS & Web simultaneous delivery",
        "Sprint planning & velocity tracking",
        "Content management coordination",
      ],
      tags: ["Cross-Platform", "Mobile Apps", "Web App", "EdTech"],
    },
    {
      icon: UtensilsCrossed,
      title: "Good To Grab – Food Delivery App",
      category: "Food Tech",
      categoryColor: "hsl(25 95% 53%)",
      description:
        "Managed end-to-end delivery of an online food ordering platform similar to Swiggy and Zomato, enabling customers to browse restaurants, place orders, and track deliveries in real-time with integrated payment solutions.",
      highlights: [
        "Restaurant & customer app coordination",
        "Real-time order tracking implementation",
        "Payment gateway & delivery integration",
      ],
      tags: ["Food Delivery", "Mobile App", "Real-time Tracking", "Payment Integration"],
    },
    {
      icon: Tv,
      title: "Smart TV Application",
      category: "OTT Platform",
      categoryColor: "hsl(280 70% 60%)",
      description:
        "Coordinated multi-platform TV application delivery for Samsung, LG, Apple TV, and Android TV platforms, providing seamless streaming experience with content management and user interface optimization for large screens.",
      highlights: [
        "Multi-platform TV app coordination",
        "Samsung, LG, Apple TV & Android TV support",
        "Streaming optimization & UI/UX for TV",
      ],
      tags: ["Smart TV", "Samsung", "LG", "Apple TV", "Android TV"],
    },
    {
      icon: Receipt,
      title: "Online Tax Collection System",
      category: "Government",
      categoryColor: "hsl(175 80% 45%)",
      description:
        "Coordinated UAT, payment gateway integration, and regulatory compliance for a large-scale government tax collection platform ensuring transparency, security, and citizen accessibility.",
      highlights: [
        "Payment gateway integration oversight",
        "Regulatory compliance assurance",
        "UAT planning & execution coordination",
      ],
      tags: ["Payment Integration", "UAT", "Compliance", "Government"],
    },
    {
      icon: Shield,
      title: "Government/Public & Private Sector Digital Transformation",
      category: "Enterprise",
      categoryColor: "hsl(260 60% 55%)",
      description:
        "Broader portfolio of digital transformation initiatives for government, public sector, and private enterprise clients, driving modernization of legacy systems and citizen-facing services.",
      highlights: [
        "Legacy system migration planning",
        "Digital service design & delivery",
        "Multi-stakeholder governance",
      ],
      tags: ["Digital Transformation", "Legacy Migration", "Citizen Services", "Private Sector"],
    },
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(260_60%_55%_/_0.06)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(175_80%_45%_/_0.05)_0%,_transparent_50%)]" />

      <div className="container px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            Key <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Enterprise and government-grade projects delivered with excellence, Agile discipline, and cross-functional collaboration.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="group"
              style={index === 6 ? { gridColumn: "1 / -1", maxWidth: "500px", margin: "0 auto", width: "100%" } : {}}
            >
              <div className="glass-card rounded-2xl p-6 md:p-7 h-full flex flex-col hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_50px_hsl(175_80%_45%_/_0.1)] relative overflow-hidden cursor-default">
                {/* Top shine on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, hsl(175 80% 45% / 0.04) 0%, transparent 60%)" }}
                />

                {/* Category + Icon header */}
                <div className="flex items-start justify-between mb-5">
                  <motion.div
                    className="w-13 h-13 rounded-xl flex items-center justify-center"
                    style={{ background: `${project.categoryColor}18` }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <project.icon className="w-6 h-6" style={{ color: project.categoryColor }} />
                  </motion.div>
                  <span
                    className="px-3 py-1 text-xs font-semibold rounded-full"
                    style={{
                      background: `${project.categoryColor}18`,
                      color: project.categoryColor,
                      border: `1px solid ${project.categoryColor}30`,
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-5 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <ArrowRight className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs rounded-full bg-muted/70 text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
