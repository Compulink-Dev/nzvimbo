import { useState } from "react";
import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";

import Title from "../title";
import { cn } from "~/lib/utils";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

const navItems = [
  {
    id: 1,
    name: "Places",
    url: "places",
  },
  {
    id: 2,
    name: "Maps",
    url: "maps",
  },
  {
    id: 3,
    name: "History",
    url: "history",
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-md",
      isActive
        ? "text-primary bg-primary/10 font-semibold"
        : "text-muted-foreground hover:text-foreground"
    );

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Title />

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-6">
            <ul className="flex items-center gap-1">
              {navItems.map((nav) => (
                <li key={nav.id}>
                  <NavLink className={navLinkClass} to={nav.url}>
                    {nav.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button className="bg-primary hover:bg-primary/90">Sign in</Button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-8">
                    <Title />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                    >
                      <X className="h-6 w-6" />
                    </Button>
                  </div>

                  <nav className="flex-1 space-y-4">
                    {navItems.map((nav) => (
                      <NavLink
                        key={nav.id}
                        className={navLinkClass}
                        to={nav.url}
                        onClick={handleNavClick}
                      >
                        {nav.name}
                      </NavLink>
                    ))}
                  </nav>

                  <div className="pt-8 border-t">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      Sign in
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
