import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "forever",
      description: "Perfect for trying out VYON",
      features: [
        "Basic learning modules",
        "Limited AI assistance",
        "Community support",
        "Up to 5 students/classes",
        "Basic analytics",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Students",
      price: "₹299",
      period: "per month",
      description: "Ideal for individual learners",
      features: [
        "All Free features",
        "Unlimited AI-powered learning",
        "Personalized study plans",
        "Progress tracking & insights",
        "Priority support",
        "Offline access",
        "Certificate of completion",
      ],
      cta: "Start Learning",
      highlighted: true,
    },
    {
      name: "Teachers",
      price: "₹999",
      period: "per month",
      description: "Comprehensive tools for educators",
      features: [
        "All Student features",
        "Unlimited students",
        "Advanced analytics dashboard",
        "Custom content creation",
        "Assessment builder",
        "Student progress monitoring",
        "Dedicated account manager",
        "Integration support",
        "Early access to new features",
      ],
      cta: "Empower Teaching",
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-background to-card">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Choose Your Plan</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Flexible pricing designed for students, teachers, and institutions. 
              Start free and upgrade as you grow.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.highlighted
                    ? "border-4 border-accent shadow-2xl scale-105"
                    : "border-2 hover:border-primary transition-all duration-300"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pt-10">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl md:text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">/ {plan.period}</span>
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button
                      className={`w-full btn-glow ${
                        plan.highlighted ? "" : "variant-outline"
                      }`}
                      variant={plan.highlighted ? "default" : "outline"}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <Card className="border-2 border-primary/20 max-w-4xl mx-auto">
            <CardContent className="pt-8">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise Solutions</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Need custom features, dedicated support, or institution-wide deployment? 
                  We offer tailored solutions for educational institutions and organizations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button size="lg" className="btn-glow">
                      Contact Sales
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="btn-glow">
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Can I switch plans later?</h3>
                <p className="text-muted-foreground">
                  Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Is there a free trial for paid plans?</h3>
                <p className="text-muted-foreground">
                  We offer a 14-day free trial for both Student and Teacher plans. No credit card required to start.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground">
                  We accept all major credit cards, debit cards, UPI, and net banking for Indian customers.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Can I get a refund?</h3>
                <p className="text-muted-foreground">
                  Yes, we offer a 30-day money-back guarantee if you're not satisfied with our service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;