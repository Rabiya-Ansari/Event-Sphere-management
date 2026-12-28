import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const booths = [
  { id: "A-101", zone: "Zone A", size: "10x10", price: 500, status: "Occupied", exhibitor: "TechNova Solutions" },
  { id: "A-102", zone: "Zone A", size: "10x10", price: 500, status: "Available", exhibitor: "" },
  { id: "A-103", zone: "Zone A", size: "10x20", price: 900, status: "Reserved", exhibitor: "GreenByte Corp" },
  { id: "A-104", zone: "Zone A", size: "10x10", price: 500, status: "Available", exhibitor: "" },
  { id: "B-201", zone: "Zone B", size: "20x20", price: 1500, status: "Occupied", exhibitor: "Apex Cloud" },
  { id: "B-202", zone: "Zone B", size: "10x10", price: 450, status: "Available", exhibitor: "" },
  { id: "B-203", zone: "Zone B", size: "10x10", price: 450, status: "Available", exhibitor: "" },
  { id: "B-204", zone: "Zone B", size: "10x20", price: 850, status: "Reserved", exhibitor: "CyberShield AI" },
];

const statusStyles = {
  Available: "bg-emerald-50 border-emerald-400 text-emerald-700 hover:bg-emerald-100 cursor-pointer",
  Reserved: "bg-amber-50 border-amber-400 text-amber-700 hover:bg-amber-100 cursor-pointer",
  Occupied: "bg-blue-50 border-blue-400 text-blue-700 hover:bg-blue-100 cursor-pointer",
};

const FloorPlan = () => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Floor Plan</h1>
          <p className="text-sm text-muted-foreground">
            Manage expo floor plans and booth locations.
          </p>
        </div>

        <Button onClick={() => setIsAddOpen(true)}>+ Add Booth</Button>
      </div>

      {/* Top Legend */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" />{" "}
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" />{" "}
          Reserved
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-blue-400 inline-block" />{" "}
          Occupied
        </span>
      </div>

      {/* Full-Width Floor Grid */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4 text-center py-2 bg-muted rounded-lg text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Main Stage / Entrance
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {booths.map((booth) => (
              <button
                key={booth.id}
                type="button"
                onClick={() => setIsEditOpen(true)}
                className={`border-2 rounded-xl p-4 text-left transition ${
                  statusStyles[booth.status]
                }`}
              >
                <div className="font-bold text-base">{booth.id}</div>
                <div className="text-xs opacity-80 mt-1">{booth.size} ft</div>
                <div className="text-xs font-medium mt-2 truncate">
                  {booth.exhibitor || "Unassigned"}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Booth Modal Box */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[460px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Booth Details</h2>
                <p className="text-sm text-muted-foreground">
                  Update booth allocation, size, or status.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditOpen(false)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="zone">Zone</Label>
                <Input
                  id="zone"
                  type="text"
                  name="zone"
                  placeholder="e.g. Zone A"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="size">Size (ft)</Label>
                  <Input
                    id="size"
                    type="text"
                    name="size"
                    placeholder="10x10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    name="price"
                    placeholder="500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Reserved">Reserved</SelectItem>
                    <SelectItem value="Occupied">Occupied</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="exhibitor">Assigned Exhibitor</Label>
                <Input
                  id="exhibitor"
                  type="text"
                  name="exhibitor"
                  placeholder="Leave empty if available"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Booth Modal Box */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[460px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Add New Booth</h2>
                <p className="text-sm text-muted-foreground">
                  Create a new booth slot on the expo floor plan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="newBoothId">Booth ID</Label>
                <Input
                  id="newBoothId"
                  name="id"
                  placeholder="e.g. C-301"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="newZone">Zone</Label>
                <Input
                  id="newZone"
                  name="zone"
                  placeholder="e.g. Zone C"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="newSize">Size (ft)</Label>
                  <Input
                    id="newSize"
                    name="size"
                    placeholder="10x10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="newPrice">Price ($)</Label>
                  <Input
                    id="newPrice"
                    type="number"
                    name="price"
                    placeholder="500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Add Booth</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloorPlan;
