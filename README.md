# nest-crud-before

Simple NestJS CRUD API created for a master thesis comparison before applying design patterns.

This implementation intentionally keeps the structure basic:

- NestJS and TypeScript
- one module, controller, and service per resource
- in-memory arrays for storage
- no database
- no ORM
- no repository pattern
- no DTO classes
- no mapper
- no facade
- no advanced design patterns

## Resources

The API contains CRUD endpoints for:

- customers
- vehicles
- notes

Relationships are represented with plain numeric ids:

- a vehicle has `customerId`
- a note has `customerId`
- a note can optionally have `vehicleId`

## Installation

```bash
npm install
```

## Running the app

```bash
npm run start:dev
```

The app runs on:

```text
http://localhost:3000
```

## Endpoints

### Customers

```text
GET    /customers
GET    /customers/:id
POST   /customers
PUT    /customers/:id
DELETE /customers/:id
```

Example JSON for `POST /customers` and `PUT /customers/:id`:

```json
{
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "phone": "+38640123456"
}
```

### Vehicles

```text
GET    /vehicles
GET    /vehicles/:id
POST   /vehicles
PUT    /vehicles/:id
DELETE /vehicles/:id
```

Example JSON for `POST /vehicles` and `PUT /vehicles/:id`:

```json
{
  "customerId": 1,
  "make": "Volkswagen",
  "model": "Golf",
  "year": 2021,
  "licensePlate": "LJ-CD-456"
}
```

### Notes

```text
GET    /notes
GET    /notes/:id
POST   /notes
PUT    /notes/:id
DELETE /notes/:id
```

Example JSON for `POST /notes` and `PUT /notes/:id` with a vehicle:

```json
{
  "customerId": 1,
  "vehicleId": 1,
  "text": "Customer requested a tire pressure check."
}
```

Example JSON for `POST /notes` and `PUT /notes/:id` without a vehicle:

```json
{
  "customerId": 1,
  "text": "Customer prefers email communication."
}
```

## Postman

Use `postman-requests.json` as an example Postman collection with requests for all endpoints.

