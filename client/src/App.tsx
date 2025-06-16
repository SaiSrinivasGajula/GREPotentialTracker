import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AdminDashboard from "@/components/AdminDashboard";
import MockToefl from "@/pages/MockToefl";
import SopLorScreening from "@/pages/SopLorScreening";
import MockVisaInterview from "@/pages/MockVisaInterview";
import GreReadiness from "@/pages/GreReadiness";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/gre-readiness" component={GreReadiness} />
      <Route path="/mock-toefl" component={MockToefl} />
      <Route path="/sop-lor-screening" component={SopLorScreening} />
      <Route path="/mock-visa-interview" component={MockVisaInterview} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
