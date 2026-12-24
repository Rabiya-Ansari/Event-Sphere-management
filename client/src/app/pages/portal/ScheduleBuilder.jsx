import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const ScheduleBuilder = () => {
  return (
    <AdminPageHeader
      title="Schedule Builder"
      description="Create and manage expo schedules."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Expo schedules will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default ScheduleBuilder;