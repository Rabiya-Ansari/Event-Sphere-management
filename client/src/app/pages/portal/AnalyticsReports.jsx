import React from "react";
import AdminPageHeader from "./AdminPageHeader";

const AnalyticsReports = () => {
  return (
    <AdminPageHeader
      title="Analytics & Reports"
      description="View expo performance and management reports."
    >
      <div className="border rounded-xl p-6">
        <p className="text-muted-foreground">
          Analytics and reports will appear here.
        </p>
      </div>
    </AdminPageHeader>
  );
};

export default AnalyticsReports;