import styled from "styled-components";
import { Heading } from "./Heading";
import { useEffect, useState } from "react";
import ModalSwitch from "./ModalSwitch";
import { Link } from "react-router-dom";
import { AlignJustify, PawPrint, X } from "lucide-react";

export default function Navbar({
  showModal,
  setShowModal,
  authMode,
  setAuthMode,
}) {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setScroll]);

  return (
    <Nav scroll={scroll}>
      <NavContainer>
        <Logo>
          <PageLink to="/">
            <Heading as="h2">S.</Heading>
          </PageLink>
        </Logo>
        <ButtonsContainer>
          <LogInButton
            onClick={() => {
              setAuthMode("login");
              setShowModal(true);
            }}
          >
            Log In
          </LogInButton>
          <SignUpButton
            onClick={() => {
              setAuthMode("signup");
              setShowModal(true);
            }}
          >
            Try Selah for Free
          </SignUpButton>
        </ButtonsContainer>
        <HamburgerDiv onClick={()=>setShowModal(true)}>
          <AlignJustify color="#3f4739" size={25} />
        </HamburgerDiv>
      </NavContainer>
      <ModalSwitch
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        authMode={authMode}
        setAuthMode={setAuthMode}
      />
    </Nav>
  );
}

const Nav = styled.nav`
  z-index: 100;
  position: fixed;
  top: 0;
  width: 100%;
  padding: 0.6rem 3rem;
  height: 70px;
  transition: background-color 0.3s ease, backdrop-filter 0.3s ease;
  background-color: ${({ scroll }) => (scroll ? "rgba(0,0,0,0,0)" : "#e1f4cb")};
  backdrop-filter: ${({ scroll }) => (scroll ? "blur(6px)" : "none")};
  @media (max-width: 1024px) {
    width: 100%;
    padding: 0.5rem 1.5rem;
  }
  @media (max-width: 767px) {
    width: 100%;
    padding: 0.5rem 1rem;
  }
`;
const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 767px) {
    max-width: 100%;
  }
`;
const Logo = styled.div``;
const ButtonsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  @media (max-width: 1024px) {
    display: none;
  }
  @media (max-width: 767px) {
    display: none;
  }
`;
const LogInButton = styled.button`
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  background-color: transparent;
  &:hover {
    cursor: pointer;
  }
`;
const SignUpButton = styled.button`
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  background-color: #3f4739;
  color: #e1f4cb;
  border-radius: 30px;
  &:hover {
    cursor: pointer;
  }
`;
const PageLink = styled(Link)`
  text-decoration: none;
`;
const HamburgerDiv = styled.div`
border:1px solid red;
  display: none;
  @media (max-width: 1024px) {
    display: block;
  }
  @media (max-width: 727px) {
    display: block;
    justify-content: center;
    margin-top: 4px;
  }
`;
