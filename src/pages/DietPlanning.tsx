import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Apple, Leaf, Calendar, Clock, Plus, Trash2 } from 'lucide-react';

const mockPatients = [
  { id: 1, name: "Rajesh Kumar", dosha: "Vata-Pitta" },
  { id: 2, name: "Priya Sharma", dosha: "Kapha" },
  { id: 3, name: "Amit Patel", dosha: "Pitta" },
];

const seasonalFoods = {
  spring: ["Leafy greens", "Sprouts", "Light grains", "Herbal teas"],
  summer: ["Cooling fruits", "Cucumber", "Coconut water", "Mint"],
  autumn: ["Root vegetables", "Warming spices", "Nuts", "Ghee"],
  winter: ["Warming foods", "Ginger", "Hot soups", "Dried fruits"]
};

const doshaFoods = {
  vata: ["Warm foods", "Oily foods", "Sweet fruits", "Cooked grains"],
  pitta: ["Cool foods", "Bitter vegetables", "Sweet dairy", "Mild spices"],
  kapha: ["Light foods", "Spicy foods", "Bitter herbs", "Dry grains"]
};

const DietPlanning = () => {
  const { toast } = useToast();
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('');
  const [selectedMeals, setSelectedMeals] = useState({
    breakfast: '',
    lunch: '',
    dinner: '',
    snacks: ''
  });
  const [dietPlan, setDietPlan] = useState<any[]>([]);
  const [showPlan, setShowPlan] = useState(false);

  const generateDietPlan = () => {
    if (!selectedPatient || !selectedSeason) {
      toast({
        title: "Missing Information",
        description: "Please select patient and season",
        variant: "destructive"
      });
      return;
    }

    const patient = mockPatients.find(p => p.id.toString() === selectedPatient);
    const dosha = patient?.dosha.toLowerCase().split('-')[0] || 'vata';
    
    const plan = [
      {
        meal: "Breakfast",
        time: "7:00 AM",
        foods: [`${seasonalFoods[selectedSeason as keyof typeof seasonalFoods][0]}`, `${doshaFoods[dosha as keyof typeof doshaFoods][0]}`],
        notes: "Start with warm water and lemon"
      },
      {
        meal: "Lunch", 
        time: "12:00 PM",
        foods: [`${seasonalFoods[selectedSeason as keyof typeof seasonalFoods][1]}`, `${doshaFoods[dosha as keyof typeof doshaFoods][1]}`],
        notes: "Largest meal of the day"
      },
      {
        meal: "Dinner",
        time: "6:00 PM", 
        foods: [`${seasonalFoods[selectedSeason as keyof typeof seasonalFoods][2]}`, `${doshaFoods[dosha as keyof typeof doshaFoods][2]}`],
        notes: "Light and early dinner"
      },
      {
        meal: "Snacks",
        time: "4:00 PM",
        foods: [`${seasonalFoods[selectedSeason as keyof typeof seasonalFoods][3]}`, `${doshaFoods[dosha as keyof typeof doshaFoods][3]}`],
        notes: "Optional healthy snack"
      }
    ];

    setDietPlan(plan);
    setShowPlan(true);
    
    toast({
      title: "Diet Plan Generated",
      description: `Personalized plan created for ${patient?.name}`,
    });
  };

  const getDoshaColor = (dosha: string) => {
    if (dosha.includes('Vata')) return 'text-vata bg-vata/10 border-vata/20';
    if (dosha.includes('Pitta')) return 'text-pitta bg-pitta/10 border-pitta/20';
    if (dosha.includes('Kapha')) return 'text-kapha bg-kapha/10 border-kapha/20';
    return 'bg-muted';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Apple className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Diet Planning</h1>
          <p className="text-muted-foreground">Create personalized Ayurvedic diet plans</p>
        </div>
      </div>

      {/* Diet Plan Configuration */}
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle>Create Diet Plan</CardTitle>
          <CardDescription>Configure personalized diet based on dosha and season</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Select Patient</Label>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose patient..." />
                </SelectTrigger>
                <SelectContent>
                  {mockPatients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id.toString()}>
                      <div className="flex items-center gap-2">
                        <span>{patient.name}</span>
                        <Badge className={`${getDoshaColor(patient.dosha)} text-xs`}>
                          {patient.dosha}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Current Season</Label>
              <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                <SelectTrigger>
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select season..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="spring">Spring (Kapha Season)</SelectItem>
                  <SelectItem value="summer">Summer (Pitta Season)</SelectItem>
                  <SelectItem value="autumn">Autumn (Vata Season)</SelectItem>
                  <SelectItem value="winter">Winter (Kapha Season)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-center">
            <Button onClick={generateDietPlan} className="primary-gradient" size="lg">
              <Leaf className="h-4 w-4 mr-2" />
              Generate Diet Plan
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Generated Diet Plan */}
      {showPlan && (
        <Card className="card-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Personalized Diet Plan</CardTitle>
                <CardDescription>
                  For {mockPatients.find(p => p.id.toString() === selectedPatient)?.name} - {selectedSeason} season
                </CardDescription>
              </div>
              <Badge className={getDoshaColor(mockPatients.find(p => p.id.toString() === selectedPatient)?.dosha || '')}>
                {mockPatients.find(p => p.id.toString() === selectedPatient)?.dosha}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Meal</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Recommended Foods</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dietPlan.map((meal, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {meal.meal}
                        </div>
                      </TableCell>
                      <TableCell>{meal.time}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {meal.foods.map((food: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {food}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {meal.notes}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="mt-6 p-4 bg-wellness-green/20 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" />
                Dietary Guidelines
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Eat at regular times daily</li>
                <li>• Chew food thoroughly and eat mindfully</li>
                <li>• Drink warm water throughout the day</li>
                <li>• Avoid ice-cold drinks and foods</li>
                <li>• Include all six tastes (sweet, sour, salty, bitter, pungent, astringent)</li>
              </ul>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline">
                Save as Template
              </Button>
              <Button className="primary-gradient">
                Send to Patient
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DietPlanning;