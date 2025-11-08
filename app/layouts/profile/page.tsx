"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Calendar, Edit, Settings, Bell } from "lucide-react";

export default function ProfilePage() {
  return (
    <>
      <Navigation />
      
      {/* Breadcrumb */}
      <div className="bg-black border-b border-subtle py-4 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-secondary hover:text-white">
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-secondary" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white">Profile</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <section className="py-10 px-6 lg:px-10 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Profile Header */}
          <Card className="bg-surface border-subtle mb-8">
            <CardContent className="pt-8">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <Avatar className="w-24 h-24 border-4 border-accent">
                  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                  <AvatarFallback className="bg-accent text-white text-2xl">JD</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h1 className="text-3xl font-bold text-white">John Doe</h1>
                    <Badge className="bg-accent text-white">Pro</Badge>
                  </div>
                  <p className="text-secondary mb-4">
                    Senior Product Designer at 412
                  </p>
                  <div className="flex flex-wrap items-center gap-6 text-sm text-secondary">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>john.doe@example.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>San Francisco, CA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Joined Jan 2023</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-surface border-subtle">
                  <TabsTrigger value="overview" className="text-secondary data-[state=active]:text-white">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="activity" className="text-secondary data-[state=active]:text-white">
                    Activity
                  </TabsTrigger>
                  <TabsTrigger value="projects" className="text-secondary data-[state=active]:text-white">
                    Projects
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <Card className="bg-surface border-subtle">
                    <CardHeader>
                      <CardTitle className="text-white">About</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-secondary leading-relaxed">
                        Experienced product designer with a passion for creating intuitive
                        user experiences. Specialized in dark mode-first design systems and
                        component libraries.
                      </p>
                      <Separator className="bg-subtle" />
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-3">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-white/10 text-white">UI Design</Badge>
                          <Badge className="bg-white/10 text-white">UX Research</Badge>
                          <Badge className="bg-white/10 text-white">Design Systems</Badge>
                          <Badge className="bg-white/10 text-white">Figma</Badge>
                          <Badge className="bg-white/10 text-white">React</Badge>
                          <Badge className="bg-white/10 text-white">TypeScript</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="activity" className="mt-6">
                  <Card className="bg-surface border-subtle">
                    <CardHeader>
                      <CardTitle className="text-white">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[1, 2, 3, 4].map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-4 p-4 rounded-lg bg-dark border border-subtle hover:border-accent transition-colors"
                          >
                            <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                            <div className="flex-1">
                              <p className="text-sm text-white">
                                Completed design system documentation
                              </p>
                              <p className="text-xs text-secondary mt-1">2 hours ago</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="projects" className="mt-6">
                  <Card className="bg-surface border-subtle">
                    <CardHeader>
                      <CardTitle className="text-white">Projects</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((item) => (
                          <Card key={item} className="bg-dark border-subtle">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Project {item}
                              </CardTitle>
                              <CardDescription className="text-secondary">
                                Project description
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center gap-2">
                                <Badge className="bg-accent text-white">Active</Badge>
                                <span className="text-xs text-secondary">Updated 2 days ago</span>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="bg-surface border-subtle">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/20 text-white hover:bg-white/5"
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/20 text-white hover:bg-white/5"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/20 text-white hover:bg-white/5"
                  >
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-surface border-subtle">
                <CardHeader>
                  <CardTitle className="text-white">Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">24</div>
                    <div className="text-sm text-secondary">Projects</div>
                  </div>
                  <Separator className="bg-subtle" />
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">156</div>
                    <div className="text-sm text-secondary">Tasks Completed</div>
                  </div>
                  <Separator className="bg-subtle" />
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">12</div>
                    <div className="text-sm text-secondary">Team Members</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

