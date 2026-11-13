import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Github, Linkedin, Mail, MapPin, Send, ArrowRight, Globe, Calendar } from "lucide-react";
import { FaXTwitter, FaTelegram } from "react-icons/fa6";

import { useBooking } from "@/context/booking.context";

import { ContactItem } from "./contact-item";
import { Notification } from "./notification";
import { NotificationType } from "@/utils/enums.utils";
import { NotificationProps } from "@/utils/types.utils";

const Contact = () => {
  const [formVisible, setFormVisible] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { openBooking } = useBooking();

  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef(null);

  const [notification, setNotification] = useState<NotificationProps>({
    type: NotificationType.SUCCESS,
    message: "",
    isVisible: false,
  });

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    const formObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFormVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (formRef.current) formObserver.observe(formRef.current);

    return () => {
      observer.disconnect();
      formObserver.disconnect();
    };
  }, []);

  const hideNotification = () => {
    setNotification((prev) => ({
      ...prev,
      isVisible: false,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setNotification({
          type: NotificationType.SUCCESS,
          message: "Your message was sent successfully!",
          isVisible: true,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });

        setTimeout(() => {
          hideNotification();
        }, 3000);
      } else {
        setNotification({
          type: NotificationType.ERROR,
          message: data.error || "Failed to send message.",
          isVisible: true,
        });
        setTimeout(() => {
          hideNotification();
        }, 3000);
      }
    } catch (error) {
      console.error(error);
      setNotification({
        type: NotificationType.ERROR,
        message: "An error occurred. Please try again.",
        isVisible: true,
      });
      setTimeout(() => {
        hideNotification();
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Notification
        type={notification.type}
        message={notification.message}
        isVisible={notification.isVisible}
        onClose={hideNotification}
      />

      <section
        id="contact"
        ref={sectionRef}
        className="py-20 md:py-32 bg-gradient-to-br from-gray-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950 relative overflow-hidden transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div
            className={`text-center mb-20 transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Get In{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full mb-6"></div>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Whether you have a project in mind, a question about my work, or just want to connect,
              I’d love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left - Info & Socials */}
            <div
              className={`transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                }`}
            >
              <div className="space-y-6 mb-12">
                <ContactItem
                  icon={<Mail size={24} className="text-indigo-600 dark:text-indigo-400" />}
                  label="Email"
                  value={process.env.NEXT_PUBLIC_CONTACT_EMAIL || ""}
                  delay={400}
                />
                <ContactItem
                  icon={<MapPin size={24} className="text-indigo-600 dark:text-indigo-400" />}
                  label="Location"
                  value="Abuja, Nigeria"
                  delay={500}
                />
                <ContactItem
                  icon={<Globe size={24} className="text-indigo-600 dark:text-indigo-400" />}
                  label="Website"
                  value="www.dadiengalfred.com"
                  delay={600}
                />
              </div>

              <div
                className={`transition-all duration-1000 delay-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Connect With <span className="text-indigo-600 dark:text-indigo-400">Me</span>
                  </h3>
                  <button
                    onClick={openBooking}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors text-sm font-semibold"
                  >
                    <Calendar size={18} />
                    Book a Call
                  </button>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="https://x.com/dadiengalfred"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                  >
                    <FaXTwitter size={20} />
                  </Link>
                  <Link
                    href="https://github.com/xaidenlabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                  >
                    <Github size={20} />
                  </Link>
                  <Link
                    href="https://t.me/dadiengalfred"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                  >
                    <FaTelegram size={20} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/dadieng-alfred-5529a926a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                  >
                    <Linkedin size={20} />
                  </Link>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 delay-300 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div
              className={`transition-all duration-1000 delay-500 ${formVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                }`}
            >
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl dark:shadow-gray-900/50">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-900/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-900/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-900/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all"
                      placeholder="Collaboration Inquiry"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-900/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent resize-none transition-all"
                      placeholder="Feel free to share some details about what you're working on, ask a question, or just say hello!"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:scale-105 transition-all flex items-center justify-center font-semibold text-lg disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-indigo-500/25 dark:hover:shadow-purple-500/25"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom direct mail */}
          <div
            className={`mt-20 text-center transition-all duration-1000 delay-1200 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >
            <div className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <span>or reach out directly at</span>
              <Link
                href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 dark:text-indigo-400 hover:text-purple-600 dark:hover:text-purple-400 font-semibold inline-flex items-center transition-colors"
              >
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL}
                <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
