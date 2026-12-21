import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Mutual Fund Distributor",
      company: "FinAura Capital",
      period: "Feb 10, 2026 — Present",
      description: "Providing guidance on mutual fund investments, helping clients make informed financial decisions, and managing a digital financial consultancy platform.",
      certificateUrl: "https://drive.google.com/file/d/16VAKCq27GVd9-KcBID1b8h7cPZJPV8r3/view?usp=drive_link",
    },
    {
      title: "Data Analytics Intern",
      company: "CodTech IT Solutions Pvt. Ltd.",
      period: "May 9, 2026 — June 20, 2026 (6 Weeks)",
      description: "Conducted exploratory data analysis, data cleaning, and dataset visualization to uncover patterns and actionable insights. (Intern ID: CITS53)",
      certificateUrl: "https://drive.google.com/file/d/1hlfNWQ6xsbqC9k2_7nz6-tqvbpQHnnS2/view?usp=drive_link"
    },
    {
      title: "Data Analytics Intern (120-Hour OJT)",
      company: "Peakprosys Solutions Pvt. Ltd., Pune",
      period: "2026",
      description: "Completed 120 hours of hands-on industrial data analytics on-the-job training and practical project work under the guidance of Mr. Nitin H. Kale.",
      certificateUrl: "https://drive.google.com/file/d/1LBuSKgOQaovLt7AZVFqMkPxpzPyF2gFD/view?usp=drive_link"
    },
  ];

  const education = [
    {
      degree: "MSc Computer Science",
      school: "Nowrosjee Wadia College, Pune",
      period: "2025 — 2027",
      description: "Currently pursuing advanced software engineering and specializing in intelligent systems and financial technology applications.",
    },
    {
      degree: "BSc Computer Science",
      school: "Agasti College, Akole (SPPU)",
      period: "2021 — 2024",
      description: "Foundation in algorithms, data structures, and full-stack web development. Affiliated with Savitribai Phule Pune University. Graduated with honors.",
    },
    {
      degree: "Higher Secondary Education",
      school: "Agasti JR College, Akole",
      period: "2018 — 2020",
      description: "Specialized in Physics, Chemistry, and Mathematics.",
    },
  ];

  return (
    <section id="experience" className="py-32 px-8 md:px-16 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Work Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-[1px] bg-accent" />
                <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-accent">Career</span>
              </div>
              <h2 className="text-5xl font-display tracking-tighter">Experience</h2>
            </motion.div>

            <div className="space-y-16">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={`${exp.company}-${exp.title}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-display group-hover:text-accent transition-colors">{exp.title}</h3>
                    <span className="font-sans text-[11px] uppercase tracking-widest text-white/20">{exp.period}</span>
                  </div>
                  <div className="font-sans text-sm text-white/40 mb-4">{exp.company}</div>
                  <p className="font-sans text-white/60 leading-relaxed max-w-md mb-4">
                    {exp.description}
                  </p>
                  {exp.certificateUrl && (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-accent hover:text-white transition-colors duration-300 pointer-events-auto cursor-pointer border-b border-accent/20 hover:border-white/45 pb-0.5"
                    >
                      View Certificate <ArrowUpRight size={12} className="relative -top-0.5" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-[1px] bg-accent" />
                <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-accent">Academic</span>
              </div>
              <h2 className="text-5xl font-display tracking-tighter">Education</h2>
            </motion.div>

            <div className="space-y-16">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-display group-hover:text-accent transition-colors">{edu.degree}</h3>
                    <span className="font-sans text-[11px] uppercase tracking-widest text-white/20">{edu.period}</span>
                  </div>
                  <div className="font-sans text-sm text-white/40 mb-4">{edu.school}</div>
                  <p className="font-sans text-white/60 leading-relaxed max-w-md">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 pt-32 border-t border-white/5"
        >
          <div className="flex items-center gap-4 mb-16">
            <span className="w-12 h-[1px] bg-accent" />
            <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-accent">Recognition</span>
            <h2 className="text-4xl font-display tracking-tighter ml-4">Certifications</h2>
          </div>
          
          {/* Business & Financial Credentials */}
          <div className="mb-20">
            <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-accent mb-8 pl-4 border-l border-accent/40">Business & Financial Credentials</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[
                { title: "NISM Series V-A: Mutual Fund Distributors", issuer: "NISM", date: "2026", url: "https://drive.google.com/file/d/16VAKCq27GVd9-KcBID1b8h7cPZJPV8r3/view?usp=drive_link" },
                { title: "NJ Wealth Partner", issuer: "NJ Wealth", date: "2026", url: "https://drive.google.com/file/d/1fi06Zx_LdSYEOmeaOl--j0zKu7jXyUIE/view?usp=drive_link" },
                { title: "Financial Markets", issuer: "Yale University", date: "2023" },
              ].map((cert, idx) => {
                const CardContent = (
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-white/20 group-hover:text-accent transition-colors">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15l-2 5 2 2 2-2-2-5z"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/><circle cx="12" cy="7" r="4"/></svg>
                        </div>
                        {cert.url && (
                          <ArrowUpRight size={16} className="text-white/20 group-hover:text-accent transition-colors duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 animate-pulse" />
                        )}
                      </div>
                      <h4 className="font-display text-xl mb-2">{cert.title}</h4>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-white/5 mt-auto">
                      <span className="font-sans text-xs text-white/40">{cert.issuer}</span>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-white/20">{cert.date}</span>
                    </div>
                  </div>
                );

                return cert.url ? (
                  <motion.a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-8 group hover:border-accent/30 transition-all duration-300 block cursor-pointer hover:scale-[1.02] flex flex-col justify-between"
                  >
                    {CardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-8 group hover:border-accent/30 transition-colors flex flex-col justify-between"
                  >
                    {CardContent}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Academic & Technical Certifications */}
          <div>
            <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-accent mb-8 pl-4 border-l border-accent/40">Academic & Technical Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[
                { title: "5-Day AI Agents: Intensive Vibe Coding Course With Google", issuer: "Google Developers", date: "2026", url: "https://developers.google.com/profile/badges/events/cloud/five-day-ai-agents", buttonText: "View Badge" },
                { title: "120-Hour Data Analytics OJT", issuer: "Nowrosjee Wadia College", date: "2026", url: "https://drive.google.com/file/d/1NJHFY7T7MIMp9167lKH-pBacxyYKOpIH/view?usp=sharing" },
                { title: "Building LLM Apps & Agents (LangChain)", issuer: "Nowrosjee Wadia College", date: "2026", url: "https://drive.google.com/file/d/1PCNbeYBhx37Hghim0y-v4XsXGPztNdQL/view?usp=drive_link" },
                { title: "Building Professional Demeanor", issuer: "Nowrosjee Wadia College", date: "2026", url: "https://drive.google.com/file/d/1PCNbeYBhx37Hghim0y-v4XsXGPztNdQL/view?usp=drive_link" },
                { title: "Full Stack Development", issuer: "Meta", date: "2024" },
                { title: "Cloud Practitioner", issuer: "AWS", date: "2024" },
                { title: "C, C++ & DSA", issuer: "Technorbit Infosystem", date: "2023", url: "https://drive.google.com/drive/folders/1-DvHp9mx92ro-kA-Z7szBuY_C1o0QE5Q?usp=drive_link" },
              ].map((cert, idx) => {
                const CardContent = (
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-white/20 group-hover:text-accent transition-colors">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15l-2 5 2 2 2-2-2-5z"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/><circle cx="12" cy="7" r="4"/></svg>
                        </div>
                        {cert.url && (
                          <div className="flex items-center gap-1 text-white/30 group-hover:text-accent transition-colors duration-300">
                            {cert.buttonText && (
                              <span className="font-sans text-[10px] uppercase tracking-wider font-semibold mr-1">
                                {cert.buttonText}
                              </span>
                            )}
                            <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 animate-pulse" />
                          </div>
                        )}
                      </div>
                      <h4 className="font-display text-xl mb-2">{cert.title}</h4>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-white/5 mt-auto">
                      <span className="font-sans text-xs text-white/40">{cert.issuer}</span>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-white/20">{cert.date}</span>
                    </div>
                  </div>
                );

                return cert.url ? (
                  <motion.a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-8 group hover:border-accent/30 transition-all duration-300 block cursor-pointer hover:scale-[1.02] flex flex-col justify-between"
                  >
                    {CardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-8 group hover:border-accent/30 transition-colors flex flex-col justify-between"
                  >
                    {CardContent}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

