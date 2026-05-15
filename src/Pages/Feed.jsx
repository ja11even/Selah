import { CircleUserRound, Heart, House } from "lucide-react";
import styled from "styled-components";
import Verses from "../Components/Verses";
import { Heading } from "../Components/Heading";

export default function Feed() {
  return (
    <FeedContainer>
      <>
      <HeaderDiv>
        <Heading as="h2">Selah</Heading>
      </HeaderDiv>
      <Verses />
      <BottomNavigation>
        <LikesDiv>
          <Heart size={25} color="#3f4739" fill="#3f4739" />
        </LikesDiv>
        <HomeDiv>
          <House size={25} color="#3f4739" />
        </HomeDiv>
        <AccountDiv>
          <CircleUserRound size={25} color="#3f4739" />
        </AccountDiv>
      </BottomNavigation>
      </>
    </FeedContainer>
  );
}

const FeedContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #e1f4cb;
  height: 100dvh;
  padding-top: 20px;
`;
const LikesDiv = styled.div``;
const HomeDiv = styled.div``;
const AccountDiv = styled.div``;
const BottomNavigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5rem;
  margin-top: auto;
  padding: 1rem 2.5rem;
  border:1px solid #3f4739;
  margin:auto;
  border-radius:15px;

`;
const HeaderDiv =  styled.div`
display:flex;
justify-content:center;
align-items:center;`