import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Mic, Plus, Trash2 } from "lucide-react";
import axios from "axios";

const ScheduleBuilder = () => {
  const today = new Date().toISOString().split("T")[0];
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [expos, setExpos] = useState([]);

  const fetchSessions = async () => {
    try {
      const response = await axios.get("http://localhost:5000/sessions");
      console.log(response.data);
      setSessions(response.data.sessions);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchExpos = async () => {
    try {
      const response = await axios.get("http://localhost:5000/expos");
      setExpos(response.data.expos);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSessions();
    fetchExpos();
  }, []);

  return (
    <div className="space-y-6">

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

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Select Expo</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="">Select expo</option>
                  {expos.map((expo) => (
                    <option key={expo._id} value={expo._id}>
                      {expo.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Session Title</label>
                <Input placeholder="e.g. Future of Web3" />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Topic</label>
                <Input placeholder="e.g. Blockchain & Decentralized Apps" />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Speaker / Host</label>
                <Input placeholder="e.g. Ali Raza" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Date</label>
                  <Input type="date" min={today} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Type</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option value="session">Session</option>
                    <option value="workshop">Workshop</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Start Time</label>
                  <Input type="time"  value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">End Time</label>
                  <Input type="time"  min={startTime} value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Location / Hall</label>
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
            <p className="text-xs text-muted-foreground">
              Showing {sessions.length} sessions
            </p>
          </div>
          <select className="h-9 rounded-md border border-input bg-background px-3 text-sm">
            <option value="">All Expos</option>
            {expos.map((expo) => (
              <option key={expo._id} value={expo._id}>
                {expo.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          {sessions.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                No sessions found.
              </CardContent>
            </Card>
          ) : (
            sessions.map((session) => (
              <Card key={session._id}>
                <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="capitalize">
                        {session.type}
                      </Badge>
                      <span className="text-xs font-medium text-muted-foreground">
                        {session.expo?.title || "Expo"}
                      </span>
                    </div>

                    <h4 className="font-semibold text-base">{session.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      Topic: {session.topic}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mic className="w-3.5 h-3.5" />
                        {session.speaker}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {session.startTime?.slice(0, 10)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {session.startTime?.slice(11, 16)} -{" "}
                        {session.endTime?.slice(11, 16)}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {session.location}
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
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ScheduleBuilder;
