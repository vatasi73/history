import styled from "styled-components";

export const SlideWrapper = styled.div`
  height: auto;
  display: flex;
  align-items: stretch;
`;

export const SlideCard = styled.div`
  width: 100%;
  min-height: clamp(8rem, 25vw, 12rem);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 15px;
  flex: 1;
  min-width: 0;
`;

export const SlideCardYear = styled.p`
  color: rgba(56, 119, 238, 1);
  font-family: ${({ theme }) => theme.typography.fontFamily.Bebas};
  font-size: clamp(16px, 4vw, 25px);
  font-weight: 400;
  line-height: 120%;
  letter-spacing: 0%;
  text-align: left;
  text-transform: uppercase;
`;

export const SlideCardTitle = styled.p`
  height: 140px;
  font-style: Regular;
  font-size: clamp(14px, 4vw, 20px);
  font-weight: 400;
  line-height: 30px;
  letter-spacing: 0%;
  text-align: left;
  @media (max-width: 900px) {
    line-height: 145%;
  }
`;
