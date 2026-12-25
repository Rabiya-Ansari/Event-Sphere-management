import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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

const attendees = [
  {
    id: 1,
    name: "Ali Raza",
    email: "ali.raza@example.com",
    expo: "TechConnect Expo 2027",
    ticketType: "VIP",
    registeredSessions: 4,
    status: "Checked In",
  },
  {
    id: 2,
    name: "Sara Khan",
    email: "sara.khan@example.com",
    expo: "TechConnect Expo 2027",
    ticketType: "General",
    registeredSessions: 2,
    status: "Registered",
  },
  {
    id: 3,
    name: "Usman Tariq",
    email: "usman.t@example.com",
    expo: "GreenEnergy Trade Show",
    ticketType: "General",
    registeredSessions: 3,
    status: "Checked In",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    email: "ayesha.m@example.com",
    expo: "Retail & E-Commerce Summit",
    ticketType: "Speaker Guest",
    registeredSessions: 5,
    status: "Cancelled",
  },
];

const statusBadgeVariant = {
  "Checked In": "default",
  Registered: "secondary",
  Cancelled: "destructive",
};

const Attendees = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Attendees</h1>
        <p className="text-sm text-muted-foreground">
          View and manage expo attendees.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search name, email, or expo..."
          className="max-w-xs"
        />
        <Select>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Checked In">Checked In</SelectItem>
            <SelectItem value="Registered">Registered</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Attendees Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Attendees ({attendees.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Attendee</TableHead>
                <TableHead>Expo</TableHead>
                <TableHead>Ticket Type</TableHead>
                <TableHead>Sessions</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendees.map((attendee) => (
                <TableRow key={attendee.id}>
                  <TableCell>
                    <div className="font-medium">{attendee.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {attendee.email}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {attendee.expo}
                  </TableCell>
                  <TableCell className="text-sm">
                    {attendee.ticketType}
                  </TableCell>
                  <TableCell className="text-sm">
                    {attendee.registeredSessions}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant[attendee.status]}>
                      {attendee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      View Details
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

export default Attendees;