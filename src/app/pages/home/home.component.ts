import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ContactUsComponent } from '../contactPopUp/contact-us/contact-us.component';

interface Feature {
  icon: string;
  title: string;
  description: string;
  tone: string;
  route: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  readonly features: Feature[] = [
    {
      icon: 'quiz',
      title: 'Exam portal',
      description: 'Timed practice quizzes across categories, instant results and a clear view of what to improve next.',
      tone: 'primary',
      route: '/signup'
    },
    {
      icon: 'menu_book',
      title: 'Book store',
      description: 'A curated shelf of academic PDFs you can browse, preview and download from anywhere.',
      tone: 'accent',
      route: '/signup'
    },
    {
      icon: 'article',
      title: 'Blog community',
      description: 'Write, read and discuss ideas with fellow learners — knowledge grows when it is shared.',
      tone: 'violet',
      route: '/signup'
    }
  ];

  readonly steps = [
    { number: '01', icon: 'person_add', title: 'Create your space', text: 'Sign up in a minute and make the platform yours.' },
    { number: '02', icon: 'explore', title: 'Pick your path', text: 'Choose a quiz category, a book or a story worth reading.' },
    { number: '03', icon: 'trending_up', title: 'Track your growth', text: 'Practise, score, reflect and come back stronger.' }
  ];

  readonly highlights = [
    { value: '3', label: 'Learning pillars' },
    { value: '24/7', label: 'Always available' },
    { value: '100%', label: 'Focused on you' }
  ];

  constructor(private dialog: MatDialog) {}

  openpopup(): void {
    this.dialog.open(ContactUsComponent, { width: '560px', maxWidth: '92vw' });
  }
}
