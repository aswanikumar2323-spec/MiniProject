import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "stream-chat-react/dist/css/index.css";
import App from "./App.jsx";
import "./index.css";

import { BrowserRouter } from "react-router";


import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./index.css";

console.log(
  "CSS test:",
  getComputedStyle(document.body).backgroundColor
);


const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
