const ingredients = [
  { id: 1, name: "Помідор", emoji: "🍅" },
  { id: 2, name: "Сир", emoji: "🧀" },
  { id: 3, name: "Яйце", emoji: "🥚" },
  { id: 4, name: "Картопля", emoji: "🥔" },
  { id: 5, name: "Морква", emoji: "🥕" },
  { id: 6, name: "Хліб", emoji: "🍞" },
  { id: 7, name: "Гриби", emoji: "🍄" },
  { id: 8, name: "Огірок", emoji: "🥒" }
];

const fallbackRecipes = [
  {
    id: 1,
    title: "Паста Карбонара",
    category: "Основна страва",
    time: "25 хв",
    servings: "2 порції",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=80",
    ingredients: ["спагеті", "бекон", "яйця", "пармезан", "чорний перець"],
    description: "Ніжна італійська паста з вершковим смаком без додавання вершків.",
    steps: ["Відварити спагеті до стану al dente.", "Обсмажити бекон.", "Змішати яйця з сиром.", "З'єднати все разом."]
  },
  {
    id: 2,
    title: "Сирники",
    category: "Сніданок",
    time: "30 хв",
    servings: "3 порції",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    ingredients: ["творог", "яйце", "борошно", "цукор", "ваніль"],
    description: "М'які домашні сирники, які добре смакують зі сметаною або ягодами.",
    steps: ["Змішати інгредієнти.", "Сформувати сирники.", "Обсмажити з двох боків.", "Подати теплими."]
  }
];
