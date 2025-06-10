# Syloti Nagri Converter API

A REST API for converting text between Bangla, Syloti Nagri, and phonetic (Banglish) scripts.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd syloti-converter-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following content:
   ```
   PORT=3000
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. For development with auto-restart:
   ```bash
   npm run dev
   ```

## Endpoints

- `POST /api/convert/bangla-to-syloti`: Convert Bangla to Syloti Nagri
- `POST /api/convert/syloti-to-bangla`: Convert Syloti Nagri to Bangla
- `POST /api/convert/phonetic-to-syloti`: Convert Phonetic (Banglish) to Syloti Nagri
- `GET /api/docs`: View Swagger API documentation

## Example Request

```bash
curl -X POST http://localhost:3000/api/convert/bangla-to-syloti \
-H "Content-Type: application/json" \
-d '{"text": "আমি ভালো আছি"}'
```

**Response:**
```json
{
  "convertedText": "ꠀꠝꠤ ꠜꠣꠟꠧ ꠀꠍꠤ"
}
```

## API Documentation

Access the interactive Swagger UI at: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

## License

MIT

---

## Setup Instructions

1. **Create the Project Directory**:
   ```bash
   mkdir syloti-converter-api
   cd syloti-converter-api
   ```

2. Initialize the Project:
   ```bash
   npm init -y
   ```

3. Install Dependencies:
   ```bash
   npm install express cors swagger-ui-express
   npm install --save-dev nodemon
   ```

4. Create the File Structure:

   - `src/` directory with subdirectories: `converters/`, `routes/`, and `middleware/`
   - Save each code snippet in the respective file as shown above.
   - Create `package.json`, `.env`, and `README.md` in the root directory.

5. Run the API:
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

6. Access the API:
   - Base URL: [http://localhost:3000](http://localhost:3000)
   - Swagger docs: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

## Testing the API

You can test the API using tools like Postman or cURL. Here are example requests:

### 1. Bangla to Syloti Nagri

```bash
curl -X POST http://localhost:3000/api/convert/bangla-to-syloti \
-H "Content-Type: application/json" \
-d '{"text": "আমি ভালো আছি"}'
```

**Response:**
```json
{
  "convertedText": "ꠀꠝꠤ ꠜꠣꠟꠧ ꠀꠍꠤ"
}
```

### 2. Syloti Nagri to Bangla

```bash
curl -X POST http://localhost:3000/api/convert/syloti-to-bangla \
-H "Content-Type: application/json" \
-d '{"text": "ꠀꠝꠤ ꠜꠣꠟꠧ ꠀꠍꠤ"}'
```

**Response:**
```json
{
  "convertedText": "আমি ভালো আছি"
}
```

### 3. Phonetic to Syloti Nagri

```bash
curl -X POST http://localhost:3000/api/convert/phonetic-to-syloti \
-H "Content-Type: application/json" \
-d '{"text": "ami valo asi"}'
```

**Response:**
```json
{
  "convertedText": "ꠀꠝꠤ ꠛꠣꠟꠧ ꠀꠡꠤ"
}
```

### 4. Invalid Input

```bash
curl -X POST http://localhost:3000/api/convert/bangla-to-syloti \
-H "Content-Type: application/json" \
-d '{}'
```

**Response:**
```json
{
  "error": "Invalid input: 'text' field is required and must be a string"
}
```
