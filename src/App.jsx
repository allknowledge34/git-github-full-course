import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Programs from './components/Programs.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import CampusLife from './components/CampusLife.jsx';
import Facilities from './components/Facilities.jsx';
import Testimonials from './components/Testimonials.jsx';
import AdmissionsCTA from './components/AdmissionsCTA.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <CampusLife />
        <Facilities />
        <Testimonials />
        <AdmissionsCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
