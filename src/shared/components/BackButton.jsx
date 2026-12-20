import { ArrowLeft } from "lucide-react";
import { useRouting } from "../routing.jsx";

// Goes to the previous page; if there is no history (page opened directly), goes home.
export default function BackButton() {
  const navigate = useRouting().useAppNavigate();
  const goBack = () => (window.history.length > 1 ? window.history.back() : navigate("/"));
  return (
    <button type="button" className="btn btn-secondary" onClick={goBack}>
      <ArrowLeft size={16} aria-hidden="true" /> Back
    </button>
  );
}
