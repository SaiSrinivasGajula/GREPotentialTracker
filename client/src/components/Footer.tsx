import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Globe,
  Mail,
  PhoneCall
} from "lucide-react";
import logoPath from "@assets/ForeignJaooLogo_Final-03.jpg";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-8">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between mb-6">
          <div className="mb-6 md:mb-0 md:w-1/3 md:pr-4">
            <div className="flex items-center mb-4">
              <img 
                src={logoPath} 
                alt="Foreign Jaoo Logo" 
                className="h-16 w-auto object-contain" 
              />
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm">
              Helping ambitious students achieve their study abroad dreams with personalized guidance and expert advice.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-gray-800 p-1.5 rounded-full hover:bg-primary transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-1.5 rounded-full hover:bg-primary transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-1.5 rounded-full hover:bg-primary transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-1.5 rounded-full hover:bg-primary transition-colors duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:w-2/3">
            <div>
              <h3 className="font-display text-base font-semibold mb-3 text-white">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> Services</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> Success Stories</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display text-base font-semibold mb-3 text-white">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> FAQ</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> Resources</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> Contact Support</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center text-xs"><Globe className="w-3 h-3 mr-1" /> Book a Consultation</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-display text-base font-semibold mb-3 text-white">Contact</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-300">
                  <Mail className="w-3 h-3 mr-1 text-primary" />
                  <span className="text-xs">info@foreignjaoo.com</span>
                </li>
                <li className="flex items-center text-gray-300">
                  <PhoneCall className="w-3 h-3 mr-1 text-primary" />
                  <span className="text-xs">+1 (555) 123-4567</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-400 mb-2 md:mb-0">
            &copy; {new Date().getFullYear()} Foreign Jaoo. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors duration-200">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
