import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, BookOpen, Sparkles, Video, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import logoPath from "@assets/Main Logo.jpg";

const sideMenuTools = [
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

  const isActivePath = (path: string) => location === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-1 flex justify-between items-center">
        <div className="flex-1"></div> {/* Spacer */}
        <div className="flex items-center justify-center">
          <Link href="/">
            <img 
              src={logoPath} 
              alt="Foreign Jaoo Logo" 
              className="h-14 w-auto object-contain cursor-pointer" 
            />
          </Link>
        </div>
        
        {/* Side Menu Trigger */}
        <div className="flex-1 flex justify-end">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            
            <SheetContent side="right" className="w-80 bg-white">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 mb-8">
                  <img 
                    src={logoPath} 
                    alt="Foreign Jaoo Logo" 
                    className="h-10 w-auto object-contain" 
                  />
                  <div>
                    <h2 className="font-display text-lg font-semibold text-gray-900">Assessment Tools</h2>
                    <p className="text-sm text-gray-500">Study abroad preparation</p>
                  </div>
                </div>

                <div className="space-y-2 flex-1">
                  <Link href="/" onClick={() => setIsOpen(false)}>
                    <div className={`p-4 rounded-lg transition-colors flex items-center gap-3 ${
                      isActivePath('/') ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                    }`}>
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">GRE Readiness Test</div>
                        <div className="text-sm text-gray-500">5-minute assessment</div>
                      </div>
                    </div>
                  </Link>

                  <Separator className="my-4" />

                  {sideMenuTools.map((tool) => (
                    <Link key={tool.href} href={tool.href} onClick={() => setIsOpen(false)}>
                      <div className={`p-4 rounded-lg transition-colors flex items-center gap-3 ${
                        isActivePath(tool.href) ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                      }`}>
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <tool.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{tool.name}</div>
                          <div className="text-sm text-gray-500">{tool.description}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="pt-6 border-t border-gray-200 space-y-3">
                  <Link href="/admin" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full justify-start">
                      Admin Dashboard
                    </Button>
                  </Link>
                  
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start text-gray-600"
                    onClick={() => setIsOpen(false)}
                  >
                    About Foreign Jaoo
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start text-gray-600"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact Support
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
