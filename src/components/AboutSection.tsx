import { Badge } from "@/components/ui/badge";

const tools = [
  { name: "PEGA", icon: "🔧" },
  { name: "Talend", icon: "🔄" },
  { name: "Cypress", icon: "🧪" },
  { name: "React", icon: "⚛️" },
  { name: "SQL", icon: "🗄️" },
  { name: "Python", icon: "🐍" }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-gradient-to-b from-black via-[#0f1f3a] to-black">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate data analytics professional with expertise in transforming raw data into meaningful insights. With a strong foundation in both technical and analytical skills, I specialize in building scalable solutions that drive business decisions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My experience spans across various domains including e-commerce analytics, IoT systems, and enterprise automation. I thrive on solving complex problems and creating intuitive data visualizations that tell compelling stories.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              When I'm not analyzing data, you'll find me exploring new technologies, contributing to open-source projects, and mentoring aspiring data professionals.
            </p>

            {/* Tool Badges */}
            <div className="pt-6">
              <h3 className="text-xl font-semibold text-white mb-4">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <Badge
                    key={index}
                    className="px-4 py-3 bg-[#1a1a1a] border-2 border-[#1E90FF]/30 hover:border-[#1E90FF] text-white text-base font-medium rounded-xl transition-all duration-300 hover:scale-110 glow-blue-hover cursor-pointer"
                  >
                    <span className="mr-2 text-xl">{tool.icon}</span>
                    {tool.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-[#1E90FF] rounded-3xl blur-3xl opacity-20"></div>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
              alt="Data Analytics Workspace"
              className="relative rounded-3xl shadow-2xl border-2 border-[#1E90FF]/30 w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
