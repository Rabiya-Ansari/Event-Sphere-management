import React, { useState, useEffect } from "react";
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
import axios from "axios";

const statusBadgeVariant = {
  "checked in": "default",
  registered: "secondary",
  cancelled: "destructive",
};

const Attendees = () => {
  const [attendees, setAttendees] = useState([]);

  const fetchAttendees = async () => {
    try {
      const response = await axios.get("http://localhost:5000/attendees");
      console.log(response.data.attendees);
      setAttendees(response.data.attendees);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAttendees();
  }, []);

  return (
    <div className="space-y-6">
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
              {attendees.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No attendees found.
                  </TableCell>
                </TableRow>
              ) : (
                attendees.map((attendee) => {
                  const name =
                    attendee.attendee?.name ||
                    attendee.user?.name ||
                    attendee.name ||
                    "N/A";
                  const email =
                    attendee.attendee?.email ||
                    attendee.user?.email ||
                    attendee.email ||
                    "";
                  const expo =
                    attendee.expo?.title ||
                    attendee.expoTitle ||
                    attendee.expo ||
                    "N/A";
                  const status = attendee.status || "Registered";

                  return (
                    <TableRow key={attendee._id || attendee.id}>
                      <TableCell>
                        <div className="font-medium">{name}</div>
                        <div className="text-xs text-muted-foreground">
                          {email}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {expo}
                      </TableCell>
                      <TableCell className="text-sm">
                        {attendee.ticketType || "General"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {attendee.registeredSessions ?? 0}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            statusBadgeVariant[status.toLowerCase()] ||
                            "secondary"
                          }
                          className="capitalize"
                        >
                          {status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Attendees;
