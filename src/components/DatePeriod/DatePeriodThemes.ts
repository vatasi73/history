import styled from "styled-components";

export const PageLayout = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding-top: 96px;
  padding-bottom: 144px;
  padding-left: clamp(
    0px,
    calc(0px + (137 - 0) * ((100vw - 320px) / (1440 - 320))),
    137px
  );
  padding-right: clamp(
    0px,
    calc(0px + (250 - 0) * ((100vw - 320px) / (1440 - 320))),
    250px
  );
  @media (max-width: 1024px) {
    padding-top: 76px;
    padding-bottom: 107px;
  }
  @media (max-width: 900px) {
    position: relative;
    padding-left: 0;
  }
  @media (max-width: 720px) {
    padding-top: 66px;
    padding-bottom: 77px;
  }
`;

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

export const BaseLine = styled.div`
  position: absolute;
  margin: 0;
  padding: 0;
  border: none;
  background-color: ${({ theme }) => theme.colors.BorderBlackBlue(0.1)};
  z-index: 0;
`;
export const Line = styled(BaseLine)<{
  $vertical?: boolean;
}>`
  ${({ $vertical }) =>
    $vertical
      ? `
        width: 1px;
        height: 100%;
        left: 50%;
        top: 0;
        transform: translateX(-50%);
      `
      : `
        width: 100%;
        height: 1px;
        left: 0;
        @media (max-width: 900px) {
         bottom:0px;
  }
      `}
`;
