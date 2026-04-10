import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/poems', label: 'Poems' },
  { href: '/biography', label: 'Biography' },
  { href: '/published-work', label: 'Published Work' },
  { href: '/e-books', label: 'E-books' },
];

export default function Nav() {
  return (
    <nav className="bg-[#1a1a1a] text-white">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <ul className="flex justify-center gap-10 py-3">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="hover:text-[#cc5500] transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
