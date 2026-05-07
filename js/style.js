var meals = [
  {
    img: "img/steak.jpeg",
    alt: "Creamy Steak",
    name: "Creamy Steak",
    description: "Grilled steak topped with creamy herb sauce.",
    difficulty: "Medium",
    category: "American",
    rating: 4.8,
    reviews: "(356 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "2 people",
    noteTitle: "Best Served Hot",
    noteDescription: "Serve immediately after cooking for the best texture and flavor.",
    ingredients: [
      { item: "2 beef steaks" },
      { item: "1 tablespoon butter" },
      { item: "2 cloves garlic" },
      { item: "1/2 cup cooking cream" },
      { item: "1 tablespoon mustard" },
      { item: "Salt and black pepper" },
      { item: "Green beans" },
      { item: "Roasted potatoes" }
    ],
    instructions: [
      { item: "Season the steaks with salt and black pepper." },
      { item: "Heat butter in a pan and sear steaks on both sides until browned." },
      { item: "Remove steaks and set aside." },
      { item: "In the same pan, add garlic, cooking cream, and mustard." },
      { item: "Stir until the sauce becomes creamy." },
      { item: "Return steaks to the pan and coat with sauce." },
      { item: "Serve with green beans and roasted potatoes." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)",  bg: "#FFEDD4", label: "Calories", value: "520 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",   bg: "#E0E7FF", label: "Protein",  value: "38g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)",  bg: "#FEF9C3", label: "Carbs",    value: "12g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)",  bg: "#DCFCE7", label: "Fat",      value: "28g" }
    ],
    tips: [
      { title: "Rest the steak",  text: "Let the steak rest for 5 minutes after cooking to keep the juices inside." },
      { title: "High heat",       text: "Use a very hot pan for a perfect crust on the outside." },
      { title: "Cream tip",       text: "Don't boil the cream sauce — just simmer gently to avoid splitting." }
    ]
  },
  {
    img: "img/baked-pasta.jpeg",
    alt: "Baked Cheesy Pasta",
    name: "Baked Cheesy Pasta",
    description: "Creamy baked pasta layered with rich sauce and melted golden cheese.",
    difficulty: "Easy",
    category: "Italian",
    rating: 4.9,
    reviews: "(428 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    noteTitle: "Oven Baked",
    noteDescription: "Bake until the cheese becomes golden and bubbly for the best flavor.",
    ingredients: [
      { item: "300g pasta" },
      { item: "2 cups milk" },
      { item: "2 tablespoons butter" },
      { item: "2 tablespoons flour" },
      { item: "1 cup mozzarella cheese" },
      { item: "1/2 cup parmesan cheese" },
      { item: "Salt and black pepper" },
      { item: "Fresh basil for garnish" }
    ],
    instructions: [
      { item: "Boil pasta until slightly tender, then drain." },
      { item: "Melt butter in a pan and add flour, stirring well." },
      { item: "Gradually add milk and stir until creamy." },
      { item: "Season with salt and black pepper." },
      { item: "Mix pasta with the creamy sauce." },
      { item: "Transfer to a baking dish and top with mozzarella and parmesan." },
      { item: "Bake until golden brown." },
      { item: "Garnish with fresh basil and serve hot." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "380 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "14g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "48g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "12g" }
    ],
    tips: [
      { title: "Oven Baked",      text: "Bake until the cheese becomes golden and bubbly for the best flavor." },
      { title: "Al dente pasta",  text: "Slightly undercook the pasta before baking — it finishes in the oven." },
      { title: "Extra cheese",    text: "Add a final layer of cheese in the last 5 minutes for a crispy top." }
    ]
  },
  {
    img: "img/kofta-potatoes.jpeg",
    alt: "Kofta with Potatoes",
    name: "Kofta with Potatoes",
    description: "Juicy kofta balls baked with crispy potatoes in rich tomato sauce.",
    difficulty: "Medium",
    category: "Egyptian",
    rating: 4.7,
    reviews: "(312 reviews)",
    prepTime: "20 min",
    cookTime: "40 min",
    servings: "4 people",
    noteTitle: "Oven Baked",
    noteDescription: "Bake on high heat for crispy potatoes and juicy kofta.",
    ingredients: [
      { item: "500g ground beef" },
      { item: "4 large potatoes, cut into wedges" },
      { item: "1 onion, grated" },
      { item: "2 tomatoes, blended" },
      { item: "2 tablespoons tomato paste" },
      { item: "Parsley, chopped" },
      { item: "Salt, pepper, cumin" },
      { item: "Oil for frying" }
    ],
    instructions: [
      { item: "Mix ground beef with grated onion, parsley, salt, pepper and cumin." },
      { item: "Shape into oval kofta balls." },
      { item: "Fry potatoes until golden then set aside." },
      { item: "Brown kofta in a pan on both sides." },
      { item: "Mix blended tomatoes with tomato paste and spices." },
      { item: "Arrange kofta and potatoes in a baking dish." },
      { item: "Pour tomato sauce over everything." },
      { item: "Bake at 200°C for 30 minutes until sauce thickens." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "450 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "32g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "35g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "18g" }
    ],
    tips: [
      { title: "Juicy Kofta",       text: "Add a little milk to the meat mixture to keep kofta moist while baking." },
      { title: "Crispy Potatoes",   text: "Pre-fry the potatoes before baking so they stay crispy in the sauce." },
      { title: "Sauce tip",         text: "Add a pinch of sugar to the tomato sauce to balance the acidity." }
    ]
  },
  {
    img: "img/escalope.jpeg",
    alt: "Crispy Escalope",
    name: "Crispy Escalope",
    description: "Golden crispy breaded chicken escalope served with tangy dipping sauce.",
    difficulty: "Easy",
    category: "International",
    rating: 4.6,
    reviews: "(289 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",
    noteTitle: "Extra Crispy",
    noteDescription: "Double coat in breadcrumbs for an extra crunchy crust.",
    ingredients: [
      { item: "2 large chicken breasts" },
      { item: "2 eggs, beaten" },
      { item: "1 cup breadcrumbs" },
      { item: "1/2 cup flour" },
      { item: "Salt, pepper, paprika" },
      { item: "Oil for frying" },
      { item: "Lime wedges for serving" },
      { item: "Dipping sauce of choice" }
    ],
    instructions: [
      { item: "Pound chicken breasts flat between plastic wrap." },
      { item: "Season with salt, pepper and paprika." },
      { item: "Coat in flour, then beaten egg, then breadcrumbs." },
      { item: "Press breadcrumbs firmly for a thick crust." },
      { item: "Heat oil in a deep pan over medium-high heat." },
      { item: "Fry escalope 4-5 minutes each side until golden." },
      { item: "Drain on paper towels and serve with lime and sauce." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "420 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "40g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "28g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "16g" }
    ],
    tips: [
      { title: "Thin & even",    text: "Pound the chicken to an even thickness so it cooks uniformly." },
      { title: "Double coat",    text: "Dip in egg and breadcrumbs twice for an extra thick crust." },
      { title: "Oil temperature", text: "Make sure oil is hot enough before frying — test with a breadcrumb drop." }
    ]
  },
  {
    img: "img/warak-enab.jpeg",
    alt: "Stuffed Vine Leaves",
    name: "Stuffed Vine Leaves",
    description: "Tender vine leaves stuffed with spiced rice and herbs, slow cooked to perfection.",
    difficulty: "Hard",
    category: "Egyptian",
    rating: 4.9,
    reviews: "(503 reviews)",
    prepTime: "60 min",
    cookTime: "60 min",
    servings: "6 people",
    noteTitle: "Patience Required",
    noteDescription: "Roll tightly and cook on low heat for the best texture.",
    ingredients: [
      { item: "400g vine leaves (fresh or jarred)" },
      { item: "2 cups short grain rice" },
      { item: "1 onion, finely chopped" },
      { item: "3 tomatoes, diced" },
      { item: "Fresh parsley and dill" },
      { item: "3 tablespoons olive oil" },
      { item: "Lemon juice" },
      { item: "Salt, pepper, allspice" }
    ],
    instructions: [
      { item: "Rinse rice and mix with onion, tomatoes, herbs, oil and spices." },
      { item: "Blanch vine leaves in boiling water for 2 minutes then drain." },
      { item: "Place a spoon of filling on each leaf and roll tightly." },
      { item: "Line the pot bottom with tomato slices." },
      { item: "Arrange rolls tightly in layers in the pot." },
      { item: "Pour lemon juice, olive oil and water to just cover." },
      { item: "Cook on low heat for 1 hour until rice is tender." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "280 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "6g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "42g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "9g" }
    ],
    tips: [
      { title: "Tight rolls",       text: "Roll the leaves as tightly as possible so they don't fall apart while cooking." },
      { title: "Heavy plate trick", text: "Place a heavy plate on top of the rolls to keep them in place during cooking." },
      { title: "Lemon flavor",      text: "Add extra lemon juice at the end for a bright fresh flavor." }
    ]
  },
  {
    img: "img/okra-meat.jpeg",
    alt: "Okra with Meat",
    name: "Okra with Meat",
    description: "Tender beef chunks slow cooked with okra in a rich spiced tomato broth.",
    difficulty: "Medium",
    category: "Egyptian",
    rating: 4.8,
    reviews: "(391 reviews)",
    prepTime: "15 min",
    cookTime: "60 min",
    servings: "4 people",
    noteTitle: "Slow Cooked",
    noteDescription: "Low and slow is the secret to tender meat and flavorful sauce.",
    ingredients: [
      { item: "500g beef, cut into cubes" },
      { item: "400g okra, trimmed" },
      { item: "3 tomatoes, blended" },
      { item: "2 tablespoons tomato paste" },
      { item: "1 onion, chopped" },
      { item: "4 garlic cloves" },
      { item: "Salt, pepper, coriander, cumin" },
      { item: "Oil for cooking" }
    ],
    instructions: [
      { item: "Brown beef cubes in oil with onion until golden." },
      { item: "Add garlic and spices and stir for 2 minutes." },
      { item: "Add blended tomatoes and tomato paste." },
      { item: "Add water to cover and simmer for 40 minutes." },
      { item: "Fry okra lightly in a separate pan." },
      { item: "Add okra to the meat pot." },
      { item: "Cook together for 20 more minutes until sauce thickens." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "380 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "35g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "18g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "14g" }
    ],
    tips: [
      { title: "No stirring",    text: "Don't stir after adding okra or it will break and make the sauce slimy." },
      { title: "Fry okra first", text: "Lightly frying okra before adding reduces sliminess significantly." },
      { title: "Lemon finish",   text: "A squeeze of lemon at the end brightens all the flavors." }
    ]
  },
  {
    img: "img/pizza-margherita.jpeg",
    alt: "Pizza Margherita",
    name: "Pizza Margherita",
    description: "Classic Neapolitan pizza with fresh mozzarella, tomato sauce and basil.",
    difficulty: "Medium",
    category: "Italian",
    rating: 4.9,
    reviews: "(621 reviews)",
    prepTime: "90 min",
    cookTime: "15 min",
    servings: "2 people",
    noteTitle: "High Heat",
    noteDescription: "Bake at the highest oven temperature for an authentic crispy crust.",
    ingredients: [
      { item: "2 cups flour" },
      { item: "1 teaspoon yeast" },
      { item: "3/4 cup warm water" },
      { item: "1 teaspoon salt" },
      { item: "1 teaspoon olive oil" },
      { item: "1/2 cup tomato sauce" },
      { item: "200g fresh mozzarella" },
      { item: "Fresh basil leaves" }
    ],
    instructions: [
      { item: "Mix flour, yeast, salt and water into a dough." },
      { item: "Knead for 10 minutes then rest for 1 hour." },
      { item: "Stretch dough into a round base." },
      { item: "Spread tomato sauce leaving the edges clear." },
      { item: "Tear mozzarella and place over the sauce." },
      { item: "Bake at 250°C for 10-12 minutes." },
      { item: "Top with fresh basil leaves and a drizzle of olive oil." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "340 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "14g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "48g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "10g" }
    ],
    tips: [
      { title: "Hot oven",     text: "The hotter the oven the better — preheat for at least 30 minutes." },
      { title: "Less is more", text: "Don't overload with toppings — keep it simple for authentic Margherita." },
      { title: "Fresh basil",  text: "Add basil after baking not before, to keep it vibrant and fresh." }
    ]
  },
  {
    img: "img/koshari.jpeg",
    alt: "Egyptian Koshari",
    name: "Egyptian Koshari",
    description: "Egypt's national dish — layers of rice, lentils, pasta topped with spicy tomato sauce and crispy onions.",
    difficulty: "Medium",
    category: "Egyptian",
    rating: 4.8,
    reviews: "(744 reviews)",
    prepTime: "20 min",
    cookTime: "40 min",
    servings: "4 people",
    noteTitle: "Layer it right",
    noteDescription: "The key is in the layers — rice first, then lentils, then pasta.",
    ingredients: [
      { item: "1 cup short grain rice" },
      { item: "1 cup brown lentils" },
      { item: "200g macaroni pasta" },
      { item: "3 large onions, thinly sliced" },
      { item: "4 tomatoes, blended" },
      { item: "4 garlic cloves" },
      { item: "Vinegar and cumin for sauce" },
      { item: "Oil for frying" }
    ],
    instructions: [
      { item: "Cook lentils until just tender then drain." },
      { item: "Cook rice with lentils together and set aside." },
      { item: "Cook pasta until al dente then drain." },
      { item: "Fry onions in oil until deep golden and crispy." },
      { item: "Make tomato sauce with garlic, tomatoes, vinegar and cumin." },
      { item: "Layer rice-lentils, then pasta on a plate." },
      { item: "Top with tomato sauce and finish with crispy onions." }
    ],
    nutrition: [
      { icon: "fa-fire",      color: "rgb(246, 91, 12)", bg: "#FFEDD4", label: "Calories", value: "420 kcal" },
      { icon: "fa-dna",       color: "rgb(34, 7, 202)",  bg: "#E0E7FF", label: "Protein",  value: "16g" },
      { icon: "fa-wheat-awn", color: "rgb(180, 120, 0)", bg: "#FEF9C3", label: "Carbs",    value: "72g" },
      { icon: "fa-droplet",   color: "rgb(22, 163, 74)", bg: "#DCFCE7", label: "Fat",      value: "8g" }
    ],
    tips: [
      { title: "Crispy onions", text: "Fry onions on medium-low heat slowly — rushing makes them burn not crisp." },
      { title: "Spicy sauce",   text: "Add chili flakes or hot sauce to the tomato sauce for extra kick." },
      { title: "Serve hot",     text: "Assemble and serve immediately so everything stays warm and fresh." }
    ]
  }
];

// ── index الحالي ──────────────────────────────────────────
var currentIndex = Math.floor(Math.random() * meals.length);

// ── دالة العرض ────────────────────────────────────────────
function displayMeal(meal) {

  // الصورة
  document.querySelector(".photo img").src = meal.img;
  document.querySelector(".photo img").alt = meal.alt;

  // النجوم والريفيوز
  document.querySelector(".photo .one p").innerHTML =
    '<i class="fa-solid fa-star" style="color: rgb(255, 212, 59);"></i> ' +
    meal.rating + ' <span class="text-secondary">' + meal.reviews + '</span>';

  // Prep / Cook / Servings
  var timeBoxes = document.querySelectorAll(".photo .two > div");
  timeBoxes[0].querySelector("p").textContent = meal.prepTime;
  timeBoxes[1].querySelector("p").textContent = meal.cookTime;
  timeBoxes[2].querySelector("p").textContent = meal.servings;

  // difficulty + category badges
  document.querySelector(".photo-text .one").textContent = meal.difficulty;
  document.querySelector(".photo-text .two").textContent = meal.category;

  // الاسم والوصف
  document.querySelector(".photo-text h2").textContent = meal.name;
  document.querySelector(".photo-text > div:nth-child(2) p").textContent = meal.description;

  // الـ note
  var noteBox = document.querySelector(".massege .massege-text");
  if (noteBox) {
    noteBox.querySelector("span").textContent = meal.noteTitle;
    noteBox.querySelector("p").textContent = meal.noteDescription;
  }

  // ── Ingredients ──────────────────────────────────────────
  var ingList = document.querySelector("#ingredients ul");
  ingList.innerHTML = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingList.innerHTML +=
      '<li class="d-flex align-items-center mb-2">' +
        '<span class="num">' + (i + 1) + '</span>' +
        meal.ingredients[i].item +
      '</li>';
  }

  // ── Instructions ─────────────────────────────────────────
  var insList = document.querySelector("#instructions ul");
  insList.innerHTML = "";
  for (var i = 0; i < meal.instructions.length; i++) {
    insList.innerHTML +=
      '<li class="d-flex align-items-center mb-2">' +
        '<span class="number">' + (i + 1) + '</span>' +
        '<p class="m-0">' + meal.instructions[i].item + '</p>' +
      '</li>';
  }

  // ── Nutrition ─────────────────────────────────────────────
  var nutDiv = document.querySelector("#nutrition");
  nutDiv.innerHTML = "";
  for (var i = 0; i < meal.nutrition.length; i += 2) {
    var row = '<div class="d-flex mb-2">';
    for (var j = i; j < i + 2 && j < meal.nutrition.length; j++) {
      var n = meal.nutrition[j];
      row +=
        '<div class="nutrition d-flex me-4 align-items-center px-2">' +
          '<i class="fa-solid ' + n.icon + ' me-2" style="color:' + n.color + '; background-color:' + n.bg + '; width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center;"></i>' +
          '<span class="me-3 text-secondary">' + n.label + '</span>' +
          '<h5 class="mb-0 fw-bold">' + n.value + '</h5>' +
        '</div>';
    }
    row += '</div>';
    nutDiv.innerHTML += row;
  }

  // ── Chef's Tips ───────────────────────────────────────────
  var chefDiv = document.querySelector("#Chef");
  chefDiv.innerHTML = "";
  for (var i = 0; i < meal.tips.length; i++) {
    chefDiv.innerHTML +=
      '<div class="massege mb-3 d-flex align-items-center border-warning border-start border-3 rounded" style="background-color:#fff9f3;">' +
        '<div><i class="fa-solid fa-circle-check m-2" style="color: rgb(246, 91, 12);"></i></div>' +
        '<div class="massege-text align-items-start pt-2">' +
          '<span class="fw-bold">' + meal.tips[i].title + '</span>' +
          '<p>' + meal.tips[i].text + '</p>' +
        '</div>' +
      '</div>';
  }
}

// ── عرض عند فتح الصفحة ───────────────────────────────────
displayMeal(meals[currentIndex]);

// ── زر Try Another ────────────────────────────────────────
document.querySelector(".btn-hover").addEventListener("click", function () {
  var newIndex;
  do {
    newIndex = Math.floor(Math.random() * meals.length);
  } while (newIndex === currentIndex && meals.length > 1);
  currentIndex = newIndex;
  displayMeal(meals[currentIndex]);
  document.querySelector('.nav-tabs .nav-link').click();
});