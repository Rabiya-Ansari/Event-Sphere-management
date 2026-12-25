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

const initialExpos = [
  {
    id: 1,
    title: "TechConnect Expo 2027",
    theme: "AI & Cloud Computing",
    date: "2027-02-15",
    location: "Karachi Expo Centre, Hall 1",
    status: "Upcoming",
    description: "Annual technology expo bringing startups and enterprise leaders together.",
  },
  {
    id: 2,
    title: "GreenEnergy Trade Show",
    theme: "Renewable Energy",
    date: "2027-03-10",
    location: "Lahore International Expo",
    status: "Active",
    description: "Showcasing solar, wind, and sustainable power innovations.",
  },
  {
    id: 3,
    title: "Retail & E-Commerce Summit",
    theme: "Digital Commerce",
    date: "2026-11-20",
    location: "Islamabad Convention Centre",
    status: "Completed",
    description: "Networking and product demos for retail brands and logistics partners.",
  },
];

const emptyForm = {
  id: null,
  title: "",
  theme: "",
  date: "",
  location: "",
  status: "Upcoming",
  description: "",
};

const statusBadgeVariant = {
  Upcoming: "secondary",
  Active: "default",
  Completed: "outline",
};

const ExpoManagement = () => {
  const [expos, setExpos] = useState(initialExpos);
  const [form, setForm] = useState(emptyForm);
  const isEditing = form.id !== null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date || !form.location.trim()) return;

    if (isEditing) {
      setExpos((prev) =>
        prev.map((expo) => (expo.id === form.id ? form : expo))
      );
    } else {
      setExpos((prev) => [...prev, { ...form, id: Date.now() }]);
    }

    setForm(emptyForm);
  };

  const handleEdit = (expo) => {
    setForm(expo);
  };

  const handleDelete = (id) => {
    setExpos((prev) => prev.filter((expo) => expo.id !== id));
    if (form.id === id) setForm(emptyForm);
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Expo Management</h1>
        <p className="text-sm text-muted-foreground">
          Create and manage your expos.
        </p>
      </div>

      {/* Main Layout: Table (Left) + Create/Edit Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expos Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>All Expos</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Expo Title</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expos.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground py-8"
                    >
                      No expos found. Create one using the form.
                    </TableCell>
                  </TableRow>
                ) : (
                  expos.map((expo) => (
                    <TableRow
                      key={expo.id}
                      className={form.id === expo.id ? "bg-muted/60" : ""}
                    >
                      <TableCell>
                        <div className="font-medium">{expo.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {expo.theme}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm whitespace-nowrap">
                        {expo.date}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
                        {expo.location}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant[expo.status]}>
                          {expo.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-2 whitespace-nowrap">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(expo)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(expo.id)}
                        >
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

        {/* Create / Edit Expo Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{isEditing ? "Edit Expo" : "Create New Expo"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Expo Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. TechConnect Expo 2027"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="theme">Theme</Label>
                <Input
                  id="theme"
                  name="theme"
                  placeholder="e.g. AI & Cloud Computing"
                  value={form.theme}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Status</Label>
                  <Select
                    value={form.status}
                    onValueChange={(value) =>
                      setForm((prev) => ({ ...prev, status: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Upcoming">Upcoming</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g. Karachi Expo Centre, Hall 1"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="Brief overview of the expo..."
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  {isEditing ? "Update Expo" : "Create Expo"}
                </Button>
                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setForm(emptyForm)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExpoManagement;