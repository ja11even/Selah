import styled from "styled-components";
import { Heading } from "./Heading";
import { Quote } from "lucide-react";

const verses = [
  {
    id: 1,
    text: "Let them praise the name of the Lord, for he gave the command and they came into existence.",
    bookname: "Psalms",
    chapter: 148,
    verse: 5,
    color: "#DBF0FA",
    img: "/imgs/Land1.jpg",
  },
  {
    id: 3,
    text: "You must remember the Lord your God, for he is the one who gives ability to get wealth; if you do this he will confirm his covenant that he made by oath to your ancestors, even as he has to this day.",
    bookname: "Deuteronomy",
    chapter: 8,
    verse: 18,
    color: "#FFF4AC",
    img: "/imgs/Landing2.jpg",
  },
  {
    id: 4,
    text: "But I will keep watching for the Lord; I will wait for the God who delivers me. My God will listen to me.",
    bookname: "Micah",
    chapter: 7,
    verse: 7,
    color: "#C9DB75",
    img: "/imgs/Landing3.jpg",
  },
];

export default function Carousel() {
  return (
    <CCWrap>
      <CarouselContainer>
        <Heading as="h3">Explore Verses</Heading>
        <ContainerDiv>
          {verses.map((item, i) => (
            <ContainerOne key={i} color={item.color} img={item.img}>
              <Quote size={20} color="#f6f4f1" />
              <Verse>{`${item.bookname} ${item.chapter}:${item.verse}`}</Verse>
              <Text>{item.text}</Text>
            </ContainerOne>
          ))}
        </ContainerDiv>
      </CarouselContainer>
    </CCWrap>
  );
}

const CarouselContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: auto;
  max-width: 95%;
  margin-top:40px;
`;
const ContainerOne = styled.div`
  width: 100%;
  height: auto;
  min-height: 350px;
  border-radius: 15px;
  padding: 2rem;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-image: ${({ img }) => `url(${img})`};
  background-blend-mode: overlay;
  background-color: rgba(0, 0, 0, 0.4);
`;
const Text = styled.p`
  text-align: center;
  font-size: 1.3rem;
  margin-top: 15px;
  color: #f6f4f1;
`;
const Verse = styled.p`
  text-align: center;
  font-size: 1.22rem;
  margin-top: 10px;
  color: #f6f4f1;
`;
const ContainerDiv = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 20px;
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;
const CCWrap = styled.div`
  margin-top: 60px;
`;
