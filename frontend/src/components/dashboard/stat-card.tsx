interface StatCardProps {
  label: string;
  value: number;
  detail: string;
  icon: string;
}

export default function StatCard({
  label,
  value,
  detail,
  icon,
}: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon">{icon}</span>
      </div>

      <div className="stat-value">{value.toString().padStart(2, "0")}</div>

      <p className="stat-detail">{detail}</p>
    </article>
  );
}