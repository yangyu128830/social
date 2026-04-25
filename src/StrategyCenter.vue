<template>
  <div id="StrategyCenter" class="StrategyCenter">
    <div class="StrategyCenter-Header bgWhite">
      <div class="SearchSection">
        <div class="SearchBox">
          <button class="BackBtn" v-if="isSearchActive" @click="clearSearch">
            <span class="BackIcon"></span>
            返回
          </button>
          <input
            type="text"
            class="SearchInput"
            :class="{ withBackBtn: isSearchActive }"
            v-model="searchKeyword"
            placeholder="搜索攻略、游戏名称、玩法技巧..."
            @keyup.enter="handleSearch"
          />
          <button class="ClearInputBtn" v-if="searchKeyword.trim() && !isSearchActive" @click="searchKeyword = ''">
            <span class="ClearIcon"></span>
          </button>
          <button class="SearchBtn" @click="handleSearch">
            <span class="SearchIcon"></span>
            搜索
          </button>
        </div>
        <div class="SearchSuggestions" v-if="showSuggestions && searchKeyword.trim() && !isSearchActive">
          <div class="SuggestionItem" v-for="(item, index) in searchSuggestions" :key="index" @click="selectSuggestion(item)">
            <span class="SuggestionIcon"></span>
            <span class="SuggestionText">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="StrategyCenter-Main clearfix">
      <div class="MainContent fl" v-if="!isSearchActive">
        <div class="HotDiscussionSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="TitleIcon"></span>
              策略讨论热榜
            </h3>
            <div class="RankingTabs">
              <button
                class="TabBtn"
                :class="{ active: hotTab === 'day' }"
                @click="switchHotTab('day')"
              >
                今日热榜
              </button>
              <button
                class="TabBtn"
                :class="{ active: hotTab === 'week' }"
                @click="switchHotTab('week')"
              >
                本周热榜
              </button>
              <button
                class="TabBtn"
                :class="{ active: hotTab === 'month' }"
                @click="switchHotTab('month')"
              >
                月度热榜
              </button>
            </div>
          </div>

          <div class="HotDiscussionList">
            <div
              class="HotDiscussionItem"
              v-for="(item, index) in hotDiscussions"
              :key="item.id"
              @click="viewHotDiscussion(item)"
            >
              <div class="HotRankNumber" :class="'hot-rank-' + (index + 1)">
                {{ index + 1 }}
              </div>
              <div class="HotDiscussionContent">
                <h4 class="HotDiscussionTitle">
                  <span class="GameTag" v-if="item.gameName">[{{ item.gameName }}]</span>
                  {{ item.title }}
                </h4>
                <div class="HotDiscussionMeta">
                  <span class="HotAuthor">{{ item.author }}</span>
                  <span class="HotStats">
                    <span class="StatItem">
                      <span class="StatIcon ViewIcon"></span>
                      {{ formatNumber(item.viewCount) }}
                    </span>
                    <span class="StatItem">
                      <span class="StatIcon ReplyIcon"></span>
                      {{ item.replyCount }}
                    </span>
                    <span class="StatItem">
                      <span class="StatIcon LikeIcon"></span>
                      {{ item.likeCount }}
                    </span>
                  </span>
                </div>
              </div>
              <div class="HotDiscussionHeat">
                <div class="HeatBar">
                  <div class="HeatProgress" :style="{ width: item.heatPercent + '%' }"></div>
                </div>
                <span class="HeatValue">{{ item.heatDisplay }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="GameListSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="TitleIcon GameIcon"></span>
              热门游戏攻略
            </h3>
            <div class="CategoryFilter">
              <span class="FilterLabel">游戏分类：</span>
              <div class="FilterOptions">
                <button
                  class="FilterBtn"
                  :class="{ active: selectedGameCategory === 'all' }"
                  @click="selectGameCategory('all')"
                >
                  全部
                </button>
                <button
                  class="FilterBtn"
                  :class="{ active: selectedGameCategory === category.id }"
                  v-for="category in gameCategories"
                  :key="category.id"
                  @click="selectGameCategory(category.id)"
                >
                  {{ category.name }}
                </button>
              </div>
            </div>
          </div>

          <div class="GameGrid">
            <div
              class="GameCard"
              v-for="game in filteredGames"
              :key="game.id"
            >
              <div class="GameCardCover">
                <img :src="game.cover" :alt="game.name" />
                <div class="GameCardOverlay">
                  <div class="GameCardStats">
                    <span class="GameStatItem">
                      <span class="GameStatIcon GuideIcon"></span>
                      {{ game.guideCount }} 篇攻略
                    </span>
                    <span class="GameStatItem">
                      <span class="GameStatIcon UserIcon"></span>
                      {{ formatNumber(game.playerCount) }} 玩家
                    </span>
                  </div>
                </div>
              </div>
              <div class="GameCardInfo">
                <h4 class="GameCardName">{{ game.name }}</h4>
                <div class="GameCardTags">
                  <span class="GameCardTag" v-for="tag in game.tags" :key="tag">{{ tag }}</span>
                </div>
                <div class="GameCardRating">
                  <div class="Stars">
                    <span
                      class="Star"
                      :class="{ filled: i <= Math.floor(game.rating) }"
                      v-for="i in 5"
                      :key="i"
                    ></span>
                  </div>
                  <span class="RatingValue">{{ game.rating.toFixed(1) }}</span>
                  <span class="RatingCount">({{ formatNumber(game.ratingCount) }}人评价)</span>
                </div>
              </div>
              <div class="GameCardActions">
                <button class="EnterGuideBtn" @click="enterGameGuide(game)">
                  <span class="EnterIcon"></span>
                  进入攻略
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="GuideSections">
          <div class="GuideSection bgWhite NewbieGuideSection">
            <div class="SectionHeader">
              <h3 class="SectionTitle">
                <span class="TitleIcon NewbieIcon"></span>
                新手攻略
              </h3>
              <div class="SectionSubtitle">游戏新手指引 · 基础玩法教学</div>
              <button class="MoreBtn" @click="viewMoreNewbieGuides">
                更多攻略
                <span class="MoreIcon"></span>
              </button>
            </div>

            <div class="GuideGrid">
              <div
                class="GuideCard"
                v-for="guide in newbieGuides"
                :key="guide.id"
                @click="viewGuide(guide)"
              >
                <div class="GuideCardCover">
                  <img :src="guide.cover" :alt="guide.title" />
                  <div class="GuideCardBadge">新手</div>
                </div>
                <div class="GuideCardInfo">
                  <h4 class="GuideCardTitle">{{ guide.title }}</h4>
                  <p class="GuideCardExcerpt">{{ guide.excerpt }}</p>
                  <div class="GuideCardMeta">
                    <span class="GuideGame">[{{ guide.gameName }}]</span>
                    <span class="GuideAuthor">by {{ guide.author }}</span>
                    <span class="GuideStats">
                      <span class="StatIcon ViewIcon"></span>
                      {{ formatNumber(guide.viewCount) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="GuideSection bgWhite VeteranGuideSection">
            <div class="SectionHeader">
              <h3 class="SectionTitle">
                <span class="TitleIcon VeteranIcon"></span>
                老玩家攻略
              </h3>
              <div class="SectionSubtitle">进阶玩法技巧 · 最新最强攻略</div>
              <button class="MoreBtn" @click="viewMoreVeteranGuides">
                更多攻略
                <span class="MoreIcon"></span>
              </button>
            </div>

            <div class="GuideGrid">
              <div
                class="GuideCard"
                v-for="guide in veteranGuides"
                :key="guide.id"
                @click="viewGuide(guide)"
              >
                <div class="GuideCardCover">
                  <img :src="guide.cover" :alt="guide.title" />
                  <div class="GuideCardBadge ProBadge">进阶</div>
                </div>
                <div class="GuideCardInfo">
                  <h4 class="GuideCardTitle">{{ guide.title }}</h4>
                  <p class="GuideCardExcerpt">{{ guide.excerpt }}</p>
                  <div class="GuideCardMeta">
                    <span class="GuideGame">[{{ guide.gameName }}]</span>
                    <span class="GuideAuthor">by {{ guide.author }}</span>
                    <span class="GuideStats">
                      <span class="StatIcon ViewIcon"></span>
                      {{ formatNumber(guide.viewCount) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="SearchResultContent fl" v-else>
        <div class="SearchResultSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="SearchResultIcon"></span>
              搜索结果
            </h3>
            <div class="SearchResultInfo">
              找到 <span class="ResultCount">{{ searchResults.length }}</span> 条相关结果
            </div>
          </div>

          <div class="SearchResultList" v-if="searchResults.length > 0">
            <div
              class="SearchResultItem"
              v-for="(item, index) in searchResults"
              :key="index"
              @click="viewSearchResult(item)"
            >
              <div class="ResultTypeTag" :class="item.type">
                {{ item.typeName }}
              </div>
              <div class="ResultContent">
                <h4 class="ResultTitle">
                  <span class="ResultGameName" v-if="item.gameName">[{{ item.gameName }}]</span>
                  {{ item.title || item.name }}
                </h4>
                <p class="ResultExcerpt" v-if="item.excerpt">{{ item.excerpt }}</p>
                <div class="ResultMeta">
                  <span class="ResultAuthor" v-if="item.author">by {{ item.author }}</span>
                  <span class="ResultHeat">{{ item.heatDisplay }}</span>
                  <span class="ResultReplies" v-if="item.replyCount > 0">
                    <span class="StatIcon ReplyIcon"></span>
                    {{ item.replyCount }} 回复
                  </span>
                </div>
              </div>
              <div class="ResultArrow"></div>
            </div>
          </div>

          <div class="SearchEmpty" v-else>
            <div class="EmptyIcon"></div>
            <p class="EmptyText">没有找到与 "<span class="HighlightText">{{ searchKeyword }}</span>" 相关的内容</p>
            <p class="EmptyHint">请尝试其他关键词，或者点击返回按钮继续浏览</p>
          </div>
        </div>
      </div>

      <div class="Sidebar fr" v-if="!isSearchActive">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">热门攻略榜</h4>
          </div>
          <div class="HotGuideList">
            <div
              class="HotGuideItem"
              v-for="(guide, index) in hotGuides"
              :key="guide.id"
              @click="viewGuide(guide)"
            >
              <span class="HotGuideRank" :class="'hot-rank-' + (index + 1)">{{ index + 1 }}</span>
              <div class="HotGuideInfo">
                <span class="HotGuideTitle">{{ guide.title }}</span>
                <span class="HotGuideGame">{{ guide.gameName }}</span>
              </div>
              <span class="HotGuideHeat">{{ guide.heatDisplay }}</span>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">活跃攻略作者</h4>
          </div>
          <div class="ActiveAuthorList">
            <div 
              class="ActiveAuthorItem" 
              v-for="author in activeAuthors" 
              :key="author.id"
              @click="viewAuthorProfile(author)"
            >
              <img class="AuthorAvatar" :src="author.avatar" :alt="author.nickname" />
              <div class="AuthorInfo">
                <span class="AuthorName">{{ author.nickname }}</span>
                <span class="AuthorPosts">攻略 {{ author.guideCount }} 篇</span>
              </div>
              <div class="AuthorRank">
                <span class="RankBadge" :class="'rank-' + author.rankLevel">{{ author.rankName }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">热门标签</h4>
          </div>
          <div class="HotTagsList">
            <span 
              class="HotTag" 
              v-for="tag in hotTags" 
              :key="tag.name"
              @click="filterByTag(tag.name)"
            >
              #{{ tag.name }}
              <span class="TagCount">{{ tag.count }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StrategyCenter',
  data () {
    return {
      searchKeyword: '',
      showSuggestions: false,
      isSearchActive: false,
      searchResults: [],
      hotTab: 'day',
      selectedGameCategory: 'all',
      gameCategories: [
        { id: 'rpg', name: '角色扮演' },
        { id: 'action', name: '动作冒险' },
        { id: 'strategy', name: '策略游戏' },
        { id: 'shooter', name: '射击游戏' },
        { id: 'moba', name: 'MOBA游戏' }
      ],
      searchSuggestions: [
        '原神新手攻略',
        '王者荣耀上分技巧',
        '黑神话悟空BOSS攻略',
        '和平精英压枪教学',
        '英雄联盟版本更新'
      ],
      hotDiscussions: [
        {
          id: 1,
          gameName: '原神',
          title: '4.6版本那维莱特配队全攻略，从入门到精通',
          author: '攻略达人小明',
          viewCount: 125680,
          replyCount: 356,
          likeCount: 2890,
          heatPercent: 95,
          heatDisplay: '9.5万热度'
        },
        {
          id: 2,
          gameName: '王者荣耀',
          title: 'S37赛季最强射手排行，马可波罗登顶T0',
          author: '王者大神',
          viewCount: 98560,
          replyCount: 456,
          likeCount: 1890,
          heatPercent: 88,
          heatDisplay: '8.8万热度'
        },
        {
          id: 3,
          gameName: '黑神话悟空',
          title: '黑神话全BOSS战攻略，灵虚子打法详解',
          author: '魂系老司机',
          viewCount: 85680,
          replyCount: 789,
          likeCount: 3560,
          heatPercent: 82,
          heatDisplay: '8.2万热度'
        },
        {
          id: 4,
          gameName: '和平精英',
          title: '新赛季灵敏度设置分享，附压枪教学视频',
          author: '吃鸡大神',
          viewCount: 72560,
          replyCount: 568,
          likeCount: 2120,
          heatPercent: 75,
          heatDisplay: '7.5万热度'
        },
        {
          id: 5,
          gameName: '英雄联盟',
          title: '14.8版本更新解析，多英雄大幅加强',
          author: 'LOL老玩家',
          viewCount: 65890,
          replyCount: 423,
          likeCount: 1890,
          heatPercent: 68,
          heatDisplay: '6.8万热度'
        }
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
          guideCount: 2568,
          playerCount: 856800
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
          guideCount: 3568,
          playerCount: 1256800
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
          guideCount: 1890,
          playerCount: 456800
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
          guideCount: 2230,
          playerCount: 956800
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
          guideCount: 1560,
          playerCount: 356800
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
          guideCount: 5680,
          playerCount: 1856800
        }
      ],
      newbieGuides: [
        {
          id: 1,
          title: '原神新手入门指南：从0开始的提瓦特之旅',
          excerpt: '刚入坑原神不知道怎么玩？本文将从角色选择、资源分配、探索技巧等方面全面讲解新手入门知识...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20beginner%20guide%20illustration&image_size=square_hd',
          gameName: '原神',
          author: '攻略达人小明',
          viewCount: 56890
        },
        {
          id: 2,
          title: '王者荣耀新手必学：5个基础操作技巧',
          excerpt: '作为MOBA游戏新手，掌握基本操作是上分的第一步。本文讲解补刀、走位、技能释放等核心技巧...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%20beginner%20tips%20illustration&image_size=square_hd',
          gameName: '王者荣耀',
          author: '王者大神',
          viewCount: 45680
        },
        {
          id: 3,
          title: '黑神话悟空新手生存指南：战斗系统详解',
          excerpt: '黑神话悟空作为魂系游戏，对新手有一定门槛。本文详细讲解闪避、格挡、连招等基础战斗机制...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20black%20myth%20wukong%20combat%20system%20guide&image_size=square_hd',
          gameName: '黑神话悟空',
          author: '魂系老司机',
          viewCount: 38960
        },
        {
          id: 4,
          title: '和平精英新手入门：枪械选择与配件搭配',
          excerpt: '刚进入吃鸡世界，面对众多枪械和配件不知所措？本文推荐新手友好的枪械组合和配件搭配方案...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20pubg%20mobile%20weapon%20guide%20illustration&image_size=square_hd',
          gameName: '和平精英',
          author: '吃鸡大神',
          viewCount: 42350
        }
      ],
      veteranGuides: [
        {
          id: 1,
          title: '原神深渊12层满星攻略：4.6版本最强配队',
          excerpt: '4.6版本深渊环境分析，零氪玩家也能满星的配队思路详解。上半那维莱特纯水队，下半妮绽放...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20abyss%20team%20strategy&image_size=square_hd',
          gameName: '原神',
          author: '原神老玩家',
          viewCount: 78960
        },
        {
          id: 2,
          title: '王者荣耀巅峰赛上分秘籍：意识与节奏把控',
          excerpt: '想要冲击巅峰赛高分，光有操作还不够。本文详解视野控制、兵线运营、团战决策等高端意识...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%20ranked%20game%20strategy&image_size=square_hd',
          gameName: '王者荣耀',
          author: '王者大神',
          viewCount: 65890
        },
        {
          id: 3,
          title: '黑神话悟空速通攻略：全BOSS最优击杀路线',
          excerpt: '追求极限速通？本文分享最优路线规划、BOSS战逃课技巧、资源收集顺序，助你突破个人记录...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20black%20myth%20wukong%20speedrun%20guide&image_size=square_hd',
          gameName: '黑神话悟空',
          author: '魂系老司机',
          viewCount: 52360
        },
        {
          id: 4,
          title: '英雄联盟S14版本最强上单：青钢影对线技巧',
          excerpt: '青钢影作为上单常青树，14.8版本迎来加强。本文详解对线各英雄技巧、团战切入时机、装备选择...',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20league%20of%20legends%20camille%20guide&image_size=square_hd',
          gameName: '英雄联盟',
          author: 'LOL老玩家',
          viewCount: 58960
        }
      ],
      hotGuides: [
        {
          id: 1,
          title: '原神4.6深渊满星配队攻略',
          gameName: '原神',
          heatDisplay: '9.8万'
        },
        {
          id: 2,
          title: '王者荣耀S37上分秘籍',
          gameName: '王者荣耀',
          heatDisplay: '8.9万'
        },
        {
          id: 3,
          title: '黑神话全BOSS打法详解',
          gameName: '黑神话悟空',
          heatDisplay: '7.6万'
        },
        {
          id: 4,
          title: '和平精英压枪教学',
          gameName: '和平精英',
          heatDisplay: '6.5万'
        },
        {
          id: 5,
          title: 'LOL新版本强势英雄',
          gameName: '英雄联盟',
          heatDisplay: '5.8万'
        }
      ],
      activeAuthors: [
        { id: 1, nickname: '原神老玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square', guideCount: 568, rankLevel: 'legend', rankName: '传说' },
        { id: 2, nickname: '攻略达人小明', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square', guideCount: 425, rankLevel: 'master', rankName: '大师' },
        { id: 3, nickname: '吃鸡大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square', guideCount: 389, rankLevel: 'master', rankName: '大师' },
        { id: 4, nickname: '王者大神', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square', guideCount: 356, rankLevel: 'diamond', rankName: '钻石' },
        { id: 5, nickname: '魂系老司机', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20souls%20veteran%20gamer&image_size=square', guideCount: 289, rankLevel: 'diamond', rankName: '钻石' }
      ],
      hotTags: [
        { name: '新手攻略', count: 2568 },
        { name: '进阶技巧', count: 1890 },
        { name: '版本更新', count: 1560 },
        { name: '配队攻略', count: 1230 },
        { name: 'BOSS战', count: 980 },
        { name: '上分技巧', count: 850 },
        { name: '装备搭配', count: 760 },
        { name: '技能解析', count: 650 }
      ]
    }
  },
  computed: {
    filteredGames () {
      let games = [...this.games]

      if (this.selectedGameCategory !== 'all') {
        games = games.filter(g => g.category === this.selectedGameCategory)
      }

      if (this.searchKeyword.trim()) {
        const keyword = this.searchKeyword.toLowerCase()
        games = games.filter(g =>
          g.name.toLowerCase().includes(keyword) ||
          g.categoryName.toLowerCase().includes(keyword) ||
          g.tags.some(t => t.toLowerCase().includes(keyword))
        )
      }

      return games
    }
  },
  methods: {
    formatNumber (num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num.toString()
    },
    handleSearch () {
      const keyword = this.searchKeyword.trim()
      this.showSuggestions = false

      if (!keyword) {
        this.isSearchActive = false
        this.searchResults = []
        return
      }

      this.isSearchActive = true
      this.searchResults = []
      const lowerKeyword = keyword.toLowerCase()

      this.hotDiscussions.forEach(item => {
        if (
          item.title.toLowerCase().includes(lowerKeyword) ||
          item.gameName.toLowerCase().includes(lowerKeyword) ||
          item.author.toLowerCase().includes(lowerKeyword)
        ) {
          this.searchResults.push({
            ...item,
            type: 'discussion',
            typeName: '讨论话题',
            heatDisplay: item.heatDisplay || '',
            replyCount: item.replyCount
          })
        }
      })

      this.games.forEach(game => {
        if (
          game.name.toLowerCase().includes(lowerKeyword) ||
          game.categoryName.toLowerCase().includes(lowerKeyword) ||
          game.tags.some(t => t.toLowerCase().includes(lowerKeyword))
        ) {
          this.searchResults.push({
            ...game,
            type: 'game',
            typeName: '游戏攻略',
            heatDisplay: game.guideCount + ' 篇攻略',
            replyCount: 0
          })
        }
      })

      this.newbieGuides.forEach(guide => {
        if (
          guide.title.toLowerCase().includes(lowerKeyword) ||
          guide.excerpt.toLowerCase().includes(lowerKeyword) ||
          guide.gameName.toLowerCase().includes(lowerKeyword) ||
          guide.author.toLowerCase().includes(lowerKeyword)
        ) {
          this.searchResults.push({
            ...guide,
            type: 'guide',
            typeName: '新手攻略',
            heatDisplay: this.formatNumber(guide.viewCount) + ' 阅读',
            replyCount: 0
          })
        }
      })

      this.veteranGuides.forEach(guide => {
        if (
          guide.title.toLowerCase().includes(lowerKeyword) ||
          guide.excerpt.toLowerCase().includes(lowerKeyword) ||
          guide.gameName.toLowerCase().includes(lowerKeyword) ||
          guide.author.toLowerCase().includes(lowerKeyword)
        ) {
          this.searchResults.push({
            ...guide,
            type: 'veteranGuide',
            typeName: '进阶攻略',
            heatDisplay: this.formatNumber(guide.viewCount) + ' 阅读',
            replyCount: 0
          })
        }
      })

      this.hotGuides.forEach(guide => {
        if (
          guide.title.toLowerCase().includes(lowerKeyword) ||
          guide.gameName.toLowerCase().includes(lowerKeyword)
        ) {
          const exists = this.searchResults.some(r =>
            (r.type === 'guide' || r.type === 'veteranGuide') && r.title === guide.title
          )
          if (!exists) {
            this.searchResults.push({
              ...guide,
              type: 'hotGuide',
              typeName: '热门攻略',
              heatDisplay: guide.heatDisplay || '',
              replyCount: 0
            })
          }
        }
      })
    },
    clearSearch () {
      this.searchKeyword = ''
      this.isSearchActive = false
      this.searchResults = []
    },
    selectSuggestion (item) {
      this.searchKeyword = item
      this.handleSearch()
    },
    switchHotTab (tab) {
      this.hotTab = tab
    },
    selectGameCategory (categoryId) {
      this.selectedGameCategory = categoryId
    },
    viewHotDiscussion (item) {
      this.$router.push({ name: 'StrategyTopicDetail', params: { topicId: item.id } })
    },
    enterGameGuide (game) {
      console.log('进入游戏攻略:', game.name)
      this.$router.push({ name: 'GameDetail', params: { gameId: game.id } })
    },
    viewGuide (guide) {
      this.$router.push({ name: 'StrategyTopicDetail', params: { topicId: guide.id } })
    },
    viewMoreNewbieGuides () {
      console.log('查看更多新手攻略')
    },
    viewMoreVeteranGuides () {
      console.log('查看更多老玩家攻略')
    },
    viewAuthorProfile (author) {
      this.$router.push({ name: 'UserProfile', params: { userId: author.id } })
    },
    filterByTag (tagName) {
      console.log('按标签筛选:', tagName)
      this.searchKeyword = tagName
      this.handleSearch()
    },
    viewSearchResult (item) {
      if (item.type === 'discussion') {
        this.$router.push({ name: 'StrategyTopicDetail', params: { topicId: item.id } })
      } else if (item.type === 'game') {
        this.$router.push({ name: 'GameDetail', params: { gameId: item.id } })
      } else if (item.type === 'guide' || item.type === 'veteranGuide' || item.type === 'hotGuide') {
        this.$router.push({ name: 'StrategyTopicDetail', params: { topicId: item.id } })
      }
    }
  }
}
</script>

<style scoped>
.StrategyCenter {
  width: 1002px;
  margin: 0 auto;
}

.StrategyCenter-Header {
  padding: 20px;
  margin-bottom: 16px;
  border-radius: 4px;
}

.SearchSection {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.SearchBox {
  display: flex;
  gap: 10px;
  width: 600px;
}

.SearchInput {
  flex: 1;
  height: 48px;
  padding: 0 20px;
  border: 2px solid #e6e7eb;
  border-radius: 24px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.SearchInput:focus {
  outline: none;
  border-color: #00aaff;
}

.SearchBtn {
  height: 48px;
  padding: 0 32px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
}

.SearchBtn:hover {
  background: linear-gradient(135deg, #0099e5, #00bbee);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 170, 255, 0.3);
}

.SearchIcon {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat center;
}

.SearchSuggestions {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  background: #fff;
  border: 1px solid #e6e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  margin-top: 8px;
  z-index: 100;
  overflow: hidden;
}

.SuggestionItem {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: background 0.2s;
}

.SuggestionItem:hover {
  background: #f5f6f8;
}

.SuggestionIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 12px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat center;
}

.SuggestionText {
  font-size: 14px;
  color: #404040;
}

.StrategyCenter-Main {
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
  display: flex;
  align-items: center;
  gap: 8px;
}

.TitleIcon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Cpath d='M13 2L3 14h9l-1 8 10-12h-9l1-8z'/%3E%3C/svg%3E") no-repeat center;
}

.GameIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Crect x='2' y='6' width='20' height='12' rx='2'/%3E%3Ccircle cx='8' cy='12' r='2'/%3E%3Ccircle cx='12' cy='12' r='2'/%3E%3Ccircle cx='16' cy='12' r='2'/%3E%3C/svg%3E") no-repeat center;
}

.NewbieIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%234caf50' stroke-width='2'%3E%3Cpath d='M22 11.08V12a10 10 0 1 1-5.93-9.14'/%3E%3Cpolyline points='22 4 12 14.01 9 11.01'/%3E%3C/svg%3E") no-repeat center;
}

.VeteranIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23ff9800' stroke-width='2'%3E%3Cpath d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/%3E%3C/svg%3E") no-repeat center;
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

.CategoryFilter {
  display: flex;
  align-items: center;
  gap: 12px;
}

.FilterLabel {
  font-size: 14px;
  color: #666;
}

.FilterOptions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.FilterBtn {
  padding: 4px 12px;
  background: #f5f6f8;
  border: 1px solid #e6e7eb;
  border-radius: 12px;
  font-size: 12px;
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

.HotDiscussionSection {
  margin-bottom: 16px;
}

.HotDiscussionList {
  padding: 10px 0;
}

.HotDiscussionItem {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  cursor: pointer;
  border-bottom: 1px solid #f5f6f8;
  transition: background 0.3s;
}

.HotDiscussionItem:hover {
  background: #fafbfc;
}

.HotRankNumber {
  width: 28px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  font-size: 14px;
  font-weight: bold;
  color: #999;
  margin-right: 16px;
  border-radius: 4px;
  background: #f5f6f8;
}

.HotRankNumber.hot-rank-1,
.HotRankNumber.hot-rank-2,
.HotRankNumber.hot-rank-3 {
  color: #fff;
}

.HotRankNumber.hot-rank-1 {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
}

.HotRankNumber.hot-rank-2 {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.HotRankNumber.hot-rank-3 {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
}

.HotDiscussionContent {
  flex: 1;
  min-width: 0;
}

.HotDiscussionTitle {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
  line-height: 1.4;
}

.HotDiscussionTitle:hover {
  color: #00aaff;
}

.GameTag {
  color: #00aaff;
  font-size: 13px;
}

.HotDiscussionMeta {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #999;
  gap: 12px;
}

.HotAuthor {
  color: #666;
}

.HotStats {
  display: flex;
  gap: 12px;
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

.HotDiscussionHeat {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  min-width: 100px;
  margin-left: 20px;
}

.HeatBar {
  width: 80px;
  height: 6px;
  background: #f0f0f0;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 6px;
}

.HeatProgress {
  height: 100%;
  background: linear-gradient(90deg, #ff4c4c, #ff9800);
  border-radius: 3px;
  transition: width 0.3s;
}

.HeatValue {
  font-size: 12px;
  color: #ff4c4c;
  font-weight: 500;
}

.GameListSection {
  margin-bottom: 16px;
}

.GameGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 16px 20px;
}

.GameCard {
  border: 1px solid #e6e7eb;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.GameCard:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.GameCardCover {
  position: relative;
  width: 100%;
  height: 120px;
  overflow: hidden;
}

.GameCardCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.GameCardOverlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.7));
  opacity: 0;
  transition: opacity 0.3s;
  display: flex;
  align-items: flex-end;
  padding: 12px;
}

.GameCard:hover .GameCardOverlay {
  opacity: 1;
}

.GameCardStats {
  display: flex;
  gap: 16px;
  color: #fff;
  font-size: 12px;
}

.GameStatItem {
  display: flex;
  align-items: center;
  gap: 4px;
}

.GameStatIcon {
  width: 14px;
  height: 14px;
  opacity: 0.8;
}

.GuideIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Cpath d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/%3E%3Cpolyline points='14 2 14 8 20 8'/%3E%3Cline x1='16' y1='13' x2='8' y2='13'/%3E%3Cline x1='16' y1='17' x2='8' y2='17'/%3E%3Cpolyline points='10 9 9 9 8 9'/%3E%3C/svg%3E") no-repeat center;
}

.UserIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Cpath d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='9' cy='7' r='4'/%3E%3Cpolyline points='23 21 23 19 23 17 20 14 17 17'/%3E%3C/svg%3E") no-repeat center;
}

.GameCardInfo {
  padding: 12px;
}

.GameCardName {
  margin: 0 0 6px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.GameCardTags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.GameCardTag {
  padding: 2px 6px;
  background: #f0f5ff;
  color: #00aaff;
  font-size: 11px;
  border-radius: 4px;
}

.GameCardRating {
  display: flex;
  align-items: center;
  gap: 6px;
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

.RatingCount {
  font-size: 11px;
  color: #999;
}

.GameCardActions {
  padding: 0 12px 12px;
}

.EnterGuideBtn {
  width: 100%;
  padding: 8px 0;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  border: none;
  color: #fff;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.3s;
}

.EnterGuideBtn:hover {
  background: linear-gradient(135deg, #0099e5, #00bbee);
  transform: translateY(-1px);
}

.EnterIcon {
  display: inline-block;
  width: 14px;
  height: 14px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Cpolyline points='9 18 15 12 9 6'/%3E%3C/svg%3E") no-repeat center;
}

.GuideSections {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.GuideSection {
  border-radius: 8px;
}

.GuideSection .SectionHeader {
  flex-wrap: wrap;
  gap: 12px;
}

.SectionSubtitle {
  flex: 1;
  font-size: 13px;
  color: #999;
}

.MoreBtn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: transparent;
  border: 1px solid #e6e7eb;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.MoreBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.MoreIcon {
  display: inline-block;
  width: 12px;
  height: 12px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3E%3Cpolyline points='9 18 15 12 9 6'/%3E%3C/svg%3E") no-repeat center;
}

.GuideGrid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 16px 20px;
}

.GuideCard {
  display: flex;
  border: 1px solid #e6e7eb;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.GuideCard:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.GuideCardCover {
  position: relative;
  width: 120px;
  min-width: 120px;
  height: 100%;
  overflow: hidden;
}

.GuideCardCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.GuideCardBadge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  background: #4caf50;
  color: #fff;
  font-size: 11px;
  border-radius: 4px;
  font-weight: 500;
}

.ProBadge {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.GuideCardInfo {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.GuideCardTitle {
  margin: 0 0 6px 0;
  font-size: 14px;
  color: #404040;
  font-weight: 600;
  line-height: 1.4;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.GuideCardTitle:hover {
  color: #00aaff;
}

.GuideCardExcerpt {
  margin: 0;
  font-size: 12px;
  color: #999;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.GuideCardMeta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: #999;
  margin-top: 8px;
}

.GuideGame {
  color: #00aaff;
}

.GuideAuthor {
  color: #666;
}

.GuideStats {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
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

.HotGuideList {
  padding: 10px 0;
}

.HotGuideItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.HotGuideItem:hover {
  background: #fafbfc;
}

.HotGuideRank {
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

.HotGuideRank.hot-rank-1,
.HotGuideRank.hot-rank-2,
.HotGuideRank.hot-rank-3 {
  color: #fff;
}

.HotGuideRank.hot-rank-1 {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
}

.HotGuideRank.hot-rank-2 {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.HotGuideRank.hot-rank-3 {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
}

.HotGuideInfo {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.HotGuideTitle {
  font-size: 13px;
  color: #404040;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.HotGuideGame {
  font-size: 11px;
  color: #999;
}

.HotGuideHeat {
  font-size: 12px;
  color: #ff4c4c;
  margin-left: 8px;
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

.AuthorAvatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 10px;
}

.AuthorInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.AuthorName {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
}

.AuthorPosts {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.AuthorRank {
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

.HotTagsList {
  padding: 12px 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.HotTag {
  padding: 4px 10px;
  background: #f5f6f8;
  border: 1px solid #e6e7eb;
  border-radius: 12px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 4px;
}

.HotTag:hover {
  border-color: #00aaff;
  color: #00aaff;
  background: #f0f5ff;
}

.TagCount {
  font-size: 11px;
  color: #999;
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

.BackBtn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 16px;
  height: 48px;
  background: #f5f6f8;
  border: 1px solid #e6e7eb;
  border-radius: 24px 0 0 24px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.BackBtn:hover {
  background: #00aaff;
  border-color: #00aaff;
  color: #fff;
}

.BackIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='15 18 9 12 15 6'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center;
}

.BackBtn:hover .BackIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Cpolyline points='15 18 9 12 15 6'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center;
}

.ClearInputBtn {
  position: absolute;
  right: 110px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.ClearIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cline x1='18' y1='6' x2='6' y2='18'%3E%3C/line%3E%3Cline x1='6' y1='6' x2='18' y2='18'%3E%3C/line%3E%3C/svg%3E") no-repeat center;
}

.ClearInputBtn:hover .ClearIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ff4c4c' stroke-width='2'%3E%3Cline x1='18' y1='6' x2='6' y2='18'%3E%3C/line%3E%3Cline x1='6' y1='6' x2='18' y2='18'%3E%3C/line%3E%3C/svg%3E") no-repeat center;
}

.SearchInput.withBackBtn {
  border-radius: 0 24px 24px 0;
  border-left: none;
}

.SearchBox {
  position: relative;
}

.SearchResultContent {
  width: 1002px;
  float: none;
}

.SearchResultSection {
  border-radius: 8px;
}

.SearchResultSection .SectionHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #eef0f1;
}

.SearchResultIcon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat center;
}

.SearchResultInfo {
  font-size: 14px;
  color: #999;
}

.ResultCount {
  color: #00aaff;
  font-weight: 600;
}

.SearchResultList {
  padding: 10px 0;
}

.SearchResultItem {
  display: flex;
  align-items: flex-start;
  padding: 16px 24px;
  cursor: pointer;
  border-bottom: 1px solid #f5f6f8;
  transition: background 0.3s;
  gap: 16px;
}

.SearchResultItem:hover {
  background: #fafbfc;
}

.ResultTypeTag {
  flex-shrink: 0;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 4px;
  margin-top: 2px;
}

.ResultTypeTag.discussion {
  background: #e3f2fd;
  color: #1976d2;
}

.ResultTypeTag.game {
  background: #e8f5e9;
  color: #2e7d32;
}

.ResultTypeTag.guide,
.ResultTypeTag.veteranGuide,
.ResultTypeTag.hotGuide {
  background: #fff3e0;
  color: #ef6c00;
}

.ResultContent {
  flex: 1;
  min-width: 0;
}

.ResultTitle {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
  line-height: 1.4;
}

.ResultGameName {
  color: #00aaff;
  font-size: 13px;
  margin-right: 8px;
}

.SearchResultItem:hover .ResultTitle {
  color: #00aaff;
}

.ResultExcerpt {
  margin: 0 0 8px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.ResultMeta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: #999;
}

.ResultAuthor {
  color: #666;
}

.ResultHeat {
  color: #ff4c4c;
  font-weight: 500;
}

.ResultReplies {
  display: flex;
  align-items: center;
  gap: 4px;
}

.ResultArrow {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpolyline points='9 18 15 12 9 6'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center;
}

.SearchResultItem:hover .ResultArrow {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Cpolyline points='9 18 15 12 9 6'%3E%3C/polyline%3E%3C/svg%3E") no-repeat center;
}

.SearchEmpty {
  padding: 60px 24px;
  text-align: center;
}

.EmptyIcon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none' stroke='%23ddd' stroke-width='1'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat center;
  opacity: 0.5;
}

.EmptyText {
  font-size: 16px;
  color: #666;
  margin: 0 0 8px 0;
}

.HighlightText {
  color: #00aaff;
  font-weight: 600;
}

.EmptyHint {
  font-size: 13px;
  color: #999;
  margin: 0;
}
</style>
