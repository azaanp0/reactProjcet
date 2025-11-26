import { Card } from "@/components/ui/card";
import {
  Target,
  Users,
  Briefcase,
  MessageCircle,
  Brain,
  TrendingUp,
} from "lucide-react";

const SkillsSection = () => {
  const skills = [
    {
      icon: <Target className="w-12 h-12 text-accent" />,
      title: "إدارة المشاريع",
      description: "تخطيط وتنفيذ المشاريع بكفاءة عالية",
    },
    {
      icon: <Users className="w-12 h-12 text-accent" />,
      title: "بناء فرق العمل",
      description: "قيادة وتحفيز الفرق لتحقيق الأهداف",
    },
    {
      icon: <Briefcase className="w-12 h-12 text-accent" />,
      title: "التخطيط الاستراتيجي",
      description: "وضع استراتيجيات فعالة للنمو",
    },
    {
      icon: <MessageCircle className="w-12 h-12 text-accent" />,
      title: "مهارات التواصل",
      description: "التواصل الفعال مع جميع الأطراف",
    },
    {
      icon: <Brain className="w-12 h-12 text-accent" />,
      title: "حل المشكلات",
      description: "تحليل المشكلات وإيجاد الحلول الإبداعية",
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-accent" />,
      title: "التطوير المستمر",
      description: "السعي الدائم للتعلم والنمو",
    },
  ];

  return (
    <section
      id="skills"
      className="py-20"
      style={{
        background: "linear-gradient(180deg, hsl(220 40% 8%), hsl(220 38% 12%))",
      }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">
          الطموحات والمهارات
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          المهارات التي تميزني في مجال إدارة الأعمال
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-accent transition-smooth hover:glow-gold hover:scale-105 group animate-fade-in text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-block group-hover:animate-float">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-accent">
                {skill.title}
              </h3>
              <p className="text-muted-foreground">{skill.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
