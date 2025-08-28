import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Building, Calendar } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Building,
      title: "Hospital",
      details: ["Maharaja Yashwant Rao Government Hospital", "Indore, Madhya Pradesh"]
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 731 2470000", "Emergency: +91 731 2470100"]
    },
    {
      icon: Mail,
      title: "Email",
      details: ["dr.shreyayadav@mygov.in", "cardiology@mygov.in"]
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 8:00 AM - 6:00 PM", "Emergency: 24/7"]
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Schedule a consultation or reach out for any cardiac health concerns. We're here to help you maintain a healthy heart.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Contact Information</h3>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="bg-gradient-card shadow-card-hover border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">{info.title}</h4>
                        <div className="space-y-1">
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-sm text-muted-foreground">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Location Card */}
            <Card className="bg-gradient-card shadow-card-hover border-0">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-trust-gold rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Hospital Location</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Maharaja Yashwant Rao Government Hospital<br />
                      M.Y. Hospital Road, Indore<br />
                      Madhya Pradesh - 452001
                    </p>
                    <Button variant="outline" size="sm">
                      <MapPin className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Appointment Booking */}
          <div className="bg-gradient-hero rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-semibold mb-6">Book an Appointment</h3>
            
            <div className="space-y-6">
              <p className="text-blue-100">
                Take the first step towards better cardiac health. Schedule a consultation with Dr. Shreya Yadav 
                for comprehensive cardiac evaluation and personalized treatment plans.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-blue-100">
                  <Calendar className="w-5 h-5 text-trust-gold" />
                  <span>Same-day appointments available</span>
                </div>
                <div className="flex items-center gap-3 text-blue-100">
                  <Clock className="w-5 h-5 text-trust-gold" />
                  <span>Average consultation: 30-45 minutes</span>
                </div>
                <div className="flex items-center gap-3 text-blue-100">
                  <Phone className="w-5 h-5 text-trust-gold" />
                  <span>24/7 emergency cardiac care</span>
                </div>
              </div>
              
              <div className="pt-4 space-y-3">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="w-full shadow-medical-hover"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Consultation
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full border-white text-white hover:bg-white hover:text-primary"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;