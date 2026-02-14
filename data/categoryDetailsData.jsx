import {
  FaSeedling,
  FaLeaf,
  FaCarrot,
  FaAppleAlt,
  FaHome,
  FaHandsHelping,
  FaMusic,
  FaChalkboardTeacher,
  FaPhotoVideo,
} from "react-icons/fa";

export const categoryDetailsData = {
  meta: {
    title: "Category Details | Pranto Agro Research & Development Initiatives",
    description:
      "Explore detailed information about Pranto Agro’s sustainable farming, aquaculture, and agro-tourism experiences — integrating innovation, education, and eco-living in harmony with nature.",
    keywords:
      "Pranto Agro, agriculture, aquaculture, agro-tourism, farming Bangladesh, sustainable farming, eco tourism, greenhouse cultivation, fish farming, organic crops",
    author: "Pranto Agro Research & Development Initiatives",
    url: "https://www.prantoagro.com/categories/details",
    image: "https://www.prantoagro.com/og/service-details.jpg",
  },

  categoryDetails: [
    {
      slug: "high-value-agriculture",
      categories: {
        title: "High-Value Agriculture",
        image: "/categories/agriculture.jpg",
        description:
          "Pranto Agro is built upon agricultural innovation and high-yield cultivation practices, blending modern techniques with eco-friendly solutions to ensure sustainable growth and quality production throughout the year.",
        sections: [
          {
            title: "High-Value Foreign Crops",
            icon: FaSeedling,
            crops: [
              "Rock Melon (Cantaloupe)",
              "Honeydew Melon",
              "Capsicum (Bell Peppers)",
              "Squash (Zucchini)",
              "Commercial Grapevines",
            ],
          },
          {
            title: "Year-Round Farming",
            icon: FaLeaf,
            crops: ["Tomatoes", "Green Chilies", "Rock Melon (Cantaloupe)"],
          },
          {
            title: "Local Vegetables",
            icon: FaCarrot,
            crops: [
              "Radish",
              "Cauliflower",
              "Bottle Gourd",
              "Cucumber",
              "Bean",
              "Green Chili",
              "Flat Bean",
              "Sponge Gourd",
              "Cabbage",
            ],
          },
          {
            title: "Fruit Orchards",
            icon: FaAppleAlt,
            crops: ["Mango", "Guava", "Papaya", "Lemon", "Kul Boroi (Jujube)"],
          },
        ],
        checklist: [
          "Controlled Environment Agriculture (CEA) using greenhouses and drip irrigation.",
          "Bio-organic soil treatment and eco-friendly pest management.",
          "Multiple harvest cycles per year for sustainable productivity.",
        ],
        subImages: [
          "/categories/features/farming1.jpg",
          "/categories/features/farming2.jpg",
          "/categories/features/farming3.jpg",
          "/categories/features/farming4.jpg",
        ],
        quote:
          "Innovation in agriculture begins where nature meets technology.",
        postTags: ["Agriculture", "High-Value Crops", "Sustainability"],
      },
    },
    {
      slug: "fisheries-aquaculture",
      categories: {
        title: "Fisheries & Aquaculture",
        image: "/categories/fisheries.jpg",
        description:
          "Pranto Agro’s fisheries and aquaculture unit is a vital ecosystem of nine large ponds housing diverse native and exotic fish species. The semi-intensive polyculture model ensures ecological balance while delivering high yield and educational experiences for visitors.",
        checklist: [
          "Nine large ponds with native and exotic species — Rui (Rohu), Katla, Silver Carp, Grass Carp, Bighead Carp, and Shrimp (Golda).",
          "Semi-intensive polyculture method for balanced and sustainable aquaculture.",
          "Eco-friendly feeding and water-quality management systems.",
          "Visitor participation in feeding and harvesting activities.",
          "Hands-on learning modules and aquaculture workshops.",
          "Demonstrations on sustainable fish breeding and pond ecology.",
        ],
        subImages: [
          "/categories/features/fish1.jpg",
          "/categories/features/fish2.jpg",
        ],
        quote:
          "Sustainability in water mirrors sustainability on land — nurture both, and life flourishes.",
        postTags: ["Fisheries", "Aquaculture", "Eco Balance"],
      },
    },
    {
      slug: "agro-tourism-experience",
      categories: {
        title: "Agro-Tourism Experience",
        image: "/categories/agrotourism.jpg",
        description:
          "Agro-tourism is the crown jewel of Pranto Agro — an immersive rural experience combining education, recreation, and sustainability. Perfect for tourists, families, students, and international visitors seeking an authentic farm-to-nature lifestyle.",
        sections: [
          {
            title: "Stay-in-the-Farm Experience",
            icon: FaHome,
            details: [
              "Accommodation for individuals, families, and research groups.",
              "Traditional meals prepared with farm-fresh ingredients.",
            ],
          },
          {
            title: "Activity Participation",
            icon: "FaHandsHelping",
            details: [
              "Crop planting & harvesting.",
              "Aquaculture interaction.",
              "Hands-on workshops on composting, irrigation, and greenhouse techniques.",
            ],
          },
          {
            title: "Natural Exploration",
            icon: FaLeaf,
            details: [
              "Boat rides around the island.",
              "Bird watching in the surrounding wetlands.",
              "Nature trails along the orchards and fields.",
            ],
          },
          {
            title: "Cultural Immersion",
            icon: FaMusic,
            details: [
              "Evening bonfires with folk music.",
              "Traditional Bengali cooking classes.",
            ],
          },
        ],
        checklist: [
          "Eco-lodges for family stays and student groups.",
          "Farm-to-table dining experience.",
          "Cultural evenings and local craftsmanship showcases.",
        ],
        subImages: [
          "/categories/features/tour1.jpg",
          "/categories/features/tour2.jpg",
          "/categories/features/tour3.jpg",
          "/categories/features/tour4.jpg",
          "/categories/features/tour5.jpg",
          "/categories/features/tour6.jpg",
        ],
        quote:
          "Experience the rhythm of nature — where learning, leisure, and life grow together.",
        postTags: ["Agro-Tourism", "Eco Travel", "Farm Stay"],
      },
    },
    {
      slug: "agro-museum",
      categories: {
        title: "Agro Museum",
        image: "/categories/agro-museum.jpg",
        description:
          "The Agro-Museum at Pranto Agro proudly showcases the rich legacy of Bangladeshi agriculture—from ancient hand tools to modern mechanization. It bridges the past and present through preservation, education, and immersive learning.",

        sections: [
          {
            title: "Traditional & Modern Tools",
            icon: FaHandsHelping,
            details: [
              "Exhibits showcasing farming tools from hand-crafted ploughs to modern agricultural machinery.",
            ],
          },
          {
            title: "Indigenous Seed Banks",
            icon: FaSeedling,
            details: [
              "Preserving Bangladesh’s traditional seed varieties and promoting sustainable farming practices.",
            ],
          },
          {
            title: "Educational & Interactive Displays",
            icon: FaChalkboardTeacher,
            details: [
              "Interactive exhibits designed for students and children to learn through hands-on experiences and models.",
            ],
          },
          {
            title: "For Researchers & Photographers",
            icon: FaPhotoVideo,
            details: [
              "A nostalgic and educational space for school groups, researchers, and photographers exploring rural heritage.",
            ],
          },
        ],

        checklist: [
          "Hands-on learning environment for students and visitors.",
          "Preservation of agricultural heritage and rural traditions.",
          "Educational tours for schools, universities, and researchers.",
        ],

        subImages: [
          "/categories/features/museum1.jpg",
          "/categories/features/museum2.jpg",
        ],

        quote:
          "Preserving the past is the foundation for cultivating a sustainable future.",

        postTags: ["Agro Museum", "Agricultural Heritage", "Education"],
      },
    },
  ],
};
