import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const AdminSettings = () => {
  return (
    <AdminPageHeader
      title="Settings"
      description="Manage your admin account settings."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Admin settings will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default AdminSettings;