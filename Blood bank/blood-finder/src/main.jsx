import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Errorpage from "./components/Errorpage.jsx";
import "./index.css";
import App from "./App.jsx";

import Map from "./components/Map";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Doners from "./components/Doners.jsx";
import Request from "./components/Request.jsx";
import Profile from "./components/Profile.jsx";
import Home from "./components/Home.jsx";
import LoginPage from "./components/Form/LoginPage.jsx";
import AccountPage from "./components/Form/AccountPage.jsx";
import AuthProvider from "./providers/AuthProvider.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Errorpage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "sinup",
        element: <AccountPage />,
      },
      {
        path: "map",
        element: <Map />,
      },
      {
        path: "doners",
        element: <Doners />,
        loader: ()=> fetch("http://localhost:5005/users")
      },
      {
        path: "request",
        element: <Request />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
