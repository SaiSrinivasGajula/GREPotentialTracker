import { Link } from "wouter";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center mb-4 md:mb-0">
          <div className="h-12 w-40 bg-primary rounded flex items-center justify-center text-white font-bold">
            Foreign Jaoo
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/">
            <a className="text-primary hover:text-primary-dark font-medium">Home</a>
          </Link>
          <Link href="#">
            <a className="text-primary hover:text-primary-dark font-medium">Services</a>
          </Link>
          <Link href="#">
            <a className="text-primary hover:text-primary-dark font-medium">About</a>
          </Link>
          <Link href="#">
            <a className="text-primary hover:text-primary-dark font-medium">Contact</a>
          </Link>
        </div>
      </div>
    </header>
  );
}
