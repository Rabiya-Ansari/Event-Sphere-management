import React from "react";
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

const ExhibitorSettings = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your exhibitor account settings and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Information */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>
              Update your login email and personal contact details.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="e.g. Ahmed Siddiqui" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" defaultValue="Exhibitor" disabled />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="exhibitor@company.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+92 300 0000000" />
              </div>

              <Button type="submit">Save Account</Button>
            </form>
          </CardContent>
        </Card>

        {/* Security / Change Password */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>
              Update your password to keep your account secure.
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
            Choose which expo updates and alerts you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4 border-b pb-4">
            <div className="space-y-0.5">
              <Label htmlFor="applicationAlerts">Application Status Updates</Label>
              <p className="text-xs text-muted-foreground">
                Get notified when your expo application is approved or rejected.
              </p>
            </div>
            <input
              id="applicationAlerts"
              type="checkbox"
              defaultChecked
              className="h-4 w-4 accent-primary"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-b pb-4">
            <div className="space-y-0.5">
              <Label htmlFor="boothAlerts">Booth Assignment Updates</Label>
              <p className="text-xs text-muted-foreground">
                Receive alerts when your booth reservation or setup details change.
              </p>
            </div>
            <input
              id="boothAlerts"
              type="checkbox"
              defaultChecked
              className="h-4 w-4 accent-primary"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <Label htmlFor="messageAlerts">New Messages</Label>
              <p className="text-xs text-muted-foreground">
                Get notified when organizers or neighboring exhibitors message you.
              </p>
            </div>
            <input
              id="messageAlerts"
              type="checkbox"
              className="h-4 w-4 accent-primary"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExhibitorSettings;