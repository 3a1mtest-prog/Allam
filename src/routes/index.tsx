import { createFileRoute } from "@tanstack/react-router";
import { SiteEffects } from "../components/site/SiteEffects";
import {
  Footer,
  Hero,
  Manifesto,
  Nav,
  Playground,
  Profile,
  Reels,
  Ticker,
} from "../components/site/sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="site">
      <SiteEffects />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Profile />
        <Manifesto />
        <Reels />
        <Playground />
      </main>
      <Footer />
    </div>
  );
}
