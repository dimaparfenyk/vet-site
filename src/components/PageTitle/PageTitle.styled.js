import styled from "styled-components";

export const Title = styled.h1`
  max-width: 1180px;
  margin: 0 auto;
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.pageTitleSize.lg};
  font-weight: 600;
`;
