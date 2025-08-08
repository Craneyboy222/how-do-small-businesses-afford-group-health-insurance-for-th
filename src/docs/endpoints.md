# API Endpoints

## User Endpoints

### GET /api/users
- **Description**: Retrieve all registered users.
- **Response**: Returns an array of user objects.

### POST /api/users
- **Description**: Create a new user.
- **Request Body**:
  - `name`: string
  - `email`: string
  - `password`: string
  - `role`: enum('employee', 'admin')

## Insurance Plan Endpoints

### GET /api/insurance-plans
- **Description**: Retrieve all available insurance plans.
- **Response**: Returns an array of insurance plan objects.

### POST /api/insurance-plans
- **Description**: Add a new insurance plan.
- **Request Body**:
  - `name`: string
  - `type`: enum('PPO', 'HDHP')
  - `monthly_cost`: decimal
  - `coverage_details`: string