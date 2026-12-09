import { useCallback } from "react";
import { useNavigate } from "react-router";
import { getCurrentUser } from "../../api/authApi.js";

export function useRequireLogin() {
  const navigate = useNavigate();

  return useCallback(() => {
    if (getCurrentUser()) {
      return true;
    }

    navigate("/login");
    return false;
  }, [navigate]);
}
