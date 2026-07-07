import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'Portfolio', target: 'portfolio' },
    { name: 'About', target: 'about' },
    { name: 'Contact', target: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Brand Name */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="text-xl md:text-2xl font-bold cursor-pointer tracking-tight text-primary hover:text-secondary transition-colors"
        >
          Shedi-concept <span className="text-gradient">Digitals</span>
        </Link>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.target}
              to={link.target}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="text-secondary font-semibold"
              className="text-text-custom/80 hover:text-secondary cursor-pointer transition-colors duration-200 text-sm font-medium"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right: Company Logo */}
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-tr from-secondary to-accent p-[2px] shadow-sm animate-float">
            <div className="w-full h-full bg-slate-900 rounded-[6px] flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-6 h-6 fill-none stroke-accent stroke-[10]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M30,70 Q50,90 70,70 Q80,50 60,30 Q40,10 20,30 Q10,50 30,70 Z"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary focus:outline-none p-1"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 top-[72px] bg-slate-900/95 backdrop-blur-lg z-40 transition-transform duration-300 md:hidden flex flex-col justify-center items-center ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col space-y-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.target}
              to={link.target}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="text-accent font-semibold"
              className="text-white/80 hover:text-accent cursor-pointer transition-colors duration-200 text-2xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
