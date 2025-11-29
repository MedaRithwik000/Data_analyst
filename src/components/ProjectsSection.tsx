import { Card } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const projects = [
  {
    title: "E-Commerce Analytics Platform",
    description: "Comprehensive analytics dashboard for tracking sales, customer behavior, and inventory management with real-time insights.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["React", "Python", "SQL", "Tableau"],
    link: "#"
  },
  {
    title: "Smart Locker Management System",
    description: "IoT-enabled locker system with advanced analytics for usage patterns, optimization, and predictive maintenance.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tags: ["PEGA", "IoT", "Data Visualization", "Python"],
    link: "#"
  }
];

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 px-4 bg-black relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a1628] to-black opacity-50"></div>
      
      <div ref={ref} className="container mx-auto relative z-10">
        <h2 className={`text-4xl md:text-5xl font-bold text-white text-center mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Featured Projects
        </h2>
        <p className={`text-gray-400 text-center mb-16 text-lg max-w-2xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Explore my latest work in data analytics and software development
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`group bg-[#1a1a1a] border-2 border-gray-800 hover:border-[#1E90FF] rounded-2xl overflow-hidden transition-all duration-700 transform hover:scale-105 glow-blue-hover cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              </div>
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-electric-blue transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink className="h-6 w-6 text-electric-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-4 py-2 bg-[#0a1628] text-electric-blue text-sm font-medium rounded-full border border-[#1E90FF]/30 hover:border-[#1E90FF] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
