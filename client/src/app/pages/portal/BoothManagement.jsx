import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const BoothManagement = () => {
  return (
    <AdminPageHeader
      title="Booth Management"
      description="Manage available and assigned expo booths."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Booth management information will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default BoothManagement;