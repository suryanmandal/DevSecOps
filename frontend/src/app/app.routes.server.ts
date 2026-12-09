import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'overview', renderMode: RenderMode.Server },
  { path: 'stations', renderMode: RenderMode.Server },
  { path: 'incidents', renderMode: RenderMode.Server },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
