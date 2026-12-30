import React, { useState, useEffect } from "react";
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
import axios from "axios";

const statusBadgeVariant = {
  available: "outline",
  reserved: "secondary",
};

const BoothManagement = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [booths, setBooths] = useState([]);
  const [expos, setExpos] = useState([]);

  const fetchBooths = async () => {
    try {
      const response = await axios.get("http://localhost:5000/booths");
      console.log("Booths:", response.data.booths);
      setBooths(response.data.booths || []);
    } catch (err) {
      console.error("Failed to fetch booths:", err);
    }
  };

  const fetchExpos = async () => {
    try {
      const response = await axios.get("http://localhost:5000/expos");
      setExpos(response.data.expos);
    } catch (err) {
      console.error("Failed to fetch expos:", err);
    }
  };

  useEffect(() => {
    fetchBooths();
    fetchExpos();
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Booth Management</h1>
          <p className="text-sm text-muted-foreground">
            Manage available and reserved expo booths.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>+ Add Booth</Button>
      </div>

      {/* Add New Booth Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[480px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Add New Booth</h2>
                <p className="text-sm text-muted-foreground">
                  Create a new booth space and assign it to an expo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="expo">
                  Expo <span className="text-destructive">*</span>
                </Label>
                <Select required>
                  <SelectTrigger id="expo">
                    <SelectValue placeholder="Select expo" />
                  </SelectTrigger>
                  <SelectContent>
                    {expos.map((expo) => (
                      <SelectItem key={expo._id} value={expo._id}>
                        {expo.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="boothNumber">Booth Number</Label>
                <Input
                  id="boothNumber"
                  name="boothNumber"
                  placeholder="e.g. C-301"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="size">Size (ft)</Label>
                  <Input id="size" name="size" placeholder="10x10" />
                </div>

                <div className="space-y-1.5">
                  <Label>Status</Label>
                  <Select defaultValue="available">
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="reserved">Reserved</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="assignedExhibitor">
                  Assigned Exhibitor (User ObjectId)
                </Label>
                <Input
                  id="assignedExhibitor"
                  name="assignedExhibitor"
                  placeholder="e.g. 65f1a9c2e4b0a12345678901"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Add Booth</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search booth number, expo, or exhibitor..."
          className="max-w-xs"
        />
        <Select>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="reserved">Reserved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Full-Width Booths Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Booths ({booths.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booth Number</TableHead>
                <TableHead>Expo</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Assigned Exhibitor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {booths.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-6 text-muted-foreground"
                  >
                    No booths found.
                  </TableCell>
                </TableRow>
              ) : (
                booths.map((booth) => (
                  <TableRow key={booth._id || booth.boothNumber}>
                    <TableCell className="font-medium">
                      {booth.boothNumber}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {booth.expo?.title || booth.expo || "N/A"}
                    </TableCell>
                    <TableCell className="text-sm">{booth.size} ft</TableCell>
                    <TableCell className="text-sm font-mono text-xs">
                      {booth.assignedExhibitor?.name ||
                        booth.assignedExhibitor?.companyName ||
                        booth.assignedExhibitor || (
                          <span className="font-sans text-sm text-muted-foreground">
                            Unassigned
                          </span>
                        )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={statusBadgeVariant[booth.status]}
                        className="capitalize"
                      >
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
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default BoothManagement;
