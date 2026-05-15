import styled from "styled-components";
import PlainNavbar from "../Components/PlainNavbar";
import { Heading } from "../Components/Heading";

export default function Terms() {
  return (
    <TermsContainer>
      <PlainNavbar />
      <Content>
        <Header>
          <Heading as="h2">Terms of Service</Heading>
          <HeaderText>
            <span style={{ fontWeight: "bold" }}>Last updated:</span> January
            2026
          </HeaderText>
        </Header>
        <Text>
          By using Selah, you agree to these Terms of Service. Please read them
          carefully.
        </Text>
        <One>
          <Heading as="h4">1. Use of the App</Heading>
          <Text>
            Selah is a faith based application designed to provide Bible verses
            for reflection, prayer and encouragement.
          </Text>
          <Text>You agree to:</Text>
          <Lists>
            <List>Use the app respectfully and lawfully.</List>
            <List>
              Not misuse, disrupt, or attempt to harm the app or its users.
            </List>
          </Lists>
        </One>
        <Two>
          <Heading as="h4">2. Accounts</Heading>
          <Text>If you create an account:</Text>
          <Lists>
            <List>You are responsible for maintaining its security.</List>
            <List>You must provide accurate information.</List>
            <List>You may delete your account at any time.</List>
          </Lists>
          <Text>
            We reserve the right to suspend accounts that violate these terms
          </Text>
        </Two>
        <Three>
          <Heading as="h4">3. Content Disclaimer </Heading>
          <Text>
            Bible verses and images are provided for spiritual encouragement
            only.
          </Text>
          <Text>Selah:</Text>
          <Lists>
            <List>
              Does not provide professional, medical, or legal advice.
            </List>
            <List>
              Is not a substitue for pastoral or professional counseling.
            </List>
          </Lists>
        </Three>
        <Four>
          <Heading as="h4">4. Intellectual Property</Heading>
          <Text>
            All app content, branding, and design belong to Selah or its
            licensors.
          </Text>
          <Text>You may not:</Text>
          <Lists>
            <List>
              Copy or redistribute the app's content without permission.
            </List>
            <List>Use Selah's branding without authorization.</List>
          </Lists>
        </Four>
        <Five>
          <Heading as="h4">5. Third-Party Services</Heading>
          <Text>
            Selah uses third-party APIs for Bible verses and images. We are not
            responsible for outages or changes made by these services.
          </Text>
        </Five>
        <Six>
          <Heading as="h4">6. Limitation of Liabilty</Heading>
          <Text>Selah is provided "as is."</Text>
          <Text>We are not liable for:</Text>
          <Lists>
            <List>Interruption or errors.</List>
            <List>Loss of data.</List>
            <List>Indirect or consequential damages.</List>
          </Lists>
          <Text>Use of the app is at your own discretion.</Text>
        </Six>
        <Seven>
          <Heading as="h4">7. Termination</Heading>
          <Text>
            We may suspend or terminate access to Selah if these Terms are
            violated.
          </Text>
        </Seven>
        <Eight>
          <Heading as="h4">8. Changes to These Terms</Heading>
          <Text>
            We may update these Terms from time to time. Continued use of Selah
            after changes means you accept the updated Terms.
          </Text>
        </Eight>
        <Nine>
          <Heading as="h4">9. Contact</Heading>
          <Text>For questions about these Terms, contact:</Text>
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
    </TermsContainer>
  );
}

const TermsContainer = styled.div`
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
