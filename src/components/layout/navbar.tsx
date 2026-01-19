"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/utils/data.utils";
import { NavLink } from "@/utils/types.utils";
import { handleSmoothScroll } from "@/utils/helpers.utils";
import ThemeToggle from "./theme-toggle";
import { useBooking } from "@/context/booking.context";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const { openBooking } = useBooking();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((link: NavLink) => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset active section when path changes
  useEffect(() => {
    setActiveSection("");
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-slate-100/90 dark:bg-gray-900/80 backdrop-blur-md shadow-lg dark:shadow-gray-800/50"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex-shrink-0">
            <Link
              href={pathname === "/" ? "#home" : "/"}
              onClick={(e) => handleSmoothScroll(e, pathname === "/" ? "#home" : "/", setIsOpen)}
              className="hover:scale-105 transition-transform duration-300 block"
            >
              <div className="relative">
                <Image
                  src="/assets/logo-black.png"
                  alt="Alfred Logo"
                  width={120}
                  height={40}
                  priority
                  className="h-10 w-auto object-contain dark:hidden"
                />
                <Image
                  src="/logo/logo.png"
                  alt="Alfred Logo"
                  width={120}
                  height={40}
                  priority
                  className="h-10 w-auto object-contain hidden dark:block"
                />
              </div>
            </Link>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link: NavLink) => {
              const isActive = activeSection === link.href || (link.href.startsWith('/') && pathname?.startsWith(link.href));

              // Handle cross-page navigation from Blog to Home sections
              const isHomePage = pathname === "/";
              const targetHref = (!isHomePage && link.href.startsWith("#")) ? `/${link.href}` : link.href;

              return (
                <Link
                  key={link.name}
                  href={targetHref}
                  onClick={(e) => handleSmoothScroll(e, targetHref, setIsOpen)}
                  className={`relative font-medium transition-all duration-300 group ${isActive
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                    }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 ${isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                      }`}
                  ></span>
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={openBooking}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/25 dark:hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              Hire Me
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/80 focus:outline-none transition-all duration-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200/50 dark:border-gray-700/50 shadow-lg">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href || (link.href.startsWith('/') && pathname?.startsWith(link.href));

              // Handle cross-page navigation from Blog to Home sections
              const isHomePage = pathname === "/";
              const targetHref = (!isHomePage && link.href.startsWith("#")) ? `/${link.href}` : link.href;

              return (
                <Link
                  key={link.name}
                  href={targetHref}
                  onClick={(e) => handleSmoothScroll(e, targetHref, setIsOpen)}
                  className={`block px-3 py-3 text-base font-medium rounded-md transition-all duration-300 ${isActive
                    ? "text-indigo-600 bg-indigo-50/80"
                    : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50/80"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <button
              onClick={() => {
                setIsOpen(false);
                openBooking();
              }}
              className="block w-full text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 rounded-md font-semibold hover:shadow-lg transition-all duration-300 mt-4"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
