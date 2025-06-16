import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, BookOpen, Sparkles, Video, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import logoPath from "@assets/Main Logo.jpg";

const assessmentTools = [
  {
    name: "GRE Readiness Test",
    href: "/gre-readiness",
    icon: BookOpen,
    description: "Test your GRE preparedness"
  },
  {
    name: "Mock TOEFL iBT",
    href: "/mock-toefl", 
    icon: BookOpen,
    description: "Practice TOEFL test sections"
  },
  {
    name: "SOP & LoR Screening",
    href: "/sop-lor-screening",
    icon: Sparkles,
    description: "AI-powered document analysis"
  },
  {
    name: "Mock Visa Interview",
    href: "/mock-visa-interview",
    icon: Video,
    description: "Practice with visa experts"
  }
];

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const isActivePath = (path: string) => location === path;

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <img 
              src={logoPath} 
              alt="Foreign Jaoo Logo" 
              className="h-12 w-auto object-contain cursor-pointer hover:opacity-80 transition-opacity" 
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/">
              <Button 
                variant="ghost" 
                className={`font-medium ${isActivePath('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
              >
                Home
              </Button>
            </Link>

            {/* Assessment Tools Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                className="font-medium text-gray-700 hover:text-blue-600 flex items-center gap-1"
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setShowDropdown(false)}
              >
                Assessment Tools
                <ChevronDown className="w-4 h-4" />
              </Button>

              {showDropdown && (
                <div 
                  className="absolute top-full left-0 mt-1 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2"
                  onMouseEnter={() => setShowDropdown(true)}
                  onMouseLeave={() => setShowDropdown(false)}
                >
                  {assessmentTools.map((tool) => (
                    <Link key={tool.href} href={tool.href}>
                      <div className={`px-4 py-3 hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                        isActivePath(tool.href) ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                      }`}>
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <tool.icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{tool.name}</div>
                          <div className="text-sm text-gray-500">{tool.description}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Button 
              variant="ghost" 
              className="font-medium text-gray-700 hover:text-blue-600"
            >
              About
            </Button>

            <Button 
              variant="ghost" 
              className="font-medium text-gray-700 hover:text-blue-600"
            >
              Contact
            </Button>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button 
              asChild
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/mock-toefl">
                Start Assessment
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <Button 
                    variant="ghost" 
                    className={`w-full justify-start font-medium ${
                      isActivePath('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    Home
                  </Button>
                </Link>

                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between font-medium text-gray-700">
                      Assessment Tools
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-2 mt-2">
                    {assessmentTools.map((tool) => (
                      <Link key={tool.href} href={tool.href} onClick={() => setIsOpen(false)}>
                        <div className={`pl-4 py-2 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-3 ${
                          isActivePath(tool.href) ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                        }`}>
                          <tool.icon className="w-4 h-4" />
                          <div>
                            <div className="font-medium">{tool.name}</div>
                            <div className="text-xs text-gray-500">{tool.description}</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                <Link href="/about" onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start font-medium text-gray-700">
                    About
                  </Button>
                </Link>

                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start font-medium text-gray-700">
                    Contact
                  </Button>
                </Link>

                <div className="pt-4 border-t border-gray-200">
                  <Button 
                    asChild
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg"
                  >
                    <Link href="/mock-toefl" onClick={() => setIsOpen(false)}>
                      Start Assessment
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
