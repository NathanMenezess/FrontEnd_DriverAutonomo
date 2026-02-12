import { useNavigate } from "react-router-dom";
import { AboutPage } from "../AboutPage";
import { FAQPage } from "../FAQPage";
import { HelpCenterPage } from "../HelpCenterPage";
import { TermsPage } from "../TermsPage";
import { PrivacyPage } from "../PrivacyPage";

// Mapeia nomes antigos de páginas para rotas do React Router
const pageRouteMap: Record<string, string> = {
  home: "/",
  about: "/sobre",
  instructors: "/instrutores",
  faq: "/faq",
  help: "/suporte",
  suporte: "/suporte",
  terms: "/termos",
  privacy: "/privacidade",
  privacidade: "/privacidade",
};

export function AboutPageWrapper() {
  const navigate = useNavigate();
  return <AboutPage onNavigate={(page) => navigate(pageRouteMap[page] || `/${page}`)} />;
}

export function FAQPageWrapper() {
  const navigate = useNavigate();
  return <FAQPage onNavigate={(page) => navigate(pageRouteMap[page] || `/${page}`)} />;
}

export function HelpCenterPageWrapper() {
  const navigate = useNavigate();
  return <HelpCenterPage onNavigate={(page) => navigate(pageRouteMap[page] || `/${page}`)} />;
}

export function TermsPageWrapper() {
  const navigate = useNavigate();
  return <TermsPage onNavigate={(page) => navigate(pageRouteMap[page] || `/${page}`)} />;
}

export function PrivacyPageWrapper() {
  const navigate = useNavigate();
  return <PrivacyPage onNavigate={(page) => navigate(pageRouteMap[page] || `/${page}`)} />;
}