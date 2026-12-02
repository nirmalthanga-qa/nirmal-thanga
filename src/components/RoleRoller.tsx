const ROLES = [
  "Quality",
  "AI Vibe",
] as const;

export function RoleRoller() {
  return (
    <div
      className="role"
      role="text"
      aria-label="Quality Engineer and AI Vibe Engineer"
    >
      <ul aria-hidden="true">
        {ROLES.map((role, i) => (
          <li key={i}>
            <span className="w">{role}</span>
          </li>
        ))}
      </ul>
      <span className="role-static" aria-hidden="true">
        Engineer
      </span>
    </div>
  );
}
