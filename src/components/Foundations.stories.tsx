import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Colors",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Swatch({ label, className }: { label: string; className: string }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <div className={`h-16 w-16 rounded-md border border-border ${className}`} />
      <span className="text-xs text-fg-muted">{label}</span>
    </div>
  );
}

const brandSwatches = [
  { label: "brand-50", className: "bg-brand-50" },
  { label: "brand-100", className: "bg-brand-100" },
  { label: "brand-200", className: "bg-brand-200" },
  { label: "brand-300", className: "bg-brand-300" },
  { label: "brand-400", className: "bg-brand-400" },
  { label: "brand-500", className: "bg-brand-500" },
  { label: "brand-600", className: "bg-brand-600" },
  { label: "brand-700", className: "bg-brand-700" },
  { label: "brand-800", className: "bg-brand-800" },
  { label: "brand-900", className: "bg-brand-900" },
];

const accentSwatches = [
  { label: "accent-50", className: "bg-accent-50" },
  { label: "accent-100", className: "bg-accent-100" },
  { label: "accent-200", className: "bg-accent-200" },
  { label: "accent-300", className: "bg-accent-300" },
  { label: "accent-400", className: "bg-accent-400" },
  { label: "accent-500", className: "bg-accent-500" },
  { label: "accent-600", className: "bg-accent-600" },
  { label: "accent-700", className: "bg-accent-700" },
  { label: "accent-800", className: "bg-accent-800" },
  { label: "accent-900", className: "bg-accent-900" },
];

const highlightSwatches = [
  { label: "highlight-50", className: "bg-highlight-50" },
  { label: "highlight-100", className: "bg-highlight-100" },
  { label: "highlight-200", className: "bg-highlight-200" },
  { label: "highlight-300", className: "bg-highlight-300" },
  { label: "highlight-400", className: "bg-highlight-400" },
  { label: "highlight-500", className: "bg-highlight-500" },
  { label: "highlight-600", className: "bg-highlight-600" },
  { label: "highlight-700", className: "bg-highlight-700" },
  { label: "highlight-800", className: "bg-highlight-800" },
  { label: "highlight-900", className: "bg-highlight-900" },
];

const neutralSwatches = [
  { label: "neutral-0", className: "bg-neutral-0" },
  { label: "neutral-50", className: "bg-neutral-50" },
  { label: "neutral-100", className: "bg-neutral-100" },
  { label: "neutral-200", className: "bg-neutral-200" },
  { label: "neutral-300", className: "bg-neutral-300" },
  { label: "neutral-400", className: "bg-neutral-400" },
  { label: "neutral-500", className: "bg-neutral-500" },
  { label: "neutral-600", className: "bg-neutral-600" },
  { label: "neutral-700", className: "bg-neutral-700" },
  { label: "neutral-800", className: "bg-neutral-800" },
  { label: "neutral-900", className: "bg-neutral-900" },
];

const semanticSwatches = [
  { label: "success-100", className: "bg-success-100" },
  { label: "success-500", className: "bg-success-500" },
  { label: "warning-100", className: "bg-warning-100" },
  { label: "warning-500", className: "bg-warning-500" },
  { label: "danger-100", className: "bg-danger-100" },
  { label: "danger-500", className: "bg-danger-500" },
  { label: "info-100", className: "bg-info-100" },
  { label: "info-500", className: "bg-info-500" },
];

export const Brand: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {brandSwatches.map((s) => (
        <Swatch key={s.label} {...s} />
      ))}
    </div>
  ),
};

export const Accent: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {accentSwatches.map((s) => (
        <Swatch key={s.label} {...s} />
      ))}
    </div>
  ),
};

export const Highlight: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {highlightSwatches.map((s) => (
        <Swatch key={s.label} {...s} />
      ))}
    </div>
  ),
};

export const Neutral: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {neutralSwatches.map((s) => (
        <Swatch key={s.label} {...s} />
      ))}
    </div>
  ),
};

export const Semantic: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {semanticSwatches.map((s) => (
        <Swatch key={s.label} {...s} />
      ))}
    </div>
  ),
};
