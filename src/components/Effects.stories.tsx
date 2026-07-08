import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Effects",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const gradients = [
  { label: "brand", className: "bg-linear-to-br from-brand-400 to-brand-600" },
  { label: "accent", className: "bg-linear-to-br from-accent-400 to-highlight-400" },
  { label: "brand → accent", className: "bg-linear-to-br from-brand-500 to-accent-500" },
  {
    label: "brand → accent → highlight",
    className: "bg-linear-to-r from-brand-500 via-accent-500 to-highlight-500",
  },
];

const glows = [
  { label: "glow-brand", className: "bg-brand-500 shadow-glow-brand" },
  { label: "glow-accent", className: "bg-accent-500 shadow-glow-accent" },
  { label: "glow-highlight", className: "bg-highlight-500 shadow-glow-highlight" },
  { label: "glow-danger", className: "bg-danger-500 shadow-glow-danger" },
];

export const Gradients: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {gradients.map((g) => (
        <div key={g.label} className="flex flex-col items-start gap-1">
          <div className={`h-16 w-32 rounded-md ${g.className}`} />
          <span className="text-xs text-fg-muted">{g.label}</span>
        </div>
      ))}
    </div>
  ),
};

export const Glows: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-4">
      {glows.map((g) => (
        <div key={g.label} className="flex flex-col items-center gap-3">
          <div className={`h-12 w-12 rounded-full ${g.className}`} />
          <span className="text-xs text-fg-muted">{g.label}</span>
        </div>
      ))}
    </div>
  ),
};
