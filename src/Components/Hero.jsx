import styled from "styled-components";
import { Heading } from "./Heading";
import mock from "/imgs/slim.png";
import Navbar from "./Navbar";
export default function Hero({ setShowModal, setAuthMode }) {
  return (
    <>
    <HeroContainer>
      <LeftContainer>
        <Header>
          <Heading as="h1">Find God's Peace in Prayer</Heading>
          <LCText>Explore God's word one verse at a time.</LCText>
        </Header>
        <SignUpButton
          onClick={() => {
            setAuthMode("signup");
            setShowModal(true);
          }}
          >
          Try Selah for Free
        </SignUpButton>
      </LeftContainer>
      <RightContainer>
        <Img src={mock} alt="mockup" />
      </RightContainer>
    </HeroContainer>
          </>
  );
}

const HeroContainer = styled.div`
  max-width: 93%;
  margin: auto;
  display: flex;
  padding-top: 50px;
  height: auto;
  justify-content: space-between;
  @media (max-width: 1024px) {
    flex-direction: column;
  }
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;
const LeftContainer = styled.div`
  margin-top: 190px;
  width: 50%;
  @media (max-width: 1024px) {
    width: 100%;
    margin-top: 110px;
  }
  @media (max-width: 767px) {
    width: 100%;
    margin-top: 70px;
  }
`;
const RightContainer = styled.div`
  width: 50%;
  display: flex;
  justify-content: center;
  margin-top: 50px;
  @media (max-width: 1024px) {
    width: 100%;
  }
  @media (max-width: 767px) {
    width: 100%;
  }
`;
const LCText = styled.p`
  font-size: 1.5rem;
  color: #3f4739;
  margin-top:15px;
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
  border-radius: 50px;
  margin-top: 25px;
  &:hover {
    cursor: pointer;
  }
`;
const Header = styled.div`
  line-height: 1.2;
`;
const Img = styled.img`
  height: 500px;
`;
