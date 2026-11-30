import { AnnouncementBar, Header } from '@/components/header';
import { MatchTicker } from '@/components/match-ticker';
import { TournamentCountdown } from '@/components/countdown';
import { FixturesSection } from '@/components/fixtures';
import { ModalHost } from '@/components/modal';
import { PlatformGateway } from '@/components/platform/gateway';
import { HeroBanner, TeamShowcase, StandingsTable, AboutSection, PlayerShowcase, NewsSection, MediaGallery, RegistrationCTA, SponsorsSection, Footer } from '@/components/sections';
export default function Home() {
  return <><a className="skip-link" href="#main-content">Skip to main content</a><div id="home"><AnnouncementBar /><Header /><main id="main-content" tabIndex={-1}><noscript><p className="container">You can explore APB content and section links without JavaScript. Enable JavaScript to use match filters, countdown, team previews and demo enquiry forms.</p></noscript><MatchTicker /><HeroBanner /><TournamentCountdown /><PlatformGateway /><TeamShowcase /><FixturesSection /><StandingsTable /><AboutSection /><PlayerShowcase /><NewsSection /><MediaGallery /><RegistrationCTA /><SponsorsSection /></main><Footer /></div><ModalHost /></>;
}
