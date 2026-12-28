import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ScrollExpandMedia from "./ScrollExpandMedia";

const Hero = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/hero-img.jpeg"
        bgImageSrc="/hero-img.jpeg"
        title="EventSphere Expos"
        date="2026 Edition"
        scrollToExpand="Scroll to Explore"
        textBlend={false}
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Discover &amp; Manage Large Scale Expos Seamlessly
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            EventSphere connects organizers, exhibitors, and attendees in one
            unified platform. Explore upcoming expos, reserve booths on
            interactive floor plans, and never miss a session.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/registerExhibitor"
              className="btn btn-primary px-6"
            >
              Register Your Company
            </Link>
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
};

export default Hero;
