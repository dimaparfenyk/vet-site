import styled from "styled-components";

export const StyledContainer = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 10px;

  @media (min-width: 768px) {
    padding: 0 10px;
  }

  @media (min-width: 1280px) {
    padding: 0 15px;
  }
`;
