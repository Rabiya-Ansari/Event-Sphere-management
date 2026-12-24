import React from "react";

const CompanyProfile = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Company Profile</h1>
        <p className="text-sm text-gray-500">
          Manage your company information.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <p className="text-gray-500">
          Your company profile information will appear here.
        </p>
      </div>
    </div>
  );
};

export default CompanyProfile;
