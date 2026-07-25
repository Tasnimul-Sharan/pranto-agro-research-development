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
  FaFlask,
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
          "/categories/agrotourism-1.jpg",
          "/categories/agrotourism-2.jpg",
          "/categories/features/tour7.jpeg",
          "/categories/features/tour8.jpg",
          "/categories/features/tour9.jpg",
          // "/categories/features/tour10.jpg",
          "/categories/features/tour11.jpg",
          // "/categories/features/tour12.jpg",
        ],
        quote:
          "Experience the rhythm of nature — where learning, leisure, and life grow together.",
        postTags: ["Agro-Tourism", "Eco Travel", "Farm Stay"],
      },
    },

    //     {
    // slug: "agro-tourism-experience",
    // categories: {
    // title: "Agro-Tourism Experience",
    // image: "/categories/agrotourism.jpg",
    // description:
    // "Agro-tourism is the crown jewel of Pranto Agro Research and Development Initiatives — an immersive river-island farm experience combining sustainable agriculture, fisheries, education, recreation, and rural hospitality. Located in Horipur Village, Meghna Upazila, Comilla District, this unique destination is ideal for tourists, families, students, researchers, nature lovers, and international visitors seeking an authentic farm-to-nature lifestyle.",
    // sections: [
    //   {
    //     title: "Stay-in-the-Farm Experience",
    //     icon: FaHome,
    //     details: [
    //       "Comfortable accommodation for individuals, families, students, tourists, and research groups.",
    //       "Traditional Bengali meals prepared with farm-fresh vegetables, fruits, and fish.",
    //       "A peaceful rural stay surrounded by orchards, fisheries ponds, and the natural beauty of the Meghna River delta.",
    //     ],
    //   },
    //   {
    //     title: "Activity Participation",
    //     icon: FaHandsHelping,
    //     details: [
    //       "Crop planting, harvesting, orchard activities, and greenhouse learning experiences.",
    //       "Aquaculture interaction including fish feeding, harvesting, and fisheries learning modules.",
    //       "Hands-on workshops on composting, drip irrigation, bio-organic soil treatment, and modern farming techniques.",
    //     ],
    //   },
    //   {
    //     title: "Natural Exploration",
    //     icon: FaLeaf,
    //     details: [
    //       "Exciting river journey by speedboat or launch from the Meghna ghat.",
    //       "Boat rides around the island with scenic views of the river and surrounding wetlands.",
    //       "Bird watching, nature trails, orchard walks, and photography opportunities across the farm landscape.",
    //     ],
    //   },
    //   {
    //     title: "Cultural Immersion",
    //     icon: FaMusic,
    //     details: [
    //       "Evening bonfires with folk music and cultural performances.",
    //       "Traditional Bengali cooking classes using local ingredients.",
    //       "Local craftsmanship showcases and authentic rural hospitality experiences.",
    //     ],
    //   },
    // ],

    // checklist: [
    //   "Eco-lodges for family stays, student groups, and research teams.",
    //   "Farm-to-table dining with fresh vegetables, fruits, and fish.",
    //   "Hands-on agricultural activities, greenhouse learning, and aquaculture interaction.",
    //   "Boat rides, bird watching, orchard trails, and river-island exploration.",
    //   "Cultural evenings, folk music, cooking classes, and local craftsmanship showcases.",
    //   "Agro-museum experience with traditional tools, seed banks, and educational displays.",
    //   "Seminar and workshop facilities for students, researchers, and corporate groups.",
    //   "Sustainable practices including composting, solar lighting, rainwater harvesting, and pesticide-free farming.",
    // ],

    // subImages: [
    //   "/categories/features/tour1.jpg",
    //   "/categories/features/tour2.jpg",
    //   "/categories/features/tour3.jpg",
    //   "/categories/features/tour4.jpg",
    //   "/categories/features/tour5.jpg",
    //   "/categories/features/tour6.jpg",
    // ],

    // quote:
    //   "Experience the rhythm of nature — where learning, leisure, and life grow together.",

    // postTags: [
    //   "Agro-Tourism",
    //   "Eco Travel",
    //   "Farm Stay",
    //   "River Island Tourism",
    //   "Sustainable Agriculture",
    // ],
    // },
    // },

    {
      slug: "research-and-development",
      categories: {
        title: "Research & Development",
        image: "/research/research1.jpg",
        description:
          "Pranto Agro’s Research & Development division functions as a living innovation laboratory — integrating applied agricultural science, fisheries experimentation, climate-smart practices, and collaborative academic research to shape the future of sustainable agro-ecosystems in Bangladesh.",

        sections: [
          {
            title: "Applied Agricultural Research",
            icon: FaSeedling,
            details: [
              "Greenhouse and controlled environment crop trials.",
              "Soil health improvement and bio-organic treatment experiments.",
              "High-yield and climate-resilient crop variety testing.",
            ],
          },
          {
            title: "Aquaculture Innovation",
            icon: FaLeaf,
            details: [
              "Polyculture optimization and species compatibility research.",
              "Water quality monitoring and eco-balanced feeding systems.",
              "Sustainable fish breeding and hatchery development models.",
            ],
          },
          {
            title: "Academic Collaboration",
            icon: FaChalkboardTeacher,
            details: [
              "Research partnerships with universities and agricultural institutions.",
              "Field-study access for students and thesis researchers.",
              "Pilot projects for innovation-driven agro startups.",
            ],
          },
          {
            title: "Technology Integration",
            icon: FaFlask,
            details: [
              "Smart irrigation and drip automation systems.",
              "Data-based crop monitoring and yield tracking.",
              "Renewable energy applications in farming systems.",
            ],
          },
        ],

        checklist: [
          "Dedicated research plots and experimental greenhouse facilities.",
          "Hands-on research environment for students and innovators.",
          "Pilot project incubation support for agro-entrepreneurs.",
          "Climate-smart and sustainability-focused experimentation.",
        ],

        subImages: ["/research/research2.jpg", "/research/research3.jpg"],

        quote:
          "Research transforms agriculture from tradition into intelligent sustainability.",

        postTags: ["Research", "Innovation", "Sustainable Agriculture"],
      },
    },
    {
      slug: "dissemination-and-support",
      categories: {
        title: "Dissemination & Support",
        image: "/categories/dissemination.jpg",
        description:
          "Pranto Agro believes knowledge must circulate beyond boundaries. Through structured training, farmer engagement programs, field demonstrations, and continuous advisory services, we empower communities with practical skills and modern sustainable farming methodologies.",

        sections: [
          {
            title: "Farmer Training Programs",
            icon: FaHandsHelping,
            details: [
              "Hands-on workshops on greenhouse cultivation and drip irrigation.",
              "Training on sustainable pest management and organic soil care.",
              "Capacity-building sessions for rural agro-entrepreneurs.",
            ],
          },
          {
            title: "Field Demonstrations",
            icon: FaSeedling,
            details: [
              "Live crop demonstration plots for knowledge transfer.",
              "Aquaculture feeding and pond management training.",
              "Seasonal farming practice showcases.",
            ],
          },
          {
            title: "Community Outreach",
            icon: FaLeaf,
            details: [
              "Awareness campaigns on eco-friendly agriculture.",
              "School and youth engagement programs.",
              "Women empowerment initiatives in agro-enterprise.",
            ],
          },
          {
            title: "Continuous Technical Support",
            icon: FaChalkboardTeacher,
            details: [
              "On-site and remote advisory support for farmers.",
              "Crop disease diagnosis and solution guidance.",
              "Long-term mentorship for agro-based startups.",
            ],
          },
        ],

        checklist: [
          "Structured farmer development programs.",
          "Community-centered agricultural knowledge sharing.",
          "Youth and women empowerment initiatives.",
          "Ongoing technical advisory and mentorship support.",
        ],

        subImages: [
          "/categories/features/support1.jpg",
          "/categories/features/support2.jpg",
          "/categories/features/support3.jpg",
          "/categories/features/support4.jpg",
        ],

        quote:
          "Knowledge shared is growth multiplied — empowering farmers, empowering futures.",

        postTags: ["Training", "Farmer Support", "Community Development"],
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
