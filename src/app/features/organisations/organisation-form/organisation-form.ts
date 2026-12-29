import { Component, output, inject } from '@angular/core';

import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

import { CreateOrganisationInput } from '../../../core/models/organisation.model';

@Component({
  selector: 'app-organisation-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './organisation-form.html',
  styleUrl: './organisation-form.css',
})
export class OrganisationForm {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly createOrganisation = output<CreateOrganisationInput>();

  readonly cancel = output<void>();

  readonly form = this.fb.group({
    name: '',
    status: this.fb.control<'active' | 'inactive' | 'suspended'>('active'),
    ownerEmail: '',
    memberCount: '',
  });

  handleSubmit(): void {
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
