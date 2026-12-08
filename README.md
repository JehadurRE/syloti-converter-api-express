# Syloti Nagri Converter API 🌐

A robust and secure REST API for converting text between **Bangla**, **Syloti Nagri**, and **phonetic scripts**, designed to preserve and promote the Syloti Nagri script. Built with modern technologies and hosted on Vercel, this API is perfect for developers, linguists, and enthusiasts working with South Asian scripts. 🚀

---

## ✨ Features

- **Text Conversion**: Seamlessly convert text between Bangla, Syloti Nagri, and phonetic scripts.
- **Token-Based Authentication**: Secure access with API tokens stored in Supabase, including demo tokens with rate limits (100 requests/hour).
- **Rate Limiting**: Demo tokens include `X-RateLimit-Remaining` headers for usage tracking.
- **GET & POST Support**: Flexible endpoints with POST for large texts and GET for short queries (max 500 characters).
- **Interactive Documentation**: Explore the API with Swagger UI at `/api/docs`.
- **Scalable Backend**: Powered by Express.js and Supabase, deployed on Vercel for reliability.
- **Admin Features**: Create new API tokens via a secure admin endpoint.

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: Supabase (PostgreSQL) for token storage and rate limiting
- **Authentication**: bcrypt for token hashing
- **API Documentation**: Swagger UI
- **Deployment**: Vercel
- **Dependencies**: cors, swagger-ui-express, @supabase/supabase-js
- **Development**: nodemon for local development

---
## Use This API
The API is live at [https://syloti-converter-api-express.vercel.app](https://syloti-converter-api-express.vercel.app). Interactive API documentation is available via Swagger UI:
- Production: [https://syloti-converter-api-express.vercel.app/api/docs/](https://syloti-converter-api-express.vercel.app/api/docs/)
- Live frontend: [https://syloti.jehadurre.me](https://syloti.jehadurre.me) (source: [syloti-nagri-bangla-translator](https://github.com/JehadurRE/syloti-nagri-bangla-translator))
- You can also use the following dummy token to use on your project for testing purpose. Better is to deploy it on your own with vercel free plan . 
  ```
  demo-token-123
  ```

## 📚 Installation & Setup

Follow these steps to run the API locally:

### Prerequisites
- Node.js (v26.x recommended)
- npm (v8.x or higher)
- Supabase account ([Sign up](https://supabase.com))
- Vercel CLI (optional for deployment)

### Steps
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/JehadurRE/syloti-converter-api-express.git
   cd syloti-converter-api-express
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Up Supabase**:
   - Create a new project in [Supabase Dashboard](https://supabase.com/dashboard).
   - Run the following SQL in Supabase SQL Editor to create tables:
     ```sql
     CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

     CREATE TABLE tokens (
       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
       token TEXT UNIQUE NOT NULL,
       user_id TEXT,
       is_demo BOOLEAN DEFAULT FALSE,
       rate_limit INTEGER,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
     );

     CREATE TABLE requests (
       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
       token_id UUID REFERENCES tokens(id) ON DELETE CASCADE,
       timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
     );

     ALTER TABLE tokens ENABLE ROW LEVEL SECURITY;
     ALTER TABLE requests ENABLE ROW LEVEL SECURITY;

     CREATE POLICY "Allow read tokens for authenticated" ON tokens
       FOR SELECT USING (true);
     CREATE POLICY "Allow insert requests for authenticated" ON requests
       FOR INSERT WITH CHECK (true);
     ```
   - Copy your Supabase `Project URL` and `Service Role Key` from Settings > API.

4. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```
   SUPABASE_URL=https://<your-supabase-project-id>.supabase.co
   SUPABASE_ANON_KEY=<your-supabase-service-role-key>
   ADMIN_TOKEN=<your-admin-token>
   ```
   Replace placeholders with your Supabase credentials and a secure admin token (e.g., `admin-secret-456`).

5. **Run Locally**:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:3000`. Access API documentation at `http://localhost:3000/api/docs`.

6. **Create a Demo Token**:
   - Generate a hashed token:
     ```javascript
     const bcrypt = require("bcrypt");
     bcrypt.hash("demo-token-123", 10).then(hash => console.log(hash));
     ```
   - Insert into Supabase `tokens` table:
     ```sql
     INSERT INTO tokens (token, is_demo, rate_limit)
     VALUES ('<hashed-token>', TRUE, 100);
     ```

---

## 🚀 Usage

### Base URL
- Local: `http://localhost:3000/api`
- Production: `https://syloti-converter-api-express.vercel.app/api`

### Authentication
All conversion endpoints require a Bearer token in the `Authorization` header. Use the demo token (`demo-token-123`) for testing, limited to 100 requests per hour.

### Example: Convert Bangla to Syloti Nagri (POST)
```bash
curl -X POST http://localhost:3000/api/convert/bangla-to-syloti \
-H "Authorization: Bearer demo-token-123" \
-H "Content-Type: application/json" \
-d '{"text": "আমি ভালো নেই"}'
```

**Response**:
```json
{
  "convertedText": "ꠀꠝꠤ ꠜꠣꠟꠧ ꠘꠦꠁ"
}
```
**Headers**:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
```

### Example: Convert Bangla to Syloti Nagri (GET, short text)
```bash
curl -X GET "http://localhost:3000/api/convert/bangla-to-syloti?text=আমি ভালো নেই" \
-H "Authorization: Bearer demo-token-123"
```

### Example: Create a New Token (Admin Only)
```bash
curl -X POST http://localhost:3000/api/admin/tokens \
-H "Authorization: Bearer admin-secret-456" \
-H "Content-Type: application/json" \
-d '{"token": "my-secret-token", "is_demo": false}'
```

**Response**:
```json
{
  "message": "Token created successfully",
  "token_id": "<uuid>"
}
```

### Available Endpoints
- `POST /convert/bangla-to-syloti`: Convert Bangla to Syloti Nagri
- `GET /convert/bangla-to-syloti?text=...`: Convert short Bangla text
- `POST /convert/syloti-to-bangla`: Convert Syloti Nagri to Bangla
- `GET /convert/syloti-to-bangla?text=...`: Convert short Syloti Nagri text
- `POST /convert/phonetic-to-syloti`: Convert phonetic to Syloti Nagri
- `GET /convert/phonetic-to-syloti?text=...`: Convert short phonetic text
- `POST /admin/tokens`: Create a new API token (admin only)

Explore all endpoints at `/api/docs` (Swagger UI).

---

## 📖 API Documentation

Interactive API documentation is available via Swagger UI:
- Local: `http://localhost:3000/api/docs`
- Production: [https://syloti-converter-api-express.vercel.app/api/docs/](https://syloti-converter-api-express.vercel.app/api/docs/)

Use the Swagger interface to test endpoints with your API token.

---

## 👨‍💻 Author

**JehadurRE**  
A passionate developer dedicated to preserving linguistic heritage through technology. Building tools to make South Asian scripts like Syloti Nagri accessible to all. 🌟

- **GitHub**: [github.com/JehadurRE](https://github.com/JehadurRE)
- **LinkedIn**: [linkedin.com/in/jehadurre](https://linkedin.com/in/jehadurre)
- **X**: [x.com/jehadur_rahman](https://x.com/jehadur_rahman)
- **Email**: emran.jehadur@gmail.com 
- **Website/Blog**: [jehadurre.me](https://jehadurre.me)

Feel free to connect for collaboration or feedback! 📬

---

## 🤝 Contributors

This project is open to contributions! Current contributors:

- **[JehadurRE](https://github.com/JehadurRE)**: Project creator and lead developer

Want to contribute? Fork the repo, create a pull request, or open an issue. Check out the [Contributing Guide](CONTRIBUTING.md) (create if needed) for details.

---

## 💸 Support the Project

Running the API on Vercel and Supabase incurs costs. If you find this project valuable, consider supporting its maintenance through a donation! Your contributions help keep the API free and accessible for everyone. 🙏

- **Patreon**: [patreon.com/JehadurRE](https://patreon.com/JehadurRE)
- **PayPal**: [paypal.me/JehadurRE](https://paypal.me/JehadurRE) 


Every little bit helps! Thank you for your generosity. ☕

---

## 📜 License

This project is licensed under the [MIT License](LICENSE). Feel free to use, modify, and distribute the code, but please include the license and give credit. 🖍️

---

## 📬 Contact

Have questions, suggestions, or want to collaborate? Reach out!

- **Email**: confuse@jehadurre.me
- **GitHub Issues**: [Create an issue](https://github.com/JehadurRE/syloti-converter-api-express/issues)
- **X**: DM me at [x.com/jehadur_rahman](https://x.com/jehadur_rahman)

Let’s make Syloti Nagri shine together! 🌍
