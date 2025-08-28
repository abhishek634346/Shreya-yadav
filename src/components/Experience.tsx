import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Building, Award } from "lucide-react";

const Experience = () => {
  const timeline = [
    {
      year: "2023 - Present",
      title: "Senior Cardiologist",
      organization: "Maharaja Yashwant Rao Government Hospital",
      location: "Indore, Madhya Pradesh",
      description: "Leading cardiac surgery department, performing complex cardiac procedures and emergency interventions.",
      achievements: [
        "Performed 10+ successful cardiac surgeries",
        "Reduced post-operative complications by 15%",
        "Introduced minimally invasive techniques"
      ]
    },
    {
      year: "2021 - 2022",
      title: "Junior Cardiologist",
      organization: "Maharaja Yashwant Rao Government Hospital",
      location: "Indore, Madhya Pradesh",
      description: "Specialized training in interventional cardiology and cardiac surgery under senior consultants.",
      achievements: [
        "Completed 20+ supervised surgeries",
        "Published research on cardiac interventions",
        "Received excellence award for patient care"
      ]
    },
    {
      year: "2019 - 2021",
      title: "Medical Residency",
      organization: "Government Medical College",
      location: "Indore, Madhya Pradesh",
      description: "Comprehensive training in internal medicine with focus on cardiovascular diseases.",
      achievements: [
        "Top 5% in residency program",
        "Research fellowship in cardiac imaging",
        "Presented at national cardiology conference"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-medical-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Professional Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey of dedication, continuous learning, and commitment to excellence in cardiac care.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-primary/20 hidden md:block" />
            
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <Card key={index} className="relative bg-gradient-card shadow-card-hover border-0">
                  {/* Timeline dot */}
                  <div className="absolute -left-2 top-8 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block" />
                  
                  <CardContent className="p-8 ml-0 md:ml-8">
                    <div className="grid lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 text-trust-gold font-semibold mb-2">
                          <Calendar className="w-4 h-4" />
                          {item.year}
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                          <Building className="w-4 h-4" />
                          <span className="text-sm">{item.organization}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{item.location}</span>
                        </div>
                      </div>
                      
                      <div className="lg:col-span-2 space-y-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                        
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <Award className="w-4 h-4 text-trust-gold" />
                            <span className="font-medium text-foreground">Key Achievements</span>
                          </div>
                          <div className="space-y-2">
                            {item.achievements.map((achievement, achievementIndex) => (
                              <div key={achievementIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;