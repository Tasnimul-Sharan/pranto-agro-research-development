import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socialIcons = [
  {
    icon: FaFacebookF,
    link: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    icon: FaXTwitter,
    link: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        url,
      )}&text=${encodeURIComponent(title)}`,
  },
  {
    icon: FaLinkedinIn,
    link: (url, title) =>
      `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
        url,
      )}&title=${encodeURIComponent(title)}`,
  },
];

export const blogDetailsData = {
  meta: {
    title: "Blogs | Pranto Agro Research & Development Initiatives",
    description:
      "Explore Pranto Agro’s detailed blogs on sustainable agro-tourism, high-value farming, fisheries, aquaculture, research, education, agro-museum, and eco-friendly rural experiences in Bangladesh.",
    keywords:
      "Pranto Agro, Pranto Agro Research and Development Initiatives, agro-tourism Bangladesh, Meghna River agro tourism, sustainable farming, fisheries Bangladesh, aquaculture, high-value crops, rock melon, honeydew melon, grapevines, agro museum, eco tourism Bangladesh, organic farming, agricultural research Bangladesh",
    author: "Pranto Agro",
    url: "https://www.prantoardi.com/blogs",
    image: "https://www.prantoardi.com/blogs/blogs-og.jpg",
  },

  blogDetails: [
    {
      slug: "sustainable-agro-tourism-bangladesh",
      blogPost: {
        title: "Pranto Agro: A New Destination for Sustainable Agro-Tourism",
        image: "/categories/features/tour2.jpg",
        author: "Pranto Agro Editorial Team",
        date: "01 AUGUST, 2025",
        description:
          "Pranto Agro Research and Development Initiatives is a pioneering agricultural and fisheries project located in the heart of the Meghna River delta. Nestled between two branches of the river on an island in Horipur village, Meghna Upazila, Comilla District, Bangladesh, the project brings together sustainable farming, scientific research, inland fisheries, education, and experiential agro-tourism in one naturally beautiful destination.",
        checklist: [
          "Located on an island within the Meghna River system in Horipur village, Meghna Upazila, Comilla District.",
          "Combines sustainable agriculture, inland fisheries, scientific research, education, and agro-tourism.",
          "Offers visitors a memorable journey through both road and river transport.",
          "Creates hands-on experiences in farming, aquaculture, rural hospitality, and nature exploration.",
        ],
        subImages: [
          "/categories/features/tour1.jpg",
          "/categories/features/tour3.jpg",
        ],
        quote:
          "Come for the crops, stay for the experience, and leave with inspiration.",
        postTags: ["Agro-Tourism", "Sustainability", "Meghna River"],
        contentSections: [
          {
            heading: "Introduction",
            paragraphs: [
              "Pranto Agro Research and Development Initiatives is more than a farm. It is a visionary agro-tourism park where agriculture, fisheries, scientific research, education, and rural hospitality work together as one complete ecosystem.",
              "Located in the heart of the Meghna River delta, the project sits on an island in Horipur village, Meghna Upazila, Comilla District. This location gives visitors a rare opportunity to experience farming, river life, inland fisheries, and nature-based tourism in one destination.",
              "Surrounded by pristine natural beauty and nourished by the life-giving waters of the Meghna, Pranto Agro offers visitors the chance to witness, learn from, and participate in advanced farming practices, high-value crop cultivation, and sustainable fish production.",
            ],
          },
          {
            heading: "A Unique Visitor Journey",
            paragraphs: [
              "The visitor experience begins before reaching the farm. Guests first travel by road to the Meghna ghat and then continue their journey by speedboat or launch across the river.",
              "This combination of road and river transport adds adventure, excitement, and visual beauty to the overall experience. The river journey introduces visitors to the natural charm of the Meghna before they arrive at the agro-tourism park.",
            ],
          },
        ],
      },
      socialIcons,
    },

    // {
    //   slug: "vision-mission-pranto-agro",
    //   blogPost: {
    //     title: "Our Vision: Research, Education & Eco-Friendly Agro-Tourism",
    //     image: "/blogs/vision/vision-1.jpg",
    //     author: "Pranto Agro Management",
    //     date: "05 AUGUST, 2025",
    //     description:
    //       "The vision of Pranto Agro is to become Bangladesh’s leading center for sustainable agro-tourism, research, and education, rooted in high-value farming and biodiversity conservation. The project is designed to promote modern agriculture, support young researchers and farmers, offer meaningful agro-tourism experiences, and preserve Bangladesh’s agricultural heritage.",
    //     checklist: [
    //       "Aims to become a national center for sustainable agro-tourism, research, and education.",
    //       "Promotes high-value agriculture and fisheries through practical demonstration.",
    //       "Supports agricultural students, young researchers, scientists, and future farmers.",
    //       "Preserves and showcases Bangladesh’s agricultural heritage through learning and experience.",
    //     ],
    //     subImages: ["/blogs/vision/vision-2.jpg", "/blogs/vision/vision-3.jpg"],
    //     quote:
    //       "Our vision is rooted in the soil, guided by research, and inspired by the future.",
    //     postTags: ["Vision", "Mission", "Research"],
    //     contentSections: [
    //       {
    //         heading: "Vision",
    //         paragraphs: [
    //           "Pranto Agro’s vision is to become Bangladesh’s leading center for sustainable agro-tourism, research, and education. This vision is rooted in high-value farming, biodiversity conservation, and responsible rural development.",
    //           "The project is not designed only as a commercial farm. It is planned as a living educational destination where visitors, students, researchers, and farmers can understand the value of modern agriculture through direct experience.",
    //         ],
    //       },
    //       {
    //         heading: "Mission",
    //         paragraphs: [
    //           "The mission of Pranto Agro is to promote high-value agriculture and fisheries through research and demonstration. The project provides a practical platform where farming methods, fisheries systems, and sustainable technologies can be observed and tested.",
    //           "Another major mission is to support the next generation of scientists and farmers. Pranto Agro encourages agricultural students, research teams, and young professionals to work with real land, crops, fisheries ponds, and rural production systems.",
    //           "The project also aims to offer agro-tourism experiences that connect people to the land. Visitors can stay at the farm, enjoy traditional food, participate in activities, explore nature, and learn how agriculture shapes life and livelihood.",
    //         ],
    //       },
    //     ],
    //   },
    //   socialIcons,
    // },

    {
      slug: "high-value-farming-pranto-agro",
      blogPost: {
        title: "High-Value Farming: Modern Cultivation for Future Agriculture",
        image: "/categories/features/farming3.jpg",
        author: "Pranto Agro Research Division",
        date: "10 AUGUST, 2025",
        description:
          "Pranto Agro is built on agricultural innovation and high-yield cultivation practices. The farm focuses on high-value foreign crops such as rock melon, honeydew melon, capsicum, squash, and commercial grapevines, along with year-round tomatoes, green chilies, and fruit orchards including mango, guava, papaya, lemon, and kul boroi.",
        checklist: [
          "Cultivates rock melon, honeydew melon, capsicum, squash, and commercial grapevines.",
          "Maintains year-round production of tomatoes and green chilies.",
          "Develops fruit orchards with mango, guava, papaya, lemon, and kul boroi.",
          "Uses greenhouse farming, drip irrigation, controlled environment agriculture, and bio-organic soil treatment.",
        ],
        subImages: [
          "/categories/features/farming1.jpg",
          "/categories/features/farming2.jpg",
        ],
        quote:
          "Healthy soil, smart irrigation, and scientific cultivation create the foundation of future farming.",
        postTags: ["High-Value Crops", "Greenhouse", "Modern Farming"],
        contentSections: [
          {
            heading: "Agricultural Excellence",
            paragraphs: [
              "Agricultural excellence is one of the strongest foundations of Pranto Agro. The project focuses on high-value crops that have strong commercial potential and educational value.",
              "Major crops include rock melon, also known as cantaloupe, honeydew melon, capsicum or bell peppers, squash including zucchini and other varieties, and commercial grapevines of multiple varieties.",
              "These crops are selected to demonstrate how modern cultivation systems can improve quality, productivity, and market potential while creating learning opportunities for students, farmers, and visitors.",
            ],
          },
          {
            heading: "Year-Round Farming",
            paragraphs: [
              "Pranto Agro also practices year-round cultivation of tomatoes and green chilies. This continuous farming system creates regular production, practical training opportunities, and better land utilization.",
              "The project also includes fruit orchards such as mango, guava, papaya, lemon, and kul boroi. These orchards create seasonal diversity, improve visitor experience, and support biodiversity within the farm ecosystem.",
            ],
          },
          {
            heading: "Modern Farming Systems",
            paragraphs: [
              "The farming operations are strategically designed to enable multiple harvests per year through controlled environment agriculture, greenhouses, drip irrigation systems, and bio-organic soil treatment.",
              "This approach helps improve water efficiency, soil quality, crop health, and production consistency while reducing unnecessary chemical dependency.",
            ],
          },
        ],
      },
      socialIcons,
    },

    {
      slug: "sustainable-aquaculture-pranto-agro",
      blogPost: {
        title: "Sustainable Fisheries & Aquaculture at Pranto Agro",
        image: "/categories/features/fish1.jpg",
        author: "Pranto Agro Fisheries Team",
        date: "15 AUGUST, 2025",
        description:
          "Pranto Agro hosts 9 large fisheries ponds, each supporting freshwater fish production and aquaculture education. The ponds include species such as Rui, Katla, Silver Carp, Grass Carp, Bighead Carp, Shrimp, and Golda. The fisheries system follows a semi-intensive polyculture model that maintains ecological balance while improving productivity.",
        checklist: [
          "Includes 9 large fisheries ponds across the island project area.",
          "Cultivates Rui, Katla, Silver Carp, Grass Carp, Bighead Carp, Shrimp, and Golda.",
          "Follows semi-intensive polyculture methods for ecological balance and better yield.",
          "Allows visitors to join fish feeding, harvesting activities, and aquaculture learning sessions.",
        ],
        subImages: [
          "/categories/fisheries.jpg",
          "/categories/features/fish2.jpg",
        ],
        quote:
          "A well-managed pond is not only a source of food; it is a living classroom of water, ecology, and balance.",
        postTags: ["Fisheries", "Aquaculture", "Polyculture"],
        contentSections: [
          {
            heading: "Fisheries and Aquaculture",
            paragraphs: [
              "Fisheries and aquaculture are major components of Pranto Agro’s integrated agricultural model. The island hosts 9 large fisheries ponds, each designed to support freshwater production and practical learning.",
              "The ponds specialize in different native and exotic freshwater species including Rui, Katla, Silver Carp, Grass Carp, Bighead Carp, Shrimp, and Golda.",
            ],
          },
          {
            heading: "Semi-Intensive Polyculture Model",
            paragraphs: [
              "The fish farming practice follows a semi-intensive polyculture model. This method allows multiple compatible species to grow together in a managed aquatic environment.",
              "The goal is to maintain ecological balance while maximizing yield. Visitors can also take part in feeding sessions, fish harvesting activities, and learning modules on aquaculture.",
            ],
          },
          {
            heading: "Learning Through Experience",
            paragraphs: [
              "By allowing visitors to observe and participate in fisheries activities, Pranto Agro turns aquaculture into an educational experience.",
              "Students, families, and researchers can understand how responsible fish farming contributes to food security, rural income, environmental balance, and sustainable production.",
            ],
          },
        ],
      },
      socialIcons,
    },

    {
      slug: "agro-tourism-experience",
      blogPost: {
        title: "Agro-Tourism Experience: Stay, Learn, Explore & Reconnect",
        image: "/categories/agrotourism.jpg",
        author: "Pranto Agro Tourism Team",
        date: "20 AUGUST, 2025",
        description:
          "Agro-tourism is the crown jewel of Pranto Agro’s offerings. Designed for tourists, students, families, and international visitors, the park offers farm-stay accommodation, traditional meals prepared with farm-fresh ingredients, crop planting and harvesting, aquaculture interaction, boat rides, bird watching, nature trails, bonfires, folk music, and traditional Bengali cooking classes.",
        checklist: [
          "Offers farm-stay accommodation for individuals, families, students, and research groups.",
          "Serves traditional meals prepared with fresh ingredients from the farm.",
          "Includes crop planting, harvesting, aquaculture interaction, composting, irrigation, and greenhouse workshops.",
          "Provides boat rides, bird watching, nature trails, bonfires, folk music, and Bengali cooking classes.",
        ],
        subImages: [
          "/categories/features/tour4.jpg",
          "/categories/features/tour5.jpg",
        ],
        quote:
          "At Pranto Agro, tourism is not only about visiting a place—it is about living the rhythm of the land.",
        postTags: ["Agro-Tourism", "Farm Stay", "Nature"],
        contentSections: [
          {
            heading: "Stay-in-the-Farm Experience",
            paragraphs: [
              "Agro-tourism is the crown jewel of Pranto Agro’s offerings. The experience is designed for tourists, students, families, research groups, and international visitors who want to reconnect with nature, agriculture, and rural life.",
              "Guests can stay inside the farm environment with accommodation facilities for individuals, families, and research groups. Traditional meals prepared with farm-fresh ingredients make the experience more authentic and memorable.",
            ],
          },
          {
            heading: "Activity Participation",
            paragraphs: [
              "Visitors can participate in crop planting, harvesting, aquaculture interaction, and hands-on workshops on composting, irrigation, and greenhouse techniques.",
              "These activities transform a simple visit into a practical learning experience. Guests can understand how crops are grown, how fish ponds are managed, and how sustainable farming works in daily practice.",
            ],
          },
          {
            heading: "Natural and Cultural Exploration",
            paragraphs: [
              "The natural setting of the Meghna River island adds a strong adventure element to the project. Boat rides around the island, bird watching in nearby wetlands, and nature trails along orchards and fields allow visitors to enjoy the beauty of rural Bangladesh.",
              "Cultural immersion is also part of the experience. Evening bonfires with folk music and traditional Bengali cooking classes create a warm and memorable rural hospitality environment.",
            ],
          },
        ],
      },
      socialIcons,
    },

    {
      slug: "research-education-pranto-agro",
      blogPost: {
        title: "A Living Laboratory for Agricultural Students & Researchers",
        image: "/blogs/research/research-1.jpg",
        author: "Research & Development Team",
        date: "25 AUGUST, 2025",
        description:
          "Pranto Agro is not just a tourism destination; it is a living laboratory. The project supports agricultural students and researchers with free support, land access for pilot experiments, assistance in land preparation, planting, weeding, and harvesting, as well as on-site lodging and meals for research teams.",
        checklist: [
          "Provides free support for agricultural students and researchers.",
          "Offers land access for pilot experiments and field demonstrations.",
          "Assists with land preparation, planting, weeding, and harvesting.",
          "Supports research teams with lodging, meals, and practical field collaboration.",
        ],
        subImages: [
          "/blogs/research/research-2.jpg",
          "/blogs/research/research-3.jpg",
        ],
        quote:
          "Knowledge grows best when students can touch the soil, observe the crop, and learn from the field.",
        postTags: ["Research", "Education", "Living Laboratory"],
        contentSections: [
          {
            heading: "Research and Education",
            paragraphs: [
              "Pranto Agro is not just a tourism destination. It is a living laboratory where students, researchers, young farmers, and agricultural professionals can learn directly from real field conditions.",
              "The project’s mission includes fostering agricultural innovation and education by giving learners access to land, farming systems, fisheries ponds, orchards, and modern cultivation techniques.",
            ],
          },
          {
            heading: "Support for Students and Researchers",
            paragraphs: [
              "Key offerings include free support for agricultural students and researchers, land access for pilot experiments, assistance in land preparation, planting, weeding, and harvesting, and on-site lodging and meals for research teams.",
              "This support system allows researchers to focus on experimentation, observation, data collection, and practical learning while working in a real agricultural environment.",
            ],
          },
          {
            heading: "Partnership Opportunities",
            paragraphs: [
              "Partnerships are being developed with universities, agricultural colleges, and NGOs for long-term collaboration.",
              "These partnerships will help Pranto Agro become a platform for applied research, agricultural training, innovation, and rural development.",
            ],
          },
        ],
      },
      socialIcons,
    },

    {
      slug: "agro-museum-bangladesh",
      blogPost: {
        title:
          "Agro-Museum: Preserving the Agricultural Heritage of Bangladesh",
        image: "/blogs/museum/museum-1.jpg",
        author: "Cultural Affairs Team",
        date: "28 AUGUST, 2025",
        description:
          "The Pranto Agro Museum is a heritage project that chronicles the journey of Bangladeshi agriculture from ancient hand tools to modern mechanization. It features traditional and modern farming tools, indigenous seed banks, posters, models, and interactive educational displays for children, students, families, and visitors.",
        checklist: [
          "Displays traditional and modern farming tools.",
          "Includes indigenous seed banks and educational exhibits.",
          "Shows the evolution of farming through posters, models, and interactive displays.",
          "Works as an educational resource for students and a nostalgic experience for adults.",
        ],
        subImages: [
          "/categories/features/museum1.jpg",
          "/categories/features/museum2.jpg",
        ],
        quote:
          "To build the future of agriculture, we must preserve the memory of the fields that shaped us.",
        postTags: ["Agro-Museum", "Heritage", "Education"],
        contentSections: [
          {
            heading: "A Heritage Project",
            paragraphs: [
              "The park proudly hosts an Agro-Museum that chronicles the journey of Bangladeshi agriculture from ancient hand tools to modern mechanization.",
              "This museum is designed to preserve farming heritage while educating visitors about how agriculture has evolved across generations.",
            ],
          },
          {
            heading: "Museum Features",
            paragraphs: [
              "The Agro-Museum features displays of traditional and modern farming tools, indigenous seed banks, posters and models showing the evolution of farming, and interactive educational displays for children.",
              "For students, it serves as a practical educational resource. For adults, it offers a nostalgia-filled walk through the agricultural memories, tools, and traditions that shaped rural Bangladesh.",
            ],
          },
        ],
      },
      socialIcons,
    },

    {
      slug: "sustainability-pranto-agro",
      blogPost: {
        title: "Environment & Sustainability: How Pranto Agro Protects Nature",
        image: "/blogs/sustainability/sustainability-1.jpg",
        author: "Sustainability & Environment Division",
        date: "30 AUGUST, 2025",
        description:
          "Pranto Agro is committed to environmentally sustainable practices including organic composting, solar-powered lighting, rainwater harvesting, biocontrol methods instead of synthetic pesticides, and tree plantation programs to increase biodiversity. The goal is to make the farm not only a source of food and education but also a sanctuary for wildlife and a model of eco-tourism.",
        checklist: [
          "Uses organic composting and bio-organic soil treatment.",
          "Applies solar-powered lighting and rainwater harvesting facilities.",
          "Avoids synthetic pesticides and uses biocontrol methods.",
          "Promotes tree plantation programs to increase biodiversity and support wildlife.",
        ],
        subImages: [
          "/blogs/sustainability/sustainability-2.jpg",
          "/blogs/sustainability/sustainability-3.jpg",
        ],
        quote:
          "Sustainability is not a side activity at Pranto Agro; it is the operating principle behind the entire project.",
        postTags: ["Sustainability", "Environment", "Eco-Tourism"],
        contentSections: [
          {
            heading: "Environment and Sustainability",
            paragraphs: [
              "Pranto Agro is committed to environmentally sustainable practices across farming, fisheries, tourism, and infrastructure development.",
              "The project uses organic composting, solar-powered lighting, rainwater harvesting, and biocontrol methods instead of synthetic pesticides. These practices help reduce environmental pressure while maintaining productivity.",
            ],
          },
          {
            heading: "Biodiversity and Wildlife",
            paragraphs: [
              "Tree plantation programs are part of the project’s long-term environmental strategy. By increasing biodiversity, Pranto Agro aims to make the farm not only a source of food and education but also a sanctuary for wildlife.",
              "The broader goal is to create a model of eco-tourism where visitors can enjoy nature while learning how responsible farming and environmental care can work together.",
            ],
          },
          {
            heading: "A Model for Eco-Tourism",
            paragraphs: [
              "Pranto Agro’s sustainability approach supports both production and visitor education. Guests can see how organic practices, water management, clean energy, and biodiversity protection can become part of a practical farm operation.",
              "This makes the project a strong example of how agriculture, tourism, and environmental responsibility can move forward together.",
            ],
          },
        ],
      },
      socialIcons,
    },
  ],
};
