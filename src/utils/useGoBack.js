import { useNavigate } from "react-router-dom";

// Goes back inside the app, or to `fallback` when the page was opened directly
export function useGoBack(fallback) {
  const navigate = useNavigate();
  return () =>
    window.history.state?.idx > 0
      ? navigate(-1)
      : navigate(fallback, { replace: true });
}
