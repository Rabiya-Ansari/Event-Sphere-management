import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const FloorPlan = () => {
  return (
    <AdminPageHeader
      title="Floor Plan"
      description="Manage expo floor plans and booth locations."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Floor plans will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default FloorPlan;