import React from "react";
import AdminPageHeader from "./AdminPageHeader";
import { Input } from "@/components/ui/input";

const AdminSearch = () => {
  return (
    <AdminPageHeader
      title="Search"
      description="Search for expos, exhibitors, applications, and attendees."
    >
      <div className="max-w-lg">
        <Input placeholder="Search EventSphere..." />
      </div>
    </AdminPageHeader>
  );
};

export default AdminSearch;