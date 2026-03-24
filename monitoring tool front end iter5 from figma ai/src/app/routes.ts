import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Dashboard from "./pages/Dashboard";
import Metrics from "./pages/Metrics";
import PipelineDetails from "./pages/PipelineDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "metrics", Component: Metrics },
      { path: "pipeline/:id", Component: PipelineDetails },
    ],
  },
]);
