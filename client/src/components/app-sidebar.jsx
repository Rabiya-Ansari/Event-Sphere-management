
import * as React from "react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import {
  LayoutDashboard,
  CalendarDays,
  Map,
  Store,
  Users,
  ClipboardCheck,
  BarChart3,
  MessageSquare,
  Settings,
  CircleHelp,
  Search,
  Globe,
  FileText,
  Ticket,
  Building2,
  Command,
} from "lucide-react"

const data = {
  user: {
    name: "Admin",
    email: "admin@eventsphere.com",
    avatar: "/avatars/admin.jpg",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: <LayoutDashboard />,
    },
    {
      title: "Expo Management",
      url: "/admin/expos",
      icon: <Building2 />,
    },
    {
      title: "Floor Plan",
      url: "/admin/floor-plan",
      icon: <Map />,
    },
    {
      title: "Booth Management",
      url: "/admin/booths",
      icon: <Store />,
    },
    {
      title: "Exhibitors",
      url: "/admin/exhibitors",
      icon: <Users />,
    },
    {
      title: "Applications",
      url: "/admin/applications",
      icon: <ClipboardCheck />,
    },
    {
      title: "Schedule Builder",
      url: "/admin/schedule",
      icon: <CalendarDays />,
    },
    {
      title: "Attendees",
      url: "/admin/attendees",
      icon: <Ticket />,
    },
  ],

  documents: [
    {
      name: "Analytics & Reports",
      url: "/admin/analytics",
      icon: <BarChart3 />,
    },
    {
      name: "Feedback",
      url: "/admin/feedback",
      icon: <MessageSquare />,
    },
    {
      name: "Documentation",
      url: "/admin/documentation",
      icon: <FileText />,
    },
  ],

  navSecondary: [
    {
      title: "Settings",
      url: "/admin/settings",
      icon: <Settings />,
    },
    {
      title: "Get Help",
      url: "/admin/help",
      icon: <CircleHelp />,
    },
    {
      title: "Search",
      url: "/admin/search",
      icon: <Search />,
    },
    {
      title: "Website",
      url: "/",
      icon: <Globe /> ,
    },
    
  ],
}

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>

      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="/admin/dashboard" />}
            >
              <Command className="size-5!" />
              <span className="text-base font-bold">
                EventSphere
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />

        <NavDocuments items={data.documents} />

        <NavSecondary
          items={data.navSecondary}
          className="mt-auto"
        />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>

    </Sidebar>
  )
}
