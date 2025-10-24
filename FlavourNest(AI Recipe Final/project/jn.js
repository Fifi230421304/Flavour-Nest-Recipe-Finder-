// Initial setup and search icon event
document.addEventListener('DOMContentLoaded', function() {
    toggleAddButton();
    var searchIcon = document.getElementById('searchIcon');
    if (searchIcon) {
        searchIcon.onclick = function() {
            searchRecipes();
        };
    }
});
const recipes = [
    // Pakistani/Desi Recipes
    {
        id: 1,
        title: "Chicken Biryani",
        category: "Pakistani",
        ingredients: ["500g chicken breast", "2 cups basmati rice", "2 large onions, thinly sliced", "2 medium tomatoes, chopped", "1/2 cup plain yogurt", "1 tsp turmeric powder", "1 tbsp biryani masala", "1 pinch saffron", "4 tbsp ghee", "2 tbsp fresh cilantro, chopped", "2 tbsp fresh mint, chopped"],
        instructions: "Marinate chicken with yogurt, turmeric, biryani masala for 1 hour. Fry onions until golden, add tomatoes, chicken, and cook. Layer with soaked rice, saffron, ghee; steam until rice is fluffy. Garnish with cilantro, mint."
    },
    {
        id: 2,
        title: "Chicken Karahi",
        category: "Pakistani",
        ingredients: ["500g chicken thighs", "3 medium tomatoes, diced", "2 green chilies, sliced", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp red chili powder", "1 tsp garam masala", "3 tbsp oil", "2 tbsp fresh cilantro, chopped"],
        instructions: "Heat oil, fry ginger, garlic, add chicken, and cook until browned. Add tomatoes, chilies, spices; simmer until tender. Garnish with cilantro."
    },
    {
        id: 3,
        title: "Aloo Gosht",
        category: "Pakistani",
        ingredients: ["500g mutton, bone-in", "3 medium potatoes, cubed", "1 large onion, sliced", "2 medium tomatoes, chopped", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp turmeric powder", "1 tsp red chili powder", "1 tsp coriander powder", "3 tbsp oil"],
        instructions: "Fry onions, ginger, garlic in oil. Add mutton, tomatoes, spices; cook until meat is tender. Add potatoes, simmer until soft. Garnish with cilantro."
    },
    {
        id: 4,
        title: "Chicken Korma",
        category: "Pakistani",
        ingredients: ["500g chicken breast", "1/2 cup plain yogurt", "1 large onion, sliced", "2 tbsp ground almonds", "1 tsp turmeric powder", "1 tsp garam masala", "1 tbsp ginger paste", "1 tbsp garlic paste", "3 tbsp ghee"],
        instructions: "Marinate chicken in yogurt, spices. Fry onions in ghee until golden, add ginger, garlic, almonds. Cook chicken in gravy until tender, garnish with cilantro."
    },
    {
        id: 5,
        title: "Palak Paneer",
        category: "Pakistani",
        ingredients: ["200g paneer, cubed", "2 cups spinach, pureed", "1 medium onion, chopped", "2 medium tomatoes, pureed", "1/2 cup cream", "1 tbsp garlic paste", "1 tsp turmeric powder", "1 tsp cumin seeds", "2 tbsp oil"],
        instructions: "Blanch spinach, blend into puree. Fry cumin, onions, garlic, tomatoes. Add spinach puree, cream, paneer; simmer for 10 minutes."
    },
    {
        id: 6,
        title: "Dal Chawal",
        category: "Pakistani",
        ingredients: ["1 cup split red lentils", "1 cup basmati rice", "1 small onion, chopped", "1 medium tomato, chopped", "1 tsp cumin seeds", "1 tsp turmeric powder", "1 tbsp ginger paste", "2 tbsp ghee", "2 tbsp fresh cilantro, chopped"],
        instructions: "Cook lentils with turmeric, ginger until soft. Fry cumin, onions, tomatoes in ghee, add to lentils. Cook rice separately. Serve dal over rice, garnish with cilantro."
    },
    {
        id: 7,
        title: "Chapli Kabab",
        category: "Pakistani",
        ingredients: ["500g minced beef", "1 medium onion, finely chopped", "2 medium tomatoes, chopped", "1 tbsp ginger paste", "1 tsp red chili powder", "1 tsp garam masala", "2 tbsp fresh cilantro, chopped", "2 tbsp oil"],
        instructions: "Mix beef with onions, tomatoes, spices, cilantro. Form flat patties, fry in oil until crispy. Serve with naan or chutney."
    },
    {
        id: 8,
        title: "Chicken Handi",
        category: "Pakistani",
        ingredients: ["500g chicken breast", "1/2 cup cream", "1 large onion, chopped", "2 medium tomatoes, chopped", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp red chili powder", "1 tsp garam masala", "3 tbsp butter"],
        instructions: "Fry onions, ginger, garlic in butter. Add chicken, tomatoes, spices; cook until tender. Add cream, simmer for 5 minutes. Garnish with cilantro."
    },
    {
        id: 9,
        title: "Shami Kabab",
        category: "Pakistani",
        ingredients: ["500g minced beef", "1/2 cup split chickpeas", "1 medium onion, chopped", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp garam masala", "2 tbsp fresh cilantro, chopped", "1 egg", "2 tbsp oil"],
        instructions: "Cook beef, chickpeas, onions, spices until tender. Blend into a paste, mix with egg, cilantro. Form patties, fry until golden."
    },
    {
        id: 10,
        title: "Chicken Pulao",
        category: "Pakistani",
        ingredients: ["500g bone-in chicken", "2 cups basmati rice", "1 large onion, sliced", "2 medium tomatoes, chopped", "1/2 cup plain yogurt", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp garam masala", "4 cloves", "2 tbsp ghee"],
        instructions: "Fry onions, ginger, garlic, cloves in ghee. Add chicken, tomatoes, yogurt, spices; cook until tender. Add soaked rice, water; simmer until fluffy."
    },
    {
        id: 11,
        title: "Butter Chicken",
        category: "Pakistani",
        ingredients: ["500g boneless chicken", "2 tbsp butter", "2 medium tomatoes, pureed", "1/2 cup cream", "1 tbsp garlic paste", "1 tbsp ginger paste", "1 tsp turmeric powder", "1 tsp garam masala"],
        instructions: "Marinate chicken with turmeric, garam masala, yogurt for 1 hour. Cook onions, garlic, ginger in butter. Add tomato puree, cream, chicken; simmer until tender."
    },
    {
        id: 12,
        title: "Aloo Gobi",
        category: "Pakistani",
        ingredients: ["2 medium potatoes, diced", "1 medium cauliflower, florets", "1 medium onion, chopped", "2 medium tomatoes, chopped", "1 tsp turmeric powder", "1 tsp cumin seeds", "1 tbsp ginger, grated"],
        instructions: "Fry cumin, onions, ginger, tomatoes. Add potatoes, cauliflower, turmeric; cook until tender."
    },
    {
        id: 13,
        title: "Dal Makhani",
        category: "Pakistani",
        ingredients: ["1 cup black lentils", "2 tbsp butter", "1/2 cup cream", "2 medium tomatoes, pureed", "1 tbsp garlic paste", "1 tbsp ginger paste", "1 tsp turmeric powder"],
        instructions: "Cook lentils until soft. Fry garlic, ginger, tomatoes in butter. Add cream, spices, lentils; simmer for rich flavor."
    },
    {
        id: 14,
        title: "Paneer Tikka",
        category: "Pakistani",
        ingredients: ["200g paneer, cubed", "1/2 cup plain yogurt", "1 tsp turmeric powder", "1 tsp garam masala", "1 medium onion, cubed", "1 medium capsicum, cubed"],
        instructions: "Marinate paneer, veggies in yogurt, turmeric, garam masala. Skewer and grill until charred. Serve with chutney."
    },
    {
        id: 15,
        title: "Chana Masala",
        category: "Pakistani",
        ingredients: ["1 cup chickpeas, soaked", "1 medium onion, chopped", "2 medium tomatoes, chopped", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp turmeric powder", "1 tsp garam masala"],
        instructions: "Cook chickpeas. Fry onions, garlic, ginger, tomatoes with spices. Add chickpeas, simmer until flavors meld."
    },
    {
        id: 16,
        title: "Prawn Curry",
        category: "Pakistani",
        ingredients: ["250g prawns, cleaned", "1 cup coconut milk", "1 medium onion, chopped", "2 medium tomatoes, chopped", "1 tsp turmeric powder", "1 tbsp ginger paste", "1 tbsp garlic paste"],
        instructions: "Fry onions, ginger, garlic, tomatoes. Add coconut milk, spices. Cook prawns until tender, serve hot."
    },
    {
        id: 17,
        title: "Nihari",
        category: "Pakistani",
        ingredients: ["500g beef shank", "1 medium onion, sliced", "1 tbsp ginger paste", "1 tbsp garlic paste", "2 tbsp all-purpose flour", "1 tbsp nihari masala", "2 tbsp ghee"],
        instructions: "Slow-cook beef with onions, ginger, garlic, nihari masala in ghee. Thicken with flour slurry, garnish with coriander."
    },
    {
        id: 18,
        title: "Haleem",
        category: "Pakistani",
        ingredients: ["1 cup wheat", "1/2 cup lentils", "500g chicken", "1 medium onion, sliced", "1 tbsp ginger paste", "1 tbsp garlic paste", "1 tsp garam masala"],
        instructions: "Soak wheat, lentils. Cook with chicken, onions, ginger, garlic, spices. Blend into a thick paste, garnish with fried onions."
    },
    {
        id: 19,
        title: "Paya",
        category: "Pakistani",
        ingredients: ["4 beef trotters", "1 medium onion, sliced", "1 tbsp garlic paste", "1 tbsp ginger paste", "1 tbsp nihari masala", "2 tbsp ghee", "2 tbsp all-purpose flour"],
        instructions: "Clean, boil beef trotters. Fry onions, garlic, ginger in ghee, add nihari masala. Cook trotters in spices, thicken with flour slurry, garnish with coriander."
    },
    {
        id: 20,
        title: "Qorma",
        category: "Pakistani",
        ingredients: ["500g chicken", "1/2 cup plain yogurt", "1 medium onion, sliced", "2 tbsp ground almonds", "1 tsp garam masala", "1 tbsp ginger paste", "1 tbsp garlic paste"],
        instructions: "Marinate chicken in yogurt, spices. Fry onions until golden, add ginger, garlic, almonds. Cook chicken in gravy until tender, garnish with coriander."
    },
    {
        id: 21,
        title: "Aloo Paratha",
        category: "Pakistani",
        ingredients: ["2 medium potatoes, boiled", "2 cups all-purpose flour", "2 tbsp butter", "1 tsp cumin seeds", "1 tsp turmeric powder", "2 tbsp fresh cilantro, chopped"],
        instructions: "Mash potatoes with cumin, turmeric, cilantro. Knead flour into dough. Stuff dough with potato mix, roll, cook on griddle with butter."
    },
    {
        id: 22,
        title: "Bhindi Gosht",
        category: "Pakistani",
        ingredients: ["500g bone-in mutton", "250g okra, chopped", "1 medium onion, sliced", "2 medium tomatoes, chopped", "1 tbsp garlic paste", "1 tbsp ginger paste", "1 tsp turmeric powder", "1 tsp red chili powder", "3 tbsp oil"],
        instructions: "Fry onions, garlic, ginger in oil. Add mutton, tomatoes, spices; cook until tender. Add okra, cook until soft but crisp. Garnish with coriander."
    },
    {
        id: 23,
        title: "Aloo Matar",
        category: "Pakistani",
        ingredients: ["2 medium potatoes, diced", "1 cup green peas", "1 medium onion, chopped", "2 medium tomatoes, chopped", "1 tbsp garlic paste", "1 tbsp ginger paste", "1 tsp cumin seeds", "1 tsp turmeric powder", "1 tsp garam masala"],
        instructions: "Fry cumin, onions, garlic, ginger, tomatoes. Add potatoes, peas, spices; simmer until tender. Serve with roti or rice."
    },
    {
        id: 24,
        title: "Seekh Kebab",
        category: "Pakistani",
        ingredients: ["500g minced beef", "1 medium onion, finely chopped", "1 tbsp ginger paste", "1 tbsp garlic paste", "2 green chilies, chopped", "1 tsp garam masala", "2 tbsp fresh cilantro"],
        instructions: "Mix beef with onions, ginger, garlic, chilies, spices. Shape onto skewers, grill until cooked. Serve with naan."
    },
    // Chinese Recipes
    {
        id: 25,
        title: "Chicken Chow Mein",
        category: "Chinese",
        ingredients: ["200g egg noodles", "300g boneless chicken breast", "1/2 cup shredded cabbage", "1/2 cup carrots, julienned", "2 tbsp soy sauce", "1 medium onion, sliced", "1 tbsp minced garlic", "1 tbsp grated ginger", "2 tbsp vegetable oil"],
        instructions: "Marinate chicken in 1 tbsp soy sauce for 15 minutes. Boil noodles, drain. Stir-fry chicken in oil, add garlic, ginger, onions, cabbage, carrots. Add noodles, remaining soy sauce; toss and serve hot."
    },
    {
        id: 26,
        title: "Chicken Fried Rice",
        category: "Chinese",
        ingredients: ["2 cups cooked rice", "200g boneless chicken, diced", "1/2 cup peas", "1/2 cup carrots, diced", "2 tbsp soy sauce", "2 eggs, beaten", "2 tbsp green onions, chopped", "2 tbsp vegetable oil"],
        instructions: "Stir-fry chicken in oil until cooked. Add eggs, scramble. Add peas, carrots, rice, soy sauce; stir-fry until mixed. Garnish with green onions."
    },
    {
        id: 27,
        title: "Sweet & Sour Chicken",
        category: "Chinese",
        ingredients: ["300g boneless chicken, cubed", "1/2 cup pineapple chunks", "1 medium bell pepper, diced", "1 medium onion, diced", "3 tbsp sweet and sour sauce", "2 tbsp soy sauce", "1 tbsp cornstarch", "2 tbsp vegetable oil"],
        instructions: "Coat chicken in cornstarch, fry until crispy. Stir-fry bell pepper, onion, pineapple. Add sweet and sour sauce, soy sauce, chicken; toss and serve."
    },
    {
        id: 28,
        title: "Hot & Sour Soup",
        category: "Chinese",
        ingredients: ["4 cups chicken broth", "100g tofu, cubed", "1/2 cup mushrooms, sliced", "2 tbsp soy sauce", "2 tbsp rice vinegar", "1 tbsp chili sauce", "1 egg, beaten", "2 tbsp cornstarch"],
        instructions: "Boil broth, add tofu, mushrooms, soy sauce, vinegar, chili sauce. Mix cornstarch with water, add to thicken. Stir in beaten egg, serve hot."
    },
    {
        id: 29,
        title: "Chicken Manchurian",
        category: "Chinese",
        ingredients: ["300g boneless chicken", "2 tbsp soy sauce", "1 medium bell pepper, diced", "1 medium onion, diced", "1 tbsp garlic paste", "1 tbsp ginger paste", "2 tbsp cornstarch", "2 tbsp vegetable oil"],
        instructions: "Marinate chicken in soy sauce, cornstarch. Stir-fry with onions, garlic, ginger, bell peppers. Add soy sauce, simmer until thickened."
    },
    {
        id: 30,
        title: "Egg Fried Rice",
        category: "Chinese",
        ingredients: ["2 cups cooked rice", "2 eggs, beaten", "1/2 cup peas", "1/2 cup carrots, diced", "2 tbsp soy sauce", "2 tbsp green onions, chopped", "2 tbsp vegetable oil"],
        instructions: "Scramble eggs in oil. Add peas, carrots, rice, soy sauce; stir-fry until mixed. Garnish with green onions."
    },
    {
        id: 31,
        title: "Vegetable Spring Rolls",
        category: "Chinese",
        ingredients: ["10 spring roll wrappers", "1 cup shredded cabbage", "1/2 cup carrots, julienned", "1/2 cup bell peppers, sliced", "2 tbsp soy sauce", "1 tbsp sesame oil", "2 cups oil for frying"],
        instructions: "Stir-fry cabbage, carrots, bell peppers in sesame oil, add soy sauce. Wrap in spring roll wrappers, fry until crispy."
    },
    {
        id: 32,
        title: "Garlic Chicken with Vegetables",
        category: "Chinese",
        ingredients: ["300g boneless chicken", "1/2 cup broccoli florets", "1/2 cup bell peppers, diced", "2 tbsp soy sauce", "1 tbsp minced garlic", "1 tbsp oyster sauce", "2 tbsp vegetable oil"],
        instructions: "Stir-fry chicken with garlic in oil. Add broccoli, bell peppers, soy sauce, oyster sauce; cook until veggies are tender."
    },
    // Fusion Meals
    {
        id: 33,
        title: "Garlic Butter Chicken Bites",
        category: "Fusion",
        ingredients: ["300g boneless chicken, cubed", "3 tbsp butter", "1 tbsp minced garlic", "1 tsp paprika", "1 tsp dried parsley", "1/2 tsp salt"],
        instructions: "Sauté garlic in butter, add chicken, paprika, salt. Cook until golden and tender. Sprinkle with parsley, serve hot."
    },
    {
        id: 34,
        title: "One-Pot Creamy Pasta",
        category: "Fusion",
        ingredients: ["200g pasta", "1/2 cup cream", "1/4 cup parmesan cheese", "1 cup cherry tomatoes, halved", "1 tsp garlic paste", "2 cups chicken broth"],
        instructions: "Combine pasta, broth, garlic, tomatoes in a pot. Cook until pasta is al dente. Add cream, parmesan; stir until creamy."
    },
    {
        id: 35,
        title: "Stuffed Capsicum",
        category: "Fusion",
        ingredients: ["4 large bell peppers", "200g minced beef", "1 cup cooked rice", "1/2 cup tomato sauce", "1 tsp garlic paste", "1 tsp oregano"],
        instructions: "Hollow out bell peppers. Mix beef, rice, tomato sauce, garlic, oregano; stuff peppers. Bake at 375°F for 25 minutes."
    },
    {
        id: 36,
        title: "Honey Garlic Shrimp",
        category: "Fusion",
        ingredients: ["250g shrimp, peeled", "2 tbsp honey", "1 tbsp soy sauce", "1 tbsp minced garlic", "1 tsp ginger paste", "2 tbsp vegetable oil"],
        instructions: "Sauté garlic, ginger in oil. Add shrimp, honey, soy sauce; cook until shrimp is pink and glazed."
    },
    {
        id: 37,
        title: "Zucchini Fritters",
        category: "Fusion",
        ingredients: ["2 medium zucchinis, grated", "1/4 cup all-purpose flour", "1 egg", "1/4 cup parmesan cheese", "1 tsp garlic powder", "2 tbsp oil"],
        instructions: "Mix grated zucchini, flour, egg, parmesan, garlic powder. Form patties, fry in oil until golden. Serve with yogurt dip."
    },
    {
        id: 38,
        title: "Cheesy Stuffed Omelette",
        category: "Fusion",
        ingredients: ["3 eggs", "1/4 cup shredded cheddar cheese", "1/4 cup diced bell peppers", "1/4 cup diced tomatoes", "1 tbsp butter"],
        instructions: "Whisk eggs, cook in butter until set. Add cheese, bell peppers, tomatoes; fold and serve."
    },
    {
        id: 39,
        title: "Thai Basil Chicken",
        category: "Fusion",
        ingredients: ["300g minced chicken", "1/4 cup fresh basil leaves", "2 tbsp fish sauce", "1 tbsp soy sauce", "1 tbsp minced garlic", "2 tbsp oil"],
        instructions: "Stir-fry garlic, chicken in oil. Add fish sauce, soy sauce, basil; cook until fragrant. Serve with rice."
    },
    {
        id: 40,
        title: "Tortilla Pizza",
        category: "Fusion",
        ingredients: ["2 flour tortillas", "1/2 cup pizza sauce", "1/2 cup mozzarella cheese", "1/4 cup pepperoni slices", "1 tsp oregano"],
        instructions: "Spread pizza sauce on tortillas, top with cheese, pepperoni, oregano. Bake at 400°F for 10 minutes until crispy."
    },
    {
        id: 41,
        title: "Egg Muffins",
        category: "Fusion",
        ingredients: ["4 eggs", "1/4 cup diced bell peppers", "1/4 cup diced onions", "1/4 cup shredded cheddar cheese", "1 tsp salt"],
        instructions: "Whisk eggs, mix with bell peppers, onions, cheese, salt. Pour into muffin tin, bake at 350°F for 20 minutes."
    },
    {
        id: 42,
        title: "Quesadilla Wraps",
        category: "Fusion",
        ingredients: ["2 flour tortillas", "1 cup shredded chicken", "1/2 cup cheddar cheese", "1/4 cup salsa", "2 tbsp sour cream"],
        instructions: "Fill tortillas with chicken, cheese, salsa. Fold, cook on griddle until cheese melts. Serve with sour cream."
    },
    // Snacks & Appetizers
    {
        id: 43,
        title: "Chicken Cheese Balls",
        category: "Snacks",
        ingredients: ["200g minced chicken", "1/2 cup mozzarella cheese", "1/4 cup breadcrumbs", "1 egg", "1 tsp garlic powder", "2 cups oil for frying"],
        instructions: "Mix chicken, cheese, breadcrumbs, egg, garlic powder. Form balls, fry until golden. Serve with ketchup."
    },
    {
        id: 44,
        title: "Mini Sandwich Sliders",
        category: "Snacks",
        ingredients: ["6 slider buns", "200g grilled chicken, sliced", "1/4 cup lettuce", "1/4 cup mayonnaise", "1/4 cup cheddar cheese slices"],
        instructions: "Toast buns, layer with chicken, lettuce, mayo, cheese. Secure with toothpicks, serve."
    },
    {
        id: 45,
        title: "Chicken Popcorn",
        category: "Snacks",
        ingredients: ["300g boneless chicken, cubed", "1 cup all-purpose flour", "1/2 cup breadcrumbs", "1 egg", "1 tsp paprika", "2 cups oil for frying"],
        instructions: "Coat chicken in flour, egg, breadcrumbs with paprika. Fry until crispy. Serve with dipping sauce."
    },
    {
        id: 46,
        title: "Avocado Toast",
        category: "Snacks",
        ingredients: ["2 slices whole-grain bread", "1 ripe avocado, mashed", "1 tbsp lemon juice", "1/4 tsp salt", "1/4 tsp chili flakes"],
        instructions: "Toast bread, spread mashed avocado mixed with lemon juice, salt. Sprinkle chili flakes, serve."
    },
    {
        id: 47,
        title: "Crispy Potato Wedges",
        category: "Snacks",
        ingredients: ["3 medium potatoes, cut into wedges", "2 tbsp olive oil", "1 tsp paprika", "1 tsp garlic powder", "1/2 tsp salt"],
        instructions: "Toss potato wedges in olive oil, paprika, garlic powder, salt. Bake at 400°F for 30 minutes until crispy."
    },
    {
        id: 48,
        title: "Samosa (Chicken/Vegetable)",
        category: "Snacks",
        ingredients: ["2 cups all-purpose flour", "200g minced chicken or mixed vegetables", "1 medium onion, chopped", "1 tsp cumin seeds", "1 tsp garam masala", "2 tbsp oil", "2 cups oil for frying"],
        instructions: "Make dough with flour, oil. Cook chicken/vegetables with onions, cumin, garam masala. Fill dough, fold, fry until crispy."
    },
    {
        id: 49,
        title: "Pakoras",
        category: "Snacks",
        ingredients: ["1 cup gram flour", "1 medium onion, sliced", "1 medium potato, sliced", "1 tsp cumin seeds", "1 tsp red chili powder", "1/2 cup water", "2 cups oil for frying"],
        instructions: "Mix gram flour, cumin, chili powder with water to make batter. Dip onion, potato slices in batter, fry until golden."
    },
    {
        id: 50,
        title: "Garlic Bread",
        category: "Snacks",
        ingredients: ["1 baguette, sliced", "3 tbsp butter", "1 tbsp minced garlic", "1 tsp dried parsley", "1/4 cup mozzarella cheese"],
        instructions: "Mix butter, garlic, parsley. Spread on baguette slices, top with cheese. Bake at 375°F for 10 minutes until golden."
    },
    {
        id: 51,
        title: "Mini Pizza",
        category: "Snacks",
        ingredients: ["4 mini pizza bases", "1/2 cup pizza sauce", "1/2 cup mozzarella cheese", "1/4 cup pepperoni", "1 tsp oregano"],
        instructions: "Spread sauce on bases, top with cheese, pepperoni, oregano. Bake at 400°F for 12 minutes."
    },
    {
        id: 52,
        title: "Chana Chaat",
        category: "Snacks",
        ingredients: ["1 cup chickpeas, cooked", "1 medium onion, chopped", "1 medium tomato, chopped", "1 tbsp chaat masala", "1 tbsp lemon juice", "2 tbsp fresh cilantro"],
        instructions: "Mix chickpeas, onion, tomato, chaat masala, lemon juice. Garnish with cilantro, serve chilled."
    },
    {
        id: 53,
        title: "Dahi Bhallay",
        category: "Snacks",
        ingredients: ["1 cup urad dal, soaked", "1 cup plain yogurt", "1 tbsp tamarind chutney", "1 tsp chaat masala", "2 tbsp fresh cilantro", "2 cups oil for frying"],
        instructions: "Grind urad dal into batter, fry into bhallas. Soak in water, squeeze, top with yogurt, chutney, chaat masala, cilantro."
    },
    // Drinks
    {
        id: 54,
        title: "Mango Shake",
        category: "Drinks",
        ingredients: ["1 ripe mango, peeled", "1 cup milk", "2 tbsp sugar", "1/2 cup ice cubes"],
        instructions: "Blend mango, milk, sugar, ice until smooth. Serve chilled."
    },
    {
        id: 55,
        title: "Lemon Mint Drink",
        category: "Drinks",
        ingredients: ["2 tbsp lemon juice", "1 tbsp fresh mint leaves", "1 tbsp sugar", "1 cup water", "1/2 cup ice cubes"],
        instructions: "Muddle mint with sugar, add lemon juice, water, ice. Stir and serve chilled."
    },
    {
        id: 56,
        title: "Strawberry Smoothie",
        category: "Drinks",
        ingredients: ["1 cup strawberries", "1 cup plain yogurt", "2 tbsp honey", "1/2 cup milk", "1/2 cup ice cubes"],
        instructions: "Blend strawberries, yogurt, honey, milk, ice until smooth. Serve chilled."
    },
    {
        id: 57,
        title: "Cold Coffee",
        category: "Drinks",
        ingredients: ["1 tbsp instant coffee", "1 cup milk", "2 tbsp sugar", "1/2 cup ice cubes", "1 tbsp whipped cream"],
        instructions: "Blend coffee, milk, sugar, ice until frothy. Top with whipped cream, serve chilled."
    },
    {
        id: 58,
        title: "Lassi (Sweet & Salted)",
        category: "Drinks",
        ingredients: ["1 cup plain yogurt", "1/2 cup water", "2 tbsp sugar (for sweet) or 1/2 tsp salt (for salted)", "1/2 cup ice cubes"],
        instructions: "Blend yogurt, water, sugar/salt, ice until smooth. Serve chilled."
    },
    {
        id: 59,
        title: "Mint Margarita",
        category: "Drinks",
        ingredients: ["2 tbsp fresh mint leaves", "2 tbsp lime juice", "1 tbsp sugar syrup", "1 cup soda water", "1/2 cup ice cubes"],
        instructions: "Muddle mint, add lime juice, sugar syrup, soda water, ice. Stir and serve."
    },
    {
        id: 60,
        title: "Hot Chocolate",
        category: "Drinks",
        ingredients: ["1 cup milk", "2 tbsp cocoa powder", "2 tbsp sugar", "1/4 tsp vanilla extract", "1 tbsp whipped cream"],
        instructions: "Heat milk, whisk in cocoa, sugar, vanilla. Top with whipped cream, serve hot."
    },
    {
        id: 61,
        title: "Watermelon Slush",
        category: "Drinks",
        ingredients: ["2 cups watermelon, cubed", "1 tbsp lemon juice", "1 tbsp sugar", "1 cup ice cubes"],
        instructions: "Blend watermelon, lemon juice, sugar, ice until slushy. Serve chilled."
    },
    {
        id: 62,
        title: "Peach Iced Tea",
        category: "Drinks",
        ingredients: ["1 cup brewed black tea", "1 ripe peach, pureed", "1 tbsp honey", "1/2 cup ice cubes"],
        instructions: "Mix brewed tea, peach puree, honey. Pour over ice, serve chilled."
    },
    {
        id: 63,
        title: "Banana Oats Smoothie",
        category: "Drinks",
        ingredients: ["1 banana", "1/4 cup rolled oats", "1 cup milk", "1 tbsp honey", "1/2 cup ice cubes"],
        instructions: "Blend banana, oats, milk, honey, ice until smooth. Serve chilled."
    },
    {
        id: 64,
        title: "Cucumber Lemon Detox Drink",
        category: "Drinks",
        ingredients: ["1/2 cucumber, sliced", "2 tbsp lemon juice", "1 tbsp honey", "1 cup water", "1/2 cup ice cubes"],
        instructions: "Blend cucumber, lemon juice, honey, water, ice. Strain and serve chilled."
    },
    {
        id: 65,
        title: "Iced Mocha Latte",
        category: "Drinks",
        ingredients: ["1 tbsp instant coffee", "1 tbsp cocoa powder", "1 cup milk", "2 tbsp sugar", "1/2 cup ice cubes"],
        instructions: "Blend coffee, cocoa, milk, sugar, ice until frothy. Serve chilled."
    },
    {
        id: 66,
        title: "Blue Lagoon Mocktail",
        category: "Drinks",
        ingredients: ["1 cup blue sports drink", "1/2 cup soda water", "1 tbsp lemon juice", "1 tbsp sugar syrup", "1/2 cup ice cubes"],
        instructions: "Mix sports drink, soda water, lemon juice, sugar syrup. Pour over ice, serve."
    },
    {
        id: 67,
        title: "Strawberry Lemonade",
        category: "Drinks",
        ingredients: ["1 cup strawberries, pureed", "2 tbsp lemon juice", "2 tbsp sugar", "1 cup water", "1/2 cup ice cubes"],
        instructions: "Mix strawberry puree, lemon juice, sugar, water. Pour over ice, serve chilled."
    },
    {
        id: 68,
        title: "Mint Chocolate Milkshake",
        category: "Drinks",
        ingredients: ["1 cup milk", "2 scoops chocolate ice cream", "1 tbsp fresh mint leaves", "1 tbsp chocolate syrup", "1/2 cup ice cubes"],
        instructions: "Blend milk, ice cream, mint, chocolate syrup, ice until smooth. Serve chilled."
    },
    {
        id: 69,
        title: "Orange Ginger Tea",
        category: "Drinks",
        ingredients: ["1 cup brewed black tea", "1/4 cup orange juice", "1 tsp grated ginger", "1 tbsp honey"],
        instructions: "Mix brewed tea, orange juice, ginger, honey. Serve warm or chilled."
    },
    {
        id: 70,
        title: "Apple Cinnamon Detox Water",
        category: "Drinks",
        ingredients: ["1 apple, sliced", "1 cinnamon stick", "1 liter water", "1 tbsp lemon juice"],
        instructions: "Infuse apple slices, cinnamon stick, lemon juice in water for 2 hours. Serve chilled."
    },
    // Desserts
    {
        id: 71,
        title: "Kheer (Rice Pudding)",
        category: "Desserts",
        ingredients: ["1/2 cup basmati rice", "1 liter milk", "3/4 cup sugar", "1 tsp cardamom powder", "2 tbsp almonds, sliced", "2 tbsp pistachios, sliced"],
        instructions: "Cook rice in milk until soft. Add sugar, cardamom; simmer until thickened. Garnish with almonds, pistachios."
    },
    {
        id: 72,
        title: "Gulab Jamun",
        category: "Desserts",
        ingredients: ["1 cup milk powder", "1/4 cup all-purpose flour", "1/4 tsp baking soda", "2 tbsp ghee", "1 cup sugar", "1 cup water", "1 tsp cardamom powder"],
        instructions: "Make dough with milk powder, flour, baking soda, ghee. Form balls, fry until golden. Boil sugar, water, cardamom into syrup, soak balls."
    },
    {
        id: 73,
        title: "Suji ka Halwa",
        category: "Desserts",
        ingredients: ["1 cup semolina", "1/2 cup ghee", "1 cup sugar", "2 cups water", "1 tsp cardamom powder", "2 tbsp almonds, chopped"],
        instructions: "Roast semolina in ghee until golden. Add sugar, water, cardamom; cook until thick. Garnish with almonds."
    },
    {
        id: 74,
        title: "Custard with Fruits",
        category: "Desserts",
        ingredients: ["2 cups milk", "2 tbsp custard powder", "1/4 cup sugar", "1 cup mixed fruits (banana, apple, grapes)", "1 tsp vanilla extract"],
        instructions: "Heat milk, mix custard powder with cold milk, add to hot milk with sugar, vanilla. Chill, top with fruits."
    },
    {
        id: 75,
        title: "Sheer Khurma",
        category: "Desserts",
        ingredients: ["1/2 cup vermicelli", "1 liter milk", "1/2 cup sugar", "2 tbsp ghee", "2 tbsp almonds, sliced", "2 tbsp pistachios, sliced", "1 tsp cardamom powder"],
        instructions: "Fry vermicelli in ghee. Boil milk, add vermicelli, sugar, cardamom. Simmer, garnish with almonds, pistachios."
    },
    {
        id: 76,
        title: "Shahi Tukray",
        category: "Desserts",
        ingredients: ["4 bread slices", "1 liter milk", "1/2 cup sugar", "1 tsp cardamom powder", "2 tbsp ghee", "2 tbsp almonds, sliced"],
        instructions: "Fry bread in ghee until golden. Boil milk with sugar, cardamom until thick. Soak bread in milk, garnish with almonds."
    },
    {
        id: 77,
        title: "Chocolate Brownies",
        category: "Desserts",
        ingredients: ["1 cup all-purpose flour", "1/2 cup cocoa powder", "1 cup sugar", "2 eggs", "1/2 cup butter", "1 tsp vanilla extract"],
        instructions: "Mix flour, cocoa, sugar, eggs, butter, vanilla. Pour into a greased pan, bake at 350°F for 25 minutes."
    },
    {
        id: 78,
        title: "Oreo Mug Cake",
        category: "Desserts",
        ingredients: ["4 Oreo cookies", "1/4 cup milk", "1 tbsp sugar", "1 tbsp all-purpose flour", "1/4 tsp baking powder"],
        instructions: "Crush Oreos, mix with milk, sugar, flour, baking powder. Microwave in a mug for 1 minute."
    },
    {
        id: 79,
        title: "Nutella Mug Brownie",
        category: "Desserts",
        ingredients: ["2 tbsp Nutella", "1/4 cup all-purpose flour", "1/4 cup milk", "1 tbsp sugar", "1/4 tsp baking powder"],
        instructions: "Mix Nutella, flour, milk, sugar, baking powder in a mug. Microwave for 1 minute."
    },
    {
        id: 80,
        title: "Chocolate Mug Cake",
        category: "Desserts",
        ingredients: ["1/4 cup all-purpose flour", "2 tbsp cocoa powder", "1/4 cup sugar", "1/4 cup milk", "1 tbsp vegetable oil", "1/4 tsp baking powder"],
        instructions: "Mix flour, cocoa, sugar, milk, oil, baking powder in a mug. Microwave for 1 minute."
    },
    {
        id: 81,
        title: "No-Bake Cheesecake Cups",
        category: "Desserts",
        ingredients: ["1 cup cream cheese", "1/2 cup whipped cream", "1/4 cup sugar", "1 cup graham cracker crumbs", "2 tbsp butter"],
        instructions: "Mix graham crumbs, butter for base. Blend cream cheese, sugar, whipped cream. Layer over base, chill for 2 hours."
    },
    {
        id: 82,
        title: "Fruit Yogurt Parfait",
        category: "Desserts",
        ingredients: ["1 cup plain yogurt", "1/2 cup mixed fruits (strawberries, blueberries)", "1/4 cup granola", "1 tbsp honey"],
        instructions: "Layer yogurt, fruits, granola in a glass. Drizzle with honey, serve chilled."
    },
    {
        id: 83,
        title: "Coconut Ladoo",
        category: "Desserts",
        ingredients: ["1 cup desiccated coconut", "1/2 cup condensed milk", "1 tsp cardamom powder", "2 tbsp chopped nuts"],
        instructions: "Mix coconut, condensed milk, cardamom. Form balls, roll in nuts, chill for 1 hour."
    },
    {
        id: 84,
        title: "Chocolate Dipped Strawberries",
        category: "Desserts",
        ingredients: ["10 strawberries", "1/2 cup dark chocolate, melted", "1/4 cup white chocolate, melted"],
        instructions: "Dip strawberries in dark chocolate, drizzle with white chocolate. Chill until set."
    },
    {
        id: 85,
        title: "Chia Seed Pudding",
        category: "Desserts",
        ingredients: ["1/4 cup chia seeds", "1 cup milk", "2 tbsp honey", "1/2 tsp vanilla extract"],
        instructions: "Mix chia seeds, milk, honey, vanilla. Chill for 4 hours, stirring occasionally. Serve with fruits."
    },
    {
        id: 86,
        title: "Peanut Butter Cookies",
        category: "Desserts",
        ingredients: ["1/2 cup peanut butter", "1/2 cup sugar", "1 egg", "1/2 cup all-purpose flour", "1/2 tsp baking soda"],
        instructions: "Mix peanut butter, sugar, egg, flour, baking soda. Form cookies, bake at 350°F for 10 minutes."
    },
    {
        id: 87,
        title: "Caramel Popcorn",
        category: "Desserts",
        ingredients: ["1/2 cup popcorn kernels", "1/2 cup sugar", "2 tbsp butter", "1/4 tsp salt"],
        instructions: "Pop popcorn. Melt sugar, butter into caramel, toss with popcorn, salt. Cool and serve."
    },
    {
        id: 88,
        title: "Mango Mousse",
        category: "Desserts",
        ingredients: ["1 cup mango puree", "1 cup whipped cream", "1/4 cup sugar", "1 tbsp gelatin"],
        instructions: "Dissolve gelatin in warm water. Mix mango puree, sugar, gelatin; fold in whipped cream. Chill for 2 hours."
    },
    // Pastas
    {
        id: 89,
        title: "Creamy Alfredo Pasta",
        category: "Pastas",
        ingredients: ["200g fettuccine", "1/2 cup cream", "1/4 cup parmesan cheese", "1 tbsp garlic paste", "2 tbsp butter", "1 tsp black pepper"],
        instructions: "Boil fettuccine until al dente. Sauté garlic in butter, add cream, parmesan, pepper. Toss with pasta, serve hot."
    },
    {
        id: 90,
        title: "Spicy Arrabbiata Pasta",
        category: "Pastas",
        ingredients: ["200g penne", "1 cup tomato sauce", "1 tsp red chili flakes", "1 tbsp garlic paste", "2 tbsp olive oil", "1/4 cup parmesan cheese"],
        instructions: "Boil penne until al dente. Sauté garlic, chili flakes in oil, add tomato sauce. Toss with pasta, top with parmesan."
    },
    {
        id: 91,
        title: "Chicken Penne Pasta",
        category: "Pastas",
        ingredients: ["200g penne", "200g boneless chicken", "1/2 cup tomato sauce", "1/4 cup cream", "1 tbsp garlic paste", "2 tbsp olive oil"],
        instructions: "Boil penne. Sauté chicken, garlic in oil, add tomato sauce, cream. Toss with pasta, serve hot."
    },
    {
        id: 92,
        title: "Mac & Cheese",
        category: "Pastas",
        ingredients: ["200g elbow macaroni", "1 cup cheddar cheese", "1/2 cup milk", "2 tbsp butter", "2 tbsp all-purpose flour"],
        instructions: "Boil macaroni. Make sauce with butter, flour, milk, cheese. Mix with macaroni, bake at 350°F for 15 minutes."
    },
    {
        id: 93,
        title: "Pasta Primavera",
        category: "Pastas",
        ingredients: ["200g spaghetti", "1/2 cup broccoli florets", "1/2 cup carrots, sliced", "1/4 cup parmesan cheese", "2 tbsp olive oil", "1 tbsp garlic paste"],
        instructions: "Boil spaghetti. Sauté garlic, broccoli, carrots in oil. Toss with spaghetti, parmesan, serve hot."
    },
    {
        id: 94,
        title: "Cold Pasta Salad",
        category: "Pastas",
        ingredients: ["200g fusilli", "1/2 cup cherry tomatoes, halved", "1/4 cup olives", "1/4 cup feta cheese", "2 tbsp olive oil", "1 tbsp lemon juice"],
        instructions: "Boil fusilli, cool. Mix with tomatoes, olives, feta, olive oil, lemon juice. Chill and serve."
    },
    {
        id: 95,
        title: "Spaghetti",
        category: "Pastas",
        ingredients: ["200g spaghetti", "1 cup tomato sauce", "1/4 cup grated parmesan cheese", "1 tbsp minced garlic", "2 tbsp olive oil"],
        instructions: "Boil spaghetti until al dente. Sauté garlic in olive oil, add tomato sauce, simmer. Toss with spaghetti, top with parmesan."
    },
    // Burgers
    {
        id: 96,
        title: "Classic Beef Burger",
        category: "Burgers",
        ingredients: ["200g ground beef", "1 burger bun", "1 lettuce leaf", "1 tomato slice", "1 cheese slice", "2 tbsp mayonnaise", "1 tbsp ketchup"],
        instructions: "Grill beef patty until medium. Toast bun, add lettuce, tomato, cheese, mayo, ketchup. Assemble and serve."
    },
    {
        id: 97,
        title: "Crispy Chicken Burger",
        category: "Burgers",
        ingredients: ["200g chicken breast", "1/2 cup breadcrumbs", "1 egg", "1 burger bun", "1 lettuce leaf", "2 tbsp mayonnaise", "1 cheese slice"],
        instructions: "Coat chicken in egg, breadcrumbs, fry until crispy. Toast bun, add lettuce, mayo, cheese. Assemble and serve."
    },
    {
        id: 98,
        title: "Grilled Veggie Burger",
        category: "Burgers",
        ingredients: ["1 veggie patty", "1 burger bun", "1 lettuce leaf", "1 tomato slice", "2 tbsp mayonnaise", "1 tsp mustard"],
        instructions: "Grill veggie patty. Toast bun, add lettuce, tomato, mayo, mustard. Assemble and serve."
    },
    {
        id: 99,
        title: "Zinger Burger",
        category: "Burgers",
        ingredients: ["200g chicken breast", "1/2 cup buttermilk", "1/2 cup all-purpose flour", "1 tsp paprika", "1 burger bun", "1 lettuce leaf", "2 tbsp mayonnaise"],
        instructions: "Marinate chicken in buttermilk, coat in flour, paprika, fry until crispy. Assemble in bun with lettuce, mayo."
    },
    {
        id: 100,
        title: "Cheese Stuffed Burger",
        category: "Burgers",
        ingredients: ["200g ground beef", "1/4 cup cheddar cheese", "1 burger bun", "1 lettuce leaf", "1 tomato slice", "2 tbsp mayonnaise"],
        instructions: "Stuff beef patty with cheese, grill until medium. Toast bun, add lettuce, tomato, mayo. Assemble and serve."
    },
    // Pizzas
    {
        id: 101,
        title: "Margherita Pizza",
        category: "Pizzas",
        ingredients: ["1 pizza dough", "1/2 cup tomato sauce", "100g mozzarella cheese", "10 fresh basil leaves", "1 tbsp olive oil"],
        instructions: "Roll out dough, spread tomato sauce, add mozzarella, basil. Drizzle with olive oil, bake at 450°F for 12 minutes."
    },
    {
        id: 102,
        title: "BBQ Chicken Pizza",
        category: "Pizzas",
        ingredients: ["1 pizza dough", "1/2 cup BBQ sauce", "100g mozzarella cheese", "200g shredded chicken", "1/4 cup red onion, sliced"],
        instructions: "Roll out dough, spread BBQ sauce, add cheese, chicken, onion. Bake at 450°F for 12 minutes."
    },
    {
        id: 103,
        title: "Veggie Supreme Pizza",
        category: "Pizzas",
        ingredients: ["1 pizza dough", "1/2 cup tomato sauce", "100g mozzarella cheese", "1/2 cup bell peppers", "1/4 cup olives", "1/4 cup mushrooms"],
        instructions: "Roll out dough, spread tomato sauce, add cheese, bell peppers, olives, mushrooms. Bake at 450°F for 12 minutes."
    },
    {
        id: 104,
        title: "Pepperoni Pizza",
        category: "Pizzas",
        ingredients: ["1 pizza dough", "1/2 cup tomato sauce", "100g mozzarella cheese", "1/4 cup pepperoni slices", "1 tsp oregano"],
        instructions: "Roll out dough, spread tomato sauce, add cheese, pepperoni, oregano. Bake at 450°F for 12 minutes."
    },
    {
        id: 105,
        title: "Cheesy Garlic Pizza Bread",
        category: "Pizzas",
        ingredients: ["1 pizza dough", "2 tbsp butter", "1 tbsp minced garlic", "1 cup mozzarella cheese", "1 tsp dried parsley"],
        instructions: "Roll out dough, spread butter, garlic, cheese, parsley. Bake at 400°F for 10 minutes."
    },
    // Salads
    {
        id: 106,
        title: "Greek Salad",
        category: "Salads",
        ingredients: ["1 cup cucumber, chopped", "1 cup cherry tomatoes, halved", "1/4 cup red onion, sliced", "1/4 cup feta cheese", "2 tbsp olive oil", "1 tbsp lemon juice"],
        instructions: "Mix cucumber, tomatoes, onion, feta. Drizzle with olive oil, lemon juice. Serve fresh."
    },
    {
        id: 107,
        title: "Caesar Salad",
        category: "Salads",
        ingredients: ["2 cups romaine lettuce", "1/4 cup croutons", "1/4 cup parmesan cheese", "1/4 cup Caesar dressing", "1 tbsp lemon juice"],
        instructions: "Toss lettuce with dressing, lemon juice. Add croutons, parmesan, serve chilled."
    },
    {
        id: 108,
        title: "Chickpea Salad",
        category: "Salads",
        ingredients: ["1 cup chickpeas, cooked", "1/2 cup cucumber, chopped", "1/2 cup tomatoes, chopped", "2 tbsp olive oil", "1 tbsp lemon juice", "1 tsp cumin powder"],
        instructions: "Mix chickpeas, cucumber, tomatoes, olive oil, lemon juice, cumin. Serve chilled."
    },
    {
        id: 109,
        title: "Fruit Salad with Cream",
        category: "Salads",
        ingredients: ["1 cup mixed fruits (apple, banana, grapes)", "1/2 cup whipped cream", "1 tbsp honey", "1 tsp lemon juice"],
        instructions: "Mix fruits with lemon juice, honey. Top with whipped cream, serve chilled."
    },
    {
        id: 110,
        title: "Avocado Salad with Lemon Dressing",
        category: "Salads",
        ingredients: ["1 ripe avocado, cubed", "1 cup cherry tomatoes, halved", "1/4 cup red onion, sliced", "2 tbsp olive oil", "1 tbsp lemon juice", "1/2 tsp salt"],
        instructions: "Mix avocado, tomatoes, onion. Drizzle with olive oil, lemon juice, salt. Serve fresh."
    },
    {
        id: 111,
        title: "Ramen",
        category: "Japanese",
        ingredients: ["200g ramen noodles", "2 cups chicken broth", "1 boiled egg", "1 sheet seaweed", "2 tbsp green onion, chopped", "2 tbsp soy sauce"],
        instructions: "Cook noodles in boiling broth for 3-4 minutes. Add soy sauce, top with egg, seaweed, green onions. Serve hot."
    },
    {
        id: 112,
        title: "Shawarma",
        category: "Middle Eastern",
        ingredients: ["500g boneless chicken thighs", "1/2 cup plain yogurt", "1 tbsp garlic paste", "1 tbsp lemon juice", "2 tbsp olive oil", "1 tsp cumin powder", "1 tsp paprika"],
        instructions: "Marinate chicken in yogurt, garlic, lemon, spices for 3 hours. Grill slices, wrap in pita with onions, tomatoes, tahini."
    },
    {
        id: 113,
        title: "Beef Steak",
        category: "Western",
        ingredients: ["500g beef steak", "1 tbsp minced garlic", "2 tbsp butter", "1 tsp rosemary", "1 tsp salt", "1 tsp black pepper"],
        instructions: "Season steak with salt, pepper. Sear in butter with garlic, rosemary. Cook to desired doneness, serve with sides."
    }
];

let selectedIngredients = [];

function toggleAddButton() {
    console.log('Toggling Add button');
    const addBtn = document.getElementById('addBtn');
    const isIngredients = document.getElementById('searchByIngredients')?.checked;
    if (!addBtn) {
        console.error('Error: addBtn not found. Check if <button id="addBtn"> exists in index.html');
        return;
    }
    if (isIngredients === undefined) {
        console.error('Error: searchByIngredients radio button not found. Check if <input id="searchByIngredients"> exists in index.html');
        return;
    }
    addBtn.classList.toggle('add-btn-hidden', !isIngredients);
    selectedIngredients = [];
    updateIngredientsList();
}

function addIngredient() {
    console.log('Adding ingredient');
    const input = document.getElementById('searchInput');
    const ingredient = input.value.trim().toLowerCase();
    if (document.getElementById('searchByIngredients').checked) {
        if (ingredient && !selectedIngredients.includes(ingredient) && selectedIngredients.length < 3) {
            selectedIngredients.push(ingredient);
            input.value = '';
            updateIngredientsList();
            console.log('Ingredients:', selectedIngredients);
        } else if (selectedIngredients.length >= 3) {
            alert('You can add up to 3 ingredients only.');
        } else if (!ingredient) {
            alert('Please enter an ingredient.');
        } else {
            alert('Ingredient already added!');
        }
    } else {
        alert('Switch to "Search by Ingredients" to add ingredients.');
    }
}

function removeIngredient(ingredient) {
    console.log('Removing ingredient:', ingredient);
    selectedIngredients = selectedIngredients.filter(item => item !== ingredient);
    updateIngredientsList();
}

function updateIngredientsList() {
    console.log('Updating ingredients list:', selectedIngredients);
    const list = document.getElementById('ingredientsList');
    list.innerHTML = '';
    selectedIngredients.forEach(ingredient => {
        const tag = document.createElement('span');
        tag.className = 'ingredient-tag';
        tag.innerHTML = `${ingredient} <button class="remove-btn" onclick="removeIngredient('${ingredient}')">×</button>`;
        list.appendChild(tag);
    });
}

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        console.log('Enter key pressed');
        if (document.getElementById('searchByIngredients').checked) {
            addIngredient();
        } else {
            searchRecipes();
        }
    }
});

function searchRecipes() {
    console.log('Searching recipes...');
    const searchType = document.querySelector('input[name="searchType"]:checked').value;
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    document.getElementById('loading').style.display = 'block';
    document.getElementById('error').style.display = 'none';
    document.getElementById('recipeList').innerHTML = '';

    if (searchType === 'recipe') {
        if (!query) {
            alert('Please enter a recipe name!');
            document.getElementById('loading').style.display = 'none';
            return;
        }

        console.log('Recipe search query:', query);
        const matchingRecipes = recipes.filter(recipe => 
            recipe.title.toLowerCase().includes(query)
        );

        if (matchingRecipes.length > 0) {
            console.log('Found recipes:', matchingRecipes);
            displayRecipes(matchingRecipes, [query], 'recipe');
        } else {
            console.log('No recipes found for:', query);
            showNoResults(query);
        }
    } else {
        if (selectedIngredients.length === 0) {
            alert('Please add at least 1 ingredient!');
            document.getElementById('loading').style.display = 'none';
            return;
        }

        console.log('Ingredient search:', selectedIngredients);
        const matchingRecipes = recipes.filter(recipe => {
            const matches = selectedIngredients.filter(ing => 
                recipe.ingredients.some(recipeIng => recipeIng.toLowerCase().includes(ing))
            );
            return matches.length > 0;
        });

        if (matchingRecipes.length > 0) {
            console.log('Found recipes:', matchingRecipes);
            displayRecipes(matchingRecipes, selectedIngredients, 'ingredients');
        } else {
            console.log('No recipes found for ingredients:', selectedIngredients);
            showNoResults(selectedIngredients.join(', '));
        }
    }
    document.getElementById('loading').style.display = 'none';
}

function displayRecipes(recipes, searchTerms, searchType) {
    console.log('Displaying recipes:', recipes);
    const recipeList = document.getElementById('recipeList');
    recipeList.innerHTML = '';

    recipes.forEach((recipe, index) => {
        let matchedIngredients = searchTerms;
        let detailsHtml = '';

        if (searchType === 'recipe') {
            matchedIngredients = [recipe.title];
        } else {
            matchedIngredients = recipe.ingredients.filter(ing => 
                searchTerms.some(selIng => ing.toLowerCase().includes(selIng))
            );
        }

        detailsHtml = `
            <h4>Ingredients:</h4>
            <ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
            <h4>Instructions:</h4>
            <p>${recipe.instructions}</p>
        `;
    
        const li = document.createElement('li');
        li.className = 'recipe-card';
        li.setAttribute('data-index', index);
        li.innerHTML = `
            <div class="recipe-content">
                <span class="recipe-category">${recipe.category}</span>
                <h3>${recipe.title}</h3>
                <p class="matching-ingredients">Matches: ${matchedIngredients.join(', ')}</p>
                <p>${recipe.instructions.substring(0, 100)}...</p>
                <div class="recipe-details" id="details-${index}">${detailsHtml}</div>
                <button class="save-btn"><i class="fas fa-heart"></i></button>
            </div>
        `;
        li.addEventListener('click', () => toggleDetails(index));
        recipeList.appendChild(li);
    });
}

function toggleDetails(index) {
    console.log('Toggling details for index:', index);
    const details = document.getElementById(`details-${index}`);
    const isVisible = details.classList.contains('show');
    document.querySelectorAll('.recipe-details').forEach(detail => detail.classList.remove('show'));
    if (!isVisible) {
        details.classList.add('show');
    }
}

function showNoResults(query) {
    console.log('Showing no results for:', query);
    document.getElementById('recipeList').innerHTML = `<li class="no-results">No recipes found for "${query}". Try names like "zinger", "chow mein" or ingredients like "chicken", "noodles"!</li>`;
}

// Hamburger menu toggle
document.querySelector('.hamburger').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Save button toggle
document.addEventListener('click', (e) => {
    if (e.target.closest('.save-btn')) {
        const btn = e.target.closest('.save-btn');
        btn.classList.toggle('saved');
        const heart = btn.querySelector('.fa-heart');
        if (heart) {
            heart.classList.toggle('saved');
        }
    }
});

// Initial setup and search icon event
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, calling toggleAddButton');
    toggleAddButton();
    var searchIcon = document.getElementById('searchIcon');
    if (searchIcon) {
        console.log('searchIcon found, setting click event');
        searchIcon.onclick = function() {
            searchRecipes();
        };
    } else {
        console.error('Error: searchIcon not found. Check if <element id="searchIcon"> exists in index.html');
    }
});

// Radio button change event
document.querySelectorAll('input[name="searchType"]').forEach(radio => {
    radio.addEventListener('change', () => {
        console.log('Radio button changed');
        toggleAddButton();
    });
});