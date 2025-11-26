import { Card } from "@/components/ui/card";
import { GraduationCap, Calendar, Lightbulb, Globe } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const AboutSection = () => {
  const cards = [
    {
      icon: <GraduationCap className="w-8 h-8 text-accent" />,
      title: "التخصص",
      description: "إدارة أعمال - البكالوريوس",
    },
    {
      icon: <Calendar className="w-8 h-8 text-accent" />,
      title: "سنة التخرج",
      description: "2028",
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-accent" />,
      title: "الاهتمامات",
      description: "ريادة الأعمال، القيادة، تطوير الذات",
    },
    {
      icon: <Globe className="w-8 h-8 text-accent" />,
      title: "التطلعات",
      description: "العمل عن بُعد والتواصل الدولي",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
          من أنا
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 md:order-1 animate-fade-in">
            <p className="text-lg md:text-xl leading-relaxed mb-8 text-foreground">
              أنا رسل محمد خريجة إدارة أعمال لعام 2028. أطمح لترك بصمة في
              عالم الإدارة الحديثة من خلال تطوير فرق عمل فعالة، والتخطيط الذكي
              للمشاريع بما يحقق أهداف النمو والاستدامة.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cards.map((card, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card border-border hover:border-accent transition-smooth hover:glow-gold animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-4">{card.icon}</div>
                  <h3 className="text-lg font-bold mb-2 text-accent">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground">{card.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 animate-fade-in">
            <div className="relative">
              <div
                className="absolute inset-0 bg-accent/20 rounded-lg transform rotate-3"
                style={{ boxShadow: "var(--glow-gold)" }}
              />
              <img
                src={aboutImage}
                alt="رسل محمد"
                className="relative rounded-lg w-full shadow-2xl border-4 border-accent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
