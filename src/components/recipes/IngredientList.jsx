function IngredientList({ ingredients }) {
    return <section>
        <h2>Ingredients</h2>

        <ul>
            {ingredients.map((ingredient) => (
                <li key={`${ingredient.quantity}-${ingredient.name}`}>
                    {ingredient.quantity} {ingredient.name}
                </li>
            ))}
        </ul>
    </section>
}

export default IngredientList