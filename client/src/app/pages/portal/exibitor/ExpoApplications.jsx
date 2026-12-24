import React from "react";

const ExpoApplications = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Expo Applications</h1>
        <p className="text-sm text-gray-500">
          View and manage your expo applications.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <p className="text-gray-500">
          Your submitted expo applications will appear here.
        </p>
      </div>
    </div>
  );
};

export default ExpoApplications;
