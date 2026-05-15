import styled from "styled-components";
import PlainNavbar from "../Components/PlainNavbar";
import { Heading } from "../Components/Heading";

export default function Privacy() {
  return (
    <PrivacyContainer>
      <PlainNavbar />
      <Content>
        <Header>
          <Heading as="h2">Privacy Policy</Heading>
          <HeaderText>
            <span style={{ fontWeight: "bold" }}>Last updated:</span> January
            2026
          </HeaderText>
        </Header>
        <Text>
          Welcome to Selah. Your privacy matters to us, and we are commited to
          protecting it. This Privacy Policy explains how we collect, use and
          safeguard your information when you use our application.
        </Text>
        <One>
          <Heading as="h4">1. Information We Collect</Heading>
          <Text>
            We collect only the information necessary to provide and improve
            Selah.
          </Text>
          <br />
          <Heading as="h5">a. Information You Provide</Heading>
          <Lists>
            <List>
              Account information (such as email address, if you create an
              account)
            </List>
            <List>Preferences related to verses or app usage.</List>
          </Lists>
          <Heading as="h5">b. Automatically Collected Information</Heading>
          <Lists>
            <List>Basic usage data (such as pages viewed or interactions)</List>
            <List>
              Device and browser information (for performance and security)
            </List>
          </Lists>
          <Text>We do not collect sensitive personal data unnecessarily.</Text>
        </One>
        <Two>
          <Heading as="h4">2. How We Use Your Information</Heading>
          <Text>Your information is used to :</Text>
          <Lists>
            <List>Deliver Bible verses and app features.</List>
            <List>Improve app performance and user experience.</List>
            <List>Maintain security and prevent misuse.</List>
            <List>Communicate important updates (if applicable)</List>
          </Lists>
          <Text>We do not sell, rent, or trade your personal information.</Text>
        </Two>
        <Three>
          <Heading as="h4">3. Bible Verses & Images</Heading>
          <Text>
            Selah displays Bible verses and background images sourced from
            third-party APIs. These services may have their own privacy
            practices, which we encourage you to review.
          </Text>
          <Text>
            Selah does not track or profile users based on verse interactions.
          </Text>
        </Three>
        <Four>
          <Heading as="h4">4. Cookies & Analytics</Heading>
          <Text>We may use minimal cookies or analytics tools to:</Text>
          <Lists>
            <List>Understand app usage.</List>
            <List>Improve reliabilty and performance.</List>
          </Lists>
          <Text>These tools do not track you across other websites.</Text>
        </Four>
        <Five>
          <Heading as="h4">5. Data Security</Heading>
          <Text>
            We take reasonable measures to protect your information using modern
            security practices. However, no method of transmission over the
            internet is 100% secure.
          </Text>
        </Five>
        <Six>
          <Heading as="h4">6. Children's Privacy</Heading>
          <Text>
            Selah is not intended for children under the age of 13. We do not
            knowingly collect personal information from children.
          </Text>
        </Six>
        <Seven>
          <Heading as="h4">7. Your Rights</Heading>
          <Text>Depending on your location, you may have the right to:</Text>
          <Lists>
            <List>Access your personal data.</List>
            <List>Request deletion of your data.</List>
            <List>Correct inaccurate information.</List>
          </Lists>
          <Text>You can contact us to exercise these rights.</Text>
        </Seven>
        <Eight>
          <Heading as="h4">8. Changes to This Policy</Heading>
          <Text>
            We may update this Privacy Policy from time to time. Updates will be
            reflected on this page with a revised date.
          </Text>
        </Eight>
        <Nine>
          <Heading as="h4">9. Contact Us</Heading>
          <Text>
            If you have questions or concerns about this Privacy Policy, please
            contact us at:
          </Text>
          <a
            href="mailto:elijahhyson1@gmail.com"
            style={{
              textDecoration: "none",
              color: "#3f4739",
              fontSize: "1.2rem",
            }}
          >
            elijahhyson1@gmail.com
          </a>
        </Nine>
      </Content>
    </PrivacyContainer>
  );
}

const PrivacyContainer = styled.div`
  min-height: 100dvh;
  padding-top: 10px;
  background-color: #e1f4cb;
  @media (max-width: 1024px) {
  }
  @media (max-width: 767px) {
  }
`;
const Content = styled.div`
  max-width: 70%;
  margin: auto;
  margin-top: 50px;
  padding-top: 40px;
  padding-bottom: 50px;
  @media (max-width: 1024px) {
    max-width: 80%;
  }
  @media (max-width: 767px) {
    max-width: 88%;
  }
`;
const Header = styled.div`
  line-height: 1.4;
  margin-bottom: 20px;
`;
const HeaderText = styled.p`
  font-size: 1.1rem;
  color: #3f4739;
`;
const Text = styled.p`
  font-size: 1.2rem;
  line-height: 1.3;
  @media (max-width: 767px) {
    width: 100%;
    font-size: 1.15rem;
  }
`;
const One = styled.div`
  margin-top: 40px;
`;
const Two = styled.div`
  margin-top: 40px;
`;
const Three = styled.div`
  margin-top: 40px;
`;
const Four = styled.div`
  margin-top: 40px;
`;
const Five = styled.div`
  margin-top: 40px;
`;
const Six = styled.div`
  margin-top: 40px;
`;
const Seven = styled.div`
  margin-top: 40px;
`;
const Eight = styled.div`
  margin-top: 40px;
`;
const Nine = styled.div`
  margin-top: 40px;
`;
const Lists = styled.ul`
  list-style: none;
`;
const List = styled.li`
  font-size: 1.15rem;
`;
