// Icons pulled from react-icons — swap the `icon` key to change any glyph.
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi } from "react-icons/tb";

export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML5", icon: SiHtml5, level: 90 },
      { name: "CSS3", icon: SiCss, level: 88 },
      { name: "JavaScript", icon: SiJavascript, level: 85 },
      { name: "React.js", icon: SiReact, level: 88 },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 87 },
      { name: "Bootstrap", icon: SiBootstrap, level: 80 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, level: 78 },
      { name: "Express.js", icon: SiExpress, level: 76 },
    ],
  },
  {
    id: "database",
    label: "Database",
    skills: [{ name: "MongoDB", icon: SiMongodb, level: 78 }],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", icon: SiGit, level: 85 },
      { name: "GitHub", icon: SiGithub, level: 85 },
      { name: "REST APIs", icon: TbApi, level: 80 },
      { name: "Postman", icon: SiPostman, level: 82 },
      { name: "VS Code", icon: VscVscode, level: 92 },
    ],
  },
];
