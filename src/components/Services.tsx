import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Activity, Zap, Shield, Stethoscope, Clock } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: "Cardiac Surgery",
      description: "Advanced cardiac surgical procedures including bypass surgery, valve repair, and minimally invasive techniques.",
      features: ["Coronary Bypass", "Valve Replacement", "Minimally Invasive"]
    },
    {
      icon: Activity,
      title: "Interventional Cardiology",
      description: "Catheter-based treatments for heart conditions including angioplasty and stent placement.",
      features: ["Angioplasty", "Stent Placement", "Balloon Catheterization"]
    },
    {
      icon: Zap,
      title: "Emergency Cardiac Care",
      description: "24/7 emergency cardiac care for heart attacks, arrhythmias, and other cardiac emergencies.",
      features: ["Heart Attack Treatment", "Arrhythmia Care", "Emergency Surgery"]
    },
    {
      icon: Shield,
      title: "Preventive Cardiology",
      description: "Comprehensive cardiac health assessment and preventive care to maintain heart health.",
      features: ["Risk Assessment", "Lifestyle Counseling", "Regular Monitoring"]
    },
    {
      icon: Stethoscope,
      title: "Cardiac Consultation",
      description: "Detailed cardiac evaluations, second opinions, and treatment planning consultations.",
      features: ["Health Assessment", "Treatment Planning", "Follow-up Care"]
    },
    {
      icon: Clock,
      title: "Post-Operative Care",
      description: "Comprehensive post-surgical care and rehabilitation programs for optimal recovery.",
      features: ["Recovery Planning", "Rehabilitation", "Long-term Monitoring"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Specialized Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive cardiac care services delivered with precision, compassion, and the latest medical technology.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card shadow-card-hover hover:shadow-medical-hover transition-all duration-300 border-0"
            >
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-trust-gold rounded-full" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;