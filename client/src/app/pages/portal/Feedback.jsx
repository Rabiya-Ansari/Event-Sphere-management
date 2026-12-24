import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const Feedback = () => {
  return (
    <AdminPageHeader
      title="Feedback"
      description="Review feedback submitted by attendees and exhibitors."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Feedback records will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default Feedback;