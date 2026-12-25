import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

const conversations = [
  {
    id: 1,
    name: "EventSphere Admin",
    role: "Organizer",
    lastMessage: "Your booth A-102 power setup is confirmed.",
    time: "10:30 AM",
    unread: 2,
  },
  {
    id: 2,
    name: "GreenByte Corp",
    role: "Booth A-103",
    lastMessage: "Would you like to collaborate on the Zone A demo?",
    time: "Yesterday",
    unread: 0,
  },
  {
    id: 3,
    name: "Apex Cloud",
    role: "Booth B-201",
    lastMessage: "Thanks for sharing the brochure!",
    time: "Dec 20",
    unread: 0,
  },
];

const messages = [
  {
    id: 1,
    sender: "other",
    author: "EventSphere Admin",
    text: "Hello! Welcome to TechConnect Expo 2027. Let us know if you need any extra setup for Booth A-102.",
    time: "09:45 AM",
  },
  {
    id: 2,
    sender: "me",
    author: "You",
    text: "Hi, we would like to request one additional power outlet and a TV stand for our product demo.",
    time: "10:12 AM",
  },
  {
    id: 3,
    sender: "other",
    author: "EventSphere Admin",
    text: "Your booth A-102 power setup is confirmed. Our technical team will install it a day before the event.",
    time: "10:30 AM",
  },
];

const Communication = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Communication</h1>
        <p className="text-sm text-muted-foreground">
          Communicate with expo organizers and neighboring exhibitors.
        </p>
      </div>

      {/* Main Layout: Contacts List (Left) + Chat Box (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Messages</CardTitle>
            <Input placeholder="Search conversations..." className="mt-2" />
          </CardHeader>
          <CardContent className="p-0 divide-y">
            {conversations.map((chat, index) => (
              <button
                key={chat.id}
                type="button"
                className={`w-full text-left p-4 transition hover:bg-muted/50 ${
                  index === 0 ? "bg-muted/60" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-sm">{chat.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {chat.time}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {chat.role}
                </div>
                <div className="flex items-center justify-between gap-2 mt-2">
                  <p className="text-xs text-muted-foreground truncate">
                    {chat.lastMessage}
                  </p>
                  {chat.unread > 0 && (
                    <Badge className="text-[10px] px-1.5 py-0">
                      {chat.unread}
                    </Badge>
                  )}
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Active Conversation + Send Form */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">EventSphere Admin</CardTitle>
                <p className="text-xs text-muted-foreground">
                  Organizer Support
                </p>
              </div>
              <Badge variant="outline">Active</Badge>
            </div>
          </CardHeader>

          <CardContent className="flex-1 p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "me" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm ${
                    msg.sender === "me"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[11px] text-muted-foreground mt-1">
                  {msg.author} • {msg.time}
                </span>
              </div>
            ))}
          </CardContent>

          {/* Send Message Form */}
          <div className="border-t p-4">
            <form className="flex items-end gap-3">
              <Textarea
                rows={2}
                placeholder="Type your message..."
                className="flex-1 resize-none"
              />
              <Button type="submit">Send</Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Communication;