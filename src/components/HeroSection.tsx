import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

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
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24 text-center">
        {/* Profile Image */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#1E90FF] blur-2xl opacity-50 animate-pulse"></div>
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=MedaRithwik"
              alt="Meda Rithwik"
              className="relative w-40 h-40 rounded-full border-4 border-[#1E90FF] shadow-2xl glow-blue"
            />
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
          Meda Rithwik
        </h1>
        <p className="text-2xl md:text-3xl font-medium text-electric-blue mb-6">
          Data Analytics Expert
        </p>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed">
          Transforming complex data into actionable insights with cutting-edge analytics and visualization techniques
        </p>

        {/* CTA Button */}
        <Button
          onClick={scrollToContact}
          size="lg"
          className="bg-electric-blue hover:bg-[#1873CC] text-white font-semibold px-8 py-6 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 glow-blue-hover shadow-xl"
        >
          Get In Touch
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-electric-blue" />
        </div>
      </div>
    </section>
  );
}
