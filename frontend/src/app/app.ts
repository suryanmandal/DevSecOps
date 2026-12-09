import { Component } from '@angular/core';

type Metric = { label: string; value: string; unit: string; note: string; icon: string; tone: string };
type Station = { name: string; address: string; available: number; total: number; status: string; statusClass: string };
type Incident = { id: string; title: string; station: string; age: string; assignee: string; initials: string; severityClass: string };

@Component({ selector: 'app-root', templateUrl: './app.html', styleUrl: './app.scss' })
export class App {
  protected readonly metrics: Metric[] = [
    { label: 'Total chargers', value: '24', unit: '', note: 'Across 3 stations', icon: '⌁', tone: 'blue' },
    { label: 'Available now', value: '22', unit: '', note: '91.7% of network', icon: '✓', tone: 'green' },
    { label: 'Open incidents', value: '04', unit: '', note: '2 need attention', icon: '!', tone: 'amber' },
    { label: 'Avg. resolution', value: '2.4', unit: 'h', note: '↓ 18% this month', icon: '↗', tone: 'violet' },
  ];

  protected readonly stations: Station[] = [
    { name: 'Riverside Plaza', address: '120 River Street · Portland', available: 8, total: 8, status: 'All online', statusClass: 'good' },
    { name: 'Pine Street Garage', address: '42 Pine Street · Portland', available: 7, total: 8, status: '1 offline', statusClass: 'warning' },
    { name: 'Eastbank Market', address: '890 SE Main Street · Portland', available: 7, total: 8, status: '1 offline', statusClass: 'warning' },
  ];

  protected readonly incidents: Incident[] = [
    { id: 'INC-1048', title: 'Connector not responding', station: 'Pine Street Garage', age: '12 min ago', assignee: 'Jamie Chen', initials: 'JC', severityClass: 'critical' },
    { id: 'INC-1047', title: 'Charging speed reduced', station: 'Eastbank Market', age: '38 min ago', assignee: 'Sam Rivera', initials: 'SR', severityClass: 'medium' },
    { id: 'INC-1045', title: 'Display screen not responding', station: 'Pine Street Garage', age: '2 hours ago', assignee: 'Alex Morgan', initials: 'AM', severityClass: 'low' },
    { id: 'INC-1042', title: 'Cable inspection requested', station: 'Riverside Plaza', age: 'Yesterday', assignee: 'Unassigned', initials: '—', severityClass: 'low' },
  ];
}
