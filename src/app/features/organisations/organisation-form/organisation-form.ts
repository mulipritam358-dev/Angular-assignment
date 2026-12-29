import { Component, output, input, inject } from '@angular/core';

import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

import { CreateOrganisationInput, Organisation } from '../../../core/models/organisation.model';
import text from "../../../core/i18n/en.json"
@Component({
  selector: 'app-organisation-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './organisation-form.html',
  styleUrl: './organisation-form.css',
})
export class OrganisationFormComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly organisations = input.required<readonly Organisation[]>();

  readonly createOrganisation = output<CreateOrganisationInput>();

  readonly text = text;
  
  readonly cancel = output<void>();

  readonly form = this.fb.group(
    {
      name: this.fb.control('', [(control) => this.validateName(control)]),

      status: this.fb.control<'active' | 'inactive' | 'suspended'>('active', [
        Validators.required,
        Validators.pattern(/^(active|inactive|suspended)$/),
      ]),

      ownerEmail: this.fb.control('', [Validators.required, Validators.email]),

      memberCount: this.fb.control('', [(control) => this.validateMemberCount(control)]),
    },
    {
      updateOn: 'blur',
    },
  );

  private validateName(control: AbstractControl): ValidationErrors | null {
    const name = String(control.value).trim();

    if (!name) {
      return { required: true };
    }

    if (name.length < 3) {
      return { minlength: true };
    }

    if (name.length > 80) {
      return { maxlength: true };
    }

    const duplicate = this.organisations().some(
      (organisation) => organisation.name?.trim().toLowerCase() === name.toLowerCase(),
    );

    if (duplicate) {
      return { duplicateName: true };
    }

    return null;
  }

  private validateMemberCount(control: AbstractControl): ValidationErrors | null {
    const value = String(control.value).trim();

    if (value === '') {
      return null;
    }

    const count = Number(value);

    if (!/^\d+$/.test(value) || !Number.isSafeInteger(count) || count < 0) {
      return { invalidMemberCount: true };
    }

    return null;
  }

  handleSubmit(): void {
    this.form.markAllAsTouched();

    this.form.controls.name.updateValueAndValidity();

    if (this.form.invalid) {
      return;
    }

    const values = this.form.getRawValue();

    const organisation: CreateOrganisationInput = {
      name: values.name.trim(),

      status: values.status,

      ownerEmail: values.ownerEmail.trim(),

      memberCount: values.memberCount.trim() === '' ? null : Number(values.memberCount),
    };

    this.createOrganisation.emit(organisation);
  }

  handleCancel(): void {
    this.form.reset();

    this.cancel.emit();
  }
}
