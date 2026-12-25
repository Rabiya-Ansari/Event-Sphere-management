import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Siddiqui",
    role: "Exhibitor • TechNova Solutions",
    quote:
      "Selecting our booth on the floor plan and managing product catalogs in one portal saved our team days of back-and-forth emails.",
  },
  {
    id: 2,
    name: "Sara Khan",
    role: "Attendee • Product Manager",
    quote:
      "Bookmarking sessions and finding exhibitors by category made navigating a huge trade show completely effortless.",
  },
  {
    id: 3,
    name: "Bilal Qureshi",
    role: "Exhibitor • Apex Cloud",
    quote:
      "Direct communication with the organizer team helped us get extra power outlets and setup confirmed within hours.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">
            What People Say
          </h2>
          <p className="text-muted-foreground">
            Feedback from exhibitors and attendees who experienced EventSphere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <Card key={item.id}>
              <CardContent className="pt-6 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="border-t pt-3">
                  <div className="font-semibold text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.role}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;