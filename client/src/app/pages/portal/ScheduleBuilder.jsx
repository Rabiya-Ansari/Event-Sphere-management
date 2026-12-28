import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Mic, Plus, Trash2 } from "lucide-react";

const ScheduleBuilder = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Title & Top-Right Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Schedule Builder</h1>
          <p className="text-sm text-muted-foreground">
            Create and manage expo schedules, speaker sessions, and hall timings.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Session
        </Button>
      </div>

      {/* Add New Session Modal Box */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[500px] max-h-[90vh] overflow-y-auto rounded-lg border bg-background p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Add New Session</h2>
                <p className="text-sm text-muted-foreground">
                  Assign a speaker, time slot, and venue for an expo.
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
                <label className="text-sm font-medium">Select Expo</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Tech & Innovation Expo 2026</option>
                  <option>Startup & FinTech Summit</option>
                  <option>Green Energy Exhibition</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Session Title</label>
                <Input placeholder="e.g. Future of Web3" />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Speaker / Host</label>
                <Input placeholder="e.g. Ali Raza" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Date</label>
                  <Input type="date" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Category</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option>Session</option>
                    <option>Keynote</option>
                    <option>Workshop</option>
                    <option>Panel</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Start Time</label>
                  <Input type="time" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">End Time</label>
                  <Input type="time" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Hall / Stage</label>
                <Input placeholder="e.g. Hall B - Stage 1" />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Add to Schedule</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Full-Width Scheduled Sessions Section */}
      <div className="space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border rounded-xl p-4 bg-card">
          <div>
            <h3 className="font-semibold">Scheduled Sessions</h3>
            <p className="text-xs text-muted-foreground">Showing 2 sessions</p>
          </div>
          <select className="h-9 rounded-md border border-input bg-background px-3 text-sm">
            <option>All Expos</option>
            <option>Tech & Innovation Expo 2026</option>
            <option>Startup & FinTech Summit</option>
          </select>
        </div>

        {/* Static Session Cards */}
        <div className="space-y-3">
          {/* Session 1 */}
          <Card>
            <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">Keynote</Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    Tech & Innovation Expo 2026
                  </span>
                </div>

                <h4 className="font-semibold text-base">
                  Opening Keynote: Future of AI in Enterprise
                </h4>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5" />
                    Dr. Ayesha Tariq
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    2026-03-15
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    10:00 - 11:00
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Main Auditorium - Hall A
                  </span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:text-destructive shrink-0 self-end sm:self-center"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Session 2 */}
          <Card>
            <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">Workshop</Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    Tech & Innovation Expo 2026
                  </span>
                </div>

                <h4 className="font-semibold text-base">
                  Building Scalable Cloud Architectures
                </h4>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5" />
                    Bilal Ahmed
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    2026-03-15
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    11:30 - 12:30
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Workshop Room 2
                  </span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:text-destructive shrink-0 self-end sm:self-center"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ScheduleBuilder;
