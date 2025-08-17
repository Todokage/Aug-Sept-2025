

function IconLinkButton({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{ color, fontSize: size, margin: '0 8px' }}
    >
      <Icon />
    </a>
  );
}

export default IconLinkButton;
