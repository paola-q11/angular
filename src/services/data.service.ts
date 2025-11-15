import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { SpotifyData, Track, Artist, AudioFeatures } from '../models/spotify.models';

const initialState: SpotifyData = {
  topTracks: [],
  topArtists: [],
  audioFeatures: {
    danceability: 0,
    energy: 0,
    valence: 0,
    acousticness: 0,
    instrumentalness: 0,
    speechiness: 0,
  }
};

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private http = inject(HttpClient);
  
  private dataState = toSignal(
    this.http.get<SpotifyData>('src/assets/sample-data.json'), 
    {initialValue: initialState}
  );

  public topTracks = computed(() => this.dataState().topTracks);
  public topArtists = computed(() => this.dataState().topArtists);
  public audioFeatures = computed(() => this.dataState().audioFeatures);
  public loading = computed(() => this.dataState() === initialState);

}
