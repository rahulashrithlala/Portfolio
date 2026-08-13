import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {
  degree = 'Bachelor of Technology (B.Tech.) — Mechanical Engineering';
  institution = 'Indur Institute of Engineering and Technology, Siddipet';
  graduated = 'May 2021';
}
