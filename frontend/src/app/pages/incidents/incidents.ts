import { Component, computed, signal } from '@angular/core';
import { IncidentStatus, DEMO_INCIDENTS, MaintenanceIncident } from '../../data/demo-data';

type IncidentFilter = 'All statuses' | IncidentStatus;

@Component({
  standalone: true,
  templateUrl: './incidents.html',
  styleUrl: './incidents.scss',
})
export class IncidentsPage {
  protected readonly incidents = DEMO_INCIDENTS;
  protected readonly statusOptions: IncidentFilter[] = ['All statuses', 'Open', 'In progress', 'Resolved'];
  protected readonly searchTerm = signal('');
  protected readonly statusFilter = signal<IncidentFilter>('All statuses');
  protected readonly activeCount = DEMO_INCIDENTS.filter((incident) => incident.status !== 'Resolved').length;
  protected readonly openCount = DEMO_INCIDENTS.filter((incident) => incident.status === 'Open').length;
  protected readonly progressCount = DEMO_INCIDENTS.filter((incident) => incident.status === 'In progress').length;
  protected readonly resolvedCount = DEMO_INCIDENTS.filter((incident) => incident.status === 'Resolved').length;

  protected readonly filteredIncidents = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const status = this.statusFilter();

    return this.incidents.filter((incident) => {
      const searchable = `${incident.id} ${incident.title} ${incident.stationName} ${incident.assignee}`.toLowerCase();
      return searchable.includes(search) && (status === 'All statuses' || incident.status === status);
    });
  });

  protected updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected updateStatus(event: Event): void {
    this.statusFilter.set((event.target as HTMLSelectElement).value as IncidentFilter);
  }

  protected statusClass(status: IncidentStatus): string {
    return status.toLowerCase().replace(' ', '-');
  }

  protected severityClass(severity: MaintenanceIncident['severity']): string {
    return severity.toLowerCase();
  }
}
