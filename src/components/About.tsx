import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, MapPin, Users, Clock } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-medical-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">About Dr. Shreya Yadav</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate cardiologist committed to delivering world-class cardiac care with the latest medical advances and a patient-centered approach.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">Professional Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              Dr. Shreya Yadav is a dedicated cardiologist specializing in cardiac surgery and interventional cardiology. 
              With over 2 years of intensive experience at one of Indore's premier government hospitals, she has 
              successfully performed numerous cardiac procedures and has been instrumental in saving countless lives.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Her expertise spans across coronary angioplasty, cardiac catheterization, and emergency cardiac care. 
              Dr. Yadav is known for her meticulous attention to detail and compassionate patient care approach.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Location</div>
                  <div className="text-sm text-muted-foreground">Indore, MP</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-trust-gold rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Experience</div>
                  <div className="text-sm text-muted-foreground">2+ Years</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid gap-6">
            <Card className="bg-gradient-card shadow-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold">Education</h4>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-medium">MBBS</div>
                    <div className="text-sm text-muted-foreground">Bachelor of Medicine, Bachelor of Surgery</div>
                  </div>
                  <div>
                    <div className="font-medium">MD Cardiology</div>
                    <div className="text-sm text-muted-foreground">Specialization in Cardiovascular Medicine</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card shadow-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-trust-gold rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold">Current Position</h4>
                </div>
                <div>
                  <div className="font-medium">Senior Cardiologist</div>
                  <div className="text-sm text-muted-foreground">Maharaja Yashwant Rao Government Hospital</div>
                  <div className="text-xs text-muted-foreground mt-1">Indore, Madhya Pradesh</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;