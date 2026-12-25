import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { label: "Expos Hosted", value: "50+" },
  { label: "Verified Exhibitors", value: "1,200+" },
  { label: "Registered Attendees", value: "25,000+" },
  { label: "Partner Cities", value: "12" },
];

const features = [
  {
    title: "For Organizers",
    description:
      "Create expos, allocate booths on interactive floor plans, build schedules, and track real-time analytics from one dashboard.",
  },
  {
    title: "For Exhibitors",
    description:
      "Apply online, reserve preferred booths, upload company profiles and catalogs, and connect with organizers and neighboring brands.",
  },
  {
    title: "For Attendees",
    description:
      "Discover upcoming expos, search exhibitors by category, bookmark sessions, and get real-time schedule updates.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 space-y-14">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight">
            Why Choose EventSphere?
          </h2>
          <p className="text-muted-foreground">
            Traditional expos rely on manual registrations and scattered
            communication. EventSphere brings organizers, exhibitors, and
            attendees together in one seamless platform.
          </p>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item) => (
            <Card key={item.label} className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold tracking-tight">
                  {item.value}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {item.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Role-based Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;