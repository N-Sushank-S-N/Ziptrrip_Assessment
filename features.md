# Features and Functionalities

## Frontend Features

### Todo List Page

* Displays all available todos.
* Retrieves todos from the backend.
* Displays title, status, description and creation date.
* Allows navigation to Todo Details page.

---

### Add Todo

Users can create a new todo by entering:

* Title
* Description

---

### Toggle Status

Users can mark a todo as:

* Pending
* Completed

---

### Delete Todo

Users can permanently remove a todo.

---

### Search

Users can search todos by title.

---

### Todo Details Page

Displays:

* Todo ID
* Title
* Description
* Status
* Creation Date

Receives todo id through query parameter.

Example:

```
/todo?id=12345
```

---

## Backend Features

### REST APIs

Supports complete CRUD operations.

* Create Todo
* Read Todos
* Update Todo
* Delete Todo

---

### JSON Storage

Todos are stored inside:

```
backend/todos.json
```

No external database is required.

---

### Routing

Express Router is used to organize API endpoints.

---

### Controller Architecture

Business logic is separated from routing using controllers.

---

### Error Handling

Returns proper HTTP status codes.

Examples:

* 200 OK
* 201 Created
* 404 Not Found

---

## Additional Functionalities

* Responsive Layout
* React Routing
* Axios API Communication
* Modular Folder Structure
* REST Architecture
