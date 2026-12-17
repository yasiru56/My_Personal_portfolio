import { FaAws, FaJava } from "react-icons/fa";
import {
  SiApachekafka,
  SiDocker,
  SiElasticsearch,
  SiGithubactions,
  SiHuggingface,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiSpringboot,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
} from "react-icons/si";

/**
 * The skills that orbit the "Tech Stack" hub, in two rings.
 * To add or remove a skill, edit a list below: name, logo (from react-icons) and brand colour.
 * About 8 skills fit the inner ring and 12 the outer ring.
 */
export const rings = [
  {
    id: "inner",
    label: "Languages and frameworks",
    secondsPerTurn: 34,
    direction: -1, // counter-clockwise
    skills: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Java", Icon: FaJava, color: "#F89820" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Python", Icon: SiPython, color: "#4B8BBE" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    ],
  },
  {
    id: "outer",
    label: "Cloud, DevOps, data and AI",
    secondsPerTurn: 46,
    direction: 1, // clockwise
    skills: [
      { name: "AWS", Icon: FaAws, color: "#FF9900" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Hugging Face", Icon: SiHuggingface, color: "#FFD21E" },
      { name: "Terraform", Icon: SiTerraform, color: "#844FBA" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
      { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
      { name: "ELK Stack", Icon: SiElasticsearch, color: "#00BFB3" },
      { name: "Kafka", Icon: SiApachekafka, color: "#E6E6E6" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
];
