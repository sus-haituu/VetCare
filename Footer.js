import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/#services' },
    { name: 'Veterinarians', path: '/#veterinarians' },
    { name: 'Emergency Care', path: '/#emergency' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    'Pet Health Checkups',
    'Emergency Care',
    'Online Consultation',
    'Vaccinations',
    'Pet Nutrition',
    'Surgery Services',
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-primary-secondary border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-bg rounded-lg flex items-center justify-center">
                <span className="text-2xl">🐾</span>
              </div>
              <span className="text-2xl font-heading font-bold gradient-text">VetCare</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Premier veterinary care platform providing instant access to licensed vets, 
              emergency help, and trusted health resources — anytime, anywhere.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-primary-bg rounded-full flex items-center justify-center text-text-secondary hover:text-primary-accent hover:bg-primary-accent/10 transition-all duration-300"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-primary-accent transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-text-secondary text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Contact Us</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-accent mt-1 flex-shrink-0" />
                <span className="text-text-secondary text-sm">
                  123 Pet Care Avenue, Veterinary District, VC 12345
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-accent flex-shrink-0" />
                <a href="tel:+1234567890" className="text-text-secondary hover:text-primary-accent text-sm">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-accent flex-shrink-0" />
                <a href="mailto:info@vetcare.com" className="text-text-secondary hover:text-primary-accent text-sm">
                  info@vetcare.com
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-sm font-semibold text-text-primary mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-primary-bg border border-gray-700 rounded-l-full text-sm text-text-primary focus:outline-none focus:border-primary-accent"
                />
                <button className="px-6 py-2 gradient-bg text-white rounded-r-full hover:opacity-90 transition-opacity text-sm font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-secondary text-sm">
              © {currentYear} VetCare. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-text-secondary hover:text-primary-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-text-secondary hover:text-primary-accent transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-text-secondary hover:text-primary-accent transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
