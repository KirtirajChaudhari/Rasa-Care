import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Users, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Calendar,
  Phone,
  Mail
} from 'lucide-react';

// Mock patient data
const mockPatients = [
  {
    id: 1,
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    contact: "+91 98765 43210",
    email: "rajesh@email.com",
    dosha: "Vata-Pitta",
    lastVisit: "2024-01-15",
    status: "Active"
  },
  {
    id: 2,
    name: "Priya Sharma",
    age: 32,
    gender: "Female",
    contact: "+91 87654 32109",
    email: "priya@email.com",
    dosha: "Kapha",
    lastVisit: "2024-01-18",
    status: "Follow-up"
  },
  {
    id: 3,
    name: "Amit Patel",
    age: 28,
    gender: "Male",
    contact: "+91 76543 21098",
    email: "amit@email.com",
    dosha: "Pitta",
    lastVisit: "2024-01-20",
    status: "Active"
  },
  {
    id: 4,
    name: "Sunita Rani",
    age: 55,
    gender: "Female",
    contact: "+91 65432 10987",
    email: "sunita@email.com",
    dosha: "Vata-Kapha",
    lastVisit: "2024-01-12",
    status: "Completed"
  }
];

const PatientList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredPatients = mockPatients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.contact.includes(searchTerm) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || patient.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      'Active': 'default',
      'Follow-up': 'secondary',
      'Completed': 'secondary'
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  const getDoshaBadge = (dosha: string) => {
    const colors: Record<string, string> = {
      'Vata': 'bg-vata/10 text-vata border-vata/20',
      'Pitta': 'bg-pitta/10 text-pitta border-pitta/20',
      'Kapha': 'bg-kapha/10 text-kapha border-kapha/20',
      'Vata-Pitta': 'bg-gradient-to-r from-vata/10 to-pitta/10 text-foreground',
      'Vata-Kapha': 'bg-gradient-to-r from-vata/10 to-kapha/10 text-foreground',
      'Pitta-Kapha': 'bg-gradient-to-r from-pitta/10 to-kapha/10 text-foreground'
    };
    return (
      <Badge className={`${colors[dosha] || 'bg-muted'} border`}>
        {dosha}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Users className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Patient Management</h1>
          <p className="text-muted-foreground">View and manage registered patients</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Total Patients</span>
            </div>
            <p className="text-2xl font-bold text-primary mt-2">{mockPatients.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">Active Cases</span>
            </div>
            <p className="text-2xl font-bold text-accent mt-2">
              {mockPatients.filter(p => p.status === 'Active').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-secondary-foreground" />
              <span className="text-sm font-medium">Follow-ups</span>
            </div>
            <p className="text-2xl font-bold text-secondary-foreground mt-2">
              {mockPatients.filter(p => p.status === 'Follow-up').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Completed</span>
            </div>
            <p className="text-2xl font-bold text-muted-foreground mt-2">
              {mockPatients.filter(p => p.status === 'Completed').length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle>Patient Directory</CardTitle>
          <CardDescription>Search and filter patient records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, contact, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="follow-up">Follow-up</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Patients Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Dosha Type</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{patient.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {patient.age} years, {patient.gender}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{patient.contact}</p>
                        <p className="text-sm text-muted-foreground">{patient.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getDoshaBadge(patient.dosha)}
                    </TableCell>
                    <TableCell>{patient.lastVisit}</TableCell>
                    <TableCell>
                      {getStatusBadge(patient.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredPatients.length === 0 && (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No patients found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientList;