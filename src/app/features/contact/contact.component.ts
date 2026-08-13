import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required]]
  });

  constructor(private fb: FormBuilder) {}

  submit() {
    if (this.form.valid) {
      // No backend yet — instruct user to configure mailto or backend later.
      alert('Form validated. Contact backend not configured yet.');
    } else {
      this.form.markAllAsTouched();
    }
  }
}
