import styled from "styled-components";
import { NavLink } from "react-router";

export const StyledHeader = styled.header`
  padding: 48px 0 24px;
  color: #fff;
  background-color: #1bae70;
`;

export const LogoBox = styled.div`
  display: flex;
  align-items: center;
  font-size: 24px;
  font-weight: 700;
  color: #fff;
`;

export const LogoImg = styled.img`
  width: 100px;
`;

export const LogoLink = styled(NavLink)`
  margin-right: clamp(12px, 4vw, 48px);
`;

export const StyledNavLink = styled(NavLink)`
  padding: 16px 0;
  font-size: 20px;

  &::after {
    content: "";
    display: block;
    height: 2px;

    background-color: #fff;
    transition: width 0.3s;
    width: 0;
  }
  &:hover::after,
  &.active::after {
    width: 100%;
  }
`;

export const HeaderNav = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(16px, 4vw, 40px);
`;

export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CallButton = styled.a`
  display: inline-block;
  margin-left: auto;
  padding: 14px 32px;
  border: 2px solid #fff;
  border-radius: 8px;
  background-color: transparent;
  transition: all 0.3s ease;
  color: ${({ theme }) => theme.colors.white};

  &:hover {
    background-color: #fff;
    color: #1bae70;
  }
`;
