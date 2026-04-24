<template>
  <div id="GameDetail" class="GameDetail">
    <div class="GameDetail-Header bgWhite">
      <router-link class="BackBtn" :to="{ name: 'GameZone' }">
        <span class="BackIcon"></span>
        返回游戏专区
      </router-link>
    </div>

    <div class="GameDetail-Main clearfix">
      <div class="MainContent fl">
        <div class="GameInfoSection bgWhite">
          <div class="GameInfo-Header">
            <div class="GameCoverLarge">
              <img :src="gameInfo.cover" :alt="gameInfo.name" />
            </div>
            <div class="GameBasicInfo">
              <div class="GameTitleRow">
                <h1 class="GameName">{{ gameInfo.name }}</h1>
                <div class="GameTags">
                  <span class="GameTag" v-for="tag in gameInfo.tags" :key="tag">{{ tag }}</span>
                </div>
              </div>
              <div class="GameCategory">
                <span class="CategoryLabel">游戏类型：</span>
                <span class="CategoryValue">{{ gameInfo.categoryName }}</span>
              </div>
              <div class="GameRatingSection">
                <div class="RatingDisplay">
                  <div class="RatingValueLarge">{{ gameInfo.rating.toFixed(1) }}</div>
                  <div class="RatingStars">
                    <div class="Stars">
                      <span
                        class="Star"
                        :class="{ filled: i <= Math.floor(gameInfo.rating) }"
                        v-for="i in 5"
                        :key="i"
                      ></span>
                    </div>
                    <div class="RatingCount">{{ gameInfo.ratingCount }}人评价</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="MyRatingSection">
              <h3 class="SectionSubTitle">我的评分</h3>
              <div class="RatingSelector">
                <div class="StarsInteractive">
                  <span
                    class="StarInteractive"
                    :class="{ active: myRating >= i, hover: hoverRating >= i }"
                    v-for="i in 5"
                    :key="i"
                    @click="setMyRating(i)"
                    @mouseenter="hoverRating = i"
                    @mouseleave="hoverRating = 0"
                  ></span>
                </div>
                <div class="RatingText">
                  <span v-if="myRating > 0">{{ myRating }} 分</span>
                  <span v-else>点击星星进行评分</span>
                </div>
              </div>
              <div class="RatingComment">
                <textarea
                  class="RatingTextarea"
                  v-model="ratingComment"
                  placeholder="分享一下你对这款游戏的看法..."
                  rows="3"
                ></textarea>
              </div>
              <button class="SubmitRatingBtn" @click="submitRating" :disabled="myRating === 0">
                提交评分
              </button>
            </div>
          </div>

          <div class="GameInfo-Tabs">
            <button
              class="InfoTabBtn"
              :class="{ active: activeInfoTab === 'intro' }"
              @click="activeInfoTab = 'intro'"
            >
              游戏介绍
            </button>
            <button
              class="InfoTabBtn"
              :class="{ active: activeInfoTab === 'gameplay' }"
              @click="activeInfoTab = 'gameplay'"
            >
              玩法介绍
            </button>
          </div>

          <div class="GameInfo-Content">
            <div class="InfoContent" v-show="activeInfoTab === 'intro'">
              <p class="IntroText">{{ gameInfo.introduction }}</p>
              <div class="InfoFeatures" v-if="gameInfo.features && gameInfo.features.length > 0">
                <h4 class="FeaturesTitle">游戏特色</h4>
                <ul class="FeaturesList">
                  <li class="FeatureItem" v-for="(feature, index) in gameInfo.features" :key="index">
                    <span class="FeatureBullet"></span>
                    {{ feature }}
                  </li>
                </ul>
              </div>
            </div>
            <div class="InfoContent" v-show="activeInfoTab === 'gameplay'">
              <div class="GameplayContent">
                <div class="GameplaySection" v-for="(section, index) in gameInfo.gameplaySections" :key="index">
                  <h4 class="GameplaySectionTitle">{{ section.title }}</h4>
                  <p class="GameplaySectionDesc">{{ section.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="DiscussionSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">话题讨论</h3>
            <button class="CreateTopicBtn" @click="showCreateTopicModal">
              <span class="PlusIcon"></span>
              发起讨论
            </button>
          </div>

          <div class="TopicFilters">
            <div class="FilterTags">
              <button
                class="TopicFilterBtn"
                :class="{ active: selectedTopicTag === 'all' }"
                @click="filterTopics('all')"
              >
                全部话题
              </button>
              <button
                class="TopicFilterBtn"
                :class="{ active: selectedTopicTag === 'hot' }"
                @click="filterTopics('hot')"
              >
                热门讨论
              </button>
              <button
                class="TopicFilterBtn"
                :class="{ active: selectedTopicTag === 'strategy' }"
                @click="filterTopics('strategy')"
              >
                攻略分享
              </button>
              <button
                class="TopicFilterBtn"
                :class="{ active: selectedTopicTag === 'question' }"
                @click="filterTopics('question')"
              >
                问题求助
              </button>
            </div>
          </div>

          <div class="TopicList">
            <div
              class="TopicItem"
              v-for="topic in filteredTopics"
              :key="topic.id"
              @click="viewTopic(topic)"
            >
              <div class="TopicAvatar">
                <img :src="topic.authorAvatar" :alt="topic.authorName" />
              </div>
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
                  <span class="TopicAuthor">{{ topic.authorName }}</span>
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

          <div class="TopicEmpty" v-if="filteredTopics.length === 0">
            <p>暂无相关话题，快来发起第一个讨论吧！</p>
          </div>
        </div>

        <div class="StrategySection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">基础攻略</h3>
            <router-link class="ViewMoreBtn" :to="{ name: 'GameZone' }">
              查看更多
              <span class="ArrowIcon"></span>
            </router-link>
          </div>

          <div class="StrategyList">
            <div
              class="StrategyItem"
              v-for="(strategy, index) in gameStrategies"
              :key="strategy.id"
            >
              <div class="StrategyNumber">{{ index + 1 }}</div>
              <div class="StrategyInfo">
                <h4 class="StrategyTitle">{{ strategy.title }}</h4>
                <p class="StrategyExcerpt">{{ strategy.excerpt }}</p>
                <div class="StrategyMeta">
                  <span class="StrategyAuthor">作者：{{ strategy.author }}</span>
                  <span class="StrategyViews">{{ strategy.viewCount }} 阅读</span>
                </div>
              </div>
              <div class="StrategyCover" v-if="strategy.cover">
                <img :src="strategy.cover" :alt="strategy.title" />
              </div>
            </div>
          </div>

          <div class="StrategyEmpty" v-if="gameStrategies.length === 0">
            <p>暂无攻略，快来分享你的游戏心得吧！</p>
          </div>
        </div>
      </div>

      <div class="Sidebar fr">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">热门话题</h4>
          </div>
          <div class="HotTopicList">
            <div
              class="HotTopicItem"
              v-for="(topic, index) in hotTopics"
              :key="topic.id"
            >
              <span class="HotTopicRank" :class="'hot-rank-' + (index + 1)">{{ index + 1 }}</span>
              <span class="HotTopicTitle">{{ topic.title }}</span>
              <span class="HotTopicHeat">{{ topic.heat }}</span>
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

    <div class="CreateTopicModal" v-if="isShowCreateModal">
      <div class="ModalOverlay" @click="hideCreateTopicModal"></div>
      <div class="ModalContent">
        <div class="ModalHeader">
          <h3 class="ModalTitle">发起新讨论</h3>
          <button class="ModalClose" @click="hideCreateTopicModal"></button>
        </div>
        <div class="ModalBody">
          <div class="FormItem">
            <label class="FormLabel">话题分类</label>
            <select class="FormSelect" v-model="newTopic.tagType">
              <option value="normal">普通讨论</option>
              <option value="strategy">攻略分享</option>
              <option value="question">问题求助</option>
              <option value="activity">活动相关</option>
            </select>
          </div>
          <div class="FormItem">
            <label class="FormLabel">话题标题</label>
            <input
              type="text"
              class="FormInput"
              v-model="newTopic.title"
              placeholder="请输入话题标题（2-50字）"
              maxlength="50"
            />
          </div>
          <div class="FormItem">
            <label class="FormLabel">话题内容</label>
            <textarea
              class="FormTextarea"
              v-model="newTopic.content"
              placeholder="分享你的游戏心得、攻略或问题..."
              rows="8"
            ></textarea>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideCreateTopicModal">取消</button>
          <button class="SubmitBtn" @click="submitTopic">发布话题</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GameDetail',
  data () {
    return {
      gameId: 1,
      activeInfoTab: 'intro',
      myRating: 0,
      hoverRating: 0,
      ratingComment: '',
      selectedTopicTag: 'all',
      isShowCreateModal: false,
      newTopic: {
        tagType: 'normal',
        title: '',
        content: ''
      },
      gameInfo: {
        id: 1,
        name: '原神',
        category: 'rpg',
        categoryName: '角色扮演',
        cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20logo%20icon%20style&image_size=square',
        tags: ['开放世界', '二次元', '动作'],
        rating: 9.2,
        ratingCount: 125680,
        introduction: '《原神》是由米哈游自研的一款全新开放世界冒险RPG。你将在游戏中探索一个被称作「提瓦特」的幻想世界。在这广阔的世界中，你可以踏遍七国，邂逅性格各异、能力独特的同伴，与他们一同对抗强敌，踏上寻回血亲之路；也可以不带目的地漫游，沉浸在充满生机的世界里，让好奇心驱使自己发掘各个角落的奥秘……直到你与分离的血亲重聚，在终点见证一切事物的沉淀。',
        features: [
          '开放世界探索：自由探索提瓦特大陆的每一个角落',
          '元素战斗系统：七种元素相互作用，创造无限战斗可能',
          '丰富角色阵容：数十位独特角色等待你的招募',
          '精美画面呈现：二次元风格的精美3D画面',
          '持续更新内容：定期推出新角色、新地图、新剧情'
        ],
        gameplaySections: [
          {
            title: '基础操作',
            description: '使用WASD移动角色，空格键跳跃，鼠标左键进行普通攻击，右键蓄力攻击。数字键1-4切换队伍角色，E键释放元素战技，Q键释放元素爆发。'
          },
          {
            title: '元素反应',
            description: '游戏中有七种元素：火、水、风、雷、草、冰、岩。不同元素之间会产生不同的元素反应，如火+水=蒸发（伤害翻倍），火+冰=融化（伤害翻倍），水+冰=冻结（控制效果）等。合理利用元素反应是战斗的关键。'
          },
          {
            title: '角色养成',
            description: '角色可以通过升级、突破、提升天赋、装备圣遗物和武器来增强实力。建议优先培养主C角色，再培养辅助角色。圣遗物和武器的选择要根据角色定位来搭配。'
          },
          {
            title: '资源获取',
            description: '每日任务提供稳定的原石和经验材料。深境螺旋是获取原石的重要途径。探索世界、完成世界任务、开启宝箱都能获得各种资源。建议每天完成4个每日委托，每周完成纪行任务。'
          }
        ]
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
          ratingCount: 125680,
          introduction: '《原神》是由米哈游自研的一款全新开放世界冒险RPG。你将在游戏中探索一个被称作「提瓦特」的幻想世界。',
          features: ['开放世界探索', '元素战斗系统', '丰富角色阵容'],
          gameplaySections: [
            { title: '基础操作', description: '使用WASD移动，鼠标攻击...' }
          ]
        },
        {
          id: 2,
          name: '王者荣耀',
          category: 'moba',
          categoryName: 'MOBA游戏',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%20logo%20icon%20style&image_size=square',
          tags: ['MOBA', '竞技', '5v5'],
          rating: 8.5,
          ratingCount: 98750,
          introduction: '《王者荣耀》是腾讯第一5V5英雄公平对战手游，国民MOBA手游大作！',
          features: ['5v5公平竞技', '随时开团', '公平对战'],
          gameplaySections: [
            { title: '基础操作', description: '虚拟摇杆移动，技能按键释放...' }
          ]
        },
        {
          id: 3,
          name: '黑神话：悟空',
          category: 'action',
          categoryName: '动作冒险',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20black%20myth%20wukong%20monkey%20king%20logo%20icon&image_size=square',
          tags: ['动作', '3A', '魂系'],
          rating: 9.5,
          ratingCount: 45620,
          introduction: '《黑神话：悟空》是由游戏科学制作的动作角色扮演游戏，以中国神话为背景。',
          features: ['精美画面', '爽快战斗', '神话故事'],
          gameplaySections: [
            { title: '基础操作', description: '使用棍法进行战斗，掌握闪避时机...' }
          ]
        }
      ],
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
          fullContent: '<p>新赛季更新后，射手环境发生了很大变化。经过一周的实战测试，我整理出了当前版本的T0-T3射手排行。</p><p><br></p><h4>T0 射手</h4><p><strong>马可波罗</strong>：本赛季真伤机制优化后，马可波罗的清线和打肉能力都大幅提升，配上攻速铭文后前期对线也不弱。</p><p><br></p><p><strong>公孙离</strong>：灵活的机动性和多段位移让她在这个版本依然强势，尤其是在配合大乔体系时。</p><p><br></p><h4>T1 射手</h4><p>孙尚香、狄仁杰、李元芳</p><p><br></p><h4>T2 射手</h4><p>后羿、伽罗、鲁班七号</p><p><br></p><h4>T3 射手</h4><p>黄忠、成吉思汗</p><p><br></p><p>以上是我的个人看法，欢迎大家在评论区讨论！</p>',
          images: [],
          tagType: 'strategy',
          tagName: '攻略',
          authorName: '王者大神',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square',
          createdAt: '2024-01-20 10:20',
          viewCount: 18960,
          replyCount: 456,
          likeCount: 567
        }
      ],
      gameStrategies: [
        {
          id: 1,
          title: '新手入门指南：从零开始的提瓦特之旅',
          excerpt: '本文将详细介绍原神新手玩家需要知道的一切，包括基础操作、资源分配、角色选择等，帮助你快速上手这款游戏。',
          author: '攻略达人小明',
          viewCount: 35680,
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20tutorial%20guide%20beginner&image_size=square_hd'
        },
        {
          id: 2,
          title: '元素反应完全解析：掌握元素之力',
          excerpt: '深入理解七种元素之间的反应机制，包括蒸发、融化、超载、感电等核心反应，让你的战斗效率翻倍。',
          author: '原神老玩家',
          viewCount: 28960,
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20elemental%20reaction%20magic&image_size=square_hd'
        },
        {
          id: 3,
          title: '圣遗物搭配指南：让你的角色更强',
          excerpt: '详细讲解各套装圣遗物的适用场景，主属性和副词条的选择优先级，帮助你打造最强配装。',
          author: '数据分析大神',
          viewCount: 25680,
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20equipment%20artifact%20gear&image_size=square_hd'
        }
      ],
      hotTopics: [
        { id: 1, title: '4.6版本更新内容详解', heat: '12.5万' },
        { id: 2, title: '新英雄技能曝光', heat: '10.2万' },
        { id: 3, title: '黑神话销量破纪录', heat: '8.9万' },
        { id: 4, title: '春节活动预告', heat: '7.5万' },
        { id: 5, title: '最强武器排行更新', heat: '6.2万' }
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
    filteredTopics () {
      let topics = this.topics.filter(t => t.gameId === this.gameId)

      if (this.selectedTopicTag !== 'all') {
        switch (this.selectedTopicTag) {
          case 'hot':
            topics = topics.filter(t => t.viewCount > 5000)
            break
          case 'strategy':
            topics = topics.filter(t => t.tagType === 'strategy')
            break
          case 'question':
            topics = topics.filter(t => t.tagType === 'question')
            break
        }
      }

      return topics
    }
  },
  created: function () {
    this.gameId = parseInt(this.$route.params.gameId) || 1
    this.loadGameInfo()
  },
  watch: {
    '$route.params.gameId': function (newGameId) {
      this.gameId = parseInt(newGameId) || 1
      this.loadGameInfo()
    }
  },
  methods: {
    loadGameInfo: function () {
      const game = this.games.find(g => g.id === this.gameId)
      if (game) {
        this.gameInfo = { ...game }
        if (!this.gameInfo.introduction) {
          this.gameInfo.introduction = `这是一款精彩的${this.gameInfo.categoryName}游戏。`
        }
        if (!this.gameInfo.features) {
          this.gameInfo.features = ['精彩的游戏体验', '丰富的游戏内容', '流畅的操作手感']
        }
        if (!this.gameInfo.gameplaySections) {
          this.gameInfo.gameplaySections = [
            { title: '基础操作', description: '熟悉游戏的基本操作方式，掌握移动、攻击、技能释放等基础技能。' },
            { title: '游戏技巧', description: '学习一些实用的游戏技巧，提升你的游戏水平。' },
            { title: '进阶攻略', description: '深入了解游戏机制，掌握高级玩法。' }
          ]
        }
      }
    },
    setMyRating: function (rating) {
      this.myRating = rating
    },
    submitRating: function () {
      if (this.myRating === 0) {
        alert('请先选择评分')
        return
      }
      alert(`感谢您的评分！\n评分：${this.myRating}分\n${this.ratingComment ? '评价：' + this.ratingComment : ''}`)
      this.ratingComment = ''
    },
    filterTopics: function (tag) {
      this.selectedTopicTag = tag
    },
    viewTopic: function (topic) {
      this.$router.push({ name: 'GameTopicDetail', params: { gameId: this.gameId, topicId: topic.id } })
    },
    showCreateTopicModal: function () {
      this.isShowCreateModal = true
    },
    hideCreateTopicModal: function () {
      this.isShowCreateModal = false
      this.newTopic = {
        tagType: 'normal',
        title: '',
        content: ''
      }
    },
    submitTopic: function () {
      if (!this.newTopic.title.trim()) {
        alert('请输入话题标题')
        return
      }
      if (!this.newTopic.content.trim()) {
        alert('请输入话题内容')
        return
      }

      const tagNames = {
        normal: '讨论',
        strategy: '攻略',
        question: '求助',
        activity: '活动'
      }

      const newTopic = {
        id: this.topics.length + 1,
        gameId: this.gameId,
        title: this.newTopic.title,
        excerpt: this.newTopic.content.substring(0, 150) + (this.newTopic.content.length > 150 ? '...' : ''),
        images: [],
        tagType: this.newTopic.tagType,
        tagName: tagNames[this.newTopic.tagType],
        authorName: '当前用户',
        authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
        viewCount: 0,
        replyCount: 0,
        likeCount: 0
      }

      this.topics.unshift(newTopic)
      this.hideCreateTopicModal()
      alert('话题发布成功！')
    }
  }
}
</script>

<style scoped>
.GameDetail {
  width: 1002px;
  margin: 0 auto;
}

.GameDetail-Header {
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

.GameDetail-Main {
  width: 100%;
}

.MainContent {
  width: 700px;
}

.Sidebar {
  width: 280px;
}

.GameInfoSection {
  margin-bottom: 16px;
  border-radius: 4px;
}

.GameInfo-Header {
  display: flex;
  padding: 24px;
  border-bottom: 1px solid #eef0f1;
  gap: 24px;
}

.GameCoverLarge {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.GameCoverLarge img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.GameBasicInfo {
  flex: 1;
  min-width: 0;
}

.GameTitleRow {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.GameName {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #404040;
}

.GameTags {
  display: flex;
  gap: 8px;
}

.GameTag {
  padding: 4px 12px;
  background: #f0f5ff;
  color: #00aaff;
  font-size: 12px;
  border-radius: 12px;
}

.GameCategory {
  margin-bottom: 16px;
  font-size: 14px;
}

.CategoryLabel {
  color: #999;
}

.CategoryValue {
  color: #404040;
  font-weight: 500;
}

.GameRatingSection {
  display: flex;
  align-items: center;
}

.RatingDisplay {
  display: flex;
  align-items: center;
  gap: 12px;
}

.RatingValueLarge {
  font-size: 48px;
  font-weight: 700;
  color: #ffc107;
  line-height: 1;
}

.RatingStars {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.Stars {
  display: flex;
  gap: 2px;
}

.Star {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='%23ddd' stroke='%23ddd' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.Star.filled {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.RatingCount {
  font-size: 12px;
  color: #999;
}

.MyRatingSection {
  width: 240px;
  flex-shrink: 0;
  padding: 16px;
  background: #fafbfc;
  border-radius: 8px;
}

.SectionSubTitle {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #404040;
}

.RatingSelector {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.StarsInteractive {
  display: flex;
  gap: 4px;
}

.StarInteractive {
  display: inline-block;
  width: 28px;
  height: 28px;
  cursor: pointer;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='%23ddd' stroke='%23ddd' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
  transition: transform 0.2s;
}

.StarInteractive:hover {
  transform: scale(1.1);
}

.StarInteractive.active,
.StarInteractive.hover {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.RatingText {
  font-size: 13px;
  color: #666;
}

.RatingComment {
  margin-bottom: 12px;
}

.RatingTextarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e6e7eb;
  border-radius: 6px;
  font-size: 13px;
  color: #404040;
  resize: none;
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.3s;
}

.RatingTextarea:focus {
  outline: none;
  border-color: #00aaff;
}

.RatingTextarea::placeholder {
  color: #aaa;
}

.SubmitRatingBtn {
  width: 100%;
  padding: 10px 0;
  background: #00aaff;
  border: none;
  color: #fff;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.SubmitRatingBtn:hover:not(:disabled) {
  background: #0099e5;
}

.SubmitRatingBtn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.GameInfo-Tabs {
  display: flex;
  padding: 0 24px;
  border-bottom: 1px solid #eef0f1;
}

.InfoTabBtn {
  padding: 16px 24px;
  background: transparent;
  border: none;
  font-size: 15px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.InfoTabBtn:hover {
  color: #00aaff;
}

.InfoTabBtn.active {
  color: #00aaff;
  font-weight: 600;
}

.InfoTabBtn.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #00aaff;
}

.GameInfo-Content {
  padding: 24px;
}

.InfoContent {
  line-height: 1.8;
}

.IntroText {
  margin: 0 0 20px 0;
  font-size: 14px;
  color: #666;
  text-indent: 2em;
}

.InfoFeatures {
  margin-top: 20px;
}

.FeaturesTitle {
  margin: 0 0 12px 0;
  font-size: 15px;
  font-weight: 600;
  color: #404040;
}

.FeaturesList {
  list-style: none;
  margin: 0;
  padding: 0;
}

.FeatureItem {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
  font-size: 14px;
  color: #666;
}

.FeatureBullet {
  width: 6px;
  height: 6px;
  margin-top: 7px;
  background: #00aaff;
  border-radius: 50%;
  flex-shrink: 0;
}

.GameplayContent {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.GameplaySection {
  padding-bottom: 20px;
  border-bottom: 1px dashed #eef0f1;
}

.GameplaySection:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.GameplaySectionTitle {
  margin: 0 0 8px 0;
  font-size: 15px;
  font-weight: 600;
  color: #404040;
}

.GameplaySectionDesc {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}

.DiscussionSection,
.StrategySection {
  margin-bottom: 16px;
  border-radius: 4px;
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
  font-size: 18px;
  color: #404040;
  font-weight: 600;
}

.CreateTopicBtn {
  padding: 8px 20px;
  background: #00aaff;
  border: none;
  color: #fff;
  border-radius: 18px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.3s;
}

.CreateTopicBtn:hover {
  background: #0099e5;
}

.PlusIcon {
  display: inline-block;
  width: 14px;
  height: 14px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Cline x1='12' y1='5' x2='12' y2='19'/%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3C/svg%3E") no-repeat center;
}

.ViewMoreBtn {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #00aaff;
  text-decoration: none;
  font-size: 13px;
  transition: color 0.3s;
}

.ViewMoreBtn:hover {
  color: #0099e5;
}

.ArrowIcon {
  display: inline-block;
  width: 12px;
  height: 12px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Cpolyline points='9 18 15 12 9 6'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center;
}

.TopicFilters {
  padding: 12px 20px;
  background: #fafbfc;
  border-bottom: 1px solid #eef0f1;
}

.FilterTags {
  display: flex;
  gap: 8px;
}

.TopicFilterBtn {
  padding: 6px 16px;
  background: #fff;
  border: 1px solid #e6e7eb;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.TopicFilterBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.TopicFilterBtn.active {
  background: #00aaff;
  border-color: #00aaff;
  color: #fff;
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

.TopicEmpty,
.StrategyEmpty {
  padding: 60px 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.StrategyList {
  padding: 10px 0;
}

.StrategyItem {
  display: flex;
  align-items: flex-start;
  padding: 16px 20px;
  border-bottom: 1px solid #f5f6f8;
  gap: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.StrategyItem:hover {
  background: #fafbfc;
}

.StrategyNumber {
  width: 28px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border-radius: 50%;
  flex-shrink: 0;
}

.StrategyInfo {
  flex: 1;
  min-width: 0;
}

.StrategyTitle {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
}

.StrategyTitle:hover {
  color: #00aaff;
}

.StrategyExcerpt {
  margin: 0 0 8px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.StrategyMeta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #999;
}

.StrategyCover {
  width: 100px;
  height: 70px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}

.StrategyCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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

.HotTopicList {
  padding: 10px 0;
}

.HotTopicItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.HotTopicItem:hover {
  background: #fafbfc;
}

.HotTopicRank {
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  font-size: 12px;
  font-weight: bold;
  color: #999;
  margin-right: 10px;
  border-radius: 4px;
}

.HotTopicRank.hot-rank-1,
.HotTopicRank.hot-rank-2,
.HotTopicRank.hot-rank-3 {
  color: #fff;
}

.HotTopicRank.hot-rank-1 {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
}

.HotTopicRank.hot-rank-2 {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.HotTopicRank.hot-rank-3 {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
}

.HotTopicTitle {
  flex: 1;
  font-size: 13px;
  color: #404040;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.HotTopicHeat {
  font-size: 12px;
  color: #ff4c4c;
  margin-left: 8px;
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

.RankBadge {
  padding: 2px 8px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  color: #fff;
  font-size: 11px;
  border-radius: 10px;
}

.CreateTopicModal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 100000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ModalOverlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
}

.ModalContent {
  position: relative;
  width: 560px;
  max-height: 90vh;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
}

.ModalHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #eef0f1;
}

.ModalTitle {
  margin: 0;
  font-size: 18px;
  color: #404040;
}

.ModalClose {
  width: 24px;
  height: 24px;
  border: none;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cline x1='18' y1='6' x2='6' y2='18'/%3E%3Cline x1='6' y1='6' x2='18' y2='18'/%3E%3C/svg%3E") no-repeat center;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.3s;
}

.ModalClose:hover {
  opacity: 1;
}

.ModalBody {
  padding: 20px 24px;
  overflow-y: auto;
}

.FormItem {
  margin-bottom: 20px;
}

.FormLabel {
  display: block;
  font-size: 14px;
  color: #404040;
  margin-bottom: 8px;
  font-weight: 500;
}

.FormSelect {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #404040;
  background: #fff;
  cursor: pointer;
}

.FormSelect:focus {
  outline: none;
  border-color: #00aaff;
}

.FormInput {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #404040;
  box-sizing: border-box;
}

.FormInput:focus {
  outline: none;
  border-color: #00aaff;
}

.FormTextarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #404040;
  resize: vertical;
  box-sizing: border-box;
  font-family: inherit;
}

.FormTextarea:focus {
  outline: none;
  border-color: #00aaff;
}

.ModalFooter {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #eef0f1;
}

.CancelBtn {
  padding: 10px 24px;
  background: #fff;
  border: 1px solid #e6e7eb;
  color: #666;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.CancelBtn:hover {
  border-color: #999;
}

.SubmitBtn {
  padding: 10px 24px;
  background: #00aaff;
  border: none;
  color: #fff;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
}

.SubmitBtn:hover {
  background: #0099e5;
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
