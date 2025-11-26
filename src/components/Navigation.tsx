import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled ? "bg-card/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="text-2xl font-bold text-gradient">رسل محمد</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-accent transition-smooth"
            >
              الرئيسية
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-accent transition-smooth"
            >
              من أنا
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-foreground hover:text-accent transition-smooth"
            >
              المهارات
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-foreground hover:text-accent transition-smooth"
            >
              الأعمال
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-accent transition-smooth"
            >
              تواصل معي
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-right text-foreground hover:text-accent transition-smooth py-2"
              >
                الرئيسية
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-right text-foreground hover:text-accent transition-smooth py-2"
              >
                من أنا
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-right text-foreground hover:text-accent transition-smooth py-2"
              >
                المهارات
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-right text-foreground hover:text-accent transition-smooth py-2"
              >
                الأعمال
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-right text-foreground hover:text-accent transition-smooth py-2"
              >
                تواصل معي
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
