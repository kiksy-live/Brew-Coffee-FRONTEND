import { createServer } from 'vite'

async function startServer() {
  const server = await createServer({
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: 'all'
    }
  })
  
  await server.listen()
  console.log('Server running on http://localhost:3000')
  console.log('Also accessible via ngrok tunnels')
}

startServer().catch(console.error)
