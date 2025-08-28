import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Zap, 
  CheckCircle, 
  Award,
  Users,
  Clock,
  BookOpen,
  Code,
  Database,
  Globe,
  Laptop,
  MessageCircle,
  ArrowUpRight,
  Star,
  Target
} from "lucide-react";

export default function Academy() {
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
              <Link to="/academy" className="text-zgreen-500 font-medium border-b-2 border-zgreen-500 pb-1">
                Academy
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Contact
              </Link>
              <Link 
                to="/register" 
                className="bg-zgreen-500 text-white px-6 py-2 rounded-lg hover:bg-zgreen-600 transition-colors duration-200 font-medium"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-black mb-6">
            Your First <span className="text-zgreen-500">3 Months</span>
            <span className="block">in Tech Start Here.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your career with our comprehensive 3-month program. Learn in-demand skills, 
            build real projects, and get mentorship from industry professionals.
          </p>
          <Link 
            to="/register"
            className="inline-flex items-center bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-all duration-200 group"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Courses Offered</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive curriculum covering the most essential technologies in modern development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* HTML */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-orange-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">HTML</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Learn to structure websites with semantic HTML5. Master the foundation of all web development.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Semantic markup
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Forms & validation
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Accessibility best practices
                </li>
              </ul>
            </div>

            {/* CSS */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-blue-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">CSS</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Design beautiful, responsive pages with modern CSS3 techniques and frameworks.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Flexbox & Grid
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Responsive design
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Animations & transitions
                </li>
              </ul>
            </div>

            {/* JavaScript */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-zyellow-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Code className="h-8 w-8 text-zyellow-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">JavaScript</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Add interactivity and logic to your websites with modern JavaScript programming.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  ES6+ features
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  DOM manipulation
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Async programming
                </li>
              </ul>
            </div>

            {/* Git & GitHub */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-purple-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Git & GitHub</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Collaborate and manage your code like a professional developer.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Version control
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Branching strategies
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Collaboration workflows
                </li>
              </ul>
            </div>

            {/* Java */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-red-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Laptop className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">Java</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Build backend logic and applications with one of the world's most popular languages.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Object-oriented programming
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Data structures
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Spring framework basics
                </li>
              </ul>
            </div>

            {/* C++ */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-zgreen-500 transition-all duration-300">
              <div className="bg-gray-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6">
                <Database className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">C++</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Learn computing fundamentals and algorithms with this powerful programming language.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Memory management
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  Algorithms & data structures
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2" />
                  System programming
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Program Highlights</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to succeed in your tech career journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-zgreen-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10 text-zgreen-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">🛠 Hands-on Projects</h3>
              <p className="text-gray-600 leading-relaxed">
                Build real-world applications and create an impressive portfolio.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-zyellow-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-zyellow-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">👩‍🏫 Mentorship</h3>
              <p className="text-gray-600 leading-relaxed">
                One-on-one guidance from experienced developers and industry professionals.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Star className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">🧠 Personalized Feedback</h3>
              <p className="text-gray-600 leading-relaxed">
                Regular code reviews and personalized feedback to accelerate your learning.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">🧾 Certificate of Completion</h3>
              <p className="text-gray-600 leading-relaxed">
                Industry-recognized certificate to showcase your new skills to employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">3-Month Learning Path</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Structured progression from beginner to job-ready developer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Month 1 */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-zgreen-500 text-white text-lg font-bold rounded-lg px-4 py-2 inline-block mb-6">
                Month 1: Foundation
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Web Basics</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-zgreen-500 mr-3 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Week 1-2: HTML Mastery</h4>
                    <p className="text-gray-400 text-sm">Structure, semantics, and accessibility</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-zgreen-500 mr-3 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Week 3-4: CSS Design</h4>
                    <p className="text-gray-400 text-sm">Styling, layouts, and responsive design</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-gray-400 text-sm">
                  🎯 <strong>Goal:</strong> Build your first responsive website
                </p>
              </div>
            </div>

            {/* Month 2 */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-zyellow-500 text-black text-lg font-bold rounded-lg px-4 py-2 inline-block mb-6">
                Month 2: Interactive
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Programming Logic</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-zyellow-500 mr-3 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Week 1-2: JavaScript Fundamentals</h4>
                    <p className="text-gray-400 text-sm">Variables, functions, and control structures</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-zyellow-500 mr-3 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Week 3-4: Git & Project Building</h4>
                    <p className="text-gray-400 text-sm">Version control and collaborative development</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-gray-400 text-sm">
                  🎯 <strong>Goal:</strong> Create interactive web applications
                </p>
              </div>
            </div>

            {/* Month 3 */}
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8">
              <div className="bg-white text-black text-lg font-bold rounded-lg px-4 py-2 inline-block mb-6">
                Month 3: Advanced
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Backend Development</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-white mr-3 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Week 1-2: Java Programming</h4>
                    <p className="text-gray-400 text-sm">Object-oriented programming and algorithms</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-white mr-3 mt-1" />
                  <div>
                    <h4 className="text-white font-semibold">Week 3-4: C++ & Portfolio</h4>
                    <p className="text-gray-400 text-sm">System programming and portfolio development</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-gray-400 text-sm">
                  🎯 <strong>Goal:</strong> Complete portfolio and job readiness
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-zgreen-50 to-zyellow-50 rounded-3xl p-12 border-2 border-zgreen-200">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
              Ready to Start Your Tech Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join hundreds of students who have transformed their careers through our comprehensive program. 
              Your future in tech starts with a single step.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register"
                className="inline-flex items-center bg-zgreen-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-all duration-200 group"
              >
                Register Now
                <ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </Link>
              <button className="border-2 border-black text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-black hover:text-white transition-all duration-200">
                Download Curriculum
              </button>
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
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%20have%20questions%20about%20the%20Tech%20Academy."
            target="_blank"
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Chat with us on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />

            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Ask about Academy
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
