<template>
  <div id="LoginRegister" class="LoginRegister">
    <div class="LR-Container">
      <div class="LR-Tabs">
        <div class="LR-Tab" :class="{ active: isLogin }" @click="switchTab(true)">登录</div>
        <div class="LR-Tab" :class="{ active: !isLogin }" @click="switchTab(false)">注册</div>
      </div>

      <div class="LR-Form" v-show="isLogin">
        <div class="LR-Form-Item">
          <label class="LR-Label">账号</label>
          <input type="text" class="LR-Input" placeholder="请输入邮箱/手机号" v-model="loginForm.username" />
          <i class="LR-Icon LR-Icon-User"></i>
        </div>
        <div class="LR-Form-Item">
          <label class="LR-Label">密码</label>
          <input type="password" class="LR-Input" placeholder="请输入密码" v-model="loginForm.password" />
          <i class="LR-Icon LR-Icon-Pwd"></i>
        </div>
        <div class="LR-Form-Item LR-Remember">
          <label class="LR-Checkbox">
            <input type="checkbox" v-model="loginForm.remember" />
            <span>记住我</span>
          </label>
          <a href="javascript:;" class="LR-Forget">忘记密码？</a>
        </div>
        <div class="LR-Form-Item">
          <button class="LR-Btn LR-Btn-Primary" @click="handleLogin">登录</button>
        </div>
        <div class="LR-Form-Item LR-Other">
          <span>其他登录方式：</span>
          <a href="javascript:;" class="LR-Other-Link">QQ登录</a>
          <a href="javascript:;" class="LR-Other-Link">微信登录</a>
        </div>
        <div class="LR-Form-Item LR-Switch">
          <span>还没有账号？</span>
          <a href="javascript:;" class="LR-Switch-Link" @click="switchTab(false)">立即注册</a>
        </div>
      </div>

      <div class="LR-Form" v-show="!isLogin">
        <div class="LR-Form-Item">
          <label class="LR-Label">用户名</label>
          <input type="text" class="LR-Input" placeholder="请输入用户名" v-model="registerForm.username" />
          <i class="LR-Icon LR-Icon-User"></i>
        </div>
        <div class="LR-Form-Item">
          <label class="LR-Label">邮箱</label>
          <input type="email" class="LR-Input" placeholder="请输入邮箱地址" v-model="registerForm.email" />
          <i class="LR-Icon LR-Icon-Email"></i>
        </div>
        <div class="LR-Form-Item">
          <label class="LR-Label">手机号</label>
          <input type="tel" class="LR-Input" placeholder="请输入手机号" v-model="registerForm.phone" />
          <i class="LR-Icon LR-Icon-Phone"></i>
        </div>
        <div class="LR-Form-Item">
          <label class="LR-Label">验证码</label>
          <input type="text" class="LR-Input LR-Input-Code" placeholder="请输入验证码" v-model="registerForm.code" />
          <button class="LR-Btn LR-Btn-Code" @click="sendCode" :disabled="countdown > 0">
            {{ countdown > 0 ? countdown + 's' : '获取验证码' }}
          </button>
        </div>
        <div class="LR-Form-Item">
          <label class="LR-Label">密码</label>
          <input type="password" class="LR-Input" placeholder="请输入密码（6-16位）" v-model="registerForm.password" />
          <i class="LR-Icon LR-Icon-Pwd"></i>
        </div>
        <div class="LR-Form-Item">
          <label class="LR-Label">确认密码</label>
          <input type="password" class="LR-Input" placeholder="请再次输入密码" v-model="registerForm.confirmPassword" />
          <i class="LR-Icon LR-Icon-Pwd"></i>
        </div>
        <div class="LR-Form-Item LR-Agree">
          <label class="LR-Checkbox">
            <input type="checkbox" v-model="registerForm.agree" />
            <span>我已阅读并同意</span>
          </label>
          <a href="javascript:;" class="LR-Agree-Link">《用户协议》</a>
          <span>和</span>
          <a href="javascript:;" class="LR-Agree-Link">《隐私政策》</a>
        </div>
        <div class="LR-Form-Item">
          <button class="LR-Btn LR-Btn-Primary" @click="handleRegister">注册</button>
        </div>
        <div class="LR-Form-Item LR-Switch">
          <span>已有账号？</span>
          <a href="javascript:;" class="LR-Switch-Link" @click="switchTab(true)">立即登录</a>
        </div>
      </div>

      <div class="LR-Success" v-show="showSuccess">
        <div class="LR-Success-Icon"></div>
        <div class="LR-Success-Title">{{ successTitle }}</div>
        <div class="LR-Success-Tip">{{ successTip }}</div>
        <button class="LR-Btn LR-Btn-Primary" @click="handleSuccess">{{ successBtn }}</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginRegister',
  data () {
    return {
      isLogin: true,
      showSuccess: false,
      successTitle: '',
      successTip: '',
      successBtn: '',
      countdown: 0,
      loginForm: {
        username: '',
        password: '',
        remember: false
      },
      registerForm: {
        username: '',
        email: '',
        phone: '',
        code: '',
        password: '',
        confirmPassword: '',
        agree: false
      }
    }
  },
  created () {
    if (this.$route.name === 'register') {
      this.isLogin = false
    }
  },
  methods: {
    switchTab (isLogin) {
      this.isLogin = isLogin
      this.showSuccess = false
    },
    sendCode () {
      if (!this.registerForm.phone) {
        alert('请先输入手机号')
        return
      }
      this.countdown = 60
      const timer = setInterval(() => {
        if (this.countdown > 0) {
          this.countdown--
        } else {
          clearInterval(timer)
        }
      }, 1000)
    },
    handleLogin () {
      if (!this.loginForm.username || !this.loginForm.password) {
        alert('请输入账号和密码')
        return
      }
      const userInfo = {
        id: 1001,
        username: this.loginForm.username,
        nickname: this.loginForm.username,
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character&image_size=square',
        email: this.loginForm.username.includes('@') ? this.loginForm.username : '',
        isLogin: true,
        loginTime: Date.now()
      }
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      localStorage.setItem('isLogin', 'true')
      document.getElementById('pdLogin').value = 'true'
      this.showSuccess = true
      this.successTitle = '登录成功'
      const redirectPath = localStorage.getItem('redirectAfterLogin')
      if (redirectPath) {
        this.successTip = '欢迎回来，' + userInfo.nickname + '，即将返回之前的页面...'
        this.successBtn = '返回'
        localStorage.removeItem('redirectAfterLogin')
        setTimeout(() => {
          this.$router.push(redirectPath)
        }, 1500)
      } else {
        this.successTip = '欢迎回来，' + userInfo.nickname + '，即将跳转到首页...'
        this.successBtn = '去首页'
        setTimeout(() => {
          this.$router.push({ name: 'circle', params: { circleId: 1 } })
        }, 1500)
      }
    },
    handleRegister () {
      if (!this.registerForm.username || !this.registerForm.email ||
          !this.registerForm.phone || !this.registerForm.code ||
          !this.registerForm.password || !this.registerForm.confirmPassword) {
        alert('请填写完整信息')
        return
      }
      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        alert('两次密码输入不一致')
        return
      }
      if (!this.registerForm.agree) {
        alert('请先阅读并同意用户协议')
        return
      }
      const userInfo = {
        id: 1002,
        username: this.registerForm.username,
        nickname: this.registerForm.username,
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20new%20user%20character&image_size=square',
        email: this.registerForm.email,
        phone: this.registerForm.phone,
        isLogin: true,
        loginTime: Date.now()
      }
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      localStorage.setItem('isLogin', 'true')
      document.getElementById('pdLogin').value = 'true'
      this.showSuccess = true
      this.successTitle = '注册成功'
      const redirectPath = localStorage.getItem('redirectAfterLogin')
      if (redirectPath) {
        this.successTip = '恭喜您注册成功，即将返回之前的页面...'
        this.successBtn = '返回'
        localStorage.removeItem('redirectAfterLogin')
        setTimeout(() => {
          this.$router.push(redirectPath)
        }, 1500)
      } else {
        this.successTip = '恭喜您注册成功，即将跳转到首页...'
        this.successBtn = '去首页'
        setTimeout(() => {
          this.$router.push({ name: 'circle', params: { circleId: 1 } })
        }, 1500)
      }
    },
    handleSuccess () {
      const redirectPath = localStorage.getItem('redirectAfterLogin')
      if (redirectPath) {
        localStorage.removeItem('redirectAfterLogin')
        this.$router.push(redirectPath)
      } else if (this.isLogin) {
        this.$router.push({ name: 'circle', params: { circleId: 1 } })
      } else {
        this.switchTab(true)
      }
    }
  }
}
</script>

<style>
@import './sass/stylesheets/LoginRegister.css';
</style>
