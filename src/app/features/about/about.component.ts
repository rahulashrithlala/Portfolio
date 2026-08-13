import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  // Use resume-provided info; do not invent.
  summary = `Angular Frontend Developer with 4.5+ years of enterprise experience at Tata Consultancy Services (TCS). Experience includes enterprise Angular development, migration, performance optimization, REST API integration, production support, GDPR compliance, and OneTrust privacy management.`;
}
