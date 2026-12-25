import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Sign up as an Exhibitor or Attendee in seconds with secure role-based access.",
  },
  {
    step: "02",
    title: "Book Booths or Sessions",
    description:
      "Exhibitors can reserve booths on the floor plan while attendees bookmark sessions and workshops.",
  },
  {
    step: "03",
    title: "Attend & Connect",
    description:
      "Receive real-time schedule updates, message exhibitors directly, and make the most of every expo.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
          <p className="text-muted-foreground">
            Get started with EventSphere in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item) => (
            <Card key={item.step}>
              <CardHeader className="pb-2">
                <span className="text-3xl font-bold text-primary/40">
                  {item.step}
                </span>
                <CardTitle className="text-lg pt-1">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;