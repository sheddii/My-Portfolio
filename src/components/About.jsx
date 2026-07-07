import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { statistics } from '../data/portfolioData';

function ScrollCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = parseInt(value, 10);
    const duration = 1500; // 1.5 seconds animation
    const startTime = performance.now();

    const animateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * (end - start) + start);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animateCount);
  }, [hasStarted, value]);

  return (
    <span ref={elementRef} className="text-4xl md:text-5xl font-extrabold text-gradient font-poppins">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side: Photo/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glowing Backdrop Panel */}
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-accent/10 rounded-2xl transform rotate-3 scale-102 -z-10" />
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square max-w-[480px] mx-auto bg-slate-900 flex items-center justify-center">
              {/* Fallback code-inspired placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 flex flex-col justify-center items-center text-white/5 font-mono p-6 select-none overflow-hidden text-xs">
                <span className="text-accent/40 text-lg font-bold mb-4 font-poppins">Shedi-concept Digitals HQ</span>
                <code className="text-left leading-relaxed w-full">
                  {`// Quality, Performance, Security\nclass Company {\n  name = 'Shedi-concept Digitals';\n  experience = '5+ Years';\n  mission = 'To build scalable digital products that drive impact.';\n  values = ['Quality', 'Innovation', 'Client Success'];\n}`}
                </code>
              </div>
              {/* Real Image */}
              <img
                src="/assets/images/about_office.png"
                alt="Shedi-concept Digitals Workspace"
                loading="lazy"
                className="w-full h-full object-cover relative z-10 transition-transform duration-500 hover:scale-103 opacity-90 hover:opacity-100"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </motion.div>

          {/* Right Side: About Text & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6 text-left"
          >
            <div>
              <span className="text-secondary text-xs uppercase tracking-widest font-bold bg-secondary/10 px-3 py-1.5 rounded-full">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary mt-4 mb-6 leading-tight">
                About Shedi-concept Digitals
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-secondary to-accent mb-6 rounded-full" />
            </div>

            <p className="text-lg text-text-custom/80 leading-relaxed">
              Shedi-concept Digitals is a premium digital agency specializing in engineering high-performing, scalable, and secure applications. We focus on transforming complex ideas into intuitive products that deliver high user engagement.
            </p>
            <p className="text-text-custom/75 leading-relaxed">
              We leverage modern technology stacks to build websites, mobile applications, and custom business automation tools. Our design-centric approach guarantees that every project complies with current web accessibility standards, provides stunning visuals, and functions smoothly across all desktop, tablet, and mobile devices.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              {statistics.map((stat) => (
                <div key={stat.id} className="flex flex-col">
                  <ScrollCounter value={stat.value} suffix={stat.suffix} />
                  <span className="text-sm font-semibold text-text-custom/70 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
