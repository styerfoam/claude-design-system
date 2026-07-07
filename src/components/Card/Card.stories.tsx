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
