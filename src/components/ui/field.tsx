import * as React from "react";
import { cn } from "@/lib/utils";

function FieldGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn("flex w-full flex-col gap-2.5", className)}
      {...props}
    />
  );
}

function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "vertical" | "horizontal";
}) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(
        "group/field flex w-full gap-3 data-[invalid=true]:text-error",
        orientation === "horizontal"
          ? "flex-row items-center justify-between"
          : "flex-col",
        className,
      )}
      {...props}
    />
  );
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        "group/field-label flex w-full cursor-pointer items-center gap-3 leading-snug select-none",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:rounded-[10px] has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-border has-[>[data-slot=field]]:bg-surface has-[>[data-slot=field]]:transition-all has-[>[data-slot=field]]:duration-180",
        "[&>[data-slot=field]]:p-3.5",
        "hover:has-[>[data-slot=field]]:border-primary/45 hover:has-[>[data-slot=field]]:bg-surface-hover",
        "has-[[data-slot=switch][data-checked]]:has-[>[data-slot=field]]:border-primary/60 has-[[data-slot=switch][data-checked]]:has-[>[data-slot=field]]:bg-primary-alpha/55",
        "has-[[data-slot=field][data-disabled=true]]:cursor-not-allowed has-[[data-slot=field][data-disabled=true]]:opacity-85 hover:has-[[data-slot=field][data-disabled=true]]:border-border hover:has-[[data-slot=field][data-disabled=true]]:bg-surface-secondary/70 has-[[data-slot=switch][data-checked]]:has-[[data-slot=field][data-disabled=true]]:border-border has-[[data-slot=switch][data-checked]]:has-[[data-slot=field][data-disabled=true]]:bg-surface-secondary/70",
        "has-[[data-slot=field][data-invalid=true]]:border-error has-[[data-slot=field][data-invalid=true]]:bg-error-bg/40",
        className,
      )}
      {...props}
    />
  );
}

function FieldContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 leading-snug",
        className,
      )}
      {...props}
    />
  );
}

function FieldTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-title"
      className={cn(
        "flex flex-wrap items-center gap-2 text-[13.5px] leading-snug font-semibold text-fg-strong",
        className,
      )}
      {...props}
    />
  );
}

function FieldDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "m-0 text-[12.5px] leading-[1.5] font-normal text-fg-secondary",
        className,
      )}
      {...props}
    />
  );
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
};
