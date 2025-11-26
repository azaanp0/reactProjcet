import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "تم إرسال رسالتك بنجاح!",
      description: "سأتواصل معك في أقرب وقت ممكن.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const whatsappLink = `https://wa.me/967776310172?text=${encodeURIComponent(
    "مرحباً رسل، أود التواصل معك"
  )}`;

  return (
    <section
      id="contact"
      className="py-20"
      style={{
        background: "linear-gradient(135deg, hsl(217 91% 18%), hsl(220 40% 8%))",
      }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">
          تواصلي معي
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          دعنا نتواصل ونناقش الفرص المستقبلية
        </p>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card border-border animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6 mb-8">
              <div>
                <Input
                  placeholder="الاسم"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="bg-background border-border focus:border-accent"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="البريد الإلكتروني"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="bg-background border-border focus:border-accent"
                />
              </div>
              <div>
                <Textarea
                  placeholder="الرسالة"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="bg-background border-border focus:border-accent resize-none"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 animate-glow font-semibold"
              >
                إرسال الرسالة
              </Button>
            </form>

            <div className="border-t border-accent/30 pt-8">
              <h3 className="text-xl font-bold text-center mb-6 text-accent">
                أو تواصل معي مباشرة
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                  >
                    <MessageCircle className="ml-2" />
                    واتساب
                  </Button>
                </a>

                <a href="mailto:rusul@example.com" className="block">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                  >
                    <Mail className="ml-2" />
                    البريد
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
