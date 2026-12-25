import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div
      className="hero min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url(/hero-img.jpeg)",
      }}
    >
      <div className="hero-overlay bg-black/60"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-2xl">
          <h1 className="mb-5 text-4xl md:text-5xl font-bold leading-tight">
            Discover &amp; Manage Large-Scale Expos Seamlessly
          </h1>
          <p className="mb-8 text-base md:text-lg text-neutral-content/90">
            EventSphere connects organizers, exhibitors, and attendees in one
            unified platform. Explore upcoming expos, reserve booths on
            interactive floor plans, and never miss a session.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/registerAttendee" className="btn btn-primary">
              Register Now
            </Link>
            <Link
              to="/registerExhibitor"
              className="btn btn-outline text-neutral-content border-neutral-content/60 hover:bg-neutral-content hover:text-neutral"
            >
              Register Your Company
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;