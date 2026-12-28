import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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

const documents = [
  {
    id: 1,
    title: "Company Registration Certificate",
    type: "Legal",
    fileName: "reg-certificate-2026.pdf",
    uploadedAt: "2026-12-18",
    status: "Verified",
  },
  {
    id: 2,
    title: "Product Catalog 2027",
    type: "Catalog",
    fileName: "product-catalog-2027.pdf",
    uploadedAt: "2026-12-20",
    status: "Verified",
  },
  {
    id: 3,
    title: "Booth Setup Plan",
    type: "Floor Plan",
    fileName: "booth-layout-a102.png",
    uploadedAt: "2026-12-21",
    status: "Pending",
  },
  {
    id: 4,
    title: "Brand Logo Pack",
    type: "Media",
    fileName: "brand-logos.zip",
    uploadedAt: "2026-12-22",
    status: "Verified",
  },
];

const statusBadgeVariant = {
  Verified: "default",
  Pending: "secondary",
  Rejected: "destructive",
};

const CompanyDocuments = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Company Documents
          </h1>
          <p className="text-sm text-muted-foreground">
            View and manage your company documents.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>+ Upload Document</Button>
      </div>

      {/* Upload Document Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[480px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Upload Document</h2>
                <p className="text-sm text-muted-foreground">
                  Add a new company document for verification or display.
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

            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="docTitle">Document Title</Label>
                <Input id="docTitle" placeholder="e.g. Company Brochure" />
              </div>

              <div className="space-y-1.5">
                <Label>Document Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="legal">Legal / License</SelectItem>
                    <SelectItem value="catalog">Product Catalog</SelectItem>
                    <SelectItem value="media">Logo / Media</SelectItem>
                    <SelectItem value="floor-plan">Booth Setup Plan</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="docFile">Select File</Label>
                <Input id="docFile" type="file" />
                <p className="text-xs text-muted-foreground">
                  PDF, PNG, JPG, or ZIP (max 10MB).
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Upload Document</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Full-Width Uploaded Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Uploaded Documents ({documents.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div className="font-medium">{doc.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {doc.fileName}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{doc.type}</Badge>
                  </TableCell>
                  <TableCell className="text-sm whitespace-nowrap">
                    {doc.uploadedAt}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant[doc.status]}>
                      {doc.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2 whitespace-nowrap">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                    <Button variant="destructive" size="sm">
                      Delete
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

export default CompanyDocuments;
