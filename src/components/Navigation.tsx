import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLight, setIsLight] = useState(
    () => document.documentElement.classList.contains("light")
  );

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* storage unavailable */
    }
  };

  const themeButton = (
    <button
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Dark mode" : "Light mode"}
      className="p-2 rounded-xl border border-accent-1/40 text-text-primary hover:bg-accent-1/10 transition-colors duration-300"
    >
      {isLight ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
    </button>
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#leadership" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  // Google Drive view link
  const resumeHref =
    "https://drive.google.com/file/d/1cV562dCSZRF7hGRJzslRkndhIC2ea1QI/view?usp=drive_link";

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  // Notification is sent server-side (Netlify Function) so no secrets live in the browser.
  const notifyResumeDownload = () => {
    try {
      fetch("/.netlify/functions/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          browser: navigator.userAgent,
          language: navigator.language,
          screen: `${window.screen.width}x${window.screen.height}`,
          referrer: document.referrer,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* never block opening the resume */
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary-bg/95 backdrop-blur-lg shadow-lg shadow-accent-1/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#home"
            className="text-xl md:text-2xl font-bold text-text-primary hover:text-accent-1 transition-colors duration-300"
          >
            <span className="text-accent-1">Nitesh Jain</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-text-secondary hover:text-accent-1 transition-colors duration-300 font-medium relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-1 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}

            {/* Resume Button (Desktop) */}
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume"
              onClick={notifyResumeDownload}
              className="inline-flex items-center rounded-xl border border-accent-1/60 px-4 py-2 font-medium text-text-primary hover:text-primary-bg hover:bg-accent-1/90 transition-colors duration-300 shadow-sm"
            >
              Resume
            </a>

            {themeButton}
          </div>

          {/* Mobile: theme + menu toggle */}
          <div className="md:hidden flex items-center gap-3">
          {themeButton}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-text-primary hover:text-accent-1 transition-colors duration-300"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="bg-primary-bg/95 backdrop-blur-lg border-t border-secondary-bg">
          <div className="container mx-auto px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="block text-text-secondary hover:text-accent-1 transition-colors duration-300 font-medium py-2 px-4 rounded-lg hover:bg-secondary-bg"
              >
                {link.name}
              </a>
            ))}

            {/* Resume Button (Mobile) */}
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              aria-label="Open Resume"
              className="block text-center rounded-xl border border-accent-1/60 px-4 py-2 font-medium text-text-primary hover:text-primary-bg hover:bg-accent-1/90 transition-colors duration-300 shadow-sm"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
