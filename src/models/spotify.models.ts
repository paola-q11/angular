export interface Track {
  id: string;
  name: string;
  artist: string;
  albumArtUrl: string;
  duration_ms: number;
}

export interface Artist {
  id: string;
  name: string;
  genre: string;
  imageUrl: string;
}

export interface AudioFeatures {
  danceability: number;
  energy: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  speechiness: number;
}

export interface SpotifyData {
  topTracks: Track[];
  topArtists: Artist[];
  audioFeatures: AudioFeatures;
}
