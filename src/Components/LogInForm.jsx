import styled from "styled-components";
import LogInFormVertical from "./LogInFormVertical";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useSignIn } from "../Hooks/useSignIn";
import { Eye, EyeOff } from "lucide-react";

export default function LogInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const { formState } = useForm();
  const { errors } = formState;
  const signIn = useSignIn();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email && !password) return;
    signIn.mutate({ email, password });
  }

  return (
    <Form onSubmit={handleSubmit}>
      <EmailDiv>
        <LogInFormVertical label="EMAIL" error={errors?.email?.message}>
          <Input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </LogInFormVertical>
      </EmailDiv>
      <PasswordDiv>
        <LogInFormVertical label="PASSWORD" error={errors?.password?.message}>
          <InputWrapper>
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <VisibilityButton
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <StyledEye size={17} />
              ) : (
                <StyledEyeOff size={17} />
              )}
            </VisibilityButton>
          </InputWrapper>
        </LogInFormVertical>
      </PasswordDiv>
      <Button type="submit">Log in now</Button>
      <FPD>
        <ForgotPassword href="#">Forgot your password?</ForgotPassword>
      </FPD>
    </Form>
  );
}

const Form = styled.div``;
const EmailDiv = styled.div``;
const PasswordDiv = styled.div``;
const Input = styled.input`
  border: none;
  background-color: transparent;
  height: 44px;
  width: 100%;
  color: black;
  color: #3f4739;
  font-size: 1rem;
  border-radius: 5px;
  border: 1px solid #e1f4cb;
  padding: 0 1rem;
  caret-color: #e1f4cb;
  font-family: inherit;
  &:focus {
    outline: none;
  }
  &::placeholder {
    font-family: inherit;
  }
`;
const Button = styled.button`
  border: none;
  width: 100%;
  color: #e1f4cb;
  background-color: #3f4739;
  border-radius: 5px;
  padding: 1rem;
  font-size: 1.1rem;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
  &:hover {
    cursor: pointer;
  }
`;
const FPD = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
`;
const ForgotPassword = styled.a`
  text-decoration: underline;
  color: #3f4739;
  font-size: 0.95rem;
`;
const InputWrapper = styled.div`
  display: flex;
  align-items: center;
  position: relative;
`;
const VisibilityButton = styled.button`
  height: 45px;
  width: 45px;
  right: 0;
  border-radius: 5px;
  position: absolute;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: #3f4739;
  &:hover {
    background-color: #3f4739;
    color: #e1f4cb;
    cursor: pointer;
  }
`;
const StyledEye = styled(Eye)`
  position: absolute;
`;
const StyledEyeOff = styled(EyeOff)`
  position: absolute;
`;
