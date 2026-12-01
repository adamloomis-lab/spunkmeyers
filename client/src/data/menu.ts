// The itemized menu, matching the printed menu Spunkmeyers supplied on
// December 1, 2026 ("Spunkmeyers NEW MENU Design"). The same PDF is served at
// /menu/spunkmeyers-menu.pdf and shown as page images on the Menu page, so
// names, descriptions and prices here must stay in step with it.
//
// `spx` follows the print: the SPX mark beside a wing sauce, and the items the
// print sets in red as house signatures. The new print carries no gluten
// sensitive marks, so no item sets `gf`.
interface MenuItem {
  name: string;
  price: string;
  desc: string;
  gf?: boolean;
  spx?: boolean;
  topSeller?: boolean;
}

interface MenuCategory {
  id: string;
  label: string;
  note?: string;
  items: MenuItem[];
}

const BURGER_PRICE = "$15 single / $18 double";

export const menuData: MenuCategory[] = [
  {
    id: "wings",
    label: "Wings",
    note: "Choose from 16 sauces. Split flavors on any order of 12 or more: add $1.50. All flats or all drums: add $1.50. Celery by request.",
    items: [
      { name: "8 Boneless", price: "$9", desc: "" },
      { name: "12 Boneless", price: "$11", desc: "" },
      { name: "6 Traditional Wings", price: "$9", desc: "" },
      { name: "12 Traditional Wings", price: "$16", desc: "" },
      {
        name: "Wing Platter, Boneless",
        price: "$35",
        desc: "30 wings coated with up to 5 sauces, served w/fries",
      },
      {
        name: "Wing Platter, Traditional",
        price: "$44",
        desc: "30 wings coated with up to 5 sauces, served w/fries",
      },
    ],
  },
  {
    id: "sauces",
    label: "Sauces & Rubs",
    note: "Listed hottest to mildest.",
    items: [
      { name: "Death By Wing (Extreme Hot)", price: "", desc: "", spx: true },
      { name: "Hot Buffalo", price: "", desc: "", spx: true },
      { name: "Nashville Hot", price: "", desc: "" },
      { name: "Spunks Garlic Hot", price: "", desc: "", spx: true },
      { name: "Hot Honey Garlic", price: "", desc: "", spx: true },
      { name: "Spicy BBQ", price: "", desc: "" },
      { name: "Jalapeno Ranch", price: "", desc: "" },
      { name: "Sriracha Bourbon", price: "", desc: "" },
      { name: "Chipotle Ranch", price: "", desc: "", spx: true },
      { name: "Medium", price: "", desc: "" },
      { name: "Mango Habanero", price: "", desc: "" },
      { name: "Sweet Chili", price: "", desc: "" },
      { name: "Honey Mustard", price: "", desc: "", spx: true },
      { name: "Honey BBQ", price: "", desc: "" },
      { name: "Garlic Parmesan", price: "", desc: "" },
      { name: "Teriyaki", price: "", desc: "" },
    ],
  },
  {
    id: "starters",
    label: "Starters",
    items: [
      {
        name: "Stuffed Mushrooms",
        price: "$13",
        desc: "House made stuffed mushrooms with shrimp, cream cheese, jalapeno topped w/melted Mozzarella",
        spx: true,
      },
      {
        name: "Fried Green Beans",
        price: "$10",
        desc: "Lightly breaded green beans served with ranch for dipping",
      },
      {
        name: "Buffalo Chicken Dip",
        price: "$12",
        desc: "Home made creamy Buffalo chicken dip served with side of tortilla chips",
      },
      {
        name: "Loaded Potato Skins",
        price: "$12",
        desc: "House made loaded potato skin cups with Monterey jack, Cheddar cheese, bacon, green onions and a side of sour cream. Add chili $4. Add chicken $5.",
      },
      {
        name: "Fried Pickle Chips",
        price: "$10",
        desc: "Golden fried dill pickles, side of ranch",
      },
      {
        name: "Fried Pickle Cheese Curds",
        price: "$10",
        desc: "Creamy white cheddar cheese curds bursting with zesty dill pickle flavor. Golden-fried to crispy perfection and served with ranch dressing",
      },
      {
        name: "Crispy Pork Dumpling Basket",
        price: "$12",
        desc: "Golden fried pork dumplings served with house dumpling sauce and Chipotle ranch drizzle",
      },
      {
        name: "Colossal Bavarian Pretzel",
        price: "$12",
        desc: "A colossal sized baked fresh soft pretzel, with honey mustard and beer cheese dipping sauces. Trust us it's HUGE!",
      },
      {
        name: "Sauerkraut Balls",
        price: "$10",
        desc: "Crispy, golden sauerkraut balls filled with hints of sausage and cream cheese. Served with 1000 Island",
      },
      {
        name: "Hot Pepper Cheese Bites",
        price: "$10",
        desc: "Melted Jack cheeses with spicy jalapeno pieces fried golden",
      },
      {
        name: "Gameday Nachos",
        price: "$10",
        desc: "Tortilla chips layered with white queso, house pico, jalapenos, green onions, side of salsa, and sour cream. Add chili $4. Add steak or chicken $5.",
      },
      {
        name: "Onion Ring Tower",
        price: "$10",
        desc: "Crispy tower of rings served with a side of ranch",
      },
      {
        name: "Mozzarella Cheese Planks",
        price: "$11",
        desc: "Creamy mozzarella fried in a crispy Italian-style breading with pizza sauce for dipping",
      },
      {
        name: "Mini Corn Dogs",
        price: "$10",
        desc: "Beef hotdogs in a cornmeal batter fried and served with honey mustard dipping sauce",
      },
      {
        name: "Triple Dipper",
        price: "$13",
        desc: "Can't decide? Try all 3 of our dips on one platter. White queso dip, Buffalo chicken dip, and salsa served with tortilla chips",
      },
      {
        name: "Loaded Fries",
        price: "$12",
        desc: "Topped with beer cheese, bacon, green onions, and bacon aioli",
      },
      {
        name: "Hot Honey Garlic Fries",
        price: "$13",
        desc: "Diced fried chicken tenders, tossed with hot honey, and then drizzled with garlic aioli",
      },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    note: "Jumbo fresh salads. Dressings: Bleu Cheese, Ranch, Italian, Balsamic Vinaigrette, Raspberry Vinaigrette, Honey Mustard, Caesar, Poppy Seed, White French, Oil & Vinegar.",
    items: [
      {
        name: "Spunkmeyer with Grilled Chicken",
        price: "$15",
        desc: "Grilled chicken served on a bed of lettuce, topped with Mozzarella cheese, tomatoes, red onions, croutons, grilled banana peppers and onions",
        spx: true,
      },
      {
        name: "Chef Salad",
        price: "$14",
        desc: "Ham, salami, pepperoni, tomatoes, cucumbers, onions, egg, bacon crumbles and cheese served on a bed of lettuce",
      },
      {
        name: "Caesar",
        price: "$10",
        desc: "Romaine lettuce with creamy Caesar, croutons and Parmesan cheese. Add Fried or Grilled Chicken, or Shrimp $5.",
      },
      {
        name: "House Salad",
        price: "$10",
        desc: "Lettuce topped with Cheddar cheese, tomatoes, red onions, cucumber and egg. Add Fried or Grilled Chicken, or Shrimp $5.",
      },
      { name: "Side Salad", price: "$7", desc: "Caesar or House" },
      { name: "Bowl of Soup and Side Salad", price: "$12", desc: "" },
    ],
  },
  {
    id: "soups-sides",
    label: "Soups & Sides",
    items: [
      { name: "Chili", price: "Bowl $6 / Crock $8", desc: "" },
      { name: "French Onion", price: "Bowl $6 / Crock $8", desc: "" },
      { name: "Loaded Potato", price: "Bowl $6 / Crock $8", desc: "" },
      {
        name: "White Cheddar Mac & Cheese",
        price: "Bowl $6 / Crock $8",
        desc: "",
      },
      { name: "Thin Cut Fries", price: "$4", desc: "" },
      { name: "Brew Fries", price: "$4", desc: "" },
      { name: "Onion Rings", price: "$6", desc: "" },
      { name: "French Onion Dip & Chips", price: "$6", desc: "" },
      { name: "Coleslaw", price: "$4", desc: "" },
      { name: "Broccoli", price: "$5", desc: "" },
    ],
  },
  {
    id: "pizzas",
    label: "Pizzas",
    note: "Build your own pizza. Extra toppings $2.50: Extra Cheese, Pepperoni, Sausage, Bacon, Mushrooms, Green Peppers, Onions, Banana Peppers. Grilled Chicken $5.",
    items: [
      { name: '12" Cheese', price: "$14", desc: "Extra cheese $2.50" },
      {
        name: '12" White Veggie',
        price: "$16",
        desc: "Garlic Parmesan sauce, tomato, mushrooms, green peppers, onions and banana peppers",
      },
      {
        name: '12" Nashville Hot',
        price: "$17",
        desc: "Topped with fried chicken tenders, mozzarella cheese, and sliced pickles drizzled with ranch",
      },
      {
        name: '12" Deluxe',
        price: "$17",
        desc: "Pepperoni, sausage, onion, mushroom and green pepper",
      },
      {
        name: '12" "Dawg Pound"',
        price: "$18",
        desc: "Extra pepperoni, sausage, ham, and bacon. NO VEGGIES ALLOWED!",
      },
      {
        name: '12" Bacon Cheeseburger',
        price: "$17",
        desc: "Spunks house burger sauce, topped w/bacon, pickles, onions and diced Angus burger, then drizzled with bacon aioli",
      },
      {
        name: '12" Philly Cheesesteak',
        price: "$18",
        desc: "Tender slices of steak, fresh onions, green peppers and mushrooms, with shredded Mozzarella and Provolone cheese on top of our creamy cajun alfredo sauce",
      },
      {
        name: '12" O-M Cheesy Mac',
        price: "$17",
        desc: "Sauced with Spunks own beer cheese, topped with creamy mac and cheese, crispy bacon, and melted mozzarella piled onto our pizza crust. Finished with jalapenos for a little extra kick!",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    note: "All burgers served w/Brew City or Skinny fries. Sub onion rings $2. Add a side salad $5. Add bacon to any burger $2.",
    items: [
      {
        name: "Buck Naked Burger",
        price: BURGER_PRICE,
        desc: "Named after our very own BUCK NAKED BAND. It's our fresh Angus beef patty on a grilled bun, with caramelized onions, sauteed mushrooms, Swiss and Provolone cheese with a house made bacon aioli. OUR TOP SELLING BURGER!",
        topSeller: true,
      },
      {
        name: "Mozzfather",
        price: BURGER_PRICE,
        desc: "Fresh Angus beef patty on a grilled bun drizzled with garlic parm, then covered with pizza sauce, topped with a fried mozzarella plank and pepperoni",
      },
      {
        name: "Rodeo Burger",
        price: BURGER_PRICE,
        desc: "Fresh Angus beef patty on a grilled bun with Cheddar cheese, BBQ sauce and onion ring",
      },
      {
        name: "Back the Blue Burger",
        price: BURGER_PRICE,
        desc: "Our fresh Angus beef patty, with cajun seasoning, sauteed onions, blue cheese crumbles, lettuce, and tomato on a grilled bun",
      },
      {
        name: "Beer Cheese Dipped Burger",
        price: BURGER_PRICE,
        desc: "Fresh Angus beef patty topped with sautéed onions, cheese and served dipped in melty Beer cheese",
      },
      {
        name: "Southwest Burger",
        price: BURGER_PRICE,
        desc: "Fresh Angus beef patty with sauteed peppers and onions, topped with melted Provolone cheese, jalapeno ranch sauce and avocado spread on a grilled bun",
      },
      {
        name: "House Burger",
        price: BURGER_PRICE,
        desc: "Fresh Angus beef patty loaded with cheese, lettuce, pickles and special Spunk's sauce",
      },
      {
        name: "PB & J Burger",
        price: BURGER_PRICE,
        desc: "Fresh Angus beef patty, American cheese, caramelized onions, peanut butter, and strawberry jam on a grilled bun",
      },
      {
        name: "Grilled Cheese Cheeseburger",
        price: BURGER_PRICE,
        desc: "4 slices of American cheese, melted on a fresh Angus beef patty with bacon aioli",
      },
      {
        name: "BYOB: Build Your Own",
        price: "$11 single / $15 double",
        desc: "Served with lettuce, tomato, onion, and pickle. Add items $2.50 each.",
      },
    ],
  },
  {
    id: "tacos",
    label: "Tacos",
    items: [
      {
        name: "Fish Tacos (3)",
        price: "$14",
        desc: "Fried cod topped with cilantro lime cole slaw and drizzled with sweet chili sauce",
      },
      {
        name: "Steak Tacos (3)",
        price: "$15",
        desc: "Carne asada marinated steak topped with fresh tomato salsa, shredded cheese and side of sour cream",
      },
      {
        name: "Mango Habanero Chicken Tacos (3)",
        price: "$14",
        desc: "Mango habanero marinated grilled chicken covered with our house made cilantro coleslaw, and pineapple pico. Served with a side of sour cream",
      },
      {
        name: "Shrimp Tacos (3)",
        price: "$14",
        desc: "Grilled shrimp tossed with pineapple pico drizzled with smoky chipotle crema",
      },
    ],
  },
  {
    id: "handhelds",
    label: "Handhelds",
    note: "All handhelds served with Brew City or Skinny Fries. Want it in a wrap? Just ask.",
    items: [
      {
        name: "Steak Philly",
        price: "$16",
        desc: "Shaved ribeye, grilled onions and peppers, melted white American and mayo",
      },
      {
        name: "Chicken Philly",
        price: "$16",
        desc: "Grilled chicken, onions and peppers, melted white American and mayo",
      },
      {
        name: "The Spunkmeyer!",
        price: "$15",
        desc: "Our signature sandwich! Stacks of thin fried bologna, American cheese, grilled onions and mayo",
        spx: true,
      },
      {
        name: "Ultimate BLT",
        price: "$14",
        desc: "Loads of Bacon, tomato, lettuce, mayo, and bacon aioli",
      },
      {
        name: "Nashville Hot Chicken",
        price: "$16",
        desc: "Our own Nashville hot sauce on a grilled chicken breast, with fried pickle chips, Provolone cheese, lettuce, tomato, on a grilled bun with ranch on the side",
      },
      {
        name: "Cheeseburger Wrap",
        price: "$15",
        desc: "Diced beef burger chunks blended with American cheese, lettuce, tomato, and Spunk's house burger sauce",
      },
      {
        name: "Fish Sandwich",
        price: "$15",
        desc: "Fried cod, American cheese, tartar sauce, side of coleslaw on a grilled bun",
      },
      {
        name: "Spunks Reuben",
        price: "$15",
        desc: "Shaved corned beef, Swiss cheese, sauerkraut and 1000 Island dressing on grilled marble rye bread. Can also be substituted with turkey!",
      },
      {
        name: "The Club",
        price: "$15",
        desc: "Ham, turkey, bacon, American cheese, lettuce, tomato and mayonnaise on grilled Texas toast",
      },
      {
        name: "The Hot Italian",
        price: "$15",
        desc: "Ham, salami, hot capicola, and pepperoni make for a tasty blend. Topped with Provolone, red onion, lettuce, tomato, banana peppers, and Italian dressing on a grilled Hoagie bun",
      },
      {
        name: "Blackened Chicken",
        price: "$16",
        desc: "Blackened chicken breast, bacon, Provolone cheese, chipotle mayo, lettuce, and tomato on a grilled bun",
      },
      {
        name: "Grilled Chicken Wrap",
        price: "$15",
        desc: "Grilled chicken, sauteed onions, mushrooms, green peppers, and Cheddar cheese",
      },
      {
        name: "Wild Wing Wrap",
        price: "$15",
        desc: "Fried or grilled chicken tenders, tossed in your choice of wing sauce, lettuce, tomato, and Provolone cheese, with a side of ranch",
      },
      {
        name: "Grilled Chicken Caesar Wrap",
        price: "$15",
        desc: "Fried or grilled chicken, Caesar dressing, Romaine lettuce, and shredded Parmesan cheese",
      },
    ],
  },
  {
    id: "entrees",
    label: "Entrees",
    items: [
      {
        name: "Pub Fish & Chips",
        price: "$15",
        desc: "Crispy battered cod served with seasoned fries, creamy coleslaw, tartar sauce, and a lemon wedge",
      },
      {
        name: "Grilled Shrimp Platter",
        price: "$15",
        desc: "10 grilled and seasoned shrimp, served with fries, creamy coleslaw, and a side of chipotle ranch",
      },
      {
        name: "Chicken Tender Platter",
        price: "$14",
        desc: "Golden fried crispy chicken tenders served with seasoned fries, coleslaw, and your choice of dipping sauce",
      },
    ],
  },
  {
    id: "bowls",
    label: "Bowls",
    items: [
      {
        name: "Blackened Chicken Street Corn Bowl",
        price: "$15",
        desc: "Blackened grilled chicken served over cilantro-lime rice with fresh street corn salsa, sliced avocado, and a drizzle of smoky chipotle crema",
      },
      {
        name: "Blackened Shrimp Street Corn Bowl",
        price: "$16",
        desc: "Blackened grilled shrimp served over cilantro-lime rice with fresh street corn salsa, sliced avocado, and a drizzle of smoky chipotle crema",
      },
      {
        name: "Spunks Chili Mac",
        price: "$15",
        desc: "Creamy white cheddar mac and cheese topped with a hearty scoop of chili, shredded cheese, and scallions",
      },
      {
        name: "Spunks Cheeseburger Mac",
        price: "$15",
        desc: "Creamy white cheddar mac & cheese loaded with chopped Angus burger, crispy bacon, shredded cheddar, diced pickles, and a drizzle of our signature Spunks Sauce",
      },
      {
        name: "Nashville Hot Chicken Mac",
        price: "$16",
        desc: "Creamy white cheddar mac & cheese piled high with crispy fried chicken tossed in Nashville Hot sauce, fried pickle pieces, shredded cheddar, and a cool ranch drizzle",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { name: "Funnel Cake Fries", price: "$8", desc: "" },
      { name: "Fried Cookie Dough Bites", price: "$8", desc: "" },
    ],
  },
];
