import styled from "styled-components";
import { Heading } from "./Heading";
import LogInForm from "./LogInForm";
import iconsmiley from "/imgs/iconsmiley.webp";
import { X } from "lucide-react";
//import google from "/imgs/google.webp";
//import discord from "/imgs/discord.webp";

export default function LogInModal({ switchToSignup, onClose }) {
  return (
    <Backdrop> 
    <ModalContainer>
      <LeftContainer>
        <L1>
          <Heading as="h4">Welcome!</Heading>
        </L1>
        <L2>
          <Heading as="h6">S.</Heading>
          <Img src={iconsmiley} alt="icon" />
        </L2>
        <L3>
          <BottomText>
            Not a member yet?{" "}
            <span
              onClick={switchToSignup}
              style={{ textDecoration: "underline", cursor: "pointer" }}
            >
              Register now
            </span>
          </BottomText>
        </L3>
      </LeftContainer>
      <RightContainer>
        <IconDiv>
          <XIcon size={23} onClick={onClose} />
        </IconDiv>
        <R1>
          <Heading as="h5">Log in</Heading>
        </R1>
        <R2>
          <LogInForm />
        </R2>
        {
          /* 
          <R3>
            <RightBottomText>Or sign in with</RightBottomText>
            <Buttons>
              <GoogleButton>
                <ButtonImg src={google} />
                Google
              </GoogleButton>
              <DiscordButton>
                <ButtonImg src={discord} />
                Discord
              </DiscordButton>
            </Buttons>
          </R3>    
          */
        }
      </RightContainer>
    </ModalContainer>
    </Backdrop>
  );
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;
const ModalContainer = styled.div`
  width: 1000px;
  height: 500px;
  background-color: white;
  display: flex;
  border-radius: 15px;
  @media(max-width:767px){
  width:95%;
  flex-direction:column;
  height:700px;
  }
`;
const LeftContainer = styled.div`
  width: 50%;
  height: auto;
  background-color: #e1f4cb;
  border-top-left-radius: 15px;
  border-bottom-left-radius: 15px;
  border-bottom-right-radius:15px;
  border-top-right-radius:15px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  @media(max-width:767px){
  width:100%;
  height:50%;
  padding:1.5rem;
  }
`;
const RightContainer = styled.div`
  width: 50%;
  height: auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  @media(max-width:767px){
  width:100%;
  height:80%;
  }
`;
const L1 = styled.div``;
const L2 = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-top: 130px;
  justify-content: center;
  @media(max-width:767px){
  gap:1rem;
  margin-top:30px;
  }
`;
const L3 = styled.div`
  margin-top: auto;
  @media(max-width:767px){
  margin-top: 20px;
  padding-bottom:5px;
}
`;
const R1 = styled.div`
  margin-top: 20px;
`;
const R2 = styled.div`
  margin-top: 10px;
`;
const R3 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  margin-top: auto;
`;
const BottomText = styled.p`
  font-size: 1.2rem;
`;
const RightBottomText = styled.p`
  font-size: 1.1rem;
`;
const Img = styled.img`
  height: 150px;
  width: 150px;
  @media(max-width:767px){
  height:100px;
  width:100px;
  }
`;
const Buttons = styled.div`
  display: flex;
  flex-direction: row;
  margin-top: -10px;
  gap: 0.5rem;
  justify-content: center;
  width: 100%;
`;
const GoogleButton = styled.button`
  border: none;
  border: 1px solid #3f4739;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  background: transparent;
  font-family: inherit;
  gap: 0.5rem;
  border-radius: 5px;
  width: 100%;
  padding: 0.5rem;
  text-decoration: none;
  color: black;
  &:hover {
    cursor: pointer;
    background-color: #e1f4cb;
    color: #3f4739;
  }
`;
const DiscordButton = styled.button`
  border: none;
  border: 1px solid #3f4739;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  background: transparent;
  font-family: inherit;
  padding: 0.5rem;
  gap: 0.5rem;
  width: 100%;
  border-radius: 5px;
  text-decoration: none;
  color: black;
  &:hover {
    cursor: pointer;
    background-color: #e1f4cb;
    color: #3f4739;
  }
`;
const ButtonImg = styled.img`
  height: 25px;
  width: 25px;
`;
const XIcon = styled(X)`
  color: #3f4739;
  margin-left: auto;
  &:hover {
    cursor: pointer;
  }
`;
const IconDiv = styled.div`
  display: flex;
`;
