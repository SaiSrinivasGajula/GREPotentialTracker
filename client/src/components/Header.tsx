import { motion } from "framer-motion";
import foreignJaooLogoPath from "@assets/ForeignJaooLogo_Final-04.png";

export default function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative bg-white/95 backdrop-blur-lg border-b border-slate-200/50 shadow-sm"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-transparent to-indigo-50/50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-12 h-12 bg-white rounded-xl shadow-md p-2 flex items-center justify-center">
              <img 
                src={foreignJaooLogoPath} 
                alt="Foreign Jaoo" 
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Foreign Jaoo</h1>
              <p className="text-sm text-slate-600 font-medium">GRE Assessment</p>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-2 text-slate-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium">Secure & Confidential</span>
            </div>
            
            <div className="text-right">
              <div className="text-sm font-semibold text-slate-900">Free Assessment</div>
              <div className="text-xs text-slate-600">No Registration Required</div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}