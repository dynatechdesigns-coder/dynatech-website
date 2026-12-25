import { listCvs } from "@/lib/cv-store";
import { CV_SLOTS, type CvId } from "@/lib/cv";
import { businessEmail } from "@/lib/site";

export default async function PublicCvs({ security = false, slots }: { security?: boolean; slots?: readonly CvId[] }) {
  const items = await listCvs(true).catch(() => []);
  const available = CV_SLOTS.filter(slot => items.some(item => item.id === slot.id));
  const visible = slots
    ? slots.flatMap(id => available.filter(slot => slot.id === id))
    : available.filter(slot => !security || slot.id === "cybersecurity" || slot.id === "ai-security");

  if (!visible.length) {
    return slots ? <a className="btn btn-ghost" href={`mailto:${businessEmail}?subject=CV%20request`}>Request my CV</a> : null;
  }

  return (
    <div className={slots ? undefined : "about-block"}>
      {!slots && <h4>Professional CVs</h4>}
      <div className={slots ? "hire-links" : "chips"}>
        {visible.map(slot => (
          <a className="btn btn-ghost" key={slot.id} href={`/api/cvs/${slot.id}?download=1`}>{slot.label} ↓</a>
        ))}
      </div>
    </div>
  );
}
