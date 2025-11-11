import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import prashanthImg from "@/assets/prashanth.jpg";
import vrushabhImg from "@/assets/vrushabh.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-background to-card">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Bhuviona</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Born from the Sanskrit roots "Bhuvi" (Earth, foundation) and "Onā" (growth, expansion), 
              Bhuviona symbolizes the expansion of intelligence on Earth.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p className="text-lg leading-relaxed">
                It reflects the belief that human potential is limitless — and that technology, when guided by empathy and wisdom, can help it flourish.
              </p>
              <p className="text-lg leading-relaxed">
                Founded by visionaries who understand both the science of intelligence and the art of learning, Bhuviona stands at the intersection of AI innovation and human education. Guided by the principle of Expanding Intelligence, we create AI systems that learn, adapt, and evolve — just like the human mind.
              </p>
              <p className="text-lg leading-relaxed font-medium text-foreground">
                Our purpose is clear: To make every teacher extraordinary and every student unstoppable.
              </p>
              <p className="text-lg leading-relaxed">
                We envision a world where learning is deeply personal, powered by intelligent tools that understand emotions, context, and curiosity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-2 border-primary/20">
              <CardContent className="pt-8">
                <h2 className="text-3xl font-bold mb-6 text-primary">Vision</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  To make every teacher extraordinary and every student unstoppable — transforming education through intelligent, empathetic AI that amplifies human potential.
                </p>
                <p className="text-lg font-medium text-foreground mt-6">
                  Empowering teachers. Engaging students. Elevating learning.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardContent className="pt-8">
                <h2 className="text-3xl font-bold mb-6 text-accent">Mission</h2>
                <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                  At Bhuviona, we create intelligent AI ecosystems that learn, adapt, and inspire — helping educators teach smarter, students learn deeper, and institutions grow stronger.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Through advanced AI research, intuitive design, and human-centered innovation, we aim to empower teachers, engage students, and elevate education with scalable, ethical, and evolving technology.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">From the Founder's Desk</h2>
            <Card className="border-2 border-primary/20">
              <CardContent className="pt-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3">
                    <img
                      src={prashanthImg}
                      alt="Prashanth Kubsad"
                      className="rounded-lg w-full object-cover aspect-square"
                    />
                  </div>
                  <div className="md:w-2/3 space-y-4">
                    <p className="text-lg leading-relaxed text-muted-foreground italic">
                      "Every idea begins with a question. Mine was simple: What if intelligence could expand — not just compute?"
                    </p>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      As an engineer, educator, and eternal learner, I have always believed that technology should elevate humanity, not replace it. The idea of Bhuviona was born from this belief — that artificial intelligence must also carry authentic intelligence — one rooted in empathy, ethics, and continuous learning.
                    </p>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      In a world rushing toward automation, we at Bhuviona are building AI that understands purpose — tools that empower teachers to inspire more, and help students unlock their fullest potential. Our goal is not to make machines think like humans, but to make humans think more freely — with the right technology by their side.
                    </p>
                    <p className="text-base leading-relaxed font-medium text-foreground">
                      At Bhuviona, our journey is not just to build AI — it's to expand intelligence itself.
                    </p>
                    <p className="text-sm text-muted-foreground mt-6">
                      — Prashanth Kubsad, Founder & CEO, Bhuviona
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Leadership Team</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-8">
                <img
                  src={prashanthImg}
                  alt="Prashanth Kubsad"
                  className="rounded-lg w-full object-cover aspect-square mb-6"
                />
                <h3 className="text-2xl font-semibold mb-2">Prashanth Kubsad</h3>
                <p className="text-accent font-medium mb-4">Founder & CEO</p>
                <p className="text-sm text-muted-foreground">
                  Visionary leader dedicated to transforming education through authentic intelligence and human-centered innovation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-all duration-300">
              <CardContent className="pt-8">
                <img
                  src={vrushabhImg}
                  alt="Vrushabh Rajaghatta"
                  className="rounded-lg w-full object-cover aspect-square mb-6"
                />
                <h3 className="text-2xl font-semibold mb-2">Vrushabh Rajaghatta</h3>
                <p className="text-accent font-medium mb-4">Co-Founder & CTO</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Technologist driven by purpose, passionate about using AI to empower students and educators to achieve their fullest potential.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  "Technology is most powerful when it helps people realize their true potential."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
