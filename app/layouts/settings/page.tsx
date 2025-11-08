"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Save } from "lucide-react";

export default function SettingsPage() {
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
                <BreadcrumbPage className="text-white">Settings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <section className="py-10 px-6 lg:px-10 bg-black min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
            <p className="text-secondary">Manage your account settings and preferences.</p>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-surface border-subtle">
              <TabsTrigger value="profile" className="text-secondary data-[state=active]:text-white">
                Profile
              </TabsTrigger>
              <TabsTrigger value="account" className="text-secondary data-[state=active]:text-white">
                Account
              </TabsTrigger>
              <TabsTrigger value="notifications" className="text-secondary data-[state=active]:text-white">
                Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="text-secondary data-[state=active]:text-white">
                Security
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6">
              <Card className="bg-surface border-subtle">
                <CardHeader>
                  <CardTitle className="text-white">Profile Information</CardTitle>
                  <CardDescription className="text-secondary">
                    Update your profile information and preferences.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="bg-dark border-subtle text-white placeholder:text-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="bg-dark border-subtle text-white placeholder:text-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-white">Bio</Label>
                    <Input
                      id="bio"
                      placeholder="Tell us about yourself"
                      className="bg-dark border-subtle text-white placeholder:text-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-white">Location</Label>
                    <Select>
                      <SelectTrigger className="bg-dark border-subtle text-white">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent className="bg-surface border-subtle">
                        <SelectItem value="us" className="text-secondary hover:text-white">
                          United States
                        </SelectItem>
                        <SelectItem value="uk" className="text-secondary hover:text-white">
                          United Kingdom
                        </SelectItem>
                        <SelectItem value="au" className="text-secondary hover:text-white">
                          Australia
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="bg-accent hover:bg-accent-hover text-white">
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="account" className="mt-6">
              <Card className="bg-surface border-subtle">
                <CardHeader>
                  <CardTitle className="text-white">Account Settings</CardTitle>
                  <CardDescription className="text-secondary">
                    Manage your account preferences.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Dark Mode</Label>
                      <p className="text-sm text-secondary">Enable dark mode interface</p>
                    </div>
                    <Switch defaultChecked className="bg-dark" />
                  </div>
                  <Separator className="bg-subtle" />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Email Notifications</Label>
                      <p className="text-sm text-secondary">Receive email updates</p>
                    </div>
                    <Switch className="bg-dark" />
                  </div>
                  <Separator className="bg-subtle" />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-white">Public Profile</Label>
                      <p className="text-sm text-secondary">Make your profile visible to others</p>
                    </div>
                    <Switch defaultChecked className="bg-dark" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="mt-6">
              <Card className="bg-surface border-subtle">
                <CardHeader>
                  <CardTitle className="text-white">Notification Preferences</CardTitle>
                  <CardDescription className="text-secondary">
                    Choose what notifications you want to receive.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="email" className="border-white/20" />
                    <Label htmlFor="email" className="text-white cursor-pointer">
                      Email notifications
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="push" defaultChecked className="border-white/20" />
                    <Label htmlFor="push" className="text-white cursor-pointer">
                      Push notifications
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="sms" className="border-white/20" />
                    <Label htmlFor="sms" className="text-white cursor-pointer">
                      SMS notifications
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="mt-6">
              <Card className="bg-surface border-subtle">
                <CardHeader>
                  <CardTitle className="text-white">Security Settings</CardTitle>
                  <CardDescription className="text-secondary">
                    Manage your security preferences.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="current-password" className="text-white">Current Password</Label>
                    <Input
                      id="current-password"
                      type="password"
                      className="bg-dark border-subtle text-white placeholder:text-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password" className="text-white">New Password</Label>
                    <Input
                      id="new-password"
                      type="password"
                      className="bg-dark border-subtle text-white placeholder:text-muted"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password" className="text-white">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      className="bg-dark border-subtle text-white placeholder:text-muted"
                    />
                  </div>
                  <Button className="bg-accent hover:bg-accent-hover text-white">
                    Update Password
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </>
  );
}

