export default function Button({
  href,
  variant = "primary",
  size = "regular",
  className = "",
  children,
  ...props
}) {
  const classes = [
    "btn",
    `btn--${variant}`,
    size === "small" ? "btn--sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const label = (
    <span className="btn__textwrap">
      <span className="btn__text">{children}</span>
    </span>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {label}
      </a>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {label}
    </button>
  );
}
