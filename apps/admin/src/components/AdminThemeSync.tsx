import { useLayoutEffect } from "react";
import { useAppSelector } from "../redux/hooks";

function AdminThemeSync() {
  const theme = useAppSelector((state) => state.theme.mode);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("harghar-admin-theme", theme);
    } catch (error) {
      console.warn("Unable to save the admin theme preference.", error);
    }
  }, [theme]);

  return null;
}

export default AdminThemeSync;
