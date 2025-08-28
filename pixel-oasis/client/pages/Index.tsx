import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Menu,
  X,
  Zap,
  Code,
  Globe,
  Bot,
  GraduationCap,
  Users,
  MessageCircle,
  Award,
  CheckCircle,
  ArrowUpRight,
  Mail,
  Phone,
  Heart
} from "lucide-react";

export default function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <Link to="/" className="flex items-center">
              <Zap className="h-8 w-8 text-zgreen-500 mr-2" />
              <span className="text-2xl font-bold text-black">
                ZEPLYNK
              </span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/services" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-300 ease-in-out font-medium">
                Services
              </Link>
              <Link to="/academy" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-300 ease-in-out font-medium">
                Academy
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-300 ease-in-out font-medium">
                About
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-300 ease-in-out font-medium">
                Contact
              </Link>
              <Link
                to="/register"
                className="bg-zgreen-500 text-white px-6 py-2 rounded-lg hover:bg-zgreen-600 transition-all duration-300 ease-in-out font-medium hover:shadow-md"
              >
                Get Started
              </Link>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200">
            <div className="px-4 pt-2 pb-3 space-y-1">
              <Link to="/services" className="block px-3 py-2 text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Services
              </Link>
              <Link to="/academy" className="block px-3 py-2 text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Academy
              </Link>
              <Link to="/about" className="block px-3 py-2 text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                About
              </Link>
              <Link to="/contact" className="block px-3 py-2 text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Contact
              </Link>
              <Link
                to="/register"
                className="block bg-zgreen-500 text-white px-3 py-2 rounded-lg hover:bg-zgreen-600 transition-colors duration-200 font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-black mb-4 font-friendly">
              Link to Greatness
              <span className="block text-zgreen-500">in Tech.</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-6 max-w-4xl mx-auto leading-relaxed">
              Web Development, AI Automation & Tech Education, anywhere.
            </p>
            <div className="max-w-4xl mx-auto mb-8">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At ZEPLYNK, we bring world-class tech education and development services across Nigeria and beyond.
                From our comprehensive 3-month academy program to custom AI automation for businesses, we're building
                the next generation of African tech innovators. Join thousands who have discovered that your transformation
                starts here, your impact starts now.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link
                to="/register"
                className="bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-all duration-300 ease-in-out flex items-center group hover:shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 ease-in-out" />
              </Link>
              <Link
                to="/academy"
                className="bg-zyellow-500 text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zyellow-600 transition-all duration-300 ease-in-out hover:shadow-lg"
              >
                View Courses
              </Link>
              <a
                href="mailto:zeplynk001@gmail.com?subject=Sponsorship%20Inquiry&body=Hello%20ZEPLYNK,%0A%0AI%20am%20interested%20in%20learning%20more%20about%20sponsorship%20opportunities%20and%20educational%20outreach%20partnerships.%0A%0APlease%20contact%20me%20to%20discuss%20further.%0A%0AThank%20you!"
                className="border-2 border-black text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-black hover:text-white transition-all duration-300 ease-in-out flex items-center group hover:shadow-lg"
              >
                <Heart className="mr-2 h-5 w-5 group-hover:text-white transition-colors duration-300 ease-in-out" />
                Sponsor Outreach
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About ZEPLYNK */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-8">About ZEPLYNK</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            ZEPLYNK is more than just a tech company – we're a movement bridging the gap between 
            cutting-edge technology and accessible education. We combine professional web development, 
            AI automation services, and comprehensive tech education to empower individuals and 
            organizations across Africa and beyond.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">What We Do</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four core services that drive technological advancement and education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Web Development */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300 hover:shadow-lg">
              <div className="bg-zgreen-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Code className="h-8 w-8 text-zgreen-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Web Development</h3>
              <p className="text-gray-600 leading-relaxed">
                Custom web applications, e-commerce platforms, and responsive websites built with modern technologies.
              </p>
            </div>

            {/* Webflow */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zyellow-500 transition-all duration-300 hover:shadow-lg">
              <div className="bg-zyellow-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-zyellow-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Webflow Jobs</h3>
              <p className="text-gray-600 leading-relaxed">
                No-code website design using Webflow for startups, creators, and businesses looking for rapid deployment.
              </p>
            </div>

            {/* AI Agents */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300 hover:shadow-lg">
              <div className="bg-zgreen-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Bot className="h-8 w-8 text-zgreen-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">AI Agents</h3>
              <p className="text-gray-600 leading-relaxed">
                Custom AI agents for auto-posting, chatbots, content scheduling, and workflow automation.
              </p>
            </div>

            {/* Educational Outreach */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zyellow-500 transition-all duration-300 hover:shadow-lg">
              <div className="bg-zyellow-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <GraduationCap className="h-8 w-8 text-zyellow-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Educational Outreach</h3>
              <p className="text-gray-600 leading-relaxed">
                In-person teaching in underserved areas with partnership opportunities for sponsors and NGOs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ZEPLYNK Tech Academy
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Your First 3 Months in Tech Start Here.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Month 1 */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-zgreen-500 text-white text-lg font-bold rounded-lg px-4 py-2 inline-block mb-6">
                Month 1
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Foundation</h3>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  HTML Structure
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  CSS Styling
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Responsive Design
                </li>
              </ul>
            </div>

            {/* Month 2 */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-zyellow-500 text-black text-lg font-bold rounded-lg px-4 py-2 inline-block mb-6">
                Month 2
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Interactive</h3>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  JavaScript Fundamentals
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  Git & GitHub
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  Project Building
                </li>
              </ul>
            </div>

            {/* Month 3 */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-white text-black text-lg font-bold rounded-lg px-4 py-2 inline-block mb-6">
                Month 3
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Advanced</h3>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  Java Programming
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  C++ Fundamentals
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  Portfolio Development
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center text-gray-300 mb-4 sm:mb-0">
              <Award className="h-5 w-5 text-zyellow-500 mr-2" />
              Certificate of Completion
            </div>
            <div className="flex items-center text-gray-300 mb-4 sm:mb-0">
              <Users className="h-5 w-5 text-zgreen-500 mr-2" />
              Mentorship Included
            </div>
          </div>

          <Link 
            to="/register"
            className="inline-flex items-center bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-all duration-200 mt-8 group"
          >
            Register Now
            <ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>

      {/* Outreach Invite */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zyellow-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
            Partner with ZEPLYNK
          </h2>
          <p className="text-xl text-black/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join us in making technology education accessible across Africa. 
            Corporate sponsors, NGOs, and social partners can amplify our impact 
            while gaining meaningful brand visibility and community engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-all duration-200">
              Become a Sponsor
            </button>
            <button className="border-2 border-black text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-black hover:text-white transition-all duration-200">
              Partnership Inquiry
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Zap className="h-8 w-8 text-zgreen-500 mr-2" />
                <span className="text-2xl font-bold text-white">ZEPLYNK</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Linking excellence to opportunity through technology, automation, and education.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/services" className="text-gray-400 hover:text-zyellow-500 transition-colors duration-200">Services</Link></li>
                <li><Link to="/academy" className="text-gray-400 hover:text-zyellow-500 transition-colors duration-200">Academy</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-zyellow-500 transition-colors duration-200">About</Link></li>
                <li><Link to="/register" className="text-gray-400 hover:text-zyellow-500 transition-colors duration-200">Register</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-zyellow-500 transition-colors duration-200">Contact</Link></li>
                <li><Link to="/privacy" className="text-gray-400 hover:text-zyellow-500 transition-colors duration-200">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Contact Info</h4>
              <div className="space-y-2">
                <div className="flex items-center text-gray-400">
                  <Mail className="h-4 w-4 text-zyellow-500 mr-2" />
                  zeplynk001@gmail.com
                </div>
                <div className="flex items-center text-gray-400">
                  <Phone className="h-4 w-4 text-zyellow-500 mr-2" />
                  08067263891
                </div>
                <div className="flex items-center text-gray-400">
                  <Phone className="h-4 w-4 text-zyellow-500 mr-2" />
                  07063695334
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2024 ZEPLYNK. All rights reserved. Built with excellence and purpose.
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky CTA */}
      <div className="fixed bottom-4 right-4 z-50 group">
        <div className="relative">
          {/* Main button */}
          <a
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%27m%20interested%20in%20learning%20more%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Chat with us on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />

            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Chat with us
                <div className="absolute top-full right-2 border-l-2 border-r-2 border-t-2 border-l-transparent border-r-transparent border-t-black"></div>
              </div>
            </div>
          </a>

          {/* Online indicator */}
          <div className="absolute -top-0.5 -right-0.5 bg-green-400 border border-white rounded-full w-3 h-3"></div>
        </div>
      </div>
    </div>
  );
}
