import styled from "styled-components";

export const Wrapper = styled.div`
  flex: 1;
  padding: 20px;
`;

export const SearchInput = styled.input`
  font-family: "Cabin", sans-serif;
  font-size: 15px;
  width: 550px;
  padding: 10px;
  margin-bottom: 20px;
`;

export const TrackCard = styled.div`
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 15px;
`;

export const TrackImage = styled.img`
  width: 150px;
  display: block;
`;

export const Name = styled.p`
  font-family: "Cabin", sans-serif;
  font-weight: 500;
  font-size: 16px;
`;

export const Artist = styled.p`
  font-family: "Cabin", sans-serif;
  font-weight: 400;
  font-size: 15px;
`;

export const Button = styled.button`
  background-color: #fcfdfe;
  border: solid 1px black;
  border-radius: 3px;
  font-family: "Cabin", sans-serif;
  font-size: 15px;
  padding: 8px 16px;
  cursor: pointer;
`;
