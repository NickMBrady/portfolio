import 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { glassPanel, flushPanel } from './glass';

// Styled component for the Card container
const CardContainer = styled.div`
  ${glassPanel}
  ${flushPanel}
  border: 0.03125rem solid var(--dividing-line);
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0.3125rem;

  @media (max-width: 1024px) {
    padding: 1.875rem;
  }

  @media (max-width: 768px) {
    padding: 1.5625rem;
  }
`;

// Styled component for the Card title
const CardTitle = styled.h2`
  font-size: 1.125rem;
  font-weight: bold;
  margin: 0;
  color: var(--light-gray);
`;

// Styled component for the Card date
const CardDate = styled.p`
  font-size: 0.875rem;
  font-weight: 300;
  color: var(--light-gray);
  margin: 0.3125rem 0;
`;

// Styled component for the Card description
const CardDescription = styled.p`
  font-size: 1rem;
  font-weight: 300;
  color: var(--light-gray);
  margin: 0.625rem 0 0;
  line-height: 1.4;

  @media (max-width: 1024px) {
    font-size: 0.9375rem;
  }

  @media (max-width: 768px) {
    font-size: 0.875rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8125rem;
  }
`;

const Card = ({ title, date, description }) => {
  return (
    <CardContainer>
      <CardTitle>{title}</CardTitle>
      <CardDate>{date}</CardDate>
      <CardDescription>{description}</CardDescription>
    </CardContainer>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default Card;
