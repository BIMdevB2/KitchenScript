import { Navigate } from "react-router";

function AdminPage() {
    if (!localStorage.getItem("currentUser")) {
        return <Navigate to="/403" replace />;
    }

    return (
        <section>
            <h1>Administration</h1>
            <p>Le tableau de bord d’administration est en cours de construction.</p>
        </section>
    )
}

export default AdminPage