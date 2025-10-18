import React from "react";
import styled from "styled-components";

const ErrorText = styled.p`
  color: #ef4444;
  font-weight: 500;
  margin-top: 10px;
`;

interface Props {
    message: string;
}

const ErrorMessage: React.FC<Props> = ({ message }) => (
    <ErrorText>{message}</ErrorText>
);

export default ErrorMessage;
