import { Component } from '@angular/core';

interface Member {
  name: string;
  role: string;
  photo: string;
  initials: string;
}

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent {
  readonly builders: Member[] = [
    {
      name: 'Ehsan ul Khaliq',
      role: 'Java, Spring Boot & Angular Developer',
      photo: 'assets/teamPhoto/ehsan.jpg',
      initials: 'EK'
    },
    {
      name: 'Mohsin',
      role: 'JavaScript & MySQL Developer',
      photo: 'assets/teamPhoto/mohsin.jpg',
      initials: 'M'
    },
    {
      name: 'Ali Hassan',
      role: 'Java & TypeScript Developer',
      photo: 'assets/teamPhoto/Ali.jpeg',
      initials: 'AH'
    }
  ];

  readonly supervisor: Member = {
    name: 'Ma’am Ifrah Pervaiz',
    role: 'Lecturer, University of Okara',
    photo: 'assets/woman.png',
    initials: 'IP'
  };

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }
}
