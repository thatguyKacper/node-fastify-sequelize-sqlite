import Product from '../models/product.js'

async function productsRouter(fastify, _opts) {
  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params
    try {
      const product = await Product.findByPk(id)
      reply.send(product)
    } catch (e) {
      console.error('Error occurred: ', e.message)
      reply.send(e)
    }
  })

  fastify.post('/', async (request, reply) => {
    const { name, description, price } = request.body

    try {
      const product = await Product.create({ name, description, price })
      reply.send(product)
    } catch (e) {
      console.error('Error occurred:', e.message)
      reply.send(e)
    }
  })

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params
    const { name, description, price } = request.body
    try {
      const product = await Product.update(
        { name, description, price },
        {
          where: { id },
          returning: true,
        }
      )
      reply.send(product)
    } catch (e) {
      console.error('Error occurred: ', e.message)
      reply.send(e)
    }
  })

  fastify.delete('/:id', async (request, reply) => {
    const { id } = request.params
    try {
      const product = await Product.destroy({
        where: { id },
      })
      reply.send(product)
    } catch (e) {
      console.error('Error occurred: ', e.message)
      reply.send(e)
    }
  })
}

export default productsRouter
