import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

const ExpoManagement = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Expo Management</h1>
          <p className="text-sm text-muted-foreground">
            Create and manage your expos.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>+ Create Expo</Button>
      </div>

      {/* Create New Expo Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[500px] max-h-[90vh] overflow-y-auto rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Create New Expo</h2>
                <p className="text-sm text-muted-foreground">
                  Fill in the details below to schedule a new expo event.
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

            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Expo Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. TechConnect Expo 2027"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="theme">Theme</Label>
                <Input
                  id="theme"
                  name="theme"
                  placeholder="e.g. AI & Cloud Computing"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input id="startDate" name="startDate" type="date" />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input id="endDate" name="endDate" type="date" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upcoming">Upcoming</SelectItem>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g. Karachi Expo Centre, Hall 1"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="Brief overview of the expo..."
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
                <Button type="submit">Create Expo</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Full-Width Expos Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Expos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Expo Title</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Sample Static Row */}
              <TableRow>
                <TableCell>
                  <div className="font-medium">TechConnect Expo 2027</div>
                  <div className="text-xs text-muted-foreground">
                    AI & Cloud Computing
                  </div>
                </TableCell>
                <TableCell className="text-sm whitespace-nowrap">
                  <div>2027-02-15</div>
                  <div className="text-xs text-muted-foreground">
                    to 2027-02-18
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
                  Karachi Expo Centre, Hall 1
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">Upcoming</Badge>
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
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpoManagement;
