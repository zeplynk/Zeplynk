import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Zap, 
  CreditCard, 
  User, 
  Mail, 
  Phone, 
  FileText,
  Upload,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  Copy,
  Check
} from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    courseInterest: '',
    paymentProof: null as File | null,
    additionalNote: ''
  });

  const [copied, setCopied] = useState({ diamond: false, opay: false });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      paymentProof: file
    }));
  };

  const copyToClipboard = (text: string, type: 'diamond' | 'opay') => {
    navigator.clipboard.writeText(text);
    setCopied(prev => ({ ...prev, [type]: true }));
    setTimeout(() => {
      setCopied(prev => ({ ...prev, [type]: false }));
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent('ZEPLYNK Academy Registration');
    const body = encodeURIComponent(`
Registration Details:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Course Interest: ${formData.courseInterest}
Additional Note: ${formData.additionalNote}

Payment proof attached separately if provided.
    `);
    
    window.location.href = `mailto:zeplynk001@gmail.com?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-zgreen-50 border-2 border-zgreen-200 rounded-2xl p-8">
            <div className="bg-zgreen-500 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-black mb-4">Registration Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your interest in ZEPLYNK Tech Academy. We'll review your application and contact you soon.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center bg-zgreen-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-zgreen-600 transition-colors duration-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
              <Link to="/contact" className="text-gray-700 hover:text-zgreen-500 transition-colors duration-200 font-medium">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Register for <span className="text-zgreen-500">ZEPLYNK Tech Academy</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start your 3-month journey to becoming a skilled developer. Complete payment and fill out the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Payment Instructions */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-black mb-6 flex items-center">
                <CreditCard className="h-6 w-6 text-zgreen-500 mr-2" />
                Payment Instructions
              </h2>
              <div className="bg-zyellow-50 border-2 border-zyellow-200 rounded-xl p-6 mb-6">
                <div className="flex items-center mb-4">
                  <AlertCircle className="h-5 w-5 text-zyellow-600 mr-2" />
                  <p className="font-semibold text-black">Complete payment before registration</p>
                </div>
                <p className="text-gray-700">
                  Please transfer the course fee to one of the accounts below, then fill out the registration form.
                </p>
              </div>
            </div>

            {/* Diamond Access Bank */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-black mb-4">Diamond Access Bank</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600">Account Number</p>
                    <p className="font-mono text-lg font-semibold text-black">0097029187</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard('0097029187', 'diamond')}
                    className="flex items-center px-3 py-2 bg-zgreen-500 text-white rounded-lg hover:bg-zgreen-600 transition-colors duration-200"
                  >
                    {copied.diamond ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Account Name</p>
                  <p className="font-semibold text-black">Nash Ezekiel Pam</p>
                </div>
              </div>
            </div>

            {/* Opay */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-black mb-4">Opay</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600">Account Number</p>
                    <p className="font-mono text-lg font-semibold text-black">8067263891</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard('8067263891', 'opay')}
                    className="flex items-center px-3 py-2 bg-zgreen-500 text-white rounded-lg hover:bg-zgreen-600 transition-colors duration-200"
                  >
                    {copied.opay ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Account Name</p>
                  <p className="font-semibold text-black">Nash Ezekiel Pam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div>
            <h2 className="text-2xl font-bold text-black mb-6 flex items-center">
              <User className="h-6 w-6 text-zgreen-500 mr-2" />
              Registration Form
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-black mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-zgreen-500 focus:outline-none transition-colors duration-200"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-black mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-zgreen-500 focus:outline-none transition-colors duration-200"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-black mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-zgreen-500 focus:outline-none transition-colors duration-200"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              {/* Course Interest */}
              <div>
                <label htmlFor="courseInterest" className="block text-sm font-semibold text-black mb-2">
                  Primary Course Interest *
                </label>
                <select
                  id="courseInterest"
                  name="courseInterest"
                  required
                  value={formData.courseInterest}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-zgreen-500 focus:outline-none transition-colors duration-200"
                >
                  <option value="">Select your primary interest</option>
                  <option value="Web Development (HTML, CSS, JavaScript)">Web Development (HTML, CSS, JavaScript)</option>
                  <option value="Backend Programming (Java)">Backend Programming (Java)</option>
                  <option value="System Programming (C++)">System Programming (C++)</option>
                  <option value="Complete 3-Month Program">Complete 3-Month Program</option>
                  <option value="Custom Learning Path">Custom Learning Path</option>
                </select>
              </div>

              {/* Payment Proof */}
              <div>
                <label htmlFor="paymentProof" className="block text-sm font-semibold text-black mb-2">
                  Proof of Payment (Optional)
                </label>
                <div className="relative">
                  <Upload className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="file"
                    id="paymentProof"
                    name="paymentProof"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-zgreen-500 focus:outline-none transition-colors duration-200"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Upload screenshot or receipt of payment (JPG, PNG, PDF)
                </p>
              </div>

              {/* Additional Note */}
              <div>
                <label htmlFor="additionalNote" className="block text-sm font-semibold text-black mb-2">
                  Additional Notes
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <textarea
                    id="additionalNote"
                    name="additionalNote"
                    rows={4}
                    value={formData.additionalNote}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-zgreen-500 focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Any questions or special requirements?"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-zgreen-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-zgreen-600 transition-colors duration-200"
              >
                Submit Registration
              </button>
            </form>

            {/* Notice */}
            <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-black mb-2">What happens next?</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2 mt-1" />
                  We'll verify your payment within 24 hours
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2 mt-1" />
                  You'll receive course access details via email
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-zgreen-500 mr-2 mt-1" />
                  Classes begin within 3-5 business days
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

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
            href="https://wa.me/2348067263891?text=Hello%20ZEPLYNK!%20I%20need%20help%20with%20registration."
            target="_blank"
            rel="noopener noreferrer"
            className="relative bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 hover:scale-105 flex items-center justify-center"
            title="Get registration help"
          >
            <MessageCircle className="h-5 w-5" />

            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Get help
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
