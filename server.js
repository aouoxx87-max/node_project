const http = require("http");

/**
 * request 请求 response 响应
 * 
 * 监听器在每次接收到请求后都会执行, 
 * 我们能从request object 中获取从前端发过的请求信息
 *  包括请求方法 是GET/POST
 *  请求头信息
 *  请求body信息
 * 
 * response object 内容是即将要反馈给前端的信息
 * 比如我们可以使用response.end() 函数 从后端发送信息给前端
 * 或者用response.setHeader() 函数设置头部信息
 */
const server = http.createServer((request,response)=>{
    response.end("hello world this is node js server ")

});

const port = 5013
const host = "127.0.0.1"
server.listen(port,host,()=>{
    console.log("server start ... address is http://${host}:${port}")
    
})