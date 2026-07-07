import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-12 flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100/50 overflow-hidden"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent/15 rounded-full blur-3xl -z-10 animate-float-slow" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Side: Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col space-y-6 text-left"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block bg-secondary/10 text-secondary text-xs uppercase tracking-widest px-3 py-1.5 rounded-full font-bold">
              Digital Transformation Agency
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary font-poppins"
          >
            Building Modern{' '}
            <span className="text-gradient">Digital Experiences</span> That
            Transform Businesses
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-text-custom/80 leading-relaxed max-w-xl"
          >
            At <strong className="text-primary">Shedi-concept Digitals</strong>,
            we specialize in creating premium digital solutions. From custom web
            applications and intuitive UI/UX design to mobile app development
            and powerful branding solutions.
          </motion.p>

          {/* Quick Services Pills */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-2 pt-2"
          >
            {['Web Development', 'Mobile Apps', 'UI/UX Design', 'Branding', 'Automation'].map(
              (service, i) => (
                <span
                  key={i}
                  className="bg-white px-3 py-1.5 rounded-lg text-xs font-semibold text-text-custom/75 shadow-sm border border-slate-200/80"
                >
                  {service}
                </span>
              )
            )}
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Link to="portfolio" smooth={true} offset={-80} duration={500}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gradient px-8 py-4 rounded-xl font-semibold flex items-center gap-2 cursor-pointer"
              >
                Explore Portfolio <FaArrowRight size={14} />
              </motion.button>
            </Link>

            <Link to="contact" smooth={true} offset={-80} duration={500}>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#E2E8F0' }}
                whileTap={{ scale: 0.98 }}
                className="bg-white border border-slate-300 text-primary px-8 py-4 rounded-xl font-semibold transition-all shadow-sm cursor-pointer"
              >
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Side: Digital Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative flex justify-center items-center"
        >
          {/* Main floating wrapper */}
          <div className="relative w-full max-w-[500px] aspect-square animate-float-slow">
            {/* Background glowing circle */}
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-accent/20 rounded-full blur-2xl" />

            {/* Glowing Interactive SVG Illustration */}
            <svg
              viewBox="0 0 500 500"
              className="w-full h-full drop-shadow-2xl"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Central Core Globe/Database */}
              <defs>
                <linearGradient id="svg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
                <linearGradient id="core-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
              </defs>

              {/* Cloud/Platform Base */}
              <ellipse cx="250" cy="380" rx="180" ry="40" fill="url(#svg-grad)" opacity="0.15" />
              <ellipse cx="250" cy="380" rx="140" ry="30" fill="url(#svg-grad)" opacity="0.3" />

              {/* Connecting Lines */}
              <g stroke="url(#svg-grad)" strokeWidth="2" strokeDasharray="5,5" opacity="0.6">
                <line x1="250" y1="230" x2="120" y2="150" />
                <line x1="250" y1="230" x2="380" y2="150" />
                <line x1="250" y1="230" x2="250" y2="350" />
                <line x1="120" y1="150" x2="250" y2="350" />
                <line x1="380" y1="150" x2="250" y2="350" />
              </g>

              {/* Floating UI Card 1 (Web Development) */}
              <g transform="translate(60, 100)" className="animate-float">
                <rect x="0" y="0" width="130" height="90" rx="10" fill="white" filter="drop-shadow(0 10px 8px rgba(0,0,0,0.04))" />
                <rect x="0" y="0" width="130" height="24" rx="10" fill="#F1F5F9" />
                <circle cx="15" cy="12" r="4" fill="#EF4444" />
                <circle cx="27" cy="12" r="4" fill="#F59E0B" />
                <circle cx="39" cy="12" r="4" fill="#10B981" />
                <rect x="15" y="38" width="100" height="8" rx="2" fill="#E2E8F0" />
                <rect x="15" y="52" width="70" height="8" rx="2" fill="#E2E8F0" />
                <rect x="15" y="66" width="40" height="8" rx="2" fill="url(#svg-grad)" />
              </g>

              {/* Floating Code Editor Window */}
              <g transform="translate(180, 150)">
                <rect x="0" y="0" width="220" height="150" rx="12" fill="url(#core-grad)" filter="drop-shadow(0 20px 15px rgba(0,0,0,0.15))" />
                {/* Editor Header */}
                <rect x="0" y="0" width="220" height="30" rx="12" fill="#0F172A" />
                <circle cx="20" cy="15" r="4.5" fill="#EF4444" opacity="0.8" />
                <circle cx="35" cy="15" r="4.5" fill="#F59E0B" opacity="0.8" />
                <circle cx="50" cy="15" r="4.5" fill="#10B981" opacity="0.8" />
                <text x="110" y="20" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">App.jsx</text>
                
                {/* Code Lines */}
                <text x="20" y="55" fill="#38BDF8" fontSize="11" fontFamily="monospace">import <tspan fill="#F43F5E">React</tspan> from <tspan fill="#10B981">'react'</tspan>;</text>
                <text x="20" y="75" fill="#A855F7" fontSize="11" fontFamily="monospace">const <tspan fill="#F59E0B">ShediApp</tspan> = () =&gt; &#123;</text>
                <text x="35" y="95" fill="#38BDF8" fontSize="11" fontFamily="monospace">return (</text>
                <text x="50" y="115" fill="#10B981" fontSize="11" fontFamily="monospace">&lt;<tspan fill="#38BDF8">Transform</tspan> /&gt;</text>
                <text x="35" y="135" fill="#38BDF8" fontSize="11" fontFamily="monospace">);</text>
                <text x="20" y="155" fill="#A855F7" fontSize="11" fontFamily="monospace">&#125;;</text>
              </g>

              {/* Central Glowing AI Node */}
              <circle cx="250" cy="230" r="30" fill="url(#svg-grad)" filter="drop-shadow(0 0 15px #2563EB)" />
              <path d="M240,220 L260,240 M260,220 L240,240" stroke="white" strokeWidth="4" strokeLinecap="round" />

              {/* Floating Mobile UI Mockup */}
              <g transform="translate(310, 240)" className="animate-float-slow">
                <rect x="0" y="0" width="100" height="170" rx="18" fill="#1E293B" stroke="#E2E8F0" strokeWidth="4" filter="drop-shadow(0 25px 20px rgba(0,0,0,0.15))" />
                {/* Screen */}
                <rect x="6" y="12" width="88" height="135" rx="12" fill="#F8FAFC" />
                {/* Dynamic Content */}
                <circle cx="50" cy="40" r="18" fill="url(#svg-grad)" />
                <rect x="20" y="70" width="60" height="6" rx="2" fill="#CBD5E1" />
                <rect x="30" y="82" width="40" height="6" rx="2" fill="#E2E8F0" />
                <rect x="15" y="100" width="70" height="30" rx="8" fill="#2563EB" />
                <rect x="30" y="112" width="40" height="6" rx="2" fill="white" />
                {/* Home Bar */}
                <rect x="35" y="158" width="30" height="4" rx="2" fill="#CBD5E1" />
              </g>

              {/* Connecting Nodes (Small Dots) */}
              <circle cx="120" cy="150" r="8" fill="#38BDF8" filter="drop-shadow(0 0 8px #38BDF8)" />
              <circle cx="380" cy="150" r="8" fill="#2563EB" filter="drop-shadow(0 0 8px #2563EB)" />
              <circle cx="250" cy="350" r="8" fill="#0F172A" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
