import styled from "styled-components";
import jp from "/imgs/Landing3.jpg";
import { fetchVerse } from "../Service/fetchVerse";
import { useEffect, useState } from "react";

export default function Verses() {
  const [verse, setVerse] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;
    const getThreeVerses = async () => {
      setLoading(true);
      try {
        const results = await Promise.all([
          fetchVerse(),
          fetchVerse(),
          fetchVerse(),
        ]);
        const formattedVerses = results.map((res) => {
          const randomIndex = Math.floor(Math.random() * 7) + 1;
          return {
            text: res[0].text,
            ref: `${res[0].bookname} ${res[0].chapter}:${res[0].verse}`,
            imageUrl: `/public/Img/${randomIndex}.jpg`,
          };
        });

        if (!isCancelled) {
          setVerse(formattedVerses);
        }
      } catch (error) {
        console.error("Error fetching verses:", error);
      } finally {
        setLoading(false);
      }
    };

    getThreeVerses();
    return () => {
      isCancelled = true;
    };
  }, []);

  console.log(verse);
  return (
    <VersesContainer>
      <Img src={jp} alt="images" />
    </VersesContainer>
  );
}

const VersesContainer = styled.div`
  border-radius: 10px;
  height: 530px;
  width: 70%;
  margin: auto;
`;

const Img = styled.img`
  height: 550px;
  width: 100%;
  border-radius: 15px;
`;
