import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const Applications = () => {
  return (
    <AdminPageHeader
      title="Applications"
      description="Review and manage exhibitor applications."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Application records will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default Applications;