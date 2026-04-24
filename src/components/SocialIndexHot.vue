<template>
  <div class="SocialIndexHot bgWhite" id="SocialIndexHot">
    <div class="MoudleHd">
      热门讨论
    </div>
    <div class="HotList clearfix">
      <ul>
        <li v-for="(list,temp) in list">
           <router-link :to="{ name: 'post', params: {'circleId':list.circle_id,'postId': list.id,'onPage':1}}" :title="list.title" :listId="list.id" wn_tj_click_gameId wn_tj_click_href wn_tj_click_excel="hot_posts" :wn_tj_click_id="list.id">
            <i class="fl">{{temp+1}}</i>
            <span class="fl" :title="list.title">{{list.title}}</span>
            <b class="fr">{{list.view_count}}</b>
          </router-link>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SocialIndexHot',
  data () {
    return {
      list: [
        {
          id: 1,
          circle_id: 1,
          title: '新人必看！游戏入门指南汇总',
          view_count: 56800
        },
        {
          id: 2,
          circle_id: 1,
          title: '新版本更新内容详解',
          view_count: 34200
        },
        {
          id: 3,
          circle_id: 1,
          title: '最强武器排行榜TOP10',
          view_count: 28900
        },
        {
          id: 4,
          circle_id: 1,
          title: '组队招募！一起刷副本',
          view_count: 19800
        },
        {
          id: 5,
          circle_id: 1,
          title: '隐藏彩蛋大全，你发现了几个？',
          view_count: 15600
        }
      ]
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
   @import '../sass/stylesheets/SocialIndexHot.css'
</style>
