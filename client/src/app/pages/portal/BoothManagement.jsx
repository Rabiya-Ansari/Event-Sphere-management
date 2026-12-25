import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  { id: "B-201", zone: "Zone B", size: "20x20", price: 1500, status: "Occupied", exhibitor: "Apex Cloud" },
  { id: "B-202", zone: "Zone B", size: "10x10", price: 450, status: "Available", exhibitor: "" },
];

const statusBadgeVariant = {
  Available: "outline",
  Reserved: "secondary",
  Occupied: "default",
};

const BoothManagement = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Booth Management</h1>
        <p className="text-sm text-muted-foreground">
          Manage available and assigned expo booths.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search booth ID, zone, or exhibitor..."
          className="max-w-xs"
        />
        <Select>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="Reserved">Reserved</SelectItem>
            <SelectItem value="Occupied">Occupied</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Main Layout: Table (Left) + Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booths Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>All Booths ({booths.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booth ID</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Exhibitor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {booths.map((booth) => (
                  <TableRow key={booth.id}>
                    <TableCell className="font-medium">{booth.id}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {booth.zone}
                    </TableCell>
                    <TableCell className="text-sm">{booth.size} ft</TableCell>
                    <TableCell className="text-sm">${booth.price}</TableCell>
                    <TableCell className="text-sm">
                      {booth.exhibitor || (
                        <span className="text-muted-foreground">Unassigned</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusBadgeVariant[booth.status]}>
                        {booth.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2 whitespace-nowrap">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm">
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add / Edit Booth Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Add New Booth</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="id">Booth ID</Label>
                <Input id="id" placeholder="e.g. C-301" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="zone">Zone</Label>
                <Input id="zone" placeholder="e.g. Zone A" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="size">Size (ft)</Label>
                  <Input id="size" placeholder="10x10" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input id="price" type="number" placeholder="500" />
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
                <Input id="exhibitor" placeholder="Leave empty if available" />
              </div>

              <Button type="submit" className="w-full">
                Add Booth
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BoothManagement;