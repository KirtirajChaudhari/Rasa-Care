import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { 
  Activity, 
  Brain, 
  Heart, 
  Leaf, 
  Wind, 
  Flame, 
  Mountain 
} from 'lucide-react';

// Mock patient data for selection
const mockPatients = [
  { id: 1, name: "Rajesh Kumar", age: 45 },
  { id: 2, name: "Priya Sharma", age: 32 },
  { id: 3, name: "Amit Patel", age: 28 },
  { id: 4, name: "Sunita Rani", age: 55 }
];

// Sample dosha analysis data
const doshaData = [
  { name: 'Vata', value: 40, color: 'hsl(var(--vata))' },
  { name: 'Pitta', value: 35, color: 'hsl(var(--pitta))' },
  { name: 'Kapha', value: 25, color: 'hsl(var(--kapha))' }
];

const characteristicsData = [
  { category: 'Physical', vata: 8, pitta: 6, kapha: 4 },
  { category: 'Mental', vata: 7, pitta: 8, kapha: 5 },
  { category: 'Emotional', vata: 6, pitta: 5, kapha: 8 },
  { category: 'Digestive', vata: 5, pitta: 9, kapha: 6 }
];

const DoshaAnalysis = () => {
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [analysisGenerated, setAnalysisGenerated] = useState(false);

  const handleGenerateAnalysis = () => {
    if (!selectedPatient) return;
    setAnalysisGenerated(true);
  };

  const getDoshaIcon = (dosha: string) => {
    const icons = {
      'Vata': Wind,
      'Pitta': Flame,
      'Kapha': Mountain
    };
    const Icon = icons[dosha as keyof typeof icons];
    return Icon ? <Icon className="h-5 w-5" /> : null;
  };

  const getDoshaDescription = (dosha: string) => {
    const descriptions = {
      'Vata': 'Air and Space elements. Governs movement, breathing, and nervous system.',
      'Pitta': 'Fire and Water elements. Controls digestion, metabolism, and body temperature.',
      'Kapha': 'Earth and Water elements. Maintains structure, immunity, and lubrication.'
    };
    return descriptions[dosha as keyof typeof descriptions] || '';
  };

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value, name }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="font-medium"
      >
        {`${value}%`}
      </text>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Activity className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Dosha Analysis</h1>
          <p className="text-muted-foreground">Ayurvedic constitutional analysis for patients</p>
        </div>
      </div>

      {/* Patient Selection */}
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle>Select Patient for Analysis</CardTitle>
          <CardDescription>Choose a registered patient to perform dosha analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Choose patient..." />
              </SelectTrigger>
              <SelectContent>
                {mockPatients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id.toString()}>
                    {patient.name} ({patient.age} years)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              onClick={handleGenerateAnalysis}
              disabled={!selectedPatient}
              className="primary-gradient"
            >
              <Brain className="h-4 w-4 mr-2" />
              Generate Analysis
            </Button>
          </div>
        </CardContent>
      </Card>

      {analysisGenerated && (
        <>
          {/* Dosha Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>Dosha Distribution</CardTitle>
                <CardDescription>Constitutional breakdown of the three doshas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={doshaData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderCustomLabel}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {doshaData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>Dosha Characteristics</CardTitle>
                <CardDescription>Detailed analysis across different aspects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={characteristicsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="vata" fill="hsl(var(--vata))" name="Vata" />
                      <Bar dataKey="pitta" fill="hsl(var(--pitta))" name="Pitta" />
                      <Bar dataKey="kapha" fill="hsl(var(--kapha))" name="Kapha" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dosha Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doshaData.map((dosha) => (
              <Card key={dosha.name} className="card-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    {getDoshaIcon(dosha.name)}
                    <CardTitle style={{ color: dosha.color }}>{dosha.name}</CardTitle>
                  </div>
                  <CardDescription>{getDoshaDescription(dosha.name)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Dominance Level</span>
                      <span className="text-sm text-muted-foreground">{dosha.value}%</span>
                    </div>
                    <Progress value={dosha.value} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium">Key Traits:</h4>
                    {dosha.name === 'Vata' && (
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Creative and energetic</li>
                        <li>• Quick thinking</li>
                        <li>• Tendency towards anxiety</li>
                        <li>• Variable appetite</li>
                      </ul>
                    )}
                    {dosha.name === 'Pitta' && (
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Strong leadership</li>
                        <li>• Good digestion</li>
                        <li>• Competitive nature</li>
                        <li>• Heat sensitivity</li>
                      </ul>
                    )}
                    {dosha.name === 'Kapha' && (
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Calm and stable</li>
                        <li>• Strong immunity</li>
                        <li>• Slow metabolism</li>
                        <li>• Loyal and caring</li>
                      </ul>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recommendations */}
          <Card className="card-shadow">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-primary" />
                <CardTitle>Treatment Recommendations</CardTitle>
              </div>
              <CardDescription>Personalized suggestions based on dosha analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    Lifestyle Recommendations
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <Badge variant="outline" className="text-xs">Vata</Badge>
                      <span>Regular routine, warm foods, gentle exercise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Badge variant="outline" className="text-xs">Pitta</Badge>
                      <span>Cooling foods, moderate exercise, stress management</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Badge variant="outline" className="text-xs">Kapha</Badge>
                      <span>Light foods, vigorous exercise, stimulating activities</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-primary" />
                    Dietary Guidelines
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-vata font-medium">Vata:</span>
                      <span>Warm, moist, grounding foods. Avoid cold, dry items</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pitta font-medium">Pitta:</span>
                      <span>Cool, sweet, bitter tastes. Limit spicy, sour foods</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-kapha font-medium">Kapha:</span>
                      <span>Light, warm, spicy foods. Reduce heavy, oily items</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default DoshaAnalysis;