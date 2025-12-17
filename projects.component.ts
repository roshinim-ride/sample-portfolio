import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  desc: string;
  url?: string;
  tags?: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  projects: Project[] = [
    { title: 'Portfolio Website', desc: 'Responsive Angular portfolio showcasing projects and skills.', url: '#', tags: ['Angular', 'Responsive'] },
    { title: 'Task Manager', desc: 'CRUD app with Angular and Firebase for task tracking.', url: '#', tags: ['Angular', 'Firebase'] },
    { title: 'UI/UX Designs', desc: 'Designs and prototypes created in Figma.', url: '#', tags: ['Figma', 'Design'] }
  ];
}
