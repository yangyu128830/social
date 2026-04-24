<template>
  <div>
    <input type="hidden" id="pdLogin" :value="pdLoginValue"/>
    <SiteHeader v-if="!isLoginPage"></SiteHeader>
    <div id="app" :class="appContainerClass">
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
  data () {
    return {
      pdLoginValue: 'false'
    }
  },
  computed: {
    key () {
      return this.$route.name ? this.$route.name + '-' + Date.now() : 'route-' + Date.now()
    },
    isLoginPage () {
      return this.$route.name === 'login' || this.$route.name === 'register'
    },
    appContainerClass () {
      var classes = ['app', 'clearfix']
      if (!this.isLoginPage) {
        classes.push('has-site-header')
      }
      return classes.join(' ')
    }
  },
  mounted () {
    this.initLoginState()
    this.loadStatisticsScript()
  },
  methods: {
    initLoginState () {
      this.pdLoginValue = localStorage.getItem('isLogin') === 'true' ? 'true' : 'false'
    },
    loadStatisticsScript () {
      if (document.getElementById('statistics-script')) {
        return
      }
      var s = document.createElement('script')
      s.id = 'statistics-script'
      s.type = 'text/javascript'
      s.src = 'https://static.snail.com/js/stone/v2/statistics_ty_v2.source.js'
      s.async = true
      document.body.appendChild(s)
    }
  }
}
</script>

<style>
@import './sass/stylesheets/SocialPublic.css';
</style>

<style>
.app.has-site-header {
  padding-top: 60px;
}
</style>
