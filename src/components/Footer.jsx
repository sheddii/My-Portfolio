import { Link } from 'react-scroll';
import { FaFacebookF, FaLinkedinIn, FaGithub, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Facebook', url: 'https://facebook.com', icon: FaFacebookF },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: FaLinkedinIn },
    { name: 'GitHub', url: 'https://github.com', icon: FaGithub },
    { name: 'X', url: 'https://x.com', icon: FaTwitter },
  ];

  return (
    <footer className="bg-primary text-white py-12 relative overflow-hidden">
      {/* Subtle glowing effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[100px] bg-secondary/15 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Copyright */}
        <p className="text-sm text-slate-400 font-medium font-poppins">
          &copy; {currentYear} Shedi-concept Digitals. All Rights Reserved.
        </p>

        {/* Center: Brand name or brief footer logo linking back to top */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="text-lg font-bold cursor-pointer text-white hover:text-accent transition-colors"
        >
          Shedi-concept <span className="text-accent">Digitals</span>
        </Link>

        {/* Right Side: Social Media Icons */}
        <div className="flex items-center space-x-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-secondary text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-sm"
                aria-label={`Visit our ${social.name} page`}
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
