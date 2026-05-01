import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { SettingsProvider } from "./context/SettingsContext";

import Layout from "./components/Layout";
import Login from "./components/login/Login";
import Users from "./components/Users";
import Dashboard from "./components/Admin";
import Books from "./components/Books";
import Settings from "./components/settings/Settings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "login", element: <Login /> },
      { path: "users", element: <Users /> },
      { path: "settings", element: <Settings /> },
      { path: "books", element: <Books /> },
    ],
  },
]);

function App() {
  return (
    <SettingsProvider>
      <RouterProvider router={router} />
    </SettingsProvider>
  );
}

export default App;