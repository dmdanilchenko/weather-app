import React from "react";
import styled from "styled-components";

const Form = styled.div`
  display: flex;
  margin: 20px 0;
  gap: 10px;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 16px;
`;

const Button = styled.button`
  background: #60a5fa;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #3b82f6;
  }
`;

interface Props {
    city: string;
    setCity: (value: string) => void;
    onSearch: () => void;
}

const SearchBar: React.FC<Props> = ({ city, setCity, onSearch }) => {
    return (
        <Form>
            <Input
                type="text"
                placeholder="Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <Button onClick={onSearch}>Search</Button>
        </Form>
    );
};

export default SearchBar;
