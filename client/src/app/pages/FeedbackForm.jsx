import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

const FeedbackForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-6 md:px-8">
      <Card className="w-full max-w-sm md:max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl md:text-2xl">Feedback Form</CardTitle>
          <CardDescription>
           Give your feedback here.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4">
           
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  type="text" 
                  placeholder="Your name" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@example.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="feedback">Feedback</Label>
              <Textarea 
                id="feedback" 
                placeholder="Your feedback here..." 
                rows={4} 
              />
            </div>

            <Button type="submit" className="w-full md:w-auto">
              Submit Feedback
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default FeedbackForm
