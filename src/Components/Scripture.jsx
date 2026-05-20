import styled from "styled-components";
import { Heading } from "./Heading";
import fotc from "/imgs/fotc.webp";

export default function Scripture({ setAuthMode, setShowModal }) {
  return (
    <ScriptureContainer>
      <RightContainer>
        <Img src={fotc} alt="kneel" />
      </RightContainer>
      <LeftContainer>
        <Heading as="h2">Start your scripture journey today!</Heading>
        <SignUpButton
          onClick={() => {
            setAuthMode("signup");
            setShowModal(true);
          }}
        >
          Try Selah for Free
        </SignUpButton>
      </LeftContainer>
    </ScriptureContainer>
  );
}

const ScriptureContainer = styled.div`
  display: flex;
  max-width: 80%;
  margin: auto;
  margin-top: 110px;
  height: auto;
  @media (max-width: 767px) {
    flex-direction: column;
    max-width:93%;
    align-items:center;
    gap:0.5rem;
    margin-top:50px;
  }
`;
const LeftContainer = styled.div`
  width: 50%;
  height: auto;
  line-height: 1.1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  @media(max-width:767px){
  width:100%;
  justify-content:center;
  align-items:center;
  }
`;
const RightContainer = styled.div`
  width: 50%;
  height: auto;
  display: flex;
  justify-content: center;
  @media(max-width:767px){
  align-items:center;
  width:100%;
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
  border-radius: 50px;
  margin-top: 20px;
  &:hover {
    cursor: pointer;
  }
`;
const Img = styled.img`
  height: 200px;
  width: auto;
`;
