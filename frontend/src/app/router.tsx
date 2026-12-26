import type { ReactElement } from "react"
import { createBrowserRouter } from "react-router-dom"
import { PlaceholderPage } from "@/components/common/PlaceholderPage"
import { RequireRole } from "@/features/auth/RequireRole"
import { AppShell } from "@/layouts/AppShell"
import { accountNav, adminNav, instructorNav, publicNav } from "@/layouts/nav"
import type { NavGroup } from "@/layouts/nav"
import { PublicLayout } from "@/layouts/PublicLayout"
import { HomePage } from "@/features/home/HomePage"
import { LoginPage } from "@/features/auth/LoginPage"
import { SignupPage } from "@/features/auth/SignupPage"
import { TrackPage } from "@/features/bookings/TrackPage"
import { CheckoutPage } from "@/features/checkout/CheckoutPage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { ClassesPage } from "@/features/classes/ClassesPage"
import { InstructorProfilePage } from "@/features/instructors/InstructorProfilePage"
import { InstructorsPage } from "@/features/instructors/InstructorsPage"

const publicPages: Record<string, ReactElement> = {
  "/classes": <ClassesPage />,
  "/track": <TrackPage />,
  "/instructors": <InstructorsPage />,
}

// Turns a nav config into child routes (placeholders until each page is built).
const portalRoutes = (groups: NavGroup[], base: string) =>
  groups
    .flatMap((g) => g.items)
    .map((item) =>
      item.to === base
        ? { index: true, element: <PlaceholderPage title={item.label} /> }
        : { path: item.to.replace(`${base}/`, ""), element: <PlaceholderPage title={item.label} /> },
    )

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      ...publicNav.map((item) => ({
        path: item.to.slice(1),
        element: publicPages[item.to] ?? <PlaceholderPage title={item.label} />,
          })),
          { path: "checkout", element: <CheckoutPage /> },
          { path: "login", element: <LoginPage /> },
          { path: "signup", element: <SignupPage /> },
          { path: "instructors/:id", element: <InstructorProfilePage /> },
    ],
  },
  {
    path: "/account",
    element: <RequireRole roles={["customer"]} />,
    children: [{ element: <AppShell title="My account" groups={accountNav} />, children: portalRoutes(accountNav, "/account") }],
  },
  {
    path: "/instructor",
    element: <RequireRole roles={["instructor"]} />,
    children: [
      { element: <AppShell title="Instructor portal" groups={instructorNav} />, children: portalRoutes(instructorNav, "/instructor") },
    ],
  },
  {
    path: "/admin",
    element: <RequireRole roles={["admin"]} />,
    children: [{ element: <AppShell title="Admin" groups={adminNav} />, children: portalRoutes(adminNav, "/admin") }],
  },
  { path: "*", element: <NotFoundPage /> },
])