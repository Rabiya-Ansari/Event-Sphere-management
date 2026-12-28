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

const applications = [
  {
    id: 1,
    company: "Nexa Robotics",
    contact: "Kamran Ali",
    category: "AI & Automation",
    products: "Industrial robots, smart sensors",
    submittedAt: "2026-12-20",
    status: "Pending",
  },
  {
    id: 2,
    company: "SolarPeak Energy",
    contact: "Sadia Noor",
    category: "Renewable Energy",
    products: "Hybrid inverters, solar panels",
    submittedAt: "2026-12-21",
    status: "Pending",
  },
  {
    id: 3,
    company: "FinEdge Systems",
    contact: "Omar Farooq",
    category: "Fintech",
    products: "POS terminals, payment APIs",
    submittedAt: "2026-12-19",
    status: "Approved",
  },
  {
    id: 4,
    company: "QuickLogix",
    contact: "Tariq Mehmood",
    category: "Logistics",
    products: "Fleet tracking software",
    submittedAt: "2026-12-18",
    status: "Rejected",
  },
];

const statusBadgeVariant = {
  Pending: "secondary",
  Approved: "default",
  Rejected: "destructive",
};

const Applications = () => {
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Applications</h1>
          <p className="text-sm text-muted-foreground">
            Review and manage exhibitor applications.
          </p>
        </div>

        <Button onClick={() => setIsReviewOpen(true)}>
          Review Latest Application
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search company, contact, or category..."
          className="max-w-xs"
        />
        <Select>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Approved">Approved</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Full-Width Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Exhibitor Applications ({applications.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell>
                    <div className="font-medium">{app.company}</div>
                    <div className="text-xs text-muted-foreground">
                      {app.contact}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {app.category}
                  </TableCell>
                  <TableCell className="text-sm whitespace-nowrap">
                    {app.submittedAt}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant[app.status]}>
                      {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsReviewOpen(true)}
                    >
                      Review
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Review Application Modal Box */}
      {isReviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[480px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Review Application</h2>
                <p className="text-sm text-muted-foreground">
                  Approve or reject the application and assign a booth.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsReviewOpen(false)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <div className="rounded-lg bg-muted p-3 space-y-1 text-sm">
                <div className="font-semibold">Nexa Robotics</div>
                <div className="text-xs text-muted-foreground">
                  Contact: Kamran Ali • AI & Automation
                </div>
                <p className="text-muted-foreground pt-1">
                  Products: Industrial robots, smart sensors
                </p>
              </div>

              <div className="space-y-1.5">
                <Label>Decision</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select decision" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Approved">Approve</SelectItem>
                    <SelectItem value="Rejected">Reject</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="booth">Assign Booth</Label>
                <Input id="booth" placeholder="e.g. A-102" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes">Review Notes</Label>
                <Textarea
                  id="notes"
                  rows={3}
                  placeholder="Add notes or reason for rejection..."
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" className="flex-1">
                  Approve
                </Button>
                <Button type="button" variant="destructive" className="flex-1">
                  Reject
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Applications;
