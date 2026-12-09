import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChargerStation, DEMO_STATIONS } from '../../data/demo-data';

type StationFilter = 'all' | 'attention' | 'online';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './stations.html',
  styleUrl: './stations.scss',
})
export class StationsPage {
  protected readonly stations = DEMO_STATIONS;
  protected readonly searchTerm = signal('');
  protected readonly statusFilter = signal<StationFilter>('all');
  protected readonly totalChargers = DEMO_STATIONS.reduce((sum, station) => sum + station.totalChargers, 0);
  protected readonly availableChargers = DEMO_STATIONS.reduce((sum, station) => sum + station.availableChargers, 0);
  protected readonly needsAttention = DEMO_STATIONS.filter((station) => station.availableChargers < station.totalChargers).length;

  protected readonly filteredStations = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const filter = this.statusFilter();

    return this.stations.filter((station) => {
      const matchesSearch = `${station.name} ${station.address} ${station.city}`.toLowerCase().includes(search);
      const isAttention = station.availableChargers < station.totalChargers;
      const matchesStatus = filter === 'all' || (filter === 'attention' ? isAttention : !isAttention);
      return matchesSearch && matchesStatus;
    });
  });

  protected updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected updateFilter(event: Event): void {
    this.statusFilter.set((event.target as HTMLSelectElement).value as StationFilter);
  }

  protected availability(station: ChargerStation): number {
    return Math.round((station.availableChargers / station.totalChargers) * 100);
  }
}
