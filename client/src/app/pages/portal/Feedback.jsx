import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const initialFeedbacks = [
  {
    id: 1,
    name: "Ali Raza",
    role: "Attendee",
    type: "Suggestion",
    subject: "More seating near Main Stage",
    message: "The keynote session was packed. Adding extra chairs in Hall A would help.",
    status: "Open",
    date: "2026-12-20",
    reply: "",
  },
  {
    id: 2,
    name: "TechNova Solutions",
    role: "Exhibitor",
    type: "Issue",
    subject: "Wi-Fi speed at Booth A-101",
    message: "Internet connection drops frequently during live demos.",
    status: "In Review",
    date: "2026-12-21",
    reply: "IT team has been notified to check the Zone A router.",
  },
  {
    id: 3,
    name: "Sara Khan",
    role: "Attendee",
    type: "Feedback",
    subject: "Great event app experience",
    message: "Booking sessions and finding booth locations was super easy.",
    status: "Resolved",
    date: "2026-12-22",
    reply: "Thank you for your kind feedback!",
  },
];

const statusBadgeVariant = {
  Open: "destructive",
  "In Review": "secondary",
  Resolved: "default",
};

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState(initialFeedbacks);
  const [selected, setSelected] = useState(initialFeedbacks[0]);

  const handleSave = (e) => {
    e.preventDefault();
    setFeedbacks((prev) =>
      prev.map((item) => (item.id === selected.id ? selected : item))
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Feedback</h1>
        <p className="text-sm text-muted-foreground">
          Review feedback submitted by attendees and exhibitors.
        </p>
      </div>

      {/* Main Layout: Table (Left) + Response Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feedback Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Submitted Feedback</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feedbacks.map((item) => {
                  const isSelected = selected?.id === item.id;
                  return (
                    <TableRow
                      key={item.id}
                      className={isSelected ? "bg-muted/60" : ""}
                    >
                      <TableCell>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.role}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {item.subject}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {item.type}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant[item.status]}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelected(item)}
                        >
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Response Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Review & Reply</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="rounded-lg bg-muted p-3 space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{selected.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {selected.date}
                  </span>
                </div>
                <p className="font-medium">{selected.subject}</p>
                <p className="text-muted-foreground">{selected.message}</p>
              </div>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={selected.status}
                  onValueChange={(value) =>
                    setSelected((prev) => ({ ...prev, status: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Review">In Review</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reply">Admin Response</Label>
                <Textarea
                  id="reply"
                  rows={4}
                  placeholder="Write your response or resolution note..."
                  value={selected.reply}
                  onChange={(e) =>
                    setSelected((prev) => ({ ...prev, reply: e.target.value }))
                  }
                />
              </div>

              <Button type="submit" className="w-full">
                Save Response
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Feedback;