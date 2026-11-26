import { Component, OnInit } from '@angular/core';
import { DashboardService, DashboardStats } from '../../../services/dashboard.service';
import { LoginService } from '../../../services/login.service';

interface StatCard {
  label: string;
  value: number;
  icon: string;
  tone: string;
  route: string;
}

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit {
  stats: DashboardStats | null = null;
  loadFailed = false;
  firstName = '';
  greeting = '';

  cards: StatCard[] = [];
  readonly quickLinks = [
    { title: 'Quizzes', text: 'Create and manage practice tests', icon: 'quiz', route: '/admin/quizzes', tone: 'primary' },
    { title: 'Categories', text: 'Organise quizzes by subject', icon: 'category', route: '/admin/categories', tone: 'accent' },
    { title: 'Books', text: 'Add PDFs to the book store', icon: 'menu_book', route: '/admin/view-books', tone: 'success' },
    { title: 'Blogs', text: 'Review and manage articles', icon: 'article', route: '/admin/view-all-blogs', tone: 'warning' },
    { title: 'Users', text: 'See who is learning with you', icon: 'groups', route: '/admin/view-users', tone: 'violet' },
    { title: 'Search', text: 'Find a blog in seconds', icon: 'search', route: '/admin/search-by-name', tone: 'danger' }
  ];

  constructor(
    private dashboardService: DashboardService,
    private login: LoginService
  ) {}

  ngOnInit(): void {
    const user = this.login.getUser();
    this.firstName = user?.firstName ?? user?.username ?? 'Admin';
    const hour = new Date().getHours();
    this.greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.buildCards(stats.totals);
      },
      error: () => {
        this.loadFailed = true;
        this.buildCards({});
      }
    });
  }

  private buildCards(totals: Record<string, number>): void {
    this.cards = [
      { label: 'Registered users', value: totals['users'] ?? 0, icon: 'groups', tone: 'primary', route: '/admin/view-users' },
      { label: 'Active quizzes', value: totals['activeQuizzes'] ?? 0, icon: 'quiz', tone: 'accent', route: '/admin/quizzes' },
      { label: 'Questions', value: totals['questions'] ?? 0, icon: 'help_outline', tone: 'warning', route: '/admin/quizzes' },
      { label: 'Books in store', value: totals['books'] ?? 0, icon: 'menu_book', tone: 'success', route: '/admin/view-books' },
      { label: 'Blog posts', value: totals['posts'] ?? 0, icon: 'article', tone: 'violet', route: '/admin/view-all-blogs' },
      { label: 'Comments', value: totals['comments'] ?? 0, icon: 'forum', tone: 'danger', route: '/admin/view-all-blogs' }
    ];
  }
}
