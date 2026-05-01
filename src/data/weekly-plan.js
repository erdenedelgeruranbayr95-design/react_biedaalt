export const MEAL_LABELS = {
  breakfast: "Өглөөний хоол",
  lunch: "Үдийн хоол",
  dinner: "Оройн хоол",
};

export const WEEKLY_PLAN = [
  {
    day: "Даваа",
    shortDay: "Дав",
    meals: {
      breakfast: {
        recipeId: "avocado-toast",
        title: "Авокадо талх",
        emoji: "🥑",
        calories: 320,
      },
      lunch: {
        recipeId: "buddha-bowl",
        title: "Будда аяга",
        emoji: "🍱",
        calories: 520,
      },
      dinner: {
        recipeId: "salmon-veggies",
        title: "Хайруулсан загас",
        emoji: "🐟",
        calories: 450,
      },
    },
  },
  {
    day: "Мягмар",
    shortDay: "Мяг",
    meals: {
      breakfast: {
        recipeId: "smoothie-bowl",
        title: "Smoothie аяга",
        emoji: "🍓",
        calories: 380,
      },
      lunch: {
        recipeId: "greek-salad",
        title: "Грекийн салат",
        emoji: "🥗",
        calories: 280,
      },
      dinner: {
        recipeId: "chicken-quinoa",
        title: "Тахиа quinoa-той",
        emoji: "🍗",
        calories: 480,
      },
    },
  },
  {
    day: "Лхагва",
    shortDay: "Лха",
    meals: {
      breakfast: {
        recipeId: "oatmeal-berries",
        title: "Овосны будаа",
        emoji: "🥣",
        calories: 340,
      },
      lunch: {
        recipeId: "buddha-bowl",
        title: "Будда аяга",
        emoji: "🍱",
        calories: 520,
      },
      dinner: {
        recipeId: "salmon-veggies",
        title: "Хайруулсан загас",
        emoji: "🐟",
        calories: 450,
      },
    },
  },
  {
    day: "Пүрэв",
    shortDay: "Пүр",
    meals: {
      breakfast: {
        recipeId: "avocado-toast",
        title: "Авокадо талх",
        emoji: "🥑",
        calories: 320,
      },
      lunch: {
        recipeId: "greek-salad",
        title: "Грекийн салат",
        emoji: "🥗",
        calories: 280,
      },
      dinner: {
        recipeId: "chicken-quinoa",
        title: "Тахиа quinoa-той",
        emoji: "🍗",
        calories: 480,
      },
    },
  },
  {
    day: "Баасан",
    shortDay: "Баа",
    meals: {
      breakfast: {
        recipeId: "smoothie-bowl",
        title: "Smoothie аяга",
        emoji: "🍓",
        calories: 380,
      },
      lunch: {
        recipeId: "buddha-bowl",
        title: "Будда аяга",
        emoji: "🍱",
        calories: 520,
      },
      dinner: {
        recipeId: "salmon-veggies",
        title: "Хайруулсан загас",
        emoji: "🐟",
        calories: 450,
      },
    },
  },
  {
    day: "Бямба",
    shortDay: "Бям",
    meals: {
      breakfast: {
        recipeId: "oatmeal-berries",
        title: "Овосны будаа",
        emoji: "🥣",
        calories: 340,
      },
      lunch: {
        recipeId: "greek-salad",
        title: "Грекийн салат",
        emoji: "🥗",
        calories: 280,
      },
      dinner: {
        recipeId: "salmon-veggies",
        title: "Хайруулсан загас",
        emoji: "🐟",
        calories: 450,
      },
    },
  },
  {
    day: "Ням",
    shortDay: "Ням",
    meals: {
      breakfast: {
        recipeId: "smoothie-bowl",
        title: "Smoothie аяга",
        emoji: "🍓",
        calories: 380,
      },
      lunch: {
        recipeId: "buddha-bowl",
        title: "Будда аяга",
        emoji: "🍱",
        calories: 520,
      },
      dinner: {
        recipeId: "chicken-quinoa",
        title: "Тахиа quinoa-той",
        emoji: "🍗",
        calories: 480,
      },
    },
  },
];

export function totalCaloriesForDay(day) {
  return (
    day.meals.breakfast.calories +
    day.meals.lunch.calories +
    day.meals.dinner.calories
  );
}
