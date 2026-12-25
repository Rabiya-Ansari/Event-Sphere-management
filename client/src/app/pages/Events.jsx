import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const events = [
  {
    id: 1,
    title: "TechConnect Expo 2027",
    theme: "AI & Cloud Computing",
    date: "Feb 15, 2027",
    location: "Karachi Expo Centre, Hall 1",
    booths: "42/50 Booths Booked",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "GreenEnergy Trade Show",
    theme: "Renewable Energy",
    date: "Mar 10, 2027",
    location: "Lahore International Expo",
    booths: "30/40 Booths Booked",
    status: "Registration Open",
  },
  {
    id: 3,
    title: "Retail & E-Commerce Summit",
    theme: "Digital Commerce",
    date: "Apr 05, 2027",
    location: "Islamabad Convention Centre",
    booths: "25/35 Booths Booked",
    status: "Upcoming",
  },
];

const Events = () => {
  return (
    <section id="events" className="py-16 md:py-24">
      <div className="container mx-auto px-4 space-y-10">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              Upcoming Expos & Events
            </h2>
            <p className="text-muted-foreground">
              Explore trade shows, conferences, and networking opportunities.
            </p>
          </div>
          <Button variant="outline">View All Expos</Button>
        </div>

        {/* Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="secondary">{event.theme}</Badge>
                  <Badge variant="outline">{event.status}</Badge>
                </div>
                <CardTitle className="text-xl">{event.title}</CardTitle>
                <CardDescription>{event.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-1.5 text-sm text-muted-foreground">
                <div>
                  <span className="font-medium text-foreground">Date:</span>{" "}
                  {event.date}
                </div>
                <div>
                  <span className="font-medium text-foreground">Capacity:</span>{" "}
                  {event.booths}
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button className="flex-1">Register</Button>
                <Button variant="outline" className="flex-1">
                  Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;

// import React from "react";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// const events = [
//   {
//     id: 1,
//     title: "TechConnect Expo 2027",
//     theme: "AI & Cloud Computing",
//     date: "Feb 15, 2027",
//     location: "Karachi Expo Centre, Hall 1",
//     booths: "42/50 Booths Booked",
//     status: "Upcoming",
//   },
//   {
//     id: 2,
//     title: "GreenEnergy Trade Show",
//     theme: "Renewable Energy",
//     date: "Mar 10, 2027",
//     location: "Lahore International Expo",
//     booths: "30/40 Booths Booked",
//     status: "Registration Open",
//   },
//   {
//     id: 3,
//     title: "Retail & E-Commerce Summit",
//     theme: "Digital Commerce",
//     date: "Apr 05, 2027",
//     location: "Islamabad Convention Centre",
//     booths: "25/35 Booths Booked",
//     status: "Upcoming",
//   },
// ];

// const Events = () => {
//   return (
//     <section id="events" className="py-16 md:py-24">
//       <div className="container mx-auto px-4 space-y-10">
//         {/* Heading */}
//         <div className="flex flex-wrap items-end justify-between gap-4">
//           <div className="space-y-2">
//             <h2 className="text-3xl font-bold tracking-tight">
//               Upcoming Expos & Events
//             </h2>
//             <p className="text-muted-foreground">
//               Explore trade shows, conferences, and networking opportunities.
//             </p>
//           </div>
//           <Button variant="outline">View All Expos</Button>
//         </div>

//         {/* Event Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {events.map((event) => (
//             <Card key={event.id} className="flex flex-col">
//               <CardHeader>
//                 <div className="flex items-center justify-between gap-2 mb-2">
//                   <Badge variant="secondary">{event.theme}</Badge>
//                   <Badge variant="outline">{event.status}</Badge>
//                 </div>
//                 <CardTitle className="text-xl">{event.title}</CardTitle>
//                 <CardDescription>{event.location}</CardDescription>
//               </CardHeader>
//               <CardContent className="flex-1 space-y-1.5 text-sm text-muted-foreground">
//                 <div>
//                   <span className="font-medium text-foreground">Date:</span>{" "}
//                   {event.date}
//                 </div>
//                 <div>
//                   <span className="font-medium text-foreground">Capacity:</span>{" "}
//                   {event.booths}
//                 </div>
//               </CardContent>
//               <CardFooter className="gap-2">
//                 <Button className="flex-1">Register</Button>
//                 <Button variant="outline" className="flex-1">
//                   Details
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Events;