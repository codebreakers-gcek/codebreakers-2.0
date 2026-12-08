import ControlOptionItem, {
  optionKey,
  type ControlOption,
} from "./ControlOption";

export type FilterOption = ControlOption;

/** Row of outlined filter chips */
export default function FilterChips({
  options,
  label,
}: {
  options: FilterOption[];
  label: string;
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label={label}
    >
      {options.map((option) => (
        <ControlOptionItem
          key={optionKey(option)}
          option={option}
          className={`inline-flex cursor-pointer items-center rounded-none border px-[13px] py-[6px] font-mono text-[11px] font-normal tracking-[0.05em] uppercase transition-colors duration-180 focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 pointer-coarse:min-h-[38px] pointer-coarse:min-w-[38px] ${
            option.active
              ? "border-primary bg-primary text-btn-primary-ink hover:text-btn-primary-ink"
              : "border-border-input bg-transparent text-fg-secondary hover:border-primary hover:text-fg-strong"
          }`}
        />
      ))}
    </div>
  );
}
