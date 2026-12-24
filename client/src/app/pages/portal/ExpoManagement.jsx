import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const ExpoManagement = () => {
  return (
    <AdminPageHeader
      title="Expo Management"
      description="Create and manage your expos."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Your expo management information will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default ExpoManagement;