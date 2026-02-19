import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { BarChart3, Cpu, Users, FileText } from "lucide-react";

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  const categories = [
    {
      icon: BarChart3,
      label: "Project Mgmt",
      skills: [
        { name: "Agile / Scrum", level: 92 },
        { name: "SDLC", level: 90 },
        { name: "PMO Support", level: 85 },
        { name: "Risk & Issue Management", level: 88 },
        { name: "Change Management", level: 85 },
        { name: "Delivery Management", level: 90 },
      ],
    },
    {
      icon: Cpu,
      label: "Tools",
      skills: [
        { name: "JIRA", level: 92 },
        { name: "MS Project", level: 85 },
        { name: "Trello", level: 92 },
        { name: "Asana", level: 80 },
        { name: "Git / GitHub", level: 85 },
        { name: "Postman", level: 75 },
        { name: "MS Excel", level: 92 },
        { name: "MS PowerPoint", level: 90 },
      ],
    },
    {
      icon: Users,
      label: "Stakeholder",
      skills: [
        { name: "Stakeholder Management", level: 90 },
        { name: "Client Liaison", level: 88 },
        { name: "Cross-functional Collaboration", level: 90 },
        { name: "UAT Coordination", level: 87 },
        { name: "Quality Governance", level: 85 },
      ],
    },
    {
      icon: FileText,
      label: "Documentation",
      skills: [
        { name: "SRS / BRD Writing", level: 88 },
        { name: "MOM Preparation", level: 90 },
        { name: "User Stories", level: 88 },
        { name: "Process Flow Design", level: 85 },
        { name: "UAT Plans", level: 87 },
        { name: "Status Reports", level: 92 },
      ],
    },
  ];

  const coreSkills = [
    "Project Analyst", "Project Management", "PMO Support", "Agile & Scrum",
    "SDLC", "Stakeholder Management", "Risk & Issue Management", "Change Management",
    "Delivery Management", "Digital Transformation", "Enterprise Applications",
    "Government/Public Sector", "UAT Coordination", "Quality Assurance Governance",
    "AI Tools (Amazon Q, Genspark, Lovable)", "Sprint Planning", "Compliance",
  ];

  const active = categories[activeTab];

  return (
    <section id="skills" className="py-24 relative bg-secondary/20" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(175_80%_45%_/_0.06)_0%,_transparent_70%)]" />

      <div className="container px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            Skills & <span className="gradient-text">Competencies</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A comprehensive toolkit spanning project management, tools, stakeholder engagement, and documentation.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.label}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeTab === i
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_hsl(175_80%_45%_/_0.4)]"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground bg-card/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Progress bars */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold mb-8 text-foreground flex items-center gap-3">
              <active.icon className="w-5 h-5 text-primary" />
              {active.label} Skills
            </h3>
            <div className="space-y-5">
              {active.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    <motion.span
                      className="text-sm font-bold text-primary"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.06 }}
                    >
                      {skill.level}%
                    </motion.span>
                  </div>
                  <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full relative overflow-hidden"
                      style={{ background: "var(--gradient-primary)" }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 + i * 0.1, ease: "linear" }}
                        style={{ width: "30%" }}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Core competency tags */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-8 text-foreground">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {coreSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.04 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="skill-tag cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            {/* AI tools highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-8 glass-card rounded-xl p-5 border-primary/20"
            >
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">AI-Augmented Workflow</p>
              <p className="text-sm text-muted-foreground">
                Proficient in AI tools including <span className="text-foreground font-medium">Amazon Q</span>, <span className="text-foreground font-medium">Genspark</span>, <span className="text-foreground font-medium">Lovable</span>, and <span className="text-foreground font-medium">Codex</span> — leveraging modern AI for accelerated project delivery.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
