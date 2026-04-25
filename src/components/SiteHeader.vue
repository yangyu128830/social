<template>
  <div class="SiteHeader">
    <div class="SiteHeader-Container clearfix">
      <div class="SiteHeader-Logo fl">
        <router-link :to="{ name: 'circle', params: { circleId: 1 }}" class="Logo-Link">
          <span class="Logo-Text">游戏社区</span>
        </router-link>
      </div>
      <div class="SiteHeader-Nav fl">
        <ul class="Nav-List clearfix">
          <li class="Nav-Item">
            <router-link :to="{ name: 'circle', params: { circleId: 1 }}" class="Nav-Link" :class="{ active: isActiveNav('circle') }">首页</router-link>
          </li>
          <li class="Nav-Item">
            <router-link :to="{ name: 'GameZone' }" class="Nav-Link" :class="{ active: isActiveNav('GameZone') }">游戏专区</router-link>
          </li>
          <li class="Nav-Item">
            <router-link :to="{ name: 'StrategyCenter' }" class="Nav-Link" :class="{ active: isActiveNav('StrategyCenter') }">攻略中心</router-link>
          </li>
          <li class="Nav-Item">
            <router-link :to="{ name: 'CommunityActivities' }" class="Nav-Link" :class="{ active: isActiveNav('CommunityActivities') }">社区活动</router-link>
          </li>
        </ul>
      </div>
      <div class="SiteHeader-User fr">
        <div class="User-NotLogin" v-if="!isLogin">
          <router-link :to="{ name: 'login' }" class="User-Btn User-Btn-Login">登录</router-link>
          <span class="User-Separator">|</span>
          <router-link :to="{ name: 'register' }" class="User-Btn User-Btn-Register">注册</router-link>
        </div>
        <div class="User-Login" v-else>
          <div class="User-Info" @click="toggleDropdown">
            <img :src="userInfo.avatar" class="User-Avatar" :alt="userInfo.nickname" />
            <span class="User-Nickname">{{ userInfo.nickname }}</span>
            <i :class="['User-Arrow', { 'User-Arrow-Up': showDropdown }]"></i>
          </div>
          <div class="User-Dropdown" v-show="showDropdown">
            <ul class="Dropdown-List">
              <li class="Dropdown-Item">
                <a href="javascript:;" class="Dropdown-Link">
                  <i class="Dropdown-Icon Dropdown-Icon-User"></i>
                  <span>个人中心</span>
                </a>
              </li>
              <li class="Dropdown-Item">
                <a href="javascript:;" class="Dropdown-Link">
                  <i class="Dropdown-Icon Dropdown-Icon-Post"></i>
                  <span>我的帖子</span>
                </a>
              </li>
              <li class="Dropdown-Item">
                <a href="javascript:;" class="Dropdown-Link">
                  <i class="Dropdown-Icon Dropdown-Icon-Reply"></i>
                  <span>我的回复</span>
                </a>
              </li>
              <li class="Dropdown-Item">
                <a href="javascript:;" class="Dropdown-Link">
                  <i class="Dropdown-Icon Dropdown-Icon-Setting"></i>
                  <span>设置</span>
                </a>
              </li>
              <li class="Dropdown-Item Dropdown-Item-Logout">
                <a href="javascript:;" class="Dropdown-Link" @click="handleLogout">
                  <i class="Dropdown-Icon Dropdown-Icon-Logout"></i>
                  <span>退出登录</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="SiteHeader-Mask" v-show="showDropdown" @click="closeDropdown"></div>
  </div>
</template>

<script>
export default {
  name: 'SiteHeader',
  data () {
    return {
      showDropdown: false
    }
  },
  computed: {
    isLogin () {
      return localStorage.getItem('isLogin') === 'true'
    },
    userInfo () {
      const info = localStorage.getItem('userInfo')
      return info ? JSON.parse(info) : {
        id: 0,
        username: '',
        nickname: '',
        avatar: ''
      }
    }
  },
  methods: {
    isActiveNav (name) {
      return this.$route.name === name
    },
    toggleDropdown () {
      this.showDropdown = !this.showDropdown
    },
    closeDropdown () {
      this.showDropdown = false
    },
    handleLogout () {
      localStorage.removeItem('userInfo')
      localStorage.removeItem('isLogin')
      document.getElementById('pdLogin').value = 'false'
      this.showDropdown = false
      this.$router.push({ name: 'login' })
    }
  }
}
</script>

<style scoped>
.SiteHeader {
  width: 100%;
  height: 60px;
  background: #fff;
  border-bottom: 1px solid #e6e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99999;
}

.SiteHeader-Container {
  width: 1002px;
  height: 60px;
  margin: 0 auto;
  position: relative;
}

.SiteHeader-Logo {
  height: 60px;
  line-height: 60px;
}

.Logo-Link {
  text-decoration: none;
}

.Logo-Text {
  font-size: 20px;
  font-weight: bold;
  color: #00aaff;
}

.SiteHeader-Nav {
  margin-left: 40px;
}

.Nav-List {
  list-style: none;
  padding: 0;
  margin: 0;
}

.Nav-Item {
  float: left;
  height: 60px;
  line-height: 60px;
  margin: 0 20px;
}

.Nav-Link {
  font-size: 14px;
  color: #404040;
  text-decoration: none;
  transition: color 0.3s ease;
}

.Nav-Link:hover,
.Nav-Link.active {
  color: #00aaff;
}

.SiteHeader-User {
  height: 60px;
  line-height: 60px;
}

.User-NotLogin {
  font-size: 14px;
}

.User-Btn {
  text-decoration: none;
  padding: 6px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.User-Btn-Login {
  color: #404040;
}

.User-Btn-Login:hover {
  color: #00aaff;
}

.User-Separator {
  color: #e6e7eb;
  margin: 0 5px;
}

.User-Btn-Register {
  color: #fff;
  background: #00aaff;
}

.User-Btn-Register:hover {
  background: #0099e5;
}

.User-Login {
  position: relative;
}

.User-Info {
  height: 60px;
  line-height: 60px;
  cursor: pointer;
  padding: 0 10px;
  transition: background 0.3s ease;
}

.User-Info:hover {
  background: #f5f6f8;
}

.User-Avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  vertical-align: middle;
  margin-right: 8px;
}

.User-Nickname {
  font-size: 14px;
  color: #404040;
  max-width: 80px;
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: middle;
}

.User-Arrow {
  display: inline-block;
  width: 0;
  height: 0;
  border: solid transparent;
  border-width: 5px;
  border-top-color: #818181;
  margin-left: 5px;
  vertical-align: middle;
  transition: transform 0.3s ease;
}

.User-Arrow-Up {
  transform: rotate(180deg);
}

.User-Dropdown {
  position: absolute;
  top: 60px;
  right: 0;
  width: 160px;
  background: #fff;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100000;
}

.Dropdown-List {
  list-style: none;
  padding: 8px 0;
  margin: 0;
}

.Dropdown-Item {
  padding: 0;
  margin: 0;
}

.Dropdown-Item-Logout {
  border-top: 1px solid #e6e7eb;
  margin-top: 8px;
  padding-top: 8px;
}

.Dropdown-Link {
  display: block;
  padding: 10px 15px;
  font-size: 14px;
  color: #404040;
  text-decoration: none;
  transition: background 0.3s ease;
}

.Dropdown-Link:hover {
  background: #f5f6f8;
  color: #00aaff;
}

.Dropdown-Icon {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 8px;
  vertical-align: middle;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}

.Dropdown-Icon-User {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23404040' stroke-width='2'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3C/svg%3E");
}

.Dropdown-Icon-Post {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23404040' stroke-width='2'%3E%3Cpath d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/%3E%3Cpolyline points='14,2 14,8 20,8'/%3E%3Cline x1='16' y1='13' x2='8' y2='13'/%3E%3Cline x1='16' y1='17' x2='8' y2='17'/%3E%3Cpolyline points='10,9 9,9 8,9'/%3E%3C/svg%3E");
}

.Dropdown-Icon-Reply {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23404040' stroke-width='2'%3E%3Cpath d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/%3E%3C/svg%3E");
}

.Dropdown-Icon-Setting {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23404040' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3Cpath d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z'/%3E%3C/svg%3E");
}

.Dropdown-Icon-Logout {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ff4c4c' stroke-width='2'%3E%3Cpath d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/%3E%3Cpolyline points='16,17 21,12 16,7'/%3E%3Cline x1='21' y1='12' x2='9' y2='12'/%3E%3C/svg%3E");
}

.Dropdown-Item-Logout .Dropdown-Link:hover {
  color: #ff4c4c;
}

.SiteHeader-Mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 99998;
}
</style>
