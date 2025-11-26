import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "رسل طالبة تمتلك روح القيادة والابتكار.",
      author: "د. منى الغامدي",
      role: "أستاذة إدارة الأعمال",
    },
    {
      quote: "عملت مع فريق بقيادتها وكان الأداء استثنائيًا.",
      author: "سارة محمد",
      role: "زميلة في مشروع التخرج",
    },
    {
      quote: "شخصية طموحة تسعى دائمًا للتميز والتطور.",
      author: "أحمد العلي",
      role: "مدير مشروع",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-20"
      style={{
        background: "linear-gradient(180deg, hsl(220 38% 12%), hsl(220 40% 8%))",
      }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">
          آراء الزملاء والأساتذة
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          ما يقوله الآخرون عن تجربة العمل معي
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-accent transition-smooth hover:glow-gold animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <Quote className="w-12 h-12 text-accent mb-4 opacity-50" />
              <p className="text-lg mb-6 text-foreground italic">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-accent/30 pt-4">
                <p className="font-bold text-accent">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
