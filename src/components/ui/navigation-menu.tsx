"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean;
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className,
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  "cursor-pointer group inline-flex h-10 w-max items-center justify-center rounded-[6px] bg-transparent px-3.5 py-2 text-[14px] font-medium text-fg-secondary hover:bg-surface-hover hover:text-fg-strong focus:bg-surface-hover focus:text-fg-strong disabled:pointer-events-none disabled:opacity-50 data-[active=true]:bg-[color-mix(in_srgb,var(--brand-sky)_12%,transparent)] data-[state=open]:bg-[color-mix(in_srgb,var(--brand-sky)_14%,transparent)] data-[active=true]:text-brand-sky data-[state=open]:text-brand-sky light:data-[active=true]:bg-[#edf4ff] light:data-[state=open]:bg-[#edf4ff] light:data-[active=true]:text-[#1d4ed8] light:data-[state=open]:text-[#1d4ed8] outline-none transition-[color,background-color,box-shadow] focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2",
);

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className="relative top-[1px] ms-1 size-3.5 opacity-60 transition duration-300 group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-2 md:absolute md:w-auto",
        "group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-3 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-[10px] group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:border-border group-data-[viewport=false]/navigation-menu:bg-surface group-data-[viewport=false]/navigation-menu:text-fg group-data-[viewport=false]/navigation-menu:shadow-[0_24px_60px_rgba(0,0,0,0.68)] light:group-data-[viewport=false]/navigation-menu:shadow-[0_22px_54px_rgba(15,23,42,0.12)] group-data-[viewport=false]/navigation-menu:motion-safe:data-[state=open]:animate-[megaContentIn_0.2s_cubic-bezier(0.16,1,0.3,1)] **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div
      className={cn(
        "absolute top-full left-0 isolate z-[var(--z-menu)] flex justify-center",
      )}
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "origin-top-center relative mt-3 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-[10px] border border-border bg-surface p-1.5 text-fg shadow-[0_24px_60px_rgba(0,0,0,0.68)] light:shadow-[0_22px_54px_rgba(15,23,42,0.12)] motion-safe:data-[state=open]:animate-[megaContentIn_0.2s_cubic-bezier(0.16,1,0.3,1)] md:w-[var(--radix-navigation-menu-viewport-width)]",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex flex-col gap-1 rounded-[8px] p-2.5 text-sm transition-[color,background-color,box-shadow] hover:bg-surface-hover hover:text-fg-strong focus:bg-surface-hover focus:text-fg-strong data-[active=true]:bg-[color-mix(in_srgb,var(--brand-sky)_12%,transparent)] data-[active=true]:text-brand-sky light:data-[active=true]:bg-[#edf4ff] light:data-[active=true]:text-[#1d4ed8] focus-visible:outline-1 focus-visible:outline-primary",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
};
