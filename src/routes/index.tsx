import { createBrowserRouter, Navigate } from "react-router-dom";
import { lazy } from "react";

// Layouts
import MainLayout from "@/components/layout/MainLayout";
import AuthLayout from "@/components/layout/AuthLayout";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Auth Guard
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";
import PublicOnlyRoute from "@/features/auth/components/PublicOnlyRoute";

// Loading component (used by LazyWrapper)

// Lazy load pages
const HomePage = lazy(() => import("@/pages/Home/HomePage"));
const LoginPage = lazy(() => import("@/pages/Auth/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/Auth/RegisterPage"));
const PostListPage = lazy(() => import("@/pages/Posts/PostListPage"));
const PostDetailPage = lazy(() => import("@/pages/Posts/PostDetailPage"));
const DashboardPage = lazy(() => import("@/pages/Dashboard/DashboardPage"));
const DashboardPostsPage = lazy(
  () => import("@/pages/Dashboard/DashboardPostsPage")
);
const DashboardProfilePage = lazy(
  () => import("@/pages/Dashboard/DashboardProfilePage")
);
const DashboardSettingsPage = lazy(
  () => import("@/pages/Dashboard/DashboardSettingsPage")
);
const DashboardPostCreatePage = lazy(
  () => import("@/pages/Dashboard/DashboardPostCreatePage")
);
const DashboardPostEditPage = lazy(
  () => import("@/pages/Dashboard/DashboardPostEditPage")
);
const APIDemo = lazy(() => import("@/components/demo/APIDemo"));

// Wrapper for lazy components
import LazyWrapper from "../components/common/LazyWrapper";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyWrapper>
            <HomePage />
          </LazyWrapper>
        ),
      },
      {
        path: "posts",
        children: [
          {
            index: true,
            element: (
              <LazyWrapper>
                <PostListPage />
              </LazyWrapper>
            ),
          },
          {
            path: ":slug",
            element: (
              <LazyWrapper>
                <PostDetailPage />
              </LazyWrapper>
            ),
          },
        ],
      },
      {
        path: "demo",
        element: (
          <LazyWrapper>
            <APIDemo />
          </LazyWrapper>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: (
      <PublicOnlyRoute>
        <AuthLayout />
      </PublicOnlyRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" replace />,
      },
      {
        path: "login",
        element: (
          <LazyWrapper>
            <LoginPage />
          </LazyWrapper>
        ),
      },
      {
        path: "register",
        element: (
          <LazyWrapper>
            <RegisterPage />
          </LazyWrapper>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <LazyWrapper>
            <DashboardPage />
          </LazyWrapper>
        ),
      },
      {
        path: "posts",
        element: (
          <LazyWrapper>
            <DashboardPostsPage />
          </LazyWrapper>
        ),
      },
      {
        path: "posts/new",
        element: (
          <LazyWrapper>
            <DashboardPostCreatePage />
          </LazyWrapper>
        ),
      },
      {
        path: "posts/edit/:id",
        element: (
          <LazyWrapper>
            <DashboardPostEditPage />
          </LazyWrapper>
        ),
      },
      {
        path: "profile",
        element: (
          <LazyWrapper>
            <DashboardProfilePage />
          </LazyWrapper>
        ),
      },
      {
        path: "settings",
        element: (
          <LazyWrapper>
            <DashboardSettingsPage />
          </LazyWrapper>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
