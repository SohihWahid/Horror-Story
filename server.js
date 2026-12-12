import http from 'node:http'
const PORT = 8000

const server = http.createServer((req, res)=>{
/*     res.statusCode = 200
    res.setHeader('Content-Type', 'text/html') */
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Method', 'GET')
    res.writeHead(200, {'Conteent-Type': 'text/html'})

    res.end('<html><h1>The Server is working!</h1></html>')
})

server.listen(PORT, ()=>console.log(`Connected on PORT: ${PORT}`))