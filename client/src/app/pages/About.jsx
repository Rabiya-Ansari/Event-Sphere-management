import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  CalendarCheck,
  LayoutGrid,
  Radio,
  ShieldCheck,
  Users,
  ArrowRight,
} from "lucide-react";

const roleHighlights = [
  {
    title: "For Organizers",
    icon: LayoutGrid,
    description:
      "Create and manage large-scale expos, allocate interactive booth floor plans, approve exhibitor applications, and track live analytics.",
  },
  {
    title: "For Exhibitors",
    icon: Building2,
    description:
      "Register company profiles, reserve preferred booth spaces on the floor plan, showcase products, and collaborate with organizers.",
  },
  {
    title: "For Attendees",
    icon: Users,
    description:
      "Explore event schedules, search exhibitors by category, bookmark sessions, and get real-time reminders and floor updates.",
  },
];

const corePillars = [
  {
    icon: Radio,
    label: "Real-Time Event Sync",
    detail: "Instant updates across schedules, booth allocations, and announcements.",
  },
  {
    icon: CalendarCheck,
    label: "Automated Workflows",
    detail: "Replaces manual registration and disjointed communication channels.",
  },
  {
    icon: ShieldCheck,
    label: "Role-Based & Secure",
    detail: "Encrypted data handling with dedicated portals for every participant.",
  },
];

const About = () => {
  return (
    <section id="about" className="w-full bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Header & Story */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <Badge variant="secondary" className="px-3 py-1 text-xs font-medium">
              About EventSphere Management
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Modernizing Large-Scale Expos and Trade Shows
            </h2>

            <p className="text-base leading-relaxed text-muted-foreground">
              Traditional expo management often suffers from manual registration
              systems, fragmented communication, and delayed event updates.{" "}
              <span className="font-medium text-foreground">
                EventSphere Management
              </span>{" "}
              bridges that gap with a unified digital ecosystem designed for
              seamless coordination across every stage of an event.
            </p>

            <p className="text-base leading-relaxed text-muted-foreground">
              Built for speed, reliability, and intuitive navigation, our
              platform connects organizers, exhibitors, and attendees in real
              time—turning complex trade shows into effortless experiences.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button className="gap-2">
                Explore Events <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline">Become an Exhibitor</Button>
            </div>
          </div>

          {/* Right Column: Key System Pillars */}
          <div className="space-y-4 lg:col-span-5">
            {corePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card
                  key={pillar.label}
                  className="border-border/60 bg-card/60 shadow-sm"
                >
                  <CardContent className="flex items-start gap-4 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-foreground">
                        {pillar.label}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {pillar.detail}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Bottom Grid: Three User Portals */}
        <div className="mt-16 border-t border-border pt-14">
          <div className="mb-8 text-center">
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              One Platform, Three Tailored Experiences
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Purpose-built tools for everyone involved in the expo lifecycle.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {roleHighlights.map((role) => {
              const Icon = role.icon;
              return (
                <Card
                  key={role.title}
                  className="border-border/60 bg-card transition-shadow hover:shadow-md"
                >
                  <CardHeader className="pb-3">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-muted">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <CardTitle className="text-lg">{role.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {role.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;