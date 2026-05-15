import styled from "styled-components";
import Carousel from "../Components/Carousel";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Testimonials from "../Components/Testimonials";
import Footer from "../Components/Footer";
import Scripture from "../Components/Scripture";
import { useState } from "react";

export default function LandingPage() {
  const [showModal, setShowModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  return (
    <>
      <LandingPageContainer>
        <Navbar
          showModal={showModal}
          setShowModal={setShowModal}
          authMode={authMode}
          setAuthMode={setAuthMode}
        />
        <Hero
          showModal={showModal}
          setShowModal={setShowModal}
          authMode={authMode}
          setAuthMode={setAuthMode}
        />
        <Testimonials />
        <Scripture
          showModal={showModal}
          setShowModal={setShowModal}
          authMode={authMode}
          setAuthMode={setAuthMode}
        />
        <Carousel />
        <Footer />
      </LandingPageContainer>
    </>
  );
}

const LandingPageContainer = styled.div`
  min-height: 100dvh;
  background-color: #e1f4cb;
  padding-top:70px;
margin:0;

`;
