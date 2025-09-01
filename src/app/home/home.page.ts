import { Component, OnInit } from '@angular/core';
import { NewsService } from '../services/news';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  articles: any[] = []; // Inicialización segura
  loading: boolean = false;
  page: number = 1;
  pageSize: number = 20;

  constructor(private newsService: NewsService) {}

  ngOnInit() {
    this.loadNews();
  }

  loadNews(refresh: boolean = false) {
    if (refresh) this.page = 1;
    this.loading = true;

    this.newsService.getTopHeadlines(this.page, this.pageSize).subscribe(
      (res: any) => {
        const newsData = res?.articles ?? [];
        this.articles = refresh ? newsData : [...this.articles, ...newsData];
        this.loading = false;
      },
      () => {
        console.error('Error cargando noticias');
        this.loading = false;
      }
    );
  }

  doRefresh(event: any) {
    this.loadNews(true);
    event.target.complete();
  }

  loadMore() {
    this.page++;
    this.loadNews();
  }
}
