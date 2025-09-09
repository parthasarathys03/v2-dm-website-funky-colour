import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    // If we're not on homepage, go to homepage first
    if (window.location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="flex items-center">
              <img
                src="https://www.decisionminds.com/assets/img/decision-minds-logo.png"
                alt="Decision Minds"
                className="h-8"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div
                className="text-2xl font-bold text-primary"
                style={{ display: "none" }}
              >
                Decision Minds
              </div>
            </div>
          </Link>
          
          {/* Desktop Navigation - Same on all pages */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('products')}
              className="text-gray-600 hover:text-black transition-colors"
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection('accelerators')}
              className="text-gray-600 hover:text-black transition-colors"
            >
              Accelerators
            </button>
            <button
              onClick={() => scrollToSection('solutions')}
              className="text-gray-600 hover:text-black transition-colors"
            >
              Specialized Solutions
            </button>
            <Button
              className="bg-black text-white px-6 py-2 hover:bg-gray-800"
              onClick={() => scrollToSection('contact')}
            >
              Contact Us
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <button 
                onClick={() => scrollToSection('products')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary"
              >
                Products
              </button>
              <button 
                onClick={() => scrollToSection('accelerators')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary"
              >
                Accelerators
              </button>
              <button 
                onClick={() => scrollToSection('solutions')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary"
              >
                Specialized Solutions
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="block mx-3 mt-4 bg-black text-white px-4 py-2 rounded-lg text-center w-auto"
              >
                Contact Us
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}