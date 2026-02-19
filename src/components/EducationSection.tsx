import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      degree: "B.Tech – Computer Science & Engineering",
      institution: "Amity University, Jaipur",
      period: "2020 – 2024",
      details: "Strong foundation in software engineering, systems design, and computer science fundamentals that supports technology project delivery.",
      icon: GraduationCap,
      color: "hsl(175 80% 45%)",
    },
    {
      degree: "12th Science with Mathematics",
      institution: "Tagore Public School, Palwal",
      period: "2020",
      details: "Science stream with Mathematics, building analytical and problem-solving foundation.",
      icon: BookOpen,
      color: "hsl(260 60% 55%)",
    },
  ];

  const certHighlights = [
    "Agile & Scrum Practitioner",
    "JIRA Project Management",
    "Business Analysis Fundamentals",
    "Digital Transformation",
  ];

  return (
    <section id="education" className="py-24 relative bg-secondary/20" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(175_80%_45%_/_0.05)_0%,_transparent_60%)]" />

      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Academic Background</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">
            <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 mb-12">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 md:p-8 h-full hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                <motion.div
                  className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `${edu.color}10` }}
                />
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${edu.color}18` }}
                >
                  <edu.icon className="w-7 h-7" style={{ color: edu.color }} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 leading-tight">{edu.degree}</h3>
                <p className="font-medium mb-3" style={{ color: edu.color }}>{edu.institution}</p>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4" />
                  {edu.period}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{edu.details}</p>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default EducationSection;
