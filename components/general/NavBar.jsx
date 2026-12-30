"use client";

import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { siteConfig } from "../../data/metaData";

const publicLinks = [
  ["/about", "About"],
  ["/courses", "Courses"],
  ["/articles", "Articles"],
  ["/#videos", "Lectures"],
  ["/contact", "Contact"],
];
const adminLinks = [
  ["/admin/dashboard", "Dashboard"],
  ["/admin/articles", "Articles"],
  ["/admin/payments", "Payments"],
  ["/admin/users", "Users"],
  ["/admin/live-quiz", "Live quizzes"],
];

export const Navbar = () => {
  const { isSignedIn, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const links = isAdmin
    ? adminLinks
    : [...publicLinks, ...(isSignedIn ? [["/live-quiz/join", "Live quiz"]] : [])];

  const account = isSignedIn ? (
    <UserButton />
  ) : (
    <Link href="/sign-in" onClick={close} className="font-medium hover:underline">Log in</Link>
  );

  return (
    <header className="fixed top-0 z-50 w-full bg-ground text-ink">
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="Tamasha Bhawan home" onClick={close} className="font-display flex items-center gap-2.5 text-2xl">
          <Image src={siteConfig.logo} alt="" width={500} height={500} sizes="56px" priority className="-ml-1.5 size-14 shrink-0" />
          <span lang="hi" className="hindi">तमाशा भवन</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="font-medium hover:underline">{label}</Link>
          ))}
          {account}
          {!isAdmin && (
            <a href={siteConfig.admissionForm} target="_blank" rel="noopener noreferrer" className="btn !min-h-11 !px-5 !py-2">
              Apply
            </a>
          )}
        </nav>

        <button
          type="button"
          className="min-h-11 px-2 font-semibold lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!isOpen}
        className="wrap h-[calc(100dvh-68px)] overflow-y-auto bg-ground pb-8 pt-4 lg:hidden"
      >
        <ul>
          {links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} onClick={close} className="font-display block py-3 text-4xl">{label}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center gap-8">
          {!isAdmin && (
            <a href={siteConfig.admissionForm} target="_blank" rel="noopener noreferrer" className="btn">Apply</a>
          )}
          {account}
        </div>
      </nav>
    </header>
  );
};
