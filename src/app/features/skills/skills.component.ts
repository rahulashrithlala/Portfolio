import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
  frontend = ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'];
  ui = ['Angular Material', 'Bootstrap'];
  angular = ['Reactive Forms', 'Lazy Loading', 'Route Guards', 'HTTP Interceptors', 'OnPush Change Detection', 'RxJS', 'BehaviorSubject', 'Subject', 'Dependency Injection', 'Modular Architecture'];
  api = ['REST APIs', 'Angular HttpClient', 'JWT'];
  tools = ['Git', 'GitHub', 'GitHub Copilot', 'VS Code', 'Postman', 'Jenkins', 'Azure'];
  backend = ['Java Spring Boot', 'PostgreSQL'];
  privacy = ['GDPR', 'OneTrust Privacy Management Platform'];
}
