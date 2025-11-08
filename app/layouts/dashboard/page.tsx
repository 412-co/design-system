"use client";

import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Search, Filter, MoreVertical, TrendingUp, Users, DollarSign, Activity } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { label: "Total Revenue", value: "$45,231", change: "+20.1%", icon: DollarSign },
    { label: "Active Users", value: "2,350", change: "+180.1%", icon: Users },
    { label: "Growth", value: "+12.5%", change: "+19%", icon: TrendingUp },
    { label: "Activity", value: "573", change: "+201", icon: Activity },
  ];

  const recentActivity = [
    { user: "John Doe", action: "Created new project", time: "2 hours ago", avatar: "JD" },
    { user: "Jane Smith", action: "Updated settings", time: "4 hours ago", avatar: "JS" },
    { user: "Bob Wilson", action: "Completed task", time: "6 hours ago", avatar: "BW" },
    { user: "Alice Brown", action: "Added new member", time: "8 hours ago", avatar: "AB" },
  ];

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
                <BreadcrumbPage className="text-white">Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <section className="py-10 px-6 lg:px-10 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
              <p className="text-secondary">Welcome back! Here's what's happening today.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary" />
                <Input
                  placeholder="Search..."
                  className="pl-10 bg-dark border-subtle text-white placeholder:text-muted w-64"
                />
              </div>
              <Button className="bg-accent hover:bg-accent-hover text-white">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="bg-surface border-subtle">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-secondary">
                      {stat.label}
                    </CardTitle>
                    <Icon className="h-4 w-4 text-secondary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <p className="text-xs text-secondary">
                      <span className="text-accent">{stat.change}</span> from last month
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <Card className="lg:col-span-2 bg-surface border-subtle">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
                <CardDescription className="text-secondary">
                  Latest updates from your team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 rounded-lg bg-dark border border-subtle hover:border-accent transition-colors"
                    >
                      <Avatar>
                        <AvatarFallback className="bg-accent text-white">
                          {activity.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{activity.user}</p>
                        <p className="text-xs text-secondary">{activity.action}</p>
                      </div>
                      <div className="text-xs text-muted">{activity.time}</div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4 text-secondary" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-surface border-subtle">
                          <DropdownMenuItem className="text-secondary hover:text-white">
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-secondary hover:text-white">
                            Edit
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Progress Card */}
            <Card className="bg-surface border-subtle">
              <CardHeader>
                <CardTitle className="text-white">Project Progress</CardTitle>
                <CardDescription className="text-secondary">
                  Current sprint status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white">Design System</span>
                    <span className="text-sm text-secondary">75%</span>
                  </div>
                  <Progress value={75} className="bg-dark" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white">Component Library</span>
                    <span className="text-sm text-secondary">60%</span>
                  </div>
                  <Progress value={60} className="bg-dark" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white">Documentation</span>
                    <span className="text-sm text-secondary">45%</span>
                  </div>
                  <Progress value={45} className="bg-dark" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white">Testing</span>
                    <span className="text-sm text-secondary">30%</span>
                  </div>
                  <Progress value={30} className="bg-dark" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

