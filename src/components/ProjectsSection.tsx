import { Card } from "@/components/ui/card";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      image: project1,
      title: "ورشة تطوير المهارات القيادية",
      description: "مشاركة فعّالة في تطوير المهارات القيادية للطلاب",
      year: "2026",
    },
    {
      image: project2,
      title: "مؤتمر إدارة المشاريع",
      description: "حضور ومشاركة في مؤتمر إدارة المشاريع الحديثة",
      year: "2027",
    },
    {
      image: project3,
      title: "مشروع التخرج",
      description: "قيادة فريق مشروع التخرج بنجاح متميز",
      year: "2028",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">
          أعمال ومشاركات
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          مجموعة من المشاركات والإنجازات المميزة
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border hover:border-accent transition-smooth hover:scale-105 hover:glow-gold group animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end p-6">
                  <div className="text-accent font-bold text-lg">
                    {project.year}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-accent">
                  {project.title}
                </h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
