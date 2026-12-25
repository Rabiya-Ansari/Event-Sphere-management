import React, { useState } from "react";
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

const initialExhibitors = [
  {
    id: 1,
    company: "TechNova Solutions",
    category: "AI & Software",
    contactPerson: "Ahmed Siddiqui",
    email: "ahmed@technova.pk",
    booth: "A-101",
    status: "Active",
  },
  {
    id: 2,
    company: "GreenByte Corp",
    category: "Renewable Energy",
    contactPerson: "Hina Malik",
    email: "hina@greenbyte.com",
    booth: "A-103",
    status: "Active",
  },
  {
    id: 3,
    company: "Apex Cloud",
    category: "Cloud Infrastructure",
    contactPerson: "Bilal Qureshi",
    email: "bilal@apexcloud.io",
    booth: "B-201",
    status: "Active",
  },
  {
    id: 4,
    company: "CyberShield AI",
    category: "Cybersecurity",
    contactPerson: "Zainab Tariq",
    email: "zainab@cybershield.ai",
    booth: "B-204",
    status: "Inactive",
  },
];

const statusBadgeVariant = {
  Active: "default",
  Inactive: "secondary",
};

const Exhibitors = () => {
  const [exhibitors, setExhibitors] = useState(initialExhibitors);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredExhibitors = exhibitors.filter((item) => {
    const matchesSearch =
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.booth.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleToggleStatus = (id) => {
    setExhibitors((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" }
          : item
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Exhibitors</h1>
        <p className="text-sm text-muted-foreground">
          View and manage registered exhibitors.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          placeholder="Search company, category, or booth..."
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
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Exhibitors Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Exhibitors ({filteredExhibitors.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Booth</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExhibitors.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center text-muted-foreground py-8"
                  >
                    No exhibitors found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredExhibitors.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.company}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {item.category}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{item.contactPerson}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.email}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {item.booth}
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
                        onClick={() => handleToggleStatus(item.id)}
                      >
                        {item.status === "Active" ? "Deactivate" : "Activate"}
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

export default Exhibitors;