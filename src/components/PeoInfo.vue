<template>
  <div class="PeoInfo bgWhite" id="PeoInfo" style="">
    <div class="onLogin">
      <div class="PeoInfo-Hd">
         <img :src="isLogin === true ? info.photo : 'http://www.iplaystone.com/static/common/images/loginPic.png'"/>
      </div>
      <a href="javascript:;" class="PeoInfo-Name" :title="info.nickname">{{isLogin === true ? info.nickname : '游客'}}</a>
      <h6 :title="info.introduce">{{info.introduce}} </h6>
      <div class="span" v-if="false">
        <a class="home cur" href="javascript:;">
           <span></span>
           <span>主页</span>
        </a>
        <a class="collection cur" href="javascript:;">
           <span></span>
           <span>收藏</span>
        </a>
        <a class="qz cur" href="javascript:;">
           <span></span>
           <span>圈子</span>
        </a>
      </div>
      <div class="myCircle" v-if="isLogin === true">
        <h4>我的圈子</h4>
        <div :class="['myCircleList',{myCircleHeight:showMoreMyCircle === true}]" id="myCircleList">
           <router-link class="myCircleListItem" v-for="(list, i) in myCircleListDetail" :key="i" :to="{ name: 'circle', params: {'circleId':list.id}}" :title="list.name" :circleId="list.id">
              <img :src="list.logo"/>
              <span :title="list.name">{{list.name}}</span>
           </router-link>
        </div>
        <div class="showMoreMyCircle" @click="showMoreMyCircleBtn" v-if="showMoreMyCircle" id="showMoreMyCircle">查看全部<i></i></div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'PeoInfo',
  props: ['showMoreMyCircle'],
  data: function () {
    return {
      info: {},
      isLogin: false,
      myCircleListDetail: []
    }
  },
  computed: {
    isLoginFromStorage () {
      return localStorage.getItem('isLogin') === 'true'
    },
    userInfoFromStorage () {
      const info = localStorage.getItem('userInfo')
      if (info) {
        return JSON.parse(info)
      }
      return {}
    }
  },
  methods: {
    showMoreMyCircleBtn: function () {
      this.showMoreMyCircle = false
    },
    initUserData () {
      if (this.isLoginFromStorage) {
        this.isLogin = true
        const userInfo = this.userInfoFromStorage
        this.info = {
          photo: userInfo.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character&image_size=square',
          nickname: userInfo.nickname || '玩家',
          introduce: '这个人很懒，什么都没留下...'
        }
        this.myCircleListDetail = [
          {
            id: 1,
            name: '游戏社区',
            logo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20community%20logo%20icon&image_size=square'
          },
          {
            id: 4,
            name: '二次元游戏',
            logo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20game%20logo%20icon&image_size=square'
          }
        ]
      } else {
        this.isLogin = false
        this.info = {
          photo: 'http://www.iplaystone.com/static/common/images/loginPic.png',
          nickname: '游客',
          introduce: ''
        }
        this.myCircleListDetail = []
      }
    }
  },
  created: function () {
    this.initUserData()
  },
  mounted () {
    this.initUserData()
  }
}
</script>
<style scoped>
  @import '../sass/stylesheets/SocialPeoInfo.css'
</style>