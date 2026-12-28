import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const booths = [
  { id: "A-101", zone: "Zone A", size: "10x10", status: "Yours", exhibitor: "Your Company", neighbors: "A-102, A-103" },
  { id: "A-102", zone: "Zone A", size: "10x10", status: "Available", exhibitor: "", neighbors: "A-101, A-103" },
  { id: "A-103", zone: "Zone A", size: "10x20", status: "Reserved", exhibitor: "GreenByte Corp", neighbors: "A-101, A-104" },
  { id: "A-104", zone: "Zone A", size: "10x10", status: "Available", exhibitor: "", neighbors: "A-103, B-201" },
  { id: "B-201", zone: "Zone B", size: "20x20", status: "Occupied", exhibitor: "Apex Cloud", neighbors: "B-202, B-203" },
  { id: "B-202", zone: "Zone B", size: "10x10", status: "Available", exhibitor: "", neighbors: "B-201, B-203" },
  { id: "B-203", zone: "Zone B", size: "10x10", status: "Available", exhibitor: "", neighbors: "B-202, B-204" },
  { id: "B-204", zone: "Zone B", size: "10x20", status: "Reserved", exhibitor: "CyberShield AI", neighbors: "B-203" },
];

const statusStyles = {
  Yours: "bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-500/20 cursor-pointer",
  Available: "bg-emerald-50 border-emerald-400 text-emerald-700 hover:bg-emerald-100 cursor-pointer",
  Reserved: "bg-amber-50 border-amber-400 text-amber-700 hover:bg-amber-100 cursor-pointer",
  Occupied: "bg-muted border-border text-muted-foreground hover:bg-muted/80 cursor-pointer",
};

const FloorPlan = () => {
  const [selectedBooth, setSelectedBooth] = useState(null);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Floor Plan</h1>
          <p className="text-sm text-muted-foreground">
            Click on any booth to view its details and neighbors.
          </p>
        </div>

        <Button
          onClick={() =>
            setSelectedBooth(
              booths.find((b) => b.status === "Yours") || booths[0]
            )
          }
        >
          View My Booth
        </Button>
      </div>

      {/* Filters + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Select>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="TechConnect Expo 2027" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="techconnect">TechConnect Expo 2027</SelectItem>
            <SelectItem value="greenenergy">GreenEnergy Trade Show</SelectItem>
            <SelectItem value="retail">Retail & E-Commerce Summit</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-blue-500 inline-block" /> Your Booth
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" /> Reserved
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-muted-foreground/40 inline-block" /> Occupied
          </span>
        </div>
      </div>

      {/* Full-Width Floor Plan Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Hall 1 Layout</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 text-center py-2 bg-muted rounded-lg text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Main Stage / Entrance
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {booths.map((booth) => (
              <button
                key={booth.id}
                type="button"
                onClick={() => setSelectedBooth(booth)}
                className={`border-2 rounded-xl p-4 text-left transition ${
                  statusStyles[booth.status]
                }`}
              >
                <div className="font-bold text-base">{booth.id}</div>
                <div className="text-xs opacity-80 mt-1">
                  {booth.zone} • {booth.size} ft
                </div>
                <div className="text-xs font-medium mt-2 truncate">
                  {booth.exhibitor || "Open"}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Booth Details Modal Box */}
      {selectedBooth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[450px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-semibold">
                  Booth {selectedBooth.id}
                </h2>
                <Badge
                  variant={
                    selectedBooth.status === "Yours" ? "default" : "secondary"
                  }
                >
                  {selectedBooth.status === "Yours"
                    ? "Your Booth"
                    : selectedBooth.status}
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooth(null)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Zone</span>
                <span className="font-medium">{selectedBooth.zone}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Size</span>
                <span className="font-medium">{selectedBooth.size} ft</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Assigned To</span>
                <span className="font-medium">
                  {selectedBooth.exhibitor || "Open / Unassigned"}
                </span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-muted-foreground">Neighbors</span>
                <span className="font-medium">{selectedBooth.neighbors}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-5">
              {selectedBooth.status === "Yours" && (
                <>
                  <Button className="w-full">Manage Booth Details</Button>
                  <Button variant="outline" className="w-full">
                    Message Neighboring Exhibitors
                  </Button>
                </>
              )}
              {selectedBooth.status === "Available" && (
                <Button className="w-full">Request This Booth</Button>
              )}
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setSelectedBooth(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloorPlan;
