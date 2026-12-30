import React, { useState, useEffect } from "react";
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
import axios from "axios";

const statusBadgeVariant = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
};

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);

  const fetchApplications = async () => {
    try {
      const response = await axios.get("http://localhost:5000/applications");
      console.log("Applications:", response.data.applications);
      setApplications(response.data.applications);
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const filteredApplications = applications.filter((app) => {
    const company = app.exhibitor?.companyName || app.exhibitor?.name || "";
    const contact = app.exhibitor?.name || app.exhibitor?.email || "";
    const category = app.exhibitor?.category || app.expo?.title || "";
    const status = app.status || "";

    const matchesSearch =
      company.toLowerCase().includes(search.toLowerCase()) ||
      contact.toLowerCase().includes(search.toLowerCase()) ||
      category.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const handleOpenReview = (app) => {
    setSelectedApp(app);
    setIsReviewOpen(true);
  };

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

        {applications.length > 0 && (
          <Button onClick={() => handleOpenReview(applications[0])}>
            Review Latest Application
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search company, contact, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Full-Width Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Exhibitor Applications ({filteredApplications.length})
          </CardTitle>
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
              {filteredApplications.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No applications found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredApplications.map((app) => (
                  <TableRow key={app._id || app.id}>
                    <TableCell>
                      <div className="font-medium">
                        {app.exhibitor?.companyName ||
                          app.exhibitor?.name ||
                          "N/A"}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {app.exhibitor?.name || app.exhibitor?.email || ""}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {app.exhibitor?.category || app.expo?.title || "N/A"}
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {app.createdAt?.slice(0, 10) || "N/A"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          statusBadgeVariant[app.status?.toLowerCase()] ||
                          "secondary"
                        }
                        className="capitalize"
                      >
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenReview(app)}
                      >
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Review Application Modal Box */}
      {isReviewOpen && selectedApp && (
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

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="rounded-lg bg-muted p-3 space-y-1 text-sm">
                <div className="font-semibold">
                  {selectedApp.exhibitor?.companyName ||
                    selectedApp.exhibitor?.name ||
                    "Applicant"}
                </div>
                <div className="text-xs text-muted-foreground">
                  Contact: {selectedApp.exhibitor?.name || "N/A"} •{" "}
                  {selectedApp.exhibitor?.category ||
                    selectedApp.expo?.title ||
                    "N/A"}
                </div>
                {selectedApp.exhibitor?.description && (
                  <p className="text-muted-foreground pt-1">
                    {selectedApp.exhibitor.description}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Decision</Label>
                <Select defaultValue={selectedApp.status}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select decision" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approve</SelectItem>
                    <SelectItem value="rejected">Reject</SelectItem>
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
                  defaultValue={selectedApp.rejectionReason || ""}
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
