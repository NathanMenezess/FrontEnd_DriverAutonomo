import { useNavigate, useParams, useLocation } from "react-router-dom";
import { InstructorProfile } from "../InstructorProfile";
import { mockInstructors, Instructor } from "./HomePage";

export function InstructorProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Primeiro tenta pegar do state (quando navegado de uma lista)
  const instructor = location.state?.instructor || 
    // Senão, procura nos mockInstructors pelo ID
    mockInstructors.find((i) => i.id === Number(id));

  if (!instructor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Instrutor não encontrado</h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-[#FFC107] text-[#1a1a1a] rounded-lg hover:bg-[#ffcd38] transition-all"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    );
  }

  return <InstructorProfile instructor={instructor} onClose={() => navigate(-1)} />;
}
