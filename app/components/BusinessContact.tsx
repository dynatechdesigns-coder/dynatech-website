import { telLink } from "@/lib/image";
import { businessName } from "@/lib/site";
import type { Profile } from "@/lib/types";

export default function BusinessContact({ profile }: { profile: Pick<Profile, "email" | "phone" | "location" | "businessAddress"> }) {
  const businessAddress = profile.businessAddress?.trim();

  return (
    <address className="business-contact">
      <strong>{businessName}</strong>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <a href={telLink(profile.phone)}>{profile.phone}</a>
      <span>{businessAddress ? `Registered business address · ${businessAddress}` : `Based in ${profile.location}`}</span>
    </address>
  );
}
