export default function Breadcrumb({ current, parent }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      {parent && <a href={parent.href}>{parent.label}</a>}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
