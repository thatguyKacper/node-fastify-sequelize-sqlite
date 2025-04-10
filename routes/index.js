import productRouter from './productRouter.js'

async function routes(fastify, _opts) {
  fastify.register(productRouter, { prefix: '/products' })
}

export default routes
