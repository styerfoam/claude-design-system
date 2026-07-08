import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardTitle, CardDescription } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardTitle>Card title</CardTitle>
      <CardDescription>A short description inside a card.</CardDescription>
    </Card>
  ),
};

export const Accent: Story = {
  render: () => (
    <Card accent className="max-w-sm">
      <CardTitle>Featured</CardTitle>
      <CardDescription>A card with a gradient accent stripe on top.</CardDescription>
    </Card>
  ),
};

export const Interactive: Story = {
  render: () => (
    <Card interactive accent className="max-w-sm">
      <CardTitle>Clickable card</CardTitle>
      <CardDescription>Hover to see the lift and glow effect.</CardDescription>
    </Card>
  ),
};
