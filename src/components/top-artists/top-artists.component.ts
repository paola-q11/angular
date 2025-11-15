import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Artist } from '../../models/spotify.models';

@Component({
  selector: 'app-top-artists',
  templateUrl: './top-artists.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage]
})
export class TopArtistsComponent {
  artists = input.required<Artist[]>();
}
