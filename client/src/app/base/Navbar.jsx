import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Brand Logo / Name */}
        <Link to="/" className="text-xl font-bold tracking-tight">
          EventSphere
        </Link>

        {/* Navigation Links */}
        <NavigationMenu>
          <NavigationMenuList>
            {/* Home Link */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/" />}
                className={navigationMenuTriggerStyle()}
              >
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* About Link */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/about" />}
                className={navigationMenuTriggerStyle()}
              >
                About
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Contact Link */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/contact" />}
                className={navigationMenuTriggerStyle()}
              >
                Contact
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* <NavigationMenuItem>
              <NavigationMenuTrigger>Portals</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[220px] gap-1 p-2">
                  <li>
                    <NavigationMenuLink
                      render={
                        <Link
                          to="/portal"
                          className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                        />
                      }
                    >
                      Admin Portal
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink
                      render={
                        <Link
                          to="/portal/exhibitor"
                          className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                        />
                      }
                    >
                      Exhibitor Portal
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink
                      render={
                        <Link
                          to="/registerExhibitor"
                          className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                        />
                      }
                    >
                      Register Exhibitor
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink
                      render={
                        <Link
                          to="/registerAttendee"
                          className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                        />
                      }
                    >
                      Register Attendee
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem> */}

            {/* Dashboard Link */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/portal" />}
                className={navigationMenuTriggerStyle()}
              >
                Dashboard
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Login Link */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/login" />}
                className={navigationMenuTriggerStyle()}
              >
                Login
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
};

export default Navbar;
