import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Pill, Search, Filter, Plus, Eye, BookOpen, Leaf } from 'lucide-react';

const mockMedicines = [
  {
    id: 1,
    name: "Triphala Churna",
    type: "Classical",
    category: "Digestive",
    doshas: ["Vata", "Pitta", "Kapha"],
    ingredients: ["Amalaki", "Bibhitaki", "Haritaki"],
    dosage: "3-6g with warm water",
    contraindications: "Pregnancy, severe diarrhea",
    description: "A classical formulation for digestive health and detoxification"
  },
  {
    id: 2,
    name: "Ashwagandha Churna",
    type: "Single Herb",
    category: "Nervous System",
    doshas: ["Vata"],
    ingredients: ["Ashwagandha root"],
    dosage: "3-6g with milk or honey",
    contraindications: "Hyperthyroidism, autoimmune conditions",
    description: "Adaptogenic herb for stress management and vitality"
  },
  {
    id: 3,
    name: "Brahmi Ghrita",
    type: "Classical",
    category: "Brain Tonic",
    doshas: ["Vata", "Pitta"],
    ingredients: ["Brahmi", "Ghee", "Various herbs"],
    dosage: "1-2 tsp twice daily",
    contraindications: "High cholesterol, liver disorders",
    description: "Medicated ghee for cognitive enhancement and mental clarity"
  },
  {
    id: 4,
    name: "Hingvastak Churna",
    type: "Classical",
    category: "Digestive",
    doshas: ["Vata", "Kapha"],
    ingredients: ["Hing", "Jeera", "Ajwain", "Pippali"],
    dosage: "2-4g before meals",
    contraindications: "Hyperacidity, bleeding disorders",
    description: "Digestive stimulant for improving appetite and digestion"
  },
  {
    id: 5,
    name: "Saraswatarishta",
    type: "Arishta",
    category: "Brain Tonic",
    doshas: ["Vata"],
    ingredients: ["Brahmi", "Shankhpushpi", "Jaggery"],
    dosage: "15-30ml twice daily after meals",
    contraindications: "Diabetes, alcohol sensitivity",
    description: "Fermented brain tonic for memory and concentration"
  }
];

const MedicineLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [doshaFilter, setDoshaFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredMedicines = mockMedicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medicine.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || medicine.category === categoryFilter;
    const matchesDosha = doshaFilter === 'all' || medicine.doshas.includes(doshaFilter);
    const matchesType = typeFilter === 'all' || medicine.type === typeFilter;
    
    return matchesSearch && matchesCategory && matchesDosha && matchesType;
  });

  const getDoshaColor = (dosha: string) => {
    const colors = {
      'Vata': 'bg-vata/10 text-vata border-vata/20',
      'Pitta': 'bg-pitta/10 text-pitta border-pitta/20',
      'Kapha': 'bg-kapha/10 text-kapha border-kapha/20'
    };
    return colors[dosha as keyof typeof colors] || 'bg-muted';
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'Classical': 'bg-primary/10 text-primary border-primary/20',
      'Single Herb': 'bg-accent/10 text-accent-foreground border-accent/20',
      'Arishta': 'bg-secondary/10 text-secondary-foreground border-secondary/20'
    };
    return colors[type as keyof typeof colors] || 'bg-muted';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Pill className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Medicine Library</h1>
          <p className="text-muted-foreground">Browse and manage Ayurvedic formulations</p>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="card-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Medicine Database</CardTitle>
              <CardDescription>Search and filter traditional Ayurvedic medicines</CardDescription>
            </div>
            <Button className="primary-gradient">
              <Plus className="h-4 w-4 mr-2" />
              Add Medicine
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search medicines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Digestive">Digestive</SelectItem>
                <SelectItem value="Nervous System">Nervous System</SelectItem>
                <SelectItem value="Brain Tonic">Brain Tonic</SelectItem>
                <SelectItem value="Respiratory">Respiratory</SelectItem>
              </SelectContent>
            </Select>

            <Select value={doshaFilter} onValueChange={setDoshaFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Dosha" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doshas</SelectItem>
                <SelectItem value="Vata">Vata</SelectItem>
                <SelectItem value="Pitta">Pitta</SelectItem>
                <SelectItem value="Kapha">Kapha</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Classical">Classical</SelectItem>
                <SelectItem value="Single Herb">Single Herb</SelectItem>
                <SelectItem value="Arishta">Arishta</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
              setDoshaFilter('all');
              setTypeFilter('all');
            }}>
              Clear Filters
            </Button>
          </div>

          {/* Results Stats */}
          <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
            <span>Showing {filteredMedicines.length} of {mockMedicines.length} medicines</span>
          </div>
        </CardContent>
      </Card>

      {/* Medicine Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedicines.map((medicine) => (
          <Card key={medicine.id} className="card-shadow hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{medicine.name}</CardTitle>
                  <CardDescription className="mt-1">{medicine.category}</CardDescription>
                </div>
                <Badge className={getTypeColor(medicine.type)}>
                  {medicine.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {medicine.description}
              </p>

              <div>
                <h4 className="font-medium text-sm mb-2">Suitable for Doshas:</h4>
                <div className="flex flex-wrap gap-1">
                  {medicine.doshas.map((dosha) => (
                    <Badge key={dosha} className={`${getDoshaColor(dosha)} text-xs`}>
                      {dosha}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2">Key Ingredients:</h4>
                <div className="flex flex-wrap gap-1">
                  {medicine.ingredients.slice(0, 3).map((ingredient, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {ingredient}
                    </Badge>
                  ))}
                  {medicine.ingredients.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{medicine.ingredients.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="bg-muted/30 p-3 rounded-lg">
                <div className="text-sm">
                  <p><span className="font-medium">Dosage:</span> {medicine.dosage}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
                <Button size="sm" className="flex-1 primary-gradient">
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Prescription
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMedicines.length === 0 && (
        <Card className="card-shadow">
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No medicines found matching your criteria</p>
            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
              setDoshaFilter('all');
              setTypeFilter('all');
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Info Panel */}
      <Card className="card-shadow bg-wellness-green/5 border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            <CardTitle>Medicine Preparation Guidelines</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">General Guidelines:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Take medicines at prescribed times</li>
                <li>• Use appropriate anupana (vehicle)</li>
                <li>• Consider patient's constitution</li>
                <li>• Monitor for any adverse reactions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Storage Instructions:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Store in cool, dry place</li>
                <li>• Keep away from direct sunlight</li>
                <li>• Use airtight containers</li>
                <li>• Check expiry dates regularly</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MedicineLibrary;