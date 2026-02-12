import { useNavigate } from "react-router-dom";
import { InstructorsPage as InstructorsPageComponent } from "../InstructorsPage";
import { mockInstructors } from "./HomePage";
import { useAuth } from "../../contexts/AuthContext";

export function InstructorsPageWrapper() {
  const navigate = useNavigate();
  const { setShowSignUp } = useAuth();

  return (
    <InstructorsPageComponent
      instructors={mockInstructors}
      onOpenSignUp={() => setShowSignUp(true)}
      onViewProfile={(instructor) =>
        navigate(`/instrutor/${instructor.id}`, { state: { instructor } })
      }
    />
  );
}
