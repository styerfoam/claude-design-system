import { Button } from "./components/Button";
import { Badge } from "./components/Badge";
import { Input } from "./components/Input";
import { Card, CardTitle, CardDescription } from "./components/Card";

function App() {
  return (
    <main className="mx-auto max-w-2xl space-y-8 p-8">
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-fg-muted">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-fg-muted">Badges</h2>
        <div className="flex flex-wrap gap-2">
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="brand">Brand</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-fg-muted">Input</h2>
        <Input label="Email" placeholder="you@example.com" />
        <Input label="Password" type="password" error="Password is required" />
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-fg-muted">Card</h2>
        <Card>
          <CardTitle>Card title</CardTitle>
          <CardDescription>A short description inside a card.</CardDescription>
        </Card>
      </section>
    </main>
  );
}

export default App;
