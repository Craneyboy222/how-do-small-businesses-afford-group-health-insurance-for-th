/* Authentication types */

/**
 * Represents the payload for authentication requests.
 */
export interface AuthPayload {
  email: string;
  password: string;
}

/**
 * Represents the response from an authentication request.
 */
export interface AuthResponse {
  token: string;
  user: User;
}
