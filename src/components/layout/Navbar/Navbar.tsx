"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

import { useThemeStore } from "@/lib/stores/theme";
import { EXTERNAL_PORTAL_URL } from "@/lib/seo/metadata";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useScrollLock } from "@/components/shared/useScrollLock";

function NavHoverPill({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <motion.span
      layoutId="navbar-hover-pill"
      aria-hidden="true"
      transition={{ type: "spring", stiffness: 460, damping: 34 }}
      className="pointer-events-none absolute inset-0 rounded-[6px] bg-surface-hover"
    />
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const [hoveredNavItem, setHoveredNavItem] = useState<string | null>(null);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const navbarRef = useRef<HTMLElement>(null);

  useScrollLock(hamburgerOpen);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target as Node)) {
        setHamburgerOpen(false);
      }
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHamburgerOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", keyHandler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", keyHandler);
    };
  }, []);

  useEffect(() => {
    setHamburgerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1021px)");
    const onChange = () => {
      if (mq.matches) setHamburgerOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const closeAll = () => {
    setHamburgerOpen(false);
  };

  const showHomeLink = pathname !== "/";
  const isEventsActive = pathname.startsWith("/events");
  const isDevsActive = pathname.startsWith("/developers");

  const mobileLinkClass = (active: boolean) =>
    cn(
      "relative block border-b border-border-light px-[clamp(1.25rem,4vw,40px)] py-[14px] font-mono text-[13px] tracking-[0.04em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2",
      active
        ? "bg-primary-alpha text-fg-strong after:absolute after:inset-y-0 after:left-0 after:w-[3px] after:bg-primary"
        : "text-fg-secondary hover:text-fg-strong",
    );

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[calc(var(--z-nav)-1)] hidden h-[96px] bg-transparent backdrop-blur-[16px] backdrop-saturate-150 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] min-[1021px]:block"
      />
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-[var(--z-nav)] flex shrink-0 flex-col border-b border-border bg-[rgba(4,7,13,0.82)] backdrop-blur-[16px] backdrop-saturate-150 light:bg-[rgba(247,250,255,0.82)]",
          "min-[1021px]:top-[14px] min-[1021px]:mx-auto min-[1021px]:w-[min(1260px,calc(100%-32px))] min-[1021px]:rounded-[10px] min-[1021px]:border min-[1021px]:border-[rgba(148,184,235,0.18)] min-[1021px]:bg-[rgba(7,12,22,0.72)] min-[1021px]:shadow-[0_14px_40px_rgba(0,0,0,0.56)] min-[1021px]:backdrop-blur-[20px] min-[1021px]:backdrop-saturate-160 light:min-[1021px]:border-[rgba(15,23,42,0.12)] light:min-[1021px]:bg-[rgba(255,255,255,0.68)] light:min-[1021px]:shadow-[0_10px_32px_rgba(15,23,42,0.08)]",
        )}
        ref={navbarRef}
        aria-label="Primary"
      >
        <div className="flex h-[59px] w-full items-center justify-between gap-6 px-[clamp(1.25rem,4vw,40px)] max-[1020px]:gap-3 max-[380px]:gap-2 min-[1021px]:h-14 min-[1021px]:gap-3 min-[1021px]:py-1.5 min-[1021px]:pr-1.5 min-[1021px]:pl-[18px]">
          <Link
            href="/"
            className="flex flex-none items-center gap-3 text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            aria-label="CodeBreakers GCEK Home"
            onClick={closeAll}
          >
            <Image
              src="/codebreakers-logo.png"
              alt=""
              width={28}
              height={28}
              className="flex-none object-contain"
              priority
            />
            <span className="font-display text-[20px] leading-none font-bold tracking-[0.12em] whitespace-nowrap text-fg-strong uppercase min-[420px]:text-[23px] min-[1021px]:text-[20px] min-[1021px]:tracking-[0.14em] min-[1180px]:text-[24px]">
              CodeBreakers
            </span>
          </Link>

          <div className="flex min-w-0 items-center gap-[30px] max-[1020px]:gap-[14px] min-[1021px]:gap-2.5">
            {/* Desktop Navigation (flat buttons with Framer Motion gliding hover pill) */}
            <div className="hidden min-[1021px]:flex min-[1021px]:items-center">
              <LayoutGroup id="navbar-desktop-hover">
                <NavigationMenu viewport={false}>
                  <NavigationMenuList
                    className="gap-0.5"
                    onMouseLeave={() => setHoveredNavItem(null)}
                  >
                    {showHomeLink && (
                      <NavigationMenuItem
                        onMouseEnter={() => setHoveredNavItem("home")}
                        onFocus={() => setHoveredNavItem("home")}
                      >
                        <NavHoverPill show={hoveredNavItem === "home"} />
                        <NavigationMenuLink
                          asChild
                          className={cn(
                            navigationMenuTriggerStyle(),
                            "relative z-10 hover:bg-transparent focus:bg-transparent",
                          )}
                        >
                          <Link href="/">Home</Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    )}

                    <NavigationMenuItem
                      onMouseEnter={() => setHoveredNavItem("about")}
                      onFocus={() => setHoveredNavItem("about")}
                    >
                      <NavHoverPill show={hoveredNavItem === "about"} />
                      <NavigationMenuLink
                        asChild
                        active={pathname.startsWith("/about-us")}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "relative z-10 hover:bg-transparent focus:bg-transparent",
                        )}
                      >
                        <Link
                          href="/about-us"
                          aria-current={
                            pathname.startsWith("/about-us")
                              ? "page"
                              : undefined
                          }
                        >
                          About Us
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem
                      onMouseEnter={() => setHoveredNavItem("developers")}
                      onFocus={() => setHoveredNavItem("developers")}
                    >
                      <NavHoverPill show={hoveredNavItem === "developers"} />
                      <NavigationMenuLink
                        asChild
                        active={isDevsActive}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "relative z-10 hover:bg-transparent focus:bg-transparent",
                        )}
                      >
                        <Link
                          href="/developers"
                          aria-current={isDevsActive ? "page" : undefined}
                        >
                          Developers
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem
                      onMouseEnter={() => setHoveredNavItem("projects")}
                      onFocus={() => setHoveredNavItem("projects")}
                    >
                      <NavHoverPill show={hoveredNavItem === "projects"} />
                      <NavigationMenuLink
                        asChild
                        active={pathname.startsWith("/projects")}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "relative z-10 hover:bg-transparent focus:bg-transparent",
                        )}
                      >
                        <Link
                          href="/projects"
                          aria-current={
                            pathname.startsWith("/projects")
                              ? "page"
                              : undefined
                          }
                        >
                          Projects
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem
                      onMouseEnter={() => setHoveredNavItem("events")}
                      onFocus={() => setHoveredNavItem("events")}
                    >
                      <NavHoverPill show={hoveredNavItem === "events"} />
                      <NavigationMenuLink
                        asChild
                        active={isEventsActive}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "relative z-10 hover:bg-transparent focus:bg-transparent",
                        )}
                      >
                        <Link
                          href="/events"
                          aria-current={isEventsActive ? "page" : undefined}
                        >
                          Events
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>

                    <NavigationMenuItem
                      onMouseEnter={() => setHoveredNavItem("contact")}
                      onFocus={() => setHoveredNavItem("contact")}
                    >
                      <NavHoverPill show={hoveredNavItem === "contact"} />
                      <NavigationMenuLink
                        asChild
                        active={pathname.startsWith("/contact")}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "relative z-10 hover:bg-transparent focus:bg-transparent",
                        )}
                      >
                        <Link
                          href="/contact"
                          aria-current={
                            pathname.startsWith("/contact")
                              ? "page"
                              : undefined
                          }
                        >
                          Contact
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              </LayoutGroup>
            </div>

            {/* Mobile Hamburger Drawer */}
            <AnimatePresence>
              {hamburgerOpen && (
                <motion.div
                  key="mobile-nav-drawer"
                  data-lenis-prevent
                  initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden max-[1020px]:absolute max-[1020px]:top-full max-[1020px]:right-0 max-[1020px]:left-0 max-[1020px]:z-[var(--z-menu)] max-[1020px]:flex max-[1020px]:max-h-[calc(100dvh-60px)] max-[1020px]:flex-col max-[1020px]:items-stretch max-[1020px]:gap-0 max-[1020px]:overflow-y-auto max-[1020px]:border-b max-[1020px]:border-border max-[1020px]:bg-surface max-[1020px]:pt-2 max-[1020px]:pb-1 max-[1020px]:shadow-[var(--modal-shadow)]"
                >
                  {showHomeLink && (
                    <Link
                      href="/"
                      onClick={closeAll}
                      className={mobileLinkClass(false)}
                    >
                      Home
                    </Link>
                  )}

                  <Link
                    href="/about-us"
                    onClick={closeAll}
                    className={mobileLinkClass(pathname.startsWith("/about-us"))}
                    aria-current={
                      pathname.startsWith("/about-us") ? "page" : undefined
                    }
                  >
                    About Us
                  </Link>

                  <Link
                    href="/developers"
                    onClick={closeAll}
                    className={mobileLinkClass(isDevsActive)}
                    aria-current={isDevsActive ? "page" : undefined}
                  >
                    Developers
                  </Link>

                  <Link
                    href="/projects"
                    onClick={closeAll}
                    className={mobileLinkClass(pathname.startsWith("/projects"))}
                    aria-current={
                      pathname.startsWith("/projects") ? "page" : undefined
                    }
                  >
                    Projects
                  </Link>

                  <Link
                    href="/events"
                    onClick={closeAll}
                    className={mobileLinkClass(isEventsActive)}
                    aria-current={isEventsActive ? "page" : undefined}
                  >
                    Events
                  </Link>

                  <Link
                    href="/contact"
                    onClick={closeAll}
                    className={mobileLinkClass(pathname.startsWith("/contact"))}
                    aria-current={
                      pathname.startsWith("/contact") ? "page" : undefined
                    }
                  >
                    Contact
                  </Link>

                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent px-[clamp(1.25rem,4vw,40px)] py-[14px] font-mono text-[11px] font-normal tracking-[0.06em] text-muted uppercase focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                  >
                    <span>Appearance</span>
                    <span className="inline-flex items-center gap-[7px] text-fg-strong">
                      <span className="inline-flex items-center gap-[7px] light:hidden">
                        <Sun size={14} aria-hidden="true" />
                        Dark
                      </span>
                      <span className="hidden items-center gap-[7px] light:inline-flex">
                        <Moon size={14} aria-hidden="true" />
                        Light
                      </span>
                    </span>
                  </button>

                  <div className="border-t border-border-light px-[clamp(1.25rem,4vw,40px)] py-4">
                    <a
                      href={EXTERNAL_PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeAll}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-btn-primary bg-btn-primary px-4 py-2.5 font-mono text-[11.5px] font-bold tracking-[0.09em] text-btn-primary-ink uppercase transition-colors hover:border-btn-primary-hover hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                    >
                      Get Started
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative flex items-center gap-3 max-[560px]:gap-2 max-[380px]:gap-1 min-[1021px]:gap-2 min-[1021px]:pl-2.5 min-[1180px]:pl-[14px] min-[1021px]:before:absolute min-[1021px]:before:top-1/2 min-[1021px]:before:left-0 min-[1021px]:before:h-[18px] min-[1021px]:before:w-px min-[1021px]:before:-translate-y-1/2 min-[1021px]:before:bg-border-light">
              <button
                onClick={toggleTheme}
                className="flex size-[29px] flex-none cursor-pointer items-center justify-center border border-border-input bg-transparent text-muted transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[1020px]:hidden pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px] min-[1021px]:h-11 min-[1021px]:w-10 min-[1021px]:rounded-[6px] min-[1021px]:border-border-light min-[1021px]:hover:border-border-input min-[1021px]:hover:bg-surface-hover min-[1021px]:hover:text-fg-strong"
                aria-label="Toggle colour theme"
                type="button"
              >
                <Sun
                  size={15}
                  className="inline-flex light:hidden"
                  aria-hidden="true"
                />
                <Moon
                  size={15}
                  className="hidden light:inline-flex"
                  aria-hidden="true"
                />
              </button>

              <a
                href={EXTERNAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden cursor-pointer items-center gap-1.5 whitespace-nowrap uppercase transition-[background-color,border-color,color] duration-200 focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 pointer-coarse:min-h-[44px] min-[1021px]:inline-flex min-[1021px]:h-11 min-[1021px]:rounded-[6px] min-[1021px]:border min-[1021px]:border-[color-mix(in_srgb,var(--brand-sky)_28%,transparent)] min-[1021px]:bg-[color-mix(in_srgb,var(--brand-sky)_15%,transparent)] min-[1021px]:px-4 min-[1180px]:px-[22px] min-[1021px]:py-0 min-[1021px]:font-mono min-[1021px]:text-[11px] min-[1021px]:font-normal min-[1021px]:tracking-[0.1em] min-[1021px]:text-brand-sky min-[1021px]:hover:border-[color-mix(in_srgb,var(--brand-sky)_55%,transparent)] min-[1021px]:hover:bg-[color-mix(in_srgb,var(--brand-sky)_26%,transparent)] min-[1021px]:hover:text-fg-strong light:min-[1021px]:border-[rgba(37,99,235,0.18)] light:min-[1021px]:bg-[#edf4ff] light:min-[1021px]:text-[#2563eb] light:min-[1021px]:hover:border-[rgba(37,99,235,0.35)] light:min-[1021px]:hover:bg-[#dbeafe] light:min-[1021px]:hover:text-[#1d4ed8]"
              >
                Get Started
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <button
                onClick={() => setHamburgerOpen(!hamburgerOpen)}
                className="hidden size-[29px] flex-none cursor-pointer items-center justify-center border border-border-input bg-transparent text-muted hover:text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[1020px]:flex pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]"
                aria-label="Toggle navigation menu"
                aria-expanded={hamburgerOpen}
                type="button"
              >
                {hamburgerOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
