import { ChangeDetectionStrategy, Component } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {
  name = 'Rahul Ashrith Lala';
  title = 'Angular Frontend Developer';
  experience = '4.5+ Years Enterprise Experience';
  company = 'Tata Consultancy Services (TCS)';
  contact = environment.contact;
}
