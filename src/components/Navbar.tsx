import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Accueil", href: "#accueil", route: false },
  { label: "À propos", href: "#apropos", route: false },
  { label: "Services", href: "#services", route: false },
  { label: "Projets", href: "/projets", route: true },
  { label: "Contact", href: "#contact", route: false },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-secondary">
      <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="text-xl md:text-2xl font-serif font-bold text-primary-foreground">
          Rewalk<span className="text-primary">Construct</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.route ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium text-secondary-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-secondary-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            )
          )}
          <Button size="sm" className="gap-2">
            <Phone className="w-4 h-4" />
            Appelez-nous
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-secondary-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary border-t border-secondary pb-4">
          {navLinks.map((link) =>
            link.route ? (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-6 py-3 text-secondary-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-6 py-3 text-secondary-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
