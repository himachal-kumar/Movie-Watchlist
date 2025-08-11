import Box from "@mui/material/Box";
import * as React from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../services/api";
import { useAppSelector } from "../store/store";
import Navigation from "../components/Navigation";

interface AuthenticatedLayoutProps {
  toggleTheme?: () => void;
}

export default function Authanticated({ toggleTheme }: AuthenticatedLayoutProps) {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const navigation = useNavigate();
  const [logoutUser] = useLogoutMutation();

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (route?: "profile" | "logout") => {
    return () => {
      if (route) {
        if (route == "logout") {
          logoutUser();
        } else {
          navigation("/" + route);
        }
      }
      setAnchorEl(null);
    };
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      {toggleTheme && <Navigation toggleTheme={toggleTheme} />}
      <Box sx={{ mt: 2 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
