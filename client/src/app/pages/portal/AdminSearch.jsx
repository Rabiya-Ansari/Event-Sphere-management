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

const results = [
  {
    id: 1,
    name: "TechConnect Expo 2027",
    type: "Expo",
    details: "Karachi Expo Centre, Hall 1 • 2027-02-15",
    status: "Upcoming",
  },
  {
    id: 2,
    name: "TechNova Solutions",
    type: "Exhibitor",
    details: "AI & Software • Booth A-101",
    status: "Active",
  },
  {
    id: 3,
    name: "Nexa Robotics",
    type: "Application",
    details: "Kamran Ali • AI & Automation",
    status: "Pending",
  },
  {
    id: 4,
    name: "Ali Raza",
    type: "Attendee",
    details: "ali.raza@example.com • VIP Ticket",
    status: "Checked In",
  },
];

const statusBadgeVariant = {
  Upcoming: "secondary",
  Active: "default",
  Pending: "secondary",
  "Checked In": "default",
};

const AdminSearch = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Search</h1>
        <p className="text-sm text-muted-foreground">
          Search for expos, exhibitors, applications, and attendees.
        </p>
      </div>

      {/* Search Form */}
      <Card>
        <CardContent className="p-4">
          <form className="flex flex-wrap items-center gap-3">
            <Input
              placeholder="Search EventSphere..."
              className="flex-1 min-w-[220px]"
            />
            <Select>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="expo">Expos</SelectItem>
                <SelectItem value="exhibitor">Exhibitors</SelectItem>
                <SelectItem value="application">Applications</SelectItem>
                <SelectItem value="attendee">Attendees</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit">Search</Button>
          </form>
        </CardContent>
      </Card>

      {/* Search Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Search Results ({results.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.type}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {item.details}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant[item.status]}>
                      {item.status}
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

export default AdminSearch;