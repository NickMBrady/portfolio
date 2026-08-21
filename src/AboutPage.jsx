import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { Nav, NavLogoSection, NavLinkSection, NBTitle, LogoBox, LinkBox, Logo } from './NavBarComponent';
import GlassGlobalStyle from './GlassGlobalStyle';
import GlassPanel from './GlassPanel';
import { flushPanel } from './glass';
import logoImg from "/assets/nb-logo.png";

import headshotImg from "/assets/headshot.jpg";

export default function AboutPage() {
  return (
    <>
      <GlassGlobalStyle $flushNav />
      <Nav>
        <NavLogoSection>
          <LogoBox>
            <a href="/portfolio/"><Logo src={logoImg} alt="Logo" /> </a>
            <NBTitle>Nick Brady</NBTitle>
          </LogoBox>
        </NavLogoSection>
        <WideNavLinkSection>
          <LinkBox>
            <a href="https://www.linkedin.com/in/nickmbrady" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faLinkedin} size="1x" />
            </a>
            <a href="mailto:nickbrady8444@example.com">
              <FontAwesomeIcon icon={faEnvelope} size="1x" />
            </a>
            <a href="https://github.com/nickmbrady" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faGithub} size="1x" />
            </a>
          </LinkBox>
        </WideNavLinkSection>
      </Nav>
      <Main>
        <MainGrid>
          <AboutSection>
            <BoldTitle>About</BoldTitle>
          </AboutSection>
          <DescriptionSection>
            <Section>
              <RoundedImage src={headshotImg} alt="Headshot.jpg" />
              <AboutHeaderText> Hi, I’m a student at Duke University passionate about material dynamics, additive manufacturing, and optimization. 
              </AboutHeaderText>
            </Section>
            <DescriptionText>
              
              It was in our garage and basement that I got my start with engineering. I was fascinated that with
              only a 3D printer and basic tools I had the capacity to solve real problems for those around me. My longest-running
              project, moldable and algorithmically generated prosthetic and orthotic devices, got its start then when I set out to make a
              better shoe insert for my brother, a limb-length discrepancy patient.
              <br /><br />
              All these years later, engineering&apos;s power to create, change, and improve has only grown stronger in my eyes. 
              It is this passion, combined with an extremely high standard for my work, that I believe sets me apart.
              <br /><br />
              The &apos;Projects&apos; section features a tour of my favorite work over the years. For more information, including
              instructions, files, code, and everything else, please visit the Github repository link for each.
              <br /><br />

            </DescriptionText>
          </DescriptionSection>
        </MainGrid>
      </Main>
    </>
  );
}

const WideNavLinkSection = styled(NavLinkSection)`
  flex-basis: 100%;
`
const Main = styled.div`
  flex-grow: 1;
  /* The nav is a floating panel now, so its 9px top margin comes off the
     scroll area as well as its own height. */
  height: calc(100vh - 12.5rem);
  overflow-y: auto;
  scrollbar-width: none; /* Firefox */
  scrollbar-color: var(--dividing-line) var(--background); /* Firefox */
  overflow-x: hidden;

  @media (max-width: 800px) {
    height: calc(100vh - 7.5rem);
  }

  @media (max-width: 576px) {
    height: calc(100vh - 4.6875rem);
  }
`;

const MainGrid = styled.div`
  display: grid;
  /* min-height, not height: the glass panels below clip their overflow, so
     the row has to grow to the full scrolled length instead of stopping at
     one viewport. Short content still stretches to fill, as before. */
  min-height: 100%;
  box-sizing: border-box;
  grid-template-columns: 10% 90%;

  @media (max-width: 576px) {
  }
`;

/* The two columns were drawn with hairline rules; as glass they become the
   panels themselves. The 0.25rem margins meet in the middle for a gutter the
   width of the home page's bento gap. */
const AboutSection = styled(GlassPanel)`
  display: flex;
  align-items: flex-start; /* Align items to the top */
  justify-content: center;
  ${flushPanel}
  border-left: 0.03125rem solid var(--dividing-line);
  border-bottom: 0.03125rem solid var(--dividing-line);
`;

const DescriptionSection = styled(GlassPanel)`
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  /* justify-content: center; */
  ${flushPanel}
  border-left: 0.03125rem solid var(--dividing-line);
  border-bottom: 0.03125rem solid var(--dividing-line);

  @media (max-width: 576px) {
    padding-bottom: 6.25rem;
  }
`;

const DescriptionText = styled.p`
  margin-top: 3.125rem;
  font-size: 1.125rem;
  font-weight: 200;
  padding: 1.875rem;
  line-height: 1.5;

  @media (max-width: 576px) {
    font-size: 0.875rem;
  }
`;

const BoldTitle = styled.a`
  font-size: 2.5rem;
  font-weight: bolder;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
  transition: color 1s ease;
  padding-bottom: 2.5rem;

  @media (max-width: 800px) {
    font-size: 1.25rem;
    padding-bottom: 1.25rem;
  }
`;

const RoundedImage = styled.img`
  /* max-height: 300px; */
  height: 100%;
  max-height: 31.25rem;
  max-width: 30%;
  display: block;
  object-fit: cover;

  @media (max-width: 800px) {
    max-width: 40%;
  }

  @media (max-width: 500px) {
    max-width: 100%;
    width: 100%;
  }
`

/* Kept as a hairline: inside a panel it reads as an internal divider rather
   than a frame, and it picks up the new --dividing-line automatically. */
const Section = styled.div`
  width: 100%;
  border-bottom: 0.03125rem solid var(--dividing-line);
  display: flex;
  flex-direction: row;
  align-items: center;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`

const AboutHeaderText = styled(DescriptionText)`
  font-size: 1.5625rem;
  margin-bottom: 3.125rem;
  font-weight: 300;
  padding: 0rem 5rem;

  @media (max-width: 800px) {
    font-size: 1.25rem;
    padding-bottom: 1.25rem;
    padding: 0rem 2.5rem;
  }

  @media (max-width: 500px) {
    font-size: 1.125rem;
    padding: 0rem 1.25rem;
  }
`
