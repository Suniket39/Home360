import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormField, GenericFormDialogData } from '../models/form-field.model';

@Component({
  selector: 'app-generic-form-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatDialogModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './generic-form-dialog.html',
  styleUrl: './generic-form-dialog.scss',
})
export class GenericFormDialog {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<GenericFormDialog>,
    @Inject(MAT_DIALOG_DATA) public data: GenericFormDialogData
  ) {
    this.createForm();
  }

  private createForm(): void {

    const controls:
      Record<string, FormControl> = {};


    this.data.fields.forEach(field => {

      const validators = [];


      // Required
      if (field.required) {

        validators.push(
          Validators.required
        );

      }


      // Email
      if (field.type === 'email') {

        validators.push(
          Validators.email
        );

      }


      // Min length
      if (
        field.minLength !== undefined
      ) {

        validators.push(
          Validators.minLength(
            field.minLength
          )
        );

      }


      // Max length
      if (
        field.maxLength !== undefined
      ) {

        validators.push(
          Validators.maxLength(
            field.maxLength
          )
        );

      }


      // Minimum value
      if (
        field.min !== undefined
      ) {

        validators.push(
          Validators.min(
            field.min
          )
        );

      }


      // Maximum value
      if (
        field.max !== undefined
      ) {

        validators.push(
          Validators.max(
            field.max
          )
        );

      }


      /**
       * Existing value for Edit/View
       */
      let value =
        this.data.formData?.[
          field.controlName
        ];


      /**
       * If no existing value,
       * use default value.
       */
      if (
        value === undefined ||
        value === null
      ) {

        value =
          field.defaultValue ??
          this.getDefaultValue(
            field.type
          );

      }


      /**
       * View mode automatically disables
       * every field.
       */
      const disabled =
        this.data.mode === 'view' ||
        field.disabled === true;


      controls[field.controlName] =
        new FormControl(

          {
            value: value,

            disabled: disabled
          },

          validators

        );

    });


    this.form =
      this.fb.group(controls);

  }


  /**
   * Default values depending
   * on control type.
   */
  private getDefaultValue(
    type: string
  ): any {

    switch (type) {

      case 'checkbox':

        return false;


      case 'number':

        return null;


      case 'date':

        return null;


      default:

        return '';

    }

  }

   getControl(
    controlName: string
  ): FormControl {

    return this.form.get(
      controlName
    ) as FormControl;

  }

  getErrorMessage(
    field: FormField
  ): string {

    const control =
      this.getControl(
        field.controlName
      );


    if (!control || !control.errors) {

      return '';

    }


    if (
      control.hasError('required')
    ) {

      return `${field.label} is required`;

    }


    if (
      control.hasError('email')
    ) {

      return 'Please enter a valid email';

    }


    if (
      control.hasError('minlength')
    ) {

      return `${field.label} must be at least ${field.minLength} characters`;

    }


    if (
      control.hasError('maxlength')
    ) {

      return `${field.label} cannot exceed ${field.maxLength} characters`;

    }


    if (
      control.hasError('min')
    ) {

      return `${field.label} must be at least ${field.min}`;

    }


    if (
      control.hasError('max')
    ) {

      return `${field.label} cannot exceed ${field.max}`;

    }


    return 'Invalid value';

  }

  save(): void {

    /**
     * Validate form
     */
    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }


    /**
     * getRawValue() is used instead
     * of value so disabled controls
     * are also returned.
     */
    const formValue =
      this.form.getRawValue();


    /**
     * Close dialog and return data
     */
    this.dialogRef.close(
      formValue
    );

  }

   close(): void {
    this.dialogRef.close();
  }

}