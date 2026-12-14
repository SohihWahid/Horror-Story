import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'


const PORT = 8000
const __dirname = import.meta.dirname


const server = http.createServer(async(req, res)=>{
    await serveStatic(req, res, __dirname)

/*     res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Method', 'GET')
    res.writeHead(200, {'Conteent-Type': 'text/html'})

    res.end(await sendResponse()) */
})

server.listen(PORT, ()=>console.log(`Connected on PORT: ${PORT}`))