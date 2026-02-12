import { useNavigate } from "react-router-dom";
import { StudentProfile } from "../StudentProfile";

export function StudentProfilePage() {
  const navigate = useNavigate();

  return (
    <StudentProfile
      onBack={() => navigate("/")}
      onViewInstructor={(instructorId) =>
        navigate(`/instrutor/${instructorId}`)
      }
    />
  );
}
