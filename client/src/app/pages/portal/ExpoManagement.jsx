import React, { useEffect, useState } from "react";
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
import toast from "react-hot-toast";

const ExpoManagement = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expos, setExpos] = useState([]);
  const [editId, setEditid] = useState(null)
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    title: "",
    theme: "",
    startDate: "",
    endDate: "",
    status: "upcoming",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchExpos = async () => {
    try {
      const response = await axios.get("http://localhost:5000/expos");
      setExpos(response.data.expos);
    } catch (err) {
      console.error("Failed to fetch expos:", err);
      toast.error(response.data.message)
    }
  };

  useEffect(() => {
    fetchExpos();
  }, []);

 const handleSbmit = async (e) => {
  e.preventDefault();
  try {
    const response = editId
      ? await axios.patch(`http://localhost:5000/expos/${editId}`, formData)
      : await axios.post("http://localhost:5000/expos", formData);

    toast.success(response.data.message);

    setEditid(null);
    setFormData({
      title: "",
      theme: "",
      startDate: "",
      endDate: "",
      status: "upcoming",
      location: "",
      description: "",
    });
    setIsOpen(false);
    fetchExpos();
  } catch (error) {
    console.log(error);
    toast.error(error.response.data.message);
  }
};

  const handleEdit = (expo) => {
    setEditid(expo._id);
    setFormData({
      ...expo,
      startDate: expo.startDate?.slice(0, 10) || "",
      endDate: expo.endDate?.slice(0, 10) || "",
    });

    setIsOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:5000/expos/${id}`);
      toast.success(response.data.message);
      fetchExpos();
    } catch (error) {
      console.error(error);
      toast.error(error.response.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Expo Management</h1>
          <p className="text-sm text-muted-foreground">
            Create and manage your expos.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>+ Create Expo</Button>
      </div>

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

            <form onSubmit={handleSbmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Expo Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g. TechConnect Expo 2027"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="theme">Theme</Label>
                <Input
                  id="theme"
                  name="theme"
                  value={formData.theme}
                  onChange={handleChange}
                  required
                  placeholder="e.g. AI & Cloud Computing"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    name="startDate"
                    min={today}
                    type="date"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    name="endDate"
                    min={formData.startDate}
                    type="date"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, status: value }))
                  }
                >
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
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Karachi Expo Centre, Hall 1"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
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
              {expos.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-6 text-muted-foreground"
                  >
                    No expos found.
                  </TableCell>
                </TableRow>
              ) : (
                expos.map((expo) => (
                  <TableRow key={expo._id || expo.id}>
                    <TableCell>
                      <div className="font-medium">{expo.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {expo.theme}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      <div>{expo.startDate?.slice(0, 10)}</div>
                      <div className="text-xs text-muted-foreground">
                        to {expo.endDate?.slice(0, 10)}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
                      {expo.location}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize">
                        {expo.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2 whitespace-nowrap">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(expo)}>
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(expo._id)}>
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

export default ExpoManagement;
