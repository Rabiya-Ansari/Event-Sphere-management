import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const booths = [
  { id: "A-101", zone: "Zone A", size: "10x10", price: 500, status: "Occupied" },
  { id: "A-102", zone: "Zone A", size: "10x10", price: 500, status: "Available" },
  { id: "A-103", zone: "Zone A", size: "10x20", price: 900, status: "Reserved" },
  { id: "A-104", zone: "Zone A", size: "10x10", price: 500, status: "Available" },
  { id: "B-201", zone: "Zone B", size: "20x20", price: 1500, status: "Occupied" },
  { id: "B-202", zone: "Zone B", size: "10x10", price: 450, status: "Available" },
  { id: "B-203", zone: "Zone B", size: "10x10", price: 450, status: "Available" },
  { id: "B-204", zone: "Zone B", size: "10x20", price: 850, status: "Reserved" },
];

const statusStyles = {
  Available:
    "bg-emerald-50 border-emerald-400 text-emerald-700 hover:bg-emerald-100 cursor-pointer",
  Reserved: "bg-amber-50 border-amber-400 text-amber-700 opacity-80",
  Occupied: "bg-muted border-border text-muted-foreground opacity-60",
};

const BoothSelection = () => {
  const [selectedBooth, setSelectedBooth] = useState(null);

  return (
    <div className="space-y-6">
      {/* Header & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Booth Selection</h1>
          <p className="text-sm text-muted-foreground">
            Click on an available booth or use the button to reserve your space.
          </p>
        </div>

        <Button
          onClick={() =>
            setSelectedBooth(
              booths.find((b) => b.status === "Available") || booths[0]
            )
          }
        >
          + Reserve Booth
        </Button>
      </div>

      {/* Filters + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Select>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Zones" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Zones</SelectItem>
              <SelectItem value="zone-a">Zone A</SelectItem>
              <SelectItem value="zone-b">Zone B</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Sizes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sizes</SelectItem>
              <SelectItem value="10x10">10x10 ft</SelectItem>
              <SelectItem value="10x20">10x20 ft</SelectItem>
              <SelectItem value="20x20">20x20 ft</SelectItem>
            </SelectContent>
          </Select>
        </div>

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
            <span className="w-3 h-3 rounded-sm bg-muted-foreground/40 inline-block" />{" "}
            Occupied
          </span>
        </div>
      </div>

      {/* Full-Width Booth Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Available Booth Spaces</CardTitle>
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
                disabled={booth.status !== "Available"}
                onClick={() => setSelectedBooth(booth)}
                className={`border-2 rounded-xl p-4 text-left transition ${
                  statusStyles[booth.status]
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-base">{booth.id}</span>
                </div>
                <div className="text-xs opacity-80 mt-1">
                  {booth.zone} • {booth.size} ft
                </div>
                <div className="text-xs font-semibold mt-2">${booth.price}</div>
                <Badge variant="outline" className="mt-2 text-[10px]">
                  {booth.status}
                </Badge>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reservation Modal Box */}
      {selectedBooth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[500px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">
                  Reserve Booth {selectedBooth.id}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Complete the details below to confirm your booth reservation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooth(null)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <div className="rounded-lg bg-muted p-3 space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">
                    Booth {selectedBooth.id}
                  </span>
                  <Badge variant="secondary">{selectedBooth.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {selectedBooth.zone} • {selectedBooth.size} ft • $
                  {selectedBooth.price}
                </p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="products">Products / Services Showcased</Label>
                <Textarea
                  id="products"
                  rows={3}
                  placeholder="Describe the products or services you will showcase..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="staffCount">Number of Staff</Label>
                <Input id="staffCount" type="number" placeholder="e.g. 4" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="staffNames">Staff Names</Label>
                <Input id="staffNames" placeholder="e.g. Ali, Sara, Bilal" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="requirements">Special Requirements</Label>
                <Input
                  id="requirements"
                  placeholder="e.g. Extra power outlet, TV stand"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedBooth(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">Confirm Reservation</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoothSelection;
