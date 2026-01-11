const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()
const cors = require('cors')

// Enable CORS for all origins (or specify your frontend URL)
server.use(cors())

// Use JSON Server middlewares
server.use(middlewares)

// Mount JSON Server
server.use(router)

// Start server on Render's PORT
const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`✅ Ecommerce JSON Server is running on port ${PORT}`)
  console.log(`🔗 API URL: http://localhost:${PORT}`)
  console.log(`📊 Database: http://localhost:${PORT}/db`)
})