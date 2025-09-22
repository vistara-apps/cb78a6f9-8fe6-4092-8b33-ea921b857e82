import { AppShell } from '../components/AppShell';
import { CarbonFootprintDashboard } from '../components/CarbonFootprintDashboard';
import { RewardsSection } from '../components/RewardsSection';
import { ChallengesSection } from '../components/ChallengesSection';

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <CarbonFootprintDashboard />
        <RewardsSection />
        <ChallengesSection />
      </div>
    </AppShell>
  );
}
