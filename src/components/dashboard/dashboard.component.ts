import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { TopTracksComponent } from '../top-tracks/top-tracks.component';
import { TopArtistsComponent } from '../top-artists/top-artists.component';
import { AudioFeaturesComponent } from '../audio-features/audio-features.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TopTracksComponent, TopArtistsComponent, AudioFeaturesComponent],
})
export class DashboardComponent {
  dataService = inject(DataService);

  topTracks = this.dataService.topTracks;
  topArtists = this.dataService.topArtists;
  audioFeatures = this.dataService.audioFeatures;
  loading = this.dataService.loading;
}
