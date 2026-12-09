import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Tilt3D from "@/components/ui/Tilt3D";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "./ThemeContext";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "radhapothamsetti@gmail.com",
    href: "mailto:radhapothamsetti@gmail.com",
    copyable: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8555906951",
    href: "tel:+918555906951",
    copyable: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Durgapur, West Bengal, India",
    href: null,
    copyable: false,
  },
];

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/rkpothamsetti", color: "hover:bg-slate-700" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/radha-krishna-pothamsetti/",
    color: "hover:bg-blue-600",
  },
  { icon: Mail, label: "Email", href: "mailto:radhapothamsetti@gmail.com", color: "hover:bg-rose-600" },
];

export default function Contact() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error("Could not copy automatically. Please select and copy manually.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 900));

    setIsSubmitting(false);
    setSubmitted(true);
    toast.success("Message ready! Click 'Email App' to send directly or connect on LinkedIn.");

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3500);
  };

  const mailtoDirectHref = `mailto:radhapothamsetti@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${formData.message || "Hi Radha Krishna,"}\n\nReply to: ${formData.email || ""}`
  )}`;

  return (
    <section id="contact" className={`relative py-28 ${theme.bgSecondary} overflow-hidden transition-colors duration-500`}>
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className={`absolute -bottom-40 right-0 w-96 h-96 ${theme.orbA} rounded-full blur-3xl`} />
      <div className={`absolute top-40 -left-40 w-96 h-96 ${theme.orbB} rounded-full blur-3xl`} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`inline-flex items-center gap-2 ${theme.accentText} font-semibold tracking-wider uppercase text-sm mb-4`}>
            <Sparkles className="w-4 h-4" />
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let&apos;s Build Something Amazing</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Interested in multi-agent LLM workflows, RAG systems, or full-stack AI engineering? Reach out anytime.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>

            <div className="space-y-5 mb-10">
              {contactInfo.map(({ icon: Icon, label, value, href, copyable }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 4 }}
                  className={`flex items-center justify-between gap-4 p-4 rounded-2xl ${theme.surface} border ${theme.surfaceBorder}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                      <Icon className={`w-5 h-5 ${theme.accentText}`} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          className="text-white hover:text-cyan-300 transition-colors flex items-center gap-1 group"
                        >
                          {value}
                          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <p className="text-white">{value}</p>
                      )}
                    </div>
                  </div>
                  {copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(label, value)}
                      aria-label={`Copy ${label}`}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      {copiedField === label ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-slate-400 text-sm mb-4">Connect with me</p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2 px-4 py-3 ${theme.surface} border ${theme.surfaceBorder} rounded-xl text-slate-300 hover:text-white transition-all duration-300 ${color}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Decorative 3D Card */}
            <Tilt3D maxTilt={6} scale={1.02} glareColor={theme.glareColor} className="mt-8 rounded-2xl">
              <div className={`p-6 bg-gradient-to-br ${theme.pillBg} border rounded-2xl backdrop-blur-md`}>
                <p className="text-white font-semibold mb-1.5">Open for AI Engineer &amp; Full-Stack Roles</p>
                <p className="text-slate-300 text-sm">
                  Experienced in LangGraph multi-agent pipelines, FAISS RAG evaluation, FastAPI microservices, and full-stack AI products.
                </p>
              </div>
            </Tilt3D>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={`${theme.surface} border ${theme.surfaceBorder} backdrop-blur-xl rounded-3xl p-8 shadow-2xl`}>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300 mb-2">
                    Your Name
                  </label>
                  <Input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="John Doe"
                    className="bg-black/35 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400 h-12 rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                    className="bg-black/35 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400 h-12 rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-300 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    className="bg-black/35 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-400 rounded-xl resize-none"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="submit"
                    disabled={isSubmitting || submitted}
                    className={`flex-1 h-13 py-3.5 text-base font-semibold rounded-xl transition-all duration-300 ${
                      submitted
                        ? "bg-emerald-600 hover:bg-emerald-600 text-white"
                        : `bg-gradient-to-r ${theme.gradientBtn} text-white shadow-lg ${theme.glowShadow}`
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : submitted ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Message Sent!
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Message
                      </span>
                    )}
                  </Button>

                  <Button
                    asChild
                    className="h-13 py-3.5 px-5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-slate-200 hover:text-white rounded-xl"
                  >
                    <a href={mailtoDirectHref}>
                      <Mail className="w-4 h-4 mr-2" />
                      Email App
                    </a>
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
