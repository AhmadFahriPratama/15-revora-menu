import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "15",
  "folder": "15-revora-menu",
  "appName": "Revora Menu",
  "domain": "Digital Menu",
  "heroHeadline": "A dining experience starts here",
  "heroSubtitle": "Browse our curated selection of dishes, check prices, and discover chef recommendations right from your table.",
  "features": [
    {
      "icon": "Utensils",
      "title": "Digital Catalog",
      "description": "High-quality images and descriptions for every dish."
    },
    {
      "icon": "Flame",
      "title": "Spice Levels",
      "description": "Easily identify which dishes pack a punch."
    },
    {
      "icon": "Star",
      "title": "Chef's Picks",
      "description": "Highlighting our signature dishes and customer favorites."
    },
    {
      "icon": "Leaf",
      "title": "Dietary Tags",
      "description": "Clear markers for vegan, gluten-free, and halal options."
    }
  ],
  "stats": [
    {
      "label": "Total Dishes",
      "value": "48",
      "trend": "+2"
    },
    {
      "label": "Categories",
      "value": "6",
      "trend": "0"
    },
    {
      "label": "Best Sellers",
      "value": "8",
      "trend": "Updated"
    },
    {
      "label": "Daily Specials",
      "value": "3",
      "trend": "Active"
    }
  ],
  "tableColumns": [
    {
      "key": "item",
      "label": "Item"
    },
    {
      "key": "category",
      "label": "Category"
    },
    {
      "key": "price",
      "label": "Price"
    },
    {
      "key": "spicy_level",
      "label": "Spicy Level"
    },
    {
      "key": "popular",
      "label": "Popular"
    },
    {
      "key": "status",
      "label": "Status"
    }
  ],
  "tableRows": [
    {
      "id": "MNU-01",
      "item": "Wagyu Ribeye Steak",
      "category": "Main Course",
      "price": "Rp 350.000",
      "spicy_level": "0/3",
      "popular": "Yes",
      "status": "Available"
    },
    {
      "id": "MNU-02",
      "item": "Truffle Mushroom Pasta",
      "category": "Main Course",
      "price": "Rp 125.000",
      "spicy_level": "0/3",
      "popular": "Yes",
      "status": "Best Seller"
    },
    {
      "id": "MNU-03",
      "item": "Spicy Tuna Tartare",
      "category": "Appetizer",
      "price": "Rp 85.000",
      "spicy_level": "2/3",
      "popular": "No",
      "status": "Available"
    },
    {
      "id": "MNU-04",
      "item": "Classic Caesar Salad",
      "category": "Appetizer",
      "price": "Rp 65.000",
      "spicy_level": "0/3",
      "popular": "No",
      "status": "Available"
    },
    {
      "id": "MNU-05",
      "item": "Tom Yum Goong",
      "category": "Soup",
      "price": "Rp 95.000",
      "spicy_level": "3/3",
      "popular": "Yes",
      "status": "Available"
    },
    {
      "id": "MNU-06",
      "item": "Matcha Tiramisu",
      "category": "Dessert",
      "price": "Rp 55.000",
      "spicy_level": "0/3",
      "popular": "Yes",
      "status": "Sold Out"
    },
    {
      "id": "MNU-07",
      "item": "Grilled Salmon Asparagus",
      "category": "Main Course",
      "price": "Rp 180.000",
      "spicy_level": "0/3",
      "popular": "No",
      "status": "New"
    },
    {
      "id": "MNU-08",
      "item": "Lychee Mojito Mocktail",
      "category": "Beverage",
      "price": "Rp 45.000",
      "spicy_level": "0/3",
      "popular": "Yes",
      "status": "Available"
    }
  ],
  "statuses": [
    "Available",
    "Sold Out",
    "New",
    "Best Seller"
  ],
  "ctaHeadline": "Ready to order?",
  "ctaSubtitle": "Call our staff whenever you have made your choice.",
  "ctaButtonText": "View Full Menu",
  "readmeDescription": "A digital restaurant menu for browsing dishes, prices, and chef recommendations.",
  "readmeFeaturesList": [
    "Interactive dish catalog",
    "Spicy level indicators",
    "Popular item highlights",
    "Category filtering"
  ],
  "theme": {
    "heroLayout": "split",
    "navStyle": "dark",
    "cardStyle": "gradient",
    "primary": "#78350f",
    "secondary": "#d97706",
    "accent": "#fffbeb",
    "background": "#fafaf9",
    "text": "#451a03",
    "heroGradient": "linear-gradient(135deg, rgba(120, 53, 15, 0.98) 0%, rgba(217, 119, 6, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(217, 119, 6, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(255, 251, 235, 0.14) 0%, transparent 28%)",
    "surface": "rgba(120, 53, 15, 0.05)",
    "surfaceStrong": "rgba(120, 53, 15, 0.08)",
    "border": "rgba(120, 53, 15, 0.12)",
    "borderStrong": "rgba(120, 53, 15, 0.22)",
    "softText": "rgba(69, 26, 3, 0.72)",
    "primarySoft": "rgba(120, 53, 15, 0.12)",
    "secondarySoft": "rgba(217, 119, 6, 0.12)",
    "secondaryStrong": "rgba(217, 119, 6, 0.18)",
    "accentSoft": "rgba(255, 251, 235, 0.8)"
  }
};
