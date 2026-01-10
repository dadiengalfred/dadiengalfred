"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { BriefcaseBusiness, ChevronRight, Mail, MapPin } from "lucide-react";
import { navLinks } from "@/utils/data.utils";
import { NavLink } from "@/utils/types.utils";
import { handleSmoothScroll } from "@/utils/helpers.utils";

const Footer = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.getElementById('footer');
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="footer"
      className="bg-gradient-to-br from-gray-100 via-gray-100 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-indigo-900 text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-400/10 to-purple-400/10 dark:from-indigo-500/10 dark:to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-400/10 to-cyan-400/10 dark:from-blue-500/10 dark:to-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-indigo-300/5 to-purple-300/5 dark:from-indigo-400/5 dark:to-purple-400/5 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div
          className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            <div className="lg:col-span-1">
              <div className="mb-6">
                <Link href="#home" onClick={(e) => handleSmoothScroll(e, "#home")}>
                  <div className="relative">
                    <Image
                      src="/assets/logo-black.png"
                      alt="Alfred Logo"
                      width={120}
                      height={40}
                      className="h-10 w-auto object-contain dark:hidden"
                    />
                    <Image
                      src="/logo/logo.png"
                      alt="Alfred Logo"
                      width={120}
                      height={40}
                      className="h-10 w-auto object-contain hidden dark:block"
                    />
                  </div>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-1">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 relative">
                Quick Links
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 rounded-full"></div>
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link: NavLink, index: number) => (
                  <li key={link.name} className="flex items-center gap-2">
                    <ChevronRight size={14} className="text-indigo-600 dark:text-indigo-400" />
                    <Link
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-300 hover:translate-x-2 group"
                      style={{ animationDelay: `${200 + index * 50}ms` }}
                    >
                      <span className="group-hover:underline underline-offset-2">
                        {link.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-1">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 relative">
                Get In Touch
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 rounded-full"></div>
              </h4>
              <div className="space-y-4">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-white transition-colors group"
                >
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-500/20 rounded-lg group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/30 transition-colors">
                    <span className="text-indigo-600 dark:text-indigo-400"><Mail size={20} /></span>
                  </div>
                  <span>{process.env.NEXT_PUBLIC_CONTACT_EMAIL}</span>
                </a>
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-500/20 rounded-lg">
                    <span className="text-indigo-600 dark:text-indigo-400"><MapPin size={20} /></span>
                  </div>
                  <span>Abuja, Nigeria.</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-500/20 rounded-lg">
                    <span className="text-indigo-600 dark:text-indigo-400"><BriefcaseBusiness size={20} /></span>
                  </div>
                  <span>Available for freelance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-20 left-10 w-2 h-2 bg-indigo-400/30 rounded-full animate-ping"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-purple-400/30 rounded-full animate-bounce"></div>
      <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-pink-400/40 rounded-full animate-pulse"></div>
    </footer>
  );
}

export default Footer;
