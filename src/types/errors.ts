/* Error types */

/**
 * Represents a general error response structure.
 */
export interface ErrorResponse {
  code: number;
  message: string;
}

/**
 * Represents an error related to authentication.
 */
export interface AuthError extends ErrorResponse {
  type: 'AUTH_ERROR';
}

/**
 * Represents an error related to validation.
 */
export interface ValidationErrorResponse extends ErrorResponse {
  type: 'VALIDATION_ERROR';
  validationErrors: ValidationError[];
}
