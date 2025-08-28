import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Zap, 
  Code, 
  Globe, 
  Bot,
  GraduationCap,
  Users,
  Building,
  Heart,
  TrendingUp,
  MessageCircle,
  CheckCircle,
  Star,
  Target,
  Briefcase
} from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Zap className="h-8 w-8 text-zgreen-500 mr-2" />
              <span className="text-2xl font-bold text-black">ZEPLYNK</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/services" className="text-zgreen-500 font-medium border-b-2 border-zgreen-500 pb-1">
                Services
              </Link>
              <Link to="/academy" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Academy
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
            Our <span className="text-zgreen-500">Services</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Comprehensive technology solutions that drive growth, innovation, and social impact. 
            From cutting-edge development to educational empowerment.
          </p>
        </div>
      </section>

      {/* Web Development Service */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-zgreen-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Code className="h-8 w-8 text-zgreen-600" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">Web Development</h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Custom web applications, e-commerce platforms, and responsive websites built with modern technologies. 
                We create digital solutions that scale with your business.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Custom Web Applications</h4>
                    <p className="text-gray-600">Tailored solutions built to your exact specifications</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">E-commerce Platforms</h4>
                    <p className="text-gray-600">Complete online stores with payment integration</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Dashboard & Analytics</h4>
                    <p className="text-gray-600">Data visualization and business intelligence tools</p>
                  </div>
                </li>
              </ul>
              <button className="bg-zgreen-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-zgreen-600 transition-colors duration-200">
                Start Your Project
              </button>
            </div>
            <div className="bg-gradient-to-br from-zgreen-50 to-zyellow-50 rounded-2xl p-8 border-2 border-zgreen-200">
              <h3 className="text-xl font-bold text-black mb-4">Technologies We Use</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl mb-2">⚛️</div>
                  <p className="font-medium text-black">React</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl mb-2">🟢</div>
                  <p className="font-medium text-black">Node.js</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl mb-2">🐍</div>
                  <p className="font-medium text-black">Python</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl mb-2">☁️</div>
                  <p className="font-medium text-black">AWS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Webflow Jobs Service */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-2xl p-8 border-2 border-zyellow-200">
              <h3 className="text-xl font-bold text-black mb-4">Why Choose Webflow?</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-zyellow-100 rounded-full p-2 mr-4">
                    <TrendingUp className="h-4 w-4 text-zyellow-600" />
                  </div>
                  <div>
                    <p className="font-medium text-black">Faster Development</p>
                    <p className="text-sm text-gray-600">Launch websites 3x faster than traditional coding</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-zyellow-100 rounded-full p-2 mr-4">
                    <Target className="h-4 w-4 text-zyellow-600" />
                  </div>
                  <div>
                    <p className="font-medium text-black">Design Freedom</p>
                    <p className="text-sm text-gray-600">Pixel-perfect designs without compromise</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-zyellow-100 rounded-full p-2 mr-4">
                    <Users className="h-4 w-4 text-zyellow-600" />
                  </div>
                  <div>
                    <p className="font-medium text-black">Client-Friendly</p>
                    <p className="text-sm text-gray-600">Easy content management for non-technical users</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-zyellow-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-zyellow-600" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">Webflow Jobs</h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                No-code website design using Webflow for startups, creators, and businesses looking for rapid deployment. 
                Beautiful, responsive sites without the complexity.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-zyellow-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Landing Pages</h4>
                    <p className="text-gray-600">High-converting pages for marketing campaigns</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-zyellow-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Business Websites</h4>
                    <p className="text-gray-600">Professional sites with CMS integration</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-zyellow-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Portfolio Sites</h4>
                    <p className="text-gray-600">Stunning showcases for creatives and professionals</p>
                  </div>
                </li>
              </ul>
              <button className="bg-zyellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-zyellow-600 transition-colors duration-200">
                Get Webflow Site
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Agent Creation Service */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-purple-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Bot className="h-8 w-8 text-purple-600" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">AI Agent Creation</h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Build custom AI agents for auto-posting, chat support, content scheduling, and workflow automation. 
                Harness the power of artificial intelligence to streamline your operations.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Social Media Automation</h4>
                    <p className="text-gray-600">Auto-posting and engagement bots for social platforms</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Customer Support Bots</h4>
                    <p className="text-gray-600">24/7 intelligent chat support for your business</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-black">Content Scheduling</h4>
                    <p className="text-gray-600">AI-powered content creation and distribution</p>
                  </div>
                </li>
              </ul>
              <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200">
                Build AI Agent
              </button>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border-2 border-purple-200">
              <h3 className="text-xl font-bold text-black mb-4">AI Capabilities</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white rounded-lg p-4 border">
                  <div className="flex items-center mb-2">
                    <Bot className="h-5 w-5 text-purple-600 mr-2" />
                    <p className="font-medium text-black">Natural Language Processing</p>
                  </div>
                  <p className="text-sm text-gray-600">Understand and respond to human language</p>
                </div>
                <div className="bg-white rounded-lg p-4 border">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="h-5 w-5 text-purple-600 mr-2" />
                    <p className="font-medium text-black">Machine Learning</p>
                  </div>
                  <p className="text-sm text-gray-600">Continuous improvement through data</p>
                </div>
                <div className="bg-white rounded-lg p-4 border">
                  <div className="flex items-center mb-2">
                    <Target className="h-5 w-5 text-purple-600 mr-2" />
                    <p className="font-medium text-black">Automation Workflows</p>
                  </div>
                  <p className="text-sm text-gray-600">Complex task automation and integration</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Outreach Service */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Educational Outreach</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Making technology education accessible in underserved communities across Africa. 
              Partner with us to create lasting social impact through education.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* In-Person Teaching */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-zgreen-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <GraduationCap className="h-8 w-8 text-zgreen-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">In-Person Teaching</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Direct impact through on-site teaching programs in schools, community centers, and remote areas.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Mobile tech labs
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Basic computer literacy
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Programming introduction
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Digital skills workshops
                </li>
              </ul>
            </div>

            {/* CSR/NGO Partnerships */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-zyellow-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Building className="h-8 w-8 text-zyellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">CSR/NGO Partnerships</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Collaborate with organizations to scale educational impact and fulfill corporate social responsibility goals.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  Custom program design
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  Impact measurement
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  Certified training programs
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zyellow-500 mr-2" />
                  Community partnerships
                </li>
              </ul>
            </div>

            {/* Sponsor Benefits */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-white rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Sponsor Benefits</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Meaningful brand visibility, detailed impact reports, and co-branding opportunities for sponsors.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  Impact reports
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  Brand publicity
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  Co-branding opportunities
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-white mr-2" />
                  Tax benefits
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <button className="bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-colors duration-200">
                Become a Partner
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200">
                View Impact Report
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-zgreen-50 to-zyellow-50 rounded-3xl p-12 border-2 border-zgreen-200">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Whether you need development services, want to sponsor educational programs, 
              or are looking to transform communities through technology education, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact"
                className="inline-flex items-center bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-all duration-200 group"
              >
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link 
                to="/register"
                className="bg-zyellow-500 text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zyellow-600 transition-colors duration-200"
              >
                Join Academy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Zap className="h-8 w-8 text-zgreen-500 mr-2" />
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
          {/* Main button */}
          <a
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%27m%20interested%20in%20your%20services."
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
