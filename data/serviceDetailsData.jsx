// export const servicesDetailsData = {
//   meta: {
//     title: "Service Details | Pranto Agro Research & Development Initiatives",
//     description:
//       "Explore detailed information about Pranto Agro’s sustainable farming, aquaculture, and agro-tourism experiences — integrating innovation, education, and eco-living in harmony with nature.",
//     keywords:
//       "Pranto Agro, agriculture, aquaculture, agro-tourism, farming Bangladesh, sustainable farming, eco tourism, greenhouse cultivation, fish farming, organic crops",
//     author: "Pranto Agro Research & Development Initiatives",
//     url: "https://www.prantoagro.com/services/details",
//     image: "https://www.prantoagro.com/og/service-details.jpg",
//   },

//   serviceDetails: [
//     // 🌾 1. Agriculture
//     {
//       slug: "high-value-agriculture",
//       services: {
//         title: "High-Value Agriculture",
//         image: "/services/agriculture.jpg",
//         description:
//           "Pranto Agro is built upon agricultural innovation and high-yield cultivation practices, blending modern techniques with eco-friendly solutions to ensure sustainable growth and quality production throughout the year.",
//         checklist: [
//           "Cultivation of premium foreign crops such as Rock Melon, Honeydew Melon, Capsicum, and Squash.",
//           "Commercial grapevines (multiple varieties) for fruit and wine industries.",
//           "Year-round farming of Tomatoes, Green Chilies, and other high-value crops.",
//           "Fruit orchards featuring Mango, Guava, Papaya, Lemon, and Kul Boroi (Jujube).",
//           "Controlled Environment Agriculture (CEA) using greenhouses and drip irrigation.",
//           "Bio-organic soil treatment and eco-friendly pest management.",
//           "Multiple harvest cycles per year for sustainable productivity.",
//         ],
//         subImages: [
//           "/services/features/farming1.jpg",
//           "/services/features/farming2.jpg",
//         ],
//         quote:
//           "Innovation in agriculture begins where nature meets technology.",
//         postTags: ["Agriculture", "High-Value Crops", "Sustainability"],
//       },
//     },

//     // 🐟 2. Fisheries & Aquaculture
//     {
//       slug: "fisheries-aquaculture",
//       services: {
//         title: "Fisheries & Aquaculture",
//         image: "/services/fisheries.jpg",
//         description:
//           "Pranto Agro’s fisheries and aquaculture unit is a vital ecosystem of nine large ponds housing diverse native and exotic fish species. The semi-intensive polyculture model ensures ecological balance while delivering high yield and educational experiences for visitors.",
//         checklist: [
//           "Nine large ponds with native and exotic species — Rui (Rohu), Katla, Silver Carp, Pangas, Tilapia, and Shrimp.",
//           "Semi-intensive polyculture method for balanced and sustainable aquaculture.",
//           "Eco-friendly feeding and water-quality management systems.",
//           "Visitor participation in feeding and harvesting activities.",
//           "Hands-on learning modules and aquaculture workshops.",
//           "Demonstrations on sustainable fish breeding and pond ecology.",
//         ],
//         subImages: [
//           "/services/features/fish1.jpg",
//           "/services/features/fish2.jpg",
//         ],
//         quote:
//           "Sustainability in water mirrors sustainability on land — nurture both, and life flourishes.",
//         postTags: ["Fisheries", "Aquaculture", "Eco Balance"],
//       },
//     },

//     // 🏕️ 3. Agro-Tourism
//     {
//       slug: "agro-tourism-experience",
//       services: {
//         title: "Agro-Tourism Experience",
//         image: "/services/agrotourism.jpg",
//         description:
//           "Agro-tourism is the crown jewel of Pranto Agro — an immersive rural experience that combines education, recreation, and sustainability. Perfect for tourists, families, students, and international visitors seeking an authentic farm-to-nature lifestyle.",
//         checklist: [
//           "Stay-in-the-farm experience with eco-lodges and family accommodations.",
//           "Traditional meals prepared with freshly harvested farm produce.",
//           "Hands-on crop planting, harvesting, and aquaculture activities.",
//           "Workshops on composting, irrigation, and greenhouse management.",
//           "Boat rides, bird-watching, and nature trails through the orchards and wetlands.",
//           "Cultural evenings with folk music, local crafts, and traditional Bengali cooking classes.",
//           "Educational tours for students and research groups.",
//         ],
//         subImages: [
//           "/services/features/tour1.jpg",
//           "/services/features/tour2.jpg",
//         ],
//         quote:
//           "Experience the rhythm of nature — where learning, leisure, and life grow together.",
//         postTags: ["Agro-Tourism", "Eco Travel", "Farm Stay"],
//       },
//     },
//   ],
// };

export const servicesDetailsData = {
  meta: {
    title: "Service Details | Pranto Agro Research & Development Initiatives",
    description:
      "Explore detailed information about Pranto Agro’s sustainable farming, aquaculture, and agro-tourism experiences — integrating innovation, education, and eco-living in harmony with nature.",
    keywords:
      "Pranto Agro, agriculture, aquaculture, agro-tourism, farming Bangladesh, sustainable farming, eco tourism, greenhouse cultivation, fish farming, organic crops",
    author: "Pranto Agro Research & Development Initiatives",
    url: "https://www.prantoagro.com/services/details",
    image: "https://www.prantoagro.com/og/service-details.jpg",
  },

  serviceDetails: [
    // 🌾 1. High-Value Agriculture
    {
      slug: "high-value-agriculture",
      services: {
        title: "High-Value Agriculture",
        image: "/services/agriculture.jpg",
        description:
          "Pranto Agro is built upon agricultural innovation and high-yield cultivation practices, blending modern techniques with eco-friendly solutions to ensure sustainable growth and quality production throughout the year.",
        sections: [
          {
            title: "High-Value Foreign Crops",
            icon: "FaSeedling",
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
            icon: "FaLeaf",
            crops: ["Tomatoes", "Green Chilies", "Rock Melon (Cantaloupe)"],
          },
          {
            title: "Local Vegetables",
            icon: "FaCarrot",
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
            icon: "FaAppleAlt",
            crops: ["Mango", "Guava", "Papaya", "Lemon", "Kul Boroi (Jujube)"],
          },
        ],
        checklist: [
          "Controlled Environment Agriculture (CEA) using greenhouses and drip irrigation.",
          "Bio-organic soil treatment and eco-friendly pest management.",
          "Multiple harvest cycles per year for sustainable productivity.",
        ],
        subImages: [
          "/services/features/farming1.jpg",
          "/services/features/farming2.jpg",
        ],
        quote:
          "Innovation in agriculture begins where nature meets technology.",
        postTags: ["Agriculture", "High-Value Crops", "Sustainability"],
      },
    },

    // 🐟 2. Fisheries & Aquaculture
    {
      slug: "fisheries-aquaculture",
      services: {
        title: "Fisheries & Aquaculture",
        image: "/services/fisheries.jpg",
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
          "/services/features/fish1.jpg",
          "/services/features/fish2.jpg",
        ],
        quote:
          "Sustainability in water mirrors sustainability on land — nurture both, and life flourishes.",
        postTags: ["Fisheries", "Aquaculture", "Eco Balance"],
      },
    },

    // 🏕️ 3. Agro-Tourism
    {
      slug: "agro-tourism-experience",
      services: {
        title: "Agro-Tourism Experience",
        image: "/services/agrotourism.jpg",
        description:
          "Agro-tourism is the crown jewel of Pranto Agro — an immersive rural experience combining education, recreation, and sustainability. Perfect for tourists, families, students, and international visitors seeking an authentic farm-to-nature lifestyle.",
        sections: [
          {
            title: "Stay-in-the-Farm Experience",
            icon: "FaHome",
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
            icon: "FaLeaf",
            details: [
              "Boat rides around the island.",
              "Bird watching in the surrounding wetlands.",
              "Nature trails along the orchards and fields.",
            ],
          },
          {
            title: "Cultural Immersion",
            icon: "FaMusic",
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
          "/services/features/tour1.jpg",
          "/services/features/tour2.jpg",
        ],
        quote:
          "Experience the rhythm of nature — where learning, leisure, and life grow together.",
        postTags: ["Agro-Tourism", "Eco Travel", "Farm Stay"],
      },
    },
  ],
};
