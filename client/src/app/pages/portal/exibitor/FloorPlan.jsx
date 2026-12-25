import React from "react";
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
  { id: "A-101", zone: "Zone A", size: "10x10", status: "Yours", exhibitor: "Your Company" },
  { id: "A-102", zone: "Zone A", size: "10x10", status: "Available", exhibitor: "" },
  { id: "A-103", zone: "Zone A", size: "10x20", status: "Reserved", exhibitor: "GreenByte Corp" },
  { id: "A-104", zone: "Zone A", size: "10x10", status: "Available", exhibitor: "" },
  { id: "B-201", zone: "Zone B", size: "20x20", status: "Occupied", exhibitor: "Apex Cloud" },
  { id: "B-202", zone: "Zone B", size: "10x10", status: "Available", exhibitor: "" },
  { id: "B-203", zone: "Zone B", size: "10x10", status: "Available", exhibitor: "" },
  { id: "B-204", zone: "Zone B", size: "10x20", status: "Reserved", exhibitor: "CyberShield AI" },
];

const statusStyles = {
  Yours: "bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-500/20",
  Available: "bg-emerald-50 border-emerald-400 text-emerald-700 hover:bg-emerald-100",
  Reserved: "bg-amber-50 border-amber-400 text-amber-700",
  Occupied: "bg-muted border-border text-muted-foreground",
};

const FloorPlan = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Floor Plan</h1>
        <p className="text-sm text-muted-foreground">
          View the expo floor plan and booth locations.
        </p>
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

      {/* Main Layout: Floor Grid (Left) + Selected Booth Info (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Floor Plan Grid */}
        <Card className="lg:col-span-2">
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

        {/* Selected Booth Details Card */}
        <Card className="h-fit">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Booth A-101</CardTitle>
              <Badge>Your Booth</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Zone</span>
                <span className="font-medium">Zone A</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Size</span>
                <span className="font-medium">10x10 ft</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Assigned To</span>
                <span className="font-medium">Your Company</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-muted-foreground">Neighbors</span>
                <span className="font-medium">A-102, A-103</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button className="w-full">Manage Booth Details</Button>
              <Button variant="outline" className="w-full">
                Message Neighboring Exhibitors
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FloorPlan;