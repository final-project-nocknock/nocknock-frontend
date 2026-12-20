import { RouterProvider } from "react-router-dom";

import ApplicationProvider from "./context/ApplicationProvider";
import router from "./router";

export default function App() {
  return (
    <ApplicationProvider>
      <RouterProvider router={router} />
    </ApplicationProvider>
  );
}
