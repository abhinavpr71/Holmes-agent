const NAV_ICONS = {
  investigations: (
    <>
      <circle cx="7" cy="7" r="4" />
      <path d="m10 10 3 3" />
    </>
  ),
  evidence: <path d="M3 3h10v10H3zM3 7h10" />,
  reports: <path d="M4 2h6l3 3v9H4zM6 8h5M6 11h5" />,
  settings: (
    <>
      <circle cx="8" cy="8" r="2.2" />
      <path d="M8 2v2M8 12v2M2 8h2M12 8h2" />
    </>
  ),
};

function NavIcon({ name }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {NAV_ICONS[name]}
    </svg>
  );
}

export default function Sidebar({ brand, action, nav, case: caseInfo }) {
  return (
    <div className="workspace-sidebar">
      <div className="workspace-sidebar__brand">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="10" cy="10" r="6" />
          <path d="M14.5 14.5 21 21" strokeLinecap="round" strokeWidth="2" />
          <path d="M7 8.5c1.5-1.8 4.5-1.8 6 0" strokeWidth="1" />
        </svg>
        <span>{brand}</span>
      </div>

      <div className="workspace-sidebar__action">
        <NavIcon name={action.icon} />
        <span>{action.label}</span>
      </div>

      <div className="workspace-sidebar__nav">
        {nav.map((item) => (
          <div
            className={`workspace-sidebar__item${
              item.active ? " is-active" : ""
            }`}
            key={item.label}
          >
            <NavIcon name={item.icon} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className="workspace-sidebar__case">
        <div>{caseInfo.id}</div>
        <div>{caseInfo.opened}</div>
      </div>
    </div>
  );
}
