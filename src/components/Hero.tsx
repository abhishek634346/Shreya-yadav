import { Button } from "@/components/ui/button";
import { Heart, Stethoscope, Award } from "lucide-react";
import doctorPortrait from "@/assets/doctor-portrait.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
      <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-trust-gold/20 blur-2xl" />
      <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-secondary/30 blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-6">
            <div className="flex items-center gap-2 text-trust-gold font-medium">
              <Heart className="w-5 h-5" />
              <span>Cardiology Specialist</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Dr. Shreya
              <span className="block text-trust-gold">Yadav</span>
            </h1>
            
            <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
              Expert Cardiologist with 2+ years of surgical experience at Maharaja Yashwant Rao Government Hospital, Indore. 
              Dedicated to providing exceptional cardiac care with compassion and precision.
            </p>
            
            {/* Stats */}
            <div className="flex gap-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-trust-gold">2+</div>
                <div className="text-sm text-blue-100">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-trust-gold">50+</div>
                <div className="text-sm text-blue-100">Surgeries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-trust-gold">75%</div>
                <div className="text-sm text-blue-100">Success Rate</div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex gap-4 pt-6">
              <Button size="lg" variant="secondary" className="shadow-medical-hover">
                <Stethoscope className="w-4 h-4 mr-2" />
                Book Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                View Services
              </Button>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={doctorPortrait}
                // alt="Dr. Shreya Yadav - Cardiologist"
                className="w-full max-w-md mx-auto rounded-3xl shadow-medical-hover"
              />
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-trust-gold text-white p-4 rounded-2xl shadow-lg">
              <Award className="w-6 h-6" />
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white text-primary p-4 rounded-2xl shadow-lg">
              <Heart className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;