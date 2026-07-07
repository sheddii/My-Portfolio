import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Helmet>
        <title>Shedi-concept Digitals | Premium Web & Mobile Development Agency</title>
        <meta
          name="description"
          content="Shedi-concept Digitals is a professional digital agency building high-performance websites, mobile applications, business automation, UI/UX designs, and brand identities."
        />
        <meta
          name="keywords"
          content="Web Development, Mobile Apps, UI/UX Design, Branding, Digital Solutions, Shedi-concept Digitals, React Developer, Tailwind CSS, Software Agency"
        />
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Shedi-concept Digitals | Premium Digital Agency" />
        <meta
          property="og:description"
          content="Engineering scalable software, custom business tools, and stunning mobile and web designs with premium performance."
        />
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shedi-concept Digitals | Premium Digital Agency" />
        <meta
          name="twitter:description"
          content="Engineering scalable software, custom business tools, and stunning mobile and web designs with premium performance."
        />
      </Helmet>

      {/* Main Single Page Layout */}
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Portfolio />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
