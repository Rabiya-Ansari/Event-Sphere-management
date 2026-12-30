import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CtaSection = () => {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center space-y-6">
        <h2 className="text-3xl font-bold tracking-tight max-w-2xl mx-auto">
          Ready to Join Your Next Big Expo?
        </h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto">
          Whether you want to showcase your brand or attend industry-leading
          sessions, create your free EventSphere account today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="secondary"
            size="lg"
             nativeButton={false}
            render={<Link to="/registerAttendee" />}
          >
            Register as Attendee
          </Button>
          <Button
            variant="outline"
            size="lg"
             nativeButton={false}
            className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            render={<Link to="/registerExhibitor" />}
          >
            Become an Exhibitor
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
