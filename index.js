const express = require('express');
const app = express();
const Joi = require('joi')
const config = require('./config')
const expressJWT = require('express-jwt')

// 处理跨域问题
const cors = require('cors');
app.use(cors());

app.use(express.static('./public'))

// 定义全局的响应错误中间件
app.use((req, res, next) => {
  res.cc = (err) => {
    res.json({
      success: false,
      status: 1,
      data: null,
      message: err instanceof Error ? err.message : err
    })
  }
  next()
})

// 定义全局的响应成功中间件
app.use((req, res, next) => {
  res.success = (data, message) => {
    res.json({
      success: true,
      status: 0,
      data,
      message
    })
  }
  next()
})

// 配置解析中间件
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(expressJWT({ secret: config.jwtSecretKey }).unless({ path: [/^\/api\//] }))


// 引入用户相关路由模块
const userRouter = require('./router/user');
app.use('/api', userRouter);

const getInfoRouter = require('./router/getInfo');
app.use('/app', getInfoRouter);

// 引入部门相关路由模块
const departmentRouter = require('./router/department.js');
app.use('/app', departmentRouter);

// 引入员工相关路由模块
const employeeRouter = require('./router/employee.js');
app.use('/app', employeeRouter);

// 引入职位相关路由模块
const positionRouter = require('./router/position.js');
app.use('/app', positionRouter);


app.use(function (err, req, res, next) {
  // 4.1 Joi 参数校验失败
  if (err instanceof Joi.ValidationError) return res.cc(err)
  // if (err.name === 'UnauthorizedError') return res.cc('身份认证失败！')
  if (err.name === 'UnauthorizedError') return res.status(err.status || 401).json({
    success: false,
    status: 1,
    data:null,
    message: '身份认证失败！'
  });
  
  // 4.2 未知错误
  res.cc(err)
})


// 启动服务器
app.listen(8091, () => {
  console.log('http://127.0.0.1:8091');
})