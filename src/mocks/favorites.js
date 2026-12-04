export const favoriteRecipes = [
    {
        id: 1,
        title: "Roasted tomato toast",
        image: "/images/tomato-toast.jpg",
        category: "Breakfast",
        area: "somewhere",
        time: "15 min",
    },
    {
        id: 2,
        title: "The everyday green bowl",
        image: "/images/green-bowl.jpg",
        category: "Vegetarian",
        area: "somewhere else",
        time: "30 min",
    },
    {
        id: 3,
        title: "Creamy mushroom risotto",
        image: "/images/risotto.jpg",
        category: "Dinner",
        area: "again somewhere",
        time: "40 min",
    },
]

export const cookingHistory = [
    { ...favoriteRecipes[0], note: "Cooked today", cooked: true },
    { ...favoriteRecipes[1], note: "Viewed yesterday", cooked: false },
    { ...favoriteRecipes[2], note: "Cooked recently", cooked: true },
]