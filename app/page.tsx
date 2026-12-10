import Header from "./components/Header";
import { PartnerLanding } from "./components/LandingPage";
import LandingStyles from "./components/LandingStyles";

export default function Home() {
  return (
    <div className="zpp">
      <LandingStyles />
      <Header />
      <PartnerLanding />
    </div>
  );
}
