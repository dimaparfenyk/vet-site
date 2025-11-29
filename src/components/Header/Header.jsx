import {
  CallButton,
  HeaderContainer,
  HeaderNav,
  LogoBox,
  LogoImg,
  LogoLink,
  StyledHeader,
  StyledNavLink,
} from "./Header.styled";
import { StyledContainer } from "../Container/Container.styled";
import Logo from "../../images/logo1.png";

export const Header = () => {
  return (
    <StyledHeader>
      <StyledContainer>
        <HeaderContainer>
          <HeaderNav>
            <LogoLink to="/" exact="true">
              <LogoBox>
                <LogoImg src={Logo} alt="Logo" />
                <span>ZooVetService</span>
              </LogoBox>
            </LogoLink>

            <StyledNavLink to="/">Home</StyledNavLink>
            <StyledNavLink to="/about">About</StyledNavLink>
            <StyledNavLink to="/services"> Services</StyledNavLink>
            <StyledNavLink to="/team"> Team</StyledNavLink>
            <StyledNavLink to="/contacts"> Contacts</StyledNavLink>
          </HeaderNav>
          <CallButton href="tel:+380991211111">
            Call: +38 (099) 121 1111
          </CallButton>
        </HeaderContainer>
      </StyledContainer>
    </StyledHeader>
  );
};
