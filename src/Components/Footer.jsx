import styled from "styled-components";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <FooterContainer>
      <FC>
        <LogoDiv>
          <Heading>S.</Heading>
          <HeaderText>Find God's peace in prayer</HeaderText>
        </LogoDiv>
        <FooterDiv>
          <FooterText>&copy; {new Date().getFullYear()} Selah</FooterText>
          <Menu>
            <Link to="/privacy-policy" style={{ textDecoration: "none" }}>
              <MenuItem>Privacy Policy</MenuItem>
            </Link>
            <Link to="/terms-of-service" style={{ textDecoration: "none" }}>
              <MenuItem>Terms of Service</MenuItem>
            </Link>
          </Menu>
        </FooterDiv>
      </FC>
    </FooterContainer>
  );
}

const FooterContainer = styled.div`
  background-color: #3f4739;
  padding: 1rem 0;
  margin-top: 180px;
`;
const LogoDiv = styled.div`
  line-height: 1.3;
  margin-top: 10px;
`;
const HeaderText = styled.p`
  font-size: 1.2rem;
  color: #e1f4cb;
`;
const FooterDiv = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
`;
const FooterText = styled.p`
  font-size: 1.1rem;
  color: #e1f4cb;
`;
const Menu = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;
const MenuItem = styled.li`
  color: #e1f4cb;
`;
const FC = styled.div`
  max-width: 90%;
  margin: auto;
`;
const Heading = styled.h2`
  color: #e1f4cb;
 font-size: 2.2rem;
 font-weight: 500;
  font-weight:600;
`;
