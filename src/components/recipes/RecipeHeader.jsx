function RecipeHeader({ recipe }) {
    return <header>
        <img src={recipe.image} alt={recipe.title} />
        <h1>{recipe.title}</h1>
        <p>{recipe.category} - {recipe.area}</p>
    </header>
}

export default RecipeHeader
