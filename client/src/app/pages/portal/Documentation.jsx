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

const docs = [
  {
    id: 1,
    title: "Creating & Publishing an Expo",
    category: "Expo Management",
    content:
      "Go to Expo Management, fill in the title, theme, date, and location, then click Create Expo. Set status to Active when ready for registrations.",
    updatedAt: "2026-12-18",
  },
  {
    id: 2,
    title: "Approving Exhibitor Applications",
    category: "Exhibitors",
    content:
      "Open the Applications queue, review company details and documents, then Approve or Reject. Assign an available booth from the Floor Plan.",
    updatedAt: "2026-12-19",
  },
  {
    id: 3,
    title: "Managing Booth Allocations",
    category: "Floor Plan",
    content:
      "Click any booth on the Floor Plan grid to update its zone, size, price, status, or assigned exhibitor.",
    updatedAt: "2026-12-20",
  },
  {
    id: 4,
    title: "Building Event Schedules",
    category: "Schedule",
    content:
      "Use the Schedule Builder to add time slots, assign speakers, topics, and halls. Changes update in real time for attendees.",
    updatedAt: "2026-12-21",
  },
];

const Documentation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Documentation</h1>
          <p className="text-sm text-muted-foreground">
            Access EventSphere documentation and guides.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>+ Add New Guide</Button>
      </div>

      {/* Add New Guide Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[500px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Add New Guide</h2>
                <p className="text-sm text-muted-foreground">
                  Publish a new documentation guide or FAQ for users.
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
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. How to Export Reports"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select defaultValue="General">
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Expo Management">
                      Expo Management
                    </SelectItem>
                    <SelectItem value="Exhibitors">Exhibitors</SelectItem>
                    <SelectItem value="Floor Plan">Floor Plan</SelectItem>
                    <SelectItem value="Schedule">Schedule</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="content">Content / Steps</Label>
                <Textarea
                  id="content"
                  rows={5}
                  placeholder="Write clear instructions or FAQ answer..."
                  required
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
                <Button type="submit">Publish Guide</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div>
        <Input
          placeholder="Search guides, topics, or FAQs..."
          className="max-w-sm"
        />
      </div>

      {/* Full-Width Guides List */}
      <div className="space-y-3">
        {docs.map((doc) => (
          <Card key={doc.id}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle className="text-base">{doc.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{doc.category}</Badge>
                    <span className="text-xs text-muted-foreground">
                      Updated {doc.updatedAt}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                >
                  Delete
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {doc.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Documentation;
