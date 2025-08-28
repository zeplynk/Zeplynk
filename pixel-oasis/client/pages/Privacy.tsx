import { Link } from "react-router-dom";
import { Zap, Shield, Eye, Lock, MessageCircle, Mail } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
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
              <Link to="/about" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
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

      {/* Header */}
      <section className="pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-zgreen-100 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            <Shield className="h-8 w-8 text-zgreen-600" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-black mb-4">Privacy Policy</h1>
          <p className="text-lg text-gray-600 mb-4">
            Your privacy and data security are fundamental to our mission.
          </p>
          <p className="text-sm text-gray-500">
            Last updated: December 2024
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-black mb-4 flex items-center">
                <Eye className="h-6 w-6 text-zgreen-500 mr-3" />
                Introduction
              </h2>
              <p className="text-gray-700 leading-relaxed">
                At ZEPLYNK, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy explains how we collect, use, and safeguard your data when you use our services, 
                visit our website, or participate in our educational programs.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black mb-6">Information We Collect</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-black mb-4">Personal Information</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Name and contact details</li>
                    <li>• Email address and phone number</li>
                    <li>• Course enrollment information</li>
                    <li>• Payment and billing information</li>
                    <li>• Academic progress and achievements</li>
                  </ul>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-black mb-4">Technical Information</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Website usage and analytics</li>
                    <li>• Device and browser information</li>
                    <li>• IP address and location data</li>
                    <li>• Cookies and tracking technologies</li>
                    <li>• Learning platform interactions</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black mb-6">How We Use Your Information</h2>
              <div className="bg-gradient-to-br from-zgreen-50 to-zyellow-50 border-2 border-zgreen-200 rounded-xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Educational Services</h4>
                    <ul className="space-y-2 text-gray-700 text-sm">
                      <li>• Providing course content and instruction</li>
                      <li>• Tracking academic progress</li>
                      <li>• Issuing certificates and credentials</li>
                      <li>• Personalized learning recommendations</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-black mb-3">Business Operations</h4>
                    <ul className="space-y-2 text-gray-700 text-sm">
                      <li>• Processing payments and transactions</li>
                      <li>• Customer support and communication</li>
                      <li>• Service improvement and development</li>
                      <li>• Marketing and promotional activities</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black mb-6 flex items-center">
                <Lock className="h-6 w-6 text-zgreen-500 mr-3" />
                Data Security & Protection
              </h2>
              <div className="bg-black text-white rounded-xl p-8">
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We implement industry-standard security measures to protect your personal information:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-zyellow-500 font-semibold mb-3">Technical Safeguards</h4>
                    <ul className="space-y-2 text-gray-300 text-sm">
                      <li>• SSL encryption for data transmission</li>
                      <li>• Secure cloud storage solutions</li>
                      <li>• Regular security audits and updates</li>
                      <li>• Access controls and authentication</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-zyellow-500 font-semibold mb-3">Operational Safeguards</h4>
                    <ul className="space-y-2 text-gray-300 text-sm">
                      <li>• Staff training on data protection</li>
                      <li>• Limited access on need-to-know basis</li>
                      <li>• Regular backup and recovery procedures</li>
                      <li>• Incident response protocols</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black mb-6">Your Rights & Choices</h2>
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-black mb-2">Access & Correction</h4>
                  <p className="text-gray-700 text-sm">
                    You have the right to access, update, or correct your personal information at any time.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-black mb-2">Data Portability</h4>
                  <p className="text-gray-700 text-sm">
                    You can request a copy of your data in a portable format for transfer to other services.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-black mb-2">Deletion Rights</h4>
                  <p className="text-gray-700 text-sm">
                    You may request deletion of your personal data, subject to legal and operational requirements.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-black mb-2">Marketing Preferences</h4>
                  <p className="text-gray-700 text-sm">
                    You can opt out of marketing communications while still receiving essential service updates.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact for Privacy */}
            <div className="bg-zgreen-50 border-2 border-zgreen-200 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-black mb-4">Privacy Questions?</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                If you have any questions about this Privacy Policy or how we handle your data, 
                please don't hesitate to contact us. We're committed to transparency and addressing 
                your privacy concerns promptly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="mailto:zeplynk001@gmail.com?subject=Privacy%20Policy%20Inquiry"
                  className="inline-flex items-center bg-zgreen-500 text-white px-6 py-3 rounded-lg hover:bg-zgreen-600 transition-colors duration-200 font-medium"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email Privacy Team
                </a>
                <a
                  href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%20have%20questions%20about%20your%20Privacy%20Policy."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border-2 border-zgreen-500 text-zgreen-500 px-6 py-3 rounded-lg hover:bg-zgreen-500 hover:text-white transition-colors duration-200 font-medium"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </div>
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
          <a 
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%20have%20questions%20about%20privacy." 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Privacy questions"
          >
            <MessageCircle className="h-5 w-5" />
            
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Privacy help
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
