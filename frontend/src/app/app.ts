import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DEMO_INCIDENTS } from './data/demo-data';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly activeIncidentCount = DEMO_INCIDENTS.filter(
    (incident) => incident.status !== 'Resolved',
  ).length;
}
