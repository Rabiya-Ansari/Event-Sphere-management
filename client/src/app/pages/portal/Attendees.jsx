import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const Attendees = () => {
  return (
    <AdminPageHeader
      title="Attendees"
      description="View and manage expo attendees."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Attendee records will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default Attendees;