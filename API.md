# API Documentation

## Base URL

```
http://localhost:5000
```

---

## Get All Todos

### Endpoint

```
GET /todos
```

### Response

Returns all todos.

---

## Get Todo By ID

### Endpoint

```
GET /todos/:id
```

### Response

Returns a single todo.

---

## Create Todo

### Endpoint

```
POST /todos
```

### Request Body

```json
{
  "title": "Learn React",
  "description": "Practice Hooks"
}
```

### Response

Returns the created todo.

---

## Update Todo

### Endpoint

```
PUT /todos/:id
```

### Example

```json
{
  "completed": true
}
```

---

## Delete Todo

### Endpoint

```
DELETE /todos/:id
```

Deletes the selected todo.

---

## HTTP Status Codes

| Code | Meaning        |
| ---- | -------------- |
| 200  | Success        |
| 201  | Created        |
| 404  | Todo Not Found |
| 500  | Server Error   |
