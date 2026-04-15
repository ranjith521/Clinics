import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="not-found-container">
      <div class="content">
        <mat-icon>error_outline</mat-icon>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for doesn't exist or has been moved.</p>
        <button mat-raised-button color="primary" routerLink="/">
          <mat-icon>home</mat-icon>
          Go to Homepage
        </button>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 64px);
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .content {
      text-align: center;
      padding: 40px;
      
      mat-icon {
        font-size: 120px;
        width: 120px;
        height: 120px;
        margin-bottom: 20px;
      }
      
      h1 {
        font-size: 6rem;
        margin: 0;
      }
      
      h2 {
        font-size: 2rem;
        margin: 20px 0;
      }
      
      p {
        font-size: 1.2rem;
        margin-bottom: 30px;
      }
      
      button {
        mat-icon {
          margin-right: 8px;
          width: 24px;
          height: 24px;
          font-size: 24px;
        }
      }
    }
  `]
})
export class NotFoundComponent {}
