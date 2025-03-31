import { Link } from "wouter";
import logoPath from "@assets/ForeignJaooLogo_Final-05.jpg";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center mb-4 md:mb-0">
          <div className="flex items-center">
            <img 
              src={logoPath} 
              alt="Foreign Jaoo Logo" 
              className="h-12 w-auto object-contain cursor-pointer" 
              onClick={() => window.location.href = '/'}
            />
          </div>
        </div>
        <nav className="flex items-center">
          <ul className="flex space-x-6">
            <li>
              <Link href="/">
                <span className="text-gray-700 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors cursor-pointer">
                  Home
                </span>
              </Link>
            </li>
            <li>
              <Link href="#">
                <span className="text-gray-700 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors cursor-pointer">
                  Services
                </span>
              </Link>
            </li>
            <li>
              <Link href="#">
                <span className="text-gray-700 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors cursor-pointer">
                  About
                </span>
              </Link>
            </li>
            <li>
              <Link href="#">
                <span className="text-gray-700 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors cursor-pointer">
                  Contact
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
