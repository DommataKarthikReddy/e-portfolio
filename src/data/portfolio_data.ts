import { Project, Skill } from '../types';

export const PERSONAL_INFO = {
  name: "Karthik Reddy",
  title: "AI & Machine Learning Student / Aspiring Engineer",
  intro: "I am passionate about Artificial Intelligence and Machine Learning, and I love building innovative solutions that solve real-world problems. I enjoy exploring new technologies and turning ideas into practical applications.",
  email: "karthikreddy@email.com",
  linkedin: "https://linkedin.com/in/karthikreddy",
  github: "https://github.com/karthikreddy",
  careerGoal: "To become a skilled AI Engineer and build intelligent systems that can make a real impact in the world."
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: "Smart Home Automation System",
    description: "Manual control of home appliances is inefficient. Built an automated system to control devices remotely.",
    technologies: ["Arduino", "Sensors", "IoT"],
    outcome: "Improved convenience and energy efficiency",
    githubUrl: "https://github.com/karthikreddy",
    imageUrl: "https://picsum.photos/seed/smarthome-ai/800/600"
  },
  {
    id: '2',
    title: "Solar Power Monitoring System",
    description: "Difficulty in tracking solar energy usage. Developed a system to monitor and analyze solar power.",
    technologies: ["IoT", "Sensors"],
    outcome: "Better energy management",
    githubUrl: "https://github.com/karthikreddy",
    imageUrl: "https://picsum.photos/seed/solar-ai/800/600"
  },
  {
    id: '3',
    title: "Arduino-based Line Follower Robot",
    description: "Need for autonomous navigation. Built a robot that follows a predefined path.",
    technologies: ["Arduino", "IR Sensors"],
    outcome: "Demonstrated automation basics",
    githubUrl: "https://github.com/karthikreddy",
    imageUrl: "https://picsum.photos/seed/robot-ai/800/600"
  },
  {
    id: '4',
    title: "IoT Energy Meter",
    description: "Lack of real-time electricity monitoring. Designed a smart meter to track energy usage remotely.",
    technologies: ["IoT", "Embedded Systems"],
    outcome: "Enables efficient electricity usage tracking",
    githubUrl: "https://github.com/karthikreddy",
    imageUrl: "https://picsum.photos/seed/energy-ai/800/600"
  }
];

export const SKILLS: Skill[] = [
  { name: "Python", category: "Software" },
  { name: "HTML", category: "Software" },
  { name: "Basic Machine Learning", category: "Software" },
  { name: "Problem Solving", category: "Technical" },
  { name: "Logical Thinking", category: "Technical" },
  { name: "Basic AI Concepts", category: "Technical" }
];

