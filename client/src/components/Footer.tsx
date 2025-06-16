import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ExternalLink, Heart } from "lucide-react";
import foreignJaooLogoPath from "@assets/ForeignJaooLogo_Final-04.png";

export default function Footer() {
  return (
    <footer className="relative bg-slate-900 text-white">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl p-2 flex items-center justify-center">
                <img 
                  src={foreignJaooLogoPath} 
                  alt="Foreign Jaoo" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">Foreign Jaoo</h3>
                <p className="text-slate-400 text-sm">Study Abroad Experts</p>
              </div>
            </div>
            
            <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
              Empowering students worldwide to achieve their dreams of studying abroad. 
              From GRE preparation to university applications, we're your trusted partner 
              in international education.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Heart className="h-4 w-4 text-red-400" />
                <span>Trusted by 15,000+ students</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-sm">hello@foreignjaoo.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="h-4 w-4 text-red-400" />
                <span className="text-sm">Global Offices</span>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {[
                "GRE Preparation",
                "University Applications",
                "Visa Assistance",
                "Study Abroad Consulting",
                "Scholarship Guidance"
              ].map((service, index) => (
                <li key={service}>
                  <motion.a
                    href="#"
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group"
                    whileHover={{ x: 4 }}
                  >
                    <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-slate-700"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 Foreign Jaoo. All rights reserved. Helping dreams take flight.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                Support
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}