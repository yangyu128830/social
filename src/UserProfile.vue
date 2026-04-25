<template>
  <div id="UserProfile" class="UserProfile">
    <div class="UserProfile-Header bgWhite">
      <div class="UserInfo-Section">
        <div class="UserAvatar-Large">
          <img :src="userInfo.avatar" :alt="userInfo.nickname" />
        </div>
        <div class="UserDetails">
          <div class="UserHeader-Top">
            <h2 class="UserName-Large">{{ userInfo.nickname }}</h2>
            <div class="UserLevel-Badge">
              <span class="Level-Icon"></span>
              <span class="Level-Text">{{ userInfo.level }}</span>
            </div>
            <button 
              class="FollowBtn" 
              :class="{ following: isFollowing }"
              @click="toggleFollow"
            >
              {{ isFollowing ? '已关注' : '+ 关注' }}
            </button>
          </div>
          <p class="UserSignature">{{ userInfo.signature }}</p>
          <div class="UserStats-Container">
            <div class="Stat-Item">
              <span class="Stat-Value">{{ userInfo.postCount }}</span>
              <span class="Stat-Label">发帖</span>
            </div>
            <div class="Stat-Item">
              <span class="Stat-Value">{{ userInfo.followerCount }}</span>
              <span class="Stat-Label">粉丝</span>
            </div>
            <div class="Stat-Item">
              <span class="Stat-Value">{{ userInfo.followingCount }}</span>
              <span class="Stat-Label">关注</span>
            </div>
            <div class="Stat-Item">
              <span class="Stat-Value">{{ userInfo.likeCount }}</span>
              <span class="Stat-Label">获赞</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="UserProfile-Main clearfix">
      <div class="MainContent fl">
        <div class="Profile-Tabs">
          <button 
            class="TabBtn" 
            :class="{ active: activeTab === 'topics' }"
            @click="switchTab('topics')"
          >
            话题动态
          </button>
          <button 
            class="TabBtn" 
            :class="{ active: activeTab === 'favorites' }"
            @click="switchTab('favorites')"
          >
            收藏话题
          </button>
        </div>

        <div class="TabContent" v-if="activeTab === 'topics'">
          <div class="TopicList-Section bgWhite">
            <div class="SectionHeader">
              <h3 class="SectionTitle">{{ userInfo.nickname }} 的话题</h3>
            </div>
            <div class="TopicList">
              <div 
                class="TopicItem" 
                v-for="topic in userTopics" 
                :key="topic.id"
                @click="viewTopic(topic)"
              >
                <div class="TopicContent">
                  <h4 class="TopicTitle">
                    <span class="TopicTag" :class="topic.tagType">{{ topic.tagName }}</span>
                    {{ topic.title }}
                  </h4>
                  <p class="TopicExcerpt" v-if="topic.excerpt">{{ topic.excerpt }}</p>
                  <div class="TopicImages" v-if="topic.images && topic.images.length > 0">
                    <div class="TopicImage" v-for="(img, idx) in topic.images.slice(0, 3)" :key="idx">
                      <img :src="img" alt="" />
                    </div>
                  </div>
                  <div class="TopicMeta">
                    <span class="TopicTime">{{ topic.createdAt }}</span>
                    <span class="TopicStats">
                      <span class="StatItem">
                        <span class="StatIcon ViewIcon"></span>
                        {{ topic.viewCount }}
                      </span>
                      <span class="StatItem">
                        <span class="StatIcon ReplyIcon"></span>
                        {{ topic.replyCount }}
                      </span>
                      <span class="StatItem" v-if="topic.likeCount > 0">
                        <span class="StatIcon LikeIcon"></span>
                        {{ topic.likeCount }}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="TopicEmpty" v-if="userTopics.length === 0">
              <p>暂无话题动态</p>
            </div>
          </div>
        </div>

        <div class="TabContent" v-else-if="activeTab === 'favorites'">
          <div class="TopicList-Section bgWhite">
            <div class="SectionHeader">
              <h3 class="SectionTitle">{{ userInfo.nickname }} 收藏的话题</h3>
            </div>
            <div class="TopicList">
              <div 
                class="TopicItem" 
                v-for="topic in favoriteTopics" 
                :key="topic.id"
              >
                <div class="TopicAvatar" @click.stop="goToUserProfileByAuthor(topic.authorName)">
                  <img :src="topic.authorAvatar" :alt="topic.authorName" style="cursor: pointer;" />
                </div>
                <div class="TopicContent">
                  <h4 class="TopicTitle" @click="viewTopic(topic)" style="cursor: pointer;">
                    <span class="TopicTag" :class="topic.tagType">{{ topic.tagName }}</span>
                    {{ topic.title }}
                  </h4>
                  <p class="TopicExcerpt" v-if="topic.excerpt">{{ topic.excerpt }}</p>
                  <div class="TopicMeta">
                    <span class="TopicAuthor" @click.stop="goToUserProfileByAuthor(topic.authorName)" style="cursor: pointer;">{{ topic.authorName }}</span>
                    <span class="TopicTime">{{ topic.createdAt }}</span>
                    <span class="TopicStats">
                      <span class="StatItem">
                        <span class="StatIcon ViewIcon"></span>
                        {{ topic.viewCount }}
                      </span>
                      <span class="StatItem">
                        <span class="StatIcon ReplyIcon"></span>
                        {{ topic.replyCount }}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="TopicEmpty" v-if="favoriteTopics.length === 0">
              <p>暂无收藏的话题</p>
            </div>
          </div>
        </div>
      </div>

      <div class="Sidebar fr">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">给 TA 留言</h4>
          </div>
          <div class="Message-Form">
            <textarea 
              class="Message-Textarea" 
              v-model="newMessage"
              placeholder="写下你想说的话..."
              rows="4"
              maxlength="200"
            ></textarea>
            <div class="Message-Footer">
              <span class="CharCount">{{ newMessage.length }}/200</span>
              <button class="SendMessageBtn" @click="sendMessage">发送</button>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">留言板</h4>
            <span class="MessageCount">共 {{ messages.length }} 条留言</span>
          </div>
          <div class="MessageList">
            <div class="MessageItem" v-for="message in messages" :key="message.id">
              <div class="Message-Avatar" @click="goToUserProfileById(message.userId)">
                <img :src="message.avatar" :alt="message.nickname" style="cursor: pointer;" />
              </div>
              <div class="Message-Content">
                <div class="Message-Header">
                  <span class="Message-Author" @click="goToUserProfileById(message.userId)" style="cursor: pointer;">{{ message.nickname }}</span>
                  <span class="Message-Time">{{ message.createdAt }}</span>
                </div>
                <p class="Message-Text">{{ message.content }}</p>
              </div>
            </div>
            <div class="MessageEmpty" v-if="messages.length === 0">
              <p>暂无留言，快来留下第一条吧！</p>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite" v-if="followers.length > 0">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">TA 的粉丝</h4>
          </div>
          <div class="UserList">
            <div 
              class="UserItem" 
              v-for="user in followers.slice(0, 5)" 
              :key="user.id"
              @click="goToUserProfile(user)"
            >
              <img class="UserAvatar" :src="user.avatar" :alt="user.nickname" />
              <div class="UserInfo">
                <span class="UserName">{{ user.nickname }}</span>
                <span class="UserPosts">发帖 {{ user.postCount }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite" v-if="following.length > 0">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">TA 关注的人</h4>
          </div>
          <div class="UserList">
            <div 
              class="UserItem" 
              v-for="user in following.slice(0, 5)" 
              :key="user.id"
              @click="goToUserProfile(user)"
            >
              <img class="UserAvatar" :src="user.avatar" :alt="user.nickname" />
              <div class="UserInfo">
                <span class="UserName">{{ user.nickname }}</span>
                <span class="UserPosts">发帖 {{ user.postCount }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserProfile',
  data () {
    return {
      activeTab: 'topics',
      isFollowing: false,
      newMessage: '',
      userInfo: {
        id: 1,
        nickname: '用户',
        avatar: '',
        level: 'Lv.1',
        signature: '这个人很懒，什么都没留下...',
        postCount: 0,
        followerCount: 0,
        followingCount: 0,
        likeCount: 0
      },
      userTopics: [],
      favoriteTopics: [],
      messages: [],
      followers: [],
      following: [],
      sampleTopics: [
        {
          id: 1,
          gameId: 1,
          title: '4.6版本新角色那维莱特攻略分享，配队思路详解',
          excerpt: '作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法...',
          images: [],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '攻略达人小明',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
          createdAt: '2024-01-20 14:30',
          viewCount: 12580,
          replyCount: 356,
          likeCount: 289
        },
        {
          id: 2,
          gameId: 1,
          title: '4.6版本深渊12层满星配队分享，零氪也能过',
          excerpt: '本期深渊相对简单，分享一下我的零氪满星配队思路。上半用的是那维莱特纯水队，下半用的是妮绽放...',
          images: [],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '攻略达人小明',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
          createdAt: '2024-01-19 18:45',
          viewCount: 25680,
          replyCount: 568,
          likeCount: 890
        }
      ],
      sampleUsers: [
        { id: 1, nickname: '原神老玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square', postCount: 568, level: '大神' },
        { id: 2, nickname: '攻略达人小明', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square', postCount: 425, level: '达人' },
        { id: 3, nickname: '吃鸡大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square', postCount: 389, level: '大神' },
        { id: 4, nickname: '王者大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square', postCount: 356, level: '达人' },
        { id: 5, nickname: '单机游戏爱好者', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20enjoying%20game&image_size=square', postCount: 289, level: '达人' }
      ]
    }
  },
  computed: {
    userId () {
      return this.$route.params.userId
    }
  },
  methods: {
    loadUserData () {
      const userId = parseInt(this.userId) || 1
      const users = this.sampleUsers

      const user = users.find(u => u.id === userId) || users[0]

      this.userInfo = {
        id: user.id,
        nickname: user.nickname,
        avatar: user.avatar,
        level: user.level,
        signature: this.getSignatureById(user.id),
        postCount: user.postCount,
        followerCount: Math.floor(Math.random() * 1000) + 100,
        followingCount: Math.floor(Math.random() * 500) + 50,
        likeCount: Math.floor(Math.random() * 5000) + 100
      }

      this.userTopics = this.sampleTopics.map(topic => ({
        ...topic,
        authorName: this.userInfo.nickname,
        authorAvatar: this.userInfo.avatar
      }))

      this.favoriteTopics = [
        {
          ...this.sampleTopics[0],
          authorName: '原神老玩家',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square'
        }
      ]

      this.messages = this.getSampleMessages()

      this.followers = users.filter(u => u.id !== userId)
      this.following = users.slice(0, 3).filter(u => u.id !== userId)
    },
    getSignatureById (id) {
      const signatures = {
        1: '原神资深玩家，专注攻略分享',
        2: '游戏攻略达人，喜欢分享各种游戏技巧',
        3: 'FPS游戏爱好者，枪法精准',
        4: 'MOBA游戏大神，擅长各种英雄',
        5: '单机游戏爱好者，体验各种3A大作'
      }
      return signatures[id] || '这个人很懒，什么都没留下...'
    },
    getSampleMessages () {
      return [
        {
          id: 1,
          userId: 1,
          nickname: '原神老玩家',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square',
          content: '攻略写得太棒了，学到了很多！',
          createdAt: '2024-01-20 15:30'
        },
        {
          id: 2,
          userId: 6,
          nickname: '萌新玩家',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20newbie%20cute%20character&image_size=square',
          content: '请问那维莱特的圣遗物怎么搭配比较好？',
          createdAt: '2024-01-20 14:20'
        },
        {
          id: 3,
          userId: 3,
          nickname: '吃鸡大神',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square',
          content: '大佬，有空一起玩游戏啊！',
          createdAt: '2024-01-19 20:15'
        }
      ]
    },
    switchTab (tab) {
      this.activeTab = tab
    },
    toggleFollow () {
      this.isFollowing = !this.isFollowing
      if (this.isFollowing) {
        this.userInfo.followerCount++
        alert('关注成功！')
      } else {
        this.userInfo.followerCount--
        alert('已取消关注')
      }
    },
    sendMessage () {
      if (!this.newMessage.trim()) {
        alert('请输入留言内容')
        return
      }

      const currentUser = this.getCurrentUser()
      const currentUserId = this.getCurrentUserId()

      const message = {
        id: this.messages.length + 1,
        userId: currentUserId,
        nickname: currentUser.nickname,
        avatar: currentUser.avatar,
        content: this.newMessage.trim(),
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5)
      }

      this.messages.unshift(message)
      this.newMessage = ''
      alert('留言发送成功！')
    },
    getCurrentUser () {
      const userInfo = localStorage.getItem('userInfo')
      if (userInfo) {
        const info = JSON.parse(userInfo)
        return {
          nickname: info.nickname || '游客',
          avatar: info.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20default%20user&image_size=square'
        }
      }
      return {
        nickname: '游客',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20default%20user&image_size=square'
      }
    },
    viewTopic (topic) {
      if (topic.gameId && topic.id) {
        this.$router.push({
          name: 'GameTopicDetail',
          params: { gameId: topic.gameId, topicId: topic.id }
        })
      }
    },
    goToUserProfile (user) {
      this.$router.push({ name: 'UserProfile', params: { userId: user.id } })
    },
    goToUserProfileById (userId) {
      if (userId) {
        this.$router.push({ name: 'UserProfile', params: { userId: userId } })
      }
    },
    getCurrentUserId () {
      const userInfo = localStorage.getItem('userInfo')
      if (userInfo) {
        const info = JSON.parse(userInfo)
        return info.id || 999
      }
      return 999
    },
    goToUserProfileByAuthor (authorName) {
      const user = this.sampleUsers.find(u => u.nickname === authorName)
      if (user) {
        this.$router.push({ name: 'UserProfile', params: { userId: user.id } })
      }
    }
  },
  created () {
    this.loadUserData()
  },
  watch: {
    '$route.params.userId' () {
      this.loadUserData()
    }
  }
}
</script>

<style scoped>
.UserProfile {
  width: 1002px;
  margin: 0 auto;
}

.UserProfile-Header {
  margin-bottom: 16px;
  border-radius: 4px;
}

.UserInfo-Section {
  display: flex;
  padding: 30px;
  gap: 30px;
}

.UserAvatar-Large {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.UserAvatar-Large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.UserDetails {
  flex: 1;
}

.UserHeader-Top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.UserName-Large {
  margin: 0;
  font-size: 24px;
  color: #404040;
  font-weight: 600;
}

.UserLevel-Badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  border-radius: 12px;
  color: #fff;
  font-size: 13px;
}

.Level-Icon {
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%23fff' stroke='%23fff' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.FollowBtn {
  padding: 8px 24px;
  background: #00aaff;
  color: #fff;
  border: none;
  border-radius: 18px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.FollowBtn:hover {
  background: #0099e5;
}

.FollowBtn.following {
  background: #f5f6f8;
  color: #666;
  border: 1px solid #e6e7eb;
}

.FollowBtn.following:hover {
  background: #eef0f1;
}

.UserSignature {
  margin: 0 0 20px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.UserStats-Container {
  display: flex;
  gap: 40px;
}

.Stat-Item {
  text-align: center;
  cursor: pointer;
}

.Stat-Value {
  display: block;
  font-size: 24px;
  font-weight: 600;
  color: #404040;
  margin-bottom: 4px;
}

.Stat-Label {
  font-size: 13px;
  color: #999;
}

.UserProfile-Main {
  width: 100%;
}

.MainContent {
  width: 700px;
}

.Sidebar {
  width: 280px;
}

.Profile-Tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.TabBtn {
  padding: 10px 24px;
  background: #fff;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.TabBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.TabBtn.active {
  background: #00aaff;
  border-color: #00aaff;
  color: #fff;
}

.TopicList-Section {
  border-radius: 4px;
  margin-bottom: 16px;
}

.SectionHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #eef0f1;
}

.SectionTitle {
  margin: 0;
  font-size: 16px;
  color: #404040;
  font-weight: 600;
}

.TopicList {
  padding: 10px 0;
}

.TopicItem {
  display: flex;
  padding: 16px 20px;
  cursor: pointer;
  border-bottom: 1px solid #f5f6f8;
  transition: background 0.3s;
}

.TopicItem:hover {
  background: #fafbfc;
}

.TopicAvatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 12px;
  flex-shrink: 0;
}

.TopicAvatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.TopicContent {
  flex: 1;
  min-width: 0;
}

.TopicTitle {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
  line-height: 1.4;
}

.TopicTitle:hover {
  color: #00aaff;
}

.TopicTag {
  display: inline-block;
  padding: 2px 8px;
  margin-right: 8px;
  font-size: 11px;
  border-radius: 4px;
  vertical-align: middle;
}

.TopicTag.strategy {
  background: #e8f5e9;
  color: #4caf50;
}

.TopicTag.question {
  background: #fff3e0;
  color: #ff9800;
}

.TopicTag.normal,
.TopicTag.activity {
  background: #e3f2fd;
  color: #2196f3;
}

.TopicExcerpt {
  margin: 0 0 10px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.TopicImages {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.TopicImage {
  width: 120px;
  height: 80px;
  border-radius: 4px;
  overflow: hidden;
}

.TopicImage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.TopicMeta {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #999;
  gap: 12px;
}

.TopicAuthor {
  color: #666;
}

.TopicStats {
  display: flex;
  gap: 16px;
  margin-left: auto;
}

.StatItem {
  display: flex;
  align-items: center;
  gap: 4px;
}

.StatIcon {
  display: inline-block;
  width: 14px;
  height: 14px;
  opacity: 0.5;
}

.ViewIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E") no-repeat center;
}

.ReplyIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/%3E%3C/svg%3E") no-repeat center;
}

.LikeIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'/%3E%3C/svg%3E") no-repeat center;
}

.TopicEmpty {
  padding: 60px 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.SidebarModule {
  margin-bottom: 16px;
  border-radius: 4px;
}

.ModuleHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #eef0f1;
}

.ModuleTitle {
  margin: 0;
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.MessageCount {
  font-size: 12px;
  color: #999;
}

.Message-Form {
  padding: 16px;
}

.Message-Textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #404040;
  resize: none;
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.3s;
}

.Message-Textarea:focus {
  outline: none;
  border-color: #00aaff;
}

.Message-Footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}

.CharCount {
  font-size: 12px;
  color: #999;
}

.SendMessageBtn {
  padding: 8px 20px;
  background: #00aaff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
}

.SendMessageBtn:hover {
  background: #0099e5;
}

.MessageList {
  padding: 10px 0;
}

.MessageItem {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #f5f6f8;
}

.Message-Avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 10px;
  flex-shrink: 0;
}

.Message-Avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.Message-Content {
  flex: 1;
  min-width: 0;
}

.Message-Header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.Message-Author {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
}

.Message-Time {
  font-size: 11px;
  color: #999;
}

.Message-Text {
  margin: 0;
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  word-break: break-all;
}

.MessageEmpty {
  padding: 30px 16px;
  text-align: center;
  color: #999;
  font-size: 13px;
}

.UserList {
  padding: 10px 0;
}

.UserItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.UserItem:hover {
  background: #fafbfc;
}

.UserAvatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 10px;
}

.UserInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.UserName {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
}

.UserPosts {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.fl {
  float: left;
}

.fr {
  float: right;
}

.clearfix:before,
.clearfix:after {
  content: "";
  display: table;
  height: 0;
  visibility: hidden;
  clear: both;
}

.bgWhite {
  border: 1px solid #e6e7eb;
  background: #fff;
  border-radius: 4px;
  margin-bottom: 16px;
}
</style>