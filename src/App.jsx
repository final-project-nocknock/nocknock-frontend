import { RouterProvider } from "react-router-dom";

import ApplicationProvider from "./context/ApplicationProvider";
import ToastProvider from "./context/ToastProvider";
import router from "./router";

export default function App() {
  return (
    <ApplicationProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </ApplicationProvider>
  );
}
