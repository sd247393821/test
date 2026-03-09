const Joi = require('joi')

const userSchema = {
  // 2.1 校验 req.body 中的数据
  body: {
    username: Joi.string().alphanum().min(3).max(12).required(),
    password: Joi.string()
      .pattern(/^[\S]{6,15}$/)
      .required(),
    repassword: Joi.ref('password'),
    nickname: Joi.string(),
    user_pic: Joi.string(),
  },
}

exports.reg_login_schema = userSchema