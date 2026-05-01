import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/Home";
import RecipesPage from "@/pages/Recipes";
import RecipeDetailPage from "@/pages/RecipeDetail";
import WeeklyMenuPage from "@/pages/WeeklyMenu";
import FoodBankPage from "@/pages/FoodBank";
import CalculatorPage from "@/pages/Calculator";
import ArticlesPage from "@/pages/Articles";
import ArticleDetailPage from "@/pages/ArticleDetail";
import AboutPage from "@/pages/About";
import SignInPage from "@/pages/SignIn";
import SignUpPage from "@/pages/SignUp";
import ProfilePage from "@/pages/Profile";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/recipes" component={RecipesPage} />
      <Route path="/recipes/:id" component={RecipeDetailPage} />
      <Route path="/weekly-menu" component={WeeklyMenuPage} />
      <Route path="/food-bank" component={FoodBankPage} />
      <Route path="/calculator" component={CalculatorPage} />
      <Route path="/articles" component={ArticlesPage} />
      <Route path="/articles/:id" component={ArticleDetailPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/signin" component={SignInPage} />
      <Route path="/signup" component={SignUpPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
