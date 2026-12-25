import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const stats = [
  { label: "Total Attendees", value: "1,284", change: "+12% from last expo" },
  { label: "Booth Occupancy", value: "84%", change: "42 of 50 booths booked" },
  { label: "Active Sessions", value: "28", change: "96% avg. attendance" },
  { label: "Total Revenue", value: "$38,500", change: "+8% from target" },
];

const boothTraffic = [
  { zone: "Zone A (Tech & AI)", visitors: 520, percent: 85 },
  { zone: "Zone B (Cloud & SaaS)", visitors: 410, percent: 68 },
  { zone: "Zone C (Energy & Hardware)", visitors: 290, percent: 48 },
  { zone: "Zone D (Startups)", visitors: 195, percent: 32 },
];

const reports = [
  {
    id: 1,
    name: "Attendee Engagement Report",
    expo: "TechConnect Expo 2027",
    type: "Attendance",
    generatedAt: "2026-12-22",
    status: "Ready",
  },
  {
    id: 2,
    name: "Booth Traffic Summary",
    expo: "TechConnect Expo 2027",
    type: "Booths",
    generatedAt: "2026-12-21",
    status: "Ready",
  },
  {
    id: 3,
    name: "Session Popularity Analysis",
    expo: "GreenEnergy Trade Show",
    type: "Schedule",
    generatedAt: "2026-12-20",
    status: "Ready",
  },
  {
    id: 4,
    name: "Exhibitor Revenue Breakdown",
    expo: "Retail & E-Commerce Summit",
    type: "Finance",
    generatedAt: "2026-12-19",
    status: "Pending",
  },
];

const AnalyticsReports = () => {
  return (
    <div className="space-y-6">
      {/* Page Title + Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Analytics & Reports
          </h1>
          <p className="text-sm text-muted-foreground">
            View expo performance and management reports.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Select>
            <SelectTrigger className="w-52">
              <SelectValue placeholder="All Expos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Expos</SelectItem>
              <SelectItem value="techconnect">TechConnect Expo 2027</SelectItem>
              <SelectItem value="greenenergy">GreenEnergy Trade Show</SelectItem>
              <SelectItem value="retail">Retail & E-Commerce Summit</SelectItem>
            </SelectContent>
          </Select>
          <Button>Export Report</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Booth Traffic Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Booth Traffic by Zone</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {boothTraffic.map((item) => (
            <div key={item.zone} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{item.zone}</span>
                <span className="text-muted-foreground">
                  {item.visitors} visitors ({item.percent}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Expo</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {report.expo}
                  </TableCell>
                  <TableCell className="text-sm">{report.type}</TableCell>
                  <TableCell className="text-sm whitespace-nowrap">
                    {report.generatedAt}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        report.status === "Ready" ? "default" : "secondary"
                      }
                    >
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Download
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

export default AnalyticsReports;