import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  { name: "Data Analysis", category: "analytics" },
  { name: "Python", category: "programming" },
  { name: "SQL", category: "programming" },
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "programming" },
  { name: "PEGA", category: "tools" },
  { name: "Talend", category: "tools" },
  { name: "Cypress", category: "tools" },
  { name: "Tableau", category: "analytics" },
  { name: "Power BI", category: "analytics" },
  { name: "Machine Learning", category: "analytics" },
  { name: "Data Visualization", category: "analytics" },
  { name: "ETL Processes", category: "tools" },
  { name: "API Development", category: "programming" },
  { name: "Cloud Computing", category: "tools" },
  { name: "Git & GitHub", category: "tools" }
];

const categoryColors: Record<string, string> = {
  analytics: "from-[#1E90FF]/20 to-blue-600/20 border-[#1E90FF]/40 hover:border-[#1E90FF]",
  programming: "from-purple-500/20 to-violet-600/20 border-purple-500/40 hover:border-purple-500",
  frontend: "from-cyan-500/20 to-teal-600/20 border-cyan-500/40 hover:border-cyan-500",
  tools: "from-emerald-500/20 to-green-600/20 border-emerald-500/40 hover:border-emerald-500"
};

export default function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 px-4 bg-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#1E90FF]/5 to-purple-600/5 rounded-full blur-3xl"></div>
      </div>

      <div ref={ref} className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <span className={`inline-block px-4 py-2 bg-[#1E90FF]/10 border border-[#1E90FF]/30 rounded-full text-[#1E90FF] text-sm font-medium mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Technical Expertise
          </span>
          <h2 className={`text-4xl md:text-5xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Skills & Expertise
          </h2>
          <p className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            A comprehensive toolkit for modern data analytics and software development
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`group px-6 py-3 bg-gradient-to-r ${categoryColors[skill.category]} border rounded-full transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 cursor-pointer backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${(index + 3) * 50}ms` }}
            >
              <span className="text-base text-white font-medium group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Category legend */}
        <div className={`mt-12 flex flex-wrap justify-center gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#1E90FF]"></div>
            <span className="text-gray-500 text-sm">Analytics</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span className="text-gray-500 text-sm">Programming</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
            <span className="text-gray-500 text-sm">Frontend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-gray-500 text-sm">Tools</span>
          </div>
        </div>
      </div>
    </section>
  );
}
