import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  @media (max-width: 900px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  @media (max-width: 480px) {
    gap: 6.6px;
  }
`;

export const LeftBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  @media (max-width: 480px) {
    gap: 6.6px;
  }
`;
