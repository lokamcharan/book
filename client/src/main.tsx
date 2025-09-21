import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";   // ✅ import Provider
import { store } from "./app/Store";      // ✅ import your Redux store
import App from "./App";
import CssBaseline from "@mui/material/CssBaseline";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>   {/* ✅ Wrap the entire app with Provider */}
      <CssBaseline />
      <App />
    </Provider>
  </React.StrictMode>
);
