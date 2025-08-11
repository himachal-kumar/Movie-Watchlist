import { Route, Routes } from "react-router-dom";
import AuthanticatedLayout from "./layouts/Authanticated";
import BasicLayout from "./layouts/Basic";
import ForgotPassword from "./pages/forgot-password";
import Home from "./pages/homepage";
import Login from "./pages/login";
import Profile from "./pages/profile";
import Register from "./pages/register";
import ResetPassword from "./pages/reset-password";
import Movies from "./pages/movies";
import MovieDetails from "./pages/movie-details";
import ThemeToggle from "./components/ThemeToggle";

interface AppProps {
  toggleTheme?: () => void;
}

function App({ toggleTheme }: AppProps) {
  return (
    <>
      {toggleTheme && (
        <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 1100 }}>
          <ThemeToggle onToggle={toggleTheme} />
        </div>
      )}
      <Routes>
        <Route element={<AuthanticatedLayout toggleTheme={toggleTheme} />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
        </Route>
        <Route element={<BasicLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
