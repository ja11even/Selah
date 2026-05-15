import styled from "styled-components";
import { Heading } from "./Heading";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const TData = [
  {
    id: 1,
    name: "Teresa",
    date: "Jan 4, 2025",
    testimonial:
      "This app has become part of my quiet time. The verses paired with the images genuinely calm my mind, giving me moments of peace I look forward to.",
    color: "#F4DEFE",
  },
  {
    id: 2,
    name: "Elijah",
    date: "Mar 15, 2024",
    testimonial:
      "Whenever I feel overwhelmed, I scroll for a few minutes and feel grounded again through Scripture. It’s become my little daily reset.",
    color: "#FFF4AC",
  },
  {
    id: 3,
    name: "Bena",
    date: "Dec 14, 2024",
    testimonial:
      "Seeing Bible verses presented this way makes me slow down and really reflect on them, giving me moments of calm in a busy day.",
    color: "#C9DB75",
  },
  {
    id: 4,
    name: "Daniel",
    date: "Dec 12, 2023",
    testimonial:
      "It's simple, peaceful, and centered on God's word. Exactly what I needed to start my day with the right focus.",
    color: "#DBF0FA",
  },
  {
    id: 6,
    name: "Francesca",
    date: "Feb 20, 2024",
    testimonial:
      "It's helped me build a habit of reading God's word daily without feeling pressured, and that consistency has meant a lot to me.",
    color: "#F4DEFE",
  },
  {
    id: 7,
    name: "John",
    date: "Oct 1, 2025",
    testimonial:
      "It's like a gentle reminder that God is present, even in stressful moments, and that I don't have to carry everything alone.",
    color: "#FFF4AC",
  },
  {
    id: 8,
    name: "Ngozi",
    date: "Nov 5, 2023",
    testimonial:
      "Some days I don't even know what to pray. The verses here often say exactly what my heart needs and help bring a sense of calm.",
    color: "#C9DB75",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const next = () => {
    setActiveIndex((prev) => Math.min(prev + 1, TData.length - 1));
  };
  const prev = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  };
  return (
    <TCWrap>
      <TestimonialsContainer>
        <Heading as="h3">From the Selah Community</Heading>
      </TestimonialsContainer>
      <TestimonialWrapper>
        <Track activeIndex={activeIndex}>
          {TData.map((t, i) => (
            <Card key={i} color={t.color}>
              <IconDiv>
                <Quote />
              </IconDiv>
              <TestimonialText>{t.testimonial}</TestimonialText>
              <TestimonialName>{t.name}</TestimonialName>
              <TestimonialDate>{t.date}</TestimonialDate>
            </Card>
          ))}
        </Track>
        {activeIndex > 0 && (
          <LeftButton onClick={prev}>
            <ChevronLeft size={21} />
          </LeftButton>
        )}
        {activeIndex < TData.length - 1 && (
          <RightButton onClick={next}>
            <ChevronRight size={21} />
          </RightButton>
        )}
      </TestimonialWrapper>
    </TCWrap>
  );
}

const TestimonialsContainer = styled.div`
  max-width: 93%;
  margin: auto;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;
const TestimonialWrapper = styled.div`
  height: 400px;
  margin-top: 20px;
  position: relative;
  overflow: hidden;
  padding: 0 4%;
  &:hover button {
    opacity: 1;
  }
`;
const TCWrap = styled.div`
  margin-top: 70px;
`;
const Track = styled.div`
  display: flex;
  gap: 30px;
  transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  transform: ${({ activeIndex }) =>
    `translateX(calc(-${activeIndex} * (99% + 30px) + 0.5%))`};
`;
const Card = styled.div`
  height: 400px;
  border-radius: 15px;
  min-width: 99%;
  flex-shrink: 0;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: ${({ color }) => color};
  @media (max-width: 1024px) {
  }
  @media (max-width: 767px) {
  }
`;
const IconDiv = styled.div``;
const Arrow = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  opacity: 0;
  transition: opacity 0.3s;
  border: none;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5rem;
  background-color: #3f4739;
  color: #e1f4cb;
  &:hover {
    cursor: pointer;
  }
`;
const LeftButton = styled(Arrow)`
  left: 15px;
`;
const RightButton = styled(Arrow)`
  right: 15px;
`;
const TestimonialText = styled.p`
  margin-top: 70px;
  font-size: 1.9rem;
  width: 1000px;
  text-align: center;
`;
const TestimonialName = styled.p`
  margin-top: auto;
  font-size: 1.5rem;
`;
const TestimonialDate = styled.p`
  font-size: 1.1rem;
`;
