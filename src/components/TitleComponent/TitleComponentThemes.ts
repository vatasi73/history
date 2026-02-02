import styled from "styled-components";

export const Title = styled.h1`
  color: ${({ theme }) => theme.colors.BlackBlue};
  font-family: ${({ theme }) => theme.typography.fontFamily.PTSans};
  font-weight: 700;
  font-style: normal;
  font-size: clamp(20px, 5vw, 56px);
  line-height: clamp(22px, 5vw, 66px);
  letter-spacing: 0;
`;

export const GradientBar = styled.div`
  position: absolute;
  left: 0px;
  margin-top: 10px;
  width: 5px;
  height: 120px;
  background: linear-gradient(to right, #ef5da8ff, #3877eeff);
  @media (max-width: 1439px) {
    display: none;
  }
`;
