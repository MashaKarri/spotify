import { fetchTracks } from "../services/api.js";
import { useAudio } from "../context/AudioContext.jsx";
import { useEffect, useState } from "react";

import {
  Wrapper,
  SearchInput,
  TrackCard,
  TrackImage,
  Name,
  Artist,
  Button,
} from "./TrackList.styled.js";

export function TrackList() {
  const [tracks, setTracks] = useState([]);
  const [search, setSearch] = useState("");

  const { playTrack } = useAudio();

  useEffect(() => {
    fetchTracks(search)
      .then(setTracks)
      .catch((error) => console.error(error));
  }, [search]);

  return (
    <Wrapper>
      <h2>Tracks</h2>

      <SearchInput
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {tracks.map((track) => (
        <TrackCard key={track.id}>
          <TrackImage src={track.image} alt={track.name} width="120" />

          <Name>{track.name}</Name>
          <Artist>{track.artist_name}</Artist>

          <Button onClick={() => playTrack(track)}>Play</Button>
        </TrackCard>
      ))}
    </Wrapper>
  );
}
