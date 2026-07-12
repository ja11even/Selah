import styled, { css } from "styled-components";

export const Heading = styled.h1`
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 3.5rem;
      font-weight: 500;
      color: #3f4739;
      line-height:1;
      overflow-y:hidden;
      @media (max-width: 767px) {
        font-size: 3.3rem;
        max-width: 350px;
      }
    `}
  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 2.2rem;
      font-weight: 500;
      color: #3f4739;
      text-align:center;
      overflow-y:hidden;
      font-weight:600;
      @media (max-width: 767px) {
        font-size: 2rem;
        max-width: 350px;
      }
    `}
    ${(props) =>
    props.as === "h3" &&
    css`
      font-size: 1.9rem;
      font-weight: 500;
      color: #3f4739;
      padding-left:10px;
    `}
    ${(props) =>
    props.as === "h4" &&
    css`
      font-size: 2rem;
      font-weight: 500;
      color: #3f4739;
      @media (max-width: 1024px) {
        font-size: 1.8rem;
      }
      @media (max-width: 767px) {
        font-size: 1.6rem;
      }
    `}
    ${(props) =>
    props.as === "h5" &&
    css`
      font-size: 2rem;
      font-weight: 500;
      color: #3f4739;
      @media (max-width: 1024px) {
        font-size: 1.6rem;
      }
      @media (max-width: 767px) {
        font-size: 1.6rem;
      }
    `}
    ${(props) =>
    props.as === "h6" &&
    css`
      font-size: 6rem;
      font-weight: 500;
      color: #3f4739;
    `}
`;
