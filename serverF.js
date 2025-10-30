//1.引入express
const express = require('express');
const cors = require('cors');
//2.创建应用对象
const app = express();
// 使用cors中间件
app.use(cors())
//3.创建路由规则
//request 是对请求报文的封装
app.get('/server',(request,response)=>{
    console.log(request);
    //设置延迟三秒后响应
    setTimeout(()=>{
        //设置响应体
        response.send('HELLO AXIOS GET');
    },3000);
});
//4.监听端口启动服务
app.listen(8888,()=>{
    console.log('服务已启动,8888端口监听中...');
});
