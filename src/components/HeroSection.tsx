import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, Code2, Database, BarChart3 } from "lucide-react";

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f3a] to-black">
      {/* Animated gradient background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1E90FF] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#1E90FF]/10 to-purple-600/10 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Code2 className="absolute top-20 left-[15%] w-8 h-8 text-[#1E90FF]/30 animate-float" />
        <Database className="absolute top-32 right-[20%] w-10 h-10 text-[#1E90FF]/20 animate-float-delayed" />
        <BarChart3 className="absolute bottom-32 left-[25%] w-12 h-12 text-[#1E90FF]/25 animate-float" />
        <Sparkles className="absolute bottom-40 right-[15%] w-8 h-8 text-[#1E90FF]/30 animate-float-delayed" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24 text-center">
        {/* Animated badge */}
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-[#1E90FF]/10 border border-[#1E90FF]/30 rounded-full animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-[#1E90FF] animate-pulse" />
          <span className="text-[#1E90FF] text-sm font-medium">Available for Projects</span>
        </div>

        {/* Name and Title */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight animate-fade-in-up animation-delay-100">
          <span className="bg-gradient-to-r from-white via-white to-[#1E90FF] bg-clip-text text-transparent">
            Meda Rithwik
          </span>
        </h1>
        <p className="text-2xl md:text-3xl font-medium text-electric-blue mb-6 animate-fade-in-up animation-delay-200">
          Data Analytics Expert
        </p>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up animation-delay-300">
          Transforming complex data into actionable insights with cutting-edge analytics and visualization techniques
        </p>

        {/* CTA Button */}
        <div className="animate-fade-in-up animation-delay-400">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="group relative bg-electric-blue hover:bg-[#1873CC] text-white font-semibold px-8 py-6 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 glow-blue-hover shadow-xl overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Get In Touch
              <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E90FF] to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="h-6 w-6 text-electric-blue" />
          </div>
        </div>
      </div>
    </section>
  );
}
