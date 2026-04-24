<template>
  <div id="app">
    <input type="hidden" id="pdLogin" value="sdd"/>
    <SiteHeader v-if="!isLoginPage"></SiteHeader>
    <div class="app-wrapper clearfix" :class="{ 'has-header': !isLoginPage }">
      <router-view :key="key"></router-view>
    </div>
  </div>
</template>

<script>
import SiteHeader from './components/SiteHeader.vue'
export default {
  name: 'app',
  components: {
    SiteHeader
  },
  computed: {
    key () {
      return this.$route.name !== undefined ? this.$route.name + +new Date() : this.$route + +new Date()
    },
    isLoginPage () {
      return this.$route.name === 'login' || this.$route.name === 'register'
    }
  },
  mounted () {
    this.initLoginState()
    const s = document.createElement('script')
    s.type = 'text/javascript'
    s.src = 'http://static.snail.com/js/stone/v2/statistics_ty_v2.source.js'
    document.body.appendChild(s)
  },
  created: function () {
    this.initLoginState()
  },
  methods: {
    initLoginState () {
      const isLogin = localStorage.getItem('isLogin') === 'true'
      document.getElementById('pdLogin').value = isLogin ? 'true' : 'false'
    }
  }
}
</script>

<style >
   @import './sass/stylesheets/SocialPublic.css'

#app {
  width: 100%;
  min-height: 100vh;
}

.app-wrapper {
  width: 1002px;
  margin: 0 auto;
  padding-top: 30px;
}

.app-wrapper.has-header {
  padding-top: 90px;
}
</style>