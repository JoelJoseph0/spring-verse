import React from "react";
import ReactDOM from "react-dom/client";

import App from "./app/App";
import { UserProvider } from "./features/auth/context/UserContext";
import { NotificationProvider } from "./features/gamification/context/NotificationContext";

import "./index.css";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/gamification.css";
import "./styles/modern-ui.css";
import "./styles/coding-challenge.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </UserProvider>
  </React.StrictMode>
);