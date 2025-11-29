// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";

// const tools = [
//   { name: "PEGA", icon: "🔧" },
//   { name: "Talend", icon: "🔄" },
//   { name: "Cypress", icon: "🧪" },
//   { name: "React", icon: "⚛️" },
//   { name: "SQL", icon: "🗄️" },
//   { name: "Python", icon: "🐍" },
//    { name: "JavaScript", icon: "☕" }
// ];

// export default function AboutSection() {
//   return (
//     <section id="about" className="py-24 px-4 bg-gradient-to-b from-black via-[#0f1f3a] to-black">
//       <div className="container mx-auto max-w-6xl">
//         <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
//           About Me
//         </h2>

//         <div className="grid md:grid-cols-2 gap-12 items-start">
//           {/* Left Column - Text Content */}
//           <div className="space-y-6">
//             <p className="text-gray-300 text-lg leading-relaxed">
//               Data Analyst | EnsuredIT | Jun 2024 – Sep 2024

//               During my time at EnsuredIT, I translated complex business requirements into actionable, data-driven insights that enhanced operational efficiency by 30%. I leveraged SQL, Python (Pandas & NumPy), and Excel to clean, structure, and analyze product and user interaction data, enabling leadership to make informed and timely decisions.
//             </p>
//             <p className="text-gray-300 text-lg leading-relaxed">
//               I developed interactive dashboards using Tableau and Power BI, visualizing product performance, UI adoption, and issue trends to support continuous improvement. Through direct collaboration with Dubai stakeholders, I defined clear KPIs, automated reporting pipelines to cut 40% manual effort, and accelerated decision-making cycles.            </p>
//             {/* <p className="text-gray-300 text-lg leading-relaxed">
//               Additionally, I performed in-depth Exploratory Data Analysis (EDA) to identify opportunities that improved user experience and product engagement. I regularly presented insights to the CEO and leadership team, strengthening my skills in data storytelling, stakeholder management, and analytics-driven business strategy.            </p> */}
//           </div>

//           {/* Right Column - Professional Card */}
//           <Card className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 backdrop-blur-sm hover:border-[#1E90FF]/30 transition-all duration-500">
//             <CardContent className="p-8 bg-gray-900 rounded-lg h-full">
//               <div className="space-y-6">
//                 <div className="flex items-center space-x-4 mb-6">
//                   <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
//                     <span className="text-2xl font-bold text-white">MR</span>
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-white">
//                       Meda Rithwik
//                     </h3>
//                     <p className="text-indigo-400">
//                       Business Data Analyst & Data Engineer
//                     </p>
//                   </div>
//                 </div>

//                 <p className="text-gray-300 leading-relaxed">
//                   Passionate about transforming complex data into actionable insights and building intuitive interfaces. With expertise in modern web technologies and data analysis, I bridge the gap between technical implementation and business objectives.
//                 </p>

//                 <div className="grid grid-cols-2 gap-4 pt-4">
//                   <div className="text-center p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
//                     <div className="text-2xl font-bold text-purple-400">
//                       2+
//                     </div>
//                     <div className="text-sm text-gray-300">
//                       Years Experience
//                     </div>
//                   </div>
//                   <div className="text-center p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
//                     <div className="text-2xl font-bold text-blue-400">
//                       10+
//                     </div>
//                     <div className="text-sm text-gray-300">
//                       Projects
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Tools & Technologies */}
//         <div className="pt-12 text-center">
//           <h3 className="text-xl font-semibold text-white mb-6">Tools & Technologies</h3>
//           <div className="flex flex-wrap justify-center gap-4">
//             {tools.map((tool, index) => (
//               <Badge
//                 key={index}
//                 className="px-4 py-3 bg-[#1a1a1a] border-2 border-[#1E90FF]/30 hover:border-[#1E90FF] text-white text-base font-medium rounded-xl transition-all duration-300 hover:scale-110 glow-blue-hover cursor-pointer"
//               >
//                 <span className="mr-2 text-xl">{tool.icon}</span>
//                 {tool.name}
//               </Badge>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const tools = [
  { name: "PEGA", icon: "🔧" },
  { name: "Talend", icon: "🔄" },
  { name: "Cypress", icon: "🧪" },
  { name: "React", icon: "⚛️" },
  { name: "SQL", icon: "🗄️" },
  { name: "Python", icon: "🐍" },
  { name: "JavaScript", icon: "☕" }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-gradient-to-b from-black via-[#0f1f3a] to-black">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text Content */}
          <div className="space-y-6 animate-fadeIn">
            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-white font-bold text-xl block mb-2">Data Analyst | EnsuredIT | Jun 2024 – Sep 2024</span>

              During my time at EnsuredIT, I translated complex business requirements into actionable, data-driven insights that enhanced operational efficiency by 30%. I leveraged SQL, Python (Pandas & NumPy), and Excel to clean, structure, and analyze product and user interaction data, enabling leadership to make informed and timely decisions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I developed interactive dashboards using Tableau and Power BI, visualizing product performance, UI adoption, and issue trends to support continuous improvement. Through direct collaboration with Dubai stakeholders, I defined clear KPIs, automated reporting pipelines to cut 40% manual effort, and accelerated decision-making cycles.
            </p>
            {/* <p className="text-gray-300 text-lg leading-relaxed">
              Additionally, I performed in-depth Exploratory Data Analysis (EDA) to identify opportunities that improved user experience and product engagement. I regularly presented insights to the CEO and leadership team, strengthening my skills in data storytelling, stakeholder management, and analytics-driven business strategy.
            </p> */}
          </div>

          {/* Right Column - Professional Card */}
          <Card className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 backdrop-blur-sm hover:border-[#1E90FF]/30 transition-all duration-500">
            <CardContent className="p-8 bg-gray-900 rounded-lg h-full">
              <div className="space-y-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">MR</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                       Meda Rithwik
                    </h3>
                    <p className="text-indigo-400">
                       Business Data Analyst & Data Engineer
                    </p>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed">
                  Passionate about transforming complex data into actionable insights and building intuitive interfaces. With expertise in modern web technologies and data analysis, I bridge the gap between technical implementation and business objectives.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                    <div className="text-2xl font-bold text-purple-400">
                      1+
                    </div>
                    <div className="text-sm text-gray-300">
                      Years Experience
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                    <div className="text-2xl font-bold text-blue-400">
                      10+
                    </div>
                    <div className="text-sm text-gray-300">
                      Projects
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tools & Technologies */}
        <div className="pt-12 text-center">
          <h3 className="text-xl font-semibold text-white mb-6">Tools & Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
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
    </section>
  );
}
