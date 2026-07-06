import { MdOutlineDesignServices, MdOutlineDevices } from "react-icons/md";
import { FiCode, FiLink } from "react-icons/fi";
import { TbApps } from "react-icons/tb";

export const services = [
  {
    id: "mern",
    title: "MERN Stack Development",
    icon: FiCode,
    description:
      "End-to-end web application development using MongoDB, Express, React, and Node.js.",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: TbApps,
    description:
      "Building fast, accessible, and interactive user interfaces with modern React architecture.",
  },
  {
    id: "responsive",
    title: "Responsive Web Design",
    icon: MdOutlineDevices,
    description:
      "Designing layouts that adapt seamlessly across desktop, tablet, and mobile devices.",
  },
  {
    id: "api",
    title: "API Integration",
    icon: FiLink,
    description:
      "Connecting applications to REST APIs and third-party services with clean, maintainable code.",
  },
  {
    id: "uiux",
    title: "UI/UX Implementation",
    icon: MdOutlineDesignServices,
    description:
      "Translating designs into pixel-accurate, animated, and delightful user experiences.",
  },
];
