import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Decisions", path: "/" },
    { name: "Outcome Engine", path: "/engine" },
    { name: "The Graph", path: "/graph" },
    { name: "Studio", path: "/studio" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-8 py-6",
        (isScrolled || isMenuOpen) ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link 
          to="/"
          className="text-3xl tracking-tight text-foreground cursor-pointer font-normal hover:opacity-80 transition-opacity" 
          style={{ fontFamily: "'Instrument Serif', serif" }}
          onClick={() => setIsMenuOpen(false)}
        >
          BeforeYou<sup className="text-[10px] ml-0.5 font-sans font-medium opacity-50">™</sup>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.path}
              className={cn(
                "text-[11px] uppercase tracking-[0.2em] font-bold transition-all hover:text-foreground",
                location.pathname === link.path ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link to="/early-access" className="hidden sm:inline-flex items-center gap-2 liquid-glass px-6 py-2.5 rounded-full border border-white/10 text-[11px] uppercase tracking-widest font-bold hover:scale-[1.02] transition-transform">
             Early Access
          </Link>
          <button 
            className="md:hidden text-foreground p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-2xl border-b border-white/5 p-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path}
                className={cn(
                  "text-lg uppercase tracking-[0.2em] font-bold transition-all",
                  location.pathname === link.path ? "text-foreground" : "text-muted-foreground"
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/early-access"
              className="mt-4 w-full py-4 rounded-xl bg-white text-background text-center text-xs uppercase tracking-widest font-black"
              onClick={() => setIsMenuOpen(false)}
            >
              Early Access
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
