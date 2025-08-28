import { Link } from "react-router-dom";
import { 
  Zap, 
  Users, 
  Target, 
  Heart,
  Globe,
  Award,
  MessageCircle,
  ArrowRight,
  CheckCircle,
  TrendingUp
} from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-black">ZEPLYNK</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/services" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Services
              </Link>
              <Link to="/academy" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Academy
              </Link>
              <Link to="/about" className="text-zgreen-500 font-medium border-b-2 border-zgreen-500 pb-1">
                About
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Contact
              </Link>
              <Link 
                to="/register" 
                className="bg-zgreen-500 text-white px-6 py-2 rounded-lg hover:bg-zgreen-600 transition-colors duration-200 font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-black mb-6">
            About <span className="text-zgreen-500">ZEPLYNK</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            ZEPLYNK is a full-service technology company dedicated to empowering Africa through digital transformation. We offer:
            <ul className="list-disc list-inside text-left text-lg mt-4 mb-4">
              <li><b>Web Development:</b> Custom websites, web apps, and e-commerce solutions using React, Webflow, and modern frameworks.</li>
              <li><b>AI Automation:</b> Intelligent agents, workflow automation, and business process optimization for startups and enterprises.</li>
              <li><b>Tech Education:</b> Our Academy delivers hands-on programming courses (HTML, CSS, JavaScript, Java, C++) and mentorship for aspiring developers.</li>
              <li><b>Consulting & Support:</b> Strategic tech consulting, project management, and ongoing support for businesses and NGOs.</li>
            </ul>
            <span className="block mt-2">We're more than just a tech company – we're building bridges to digital empowerment across Africa, one student and one solution at a time.</span>
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8">
              <div className="bg-zgreen-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-zgreen-600" />
              </div>
              <h2 className="text-2xl font-bold text-black mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                To democratize access to technology education and services across Africa, 
                creating pathways for digital transformation in underserved communities while 
                delivering world-class solutions to businesses globally.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3" />
                  <span className="text-gray-700">Accessible tech education for all</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3" />
                  <span className="text-gray-700">Bridging the digital divide</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3" />
                  <span className="text-gray-700">Empowering local communities</span>
                </li>
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-black text-white rounded-2xl p-8">
              <div className="bg-zyellow-500 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-black" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                To be Africa's leading catalyst for technological innovation and education, 
                creating a generation of skilled developers and innovators who will shape 
                the future of the digital economy.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zyellow-500 mr-3" />
                  <span className="text-gray-300">1 million+ trained developers by 2030</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zyellow-500 mr-3" />
                  <span className="text-gray-300">Presence in all 36 Nigerian states</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zyellow-500 mr-3" />
                  <span className="text-gray-300">Leading African tech education platform</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Our Story</h2>
            <p className="text-xl text-gray-600">
              From humble beginnings to ambitious dreams
            </p>
          </div>

          <div className="bg-gradient-to-br from-zgreen-50 to-zyellow-50 rounded-2xl p-8 border-2 border-zgreen-200">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              ZEPLYNK was born from a simple yet powerful observation: while technology was rapidly advancing worldwide, many talented individuals in Africa lacked access to quality tech education and opportunities to showcase their skills.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Founded by passionate technologists with global experience and local insight, ZEPLYNK set out to create a bridge – linking ambitious learners and businesses to greatness in technology. Our founders have worked with Fortune 500 companies, led award-winning projects, and mentored hundreds of students.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <b>Impact Stories:</b> We've helped launch over 50 startups, automated business processes for SMEs, and trained more than 2,000 students in Nigeria. Our alumni work at leading tech firms and contribute to open-source projects worldwide.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Today, we're proud to serve students and businesses across Nigeria and beyond, combining cutting-edge curriculum with real-world application, and always staying true to our mission of making technology accessible to everyone, everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Excellence */}
            <div className="text-center">
              <div className="bg-zgreen-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-zgreen-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We maintain world-class standards in everything we do, from curriculum design to service delivery.
              </p>
            </div>

            {/* Accessibility */}
            <div className="text-center">
              <div className="bg-zyellow-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-zyellow-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Accessibility</h3>
              <p className="text-gray-600 leading-relaxed">
                Technology education should be available to everyone, regardless of location or background.
              </p>
            </div>

            {/* Innovation */}
            <div className="text-center">
              <div className="bg-purple-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                We embrace cutting-edge technologies and innovative teaching methods to stay ahead.
              </p>
            </div>

            {/* Impact */}
            <div className="text-center">
              <div className="bg-red-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Impact</h3>
              <p className="text-gray-600 leading-relaxed">
                Every decision we make is measured by its positive impact on our students and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-black rounded-3xl p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Join the ZEPLYNK Movement
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you're ready to start your tech journey, need development services, 
              or want to partner with us for social impact, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/academy"
                className="bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-colors duration-200"
              >
                Start Learning
              </Link>
              <Link 
                to="/services"
                className="bg-zyellow-500 text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zyellow-600 transition-colors duration-200"
              >
                Our Services
              </Link>
              <Link 
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200 flex items-center justify-center"
              >
                Partner with Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <span className="text-2xl font-bold text-white">ZEPLYNK</span>
          </div>
          <p className="text-gray-400 mb-8">
            📧 zeplynk001@gmail.com | 📞 08067263891, 07063695334
          </p>
          <p className="text-gray-500">
            &copy; 2024 ZEPLYNK. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Sticky CTA */}
      <div className="fixed bottom-4 right-4 z-50 group">
        <div className="relative">
          <a 
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%27d%20like%20to%20know%20more%20about%20your%20company." 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Learn more about us"
          >
            <MessageCircle className="h-5 w-5" />
            
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Learn more
                <div className="absolute top-full right-2 border-l-2 border-r-2 border-t-2 border-l-transparent border-r-transparent border-t-black"></div>
              </div>
            </div>
          </a>
          
          <div className="absolute -top-0.5 -right-0.5 bg-green-400 border border-white rounded-full w-3 h-3"></div>
        </div>
      </div>
    </div>
  );
}
