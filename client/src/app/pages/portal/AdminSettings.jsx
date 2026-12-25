import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

const AdminSettings = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your admin account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>
              Update your account details and contact information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="e.g. Rabiya Ansari" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" defaultValue="Admin / Organizer" disabled />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@eventsphere.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+92 300 0000000" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bio">Bio / Notes</Label>
                <Textarea
                  id="bio"
                  rows={3}
                  placeholder="Short description about your role..."
                />
              </div>

              <Button type="submit">Save Profile</Button>
            </form>
          </CardContent>
        </Card>

        {/* Security / Change Password */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>
              Change your password to keep your account secure.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  placeholder="Enter current password"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="Enter new password"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm new password"
                />
              </div>

              <Button type="submit">Update Password</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>
            Choose which alerts and updates you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4 border-b pb-4">
            <div className="space-y-0.5">
              <Label htmlFor="newApplications">New Exhibitor Applications</Label>
              <p className="text-xs text-muted-foreground">
                Get notified when an exhibitor submits a new application.
              </p>
            </div>
            <Switch id="newApplications" defaultChecked />
          </div>

          <div className="flex items-center justify-between gap-4 border-b pb-4">
            <div className="space-y-0.5">
              <Label htmlFor="boothRequests">Booth Reservation Alerts</Label>
              <p className="text-xs text-muted-foreground">
                Receive updates when booths are reserved or changed.
              </p>
            </div>
            <Switch id="boothRequests" defaultChecked />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <Label htmlFor="feedbackAlerts">Feedback & Support Tickets</Label>
              <p className="text-xs text-muted-foreground">
                Get notified when attendees or exhibitors submit feedback.
              </p>
            </div>
            <Switch id="feedbackAlerts" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettings;