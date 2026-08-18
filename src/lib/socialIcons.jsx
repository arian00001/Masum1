import { Github, Linkedin, Twitter, Instagram, Dribbble, Youtube, Facebook, Globe } from "lucide-react";

export const socialIconMap = {
  GitHub: Github,
  Linkedin: Linkedin,
  LinkedIn: Linkedin,
  Twitter: Twitter,
  X: Twitter,
  Instagram,
  Dribbble,
  YouTube: Youtube,
  Facebook,
};

export const socialPlatformOptions = [
  "GitHub",
  "LinkedIn",
  "Twitter",
  "Instagram",
  "Dribbble",
  "YouTube",
  "Facebook",
];

export function getSocialIcon(label) {
  return socialIconMap[label] || Globe;
}