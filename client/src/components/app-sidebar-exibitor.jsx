import * as React from "react"
import { Link } from "react-router-dom"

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
  Building2,
  FileText,
  Store,
  Map,
  MessageSquare,
  Settings,
  CircleHelp,
  Globe,
  Command,
} from "lucide-react"

const data = {
  user: {
    name: "Exhibitor",
    email: "exhibitor@example.com",
    avatar: "/avatars/exhibitor.jpg",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "/portal/exhibitor",
      icon: <LayoutDashboard />,
    },
    {
      title: "Company Profile",
      url: "/portal/exhibitor/profile",
      icon: <Building2 />,
    },
    {
      title: "Expo Applications",
      url: "/portal/exhibitor/applications",
      icon: <FileText />,
    },
    {
      title: "Booth Selection",
      url: "/portal/exhibitor/booth-selection",
      icon: <Store />,
    },
    {
      title: "Floor Plan",
      url: "/portal/exhibitor/floor-plan",
      icon: <Map />,
    },
    {
      title: "Communication",
      url: "/portal/exhibitor/communication",
      icon: <MessageSquare />,
    },
  ],

  documents: [
    {
      name: "Company Documents",
      url: "/portal/exhibitor/documents",
      icon: <FileText />,
    },
  ],

  navSecondary: [
    {
      title: "Settings",
      url: "/portal/exhibitor/settings",
      icon: <Settings />,
    },
    {
      title: "Get Help",
      url: "/portal/exhibitor/help",
      icon: <CircleHelp />,
    },
    {
      title: "Website",
      url: "/",
      icon: <Globe />,
    },
  ],
}

export function AppSidebarExhibitor({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      {/* Header */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<Link to="/portal/exhibitor" />}
            >
              <Command className="size-5!" />
              <span className="text-base font-bold">EventSphere</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
