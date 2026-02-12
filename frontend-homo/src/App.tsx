import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { Layout } from "./components/layout/Layout";
import { LoadingFallback } from "./components/LoadingFallback";
import { ScrollToTop } from "./components/ScrollToTop";

// Lazy load das páginas
const HomePage = lazy(() =>
  import("./components/pages/HomePage").then((module) => ({
    default: module.HomePage,
  })),
);
const InstructorsPageWrapper = lazy(() =>
  import("./components/pages/InstructorsPage").then((module) => ({
    default: module.InstructorsPageWrapper,
  })),
);
const InstructorProfilePage = lazy(() =>
  import("./components/pages/InstructorProfilePage").then((module) => ({
    default: module.InstructorProfilePage,
  })),
);
const StudentProfilePage = lazy(() =>
  import("./components/pages/StudentProfilePage").then((module) => ({
    default: module.StudentProfilePage,
  })),
);
const InstructorDashboardPage = lazy(() =>
  import("./components/pages/InstructorDashboardPage").then((module) => ({
    default: module.InstructorDashboardPage,
  })),
);
const AboutPageWrapper = lazy(() =>
  import("./components/pages/OtherPages").then((module) => ({
    default: module.AboutPageWrapper,
  })),
);
const FAQPageWrapper = lazy(() =>
  import("./components/pages/OtherPages").then((module) => ({
    default: module.FAQPageWrapper,
  })),
);
const HelpCenterPageWrapper = lazy(() =>
  import("./components/pages/OtherPages").then((module) => ({
    default: module.HelpCenterPageWrapper,
  })),
);
const TermsPageWrapper = lazy(() =>
  import("./components/pages/OtherPages").then((module) => ({
    default: module.TermsPageWrapper,
  })),
);
const PrivacyPageWrapper = lazy(() =>
  import("./components/pages/OtherPages").then((module) => ({
    default: module.PrivacyPageWrapper,
  })),
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <HomePage />
                </Suspense>
              }
            />
            <Route
              path="instrutores"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <InstructorsPageWrapper />
                </Suspense>
              }
            />
            <Route
              path="instrutor/:id"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <InstructorProfilePage />
                </Suspense>
              }
            />
            <Route
              path="sobre"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <AboutPageWrapper />
                </Suspense>
              }
            />
            <Route
              path="faq"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <FAQPageWrapper />
                </Suspense>
              }
            />
            <Route
              path="suporte"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <HelpCenterPageWrapper />
                </Suspense>
              }
            />
            <Route
              path="termos"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <TermsPageWrapper />
                </Suspense>
              }
            />
            <Route
              path="privacidade"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <PrivacyPageWrapper />
                </Suspense>
              }
            />
            <Route
              path="perfil-aluno"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <StudentProfilePage />
                </Suspense>
              }
            />
            <Route
              path="dashboard-instrutor"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <InstructorDashboardPage />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
