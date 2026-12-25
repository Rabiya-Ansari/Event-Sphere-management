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
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const faqs = [
  {
    id: 1,
    category: "Booths",
    question: "How do I reserve or change my booth location?",
    answer:
      "Go to Booth Selection, click an available booth on the grid, fill in your product and staff details, and submit your reservation request.",
  },
  {
    id: 2,
    category: "Applications",
    question: "How long does application approval take?",
    answer:
      "Expo organizers usually review and approve exhibitor applications within 1–2 business days. You can track the status in Expo Applications.",
  },
  {
    id: 3,
    category: "Documents",
    question: "Which file formats are accepted for company documents?",
    answer:
      "You can upload PDF, PNG, JPG, or ZIP files up to 10MB from the Company Documents page.",
  },
  {
    id: 4,
    category: "Setup",
    question: "Can I request extra power outlets or equipment?",
    answer:
      "Yes, send a message to EventSphere Admin through the Communication page or mention it in your booth reservation form.",
  },
];

const ExhibitorHelp = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Get Help</h1>
        <p className="text-sm text-muted-foreground">
          Find answers to common questions or contact the expo support team.
        </p>
      </div>

      {/* Main Layout: FAQs (Left) + Support Ticket Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQs List */}
        <div className="lg:col-span-2 space-y-4">
          <Input
            placeholder="Search help articles or FAQs..."
            className="max-w-sm"
          />

          <div className="space-y-3">
            {faqs.map((faq) => (
              <Card key={faq.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{faq.question}</CardTitle>
                    <Badge variant="secondary">{faq.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Support Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Submit a Support Request</CardTitle>
            <CardDescription>
              Need direct help? Send a message to our organizer team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="e.g. Issue with booth reservation"
                />
              </div>

              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="booth">Booth & Floor Plan</SelectItem>
                    <SelectItem value="application">Application Status</SelectItem>
                    <SelectItem value="documents">Documents & Profile</SelectItem>
                    <SelectItem value="technical">Technical Issue</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Describe your issue or question in detail..."
                />
              </div>

              <Button type="submit" className="w-full">
                Send Request
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExhibitorHelp;