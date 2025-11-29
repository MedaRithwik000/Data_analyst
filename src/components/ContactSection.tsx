import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Linkedin, Github, Mail, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://formspree.io/f/xovwndak", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-black via-[#0a1628] to-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#1E90FF]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#1E90FF]/10 border border-[#1E90FF]/30 rounded-full text-[#1E90FF] text-sm font-medium mb-6 animate-fade-in-up">
            Let's Connect
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up animation-delay-100">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto animate-fade-in-up animation-delay-200">
            Let's collaborate on your next data analytics project
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f1f3a] border border-[#1E90FF]/20 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm animate-fade-in-up animation-delay-300 hover:border-[#1E90FF]/40 transition-colors duration-500">
          {/* Success Message */}
          {status === "success" && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3 animate-fade-in-up">
              <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
              <div>
                <p className="text-green-500 font-medium">Message sent successfully!</p>
                <p className="text-green-400/70 text-sm">I'll get back to you as soon as possible.</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {status === "error" && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 animate-fade-in-up">
              <AlertCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
              <div>
                <p className="text-red-500 font-medium">Failed to send message</p>
                <p className="text-red-400/70 text-sm">Please try again or contact me directly via email.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="name" className="block text-white font-medium mb-2 group-focus-within:text-[#1E90FF] transition-colors">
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
                  disabled={status === "loading"}
                  className="bg-white/5 text-white border-gray-700 focus:border-[#1E90FF] focus:ring-[#1E90FF] rounded-xl h-12 text-base placeholder:text-gray-500 transition-all duration-300 hover:border-gray-600"
                />
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-white font-medium mb-2 group-focus-within:text-[#1E90FF] transition-colors">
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
                  disabled={status === "loading"}
                  className="bg-white/5 text-white border-gray-700 focus:border-[#1E90FF] focus:ring-[#1E90FF] rounded-xl h-12 text-base placeholder:text-gray-500 transition-all duration-300 hover:border-gray-600"
                />
              </div>
            </div>

            <div className="group">
              <label htmlFor="message" className="block text-white font-medium mb-2 group-focus-within:text-[#1E90FF] transition-colors">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                disabled={status === "loading"}
                rows={6}
                className="bg-white/5 text-white border-gray-700 focus:border-[#1E90FF] focus:ring-[#1E90FF] rounded-xl text-base resize-none placeholder:text-gray-500 transition-all duration-300 hover:border-gray-600"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={status === "loading"}
              className="w-full bg-gradient-to-r from-[#1E90FF] to-blue-600 hover:from-[#1873CC] hover:to-blue-700 text-white font-semibold py-6 text-lg rounded-xl transition-all duration-300 transform hover:scale-[1.02] glow-blue-hover disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </form>

          {/* Social Media Links */}
          <div className="mt-12 pt-8 border-t border-gray-700/50">
            <p className="text-gray-400 text-center mb-6">Or connect with me on</p>
            <div className="flex justify-center gap-4">
              <a
                href="https://www.linkedin.com/in/meda-rithwik"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-white/5 border border-gray-700 hover:border-[#1E90FF] hover:bg-[#1E90FF]/10 rounded-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
              >
                <Linkedin className="h-6 w-6 text-gray-400 group-hover:text-[#1E90FF] transition-colors" />
              </a>
              <a
                href="https://github.com/rithwikmeda"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-white/5 border border-gray-700 hover:border-[#1E90FF] hover:bg-[#1E90FF]/10 rounded-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
              >
                <Github className="h-6 w-6 text-gray-400 group-hover:text-[#1E90FF] transition-colors" />
              </a>
              <a
                href="mailto:medarithwik2003@gmail.com"
                className="group p-4 bg-white/5 border border-gray-700 hover:border-[#1E90FF] hover:bg-[#1E90FF]/10 rounded-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
              >
                <Mail className="h-6 w-6 text-gray-400 group-hover:text-[#1E90FF] transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-gray-500">
            © 2025 Meda Rithwik. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
