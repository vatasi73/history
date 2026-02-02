import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  align-items: center;
`;

export const Dot = styled.button<{ $isActive: boolean }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  border: none;
  padding: 0;
  cursor: pointer;
  background: ${({ $isActive, theme }) =>
    $isActive ? theme.colors.BlackBlue : theme.colors.BorderBlackBlue(0.4)};
  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.BorderBlackBlue(0.6)};
  }
`;
