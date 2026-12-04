import { Link } from "react-router"

function ProfileFavoriteRecipes({ recipes }) {
    return (
        <section className="profile-section" aria-labelledby="profile-favorites-title">
            <div className="profile-section__heading">
                <div>
                    <h2 id="profile-favorites-title">Your favorites, on repeat.</h2>
                    <p>A few recipes that have a place at your table.</p>
                </div>
                <Link className="profile-section__view-all" to="/favorites">View all <span aria-hidden="true">→</span></Link>
            </div>

            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 profile-favorites-grid">
                {recipes.map((recipe) => (
                    <div className="col" key={recipe.id}>
                        <article className="card h-100 profile-favorite-card">
                            <div className="profile-favorite-card__media">
                                <img className="card-img-top" src={recipe.image} alt={recipe.title} />
                                <span className="profile-favorite-card__heart" aria-hidden="true">♥</span>
                            </div>
                            <div className="card-body d-flex flex-column profile-favorite-card__content">
                                <div className="profile-favorite-card__tags">
                                    <span className="badge profile-favorite-card__tag">{recipe.category}</span>
                                    <span className="badge profile-favorite-card__tag profile-favorite-card__tag--secondary">{recipe.area}</span>
                                </div>
                                <h3 className="card-title">{recipe.title}</h3>
                                <p className="card-text">{recipe.time}</p>
                                <Link className="btn btn-success profile-favorite-card__link" to="/recipes">View Recipe <span aria-hidden="true">↗</span></Link>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default ProfileFavoriteRecipes
