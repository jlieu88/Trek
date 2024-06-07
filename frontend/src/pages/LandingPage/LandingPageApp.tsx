import LandingPage from "./LandingPage";
import AboutPage from "./AboutPage";
import SignUpContactPage from "./SignUpContactPage.tsx";


const LandingPageApp = () => {
  return (
    <>
      <section id="landingPage">
        <LandingPage />
      </section>
      <section id="aboutPage">
        <AboutPage />
      </section>
        <SignUpContactPage />
    </>
  );
}

export default LandingPageApp;
