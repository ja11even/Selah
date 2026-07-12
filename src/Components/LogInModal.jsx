import styled from "styled-components";
import { Heading } from "./Heading";
import LogInForm from "./LogInForm";
import { X } from "lucide-react";

export default function LogInModal({ switchToSignup, onClose }) {
  return (
    <Backdrop onClick={onClose}> 
    <ModalContainer onClick={(e)=> e.stopPropagation()}>
      <RightContainer>
        <IconDiv>
          <XIcon size={23} onClick={onClose} />
        </IconDiv>
        <R1>
          <Heading as="h5">Sign In</Heading>
        </R1>
        <R2>
          <LogInForm />
        </R2>
        <FooterText>
          Don't have an account? <Text onClick={switchToSignup}>Create one</Text>
        </FooterText>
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
  width: 500px;
  height: auto;
  background-color: white;
  display: flex;
  border-radius: 15px;
  @media(max-width:767px){
  width:90%;
  flex-direction:column;
  }
`;
const RightContainer = styled.div`
  width: 100%;
  height: auto;
  padding:2rem;
  display: flex;
  flex-direction: column;
  @media(max-width:767px){
  width:100%;
  height:80%;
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

const ButtonImg = styled.img`
  height: 25px;
  width: 25px;
`;
const XIcon = styled(X)`
  color: #9ae600;
  margin-left: auto;
  &:hover {
    cursor: pointer;
  }
`;
const IconDiv = styled.div`
  display: flex;
`;

const FooterText = styled.p`
font-size:1.1rem;
text-align:center;
margin-top:25px;
color: #3f4739;
`
const Text = styled.span`
color: #9ae600;
text-decoration:underline;
&:hover{
cursor:pointer;
}
`