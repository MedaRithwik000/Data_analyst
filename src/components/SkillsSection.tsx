const skills = [
  "Data Analysis",
  "Python",
  "SQL",
  "React",
  "TypeScript",
  "PEGA",
  "Talend",
  "Cypress",
  "Tableau",
  "Power BI",
  "Machine Learning",
  "Data Visualization",
  "ETL Processes",
  "API Development",
  "Cloud Computing",
  "Git & GitHub"
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-4 bg-black">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
          Skills & Expertise
        </h2>
        <p className="text-gray-400 text-center mb-16 text-lg max-w-2xl mx-auto">
          A comprehensive toolkit for modern data analytics and software development
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group px-6 py-3 bg-gradient-to-r from-[#1a1a1a] to-[#0a1628] border-2 border-[#1E90FF]/30 hover:border-[#1E90FF] text-white font-medium rounded-full transition-all duration-300 transform hover:scale-110 glow-blue-hover cursor-pointer"
            >
              <span className="text-base group-hover:text-electric-blue transition-colors">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
