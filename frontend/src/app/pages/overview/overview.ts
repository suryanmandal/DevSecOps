import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEMO_INCIDENTS, DEMO_STATIONS } from '../../data/demo-data';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
})
export class OverviewPage {
  protected readonly stations = DEMO_STATIONS;
  protected readonly activeIncidents = DEMO_INCIDENTS.filter((incident) => incident.status !== 'Resolved');
  protected readonly totalChargers = DEMO_STATIONS.reduce((total, station) => total + station.totalChargers, 0);
  protected readonly availableChargers = DEMO_STATIONS.reduce((total, station) => total + station.availableChargers, 0);
  protected readonly offlineChargers = this.totalChargers - this.availableChargers;
  protected readonly availability = computed(() => Math.round((this.availableChargers / this.totalChargers) * 100));
}
