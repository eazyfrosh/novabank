import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from '@/pages/NotFound';
import HomeEnhanced from './pages/HomeEnhanced';
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { AccountProvider } from "./contexts/AccountContext";
import { DebitCardProvider } from "./contexts/DebitCardContext";
import Home from './pages/HomeEnhanced';
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Services from "./pages/Services";
import About from "./pages/About";
import DashboardNew from "./pages/DashboardNew";
import Transfer from "./pages/Transfer";
import TransactionHistoryNew from "./pages/TransactionHistoryNew";
import Settings from "./pages/Settings";
import ProtectedRoute from "./components/ProtectedRoute";


function Router() {
  return (
    <Switch>
      {/* Public Pages */}
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/about" component={About} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      
      {/* Protected Dashboard Routes */}
      <Route path="/dashboard">
        <ProtectedRoute>
          <DashboardNew />
        </ProtectedRoute>
      </Route>
      <Route path="/transfer">
        <ProtectedRoute>
          <Transfer />
        </ProtectedRoute>
      </Route>
      <Route path="/transactions">
        <ProtectedRoute>
          <TransactionHistoryNew />
        </ProtectedRoute>
      </Route>
      <Route path="/settings">
        <ProtectedRoute>
          <Settings />
        </ProtectedRoute>
      </Route>
      
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <AuthProvider>
            <AccountProvider>
              <DebitCardProvider>
                <Router />
              </DebitCardProvider>
            </AccountProvider>
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
