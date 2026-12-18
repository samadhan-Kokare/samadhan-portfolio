"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Sun, Moon, Copy, Download, ArrowLeft } from "lucide-react";
import { navigation, actions } from "@/data/navigation";
import { profile, resume } from "@/data/profile";

export function Header({ detail = false }: { detail?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) menu.current?.querySelector("a")?.focus();
  }, [open]);
  const [active, setActive] = useState("#home");
  useEffect(() => {
    if (detail) return;
    function update() {
      const visible = navigation.filter(
        ({ href }) =>
          (document.querySelector(href)?.getBoundingClientRect().top ??
            Infinity) < 180,
      );
      setActive(
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 2
          ? "#contact"
          : visible.at(-1)?.href || "#home",
      );
    }
    function escape(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        menuButton.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        menuButton.current.focus();
      }
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [detail]);
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  return (
    <header>
      {open && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <div className="bar">
        {detail ? (
          <Link href="/#projects" className="row">
            <ArrowLeft /> Back to Projects
          </Link>
        ) : (
          <a
            className="logo"
            href="#home"
            aria-label={profile.name + " home"}
            onClick={() => setOpen(false)}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15.5 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H8.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              ></path>
              <circle cx="17.5" cy="6" r="1.5" fill="currentColor"></circle>
              <circle cx="6.5" cy="18" r="1.5" fill="currentColor"></circle>
            </svg>
          </a>
        )}
        {!detail && (
          <nav
            id="primary-navigation"
            aria-label="Main"
            ref={menu}
            className={open ? "expanded" : ""}
          >
            {navigation.map((n) => (
              <a
                key={n.href}
                href={n.href}
                aria-current={active === n.href ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            ))}
            <a
              className="btn lg:hidden!"
              href={resume.href}
              download={resume.download}
            >
              <Download />
              {resume.label}
            </a>
          </nav>
        )}
        <div className="row">
          <button
            className="circle"
            aria-label={actions.themeToggle}
            onClick={toggle}
          >
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </button>
          {!detail && (
            <>
              <a
                className="btn hidden! lg:flex!"
                href={resume.href}
                download={resume.download}
              >
                <Download />
                {resume.label}
              </a>
              <button
                className="circle lg:hidden!"
                ref={menuButton}
                aria-controls="primary-navigation"
                aria-expanded={open}
                aria-label="Toggle navigation"
                onClick={() => setOpen(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function CopyEmail() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied!");
    } catch {
      setMessage("Select the email to copy manually");
    }
    setTimeout(() => setMessage(""), 2500);
  }
  return (
    <button className="relative" aria-label="Copy email" onClick={copy}>
      <Copy />
      <span
        role="status"
        className="absolute bottom-full right-0 w-max bg-white text-black rounded px-2"
      >
        {message}
      </span>
    </button>
  );
}
