import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import HomePage from "@/pages/HomePage";
import CreatePage from "@/pages/CreatePage";
import DetailPage from "@/pages/DetailPage";
import SearchPage from "@/pages/SearchPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 pt-16">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/create" component={CreatePage} />
          <Route path="/art/:id" component={DetailPage} />
          <Route path="/search" component={SearchPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}

export default App;
