import { Navigate, Route, Routes } from "react-router-dom";
import RequireAdmin from "./components/RequireAdmin";
import { featurePages } from "./data/featurePages";
import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";
import Dashboard from "./pages/Dashboard";
import FeaturePage from "./pages/FeaturePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RequireAdmin><Dashboard /></RequireAdmin>} />
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/signup" element={<AdminSignup />} />
      <Route path="/admin/dashboard" element={<RequireAdmin><Dashboard /></RequireAdmin>} />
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
