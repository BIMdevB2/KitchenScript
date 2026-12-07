function IngredientList({ ingredients }) {
    return (
        <section className="recipe-ingredients" aria-labelledby="recipe-ingredients-heading">
            <p className="recipes-eyebrow">Everything you need</p>
            <h2 id="recipe-ingredients-heading">Gather the good stuff.</h2>
            <p className="recipe-ingredients__count">{ingredients.length} ingredients</p>
            <ul>
                {ingredients.map((ingredient, index) => {
                    const inputId = `recipe-ingredient-${index}`

                    return (
                        <li key={`${ingredient.quantity}-${ingredient.name}`}>
                            <input id={inputId} type="checkbox" />
                            <label htmlFor={inputId}>
                                <span>{ingredient.quantity}</span>{' '}
                                {ingredient.name}
                            </label>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default IngredientList