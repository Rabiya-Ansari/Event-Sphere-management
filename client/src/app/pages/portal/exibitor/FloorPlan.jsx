import React from "react";

const FloorPlan = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Floor Plan</h1>
        <p className="text-sm text-gray-500">
          View the expo floor plan and booth locations.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <p className="text-gray-500">
          The expo floor plan will appear here.
        </p>
      </div>
    </div>
  );
};

export default FloorPlan;
