import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, hsl(217 91% 18%), hsl(220 40% 8%))",
      }}
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-8">
            <img
              src={heroImage}
              alt="رسل محمد"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto object-cover border-4 border-accent shadow-2xl animate-float"
              style={{ boxShadow: "var(--glow-gold)" }}
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
            مرحبًا، أنا{" "}
            <span className="text-gradient">رسل محمد</span>
          </h1>

          <div className="text-xl md:text-2xl mb-4 text-muted-foreground">
            <p className="mb-2">💼 خريجة إدارة أعمال – دفعة 2028</p>
            <p className="text-accent font-semibold">
              طموحي: بناء مستقبل إداري حديث وفعّال
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mt-12">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 animate-glow font-semibold"
              onClick={() => scrollToSection("about")}
            >
              من أنا
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold"
              onClick={() => scrollToSection("projects")}
            >
              أعمالي
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold"
              onClick={() => scrollToSection("contact")}
            >
              تواصلي معي
            </Button>
          </div>

          <div className="mt-16 animate-bounce">
            <ArrowDown className="w-8 h-8 mx-auto text-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
