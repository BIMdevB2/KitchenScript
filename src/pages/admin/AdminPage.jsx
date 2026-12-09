import ForbiddenPage from "../error/ForbiddenPage.jsx";

function AdminPage() {
    if (!localStorage.getItem("currentUser")) {
        return <ForbiddenPage />;
    }

    return (
        <section>
            <h1>Administration</h1>
            <p>Le tableau de bord d’administration est en cours de construction.</p>
        </section>
    )
}

export default AdminPage;