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
GET    /customers/search?query=
GET    /customers/sort/by-date
GET    /customers/filter/by-month?month=&year=
GET    /customers/:id/details
GET    /customers/:id/notes
GET    /customers-with-details
POST   /customers
PUT    /customers/:id
DELETE /customers/:id
```

Example JSON for `POST /customers` and `PUT /customers/:id`:

```json
{
  "firstName": "Janez",
  "lastName": "Novak",
  "email": "janez.novak@example.com",
  "createdAt": "2026-04-20T10:00:00.000Z"
}
```

### Vehicles

```text
GET    /vehicles
GET    /vehicles/:id
GET    /vehicles/search?query=
POST   /vehicles
PUT    /vehicles/:id
DELETE /vehicles/:id
```

Example JSON for `POST /vehicles` and `PUT /vehicles/:id`:

```json
{
  "customerId": 1,
  "brand": "Volkswagen",
  "model": "Golf 101",
  "vin": "VIN00000000000101",
  "registrationNumber": "MB-101",
  "vehicleType": "Hatchback",
  "year": 2021,
  "createdAt": "2026-04-20T10:15:00.000Z"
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

Example JSON for `POST /notes` and `PUT /notes/:id`:

```json
{
  "customerId": 1,
  "content": "Customer reported unusual engine noise.",
  "createdAt": "2026-04-20T11:00:00.000Z",
  "updatedAt": "2026-04-20T11:00:00.000Z"
}
```

## Extended endpoint examples

Search customers by first name, last name, or email:

```text
GET /customers/search?query=Ime1
```

Sort customers by `createdAt` ascending:

```text
GET /customers/sort/by-date
```

Filter customers by created month and year:

```text
GET /customers/filter/by-month?month=4&year=2026
```

Get all customers with their vehicles and notes:

```text
GET /customers-with-details
```

Get one customer with vehicles and notes:

```text
GET /customers/1/details
```

Get notes for one customer:

```text
GET /customers/1/notes
```

Search vehicles by brand, model, VIN, registration number, or vehicle type:

```text
GET /vehicles/search?query=Golf
```

## Postman

Use `postman-requests.json` as an example Postman collection with requests for all endpoints.
