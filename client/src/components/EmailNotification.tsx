import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Mail, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface EmailNotificationProps {
  status: "idle" | "sending" | "success" | "error";
  message?: string;
  onClose?: () => void;
  autoClose?: boolean;
  duration?: number;
}

export default function EmailNotification({ 
  status, 
  message, 
  onClose, 
  autoClose = true, 
  duration = 4000 
}: EmailNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (status !== "idle") {
      setIsVisible(true);
      
      if (autoClose && (status === "success" || status === "error")) {
        const timer = setTimeout(() => {
          setIsVisible(false);
          setTimeout(() => onClose?.(), 300);
        }, duration);
        
        return () => clearTimeout(timer);
      }
      
      // Auto-timeout for sending state after 30 seconds
      if (status === "sending") {
        const sendingTimeout = setTimeout(() => {
          setIsVisible(false);
          setTimeout(() => onClose?.(), 300);
        }, 30000);
        
        return () => clearTimeout(sendingTimeout);
      }
    } else {
      setIsVisible(false);
    }
  }, [status, autoClose, duration, onClose]);

  const getNotificationConfig = () => {
    switch (status) {
      case "sending":
        return {
          icon: Loader2,
          bgColor: "bg-blue-500",
          textColor: "text-white",
          title: "Sending Email...",
          description: message || "Your results are being sent to your email address.",
          iconProps: { className: "w-6 h-6 text-white animate-spin" }
        };
      case "success":
        return {
          icon: CheckCircle,
          bgColor: "bg-green-500",
          textColor: "text-white",
          title: "Email Sent Successfully!",
          description: message || "Your TOEFL results have been sent to your email address.",
          iconProps: { className: "w-6 h-6 text-white" }
        };
      case "error":
        return {
          icon: XCircle,
          bgColor: "bg-red-500",
          textColor: "text-white",
          title: "Email Failed",
          description: message || "Failed to send your results. Please try again.",
          iconProps: { className: "w-6 h-6 text-white" }
        };
      default:
        return null;
    }
  };

  const config = getNotificationConfig();
  if (!config || !isVisible) return null;

  const Icon = config.icon;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.95 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            opacity: { duration: 0.2 }
          }}
          className="fixed top-4 right-4 z-50 max-w-sm w-full"
        >
          <div className={`${config.bgColor} ${config.textColor} rounded-lg shadow-lg overflow-hidden`}>
            <div className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <Icon {...config.iconProps} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold">{config.title}</p>
                  <p className="text-sm opacity-90 mt-1">{config.description}</p>
                </div>
                {status !== "sending" && (
                  <button
                    onClick={() => {
                      setIsVisible(false);
                      setTimeout(() => onClose?.(), 300);
                    }}
                    className="flex-shrink-0 text-white/70 hover:text-white transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            
            {/* Progress bar for sending state */}
            {status === "sending" && (
              <div className="h-1 bg-black/20">
                <motion.div
                  className="h-full bg-white/30"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />
              </div>
            )}

            {/* Success animation */}
            {status === "success" && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-full h-full bg-white/20 rounded-lg" />
              </motion.div>
            )}
          </div>

          {/* Email icon animation for success */}
          {status === "success" && (
            <motion.div
              className="absolute -top-2 -right-2 bg-white rounded-full p-2 shadow-lg"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 25,
                delay: 0.3 
              }}
            >
              <Mail className="w-4 h-4 text-green-500" />
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}