import { Link } from "react-router-dom";
import { ArrowLeft, Zap, Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/30 to-purple-50/30">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Zap className="h-8 w-8 text-primary mr-2" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ZEPLYNK
              </span>
            </Link>
            
            <div className="hidden md:flex items-baseline space-x-8">
              <Link to="/#services" className="text-foreground/80 hover:text-primary transition-colors duration-200">
                Services
              </Link>
              <Link to="/#solutions" className="text-foreground/80 hover:text-primary transition-colors duration-200">
                Solutions
              </Link>
              <Link to="/#about" className="text-foreground/80 hover:text-primary transition-colors duration-200">
                About
              </Link>
              <Link to="/#contact" className="text-foreground/80 hover:text-primary transition-colors duration-200">
                Contact
              </Link>
            </div>

            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="bg-card border rounded-2xl p-8 shadow-lg">
            <div className="bg-gradient-to-br from-accent/20 to-primary/20 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <Construction className="h-8 w-8 text-primary" />
            </div>
            
            <h1 className="text-2xl font-bold text-foreground mb-4">
              {title}
            </h1>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {description}
            </p>
            
            <p className="text-sm text-muted-foreground mb-6">
              This page is currently under development. Continue prompting to help us build out the content for this section.
            </p>
            
            <div className="space-y-3">
              <Link 
                to="/"
                className="inline-flex items-center justify-center w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
              
              <button className="w-full border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-medium">
                Request Development
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
