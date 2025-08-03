import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Menu, ChevronDown, X } from 'lucide-react';

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsMenuOpen, setSolutionsMenuOpen] = useState(false);
  const isMobile = useMobile();
  const [location] = useLocation();
  
  // Close mobile menu on route change or if screen size changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location, isMobile]);

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <a className="flex items-center">
                <span className="text-primary font-heading font-bold text-xl">Mindware Systems</span>
              </a>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/">
              <a className={`${isActive('/') ? 'text-primary border-b-2 border-primary' : 'text-gray-700 hover:text-primary'} px-1 pt-1 font-medium`}>
                Home
              </a>
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-primary px-1 pt-1 font-medium flex items-center">
                Solutions
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-1" role="menu" aria-orientation="vertical">
                  <Link href="/insurance-brokers-software">
                    <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Insurance Brokers Software</a>
                  </Link>
                  <Link href="/">
                    <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Insurance App</a>
                  </Link>
                  <Link href="/">
                    <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Insurance Agency IA Automation</a>
                  </Link>
                </div>
              </div>
            </div>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-primary px-1 pt-1 font-medium"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('benefits')}
              className="text-gray-700 hover:text-primary px-1 pt-1 font-medium"
            >
              Resources
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-primary px-1 pt-1 font-medium"
            >
              Contact
            </button>
          </nav>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="ml-8 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark transition-all"
            >
              Request Demo
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-4">
          <div className="flex flex-col space-y-3">
            <Link href="/">
              <a className="text-primary font-medium block">Home</a>
            </Link>
            <div>
              <button 
                className="text-gray-700 font-medium flex justify-between w-full items-center"
                onClick={() => setSolutionsMenuOpen(!solutionsMenuOpen)}
              >
                Solutions
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${solutionsMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {solutionsMenuOpen && (
                <div className="pl-4 pt-2 space-y-2">
                  <Link href="/insurance-brokers-software">
                    <a className="block text-gray-700">Insurance Brokers Software</a>
                  </Link>
                  <Link href="/">
                    <a className="block text-gray-700">Insurance App</a>
                  </Link>
                  <Link href="/">
                    <a className="block text-gray-700">Insurance Agency IA Automation</a>
                  </Link>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                scrollToSection('about');
                setMobileMenuOpen(false);
              }}
              className="text-gray-700 font-medium block w-full text-left"
            >
              About Us
            </button>
            <button
              onClick={() => {
                scrollToSection('benefits');
                setMobileMenuOpen(false);
              }}
              className="text-gray-700 font-medium block w-full text-left"
            >
              Resources
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setMobileMenuOpen(false);
              }}
              className="text-gray-700 font-medium block w-full text-left"
            >
              Contact
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark transition-all w-full text-center"
            >
              Request Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
