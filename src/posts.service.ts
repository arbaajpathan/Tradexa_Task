import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

interface Post {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {}

  getPosts(): Promise<Post[]> {
    return firstValueFrom(this.http.get<Post[]>(this.apiUrl));
  }

  createPost(post: Omit<Post, 'id'>): Promise<Post> {
    return firstValueFrom(this.http.post<Post>(this.apiUrl, post));
  }
}
