import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Lead } from "@shared/schema";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { FileCog, FileSpreadsheet, RefreshCw, CheckCircle2 } from "lucide-react";

export default function AdminDashboard() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const { toast } = useToast();
  
  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['/api/leads'],
    queryFn: () => apiRequest<Lead[]>('GET', '/api/leads'),
    enabled: authenticated,
    refetchInterval: 10000, // Refetch every 10 seconds
    staleTime: 5000,
    gcTime: 60000, // 1 minute
    retry: 3,
  });
  
  // Mutation for exporting all leads to Google Sheets
  const exportAllMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', '/api/leads/export');
    },
    onSuccess: (data) => {
      toast({
        title: "Export Successful",
        description: `${data.count} leads exported to Google Sheets`,
        duration: 5000,
      });
    },
    onError: (error) => {
      toast({
        title: "Export Failed",
        description: "Could not export leads to Google Sheets. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
      console.error("Export error:", error);
    },
  });
  
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password authentication - in a real app, use proper auth
    if (password === "admin123") {
      setAuthenticated(true);
    } else {
      alert("Incorrect password");
    }
  };
  
  if (!authenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>
              Enter the admin password to view lead information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-2 text-gray-500"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 px-4 bg-primary text-white rounded"
              >
                Login
              </button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[600px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  // Prepare data for charts
  const educationData = leads.reduce((acc, lead) => {
    const eduLevel = lead.education || "Not specified";
    const existing = acc.find(item => item.name === eduLevel);
    
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: eduLevel, value: 1 });
    }
    
    return acc;
  }, [] as { name: string; value: number }[]);
  
  const scoreData = leads.map(lead => ({
    name: lead.name || `Lead ${lead.id}`,
    verbal: lead.verbalScore || 0,
    quantitative: lead.quantScore || 0,
    total: (lead.verbalScore || 0) + (lead.quantScore || 0)
  }));
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];
  
  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{leads.length}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Average GRE Score</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">
              {leads.length > 0
                ? Math.round(
                    leads.reduce(
                      (acc, lead) => acc + ((lead.verbalScore || 0) + (lead.quantScore || 0)),
                      0
                    ) / leads.length
                  )
                : 0}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{leads.slice(-5).length}</p>
            <p className="text-sm text-gray-500">in the last day</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="leads" className="w-full">
        <TabsList>
          <TabsTrigger value="leads">Leads Table</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="leads" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Leads</CardTitle>
              <CardDescription>
                Comprehensive list of all leads captured through the GRE assessment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button
                  onClick={() => exportAllMutation.mutate()}
                  disabled={exportAllMutation.isPending || leads.length === 0}
                  className="flex items-center gap-2"
                  variant="outline"
                >
                  {exportAllMutation.isPending ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <FileSpreadsheet className="h-4 w-4" />
                      Export to Google Sheets
                    </>
                  )}
                </Button>
              </div>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Education</TableHead>
                      <TableHead>Target Countries</TableHead>
                      <TableHead>Verbal</TableHead>
                      <TableHead>Quant</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-10">
                          No leads found
                        </TableCell>
                      </TableRow>
                    ) : (
                      leads.map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell>{lead.name || "—"}</TableCell>
                          <TableCell>{lead.email}</TableCell>
                          <TableCell>{lead.phone || "—"}</TableCell>
                          <TableCell>{lead.education || "—"}</TableCell>
                          <TableCell>{lead.targetCountries ? lead.targetCountries.join(", ") : "—"}</TableCell>
                          <TableCell>{lead.verbalScore || 0}</TableCell>
                          <TableCell>{lead.quantScore || 0}</TableCell>
                          <TableCell>{(lead.verbalScore || 0) + (lead.quantScore || 0)}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analytics" className="space-y-6">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5" />
                Google Sheets Integration
              </CardTitle>
              <CardDescription>
                Export and manage your leads data in Google Sheets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div>
                  <p className="mb-2 text-sm text-gray-600">
                    Automatically export leads to Google Sheets when they're submitted
                  </p>
                  <p className="text-sm text-gray-500">
                    Use the button to manually export all {leads.length} leads
                  </p>
                </div>
                <Button
                  onClick={() => exportAllMutation.mutate()}
                  disabled={exportAllMutation.isPending || leads.length === 0}
                  className="flex items-center gap-2"
                >
                  {exportAllMutation.isPending ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <FileSpreadsheet className="h-4 w-4" />
                      Export All Leads
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
            <CardFooter className="bg-gray-50 text-sm text-gray-500 py-3 px-6 flex justify-between items-center">
              <span>
                Last export status: {exportAllMutation.isSuccess ? (
                  <span className="text-green-600 font-medium inline-flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Success
                  </span>
                ) : exportAllMutation.isError ? (
                  <span className="text-red-600 font-medium">Failed</span>
                ) : (
                  <span className="text-gray-400">Not exported yet</span>
                )}
              </span>
              {import.meta.env.VITE_GOOGLE_SHEET_ID && (
                <a 
                  href={`https://docs.google.com/spreadsheets/d/${import.meta.env.VITE_GOOGLE_SHEET_ID}`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  View in Google Sheets
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              )}
            </CardFooter>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Score Distribution</CardTitle>
                <CardDescription>
                  Breakdown of verbal and quantitative scores for all leads
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={scoreData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="verbal" name="Verbal" fill="#8884d8" />
                    <Bar dataKey="quantitative" name="Quantitative" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Education Level Distribution</CardTitle>
                <CardDescription>
                  Breakdown of leads by education level
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={educationData}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {educationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}