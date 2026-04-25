<template>
  <div id="GameTopicDetail" class="GameTopicDetail">
    <div class="TopicDetail-Header bgWhite">
      <router-link class="BackBtn" :to="backRoute">
        <span class="BackIcon"></span>
        {{ backText }}
      </router-link>
    </div>

    <div class="TopicDetail-Main clearfix">
      <div class="MainContent fl">
        <div class="TopicContentSection bgWhite">
          <div class="TopicTitleRow">
            <h1 class="TopicTitle">
              <span class="TopicTag" :class="topicData.tagType">{{ topicData.tagName }}</span>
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
                  {{ topicData.viewCount }} 阅读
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
            <h4 class="ModuleTitle">游戏信息</h4>
          </div>
          <div class="GameInfoCard">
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
            <router-link class="GameInfoLink" :to="{ name: 'GameDetail', params: { gameId: gameId } }">
              进入游戏专区
            </router-link>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">相关话题</h4>
          </div>
          <div class="RelatedTopicList">
            <div class="RelatedTopicItem" v-for="topic in relatedTopics" :key="topic.id" @click="viewRelatedTopic(topic)">
              <span class="RelatedTopicTitle">{{ topic.title }}</span>
              <div class="RelatedTopicMeta">
                <span class="RelatedTopicAuthor">{{ topic.authorName }}</span>
                <span class="RelatedTopicReplies">{{ topic.replyCount }} 回复</span>
              </div>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">活跃用户</h4>
          </div>
          <div class="ActiveUserList">
            <div class="ActiveUserItem" v-for="user in activeUsers" :key="user.id">
              <img class="UserAvatar" :src="user.avatar" :alt="user.nickname" />
              <div class="UserInfo">
                <span class="UserName">{{ user.nickname }}</span>
                <span class="UserPosts">发帖 {{ user.postCount }}</span>
              </div>
              <div class="UserRank">
                <span class="RankBadge">{{ user.rankLevel }}</span>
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
  name: 'GameTopicDetail',
  data () {
    return {
      gameId: 1,
      topicId: 1,
      sortBy: 'new',
      isLiked: false,
      replyContent: '',
      replyToComment: null,
      fromPage: '',
      gameInfo: {
        id: 1,
        name: '原神',
        category: 'rpg',
        categoryName: '角色扮演',
        cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20logo%20icon%20style&image_size=square',
        tags: ['开放世界', '二次元', '动作'],
        rating: 9.2,
        ratingCount: 125680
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
        }
      ],
      topicData: {
        id: 1,
        gameId: 1,
        title: '4.6版本新角色那维莱特攻略分享，配队思路详解',
        excerpt: '作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法...',
        fullContent: '<p>作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法，帮助大家更好地使用这位角色。</p><p><br></p><h4>一、角色定位与核心机制</h4><p>那维莱特是一名五星水属性法器角色，定位为主C。他的核心机制是通过元素战技和元素爆发积攒"章印"，当章印达到3层时，可以释放强力的重击输出。</p><p><br></p><h4>二、推荐配队</h4><p><strong>1. 纯水队（推荐）</strong></p><ul><li>那维莱特（主C）</li><li>芙宁娜（副C/增伤）</li><li>白术（治疗/护盾）</li><li>万叶（增伤/聚怪）</li></ul><p><br></p><p><strong>2. 双水双风队</strong></p><ul><li>那维莱特（主C）</li><li>心海（治疗/脱手）</li><li>万叶（增伤/聚怪）</li><li>砂糖（精通拐/充能）</li></ul><p><br></p><h4>三、输出手法</h4><p>1. 先开元素战技获取水元素附魔</p><p>2. 按3次蓄力攻击积攒章印</p><p>3. 开启元素爆发</p><p>4. 持续蓄力输出</p><p><br></p><p>希望这篇攻略对大家有所帮助！有问题可以在评论区提问~</p>',
        images: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20character%20guide%20strategy%20screenshot&image_size=square_hd'
        ],
        tagType: 'strategy',
        tagName: '攻略',
        authorName: '攻略达人小明',
        authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
        createdAt: '2024-01-20 14:30',
        viewCount: 12580,
        replyCount: 356,
        likeCount: 289
      },
      topics: [
        {
          id: 1,
          gameId: 1,
          title: '4.6版本新角色那维莱特攻略分享，配队思路详解',
          excerpt: '作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法...',
          fullContent: '<p>作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法，帮助大家更好地使用这位角色。</p><p><br></p><h4>一、角色定位与核心机制</h4><p>那维莱特是一名五星水属性法器角色，定位为主C。他的核心机制是通过元素战技和元素爆发积攒"章印"，当章印达到3层时，可以释放强力的重击输出。</p><p><br></p><h4>二、推荐配队</h4><p><strong>1. 纯水队（推荐）</strong></p><ul><li>那维莱特（主C）</li><li>芙宁娜（副C/增伤）</li><li>白术（治疗/护盾）</li><li>万叶（增伤/聚怪）</li></ul><p><br></p><p><strong>2. 双水双风队</strong></p><ul><li>那维莱特（主C）</li><li>心海（治疗/脱手）</li><li>万叶（增伤/聚怪）</li><li>砂糖（精通拐/充能）</li></ul><p><br></p><h4>三、输出手法</h4><p>1. 先开元素战技获取水元素附魔</p><p>2. 按3次蓄力攻击积攒章印</p><p>3. 开启元素爆发</p><p>4. 持续蓄力输出</p><p><br></p><p>希望这篇攻略对大家有所帮助！有问题可以在评论区提问~</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20character%20guide%20strategy%20screenshot&image_size=square_hd'
          ],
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
          title: '萌新求助！刚入坑应该抽什么角色？',
          excerpt: '大家好，我是刚入坑的萌新，现在有30抽，请问应该等什么角色比较好？目前只有御四家...',
          fullContent: '<p>大家好，我是刚入坑的萌新，现在有30抽，请问应该等什么角色比较好？目前只有御四家，感觉打怪有点吃力。</p><p><br></p><p>现在池子里面的角色我都不太了解，有没有大佬推荐一下？</p><p><br></p><p>另外，我应该优先升级哪个角色呢？是先把一个角色拉满，还是均衡发展？</p><p><br></p><p>求大佬指点！</p>',
          images: [],
          tagType: 'question',
          tagName: '求助',
          authorName: '萌新玩家',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20newbie%20cute%20character&image_size=square',
          createdAt: '2024-01-20 12:15',
          viewCount: 5680,
          replyCount: 189,
          likeCount: 45
        },
        {
          id: 3,
          gameId: 1,
          title: '4.6版本深渊12层满星配队分享，零氪也能过',
          excerpt: '本期深渊相对简单，分享一下我的零氪满星配队思路。上半用的是那维莱特纯水队，下半用的是妮绽放...',
          fullContent: '<p>本期深渊相对简单，分享一下我的零氪满星配队思路。</p><p><br></p><h4>上半：那维莱特纯水队</h4><p>那维莱特（主C）+ 芙宁娜（副C）+ 白术（治疗）+ 万叶（增伤）</p><p><br></p><p>输出手法：那维莱特开E后，蓄力输出，芙宁娜E技能持续挂水，万叶QE增伤，白术确保生存。</p><p><br></p><h4>下半：妮绽放队</h4><p>妮露（核心）+ 草主（挂草）+ 柯莱（挂草）+ 心海（治疗/挂水）</p><p><br></p><p>这个队伍操作简单，伤害高，非常适合零氪玩家。</p><p><br></p><p>希望对大家有帮助！</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20abyss%20floor%20gameplay%20screenshot&image_size=square_hd',
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20team%20composition%20strategy&image_size=square_hd'
          ],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '原神老玩家',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square',
          createdAt: '2024-01-19 18:45',
          viewCount: 25680,
          replyCount: 568,
          likeCount: 890
        },
        {
          id: 4,
          gameId: 2,
          title: 'S37赛季最强射手排行，马可波罗登顶',
          excerpt: '新赛季更新后，射手环境发生了很大变化。经过一周的实战测试，我整理出了当前版本的T0-T3射手排行...',
          fullContent: '<p>新赛季更新后，射手环境发生了很大变化。经过一周的实战测试，我整理出了当前版本的T0-T3射手排行。</p><p><br></p><h4>T0级别（版本答案）</h4><p><strong>1. 马可波罗</strong></p><p>真伤机制在当前版本尤为强势，前期对线压制力强，后期团战输出稳定。</p><p><br></p><p><strong>2. 公孙离</strong></p><p>多段位移机制让她成为最灵活的射手，操作上限极高，会玩的公孙离很难被针对。</p><p><br></p><h4>T1级别（强势选择）</h4><p>狄仁杰、孙尚香、伽罗</p><p><br></p><h4>T2级别（尚可使用）</h4><p>后羿、鲁班七号、虞姬</p><p><br></p><p>以上排行仅供参考，具体选择还需根据阵容搭配和个人熟练度决定。</p>',
          images: [],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '王者大神',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square',
          createdAt: '2024-01-20 10:20',
          viewCount: 18960,
          replyCount: 456,
          likeCount: 567
        },
        {
          id: 8,
          gameId: 4,
          title: '新赛季灵敏度设置分享，附压枪教学',
          excerpt: '很多小伙伴问我灵敏度怎么调，今天分享一下我的设置。首先是第三人称不开镜...',
          fullContent: '<p>很多小伙伴问我灵敏度怎么调，今天分享一下我的设置，以及一些压枪技巧。</p><p><br></p><h4>一、灵敏度设置</h4><p><strong>第三人称不开镜：</strong>100%</p><p><strong>第一人称不开镜：</strong>88%</p><p><strong>红点/全息/机瞄：</strong>50%</p><p><strong>2倍镜：</strong>30%</p><p><strong>3倍镜：</strong>22%</p><p><strong>4倍镜：</strong>20%</p><p><strong>6倍镜：</strong>15%</p><p><strong>8倍镜：</strong>12%</p><p><br></p><h4>二、压枪技巧</h4><p>1. <strong>预瞄点控制</strong>：开镜前先将准星预瞄到敌人胸口位置</p><p>2. <strong>匀速下压</strong>：开枪时手指匀速向下滑动屏幕</p><p>3. <strong>节奏控制</strong>：不要一直按住开枪键，学会点射和连发切换</p><p>4. <strong>陀螺仪辅助</strong>：开启陀螺仪可以让压枪更加精准</p><p><br></p><p>以上设置仅供参考，大家可以根据自己的习惯进行微调。</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20pubg%20sensitivity%20settings%20screen&image_size=square_hd'
          ],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '吃鸡大神',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square',
          createdAt: '2024-01-17 19:45',
          viewCount: 28960,
          replyCount: 789,
          likeCount: 1230
        },
        {
          id: 10,
          gameId: 3,
          title: '黑神话悟空BOSS战全攻略，灵虚子打法详解',
          excerpt: '黑神话悟空中的BOSS战颇具挑战性，本文将详细讲解灵虚子等BOSS的打法技巧，包括招式分析、闪避时机和输出窗口...',
          fullContent: '<p>黑神话悟空中的BOSS战颇具挑战性，本文将详细讲解灵虚子等BOSS的打法技巧。</p><p><br></p><h4>灵虚子BOSS详解</h4><p>灵虚子是游戏中遇到的第一个有难度的BOSS，掌握他的招式规律是通关的关键。</p><p><br></p><h4>招式分析</h4><p><strong>1. 普通攻击三连</strong></p><p>动作：向前挥砍三次</p><p>应对：闪避或格挡，注意最后一击有后撤步</p><p><br></p><p><strong>2. 突刺攻击</strong></p><p>动作：蓄力后向前冲刺</p><p>应对：向左右闪避，不要向后闪</p><p><br></p><p><strong>3. 范围剑气</strong></p><p>动作：挥剑释放多道剑气</p><p>应对：观察剑气轨迹，寻找间隙闪避</p><p><br></p><p><strong>4. 扑击</strong></p><p>动作：跃起后扑向玩家</p><p>应对：在他落地前闪避到安全位置</p><p><br></p><h4>输出时机</h4><p>每次闪避成功后都有短暂的输出窗口，建议使用轻攻击连段，不要贪刀。</p><p><br></p><p>祝大家早日通关！</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20boss%20fight%20strategy%20guide&image_size=square_hd'
          ],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '魂系老司机',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20souls%20veteran%20gamer&image_size=square',
          createdAt: '2024-01-16 12:00',
          viewCount: 45680,
          replyCount: 1230,
          likeCount: 3560
        },
        {
          id: 11,
          gameId: 1,
          title: '4.6版本更新内容详解，新角色新地图全面解析',
          excerpt: '原神4.6版本即将上线，本次更新将带来全新角色、新地图区域以及多项玩法优化。本文将为大家详细解读版本更新内容...',
          fullContent: '<p>原神4.6版本即将上线，本次更新内容丰富，让我们一起来看看都有哪些新内容。</p><p><br></p><h4>一、全新角色</h4><p><strong>那维莱特</strong> - 五星水属性法器角色</p><p>定位：主C</p><p>核心机制：通过元素战技和元素爆发积攒"章印"，释放强力重击</p><p><br></p><h4>二、新地图区域</h4><p>枫丹地区将开放全新的水下探索区域，包含：</p><ul><li>新的秘境和宝箱</li><li>全新的海洋生物</li><li>水下战斗机制</li></ul><p><br></p><h4>三、玩法优化</h4><p>1. 深渊难度调整</p><p>2. 圣遗物界面优化</p><p>3. 好友系统升级</p><p>4. 多项UI改进</p><p><br></p><h4>四、活动预告</h4><p>版本期间将开启多个限时活动，包含原石、材料等丰厚奖励。</p><p><br></p><p>更多详细内容请关注官方公告，祝大家游戏愉快！</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20update%20announcement%20version%204.6&image_size=square_hd'
          ],
          tagType: 'activity',
          tagName: '活动',
          authorName: '原神官方',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20official%20game%20account&image_size=square',
          createdAt: '2024-01-15 10:00',
          viewCount: 89680,
          replyCount: 2560,
          likeCount: 8900
        },
        {
          id: 12,
          gameId: 2,
          title: 'S37赛季更新预告，新英雄技能曝光',
          excerpt: '王者荣耀S37赛季即将开启，全新英雄即将上线，技能机制曝光！同时还有多款新皮肤和赛季奖励等你来拿...',
          fullContent: '<p>王者荣耀S37赛季即将开启，让我们一起看看都有哪些新内容。</p><p><br></p><h4>一、全新英雄</h4><p><strong>新英雄技能曝光</strong></p><p>定位：刺客/战士</p><p>特长：突进/收割</p><p><br></p><p>技能预览：</p><p><strong>被动技能</strong>：普攻附带额外伤害，对低血量敌人伤害提升</p><p><strong>一技能</strong>：向前冲刺，对路径上的敌人造成伤害并标记</p><p><strong>二技能</strong>：短暂蓄力后挥砍，对范围内敌人造成伤害并减速</p><p><strong>三技能</strong>：锁定一名敌人，造成大量伤害并获得护盾</p><p><br></p><h4>二、赛季皮肤</h4><p>S37赛季皮肤将于赛季更新后上线，获取方式与以往相同。</p><p><br></p><h4>三、平衡性调整</h4><p>新版本将对多位英雄进行平衡性调整，具体内容请关注正式服更新公告。</p><p><br></p><p>更多精彩内容敬请期待！</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20new%20hero%20season%20update&image_size=square_hd'
          ],
          tagType: 'activity',
          tagName: '活动',
          authorName: '王者荣耀官方',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20honor%20of%20kings%20official&image_size=square',
          createdAt: '2024-01-14 14:30',
          viewCount: 68960,
          replyCount: 3450,
          likeCount: 7800
        },
        {
          id: 13,
          gameId: 3,
          title: '黑神话悟空DLC预告，新章节即将上线',
          excerpt: '黑神话悟空首个DLC预告发布！全新章节、新BOSS、新武器系统即将上线，更多精彩内容敬请期待...',
          fullContent: '<p>黑神话悟空首个DLC预告正式发布！全新章节即将上线，让我们一起看看都有哪些新内容。</p><p><br></p><h4>一、全新章节</h4><p>DLC将带来全新的故事章节，继续讲述悟空的冒险旅程。新章节将包含：</p><ul><li>全新的地图区域</li><li>新的剧情故事</li><li>多个新BOSS战</li></ul><p><br></p><h4>二、新武器系统</h4><p>DLC中将加入全新的武器系统，玩家可以：</p><ul><li>收集多种武器</li><li>自定义武器外观</li><li>学习新的招式技能</li></ul><p><br></p><h4>三、新游戏+模式</h4><p>通关主线后将解锁新游戏+模式，包含：</p><ul><li>更高难度的敌人</li><li>新的装备掉落</li><li>隐藏挑战内容</li></ul><p><br></p><h4>四、发售信息</h4><p>DLC具体发售日期和价格将在后续公布，请持续关注官方消息。</p><p><br></p><p>更多精彩内容敬请期待！</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20dlc%20announcement%20new%20chapter&image_size=square_hd'
          ],
          tagType: 'activity',
          tagName: '活动',
          authorName: '游戏科学官方',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20game%20science%20studio%20official&image_size=square',
          createdAt: '2024-01-13 16:00',
          viewCount: 125680,
          replyCount: 5680,
          likeCount: 15600
        },
        {
          id: 14,
          gameId: 1,
          title: '春节活动预告，限定角色即将返场',
          excerpt: '春节活动即将开启！多位限定角色即将返场，还有新年专属皮肤和海量福利等你来拿。活动时间、参与方式全解析...',
          fullContent: '<p>春节活动即将开启！让我们一起看看都有哪些精彩内容。</p><p><br></p><h4>一、限定角色返场</h4><p>春节期间将有多位限定角色返场，包括：</p><ul><li>胡桃</li><li>钟离</li><li>甘雨</li><li>万叶</li></ul><p>具体返场时间和卡池安排请关注官方公告。</p><p><br></p><h4>二、新年专属皮肤</h4><p>春节期间将推出多款新年主题皮肤，包含角色皮肤和武器皮肤。</p><p><br></p><h4>三、海量福利活动</h4><p>1. <strong>登录奖励</strong>：连续登录可获得原石、材料等奖励</p><p>2. <strong>新春签到</strong>：每日签到领取丰厚奖励</p><p>3. <strong>限时活动</strong>：多个限时活动开启，包含原石、材料、武器等奖励</p><p>4. <strong>双倍掉落</strong>：部分资源副本双倍掉落</p><p><br></p><h4>四、活动时间</h4><p>春节活动预计将于1月底开启，持续约两周时间。</p><p><br></p><p>更多详细内容请关注官方后续公告，祝大家新年快乐！</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20spring%20festival%20event%20celebration&image_size=square_hd'
          ],
          tagType: 'activity',
          tagName: '活动',
          authorName: '原神运营团队',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20genshin%20impact%20operation%20team&image_size=square',
          createdAt: '2024-01-12 09:00',
          viewCount: 95680,
          replyCount: 4560,
          likeCount: 12500
        },
        {
          id: 15,
          gameId: 4,
          title: '和平精英新版本机制变动，武器平衡性调整',
          excerpt: '和平精英新版本即将上线，多项机制变动来袭！武器平衡性大调整，多款枪械属性改动，新载具、新道具全面解析...',
          fullContent: '<p>和平精英新版本即将上线，让我们一起看看都有哪些重要改动。</p><p><br></p><h4>一、武器平衡性调整</h4><p><strong>突击步枪</strong></p><p>M416：伤害提升，后坐力略微增加</p><p>AKM：伤害提升，后坐力略微降低</p><p>SCAR-L：射速提升</p><p><br></p><p><strong>射手步枪</strong></p><p>SKS：伤害提升</p><p>SLR：后坐力降低</p><p>Mini14：弹匣容量增加</p><p><br></p><p><strong>狙击枪</strong></p><p>AWM：伤害略微降低</p><p>Kar98k：伤害提升</p><p><br></p><h4>二、新机制变动</h4><p>1. <strong>毒圈机制调整</strong>：缩圈速度和伤害进行了优化</p><p>2. <strong>物资刷新</strong>：高级物资刷新率调整</p><p>3. <strong>载具系统</strong>：新增多款载具，载具操控优化</p><p>4. <strong>投掷物</strong>：投掷物轨迹和伤害调整</p><p><br></p><h4>三、新道具上线</h4><p>新版本将上线多款新道具，包括：</p><ul><li>新型恢复道具</li><li>战术道具</li><li>载具改装配件</li></ul><p><br></p><p>更多详细内容请关注正式服更新公告。</p>',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20weapon%20balance%20patch%20notes&image_size=square_hd'
          ],
          tagType: 'activity',
          tagName: '活动',
          authorName: '和平精英官方',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pubg%20mobile%20official%20account&image_size=square',
          createdAt: '2024-01-11 11:30',
          viewCount: 78960,
          replyCount: 3890,
          likeCount: 9800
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
      activeUsers: [
        { id: 1, nickname: '原神老玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square', postCount: 568, rankLevel: '大神' },
        { id: 2, nickname: '攻略达人小明', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square', postCount: 425, rankLevel: '达人' },
        { id: 3, nickname: '吃鸡大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square', postCount: 389, rankLevel: '大神' },
        { id: 4, nickname: '王者大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square', postCount: 356, rankLevel: '达人' },
        { id: 5, nickname: '单机游戏爱好者', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20enjoying%20game&image_size=square', postCount: 289, rankLevel: '达人' }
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
        .filter(t => t.gameId === this.gameId && t.id !== this.topicId)
        .slice(0, 5)
    },
    backRoute () {
      if (this.fromPage === 'GameZone') {
        return { name: 'GameZone' }
      }
      return { name: 'GameDetail', params: { gameId: this.gameId } }
    },
    backText () {
      if (this.fromPage === 'GameZone') {
        return '返回游戏专区'
      }
      return `返回${this.gameInfo.name}`
    }
  },
  created: function () {
    this.gameId = parseInt(this.$route.params.gameId) || 1
    this.topicId = parseInt(this.$route.params.topicId) || 1
    this.fromPage = this.$route.query.from || ''
    this.loadTopicData()
    this.loadGameInfo()
  },
  watch: {
    '$route.params': function (newParams) {
      this.gameId = parseInt(newParams.gameId) || 1
      this.topicId = parseInt(newParams.topicId) || 1
      this.fromPage = this.$route.query.from || ''
      this.loadTopicData()
      this.loadGameInfo()
    }
  },
  methods: {
    loadGameInfo: function () {
      const game = this.games.find(g => g.id === this.gameId)
      if (game) {
        this.gameInfo = { ...game }
      }
    },
    loadTopicData: function () {
      const topic = this.topics.find(t => t.id === this.topicId)
      if (topic) {
        this.topicData = { ...topic }
      }
    },
    toggleLike: function () {
      this.isLiked = !this.isLiked
      if (this.isLiked) {
        this.topicData.likeCount++
      } else {
        this.topicData.likeCount--
      }
    },
    toggleCommentLike: function (commentId) {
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

      const newComment = {
        id: this.comments.length + 1,
        topicId: this.topicId,
        authorName: '当前用户',
        authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        content: this.replyContent,
        images: [],
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
        likeCount: 0,
        isLiked: false,
        replyCount: 0,
        replies: []
      }

      if (this.replyToComment) {
        if (this.replyToComment.replyTo) {
          const newReply = {
            id: Date.now(),
            authorName: '当前用户',
            authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
            toAuthorName: this.replyToComment.authorName,
            content: this.replyContent,
            createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5)
          }
          const comment = this.comments.find(c => c.id === this.replyToComment.id)
          if (comment) {
            comment.replies.push(newReply)
            comment.replyCount++
          }
        } else {
          const newReply = {
            id: Date.now(),
            authorName: '当前用户',
            authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
            toAuthorName: this.replyToComment.authorName,
            content: this.replyContent,
            createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5)
          }
          const comment = this.comments.find(c => c.id === this.replyToComment.id)
          if (comment) {
            comment.replies.push(newReply)
            comment.replyCount++
          }
        }
      } else {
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
      this.$router.push({ name: 'GameTopicDetail', params: { gameId: this.gameId, topicId: topic.id } })
    },
    loadMoreReplies: function (comment) {
      alert('加载更多回复功能')
    }
  }
}
</script>

<style scoped>
.GameTopicDetail {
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
  padding: 60px 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.ReplyInputSection {
  border-radius: 4px;
  padding: 20px 24px;
}

.ReplyHint {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
}

.ReplyToUser {
  font-weight: 600;
  color: #00aaff;
}

.CancelReplyBtn {
  padding: 2px 8px;
  background: transparent;
  border: none;
  font-size: 12px;
  color: #999;
  cursor: pointer;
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
  color: #404040;
  resize: vertical;
  min-height: 80px;
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.3s;
}

.ReplyTextarea:focus {
  outline: none;
  border-color: #00aaff;
}

.ReplyTextarea::placeholder {
  color: #aaa;
}

.ReplyActions {
  display: flex;
  justify-content: flex-end;
}

.ReplyBtn {
  padding: 10px 32px;
  background: #00aaff;
  border: none;
  color: #fff;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.ReplyBtn:hover:not(:disabled) {
  background: #0099e5;
}

.ReplyBtn:disabled {
  background: #ccc;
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
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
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
  gap: 8px;
  margin-bottom: 8px;
}

.Stars {
  display: flex;
  gap: 1px;
}

.Star {
  display: inline-block;
  width: 14px;
  height: 14px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='%23ddd' stroke='%23ddd' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.Star.filled {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.RatingValue {
  font-size: 14px;
  font-weight: bold;
  color: #ffc107;
}

.GameInfoTags {
  display: flex;
  gap: 6px;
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
  color: #666;
  text-decoration: none;
  border-radius: 6px;
  font-size: 13px;
  transition: all 0.3s;
}

.GameInfoLink:hover {
  background: #e8f4ff;
  color: #00aaff;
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
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.RelatedTopicMeta {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: #999;
}

.RelatedTopicAuthor {
  color: #666;
}

.RelatedTopicReplies {
  color: #999;
}

.ActiveUserList {
  padding: 10px 0;
}

.ActiveUserItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.ActiveUserItem:hover {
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
  display: flex;
  align-items: center;
}

.RankBadge {
  padding: 2px 8px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  color: #fff;
  font-size: 11px;
  border-radius: 10px;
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
}
</style>
