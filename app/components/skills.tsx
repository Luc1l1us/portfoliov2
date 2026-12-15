import { TechBadge } from "./techbadge";

export default function Skills({ skillsecname, techbadges }) {
  return (
    <div className="flex flex-col md:mt-2">
      {skillsecname}
      <div className="flex flex-wrap gap-2 mt-3">
        {techbadges.map((tech) => (
          <TechBadge key={tech} name={tech} />
        ))}
      </div>
    </div>
  );
}
