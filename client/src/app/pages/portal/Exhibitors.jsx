import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const Exhibitors = () => {
  return (
    <AdminPageHeader
      title="Exhibitors"
      description="View and manage registered exhibitors."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Exhibitor records will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default Exhibitors;