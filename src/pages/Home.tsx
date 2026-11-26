import SiteHeader from '../components/layout/SiteHeader';
import useInitialHashNavigation from '../lib/useInitialHashNavigation';
import Capabilities from '../sections/company/Capabilities';
import CompanyOverview from '../sections/company/CompanyOverview';
import EngagementProcess from '../sections/company/EngagementProcess';
import Hero from '../sections/company/Hero';
import NanoAiSpotlight from '../sections/company/NanoAiSpotlight';
import OmegaProofPreview from '../sections/company/OmegaProofPreview';
import ProofRail from '../sections/company/ProofRail';
import ProjectInquiryForm from '../sections/company/ProjectInquiryForm';
import SelectedSystems from '../sections/company/SelectedSystems';

export default function Home() {
  useInitialHashNavigation();

  return (
    <div className="site-frame">
      <SiteHeader currentPage="home" />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ProofRail />
        <NanoAiSpotlight />
        <Capabilities />
        <OmegaProofPreview />
        <SelectedSystems />
        <EngagementProcess />
        <CompanyOverview />
        <ProjectInquiryForm />
      </main>
      <footer className="content-shell membership-legal">
        <p>© 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.</p>
      </footer>
    </div>
  );
}
