# API Endpoints Documentation

## User Management

### Retrieve Users
- **Endpoint:** `GET /api/users`
- **Description:** Retrieves a list of users.
- **Response:** 200 OK

### Create User
- **Endpoint:** `POST /api/users`
- **Description:** Creates a new user.
- **Request Body:**
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Response:** 201 Created

### Retrieve User Profile
- **Endpoint:** `GET /api/users/{id}`
- **Description:** Retrieves a specific user profile.
- **Response:** 200 OK

### Update User Profile
- **Endpoint:** `PUT /api/users/{id}`
- **Description:** Updates a specific user profile.
- **Response:** 200 OK

### Delete User
- **Endpoint:** `DELETE /api/users/{id}`
- **Description:** Deletes a user account.
- **Response:** 204 No Content