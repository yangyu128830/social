<template>
  <div id="SocialIndex" class="SocialIndex">
     <div class="SocialIndexHeader bgWhite" id="SocialIndexHeader">
        <SocialIndexHeader :HdInfoData.sync="HdInfoData" :isSiH.sync="isSiH"></SocialIndexHeader>
     </div>
     <div class="SocialIndexMain clearfix">
        <div class="MainList fl bgWhite">
            <SocialIndexList></SocialIndexList>
        </div>
        <div class="MainMoudle fr" id="MainMoudle">
            <SocialIndexHeader :HdInfoData.sync="HdInfoData" :isSiH.sync="isSiH"  v-show="isShow"></SocialIndexHeader>
            <SocialIndexAdmin :HdInfoData.sync="HdInfoData"></SocialIndexAdmin>
            <SocialIndexHot></SocialIndexHot>
            <SocialIndexRecommend></SocialIndexRecommend>
            <span class="goTop cur" v-show="isGoTop" @click="goTop()"></span>
        </div>
     </div>
  </div>
</template>
<script>
  import SocialIndexHeader from './components/SocialIndexHeader.vue'
  import SocialIndexAdmin from './components/SocialIndexAdmin.vue'
  import SocialIndexHot from './components/SocialIndexHot.vue'
  import SocialIndexList from './components/SocialIndexList.vue'
  import SocialIndexRecommend from './components/SocialIndexRecommend.vue'
  export default {
    name: 'SocialIndex',
    components: {
      SocialIndexHeader: SocialIndexHeader,
      SocialIndexAdmin: SocialIndexAdmin,
      SocialIndexHot: SocialIndexHot,
      SocialIndexList: SocialIndexList,
      SocialIndexRecommend: SocialIndexRecommend
    },
    data () {
      return {
        HdInfoData: {
          id: 1,
          game_id: 1001,
          name: '游戏社区',
          description: '欢迎来到游戏社区，分享游戏心得，讨论游戏攻略',
          icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20community%20logo%20icon&image_size=square',
          is_joined: true,
          is_admin: false,
          shop_url: 'https://example.com/shop',
          adminUserInfo: [
            {
              id: 101,
              uuid: 'admin001',
              nickname: '超级管理员',
              photo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20admin%20character&image_size=square'
            },
            {
              id: 102,
              uuid: 'admin002',
              nickname: '版主小明',
              photo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20moderator%20character&image_size=square'
            },
            {
              id: 103,
              uuid: 'admin003',
              nickname: '攻略达人',
              photo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20expert%20gamer&image_size=square'
            }
          ]
        },
        isShow: false,
        scrolled: false,
        isSiH: true,
        circleId: '',
        isGoTop: false
      }
    },
    ready () {
      window.addEventListener('scroll', this.handleScroll)
    },
    methods: {
      goTop: function () {
        var gotoTop = function () {
          var currentPosition = document.documentElement.scrollTop || document.body.scrollTop
          currentPosition -= 80
          if (currentPosition > 0) {
            window.scrollTo(0, currentPosition)
          } else {
            window.scrollTo(0, 0)
            clearInterval(timer)
            timer = null
          }
        }
        var timer = setInterval(gotoTop, 50)
      },
      handleScroll () {
        this.scrolled = window.scrollY
        if (this.scrolled > 800) {
          document.getElementById('IndexListType').style.position = 'fixed'
        } else {
          document.getElementById('IndexListType').style.position = 'static'
        }
        if (this.scrolled > 1236) {
          this.isShow = true
          this.isGoTop = true
          document.getElementById('SocialIndexRecommend').classList.add('fixed')
          document.getElementById('MainMoudle').children[0].classList.add('hfixed')
        } else if (this.scrolled < 800) {
          document.getElementById('MainMoudle').children[0].classList.remove('hfixed')
          document.getElementById('SocialIndexRecommend').classList.remove('fixed')
          this.isShow = false
          this.isGoTop = false
        }
        if (document.documentElement.clientHeight < 700) {
          this.isGoTop = false
        }
      }
    },
    destroyed () {
      window.removeEventListener('scroll', this.handleScroll)
    },
    created: function () {
      this.circleId = this.$route.params.circleId
      window.addEventListener('scroll', this.handleScroll)
      var vm = this
      vm.$http({
        url: '//moment.snail.com/api/v1/circle/info',
        method: 'jsonp',
        params: {
          'circle_id': this.circleId
        },
        jsonp: 'callback',
        emulateJSON: true,
        headers: {
          'Content-Type': 'x-www-from-urlencoded'
        }
      }).then(function (res) {
        if (res.data.code === 200) {
          this.HdInfoData = res.data.info
          console.log(res.data)
        } else if (res.data.code === 404) {
          var url = 'http://stone.snail.com/error/404.html?from=circle&type=1'
          window.location.href = url
        }
      })
    }
  }
</script>

<style>
  .MainMoudle{
    width: 280px;
  }
</style>
