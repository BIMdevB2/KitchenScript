import { Link } from "react-router"

function ProfileRecipeList({ recipes }) {
    return (
        <section className="profile-section profile-history" aria-labelledby="profile-history-title">
            <div className="profile-section__heading">
                <div>
                    <h2 id="profile-history-title">Your kitchen diary</h2>
                    <p>Cooked recipes history</p>
                </div>
                <span className="profile-history__filter">All activity <span aria-hidden="true">⌄</span></span>
            </div>

            <ul className="profile-history__list">
                {recipes.map((recipe) => (
                    <li className="profile-history__item" key={recipe.id}>
                        <img className="profile-history__image" src={recipe.image} alt="" />
                        <div className="profile-history__details">
                            <h3>{recipe.title}</h3>
                            <p>{recipe.note}</p>
                        </div>
                        {recipe.cooked && <span className="profile-history__done">✓ Done</span>}
                        <Link className="profile-history__link" to="/recipes">View Recipe <span aria-hidden="true">↗</span></Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ProfileRecipeList
