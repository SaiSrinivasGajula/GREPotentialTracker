import logoPath from "@assets/Main Logo.jpg";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-1 flex justify-between items-center">
        <div className="flex-1"></div> {/* Spacer */}
        <div className="flex items-center justify-center">
          <img 
            src={logoPath} 
            alt="Foreign Jaoo Logo" 
            className="h-14 w-auto object-contain cursor-pointer" 
            onClick={() => window.location.href = '/'}
          />
        </div>
        <div className="flex-1"></div> {/* Spacer */}
      </div>
    </header>
  );
}
