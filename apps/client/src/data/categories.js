const categories = [
  { name: "Electronics", detail: "Smart picks for everyday", icon: "📱", color: "bg-blue-50" },
  { name: "Fashion", detail: "Find your everyday style", icon: "👟", color: "bg-orange-50" },
  { name: "Home & Kitchen", detail: "Make home feel just right", icon: "🏠", color: "bg-amber-50" },
  { name: "Beauty & Care", detail: "Little things that feel good", icon: "🧴", color: "bg-rose-50" },
  { name: "Grocery & Daily Needs", detail: "Everyday essentials for your home", icon: "🛒", color: "bg-lime-50" },
  { name: "Toys & Baby", detail: "Playtime, learning, and little ones", icon: "🧸", color: "bg-violet-50" },
  { name: "Pet Care", detail: "Comfort and care for your pets", icon: "🐾", color: "bg-green-50" },
  { name: "Office & Stationery", detail: "Tools for work, plans, and study", icon: "🖊️", color: "bg-sky-50" },
  { name: "Books & Stationery", detail: "Ideas, learning, and work essentials", icon: "📚", color: "bg-yellow-50" },
  { name: "Sports & Fitness", detail: "Gear to keep you moving", icon: "🏀", color: "bg-emerald-50" },
  { name: "Art & Craft", detail: "Creative supplies and making kits", icon: "🎨", color: "bg-fuchsia-50" },
  { name: "Gaming", detail: "Fun picks for play and entertainment", icon: "🎮", color: "bg-indigo-50" },
];

export const homeCategorySections = [
  {
    id: "everyday-favourites",
    eyebrow: "Start with the essentials",
    title: "Everyday favourites",
    description: "Smart picks, personal style, home comforts, and everyday care.",
    tone: "sunshine",
    names: ["Electronics", "Fashion", "Home & Kitchen", "Beauty & Care"],
  },
  {
    id: "home-and-family",
    eyebrow: "For home and family",
    title: "Little everyday essentials",
    description: "Find daily needs and playful picks for little ones.",
    tone: "mint",
    names: ["Grocery & Daily Needs", "Toys & Baby", "Pet Care", "Office & Stationery"],
  },
  {
    id: "read-create-move",
    eyebrow: "Follow your interests",
    title: "Read, create & move",
    description: "Browse books, stationery, and gear to keep you moving.",
    tone: "lavender",
    names: ["Books & Stationery", "Sports & Fitness", "Art & Craft", "Gaming"],
  },
].map(({ names, ...section }) => ({
  ...section,
  categories: categories.filter((category) => names.includes(category.name)),
}));

export default categories;
