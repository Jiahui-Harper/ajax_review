//1.引入express
const express = require('express');
const cors = require('cors');
//2.创建应用对象
const app = express();
// 使用cors中间件
app.use(cors())
//3.创建路由规则
//request 是对请求报文的封装
//response 是对响应报文的封装
app.get('/serverA',(request,response)=>{
    //设置响应
    //设置响应体
    response.send('HELLO AXIOS GET');
});

app.post('/server',(request,response)=>{
    //设置响应体
    response.send('HELLO AXIOS POST');
});

app.put('/server',(request,response)=>{
    //设置响应体
    response.send('HELLO AXIOS PUT');
});

app.delete('/server',(request,response)=>{
    //设置响应体
    response.send('HELLO AXIOS DELETE');
});
//4.监听端口启动服务
app.listen(8888,()=>{
    console.log('服务已启动,8000端口监听中...');
});
