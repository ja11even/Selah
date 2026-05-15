import styled from "styled-components";
import SignUpFormVertical from "./SignUpFormVertical";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useSignUp } from "../Hooks/useSignUp";
import { Eye, EyeOff } from "lucide-react";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { formState, register, handleSubmit, reset } = useForm();
  const { errors } = formState;
  const signUp = useSignUp();

  function onSubmit({ email, password, userName }) {
    signUp.mutate(
      { email, password, userName },
      {
        onSuccess: () => reset(),
      }
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <UsernameDiv>
        <SignUpFormVertical label="USERNAME" error={errors?.username?.message}>
          <Input
            type="text"
            id="userName"
            placeholder="Enter your username"
            {...register("userName", { required: "Username is required" })}
          />
        </SignUpFormVertical>
      </UsernameDiv>
      <EmailDiv>
        <SignUpFormVertical label="EMAIL" error={errors?.email?.message}>
          <Input
            type="email"
            id="email"
            placeholder="Enter your email"
            {...register(
              "email",
              { required: "Email address is required" },
              {
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Enter a valid email",
                },
              }
            )}
          />
        </SignUpFormVertical>
      </EmailDiv>
      <PasswordDiv>
        <SignUpFormVertical label="PASSWORD" error={errors?.password?.message}>
          <InputWrapper>
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Create a strong password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "At least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[!@#$%^&*])(?=.*\d).+$/,
                  message: "Must include a number and special character",
                },
              })}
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
        </SignUpFormVertical>
      </PasswordDiv>
      <Button type="submit">Create Account</Button>
    </Form>
  );
}

const Form = styled.div``;
const UsernameDiv = styled.div``;
const PasswordDiv = styled.div``;
const EmailDiv = styled.div``;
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
