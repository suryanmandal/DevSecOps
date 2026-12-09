export type ChargerStation = {
  id: string;
  name: string;
  address: string;
  city: string;
  totalChargers: number;
  availableChargers: number;
  updated: string;
};

export type IncidentStatus = 'Open' | 'In progress' | 'Resolved';
export type IncidentSeverity = 'Critical' | 'High' | 'Normal';

export type MaintenanceIncident = {
  id: string;
  title: string;
  stationId: string;
  stationName: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  assignee: string;
  initials: string;
  age: string;
};

export const DEMO_STATIONS: ChargerStation[] = [
  { id: 'ST-001', name: 'Riverside Plaza', address: '120 River Street', city: 'Portland', totalChargers: 8, availableChargers: 8, updated: 'Updated 4 min ago' },
  { id: 'ST-002', name: 'Pine Street Garage', address: '42 Pine Street', city: 'Portland', totalChargers: 8, availableChargers: 7, updated: 'Updated 12 min ago' },
  { id: 'ST-003', name: 'Eastbank Market', address: '890 SE Main Street', city: 'Portland', totalChargers: 8, availableChargers: 7, updated: 'Updated 7 min ago' },
];

export const DEMO_INCIDENTS: MaintenanceIncident[] = [
  { id: 'INC-1048', title: 'Connector not responding', stationId: 'ST-002', stationName: 'Pine Street Garage', severity: 'Critical', status: 'Open', assignee: 'Jamie Chen', initials: 'JC', age: '12 min ago' },
  { id: 'INC-1047', title: 'Charging speed reduced', stationId: 'ST-003', stationName: 'Eastbank Market', severity: 'High', status: 'In progress', assignee: 'Sam Rivera', initials: 'SR', age: '38 min ago' },
  { id: 'INC-1045', title: 'Display screen not responding', stationId: 'ST-002', stationName: 'Pine Street Garage', severity: 'Normal', status: 'Open', assignee: 'Alex Morgan', initials: 'AM', age: '2 hours ago' },
  { id: 'INC-1042', title: 'Cable inspection requested', stationId: 'ST-001', stationName: 'Riverside Plaza', severity: 'Normal', status: 'Open', assignee: 'Unassigned', initials: '—', age: 'Yesterday' },
  { id: 'INC-1040', title: 'Charger reboot completed', stationId: 'ST-001', stationName: 'Riverside Plaza', severity: 'Normal', status: 'Resolved', assignee: 'Jamie Chen', initials: 'JC', age: '2 days ago' },
];
