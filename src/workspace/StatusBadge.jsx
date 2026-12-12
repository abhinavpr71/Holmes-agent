export default function StatusBadge({ verified, label }) {
  const text = label ?? (verified ? "VERIFIED" : "UNVERIFIED");

  return (
    <span
      className={`iw-badge ${
        verified ? "iw-badge--verified" : "iw-badge--unverified"
      }`}
    >
      {text}
    </span>
  );
}
