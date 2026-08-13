import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  role = 'Angular Frontend Developer';
  company = 'Tata Consultancy Services (TCS)';
  location = 'Hyderabad, India';
  period = 'December 2021 - Present';
  responsibilities = [
    'Architected and delivered 3 production Angular applications',
    'Admin Dashboard, Notices and Consents applications',
    'Multi-region privacy notice and consent management',
    'Modular Angular architecture and reusable components',
    'OnPush Change Detection, Lazy Loading, Route Guards, HTTP Interceptors',
    'REST API integration using Angular HttpClient and RxJS',
    'AngularJS-to-Angular migration and production support',
    'Jenkins and Azure deployments across SIT, UAT and Production'
  ];
  privacyRole = {
    title: 'Functional Privacy Manager',
    org: 'TCS Privacy Unit',
    period: 'March 2023 - Present',
    highlights: [
      '10+ GDPR compliance projects',
      'Privacy-by-Design',
      'OneTrust Privacy Management Platform',
      'Privacy notice versioning and consent record management'
    ]
  };
}
