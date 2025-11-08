"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ChevronDown, Calendar as CalendarIcon, Check, User, Settings, LogOut, Search, Mail, Phone, MapPin, Plus, Minus } from "lucide-react";
import { useState } from "react";

export function ComponentsShowcase() {
  const [progress, setProgress] = useState(33);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-16">
      {/* Accordion */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Accordion</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b border-subtle">
              <AccordionTrigger className="text-white hover:text-accent">
                What is the design system?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed">
                A comprehensive visual reference for building the 412 interface with dark mode-first design.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b border-subtle">
              <AccordionTrigger className="text-white hover:text-accent">
                How do I use the components?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed">
                All components are built with ShadCN UI and styled to match our design system.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-white hover:text-accent">
                Where can I find assets?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed">
                Visit the Assets section to browse logos, images, and icons.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {/* Alert Dialog */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Alert Dialog</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                Open Alert Dialog
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-surface border-subtle">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-white">Are you sure?</AlertDialogTitle>
                <AlertDialogDescription className="text-secondary">
                  This action cannot be undone. This will permanently delete your account.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="border-white/20 text-white hover:bg-white/5">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction className="bg-accent hover:bg-accent-hover text-white">
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Avatar */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Avatar</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback className="bg-white/10 text-white">CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback className="bg-accent text-white">JD</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback className="bg-white/10 text-white">AB</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      {/* Badge */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Badge</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="default" className="bg-accent text-white">Default</Badge>
            <Badge variant="secondary" className="bg-white/10 text-white">Secondary</Badge>
            <Badge variant="outline" className="border-white/20 text-white">Outline</Badge>
            <Badge variant="destructive" className="bg-red-600 text-white">Destructive</Badge>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Breadcrumb</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-secondary hover:text-white">
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-secondary" />
              <BreadcrumbItem>
                <BreadcrumbLink href="/components" className="text-secondary hover:text-white">
                  Components
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-secondary" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white">Showcase</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Calendar */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Calendar</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Calendar className="rounded-lg border border-subtle bg-surface" />
        </div>
      </div>

      {/* Checkbox */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Checkbox</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="flex items-center space-x-2">
            <Checkbox id="terms" className="border-white/20" />
            <label
              htmlFor="terms"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white"
            >
              Accept terms and conditions
            </label>
          </div>
        </div>
      </div>

      {/* Collapsible */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Collapsible</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                <span className="ml-2">Toggle Collapsible</span>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4 text-secondary leading-relaxed">
              This is collapsible content. It can be expanded or collapsed.
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>

      {/* Command */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Command</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Command className="rounded-lg border border-subtle bg-surface">
            <CommandInput placeholder="Search..." className="text-white" />
            <CommandList>
              <CommandEmpty className="text-secondary">No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions" className="text-white">
                <CommandItem className="text-secondary hover:text-white">
                  <Search className="mr-2 h-4 w-4" />
                  <span>Search</span>
                </CommandItem>
                <CommandItem className="text-secondary hover:text-white">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </div>

      {/* Dialog */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Dialog</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                Open Dialog
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-surface border-subtle">
              <DialogHeader>
                <DialogTitle className="text-white">Edit Profile</DialogTitle>
                <DialogDescription className="text-secondary">
                  Make changes to your profile here. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <Input placeholder="Name" className="bg-dark border-subtle text-white" />
                <Input placeholder="Email" className="bg-dark border-subtle text-white" />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Dropdown Menu */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Dropdown Menu</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                Open Menu
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-surface border-subtle">
              <DropdownMenuLabel className="text-white">My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-subtle" />
              <DropdownMenuItem className="text-secondary hover:text-white">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-secondary hover:text-white">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-subtle" />
              <DropdownMenuItem className="text-secondary hover:text-white">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Input */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Input</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="space-y-4 max-w-md">
            <Input
              type="text"
              placeholder="Enter your name"
              className="bg-dark border-subtle text-white placeholder:text-muted"
            />
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-dark border-subtle text-white placeholder:text-muted"
            />
            <Input
              type="password"
              placeholder="Enter your password"
              className="bg-dark border-subtle text-white placeholder:text-muted"
            />
          </div>
        </div>
      </div>

      {/* Menubar */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Menubar</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Menubar className="bg-dark border-subtle">
            <MenubarMenu>
              <MenubarTrigger className="text-white">File</MenubarTrigger>
              <MenubarContent className="bg-surface border-subtle">
                <MenubarItem className="text-secondary hover:text-white">New Tab</MenubarItem>
                <MenubarItem className="text-secondary hover:text-white">New Window</MenubarItem>
                <MenubarSeparator className="bg-subtle" />
                <MenubarItem className="text-secondary hover:text-white">Share</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger className="text-white">Edit</MenubarTrigger>
              <MenubarContent className="bg-surface border-subtle">
                <MenubarItem className="text-secondary hover:text-white">Undo</MenubarItem>
                <MenubarItem className="text-secondary hover:text-white">Redo</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </div>
      </div>

      {/* Pagination */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Pagination</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" className="text-secondary hover:text-white" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" className="text-secondary hover:text-white">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive className="bg-accent text-white">
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" className="text-secondary hover:text-white">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis className="text-secondary" />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" className="text-secondary hover:text-white" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>

      {/* Popover */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Popover</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                Open Popover
              </Button>
            </PopoverTrigger>
            <PopoverContent className="bg-surface border-subtle">
              <div className="space-y-2">
                <h4 className="font-medium text-white leading-none">Dimensions</h4>
                <p className="text-sm text-secondary">Set the dimensions for the layer.</p>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Progress */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Progress</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="space-y-4 max-w-md">
            <Progress value={progress} className="bg-dark" />
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress(Math.max(0, progress - 10))}
                className="border-white/20 text-white hover:bg-white/5"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress(Math.min(100, progress + 10))}
                className="border-white/20 text-white hover:bg-white/5"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Aspect Ratio */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Aspect Ratio</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="max-w-md">
            <AspectRatio ratio={16 / 9} className="bg-dark rounded-lg overflow-hidden border border-subtle">
              <div className="flex items-center justify-center h-full text-secondary">
                16:9 Aspect Ratio
              </div>
            </AspectRatio>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-8">Carousel</h3>
        <div className="bg-surface rounded-2xl p-8 border border-subtle">
          <div className="max-w-md mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {Array.from({ length: 5 }).map((_, index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <Card className="bg-dark border-subtle">
                        <CardContent className="flex aspect-square items-center justify-center p-6">
                          <span className="text-4xl font-semibold text-white">{index + 1}</span>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-surface border-subtle text-white hover:bg-white/10" />
              <CarouselNext className="bg-surface border-subtle text-white hover:bg-white/10" />
            </Carousel>
          </div>
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="bg-surface p-8 rounded-2xl border border-subtle mt-8">
        <h4 className="text-lg font-semibold text-white mb-4">General Usage Guidelines</h4>
        <div className="space-y-4 text-sm text-secondary">
          <div>
            <p className="mb-2">
              <strong className="text-white">Component Styling:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs ml-2">
              <li>All ShadCN components are styled with dark mode-first approach</li>
              <li>Use <code className="text-accent">bg-surface</code> for component backgrounds</li>
              <li>Use <code className="text-accent">border-subtle</code> for borders</li>
              <li>Text colors: <code className="text-accent">text-white</code> for headings, <code className="text-accent">text-secondary</code> for body</li>
            </ul>
          </div>
          <div>
            <p className="mb-2">
              <strong className="text-white">Accessibility:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs ml-2">
              <li>Always include proper ARIA labels for interactive components</li>
              <li>Ensure focus states are visible (use focus:ring-2 focus:ring-accent)</li>
              <li>Maintain WCAG AA contrast ratios (4.5:1 minimum)</li>
              <li>Use semantic HTML elements where possible</li>
            </ul>
          </div>
          <div>
            <p className="mb-2">
              <strong className="text-white">Best Practices:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs ml-2">
              <li>Use accent color (#FF6B35) sparingly - only for CTAs and highlights</li>
              <li>Maintain consistent spacing using Tailwind spacing scale</li>
              <li>Include hover and active states for all interactive elements</li>
              <li>Test components on mobile, tablet, and desktop breakpoints</li>
              <li>Use transitions (200-300ms) for smooth interactions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

