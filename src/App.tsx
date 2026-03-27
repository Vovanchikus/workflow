import React from "react";
import { Routes, Route } from "react-router-dom";
import IndexPage from "./pages/index";
import AllWorkflowPage from "./pages/all-workflow/Page";
import RootLayout from "@/app/layout";

export default function App() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/all-workflow" element={<AllWorkflowPage />} />
        {/* Add additional routes here, mapping to wrappers in /src/pages */}
      </Routes>
    </RootLayout>
  );
}
