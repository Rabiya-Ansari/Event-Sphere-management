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
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const AdminSettings = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your admin account settings and preferences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={() => setIsPasswordOpen(true)}>
            Change Password
          </Button>
          <Button onClick={() => setIsProfileOpen(true)}>Edit Profile</Button>
        </div>
      </div>

      {/* Edit Profile Modal Box */}
      {isProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[500px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Edit Profile</h2>
                <p className="text-sm text-muted-foreground">
                  Update your account details and contact information.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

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

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Profile</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal Box */}
      {isPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[440px] rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Change Password</h2>
                <p className="text-sm text-muted-foreground">
                  Update your password to keep your account secure.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPasswordOpen(false)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ✕
              </button>
            </div>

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

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsPasswordOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Update Password</Button>
              </div>
            </form>
          </div>
        </div>
      )}


      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Account Overview</CardTitle>
              <CardDescription>
                Your personal and organizer profile details.
              </CardDescription>
            </div>
            <Badge variant="secondary">Admin / Organizer</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg border p-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Full Name</p>
              <p className="font-medium mt-0.5">Rabiya Ansari</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email Address</p>
              <p className="font-medium mt-0.5">admin@eventsphere.com</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone Number</p>
              <p className="font-medium mt-0.5">+92 300 0000000</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Bio / Notes</p>
            <p className="text-sm leading-relaxed">
              Lead event organizer managing expos, exhibitor approvals, and hall
              schedules on EventSphere.
            </p>
          </div>
        </CardContent>
      </Card>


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
