import { useNavigate } from "react-router-dom";
import { InstructorDashboard } from "../InstructorDashboard";

export function InstructorDashboardPage() {
  const navigate = useNavigate();

  return <InstructorDashboard onBack={() => navigate("/")} />;
}
