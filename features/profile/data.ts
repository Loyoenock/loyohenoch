import type { PublicProfile } from "@/features/profile/types";

/**
 * Returns approved public profile information for the About page.
 * Grounded strictly in approved brand positioning (no invented claims or private details).
 */
export function getPublicProfile(): PublicProfile {
  return {
    displayName: "LOYOHENOCH",
    headline: "Digital Designer · Software Developer · Creative Technologist",
    bio: "I am a digital designer and software developer passionate about building elegant, functional and impactful digital solutions for businesses and communities.",
    location: "Uganda",
    roles: [
      "Digital Designer",
      "Software Developer",
      "Creative Technologist",
    ],
    purpose: "Building digital for a better tomorrow",
  };
}
