import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Project Coordinator",
      company: "Appentus Technologies Pvt Ltd",
      location: "Jaipur, India",
      period: "Aug 2024 – Present",
      description:
        "Coordinated end-to-end project delivery for enterprise, web, mobile, and government/public sector platforms following SDLC and Agile/Scrum methodologies.",
      highlights: [
        "Managed timelines, scope, sprint planning, delivery tracking, and PMO reporting using JIRA, MS Project, Trello, and Agile dashboards",
        "Acted as liaison between business stakeholders, clients, developers, QA, and design teams — ensuring effective cross-functional collaboration",
        "Prepared and maintained SRS, BRD, MOMs, project plans, status reports, UAT plans, and change management documentation",
        "Tracked risks, issues, dependencies, and change requests, supporting governance and ensuring on-time, within-scope delivery",
        "Delivered government and enterprise digital solutions across web, mobile, and platform-based systems",
      ],
      current: true,
    },
    {
      title: "Business Analyst Intern",
      company: "Digital Dragon Media Pvt Ltd",
      location: "Jaipur, India",
      period: "Feb 2024 – Aug 2024",
      description:
        "Assisted in requirement gathering, analysis, and documentation for various digital projects across the organization.",
      highlights: [
        "Supported gap analysis, requirement gathering, and business process documentation",
        "Participated in Agile/Scrum ceremonies including sprint planning, reviews, and retrospectives",
        "Created user stories, process flows, use cases, and wireframe collaborations",
        "Coordinated UAT execution and compiled test reports for stakeholder review",
        "Supported project status reporting and communication to leadership",
      ],
      current: false,
    },
    {
      title: "Web Development Intern",
      company: "IRIS Graphic",
      location: "Ghaziabad, India",
      period: "Jun 2022 – Aug 2022",
      description:
        "Supported development of responsive web interfaces and gained hands-on experience with modern web technologies.",
      highlights: [
        "Developed responsive web interfaces using HTML5, CSS3, and JavaScript",
        "Collaborated in a Git-based version control environment with team workflows",
        "Assisted in UI implementation and cross-browser compatibility testing",
      ],
      current: false,
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-secondary/20" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(175_80%_45%_/_0.06)_0%,_transparent_50%)]" />

      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Career Journey</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A progressive career from web development to enterprise project coordination and delivery management.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.18 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Vertical connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-[4.5rem] bottom-[-2rem] w-px bg-gradient-to-b from-primary/40 via-border to-transparent z-0" />
              )}

              <div className="relative z-10 flex items-start gap-5">
                {/* Timeline node */}
                <div className="flex-shrink-0 flex flex-col items-center">
                  <motion.div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                      exp.current
                        ? "border-primary bg-primary/15 shadow-[0_0_20px_hsl(175_80%_45%_/_0.4)]"
                        : "border-border bg-card/60"
                    }`}
                    animate={exp.current ? { boxShadow: ["0 0 15px hsl(175 80% 45% / 0.3)", "0 0 30px hsl(175 80% 45% / 0.6)", "0 0 15px hsl(175 80% 45% / 0.3)"] } : {}}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Briefcase className={`w-5 h-5 ${exp.current ? "text-primary" : "text-muted-foreground"}`} />
                  </motion.div>
                </div>

                {/* Card */}
                <div className="flex-1">
                  <div className={`glass-card rounded-2xl p-6 md:p-8 hover:border-primary/25 transition-all duration-300 hover:shadow-[0_0_40px_hsl(175_80%_45%_/_0.08)] relative overflow-hidden ${exp.current ? "border-primary/20" : ""}`}>
                    {/* Shimmer on current */}
                    {exp.current && (
                      <motion.div
                        className="absolute top-0 left-0 right-0 h-px"
                        style={{ background: "var(--gradient-primary)" }}
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}

                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-primary/12 text-primary mb-3 border border-primary/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            Current Role
                          </span>
                        )}
                        <h3 className="text-xl md:text-2xl font-bold text-foreground">{exp.title}</h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1.5 font-medium text-foreground/80">
                        <Briefcase className="w-4 h-4 text-primary/70" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-muted-foreground mb-5 text-sm md:text-base leading-relaxed">{exp.description}</p>

                    <ul className="space-y-2.5">
                      {exp.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground"
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.4, delay: 0.4 + index * 0.18 + i * 0.05 }}
                        >
                          <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
