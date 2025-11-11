import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Brain, Users, TrendingUp } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import logo from "@/assets/bhuviona-logo.png";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-background to-card">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto fade-in-up">
            <img src={logo} alt="Bhuviona Logo" className="h-32 w-auto mx-auto mb-8" />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
              Bhuviona
            </h1>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-8 text-accent">
              Expanding Intelligence
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
              Transforming education through intelligent, empathetic AI that amplifies human potential.
              <span className="block mt-4 font-medium text-foreground">
                Empowering teachers. Engaging students. Elevating learning.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" className="btn-glow text-lg px-8">
                  Explore VYON <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8 btn-glow">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Bhuviona?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We create intelligent AI ecosystems that learn, adapt, and inspire
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl">
              <CardContent className="pt-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Empower Teachers</h3>
                <p className="text-muted-foreground">
                  Intelligent tools that understand and amplify every educator's impact, making teaching more effective and rewarding.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl">
              <CardContent className="pt-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Brain className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Engage Students</h3>
                <p className="text-muted-foreground">
                  Personalized, adaptive learning journeys that inspire curiosity and unlock every student's fullest potential.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl">
              <CardContent className="pt-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Elevate Education</h3>
                <p className="text-muted-foreground">
                  Scalable, ethical, and evolving technology that helps institutions grow stronger and reach new heights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Mission</h2>
            <p className="text-xl leading-relaxed text-muted-foreground mb-6">
              At Bhuviona, we create intelligent AI ecosystems that learn, adapt, and inspire — helping educators teach smarter, students learn deeper, and institutions grow stronger.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Through advanced AI research, intuitive design, and human-centered innovation, we believe that human potential is limitless — and that technology, when guided by empathy and wisdom, can help it flourish.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Education?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join us in making every teacher extraordinary and every student unstoppable
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;