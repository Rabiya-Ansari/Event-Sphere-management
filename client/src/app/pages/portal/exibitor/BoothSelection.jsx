import React from "react";

const BoothSelection = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Booth Selection</h1>
        <p className="text-sm text-gray-500">
          Choose and manage your expo booth.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <p className="text-gray-500">
          Available booth selections will appear here.
        </p>
      </div>
    </div>
  );
};

export default BoothSelection;