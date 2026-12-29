import {
  FaFish,
  FaCampground,
  FaFlask,
  FaHandsHelping,
  FaSeedling,
} from "react-icons/fa";
import { COTTAGE_HERO_IMAGE } from "./galleryData.mjs";

export const categoryData = {
  header: {
    subtitle: "Cultivating Experience & Innovation",
    title: "Our Category",
    description:
      "At Pranto Agro Research & Development Initiatives, we blend sustainable farming, education, and tourism to create a complete agro-living experience.",
  },

  cta: {
    label: "Get in Touch to Collaborate",
    href: "/contact",
  },

  seeDetails: "See Details",

  category: [
    {
      icon: <FaSeedling />,
      title: "High-Value Agriculture",
      description:
        "Advanced cultivation of premium crops including Rock Melon, Honeydew Melon, Capsicum, and commercial grapevines under controlled environment farming with drip irrigation and bio-organic soil treatment.",
      slug: "high-value-agriculture",
      image: "/categories/agriculture.jpg",
    },
    {
      icon: <FaFish />,
      title: "Fisheries & Aquaculture",
      description:
        "Nine large ponds hosting native and exotic fish species like Rui, Katla, Silver Carp, and Shrimp — where visitors can participate in feeding and harvesting.",
      slug: "fisheries-aquaculture",
      image: "/categories/fisheries.jpg",
    },
    {
      icon: <FaCampground />,
      title: "Agro-Tourism Experience",
      description:
        "Agro-tourism is the crown jewel of Pranto Agro’s offerings. Stay in our newly built heritage eco-cottages designed for tourists, students, families, and international visitors.",
      slug: "agro-tourism-experience",
      image: COTTAGE_HERO_IMAGE,
    },
    {
      icon: <FaFlask />,
      title: "Research & Development",
      description:
        "A living research hub offering land, facilities, and technical support for agricultural and fisheries research, pilot projects, and innovation in collaboration with students, universities, and institutions.",
      slug: "research-and-development",
      image: "/research/research1.jpg",
    },
    {
      icon: <FaHandsHelping />,
      title: "Dissemination & Support",
      description:
        "Knowledge dissemination, farmer training, field demonstrations, and continuous technical support to spread sustainable farming practices and empower the next generation of agro-entrepreneurs.",
      slug: "dissemination-and-support",
      image: "/categories/dissemination.jpg",
    },
    {
      icon: <FaSeedling />,
      title: "Agro Museum",
      description:
        "A heritage-focused project preserving and showcasing Bangladesh’s agricultural legacy through tools, seeds, and interactive learning.",
      slug: "agro-museum",
      image: "/categories/agro-museum.jpg",
    },
  ],
};
