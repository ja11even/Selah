import styled from "styled-components";

export default function SignUpFormVertical({ label, children, error }) {
  return (
    <StyledForm>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledForm>
  );
}

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.5rem 0;
  flex: 1;
`;
const Label = styled.label`
  font-size: 0.9rem;
   color: #9ae600;
`;
const Error = styled.span`
  color: red;
  font-size: 0.9rem;
`;
