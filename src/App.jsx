import "./App.css";
import { Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Layout from "../components/layout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import Products from "./pages/Products";

function App() {
  const navList = [
    { path: "/about", element: <About /> },
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
      path: "/products",
      element: <Products />,
    },
  ];
  const authRoutes = [
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <SignUp /> },
    {
      path: "*",
      element: <NotFound />,
    },
  ];
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        {navList.map((r, idx) => (
          <Route key={idx} path={r.path} element={r.element} />
        ))}
      </Route>
      {authRoutes.map((r, idx) => (
        <Route key={idx} path={r.path} element={r.element} />
      ))}
    </Routes>
  );
}

export default App;
