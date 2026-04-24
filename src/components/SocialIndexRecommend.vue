<template>
  <div class="SocialIndexRecommend bgWhite" id="SocialIndexRecommend">
    <div class="MoudleHd">
      圈子推荐
      <a href="javascript:;" class="Switch fr" @click="SwitchQz(onPage)" wn_tj_click_href wn_tj_click_gameId wn_tj_click_excel="community_change" wn_tj_click_id>换一换</a>
    </div>
    <div class="RecommentList clearfix">
       <ul>
           <li v-for="(list,temp) in list" :data-qzid="list.id">
               <div class="ListGameName fl">
                   <img :src="list.icon" class="fl" alt="刷新查看"/>
                   <div class="NameBox fl">
                      <router-link :to="{ name: 'circle', params: {'circleId':list.id}}" :title="list.name" class="qzname textOverFlow" wn_tj_click_gameId wn_tj_click_href wn_tj_click_excel="community_recommendation" :wn_tj_click_id="list.id">{{list.name}}</router-link>
                      <h6 :title="list.description">{{list.description}}</h6>
                   </div>
               </div>
               <div class="ListGameBtn fr">
                   <a href="javascript:;" class="R_Join" v-if="!list.isJoined" @click="JoinQz(list.id,temp)" wn_tj_click_gameId wn_tj_click_href wn_tj_click_excel="join_community" :wn_tj_click_id="list.id"><img src="../images/icon3.png"/>加入</a>
                   <a href="javascript:;" class="R_nJoin" v-if="list.isJoined" @click="QuitQz(list.id,temp)"><span>已加入</span><span>退出</span></a>
               </div>
           </li>
       </ul>
    </div>
  </div>
</template>
<script>
export default {
  name: 'SocialIndexRecommend',
  data () {
    return {
      list: [
        {
          id: 2,
          name: '武侠世界',
          description: '武侠迷的聚集地，分享武侠游戏心得',
          icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=martial%20arts%20game%20logo%20icon&image_size=square',
          isJoined: false
        },
        {
          id: 3,
          name: '策略游戏',
          description: '策略游戏爱好者交流平台',
          icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=strategy%20game%20logo%20icon&image_size=square',
          isJoined: false
        },
        {
          id: 4,
          name: '二次元游戏',
          description: '二次元游戏分享与讨论',
          icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20game%20logo%20icon&image_size=square',
          isJoined: true
        },
        {
          id: 5,
          name: '射击游戏',
          description: 'FPS/TPS游戏爱好者社区',
          icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shooting%20game%20logo%20icon&image_size=square',
          isJoined: false
        }
      ],
      onPage: 1,
      allPage: 3,
      isJoined: false
    }
  },
  methods: {
    ShowLoginPop: function () {
      this.$router.push({ name: 'login' })
    },
    SwitchQz: function (qzId) {
      if (this.onPage < this.allPage) {
        this.onPage++
      } else {
        this.onPage = 1
      }
    },
    JoinQz: function (qzId, temp) {
      if (document.getElementById('pdLogin').value === 'true') {
        this.list[temp]['isJoined'] = true
      } else {
        this.ShowLoginPop()
      }
    },
    QuitQz: function (qzId, temp) {
      if (document.getElementById('pdLogin').value === 'true') {
        this.list[temp]['isJoined'] = false
      } else {
        this.ShowLoginPop()
      }
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  @import '../sass/stylesheets/ScoialIndexRecommend.css'
</style>
