import { createGlobalStyle } from "styled-components";
import EditorsNoteWoff2 from "../assets/fonts/EditorsNote-Light.woff2";
import EditorsNoteWoff from "../assets/fonts/EditorsNote-Light.woff";

export const FontStyles = createGlobalStyle`
@font-face {
    font-family: 'MyFont';
    src: url(${EditorsNoteWoff2}) format('woff2'),
    url(${EditorsNoteWoff}) format('woff');
    font-weight: 300;
    font-style: normal;
    font-display: block;
}
`;
