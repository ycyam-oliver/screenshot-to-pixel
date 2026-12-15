import { Navigate, createBrowserRouter, type RouteObject } from "react-router";

import { NotFound, RootErrorBoundary, RootLayout } from "@/components/RootLayout";
import { RequireAuth } from "@/components/RequireAuth";
import AppDashboard from "@/pages/AppDashboard";
import Index from "@/pages/Index";
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RootErrorBoundary />,
    children: [
      { index: true, element: <Index /> },
      { path: "auth", element: <SignIn /> },
      { path: "signup", element: <SignUp /> },
      // Friendly aliases for the sign-in and sign-up pages.
      { path: "sign-in", element: <Navigate to="/auth" replace /> },
      { path: "sign-up", element: <Navigate to="/signup" replace /> },
      {
        element: <RequireAuth />,
        children: [{ path: "app", element: <AppDashboard /> }],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
