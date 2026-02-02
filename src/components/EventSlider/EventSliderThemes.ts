import styled from "styled-components";

export const SliderSection = styled.section`
  position: relative;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding-top: 56px;
  z-index: 1;

  @media (max-width: 900px) {
    padding-top: clamp(19px, 4vw, 56px);
  }
`;

export const SliderContent = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
`;

export const SwiperArea = styled.div`
  flex: 1;
  min-width: 0;
`;

export const NavButton = styled.button<{ $left?: boolean }>`
  position: absolute;
  top: 34%;
  transform: translateY(-50%);
  ${({ $left }) => ($left ? "left: -50px;" : "right: -50px;")}
  z-index: 10;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  color: rgba(56, 119, 238, 1);
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  font-size: 2rem;
  line-height: 1;
  transition:
    background 0.2s,
    color 0.2s;

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }
`;
