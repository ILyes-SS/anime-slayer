import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "./queries";

/** Runs an action for logged in users, and sends others to log in first */
export function useRequireUser() {
  const { data: user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  return (action) =>
    user ? action() : navigate("/login", { state: { from: location } });
}
