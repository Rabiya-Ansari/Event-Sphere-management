import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CompanyProfile = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Company Profile</h1>
          <p className="text-sm text-muted-foreground">
            Manage your company information, branding, and contact details.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>Edit Profile</Button>
      </div>

      {/* Edit Profile Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Edit Company Profile</h2>
                <p className="text-sm text-muted-foreground">
                  Update your public profile visible to organizers and attendees.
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
              {/* Logo Upload */}
              <div className="space-y-1.5">
                <Label htmlFor="logo">Company Logo (PNG or JPG)</Label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center h-16 w-16 shrink-0 rounded-lg border-2 border-dashed bg-muted/40 text-xs text-muted-foreground">
                    Logo
                  </div>
                  <Input id="logo" type="file" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    placeholder="e.g. TechNova Solutions"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Industry / Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="software">AI & Software</SelectItem>
                      <SelectItem value="cloud">Cloud Infrastructure</SelectItem>
                      <SelectItem value="energy">Renewable Energy</SelectItem>
                      <SelectItem value="fintech">Fintech</SelectItem>
                      <SelectItem value="logistics">Logistics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Business Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="contact@yourcompany.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+92 300 0000000" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Company Description</Label>
                <Textarea
                  id="description"
                  rows={3}
                  placeholder="Write a brief overview of your company..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="products">Products / Services</Label>
                <Textarea
                  id="products"
                  rows={3}
                  placeholder="List the main products or services you will showcase..."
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
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Company Profile Overview Card */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center justify-center h-20 w-20 rounded-xl border-2 border-dashed bg-muted/40 text-xs text-muted-foreground shrink-0">
              Logo
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-xl">TechNova Solutions</CardTitle>
                <Badge variant="secondary">AI & Software</Badge>
              </div>
              <CardDescription>
                Public profile details visible to expo organizers and visitors.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Contact Info Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg border p-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Business Email</p>
              <p className="font-medium mt-0.5">contact@technova.com</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone Number</p>
              <p className="font-medium mt-0.5">+92 300 0000000</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold">About Company</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We build scalable enterprise AI and cloud automation platforms
              designed to streamline modern business operations.
            </p>
          </div>

          {/* Products & Services */}
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold">Products & Services</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              NovaAI Analytics Suite, CloudSync ERP, Automated Customer Support
              Agents.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompanyProfile;
