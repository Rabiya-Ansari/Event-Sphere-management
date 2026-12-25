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

const initialDocs = [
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

const emptyForm = {
  title: "",
  category: "General",
  content: "",
};

const Documentation = () => {
  const [docs, setDocs] = useState(initialDocs);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);

  const filteredDocs = docs.filter(
    (doc) =>
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.category.toLowerCase().includes(search.toLowerCase()) ||
      doc.content.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddDoc = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    const newDoc = {
      id: Date.now(),
      ...form,
      updatedAt: new Date().toISOString().split("T")[0],
    };

    setDocs((prev) => [newDoc, ...prev]);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    setDocs((prev) => prev.filter((doc) => doc.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Documentation</h1>
        <p className="text-sm text-muted-foreground">
          Access EventSphere documentation and guides.
        </p>
      </div>

      {/* Main Layout: Guides List (Left) + Add Guide Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Guides & Search */}
        <div className="lg:col-span-2 space-y-4">
          <Input
            placeholder="Search guides, topics, or FAQs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />

          <div className="space-y-3">
            {filteredDocs.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center text-sm text-muted-foreground">
                  No documentation found.
                </CardContent>
              </Card>
            ) : (
              filteredDocs.map((doc) => (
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
                        onClick={() => handleDelete(doc.id)}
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
              ))
            )}
          </div>
        </div>

        {/* Add Documentation Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Add New Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddDoc} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. How to Export Reports"
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Expo Management">Expo Management</SelectItem>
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
                  value={form.content}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, content: e.target.value }))
                  }
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Publish Guide
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Documentation;