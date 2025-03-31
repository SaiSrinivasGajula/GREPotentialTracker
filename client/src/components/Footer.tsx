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
    <footer className="bg-gray-950 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between mb-12">
          <div className="mb-10 md:mb-0 md:w-1/3 pr-8">
            <div className="flex items-center mb-6">
              <img 
                src={logoPath} 
                alt="Foreign Jaoo Logo" 
                className="h-24 w-auto object-contain" 
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed font-['Poppins'] tracking-wide">
              Helping ambitious students achieve their study abroad dreams with personalized guidance and expert advice. Your journey to global education starts here.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:w-2/3">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white font-['Montserrat']">Company</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> Services</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> Success Stories</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white font-['Montserrat']">Support</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> FAQ</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> Resources</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> Contact Support</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center font-['Poppins'] font-medium tracking-wide"><Globe className="w-4 h-4 mr-2" /> Book a Consultation</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white font-['Montserrat']">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 mr-2 text-primary" />
                  <span className="font-['Poppins'] font-medium tracking-wide">info@foreignjaoo.com</span>
                </li>
                <li className="flex items-center text-gray-300">
                  <PhoneCall className="w-4 h-4 mr-2 text-primary" />
                  <span className="font-['Poppins'] font-medium tracking-wide">+1 (555) 123-4567</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 mb-4 md:mb-0 font-['Poppins']">
            &copy; {new Date().getFullYear()} Foreign Jaoo. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-['Poppins'] tracking-wide">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-['Poppins'] tracking-wide">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-['Poppins'] tracking-wide">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
