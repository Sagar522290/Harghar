import { Navigate, Route, Routes } from "react-router-dom";
import RequireAdmin from "./components/RequireAdmin";
import { featurePages } from "./data/featurePages";
import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";
import Dashboard from "./pages/Dashboard";
import FeaturePage from "./pages/FeaturePage";
import InventoryPage from "./pages/InventoryPage";
import PricingPage from "./pages/PricingPage";
import OrdersPage from "./pages/OrdersPage";
import CustomersPage from "./pages/CustomersPage";
import ManagementPage from "./pages/ManagementPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RequireAdmin><Dashboard /></RequireAdmin>} />
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/signup" element={<AdminSignup />} />
      <Route path="/admin/dashboard" element={<RequireAdmin><Dashboard /></RequireAdmin>} />
      <Route path="/admin/products" element={<RequireAdmin><InventoryPage /></RequireAdmin>} />
      <Route path="/admin/pricing" element={<RequireAdmin><PricingPage /></RequireAdmin>} />
      <Route path="/admin/orders" element={<RequireAdmin><OrdersPage /></RequireAdmin>} />
      <Route path="/admin/customers" element={<RequireAdmin><CustomersPage /></RequireAdmin>} />
      <Route path="/admin/reviews" element={<RequireAdmin><ManagementPage moduleKey="reviews" /></RequireAdmin>} />
      <Route path="/admin/ai-messenger" element={<RequireAdmin><ManagementPage moduleKey="messenger" /></RequireAdmin>} />
      <Route path="/admin/devices" element={<RequireAdmin><ManagementPage moduleKey="devices" /></RequireAdmin>} />
      <Route path="/admin/staff" element={<RequireAdmin><ManagementPage moduleKey="staff" /></RequireAdmin>} />
      <Route path="/admin/settings" element={<RequireAdmin><ManagementPage moduleKey="settings" /></RequireAdmin>} />
      <Route path="/admin/ai-bi" element={<RequireAdmin><ManagementPage moduleKey="bi" /></RequireAdmin>} />
      {featurePages.map(({ path, ...page }) => (
        <Route
          key={path}
          path={path}
          element={<RequireAdmin><FeaturePage {...page} /></RequireAdmin>}
        />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
