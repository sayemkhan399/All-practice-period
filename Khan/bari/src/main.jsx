import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Error from './Components/Error.jsx'
import User from './Components/User.jsx'
import About from './Components/About.jsx'
import Salat from './Components/Salat.jsx'
import Profile from './Components/Profile.jsx'
import ChatGroup from './Components/ChatGroup.jsx'
import Dashboard from './Components/Dashboard.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [{
       path: "about", 
       element: <About />,
    },
    {
      path: "salat",
      element: <Salat />,
    },
    {
      path: "profile",
      element: <Profile />,
    },
    {
      path: "user",
      element: <User />,
    },
    {
      path: "chat-group",
      element: <ChatGroup />,
    },
    {
      path: "dashboard",
      element: <Dashboard />,
    } 
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
