import Fastify from 'fastify'
import routes from './routes/index.js'

const app = Fastify()
const PORT = 3000

app.register(routes, { prefix: '/api' })

try {
  await app.listen({ port: PORT })
  console.log(`Listening at http://localhost:${PORT}`)
} catch (err) {
  console.error(err)
  process.exit(1)
}
