import Vue from 'vue'
import Router from 'vue-router'
import Index from '@/Index'
import SocialIndex from '@/SocialIndex'
import SocialDetail from '@/SocialDetail'
import SocialPost from '@/SocialPost'
import LoginRegister from '@/LoginRegister'
import GameZone from '@/GameZone'
import GameZoneDetail from '@/GameZoneDetail'
import StrategyCenter from '@/StrategyCenter'
import StrategyTopicDetail from '@/StrategyTopicDetail'
import CommunityActivities from '@/CommunityActivities'
import UserProfile from '@/UserProfile'

Vue.use(Router)

export default new Router({
  // mode: 'history',
  // hashbang: false,
  // history: false,
  routes: [
    {
      path: '/',
      name: 'index',
      component: Index,
      meta: {
        title: '这是个圈子',
        keepAlive: false
      }
    },
    {
      path: '/index',
      name: 'index',
      component: Index,
      meta: {
        title: '这是个圈子',
        keepAlive: false
      }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginRegister,
      meta: {
        title: '登录',
        keepAlive: false
      }
    },
    {
      path: '/register',
      name: 'register',
      component: LoginRegister,
      meta: {
        title: '注册',
        keepAlive: false
      }
    },
    {
      path: '/circle/:circleId',
      name: 'circle',
      component: SocialIndex,
      meta: {
        title: '这是个圈子',
        keepAlive: false
      }
    },
    {
      path: '/post/:circleId/:postId/:onPage',
      name: 'post',
      component: SocialDetail,
      meta: {
        title: '这是个圈子',
        keepAlive: false
      }
    },
    {
      path: '/SocialPost/:circleId',
      name: 'SocialPost',
      component: SocialPost,
      meta: {
        title: '这是个圈子',
        keepAlive: false
      }
    },
    {
      path: '/game-zone',
      name: 'GameZone',
      component: GameZone,
      meta: {
        title: '游戏专区',
        keepAlive: false
      }
    },
    {
      path: '/game-zone/:gameId',
      name: 'GameZoneDetail',
      component: GameZoneDetail,
      meta: {
        title: '游戏详情',
        keepAlive: false
      }
    },
    {
      path: '/strategy-center',
      name: 'StrategyCenter',
      component: StrategyCenter,
      meta: {
        title: '攻略中心',
        keepAlive: false
      }
    },
    {
      path: '/strategy-topic/:topicId',
      name: 'StrategyTopicDetail',
      component: StrategyTopicDetail,
      meta: {
        title: '攻略详情',
        keepAlive: false
      }
    },
    {
      path: '/community-activities',
      name: 'CommunityActivities',
      component: CommunityActivities,
      meta: {
        title: '社区活动',
        keepAlive: false
      }
    },
    {
      path: '/user-profile',
      name: 'UserProfile',
      component: UserProfile,
      meta: {
        title: '用户资料',
        keepAlive: false
      }
    }
  ]
})
