import styled from 'styled-components';
import { glassPanel, glassSurface, flushPanel } from './glass';

export const SliderContainer = styled.div`
  padding: 0rem 1.25rem;
  padding-bottom: 1.875rem;
`

/* The scroll area for a project page: body is overflow:hidden, so this is the
   box that scrolls. The nav is a floating panel now, so its top margin has to
   come out of the height as well or the last rows are clipped. */
export const Main = styled.div`
  flex-grow: 1;
  /* Detail pages run a $compactNav bar, so the reserve is the old one minus
     the padding that halving removed: 4rem above 50rem, 2rem below it, 1rem
     below 36rem. The trailing term is the floating nav's top margin. */
  height: calc(100vh - 2.25rem);
  overflow-y: auto;
  scrollbar-width: none;
  scrollbar-color: var(--dividing-line) transparent; /* Firefox */

  @media (max-width: 800px) {
    height: calc(100vh - 4.25rem);
  }

  @media (max-width: 576px) {
    height: calc(100vh - 5.25rem);
  }
`;

export const ContentContainer = styled.div`
  max-width: 75rem;
  margin: 0 auto;
  padding: 1.875rem;

  padding-top: 3.125rem;
  padding-bottom: 12.5rem;

  @media (max-width: 800px) {
    padding: 3.125rem 0.9375rem;
  }

  @media (max-width: 576px) {
    padding-bottom: 6.25rem;
  }
`;

export const BoldTitle = styled.a`
  font-size: 2.5rem;
  font-weight: bolder;
  transition: color 1s ease;
  padding-bottom: 2.5rem;
  padding-right: 2.5rem;

  @media (max-width: 576px){
    font-size: 1.875rem;
  }
`;

export const BoldSubHeading = styled.p`
    font-size: 1.875rem;
    font-weight: 500;
    padding-top: 2.5rem; /* Adjust this value as needed */
`

export const SubHeading = styled.p`
    font-size: 1.25rem;
    font-weight: 500;
    padding-top: 1.875rem;

    @media (max-width: 576px){
      padding-top: 0rem;
    }
`;

export const Paragraph = styled.p`
  font-size: 1rem;
  font-weight: 200;
  line-height: 2.0;
  padding: 0rem 0;

  @media (max-width: 576px){
    font-size: 0.875rem;
  }
`;

/* Media sits in the same glass frame as everything else. An img is a replaced
   element, so it cannot carry the rim and corner-light pseudo-elements -- it takes
   the surface alone, with border-box so the frame stays inside the column. */
export const Image = styled.img`
  ${glassSurface}
  ${flushPanel}
  border: 0.03125rem solid var(--dividing-line);
  box-sizing: border-box;
  width: 100%;
  height: auto;
  margin: 1.25rem 0;
  margin-top: 2.5rem;

  @media (max-width: 800px) {
    margin-top: 1.875rem;
  }

`

export const YouTubeContainer = styled.div`
  ${glassPanel}
  ${flushPanel}
  border: 0.03125rem solid var(--dividing-line);
  width: 100%;
  margin: 1.25rem 0;
  margin-top: 2.5rem;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  height: 0;

  @media (max-width: 800px) {
    margin-top: 1.875rem;
  }

  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
    border-radius: inherit;
  }
`

export const PdfContainer = styled.div`
  padding-top: 3.125rem;
`;

/* The slider's frame: a full glass panel, so the photo reads as something
   behind glass rather than a bare rectangle. */
export const ImageSliderDiv = styled.div`
  ${glassPanel}
  ${flushPanel}
  border: 0.03125rem solid var(--dividing-line);
  height: 43.75rem;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 1200px) {
    height: 37.5rem;
  }

  @media (max-width: 800px) {
    height: 31.25rem;
  }

  @media (max-width: 600px) {
    height: 25rem;
  }
`

export const SliderImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
`

export const HCenter = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: center;
  `

export const TableContainer = styled.div`
  padding-top: 2.5rem;
  margin: 1.875rem 0rem;
  overflow-x: auto;
`;

export const MinimalTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin: 0 auto;
  max-width: 62.5rem;
`;

export const TableHeader = styled.th`
  padding: 0.75rem 0.9375rem;
  text-align: left;
  border-bottom: 0.0625rem solid var(--dividing-line);
  font-weight: 500;
  color: var(--light-gray);
  font-size: 1.25rem;
  text-transform: uppercase;
  letter-spacing: 0.03125rem;

  @media (max-width: 576px) {
    font-size: 1rem;
    padding: 0.625rem 0.75rem;
  }
`;

export const TableCell = styled.td`
  padding: 0.75rem 0.9375rem;
  border-bottom: 0.0625rem solid var(--dividing-line);
  color: var(--light-gray);
  font-size: 1rem;
  font-weight: 200;
  line-height: 2.0;

  &:first-child {
    font-weight: 500;
  }

  @media (max-width: 576px) {
    font-size: 0.875rem;
    padding: 0.625rem 0.75rem;
  }
`;
