import styled from "styled-components";

const CIRCLE_SIZE = 530;
const CIRCLE_SIZE_SMALL = 400;
export const CIRCLE_BREAKPOINT_PX = 1150;

const RADIUS = CIRCLE_SIZE / 2;
export const RADIUS_PX = RADIUS;
export const CENTER_XY = RADIUS;

export const getCircleSize = (windowWidth: number) =>
  windowWidth <= CIRCLE_BREAKPOINT_PX ? CIRCLE_SIZE_SMALL : CIRCLE_SIZE;

export const CircleWrapper = styled.div<{ $circleSize?: number }>`
  position: absolute;
  left: 115%;
  top: 55%;
  transform: translate(-50%, -50%);
  width: ${({ $circleSize }) => $circleSize ?? CIRCLE_SIZE}px;
  height: ${({ $circleSize }) => $circleSize ?? CIRCLE_SIZE}px;
  z-index: 2;
`;

export const CircleRotatable = styled.div`
  width: 100%;
  height: 100%;
  transform-origin: center center;
`;

export const CircleRing = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.BorderBlackBlue(0.3)};
  pointer-events: none;
`;
