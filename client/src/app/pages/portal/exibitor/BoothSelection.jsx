import React from "react";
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
  Available: "bg-emerald-50 border-emerald-400 text-emerald-700 hover:bg-emerald-100",
  Reserved: "bg-amber-50 border-amber-400 text-amber-700 opacity-80",
  Occupied: "bg-muted border-border text-muted-foreground opacity-60",
};

const BoothSelection = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Booth Selection</h1>
        <p className="text-sm text-muted-foreground">
          Choose and manage your expo booth.
        </p>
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

      {/* Main Layout: Available Booths Grid (Left) + Reservation Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booth Grid */}
        <Card className="lg:col-span-2">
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
                  <div className="text-xs font-semibold mt-2">
                    ${booth.price}
                  </div>
                  <Badge variant="outline" className="mt-2 text-[10px]">
                    {booth.status}
                  </Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reserve & Manage Booth Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Reserve Booth A-102</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="rounded-lg bg-muted p-3 space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Booth A-102</span>
                  <Badge variant="secondary">Available</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Zone A • 10x10 ft • $500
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
                <Input
                  id="staffNames"
                  placeholder="e.g. Ali, Sara, Bilal"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="requirements">Special Requirements</Label>
                <Input
                  id="requirements"
                  placeholder="e.g. Extra power outlet, TV stand"
                />
              </div>

              <Button type="submit" className="w-full">
                Confirm Reservation
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BoothSelection;