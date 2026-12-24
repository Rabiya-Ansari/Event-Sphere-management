import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const AdminHelp = () => {
  return (
    <AdminPageHeader
      title="Get Help"
      description="Find assistance and support for EventSphere."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Help and support information will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default AdminHelp;