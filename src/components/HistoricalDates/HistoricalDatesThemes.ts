import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  max-width: 1440px;
  margin: 0 auto;
  min-height: 100vh;
  box-sizing: border-box;
  padding: clamp(
      59px,
      calc(59px + (170 - 59) * ((100vw - 320px) / (1440 - 320))),
      170px
    )
    clamp(20px, calc(20px + (80 - 20) * ((100vw - 320px) / (1440 - 320))), 80px)
    clamp(
      13px,
      calc(13px + (104 - 13) * ((100vw - 320px) / (1440 - 320))),
      104px
    )
    clamp(20px, calc(20px + (80 - 20) * ((100vw - 320px) / (1440 - 320))), 80px);

  border-left: 1px solid ${({ theme }) => theme.colors.BorderBlackBlue(0.1)};
  border-right: 1px solid ${({ theme }) => theme.colors.BorderBlackBlue(0.1)};
`;

export const BottomBlockWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  @media (max-width: 900px) {
    flex-direction: column-reverse;
    gap: 20px;
  }
`;

export const SwiperWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const DotsSwitcherWrapper = styled.div`
  position: absolute;
  top: 27px;
  left: 50%;
  transform: translate(-50%, -50%);
`;
