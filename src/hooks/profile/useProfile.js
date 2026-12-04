import { useEffect, useState } from "react";
import { getProfileById } from "../../api/profileApi";

export default function useProfile(id) {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errors, setErrors] = useState(null)

    useEffect(() => {
        async function loadUser() {
            setLoading(true)
            setErrors(null)
            setUser(null)
            try {
                setUser(await getProfileById(id)) 
            } catch (error) {
                setErrors(error.message)
            } finally {
                setLoading(false)
            }
        }
        if (id) {
            loadUser()
        }
    }, [id])

    return { loading, user, errors }
}