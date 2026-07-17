import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send, Star, CheckCircle } from "lucide-react";

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "buying",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check query params to prefill subject
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const subjectParam = params.get("subject");
    if (subjectParam && ["buying", "selling", "both", "other"].includes(subjectParam)) {
      setFormData(prev => ({ ...prev, subject: subjectParam }));
    }
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "buying",
        message: ""
      });
      setTimeout(() => setIsSubmitted(false), 3500);
    }, 1200);
  };

  return (
    <div className="w-full min-h-screen bg-neutral-950 py-12 px-5 sm:px-8 md:px-12 font-sans text-white relative">
      {/* Background ambient glows */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#5E0ED7]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-[#5E0ED7]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center md:text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center md:justify-start gap-3 mb-3"
          >
            <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
              Inquiries
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold tracking-widest uppercase mb-4"
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 uppercase tracking-wider text-xs md:text-sm max-w-2xl leading-relaxed"
          >
            Ready to buy or sell? Let's start the conversation and unlock premium real estate options.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-neutral-900 border border-white/10 p-6 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] mb-6">
                  <CheckCircle size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-2">
                  Message Transmitted
                </h3>
                <p className="text-white/60 uppercase tracking-widest text-[11px] max-w-md leading-relaxed">
                  Thank you for contacting Felipe Diaz. Your luxury property inquiry has been received and is currently being processed. You will receive a direct callback within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-sm font-bold tracking-[0.25em] uppercase text-[#5E0ED7] mb-2">
                  Send A Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-white/50 uppercase mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-white/50 uppercase mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-white/50 uppercase mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(562) 663-0600"
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                    />
                  </div>

                  {/* Subject Dropdown */}
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-white/50 uppercase mb-2">
                      Inquiry Type
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value as any })}
                      className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white appearance-none cursor-pointer"
                    >
                      <option value="buying">Buying Luxury Property</option>
                      <option value="selling">Selling / Free Valuation</option>
                      <option value="both">Both Buying & Selling</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-white/50 uppercase mb-2">
                    How Can Felipe Assist You?
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your real estate requirements..."
                    className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#5E0ED7] hover:bg-[#5E0ED7]/90 text-white font-bold text-xs tracking-[0.25em] uppercase py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? "Transmitting..." : "Send Message"}
                  <Send size={12} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Contact Cards + Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Contact Information Details */}
            <div className="bg-neutral-900 border border-white/10 p-6 sm:p-8 rounded-3xl shadow-xl">
              <h3 className="text-xs font-bold tracking-[0.25em] uppercase text-[#5E0ED7] mb-6">
                Felipe Diaz Luxury Agent
              </h3>

              <div className="space-y-5 text-left">
                {/* Phone */}
                <a
                  href="tel:5626630600"
                  className="flex items-center gap-4 group p-1.5 rounded-xl hover:bg-neutral-950/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/35 flex items-center justify-center text-[#5E0ED7] group-hover:scale-105 transition-transform">
                    <Phone size={14} />
                  </div>
                  <div>
                    <div className="text-[9px] font-bold tracking-widest text-white/50 uppercase">Phone Line</div>
                    <div className="text-xs font-bold tracking-widest text-white group-hover:text-[#5E0ED7] transition-colors">(562) 663-0600</div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:Diaz94853@aol.com"
                  className="flex items-center gap-4 group p-1.5 rounded-xl hover:bg-neutral-950/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/35 flex items-center justify-center text-[#5E0ED7] group-hover:scale-105 transition-transform">
                    <Mail size={14} />
                  </div>
                  <div>
                    <div className="text-[9px] font-bold tracking-widest text-white/50 uppercase">Email Address</div>
                    <div className="text-xs font-bold tracking-widest text-white group-hover:text-[#5E0ED7] transition-colors uppercase">Diaz94853@aol.com</div>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-4 p-1.5">
                  <div className="w-9 h-9 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/35 flex items-center justify-center text-[#5E0ED7]">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <div className="text-[9px] font-bold tracking-widest text-white/50 uppercase">Offices Address</div>
                    <div className="text-xs font-bold tracking-widest text-white uppercase">5665 Main St, South Gate, CA 90280</div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-center gap-4 p-1.5">
                  <div className="w-9 h-9 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/35 flex items-center justify-center text-[#5E0ED7]">
                    <Clock size={14} />
                  </div>
                  <div>
                    <div className="text-[9px] font-bold tracking-widest text-white/50 uppercase">Business Hours</div>
                    <div className="text-xs font-bold tracking-widest text-white uppercase">Mon-Sat: 9AM - 7PM</div>
                  </div>
                </div>
              </div>

              {/* Social Proof Badges */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 text-center">
                <div className="flex flex-col items-center justify-center border-r border-white/5">
                  <div className="flex gap-0.5 text-amber-400 mb-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={10} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[9px] font-bold tracking-widest text-white/50 uppercase">5.0 GOOGLE RATED</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <span className="text-sm font-bold text-white mb-0.5">50+</span>
                  <span className="text-[9px] font-bold tracking-widest text-white/50 uppercase">PROPERTIES SOLD</span>
                </div>
              </div>
            </div>

            {/* Embedded interactive maps with grayscale filter for luxury theme */}
            <div className="bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden h-64 shadow-xl select-none relative">
              <iframe
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.2891391942464!2d-118.20436402434687!3d33.959441122421255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2cdb148c48013%3A0xe76bc46a6f69db2b!2s5665%20Main%20St%2C%20South%20Gate%2C%20CA%2090280!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale invert opacity-70"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
