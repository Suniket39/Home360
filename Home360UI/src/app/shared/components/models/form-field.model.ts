export type FormFieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'password'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'date';

export interface FormOption {
  label: string;
  value: any;
}

export interface FormField {

  /**
   * FormControl name
   */
  controlName: string;


  /**
   * Label displayed above/inside input
   */
  label: string;


  /**
   * Control type
   */
  type: FormFieldType;


  /**
   * Default value for Add
   */
  defaultValue?: any;


  /**
   * Existing value for edit/view
   * is taken from formData
   */

  /**
   * Whether field is required
   */
  required?: boolean;

  /**
   * Make input readonly
   */
  readonly?: boolean;

  /**
   * Disable form control
   */
  disabled?: boolean;

  /**
   * Minimum string length
   */
  minLength?: number;

  /**
   * Maximum string length
   */
  maxLength?: number;

  /**
   * Minimum number
   */
  min?: number;

  /**
   * Maximum number
   */
  max?: number;

  /**
   * Dropdown options
   */
  options?: FormOption[];

  /**
   * Bootstrap column class
   *
   * Example:
   * col-md-6
   * col-md-12
   */
  columnClass?: string;

}

export interface GenericFormDialogData {

  /**
   * Dialog title
   */
  title: string;

  /**
   * Add / Edit / View
   */
  mode: 'add' | 'edit' | 'view';

  /**
   * Form fields
   */
  fields: FormField[];

  /**
   * Existing data for Edit/View
   */
  formData?: any;

  /**
   * Optional button text
   */
  saveButtonText?: string;

  /**
   * Optional cancel button text
   */
  cancelButtonText?: string;

}