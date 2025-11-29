import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Linkedin, Github, Mail, Send } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-black via-[#0a1628] to-black">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
          Get In Touch
        </h2>
        <p className="text-gray-400 text-center mb-16 text-lg">
          Let's collaborate on your next data analytics project
        </p>

        <div className="bg-[#1a1a1a] border-2 border-[#1E90FF]/30 rounded-3xl p-8 md:p-12 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-white font-medium mb-2">
                Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="bg-white text-black border-gray-300 focus:border-[#1E90FF] focus:ring-[#1E90FF] rounded-lg h-12 text-base"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-white font-medium mb-2">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="bg-white text-black border-gray-300 focus:border-[#1E90FF] focus:ring-[#1E90FF] rounded-lg h-12 text-base"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-white font-medium mb-2">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                rows={6}
                className="bg-white text-black border-gray-300 focus:border-[#1E90FF] focus:ring-[#1E90FF] rounded-lg text-base resize-none"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-electric-blue hover:bg-[#1873CC] text-white font-semibold py-6 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 glow-blue-hover"
            >
              Send Message
              <Send className="ml-2 h-5 w-5" />
            </Button>
          </form>

          {/* Social Media Links */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <p className="text-gray-400 text-center mb-6">Or connect with me on</p>
            <div className="flex justify-center gap-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-[#0a1628] border-2 border-[#1E90FF]/30 hover:border-[#1E90FF] rounded-full transition-all duration-300 transform hover:scale-110 glow-blue-hover"
              >
                <Linkedin className="h-6 w-6 text-electric-blue group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-[#0a1628] border-2 border-[#1E90FF]/30 hover:border-[#1E90FF] rounded-full transition-all duration-300 transform hover:scale-110 glow-blue-hover"
              >
                <Github className="h-6 w-6 text-electric-blue group-hover:text-white transition-colors" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="group p-4 bg-[#0a1628] border-2 border-[#1E90FF]/30 hover:border-[#1E90FF] rounded-full transition-all duration-300 transform hover:scale-110 glow-blue-hover"
              >
                <Mail className="h-6 w-6 text-electric-blue group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-gray-500">
            © 2024 Meda Rithwik. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
