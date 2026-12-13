import http from 'node:http'
import path from 'node:path'
import { testPath } from './utils/serveStatic.js'
const PORT = 8000
const __dirname = import.meta.dirname


const server = http.createServer((req, res)=>{
    testPath(__dirname)
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Method', 'GET')
    res.writeHead(200, {'Conteent-Type': 'text/html'})

    res.end('<html><h1>The Server is working!</h1></html>')
})

server.listen(PORT, ()=>console.log(`Connected on PORT: ${PORT}`))