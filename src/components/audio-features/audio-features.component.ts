import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { AudioFeatures } from '../../models/spotify.models';

interface FeatureDetail {
  name: string;
  value: number;
  description: string;
}

@Component({
  selector: 'app-audio-features',
  templateUrl: './audio-features.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AudioFeaturesComponent {
  features = input.required<AudioFeatures>();

  featureDetails = computed<FeatureDetail[]>(() => {
    const f = this.features();
    return [
      { name: 'Danceability', value: f.danceability, description: 'How suitable a track is for dancing.' },
      { name: 'Energy', value: f.energy, description: 'Perceptual measure of intensity and activity.' },
      { name: 'Valence', value: f.valence, description: 'Musical positiveness conveyed by a track.' },
      { name: 'Acousticness', value: f.acousticness, description: 'Confidence measure of whether the track is acoustic.' }
    ];
  });
}
