import { NavLink } from "react-router";
import { StyledHeader, StyledNavLink } from "./Header.styled";
import { StyledContainer } from "../Container/Container.styled";

export const Header = () => {
  return (
    <StyledHeader>
      <StyledContainer>
        <nav>
          <StyledNavLink to="/">Home</StyledNavLink>
          <StyledNavLink to="/about">About</StyledNavLink>
          <StyledNavLink to="/doctors"> Doctors</StyledNavLink>
          <StyledNavLink to="/contacts"> Contacts</StyledNavLink>
          <StyledNavLink to="/services"> Services</StyledNavLink>
        </nav>
      </StyledContainer>
    </StyledHeader>
  );
};
