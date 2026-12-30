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

const Exhibitors = () => {
  const [exhibitors, setExhibitors] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchExhibitors = async () => {
    try {
      const response = await axios.get("http://localhost:5000/exhibitors");
      console.log("Exhibitors:", response.data.exhibitors);
      setExhibitors(response.data.exhibitors);
    } catch (err) {
      console.error("Failed to fetch exhibitors:", err);
    }
  };

  useEffect(() => {
    fetchExhibitors();
  }, []);

  const filteredExhibitors = exhibitors.filter((item) => {
    const company = item.companyName || item.name || "";
    const category = item.category || "";
    const email = item.contactEmail || item.email || "";

    return (
      company.toLowerCase().includes(search.toLowerCase()) ||
      category.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );
  });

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
          placeholder="Search company, category, or email..."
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
          <CardTitle>
            Registered Exhibitors ({filteredExhibitors.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Expo</TableHead>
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
                  <TableRow key={item._id}>
                    <TableCell className="font-medium">
                      {item.companyName || item.name}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {item.category || "N/A"}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.contactEmail || item.email}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {item.expoTitle || "N/A"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="default">Active</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        View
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
