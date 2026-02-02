import styled from "styled-components";

const POINT_SIZE = 6;
const POINT_SIZE_ACTIVE = 56;
const HIT_AREA_INACTIVE = 24;
const HIT_AREA_ACTIVE = 56;

export const PointCircle = styled.span<{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $isActive }) => ($isActive ? POINT_SIZE_ACTIVE : POINT_SIZE)}px;
  height: ${({ $isActive }) => ($isActive ? POINT_SIZE_ACTIVE : POINT_SIZE)}px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.BorderBlackBlue(0.5)};
  background: ${({ $isActive, theme }) =>
    $isActive ? "#fff" : theme.colors.BlackBlue};
  color: ${({ theme }) => theme.colors.BlackBlue};
  font-family: ${({ theme }) => theme.typography.fontFamily.PTSans};
  font-size: 20px;
  font-weight: 400;
  line-height: 30px;
  letter-spacing: 0;
  text-align: left;
  flex-shrink: 0;
  overflow: hidden;
  transition:
    width 0.2s ease,
    height 0.2s ease,
    background 0.2s ease;

  [data-active="false"]:hover & {
    width: ${POINT_SIZE_ACTIVE}px;
    height: ${POINT_SIZE_ACTIVE}px;
    background: #fff;
  }
`;

export const PointContent = styled.span<{ $rotationDeg: number }>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  transform: rotate(${({ $rotationDeg }) => -$rotationDeg}deg);
`;

export const PointLabel = styled.span<{ $visible: boolean }>`
  position: absolute;
  left: calc(100% + 20px);
  top: 50%;

  transform: translateY(-50%)
    translateX(${({ $visible }) => ($visible ? "0" : "-8px")});

  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  visibility: ${({ $visible }) => ($visible ? "visible" : "hidden")};

  color: ${({ theme }) => theme.colors.BlackBlue};
  font-family: ${({ theme }) => theme.typography.fontFamily.PTSans};
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  white-space: nowrap;
`;

export const Point = styled.button<{
  $x: number;
  $y: number;
  $isActive: boolean;
}>`
  position: absolute;
  left: ${({ $x }) => $x}px;
  top: ${({ $y }) => $y}px;
  transform: translate(-50%, -50%);
  width: ${({ $isActive }) =>
    $isActive ? HIT_AREA_ACTIVE : HIT_AREA_INACTIVE}px;
  height: ${({ $isActive }) =>
    $isActive ? HIT_AREA_ACTIVE : HIT_AREA_INACTIVE}px;
  min-width: ${({ $isActive }) =>
    $isActive ? HIT_AREA_ACTIVE : HIT_AREA_INACTIVE}px;
  min-height: ${({ $isActive }) =>
    $isActive ? HIT_AREA_ACTIVE : HIT_AREA_INACTIVE}px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  pointer-events: auto;
  z-index: 2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;

  [data-active="true"]:hover ${PointCircle} {
    background: ${({ theme }) => theme.colors.BorderBlackBlue(0.3)};
  }
`;
