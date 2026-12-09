import { useEffect, useState } from "react";
import { getProfileById } from "../../api/profileApi";
import { getCurrentUser } from "../../api/authApi.js";
import { createApiError, ERROR_STATUS } from "../../api/errorsApi.js";

export default function useProfile(id) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function loadUser() {
            setLoading(true);
            setErrors(null);
            setUser(null);
            try {
                const profile = id ? await getProfileById(id) : getCurrentUser();
                if (!cancelled) {
                    setUser(profile ? { ...profile, name: profile.name ?? profile.fullName } : null);
                }
            } catch (error) {
                if (!cancelled) {
                    setErrors(error?.status ? error : createApiError(ERROR_STATUS.SERVER_ERROR));
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadUser();
        return () => {
            cancelled = true;
        };
    }, [id]);

    return { loading, user, errors };
}