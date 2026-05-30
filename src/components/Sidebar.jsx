import { useAudio } from "../context/AudioContext.jsx";

import {
  Wrapper,
  Title,
  TrackName,
  ArtistName,
  Button,
} from "./Sidebar.styled.js";

export function Sidebar() {
 const { currentTrack, isPlaying, togglePlay, error } = useAudio();

  return (
    <Wrapper>
      <Title>Mini player</Title>

      {currentTrack ? (
        <>
          <TrackName>{currentTrack.name}</TrackName>
          <ArtistName>{currentTrack.artist_name}</ArtistName>

          <Button onClick={togglePlay}>{isPlaying ? "pause" : "play"}</Button>
        </>
      ) : (
        <TrackName>Choose track!</TrackName>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </Wrapper>
  );
}
