import { Link } from 'wouter';
import { Facebook, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo & About */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-white">Mindware Systems</span>
            </div>
            <p className="text-gray-300 mb-4">
              Leading provider of comprehensive Insurance Software solutions for brokers and agencies.
            </p>
            <div className="flex space-x-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Column 2: Solutions */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/insurance-brokers-software">
                  <a className="text-gray-300 hover:text-white">Insurance Brokers Software</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Insurance App</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Insurance Agency IA Automation</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Insurance Company Software Development</a>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Careers</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Blog</a>
                </Link>
              </li>
              <li>
                <Link href="/#contact">
                  <a className="text-gray-300 hover:text-white">Contact</a>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 4: Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Case Studies</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Documentation</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Support</a>
                </Link>
              </li>
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-white">Webinars</a>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            <Link href="/">
              <a className="text-gray-300 hover:text-white text-sm">Privacy Policy</a>
            </Link>
            <Link href="/">
              <a className="text-gray-300 hover:text-white text-sm">Terms of Service</a>
            </Link>
            <Link href="/">
              <a className="text-gray-300 hover:text-white text-sm">Cookie Policy</a>
            </Link>
          </div>
          <p className="mt-8 md:mt-0 md:order-1 text-sm text-gray-300">
            &copy; {new Date().getFullYear()} Mindware Systems, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
