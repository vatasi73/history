import styled from "styled-components";

export const ThemeLabel = styled.div`
  display: block;
  position: absolute;
  left: 0;
  bottom: 20px;
  color: ${({ theme }) => theme.colors.BlackBlue};
  font-family: ${({ theme }) => theme.typography.fontFamily.PTSans};
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  text-align: left;
`;
