import logoPath from "@assets/ForeignJaooLogo_Final-05.jpg";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-center items-center">
        <div className="flex items-center">
          <div className="flex items-center justify-center">
            <img 
              src={logoPath} 
              alt="Foreign Jaoo Logo" 
              className="h-14 w-auto object-contain cursor-pointer" 
              onClick={() => window.location.href = '/'}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
