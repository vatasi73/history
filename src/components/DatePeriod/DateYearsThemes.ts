import styled from "styled-components";

export const YearBase = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily.PTSans};
  font-size: clamp(56px, 14vw, 200px);
  line-height: clamp(48px, 10vw, 160px);
  font-weight: 700;
  text-align: center;
`;

export const FromYearBlock = styled.div`
  position: relative;
  display: inline-block;
`;

export const FromYear = styled(YearBase)`
  display: flex;
  color: #5b61ff;
  z-index: 1;
`;

export const ToYear = styled(YearBase)`
  margin-left: clamp(28px, 8vw, 94px);
  color: #ff5fa2;
  z-index: 1;
`;
