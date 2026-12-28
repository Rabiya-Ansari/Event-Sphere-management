import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const applications = [
  {
    id: 1,
    expo: "TechConnect Expo 2027",
    boothPreference: "Zone A (10x10)",
    submittedAt: "2026-12-18",
    assignedBooth: "A-101",
    status: "Approved",
  },
  {
    id: 2,
    expo: "GreenEnergy Trade Show",
    boothPreference: "Zone B (10x20)",
    submittedAt: "2026-12-20",
    assignedBooth: "—",
    status: "Pending",
  },
  {
    id: 3,
    expo: "Retail & E-Commerce Summit",
    boothPreference: "Zone C (10x10)",
    submittedAt: "2026-12-15",
    assignedBooth: "—",
    status: "Rejected",
  },
];

const statusBadgeVariant = {
  Approved: "default",
  Pending: "secondary",
  Rejected: "destructive",
};

const ExpoApplications = () => {
  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Expo Applications
          </h1>
          <p className="text-sm text-muted-foreground">
            View your submitted applications and apply for upcoming expos.
          </p>
        </div>

        {/* Create / Apply Modal Trigger */}
        <Dialog>
          <DialogTrigger asChild>
            <Button>+ Apply for Expo</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Apply for an Expo</DialogTitle>
              <DialogDescription>
                Submit a new participation request to the organizers.
              </DialogDescription>
            </DialogHeader>

            <form className="space-y-4 mt-2">
              <div className="space-y-1.5">
                <Label>Select Expo</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an expo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="techconnect">
                      TechConnect Expo 2027
                    </SelectItem>
                    <SelectItem value="greenenergy">
                      GreenEnergy Trade Show
                    </SelectItem>
                    <SelectItem value="retail">
                      Retail & E-Commerce Summit
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Preferred Booth Size / Zone</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a-10x10">Zone A — 10x10 ft</SelectItem>
                    <SelectItem value="a-10x20">Zone A — 10x20 ft</SelectItem>
                    <SelectItem value="b-10x10">Zone B — 10x10 ft</SelectItem>
                    <SelectItem value="b-20x20">Zone B — 20x20 ft</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="products">Products / Services to Showcase</Label>
                <Textarea
                  id="products"
                  rows={3}
                  placeholder="Briefly describe what you will showcase..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="documents">Supporting Document</Label>
                <Input id="documents" type="file" />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="submit" className="w-full">
                  Submit Application
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Full-Width Submitted Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Submitted Applications ({applications.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Expo Event</TableHead>
                <TableHead>Booth Preference</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Assigned Booth</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-medium">{app.expo}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {app.boothPreference}
                  </TableCell>
                  <TableCell className="text-sm whitespace-nowrap">
                    {app.submittedAt}
                  </TableCell>
                  <TableCell className="text-sm font-medium">
                    {app.assignedBooth}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant[app.status]}>
                      {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpoApplications;
