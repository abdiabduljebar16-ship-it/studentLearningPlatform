import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";

function App() {
  const isDashboard = window.location.pathname === "/dashboard";

  return isDashboard ? <DashboardPage /> : <LandingPage />;
}

export default App;