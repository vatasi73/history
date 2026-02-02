import styled from "styled-components";

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 20px;
  @media (max-width: 480px) {
    gap: 8.3px;
  }
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.BlackBlue};
  background: transparent;

  font-size: 40px;
  line-height: 1;
  padding: 0;

  cursor: pointer;
  color: ${({ theme }) => theme.colors.BlackBlue};

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
  @media (max-width: 480px) {
    width: 25px;
    height: 25px;
    font-size: 20px;
  }
`;

export const ButtonSpan = styled.span`
  transform: translateY(-4px);
  @media (max-width: 480px) {
    transform: translateY(-1px);
  }
`;
