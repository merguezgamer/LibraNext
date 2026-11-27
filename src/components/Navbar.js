import Link from "next/link";
export default function Navbar() {
return (
<nav className="navbar navbar-expand navbar-dark bg-dark">
<div className="container">
<Link className="navbar-brand" href="/">
📚 LibraNext
</Link>
<ul className="navbar-nav ms-auto">
<li className="nav-item">
<Link className="nav-link" href="/livres">
Catalogue
</Link>
</li>
</ul>
</div>
</nav>
);
}