"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-all duration-200 outline-none select-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "data-[size=default]:h-[20px] data-[size=default]:w-[36px] data-[size=sm]:h-[16px] data-[size=sm]:w-[28px]",
        "data-unchecked:bg-border-input data-checked:bg-btn-primary",
        "hover:data-unchecked:bg-muted-lighter",
        "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/25",
        "aria-invalid:border-error aria-invalid:ring-[3px] aria-invalid:ring-error/20",
        "data-disabled:cursor-not-allowed data-disabled:opacity-55",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full shadow-xs ring-0 transition-transform duration-200 ease-out",
          "bg-white data-checked:bg-btn-primary-ink",
          "group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3",
          "group-data-[size=default]/switch:data-checked:translate-x-[17px] group-data-[size=default]/switch:data-unchecked:translate-x-[1px]",
          "group-data-[size=sm]/switch:data-checked:translate-x-[13px] group-data-[size=sm]/switch:data-unchecked:translate-x-[1px]",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
