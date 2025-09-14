import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Calendar, 
  Activity, 
  TrendingUp,
  Clock,
  FileText,
  Heart,
  Leaf
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';

const dashboardStats = [
  { label: "Total Patients", value: "156", change: "+12%", icon: Users, color: "text-primary" },
  { label: "Active Cases", value: "43", change: "+5%", icon: Activity, color: "text-accent" },
  { label: "Consultations Today", value: "8", change: "+2", icon: Calendar, color: "text-secondary-foreground" },
  { label: "Prescriptions", value: "89", change: "+18%", icon: FileText, color: "text-muted-foreground" }
];

const doshaDistribution = [
  { name: 'Vata', value: 35, color: 'hsl(var(--vata))' },
  { name: 'Pitta', value: 40, color: 'hsl(var(--pitta))' },
  { name: 'Kapha', value: 25, color: 'hsl(var(--kapha))' }
];

const monthlyConsultations = [
  { month: 'Jan', consultations: 45 },
  { month: 'Feb', consultations: 52 },
  { month: 'Mar', consultations: 48 },
  { month: 'Apr', consultations: 61 },
  { month: 'May', consultations: 67 },
  { month: 'Jun', consultations: 73 }
];

const recentActivities = [
  { type: "consultation", patient: "Rajesh Kumar", time: "2 hours ago", status: "completed" },
  { type: "prescription", patient: "Priya Sharma", time: "4 hours ago", status: "pending" },
  { type: "followup", patient: "Amit Patel", time: "1 day ago", status: "scheduled" },
  { type: "analysis", patient: "Sunita Rani", time: "2 days ago", status: "completed" }
];

const Dashboard = () => {
  const getActivityIcon = (type: string) => {
    const icons = {
      consultation: Calendar,
      prescription: FileText,
      followup: Clock,
      analysis: Activity
    };
    const Icon = icons[type as keyof typeof icons] || Activity;
    return <Icon className="h-4 w-4" />;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      scheduled: "bg-blue-100 text-blue-800"
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg primary-gradient flex items-center justify-center">
          <Leaf className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to AyurCare Healthcare Management</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat, index) => (
          <Card key={index} className="card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dosha Distribution */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Patient Dosha Distribution</CardTitle>
            <CardDescription>Constitutional analysis of registered patients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={doshaDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {doshaDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {doshaDistribution.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm">{entry.name}: {entry.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Consultations */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Monthly Consultations</CardTitle>
            <CardDescription>Patient consultation trends over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyConsultations}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="consultations" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="lg:col-span-2 card-shadow">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest patient interactions and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.patient}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {activity.type} • {activity.time}
                    </p>
                  </div>
                  <Badge className={getStatusColor(activity.status)}>
                    {activity.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="h-4 w-4 mr-3" />
              Register New Patient
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Activity className="h-4 w-4 mr-3" />
              Dosha Analysis
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <FileText className="h-4 w-4 mr-3" />
              Create Prescription
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Calendar className="h-4 w-4 mr-3" />
              Schedule Follow-up
            </Button>
            <Button className="w-full justify-start primary-gradient">
              <TrendingUp className="h-4 w-4 mr-3" />
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Health Tips */}
      <Card className="card-shadow bg-wellness-green/5 border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            <CardTitle>Daily Ayurvedic Tips</CardTitle>
          </div>
          <CardDescription>Seasonal health recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="font-medium text-vata">For Vata Types</h4>
              <p className="text-sm text-muted-foreground">
                Start your day with warm water and follow regular routines. Include warming spices in your meals.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-pitta">For Pitta Types</h4>
              <p className="text-sm text-muted-foreground">
                Stay cool and avoid excessive heat. Favor sweet, bitter, and astringent tastes in your diet.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-kapha">For Kapha Types</h4>
              <p className="text-sm text-muted-foreground">
                Engage in regular exercise and favor light, warm foods. Include pungent and bitter tastes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;