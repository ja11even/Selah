import styled from "styled-components";
import { Heading } from "./Heading";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PlainNavbar() {
  const [plainScroll, setPlainScroll] = useState(false);

  useEffect(() => {
    const handlePlainScroll = () => {
      setPlainScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", handlePlainScroll);
    return () => window.removeEventListener("scroll", handlePlainScroll);
  }, [setPlainScroll]);

  return (
    <Nav plainScroll={plainScroll}>
      <NavContainer>
        <Logo>
          <PageLink to="/">
            <Heading as="h2">S.</Heading>
          </PageLink>
        </Logo>
      </NavContainer>
    </Nav>
  );
}

const Nav = styled.nav`
  z-index: 100;
  position: fixed;
  top: 0;
  width: 100%;
  padding: 0.5rem 3rem;
  height: 70px;
  transition: background-color 0.3s ease, backdrop-filter 0.3s ease;
  background-color: ${({ plainScroll }) =>
    plainScroll ? "rgba(0,0,0,0,0)" : "#e1f4cb"};
  backdrop-filter: ${({ plainScroll }) => (plainScroll ? "blur(6px)" : "none")};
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
const PageLink = styled(Link)`
  text-decoration: none;
`;
