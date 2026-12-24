import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const Documentation = () => {
  return (
    <AdminPageHeader
      title="Documentation"
      description="Access EventSphere documentation and guides."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Documentation will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default Documentation;