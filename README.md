Setup

1. Install dependencies
   npm install

2. Copy env example:
   cp .env.example .env
   Edit .env if needed (MONGO_URL)

3. Start local MongoDB (or use Atlas) and run server:
   npm run dev

API endpoints
- GET /api/contacts
- POST /api/contacts { name, phone, email }
- DELETE /api/contacts/:id
- POST /api/sos { message, lat, lng, contacts }
