import { Component, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostsService } from './posts.service';

interface Post {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [PostsService],
  template: `
    <div class="container">
      <h1>Posts Management</h1>

      <div class="error-message" *ngIf="errorMessage">
        {{ errorMessage }}
      </div>

      <button (click)="toggleForm()" class="add-button">
        {{ showForm ? 'Cancel' : 'Add Post' }}
      </button>

      <div class="form-container" *ngIf="showForm">
        <h2>Add New Post</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="title">Title:</label>
            <input
              type="text"
              id="title"
              name="title"
              [(ngModel)]="newPost.title"
              required
            />
          </div>

          <div class="form-group">
            <label for="body">Body:</label>
            <input
              type="text"
              id="body"
              name="body"
              [(ngModel)]="newPost.body"
              required
            />
          </div>

          <button type="submit" [disabled]="!newPost.title || !newPost.body">
            Submit
          </button>
        </form>
      </div>

      <table *ngIf="posts.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let post of posts">
            <td>{{ post.id }}</td>
            <td>{{ post.title }}</td>
            <td>{{ post.body }}</td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="posts.length === 0 && !loading">
        <p>No posts available.</p>
      </div>

      <div *ngIf="loading">
        <p>Click here to add post </p>
        <p>Loading posts</p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .error-message {
      background-color: #ffebee;
      color: #c62828;
      padding: 12px;
      margin-bottom: 20px;
      border-radius: 4px;
      border: 1px solid #ef5350;
    }

    .add-button {
      padding: 10px 20px;
      margin-bottom: 20px;
      cursor: pointer;
      background-color: #1976d2;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 14px;
    }

    .add-button:hover {
      background-color: #1565c0;
    }

    .form-container {
      background-color: #f5f5f5;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 4px;
    }

    .form-group {
      margin-bottom: 15px;
    }

    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
    }

    .form-group input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
      box-sizing: border-box;
    }

    button[type="submit"] {
      padding: 10px 20px;
      cursor: pointer;
      background-color: #4caf50;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 14px;
    }

    button[type="submit"]:hover {
      background-color: #45a049;
    }

    button[type="submit"]:disabled {
      background-color: #cccccc;
      cursor: not-allowed;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }

    th, td {
      border: 1px solid #ddd;
      padding: 12px;
      text-align: left;
    }

    th {
      background-color: #f5f5f5;
      font-weight: 600;
    }

    tr:hover {
      background-color: #f9f9f9;
    }
  `]
})
export class App implements OnInit {
  posts: Post[] = [];
  showForm = false;
  newPost: Omit<Post, 'id'> = { title: '', body: '', userId: 1 };
  loading = false;
  errorMessage = '';

  constructor(private postsService: PostsService) { }

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading = true;
    this.errorMessage = '';

    this.postsService.getPosts().then(
      (posts) => {
        this.posts = posts;
        this.loading = false;
      },
      (error) => {
        console.error('Error loading posts:', error);
        this.errorMessage = 'Failed to load posts. Please try again later.';
        this.loading = false;
      }
    );
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.newPost = { title: '', body: '', userId: 1 };
      this.errorMessage = '';
    }
  }

  onSubmit() {
    if (!this.newPost.title || !this.newPost.body) {
      return;
    }

    this.errorMessage = '';

    this.postsService.createPost(this.newPost).then(
      (createdPost) => {
        this.posts.unshift(createdPost);
        this.newPost = { title: '', body: '', userId: 1 };
        this.showForm = false;
      },
      (error) => {
        console.error('Error creating post:', error);
        this.errorMessage = 'Adding post failed. Please try again.';
      }
    );
  }
}

bootstrapApplication(App, {
  providers: [provideHttpClient()]
});
