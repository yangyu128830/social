<template>
  <div id="GameZone" class="GameZone">
    <div class="GameZone-Header bgWhite">
      <div class="SearchSection">
        <div class="SearchBox">
          <input
            type="text"
            class="SearchInput"
            v-model="searchKeyword"
            placeholder="搜索游戏名称、类型..."
            @keyup.enter="handleSearch"
          />
          <button class="SearchBtn" @click="handleSearch">
            <span class="SearchIcon"></span>
            搜索
          </button>
        </div>
        <div class="CategoryFilter">
          <span class="FilterLabel">游戏分类：</span>
          <div class="FilterOptions">
            <button
              class="FilterBtn"
              :class="{ active: selectedCategory === 'all' }"
              @click="selectCategory('all')"
            >
              全部
            </button>
            <button
              class="FilterBtn"
              :class="{ active: selectedCategory === category.id }"
              v-for="category in categories"
              :key="category.id"
              @click="selectCategory(category.id)"
            >
              {{ category.name }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="GameZone-Main clearfix">
      <div class="MainContent fl">
        <div class="RankingSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">热门游戏排行榜</h3>
            <div class="RankingTabs">
              <button
                class="TabBtn"
                :class="{ active: rankingType === 'hot' }"
                @click="switchRanking('hot')"
              >
                热门榜
              </button>
              <button
                class="TabBtn"
                :class="{ active: rankingType === 'new' }"
                @click="switchRanking('new')"
              >
                新游榜
              </button>
              <button
                class="TabBtn"
                :class="{ active: rankingType === 'rating' }"
                @click="switchRanking('rating')"
              >
                好评榜
              </button>
            </div>
          </div>

          <div class="RankingList">
            <div
              class="RankingItem"
              v-for="(game, index) in filteredGames"
              :key="game.id"
              @click="selectGame(game)"
              :class="{ selected: selectedGame && selectedGame.id === game.id }"
            >
              <div class="RankingNumber" :class="'rank-' + (index + 1)">
                {{ index + 1 }}
              </div>
              <div class="GameCover">
                <img :src="game.cover" :alt="game.name" />
              </div>
              <div class="GameInfo">
                <h4 class="GameName">{{ game.name }}</h4>
                <p class="GameCategory">{{ game.categoryName }}</p>
                <div class="GameTags">
                  <span class="GameTag" v-for="tag in game.tags" :key="tag">{{ tag }}</span>
                </div>
              </div>
              <div class="GameStats">
                <div class="GameRating">
                  <div class="Stars">
                    <span
                      class="Star"
                      :class="{ filled: i <= Math.floor(game.rating) }"
                      v-for="i in 5"
                      :key="i"
                    ></span>
                  </div>
                  <span class="RatingValue">{{ game.rating.toFixed(1) }}</span>
                </div>
                <div class="RatingCount">
                  {{ game.ratingCount }}人评价
                </div>
              </div>
              <div class="GameActions">
                <button class="EnterGameBtn" @click.stop="enterGameZone(game)">进入专区</button>
              </div>
            </div>
          </div>
        </div>

        <div class="DiscussionSection bgWhite" v-if="selectedGame">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="SelectedGameName">{{ selectedGame.name }}</span>
              讨论区
            </h3>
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

        <div class="DiscussionSection bgWhite" v-else>
          <div class="SectionHeader">
            <h3 class="SectionTitle">讨论区</h3>
          </div>
          <div class="SelectGameHint">
            <p>请从上方排行榜选择一个游戏进入讨论区</p>
          </div>
        </div>
      </div>

      <div class="Sidebar fr">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">游戏攻略榜</h4>
          </div>
          <div class="HotTopicList">
            <div
              class="HotTopicItem"
              v-for="(topic, index) in sortedStrategyTopics"
              :key="topic.id"
              @click="goToTopicDetail(topic)"
            >
              <span class="HotTopicRank" :class="'hot-rank-' + (index + 1)">{{ index + 1 }}</span>
              <span class="HotTopicTitle">{{ topic.title }}</span>
              <span class="HotTopicHeat">{{ topic.heatDisplay }}</span>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">游戏预告榜</h4>
          </div>
          <div class="HotTopicList">
            <div
              class="HotTopicItem"
              v-for="(topic, index) in sortedAnnouncementTopics"
              :key="topic.id"
              @click="goToTopicDetail(topic)"
            >
              <span class="HotTopicRank" :class="'hot-rank-' + (index + 1)">{{ index + 1 }}</span>
              <span class="HotTopicTitle">{{ topic.title }}</span>
              <span class="HotTopicHeat">{{ topic.heatDisplay }}</span>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">活跃用户</h4>
          </div>
          <div class="ActiveUserList">
            <div 
              class="ActiveUserItem" 
              v-for="user in activeUsers" 
              :key="user.id"
              @click="goToUserProfile(user)"
            >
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
  name: 'GameZone',
  data () {
    return {
      searchKeyword: '',
      selectedCategory: 'all',
      rankingType: 'hot',
      selectedGame: null,
      selectedTopicTag: 'all',
      isShowCreateModal: false,
      newTopic: {
        tagType: 'normal',
        title: '',
        content: ''
      },
      categories: [
        { id: 'rpg', name: '角色扮演' },
        { id: 'action', name: '动作冒险' },
        { id: 'strategy', name: '策略游戏' },
        { id: 'shooter', name: '射击游戏' },
        { id: 'sports', name: '体育竞技' },
        { id: 'puzzle', name: '休闲益智' },
        { id: 'card', name: '卡牌游戏' },
        { id: 'moba', name: 'MOBA游戏' }
      ],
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
          hotScore: 98,
          isNew: false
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
          hotScore: 95,
          isNew: false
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
          hotScore: 92,
          isNew: true
        },
        {
          id: 4,
          name: '和平精英',
          category: 'shooter',
          categoryName: '射击游戏',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20pubg%20mobile%20battle%20royale%20logo%20icon&image_size=square',
          tags: ['射击', '大逃杀', '多人'],
          rating: 8.8,
          ratingCount: 87650,
          hotScore: 88,
          isNew: false
        },
        {
          id: 5,
          name: '鸣潮',
          category: 'action',
          categoryName: '动作冒险',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20wuthering%20waves%20anime%20action%20logo%20icon&image_size=square',
          tags: ['动作', '二次元', '开放世界'],
          rating: 8.6,
          ratingCount: 32450,
          hotScore: 85,
          isNew: true
        },
        {
          id: 6,
          name: '英雄联盟',
          category: 'moba',
          categoryName: 'MOBA游戏',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20league%20of%20legends%20lol%20logo%20icon&image_size=square',
          tags: ['MOBA', '竞技', '电竞'],
          rating: 9.1,
          ratingCount: 156890,
          hotScore: 82,
          isNew: false
        },
        {
          id: 7,
          name: '崩坏：星穹铁道',
          category: 'rpg',
          categoryName: '角色扮演',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honkai%20star%20rail%20anime%20logo%20icon&image_size=square',
          tags: ['回合制', '二次元', '太空'],
          rating: 9.0,
          ratingCount: 68750,
          hotScore: 78,
          isNew: false
        },
        {
          id: 8,
          name: '绝区零',
          category: 'action',
          categoryName: '动作冒险',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20zenless%20zone%20zero%20anime%20action%20logo%20icon&image_size=square',
          tags: ['动作', '都市', '二次元'],
          rating: 8.9,
          ratingCount: 28960,
          hotScore: 75,
          isNew: true
        },
        {
          id: 9,
          name: '炉石传说',
          category: 'card',
          categoryName: '卡牌游戏',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20hearthstone%20card%20game%20logo%20icon&image_size=square',
          tags: ['卡牌', '策略', '魔兽'],
          rating: 8.7,
          ratingCount: 45680,
          hotScore: 72,
          isNew: false
        },
        {
          id: 10,
          name: 'FIFA足球世界',
          category: 'sports',
          categoryName: '体育竞技',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20fifa%20football%20soccer%20sports%20logo%20icon&image_size=square',
          tags: ['足球', '竞技', '真实'],
          rating: 8.3,
          ratingCount: 32450,
          hotScore: 68,
          isNew: false
        }
      ],
      topics: [
        {
          id: 1,
          gameId: 1,
          title: '4.6版本新角色那维莱特攻略分享，配队思路详解',
          excerpt: '作为4.0版本推出的五星水属性角色，那维莱特一直以来都是深渊中的常客。本文将详细讲解他的配队思路和输出手法...',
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
          id: 5,
          gameId: 2,
          title: '求推荐一个好上分的英雄，卡在钻石了',
          excerpt: '卡在钻石段位好久了，有没有什么操作简单又强势的英雄推荐？最好是能carry的...',
          images: [],
          tagType: 'question',
          tagName: '求助',
          authorName: '钻石守门员',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20frustrated%20gamer%20character&image_size=square',
          createdAt: '2024-01-19 21:30',
          viewCount: 8950,
          replyCount: 321,
          likeCount: 78
        },
        {
          id: 6,
          gameId: 3,
          title: '黑神话悟空通关心得，真是国产游戏之光！',
          excerpt: '终于通关了！不得不说这游戏真的太棒了，画面、战斗、剧情都是顶级水准。最喜欢的BOSS战是...',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20black%20myth%20wukong%20boss%20fight%20screenshot&image_size=square_hd',
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20chinese%20mythology%20landscape&image_size=square_hd',
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20monkey%20king%20action%20scene&image_size=square_hd'
          ],
          tagType: 'normal',
          tagName: '讨论',
          authorName: '单机游戏爱好者',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20enjoying%20game&image_size=square',
          createdAt: '2024-01-18 16:00',
          viewCount: 35680,
          replyCount: 890,
          likeCount: 2560
        },
        {
          id: 7,
          gameId: 3,
          title: '求问黑神话第一个BOSS怎么打？打不过啊',
          excerpt: '第一个BOSS灵虚子就打不过，有什么技巧吗？感觉他的攻击好难躲...',
          images: [],
          tagType: 'question',
          tagName: '求助',
          authorName: '魂系新手',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20struggling%20player%20character&image_size=square',
          createdAt: '2024-01-18 13:20',
          viewCount: 12560,
          replyCount: 456,
          likeCount: 123
        },
        {
          id: 8,
          gameId: 4,
          title: '新赛季灵敏度设置分享，附压枪教学',
          excerpt: '很多小伙伴问我灵敏度怎么调，今天分享一下我的设置。首先是第三人称不开镜...',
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
      strategyTopics: [
        {
          id: 1,
          gameId: 1,
          title: '4.6版本新角色那维莱特攻略分享，配队思路详解',
          heat: 98500,
          heatDisplay: '9.8万'
        },
        {
          id: 3,
          gameId: 1,
          title: '4.6版本深渊12层满星配队分享，零氪也能过',
          heat: 89600,
          heatDisplay: '8.9万'
        },
        {
          id: 8,
          gameId: 4,
          title: '新赛季灵敏度设置分享，附压枪教学',
          heat: 76500,
          heatDisplay: '7.6万'
        },
        {
          id: 4,
          gameId: 2,
          title: 'S37赛季最强射手排行，马可波罗登顶',
          heat: 65400,
          heatDisplay: '6.5万'
        },
        {
          id: 10,
          gameId: 3,
          title: '黑神话悟空BOSS战全攻略，灵虚子打法详解',
          heat: 58900,
          heatDisplay: '5.8万'
        }
      ],
      announcementTopics: [
        {
          id: 11,
          gameId: 1,
          title: '4.6版本更新内容详解，新角色新地图全面解析',
          heat: 125000,
          heatDisplay: '12.5万'
        },
        {
          id: 12,
          gameId: 2,
          title: 'S37赛季更新预告，新英雄技能曝光',
          heat: 102000,
          heatDisplay: '10.2万'
        },
        {
          id: 13,
          gameId: 3,
          title: '黑神话悟空DLC预告，新章节即将上线',
          heat: 89000,
          heatDisplay: '8.9万'
        },
        {
          id: 14,
          gameId: 1,
          title: '春节活动预告，限定角色即将返场',
          heat: 75000,
          heatDisplay: '7.5万'
        },
        {
          id: 15,
          gameId: 4,
          title: '和平精英新版本机制变动，武器平衡性调整',
          heat: 62000,
          heatDisplay: '6.2万'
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
    filteredGames () {
      let games = [...this.games]

      if (this.selectedCategory !== 'all') {
        games = games.filter(g => g.category === this.selectedCategory)
      }

      if (this.searchKeyword.trim()) {
        const keyword = this.searchKeyword.toLowerCase()
        games = games.filter(g =>
          g.name.toLowerCase().includes(keyword) ||
          g.categoryName.toLowerCase().includes(keyword) ||
          g.tags.some(t => t.toLowerCase().includes(keyword))
        )
      }

      switch (this.rankingType) {
        case 'hot':
          games.sort((a, b) => b.hotScore - a.hotScore)
          break
        case 'new':
          games = games.filter(g => g.isNew)
          games.sort((a, b) => b.hotScore - a.hotScore)
          break
        case 'rating':
          games.sort((a, b) => b.rating - a.rating)
          break
      }

      return games.slice(0, 10)
    },
    filteredTopics () {
      if (!this.selectedGame) return []

      let topics = this.topics.filter(t => t.gameId === this.selectedGame.id)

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
    },
    sortedStrategyTopics () {
      return [...this.strategyTopics].sort((a, b) => b.heat - a.heat).slice(0, 5)
    },
    sortedAnnouncementTopics () {
      return [...this.announcementTopics].sort((a, b) => b.heat - a.heat).slice(0, 5)
    }
  },
  methods: {
    handleSearch () {
      console.log('搜索:', this.searchKeyword)
    },
    selectCategory (categoryId) {
      this.selectedCategory = categoryId
    },
    switchRanking (type) {
      this.rankingType = type
    },
    selectGame (game) {
      this.selectedGame = game
      this.selectedTopicTag = 'all'
    },
    enterGameZone (game) {
      this.$router.push({ name: 'GameDetail', params: { gameId: game.id } })
    },
    filterTopics (tag) {
      this.selectedTopicTag = tag
    },
    viewTopic (topic) {
      console.log('查看话题:', topic.title)
    },
    goToTopicDetail (topic) {
      this.$router.push({ name: 'GameTopicDetail', params: { gameId: topic.gameId, topicId: topic.id }, query: { from: 'GameZone' } })
    },
    showCreateTopicModal () {
      if (!this.selectedGame) {
        alert('请先选择一个游戏')
        return
      }
      this.isShowCreateModal = true
    },
    hideCreateTopicModal () {
      this.isShowCreateModal = false
      this.newTopic = {
        tagType: 'normal',
        title: '',
        content: ''
      }
    },
    submitTopic () {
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
        gameId: this.selectedGame.id,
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
    },
    goToUserProfile (user) {
      this.$router.push({ name: 'UserProfile', params: { userId: user.id } })
    }
  },
  mounted () {
    if (this.games.length > 0) {
      this.selectedGame = this.games[0]
    }
  }
}
</script>

<style scoped>
.GameZone {
  width: 1002px;
  margin: 0 auto;
}

.GameZone-Header {
  padding: 20px;
  margin-bottom: 16px;
  border-radius: 4px;
}

.SearchSection {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.SearchBox {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.SearchInput {
  width: 400px;
  height: 40px;
  padding: 0 16px;
  border: 1px solid #e6e7eb;
  border-radius: 20px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.SearchInput:focus {
  outline: none;
  border-color: #00aaff;
}

.SearchBtn {
  height: 40px;
  padding: 0 24px;
  background: #00aaff;
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.3s;
}

.SearchBtn:hover {
  background: #0099e5;
}

.SearchIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat center;
}

.CategoryFilter {
  display: flex;
  align-items: center;
  gap: 12px;
}

.FilterLabel {
  font-size: 14px;
  color: #404040;
  font-weight: 500;
}

.FilterOptions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.FilterBtn {
  padding: 6px 16px;
  background: #f5f6f8;
  border: 1px solid #e6e7eb;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.FilterBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.FilterBtn.active {
  background: #00aaff;
  border-color: #00aaff;
  color: #fff;
}

.GameZone-Main {
  width: 100%;
}

.MainContent {
  width: 700px;
}

.Sidebar {
  width: 280px;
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
}

.SelectedGameName {
  color: #00aaff;
}

.RankingTabs {
  display: flex;
  gap: 8px;
}

.TabBtn {
  padding: 6px 16px;
  background: transparent;
  border: 1px solid #e6e7eb;
  border-radius: 16px;
  font-size: 13px;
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

.RankingList {
  padding: 10px 0;
}

.RankingItem {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: background 0.3s;
  border-bottom: 1px solid #f5f6f8;
}

.RankingItem:hover {
  background: #fafbfc;
}

.RankingItem.selected {
  background: #e8f4ff;
  border-left: 3px solid #00aaff;
}

.RankingNumber {
  width: 24px;
  height: 24px;
  line-height: 24px;
  text-align: center;
  font-size: 14px;
  font-weight: bold;
  color: #999;
  margin-right: 16px;
}

.RankingNumber.rank-1,
.RankingNumber.rank-2,
.RankingNumber.rank-3 {
  border-radius: 4px;
  color: #fff;
}

.RankingNumber.rank-1 {
  background: linear-gradient(135deg, #ffd700, #ffaa00);
}

.RankingNumber.rank-2 {
  background: linear-gradient(135deg, #c0c0c0, #a0a0a0);
}

.RankingNumber.rank-3 {
  background: linear-gradient(135deg, #cd7f32, #b87333);
}

.GameCover {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  overflow: hidden;
  margin-right: 16px;
}

.GameCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.GameInfo {
  flex: 1;
  min-width: 0;
}

.GameName {
  margin: 0 0 4px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.GameCategory {
  margin: 0 0 6px 0;
  font-size: 12px;
  color: #999;
}

.GameTags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.GameTag {
  padding: 2px 8px;
  background: #f0f5ff;
  color: #00aaff;
  font-size: 11px;
  border-radius: 4px;
}

.GameStats {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 20px;
  min-width: 80px;
}

.GameRating {
  display: flex;
  align-items: center;
  gap: 4px;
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
  font-size: 16px;
  font-weight: bold;
  color: #ffc107;
}

.RatingCount {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.GameActions {
  min-width: 80px;
}

.EnterGameBtn {
  padding: 8px 16px;
  background: #fff;
  border: 1px solid #00aaff;
  color: #00aaff;
  border-radius: 16px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
}

.EnterGameBtn:hover {
  background: #00aaff;
  color: #fff;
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
.SelectGameHint {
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
  margin-bottom: 16px;
}
</style>
