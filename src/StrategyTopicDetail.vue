<template>
  <div id="StrategyTopicDetail" class="StrategyTopicDetail">
    <div class="TopicDetail-Header bgWhite">
      <router-link class="BackBtn" :to="{ name: 'StrategyCenter' }">
        <span class="BackIcon"></span>
        返回攻略中心
      </router-link>
    </div>

    <div class="TopicDetail-Main clearfix">
      <div class="MainContent fl">
        <div class="TopicContentSection bgWhite">
          <div class="TopicTitleRow">
            <h1 class="TopicTitle">
              <span class="TopicTag strategy">{{ topicData.tagName }}</span>
              {{ topicData.title }}
            </h1>
            <div class="TopicAuthorInfo">
              <img class="AuthorAvatar" :src="topicData.authorAvatar" :alt="topicData.authorName" />
              <div class="AuthorDetails">
                <span class="AuthorName">{{ topicData.authorName }}</span>
                <span class="TopicTime">{{ topicData.createdAt }}</span>
              </div>
              <div class="TopicStatsRow">
                <span class="StatItem">
                  <span class="StatIcon ViewIcon"></span>
                  {{ formatNumber(topicData.viewCount) }} 阅读
                </span>
                <span class="StatItem">
                  <span class="StatIcon ReplyIcon"></span>
                  {{ topicData.replyCount }} 回复
                </span>
                <span class="StatItem" v-if="topicData.likeCount > 0">
                  <span class="StatIcon LikeIcon"></span>
                  {{ topicData.likeCount }} 点赞
                </span>
              </div>
            </div>
          </div>

          <div class="TopicImagesRow" v-if="topicData.images && topicData.images.length > 0">
            <div class="TopicImage" v-for="(img, idx) in topicData.images" :key="idx">
              <img :src="img" alt="" />
            </div>
          </div>

          <div class="TopicFullContent" v-html="topicData.fullContent">
          </div>

          <div class="TopicActions">
            <button class="ActionBtn" :class="{ liked: isLiked }" @click="toggleLike">
              <span class="ActionIcon LikeIcon"></span>
              <span class="ActionText">{{ isLiked ? '已点赞' : '点赞' }}</span>
              <span class="ActionCount" v-if="topicData.likeCount > 0">({{ topicData.likeCount }})</span>
            </button>
            <button class="ActionBtn" :class="{ favorited: isFavorited }" @click="toggleFavorite">
              <span class="ActionIcon FavoriteIcon"></span>
              <span class="ActionText">{{ isFavorited ? '已收藏' : '收藏' }}</span>
            </button>
            <button class="ActionBtn" @click="goToReply">
              <span class="ActionIcon ReplyIcon"></span>
              <span class="ActionText">回复</span>
              <span class="ActionCount" v-if="topicData.replyCount > 0">({{ topicData.replyCount }})</span>
            </button>
            <button class="ActionBtn" @click="shareTopic">
              <span class="ActionIcon ShareIcon"></span>
              <span class="ActionText">分享</span>
            </button>
          </div>
        </div>

        <div class="CommentSection bgWhite">
          <div class="CommentHeader">
            <h3 class="CommentTitle">全部评论 ({{ comments.length }})</h3>
            <div class="CommentSort">
              <button class="SortBtn" :class="{ active: sortBy === 'new' }" @click="sortBy = 'new'">最新</button>
              <button class="SortBtn" :class="{ active: sortBy === 'hot' }" @click="sortBy = 'hot'">最热</button>
            </div>
          </div>

          <div class="CommentList">
            <div class="CommentItem" v-for="(comment, index) in sortedComments" :key="comment.id">
              <div class="CommentAvatar">
                <img :src="comment.authorAvatar" :alt="comment.authorName" />
              </div>
              <div class="CommentContent">
                <div class="CommentMeta">
                  <span class="CommentAuthor">{{ comment.authorName }}</span>
                  <span class="CommentTime">{{ comment.createdAt }}</span>
                  <span class="CommentFloor" v-if="index > 0">{{ index }}楼</span>
                  <span class="CommentFloor" v-else>楼主</span>
                </div>
                <div class="CommentText" v-html="comment.content"></div>
                <div class="CommentImages" v-if="comment.images && comment.images.length > 0">
                  <div class="CommentImage" v-for="(img, idx) in comment.images" :key="idx">
                    <img :src="img" alt="" />
                  </div>
                </div>
                <div class="CommentActions">
                  <button class="CommentActionBtn" :class="{ liked: comment.isLiked }" @click="toggleCommentLike(comment.id)">
                    <span class="CommentActionIcon LikeSmallIcon"></span>
                    <span class="CommentActionText">{{ comment.isLiked ? '已点赞' : '点赞' }}</span>
                    <span class="CommentActionCount" v-if="comment.likeCount > 0">({{ comment.likeCount }})</span>
                  </button>
                  <button class="CommentActionBtn" @click="replyToComment(comment)">
                    <span class="CommentActionIcon ReplySmallIcon"></span>
                    <span class="CommentActionText">回复</span>
                  </button>
                </div>

                <div class="ReplySection" v-if="comment.replies && comment.replies.length > 0">
                  <div class="ReplyItem" v-for="reply in comment.replies" :key="reply.id">
                    <span class="ReplyAuthor">{{ reply.authorName }}</span>
                    <span class="ReplyTo" v-if="reply.toAuthorName">回复 <span class="ReplyToName">{{ reply.toAuthorName }}</span></span>
                    <span class="ReplyContent" v-html="reply.content"></span>
                    <div class="ReplyMeta">
                      <span class="ReplyTime">{{ reply.createdAt }}</span>
                      <button class="ReplyActionBtn" @click="replyToReply(reply, comment)">回复</button>
                    </div>
                  </div>
                  <button class="ViewMoreRepliesBtn" v-if="comment.replyCount > comment.replies.length" @click="loadMoreReplies(comment)">
                    查看更多回复 ({{ comment.replyCount - comment.replies.length }})
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="CommentEmpty" v-if="sortedComments.length === 0">
            <p>暂无评论，快来发表第一条评论吧！</p>
          </div>
        </div>

        <div class="ReplyInputSection bgWhite" id="replyInputSection">
          <div class="ReplyHint" v-if="replyToComment">
            回复 <span class="ReplyToUser">{{ replyToComment.authorName }}</span>
            <button class="CancelReplyBtn" @click="cancelReply">取消回复</button>
          </div>
          <div class="ReplyBox">
            <textarea
              class="ReplyTextarea"
              v-model="replyContent"
              :placeholder="replyToComment ? '回复 ' + replyToComment.authorName + '...' : '发表你的观点...'"
              rows="3"
            ></textarea>
          </div>
          <div class="ReplyActions">
            <button class="ReplyBtn" @click="submitReply" :disabled="!replyContent.trim()">
              发表评论
            </button>
          </div>
        </div>
      </div>

      <div class="Sidebar fr">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">相关游戏</h4>
          </div>
          <div class="GameInfoCard" v-if="gameInfo">
            <img class="GameInfoCover" :src="gameInfo.cover" :alt="gameInfo.name" />
            <div class="GameInfoDetails">
              <h5 class="GameInfoName">{{ gameInfo.name }}</h5>
              <div class="GameInfoRating">
                <div class="Stars">
                  <span
                    class="Star"
                    :class="{ filled: i <= Math.floor(gameInfo.rating) }"
                    v-for="i in 5"
                    :key="i"
                  ></span>
                </div>
                <span class="RatingValue">{{ gameInfo.rating.toFixed(1) }}</span>
              </div>
              <div class="GameInfoTags">
                <span class="GameInfoTag" v-for="tag in gameInfo.tags" :key="tag">{{ tag }}</span>
              </div>
            </div>
            <router-link class="GameInfoLink" :to="{ name: 'GameDetail', params: { gameId: gameInfo.id } }">
              进入游戏专区
            </router-link>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">相关攻略</h4>
          </div>
          <div class="RelatedTopicList">
            <div class="RelatedTopicItem" v-for="topic in relatedTopics" :key="topic.id" @click="viewRelatedTopic(topic)">
              <span class="RelatedTopicTitle">{{ topic.title }}</span>
              <div class="RelatedTopicMeta">
                <span class="RelatedTopicAuthor">{{ topic.author }}</span>
                <span class="RelatedTopicReplies">{{ topic.replyCount }} 回复</span>
              </div>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">活跃攻略作者</h4>
          </div>
          <div class="ActiveAuthorList">
            <div class="ActiveAuthorItem" v-for="author in activeAuthors" :key="author.id" @click="viewAuthorProfile(author)">
              <img class="AuthorAvatar" :src="author.avatar" :alt="author.nickname" />
              <div class="UserInfo">
                <span class="UserName">{{ author.nickname }}</span>
                <span class="UserPosts">攻略 {{ author.guideCount }} 篇</span>
              </div>
              <div class="UserRank">
                <span class="RankBadge" :class="'rank-' + author.rankLevel">{{ author.rankName }}</span>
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
  name: 'StrategyTopicDetail',
  data () {
    return {
      topicId: 1,
      sortBy: 'new',
      isLiked: false,
      isFavorited: false,
      replyContent: '',
      replyToComment: null,
      gameInfo: null,
      topicData: {
        id: 1,
        title: '4.6版本那维莱特配队全攻略，从入门到精通',
        excerpt: '作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法...',
        fullContent: '<p>作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法，帮助大家更好地使用这位角色。</p><p><br></p><h4>一、角色定位与核心机制</h4><p>那维莱特是一名五星水属性法器角色，定位为主C。他的核心机制是通过元素战技和元素爆发积攒"章印"，当章印达到3层时，可以释放强力的重击输出。</p><p><br></p><h4>二、推荐配队</h4><p><strong>1. 纯水队（推荐）</strong></p><ul><li>那维莱特（主C）</li><li>芙宁娜（副C/增伤）</li><li>白术（治疗/护盾）</li><li>万叶（增伤/聚怪）</li></ul><p><br></p><p><strong>2. 双水双风队</strong></p><ul><li>那维莱特（主C）</li><li>心海（治疗/脱手）</li><li>万叶（增伤/聚怪）</li><li>砂糖（精通拐/充能）</li></ul><p><br></p><h4>三、输出手法</h4><p>1. 先开元素战技获取水元素附魔</p><p>2. 按3次蓄力攻击积攒章印</p><p>3. 开启元素爆发</p><p>4. 持续蓄力输出</p><p><br></p><p>希望这篇攻略对大家有所帮助！有问题可以在评论区提问~</p>',
        images: [],
        tagName: '攻略',
        authorName: '攻略达人小明',
        authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
        createdAt: '2024-01-20 14:30',
        viewCount: 125680,
        replyCount: 356,
        likeCount: 2890,
        gameId: 1,
        gameName: '原神'
      },
      games: [
        {
          id: 1,
          name: '原神',
          category: 'rpg',
          categoryName: '角色扮演',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20logo%20icon%20style&image_size=square',
          tags: ['开放世界', '二次元', '动作'],
          rating: 9.2,
          ratingCount: 125680
        },
        {
          id: 2,
          name: '王者荣耀',
          category: 'moba',
          categoryName: 'MOBA游戏',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%20logo%20icon%20style&image_size=square',
          tags: ['MOBA', '竞技', '5v5'],
          rating: 8.5,
          ratingCount: 98750
        },
        {
          id: 3,
          name: '黑神话：悟空',
          category: 'action',
          categoryName: '动作冒险',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20black%20myth%20wukong%20monkey%20king%20logo%20icon&image_size=square',
          tags: ['动作', '3A', '魂系'],
          rating: 9.5,
          ratingCount: 45620
        },
        {
          id: 4,
          name: '和平精英',
          category: 'shooter',
          categoryName: '射击游戏',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20pubg%20mobile%20battle%20royale%20logo%20icon&image_size=square',
          tags: ['射击', '大逃杀', '多人'],
          rating: 8.8,
          ratingCount: 87650
        }
      ],
      topics: [
        {
          id: 1,
          title: '4.6版本那维莱特配队全攻略，从入门到精通',
          author: '攻略达人小明',
          replyCount: 356,
          viewCount: 125680,
          likeCount: 2890,
          gameId: 1,
          gameName: '原神'
        },
        {
          id: 2,
          title: 'S37赛季最强射手排行，马可波罗登顶T0',
          author: '王者大神',
          replyCount: 456,
          viewCount: 98560,
          likeCount: 1890,
          gameId: 2,
          gameName: '王者荣耀'
        },
        {
          id: 3,
          title: '黑神话全BOSS战攻略，灵虚子打法详解',
          author: '魂系老司机',
          replyCount: 789,
          viewCount: 85680,
          likeCount: 3560,
          gameId: 3,
          gameName: '黑神话悟空'
        },
        {
          id: 4,
          title: '新赛季灵敏度设置分享，附压枪教学视频',
          author: '吃鸡大神',
          replyCount: 568,
          viewCount: 72560,
          likeCount: 2120,
          gameId: 4,
          gameName: '和平精英'
        },
        {
          id: 5,
          title: '14.8版本更新解析，多英雄大幅加强',
          author: 'LOL老玩家',
          replyCount: 423,
          viewCount: 65890,
          likeCount: 1890,
          gameId: 5,
          gameName: '英雄联盟'
        }
      ],
      comments: [
        {
          id: 101,
          topicId: 1,
          authorName: '新手玩家',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20avatar%20cartoon%20character&image_size=square',
          content: '<p>感谢分享！对我这个新手太有帮助了，请问中期套装在哪里获取呢？</p>',
          images: [],
          createdAt: '2024-01-20 15:00',
          likeCount: 15,
          isLiked: false,
          replyCount: 2,
          replies: [
            {
              id: 201,
              authorName: '攻略达人小明',
              authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
              toAuthorName: '新手玩家',
              content: '中期套装在第三章的秘密商人那里可以买到，或者打精英怪也有几率掉落。',
              createdAt: '2024-01-20 15:30'
            },
            {
              id: 202,
              authorName: '路人甲',
              authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20happy%20player&image_size=square',
              toAuthorName: '攻略达人小明',
              content: '感谢大佬回答！我也卡在那里了',
              createdAt: '2024-01-20 16:00'
            }
          ]
        },
        {
          id: 102,
          topicId: 1,
          authorName: '老玩家',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer&image_size=square',
          content: '<p>写得不错！不过我补充一点，后期技能可以把护盾换成闪电链，清怪效率更高。</p><p><br></p><p>另外，配队方面，那维莱特其实也可以尝试带钟离，护盾更稳。</p>',
          images: [],
          createdAt: '2024-01-20 17:00',
          likeCount: 8,
          isLiked: false,
          replyCount: 0,
          replies: []
        },
        {
          id: 103,
          topicId: 1,
          authorName: '原神爱好者',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20female%20gamer&image_size=square',
          content: '<p>收藏了！正愁不知道怎么配队呢。请问那维莱特的圣遗物带什么比较好？</p>',
          images: [],
          createdAt: '2024-01-20 18:00',
          likeCount: 3,
          isLiked: false,
          replyCount: 1,
          replies: [
            {
              id: 203,
              authorName: '攻略达人小明',
              authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
              toAuthorName: '原神爱好者',
              content: '圣遗物推荐带四件套逐影猎人，或者二水二决斗也可以。',
              createdAt: '2024-01-20 18:30'
            }
          ]
        }
      ],
      activeAuthors: [
        { id: 1, nickname: '原神老玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square', guideCount: 568, rankLevel: 'legend', rankName: '传说' },
        { id: 2, nickname: '攻略达人小明', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square', guideCount: 425, rankLevel: 'master', rankName: '大师' },
        { id: 3, nickname: '吃鸡大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square', guideCount: 389, rankLevel: 'master', rankName: '大师' },
        { id: 4, nickname: '王者大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square', guideCount: 356, rankLevel: 'diamond', rankName: '钻石' },
        { id: 5, nickname: '魂系老司机', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20souls%20veteran%20gamer&image_size=square', guideCount: 289, rankLevel: 'diamond', rankName: '钻石' }
      ]
    }
  },
  computed: {
    sortedComments () {
      let comments = [...this.comments.filter(c => c.topicId === this.topicId)]
      if (this.sortBy === 'hot') {
        comments.sort((a, b) => b.likeCount - a.likeCount)
      } else {
        comments.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      }
      return comments
    },
    relatedTopics () {
      return this.topics
        .filter(t => t.id !== this.topicId)
        .slice(0, 5)
    }
  },
  created: function () {
    this.topicId = parseInt(this.$route.params.topicId) || 1
    this.loadTopicData()
    this.loadFavoriteState()
  },
  watch: {
    '$route.params': function (newParams) {
      this.topicId = parseInt(newParams.topicId) || 1
      this.loadTopicData()
      this.loadFavoriteState()
    }
  },
  methods: {
    formatNumber (num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num.toString()
    },
    loadTopicData: function () {
      const topic = this.topics.find(t => t.id === this.topicId)
      if (topic) {
        this.topicData = {
          ...this.topicData,
          ...topic
        }
        const game = this.games.find(g => g.name === topic.gameName || g.id === topic.gameId)
        if (game) {
          this.gameInfo = { ...game }
        }
      }
    },
    loadFavoriteState: function () {
      const favorites = JSON.parse(localStorage.getItem('favoriteTopics') || '[]')
      this.isFavorited = favorites.includes(this.topicId)
    },
    toggleLike: function () {
      const isLogin = localStorage.getItem('isLogin') === 'true'
      if (!isLogin) {
        alert('请先登录后再点赞')
        this.$router.push({ name: 'login' })
        return
      }
      this.isLiked = !this.isLiked
      if (this.isLiked) {
        this.topicData.likeCount++
      } else {
        this.topicData.likeCount--
      }
    },
    toggleFavorite: function () {
      const isLogin = localStorage.getItem('isLogin') === 'true'
      if (!isLogin) {
        alert('请先登录后再收藏')
        this.$router.push({ name: 'login' })
        return
      }
      this.isFavorited = !this.isFavorited
      let favorites = JSON.parse(localStorage.getItem('favoriteTopics') || '[]')
      if (this.isFavorited) {
        if (!favorites.includes(this.topicId)) {
          favorites.push(this.topicId)
        }
        alert('收藏成功！')
      } else {
        favorites = favorites.filter(id => id !== this.topicId)
        alert('已取消收藏')
      }
      localStorage.setItem('favoriteTopics', JSON.stringify(favorites))
    },
    toggleCommentLike: function (commentId) {
      const isLogin = localStorage.getItem('isLogin') === 'true'
      if (!isLogin) {
        alert('请先登录后再点赞')
        this.$router.push({ name: 'login' })
        return
      }
      const comment = this.comments.find(c => c.id === commentId)
      if (comment) {
        comment.isLiked = !comment.isLiked
        if (comment.isLiked) {
          comment.likeCount++
        } else {
          comment.likeCount--
        }
      }
    },
    goToReply: function () {
      const el = document.getElementById('replyInputSection')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    },
    replyToComment: function (comment) {
      this.replyToComment = comment
      this.goToReply()
    },
    replyToReply: function (reply, comment) {
      this.replyToComment = {
        ...comment,
        replyTo: reply,
        authorName: reply.authorName
      }
      this.goToReply()
    },
    cancelReply: function () {
      this.replyToComment = null
    },
    submitReply: function () {
      if (!this.replyContent.trim()) {
        alert('请输入评论内容')
        return
      }

      const isLogin = localStorage.getItem('isLogin') === 'true'
      if (!isLogin) {
        alert('请先登录后再发表评论')
        this.$router.push({ name: 'login' })
        return
      }

      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
      const currentUser = {
        name: userInfo.nickname || '当前用户',
        avatar: userInfo.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square'
      }

      const now = new Date()
      const timeStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString().substring(0, 5)

      if (this.replyToComment) {
        if (this.replyToComment.replyTo) {
          const newReply = {
            id: Date.now(),
            authorName: currentUser.name,
            authorAvatar: currentUser.avatar,
            toAuthorName: this.replyToComment.authorName,
            content: this.replyContent,
            createdAt: timeStr
          }
          const comment = this.comments.find(c => c.id === this.replyToComment.id)
          if (comment) {
            comment.replies.push(newReply)
            comment.replyCount++
          }
        } else {
          const newReply = {
            id: Date.now(),
            authorName: currentUser.name,
            authorAvatar: currentUser.avatar,
            toAuthorName: this.replyToComment.authorName,
            content: this.replyContent,
            createdAt: timeStr
          }
          const comment = this.comments.find(c => c.id === this.replyToComment.id)
          if (comment) {
            comment.replies.push(newReply)
            comment.replyCount++
          }
        }
      } else {
        const newComment = {
          id: Date.now(),
          topicId: this.topicId,
          authorName: currentUser.name,
          authorAvatar: currentUser.avatar,
          content: this.replyContent,
          images: [],
          createdAt: timeStr,
          likeCount: 0,
          isLiked: false,
          replyCount: 0,
          replies: []
        }
        this.comments.push(newComment)
        this.topicData.replyCount++
      }

      this.replyContent = ''
      this.replyToComment = null
      alert('评论发表成功！')
    },
    shareTopic: function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href)
        alert('链接已复制到剪贴板！')
      } else {
        alert('分享链接：' + window.location.href)
      }
    },
    viewRelatedTopic: function (topic) {
      this.$router.push({ name: 'StrategyTopicDetail', params: { topicId: topic.id } })
    },
    viewAuthorProfile: function (author) {
      this.$router.push({ name: 'UserProfile', params: { userId: author.id } })
    },
    loadMoreReplies: function (comment) {
      alert('加载更多回复功能')
    }
  }
}
</script>

<style scoped>
.StrategyTopicDetail {
  width: 1002px;
  margin: 0 auto;
}

.TopicDetail-Header {
  padding: 16px 20px;
  margin-bottom: 16px;
  border-radius: 4px;
}

.BackBtn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #666;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.BackBtn:hover {
  color: #00aaff;
}

.BackIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='15 18 9 12 15 6'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center;
}

.TopicDetail-Main {
  width: 100%;
}

.MainContent {
  width: 700px;
}

.Sidebar {
  width: 280px;
}

.TopicContentSection {
  margin-bottom: 16px;
  border-radius: 4px;
  padding: 24px;
}

.TopicTitleRow {
  margin-bottom: 20px;
}

.TopicTitle {
  margin: 0 0 16px 0;
  font-size: 20px;
  font-weight: 700;
  color: #404040;
  line-height: 1.5;
}

.TopicTag {
  display: inline-block;
  padding: 4px 12px;
  margin-right: 12px;
  font-size: 13px;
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

.TopicAuthorInfo {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.AuthorAvatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.AuthorDetails {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.AuthorName {
  font-size: 14px;
  font-weight: 600;
  color: #404040;
}

.TopicTime {
  font-size: 12px;
  color: #999;
}

.TopicStatsRow {
  display: flex;
  gap: 20px;
  margin-left: auto;
}

.StatItem {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #666;
}

.StatIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  opacity: 0.6;
}

.ViewIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E") no-repeat center;
}

.ReplyIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/%3E%3C/svg%3E") no-repeat center;
}

.LikeIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'/%3E%3C/svg%3E") no-repeat center;
}

.TopicImagesRow {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.TopicImage {
  max-width: 400px;
  max-height: 300px;
  border-radius: 8px;
  overflow: hidden;
}

.TopicImage img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.TopicFullContent {
  font-size: 15px;
  line-height: 1.8;
  color: #404040;
  margin-bottom: 24px;
}

.TopicFullContent h4 {
  margin: 20px 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #404040;
}

.TopicFullContent p {
  margin: 0 0 12px 0;
}

.TopicFullContent ul {
  margin: 0 0 12px 20px;
  padding: 0;
}

.TopicFullContent li {
  margin: 4px 0;
}

.TopicActions {
  display: flex;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid #eef0f1;
}

.ActionBtn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  background: #f5f6f8;
  border: 1px solid #e6e7eb;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.ActionBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.ActionBtn.liked {
  background: #fff0f0;
  border-color: #ff4c4c;
  color: #ff4c4c;
}

.ActionBtn.favorited {
  background: #fff8e1;
  border-color: #ffc107;
  color: #ffc107;
}

.ActionIcon {
  display: inline-block;
  width: 18px;
  height: 18px;
}

.ActionText {
  font-weight: 500;
}

.ActionCount {
  font-size: 13px;
  opacity: 0.8;
}

.FavoriteIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/%3E%3C/svg%3E") no-repeat center;
}

.ActionBtn.favorited .FavoriteIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='2'%3E%3Cpath d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/%3E%3C/svg%3E") no-repeat center;
}

.ShareIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Ccircle cx='18' cy='5' r='3'/%3E%3Ccircle cx='6' cy='12' r='3'/%3E%3Ccircle cx='18' cy='19' r='3'/%3E%3Cline x1='8.59' y1='13.51' x2='15.42' y2='17.49'/%3E%3Cline x1='15.41' y1='6.51' x2='8.59' y2='10.49'/%3E%3C/svg%3E") no-repeat center;
}

.CommentSection {
  margin-bottom: 16px;
  border-radius: 4px;
}

.CommentHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #eef0f1;
}

.CommentTitle {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #404040;
}

.CommentSort {
  display: flex;
  gap: 8px;
}

.SortBtn {
  padding: 6px 16px;
  background: transparent;
  border: 1px solid #e6e7eb;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.SortBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.SortBtn.active {
  background: #00aaff;
  border-color: #00aaff;
  color: #fff;
}

.CommentList {
  padding: 10px 0;
}

.CommentItem {
  display: flex;
  padding: 16px 24px;
  border-bottom: 1px solid #f5f6f8;
  gap: 12px;
}

.CommentAvatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.CommentAvatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.CommentContent {
  flex: 1;
  min-width: 0;
}

.CommentMeta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.CommentAuthor {
  font-size: 14px;
  font-weight: 600;
  color: #404040;
}

.CommentTime {
  font-size: 12px;
  color: #999;
}

.CommentFloor {
  font-size: 12px;
  color: #00aaff;
  background: #e8f4ff;
  padding: 2px 8px;
  border-radius: 4px;
}

.CommentText {
  font-size: 14px;
  color: #404040;
  line-height: 1.7;
  margin-bottom: 8px;
}

.CommentImages {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.CommentImage {
  width: 100px;
  height: 75px;
  border-radius: 4px;
  overflow: hidden;
}

.CommentImage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.CommentActions {
  display: flex;
  gap: 16px;
}

.CommentActionBtn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: transparent;
  border: none;
  font-size: 12px;
  color: #999;
  cursor: pointer;
  transition: color 0.3s;
}

.CommentActionBtn:hover {
  color: #00aaff;
}

.CommentActionBtn.liked {
  color: #ff4c4c;
}

.CommentActionIcon {
  display: inline-block;
  width: 14px;
  height: 14px;
}

.LikeSmallIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'/%3E%3C/svg%3E") no-repeat center;
}

.ReplySmallIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/%3E%3C/svg%3E") no-repeat center;
}

.CommentActionText {
  font-size: 12px;
}

.CommentActionCount {
  font-size: 12px;
  opacity: 0.8;
}

.ReplySection {
  margin-top: 12px;
  padding: 12px 16px;
  background: #fafbfc;
  border-radius: 6px;
}

.ReplyItem {
  padding: 8px 0;
  border-bottom: 1px solid #eef0f1;
}

.ReplyItem:last-child {
  border-bottom: none;
}

.ReplyAuthor {
  font-size: 13px;
  font-weight: 600;
  color: #404040;
}

.ReplyTo {
  font-size: 12px;
  color: #999;
}

.ReplyToName {
  color: #666;
  font-weight: 500;
}

.ReplyContent {
  font-size: 13px;
  color: #404040;
  line-height: 1.6;
  margin-left: 4px;
}

.ReplyMeta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.ReplyTime {
  font-size: 11px;
  color: #999;
}

.ReplyActionBtn {
  padding: 0;
  background: transparent;
  border: none;
  font-size: 11px;
  color: #00aaff;
  cursor: pointer;
}

.ViewMoreRepliesBtn {
  padding: 8px 0;
  background: transparent;
  border: none;
  font-size: 13px;
  color: #00aaff;
  cursor: pointer;
}

.CommentEmpty {
  padding: 40px 24px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.ReplyInputSection {
  margin-bottom: 16px;
  border-radius: 4px;
  padding: 20px 24px;
}

.ReplyHint {
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 8px;
}

.ReplyToUser {
  color: #00aaff;
  font-weight: 500;
}

.CancelReplyBtn {
  padding: 2px 8px;
  background: transparent;
  border: 1px solid #e6e7eb;
  border-radius: 10px;
  font-size: 12px;
  color: #999;
  cursor: pointer;
  transition: all 0.3s;
}

.CancelReplyBtn:hover {
  border-color: #ff4c4c;
  color: #ff4c4c;
}

.ReplyBox {
  margin-bottom: 12px;
}

.ReplyTextarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e6e7eb;
  border-radius: 8px;
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.ReplyTextarea:focus {
  outline: none;
  border-color: #00aaff;
}

.ReplyActions {
  display: flex;
  justify-content: flex-end;
}

.ReplyBtn {
  padding: 10px 32px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  border: none;
  border-radius: 20px;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s;
}

.ReplyBtn:hover:not(:disabled) {
  background: linear-gradient(135deg, #0099e5, #00bbee);
  transform: translateY(-1px);
}

.ReplyBtn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.SidebarModule {
  margin-bottom: 16px;
  border-radius: 4px;
}

.ModuleHeader {
  padding: 12px 16px;
  border-bottom: 1px solid #eef0f1;
}

.ModuleTitle {
  margin: 0;
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.GameInfoCard {
  padding: 16px;
}

.GameInfoCover {
  width: 100%;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
}

.GameInfoDetails {
  margin-bottom: 12px;
}

.GameInfoName {
  margin: 0 0 8px 0;
  font-size: 15px;
  font-weight: 600;
  color: #404040;
}

.GameInfoRating {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.Stars {
  display: flex;
  gap: 1px;
}

.Star {
  display: inline-block;
  width: 12px;
  height: 12px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%23ddd' stroke='%23ddd' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.Star.filled {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.RatingValue {
  font-size: 14px;
  font-weight: bold;
  color: #ffc107;
}

.GameInfoTags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.GameInfoTag {
  padding: 2px 8px;
  background: #f0f5ff;
  color: #00aaff;
  font-size: 11px;
  border-radius: 4px;
}

.GameInfoLink {
  display: block;
  text-align: center;
  padding: 8px 0;
  background: #f5f6f8;
  border-radius: 4px;
  font-size: 13px;
  color: #666;
  text-decoration: none;
  transition: all 0.3s;
}

.GameInfoLink:hover {
  background: #00aaff;
  color: #fff;
}

.RelatedTopicList {
  padding: 10px 0;
}

.RelatedTopicItem {
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.RelatedTopicItem:hover {
  background: #fafbfc;
}

.RelatedTopicTitle {
  display: block;
  font-size: 13px;
  color: #404040;
  line-height: 1.5;
  margin-bottom: 6px;
}

.RelatedTopicTitle:hover {
  color: #00aaff;
}

.RelatedTopicMeta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  color: #999;
}

.ActiveAuthorList {
  padding: 10px 0;
}

.ActiveAuthorItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.ActiveAuthorItem:hover {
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

.UserRank {
  min-width: 40px;
}

.RankBadge {
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 10px;
  font-weight: 500;
}

.RankBadge.rank-legend {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
  color: #fff;
}

.RankBadge.rank-master {
  background: linear-gradient(135deg, #9c27b0, #ba68c8);
  color: #fff;
}

.RankBadge.rank-diamond {
  background: linear-gradient(135deg, #00aaff, #00ccff);
  color: #fff;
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
}
</style>
