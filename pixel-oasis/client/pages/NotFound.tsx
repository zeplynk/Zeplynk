import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Zap, Home, ArrowLeft, Search, MessageCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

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

      {/* 404 Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <div className="bg-gradient-to-br from-zgreen-100 to-zyellow-100 rounded-full p-8 w-32 h-32 mx-auto mb-8 flex items-center justify-center">
              <Search className="h-16 w-16 text-zgreen-600" />
            </div>
            
            <h1 className="text-6xl font-bold text-black mb-4">404</h1>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Oops! The page you're looking for seems to have gone on a tech adventure. 
              Let's get you back on track to greatness.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <Link 
              to="/"
              className="inline-flex items-center justify-center w-full bg-zgreen-500 text-white px-6 py-3 rounded-lg hover:bg-zgreen-600 transition-colors duration-200 font-medium"
            >
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link 
                to="/academy"
                className="flex items-center justify-center bg-zyellow-500 text-black px-4 py-3 rounded-lg hover:bg-zyellow-600 transition-colors duration-200 font-medium"
              >
                View Courses
              </Link>
              <Link 
                to="/services"
                className="flex items-center justify-center border-2 border-black text-black px-4 py-3 rounded-lg hover:bg-black hover:text-white transition-colors duration-200 font-medium"
              >
                Our Services
              </Link>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h3 className="font-semibold text-black mb-3">Popular Pages</h3>
            <div className="space-y-2 text-sm">
              <Link to="/academy" className="block text-gray-600 hover:text-zgreen-500 transition-colors duration-200">
                → ZEPLYNK Tech Academy
              </Link>
              <Link to="/services" className="block text-gray-600 hover:text-zgreen-500 transition-colors duration-200">
                → Web Development Services
              </Link>
              <Link to="/register" className="block text-gray-600 hover:text-zgreen-500 transition-colors duration-200">
                → Course Registration
              </Link>
              <Link to="/contact" className="block text-gray-600 hover:text-zgreen-500 transition-colors duration-200">
                → Contact Us
              </Link>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-4">
              Still can't find what you're looking for?
            </p>
            <a 
              href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%20couldn't%20find%20the%20page%20I%20was%20looking%20for."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-zgreen-500 hover:text-zgreen-600 transition-colors duration-200 font-medium"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <Zap className="h-6 w-6 text-zgreen-500 mr-2" />
            <span className="text-xl font-bold text-white">ZEPLYNK</span>
          </div>
          <p className="text-gray-400 text-sm">
            📧 zeplynk001@gmail.com | 📞 08067263891, 07063695334
          </p>
        </div>
      </footer>

      {/* Sticky CTA */}
      <div className="fixed bottom-4 right-4 z-50 group">
        <div className="relative">
          <a 
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%20need%20help%20navigating%20your%20website." 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Get help"
          >
            <MessageCircle className="h-5 w-5" />
            
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Need help?
                <div className="absolute top-full right-2 border-l-2 border-r-2 border-t-2 border-l-transparent border-r-transparent border-t-black"></div>
              </div>
            </div>
          </a>
          
          <div className="absolute -top-0.5 -right-0.5 bg-green-400 border border-white rounded-full w-3 h-3"></div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
