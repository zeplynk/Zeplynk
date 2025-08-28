import { Link } from "react-router-dom";
import { 
  Zap, 
  Mail, 
  Phone, 
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle
} from "lucide-react";

export default function Contact() {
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
              <Link to="/services" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Services
              </Link>
              <Link to="/academy" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Academy
              </Link>
              <Link to="/contact" className="text-zgreen-500 font-medium border-b-2 border-zgreen-500 pb-1">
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
            Get in <span className="text-zgreen-500">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Ready to start your tech journey or partner with us? We'd love to hear from you. 
            Reach out for services, academy inquiries, or partnership opportunities.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Email */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-zgreen-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Mail className="h-10 w-10 text-zgreen-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Email Us</h3>
              <p className="text-gray-600 mb-4">
                Send us a detailed message and we'll get back to you within 24 hours.
              </p>
              <a 
                href="mailto:zeplynk001@gmail.com"
                className="text-zgreen-500 font-semibold hover:text-zgreen-600 transition-colors duration-200"
              >
                zeplynk001@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-zyellow-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Phone className="h-10 w-10 text-zyellow-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Call Us</h3>
              <p className="text-gray-600 mb-4">
                Speak directly with our team for immediate assistance and consultation.
              </p>
              <div className="space-y-2">
                <a 
                  href="tel:+2348067263891"
                  className="block text-zgreen-500 font-semibold hover:text-zgreen-600 transition-colors duration-200"
                >
                  08067263891
                </a>
                <a 
                  href="tel:+2347063695334"
                  className="block text-zgreen-500 font-semibold hover:text-zgreen-600 transition-colors duration-200"
                >
                  07063695334
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-green-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">WhatsApp</h3>
              <p className="text-gray-600 mb-4">
                Chat with us instantly for quick questions and real-time support.
              </p>
              <a 
                href="https://wa.me/2348067263891"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-200"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours & Response Time */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Business Hours */}
            <div className="bg-black rounded-2xl p-8 text-white">
              <div className="flex items-center mb-6">
                <Clock className="h-8 w-8 text-zyellow-500 mr-3" />
                <h3 className="text-2xl font-bold">Business Hours</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Monday - Friday</span>
                  <span className="text-white font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Saturday</span>
                  <span className="text-white font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Sunday</span>
                  <span className="text-white font-semibold">Emergency Only</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-gray-300">
                  <span className="text-zyellow-500 font-semibold">Note:</span> WhatsApp support available 24/7 for urgent inquiries.
                </p>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-gradient-to-br from-zgreen-50 to-zyellow-50 rounded-2xl p-8 border-2 border-zgreen-200">
              <div className="flex items-center mb-6">
                <Send className="h-8 w-8 text-zgreen-600 mr-3" />
                <h3 className="text-2xl font-bold text-black">Response Time</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3" />
                  <div>
                    <p className="font-semibold text-black">Email Inquiries</p>
                    <p className="text-gray-600">Within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3" />
                  <div>
                    <p className="font-semibold text-black">WhatsApp Messages</p>
                    <p className="text-gray-600">Within 2 hours</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-zgreen-500 mr-3" />
                  <div>
                    <p className="font-semibold text-black">Phone Calls</p>
                    <p className="text-gray-600">Immediate response</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Reasons */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Why Contact Us?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're here to help with all your technology and education needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-zgreen-500 transition-all duration-300">
                <div className="bg-zgreen-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-zgreen-600" />
                </div>
                <h3 className="font-bold text-black mb-2">Academy Registration</h3>
                <p className="text-gray-600 text-sm">
                  Questions about courses, pricing, or enrollment process
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-zgreen-500 transition-all duration-300">
                <div className="bg-zyellow-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-zyellow-600" />
                </div>
                <h3 className="font-bold text-black mb-2">Development Services</h3>
                <p className="text-gray-600 text-sm">
                  Custom projects, Webflow sites, or AI automation needs
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-zgreen-500 transition-all duration-300">
                <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-black mb-2">Partnership Opportunities</h3>
                <p className="text-gray-600 text-sm">
                  Corporate sponsorship, NGO collaboration, or CSR programs
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-zgreen-500 transition-all duration-300">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-black mb-2">General Inquiries</h3>
                <p className="text-gray-600 text-sm">
                  Any questions about ZEPLYNK or our mission
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-black rounded-3xl p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Don't wait – your tech journey or next project can begin today. 
              Choose the option that best fits your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register"
                className="bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-colors duration-200"
              >
                Join Academy
              </Link>
              <Link 
                to="/services"
                className="bg-zyellow-500 text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zyellow-600 transition-colors duration-200"
              >
                View Services
              </Link>
              <a
                href="https://wa.me/2348067263891"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200"
              >
                Chat on WhatsApp
              </a>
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
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%27d%20like%20to%20get%20in%20touch."
            target="_blank"
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Start WhatsApp chat"
          >
            <MessageCircle className="h-5 w-5" />

            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Start chat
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
