import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const initialBooths = [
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
  Available: "bg-emerald-50 border-emerald-400 text-emerald-700 hover:bg-emerald-100",
  Reserved: "bg-amber-50 border-amber-400 text-amber-700 hover:bg-amber-100",
  Occupied: "bg-blue-50 border-blue-400 text-blue-700 hover:bg-blue-100",
};

const FloorPlan = () => {
  const [booths, setBooths] = useState(initialBooths);
  const [selectedBooth, setSelectedBooth] = useState(initialBooths[0]);
  const [newBoothId, setNewBoothId] = useState("");

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setSelectedBooth((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setBooths((prev) =>
      prev.map((booth) => (booth.id === selectedBooth.id ? selectedBooth : booth))
    );
  };

  const handleAddBooth = (e) => {
    e.preventDefault();
    const id = newBoothId.trim().toUpperCase();
    if (!id || booths.some((b) => b.id === id)) return;

    const newBooth = {
      id,
      zone: "Zone C",
      size: "10x10",
      price: 500,
      status: "Available",
      exhibitor: "",
    };

    setBooths((prev) => [...prev, newBooth]);
    setSelectedBooth(newBooth);
    setNewBoothId("");
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Floor Plan</h1>
        <p className="text-sm text-muted-foreground">
          Manage expo floor plans and booth locations.
        </p>
      </div>

      {/* Top Legend + Quick Add Booth */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" /> Reserved
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-blue-400 inline-block" /> Occupied
          </span>
        </div>

        <form onSubmit={handleAddBooth} className="flex items-center gap-2">
          <Input
            type="text"
            placeholder="New Booth ID (e.g. C-301)"
            value={newBoothId}
            onChange={(e) => setNewBoothId(e.target.value)}
            className="w-52"
          />
          <Button type="submit">+ Add Booth</Button>
        </form>
      </div>

      {/* Main Layout: Interactive Grid (Left) + Edit Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Floor Grid */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="mb-4 text-center py-2 bg-muted rounded-lg text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Main Stage / Entrance
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {booths.map((booth) => {
                const isSelected = selectedBooth?.id === booth.id;
                return (
                  <button
                    key={booth.id}
                    type="button"
                    onClick={() => setSelectedBooth(booth)}
                    className={`border-2 rounded-xl p-4 text-left transition ${
                      statusStyles[booth.status]
                    } ${isSelected ? "ring-2 ring-primary ring-offset-2" : ""}`}
                  >
                    <div className="font-bold text-base">{booth.id}</div>
                    <div className="text-xs opacity-80 mt-1">{booth.size} ft</div>
                    <div className="text-xs font-medium mt-2 truncate">
                      {booth.exhibitor || "Unassigned"}
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Selected Booth Details Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Booth {selectedBooth.id} Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="zone">Zone</Label>
                <Input
                  id="zone"
                  type="text"
                  name="zone"
                  value={selectedBooth.zone}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="size">Size (ft)</Label>
                  <Input
                    id="size"
                    type="text"
                    name="size"
                    value={selectedBooth.size}
                    onChange={handleFieldChange}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    name="price"
                    value={selectedBooth.price}
                    onChange={handleFieldChange}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={selectedBooth.status}
                  onValueChange={(value) =>
                    setSelectedBooth((prev) => ({ ...prev, status: value }))
                  }
                >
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
                  value={selectedBooth.exhibitor}
                  onChange={handleFieldChange}
                />
              </div>

              <Button type="submit" className="w-full">
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FloorPlan;