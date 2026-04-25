<template>
  <div id="GameZoneDetail" class="GameZoneDetail">
    <div class="GameDetail-Header bgWhite">
      <div class="GameInfo-Section">
        <div class="GameCover-Large">
          <img :src="gameDetail.cover" :alt="gameDetail.name" />
        </div>
        <div class="GameInfo-Main">
          <div class="GameTitle-Row">
            <h1 class="GameName">{{ gameDetail.name }}</h1>
            <div class="GameTags-Large">
              <span class="GameTag-Large" v-for="tag in gameDetail.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
          <div class="GameMeta-Row">
            <div class="GameCategory">
              <span class="MetaLabel">游戏类型：</span>
              <span class="MetaValue">{{ gameDetail.categoryName }}</span>
            </div>
            <div class="GameDeveloper">
              <span class="MetaLabel">开发商：</span>
              <span class="MetaValue">{{ gameDetail.developer }}</span>
            </div>
            <div class="GameReleaseDate">
              <span class="MetaLabel">发售日期：</span>
              <span class="MetaValue">{{ gameDetail.releaseDate }}</span>
            </div>
          </div>
          <div class="GameRating-Section">
            <div class="RatingDisplay">
              <div class="RatingScore">{{ gameDetail.rating.toFixed(1) }}</div>
              <div class="RatingStars">
                <div class="Stars">
                  <span
                    class="Star"
                    :class="{ filled: i <= Math.floor(gameDetail.rating) }"
                    v-for="i in 5"
                    :key="i"
                  ></span>
                </div>
              </div>
              <div class="RatingCount">{{ gameDetail.ratingCount }}人评价</div>
            </div>
            <button class="RateGameBtn" @click="showRatingModal">我要评分</button>
          </div>
        </div>
      </div>
    </div>

    <div class="GameDetail-Main clearfix">
      <div class="MainContent fl">
        <div class="GameIntro-Section bgWhite">
          <div class="SectionTabNav">
            <button
              class="TabNavBtn"
              :class="{ active: activeSection === 'intro' }"
              @click="switchSection('intro')"
            >
              游戏介绍
            </button>
            <button
              class="TabNavBtn"
              :class="{ active: activeSection === 'gameplay' }"
              @click="switchSection('gameplay')"
            >
              基础玩法
            </button>
            <button
              class="TabNavBtn"
              :class="{ active: activeSection === 'discussion' }"
              @click="switchSection('discussion')"
            >
              话题讨论
            </button>
            <button
              class="TabNavBtn"
              :class="{ active: activeSection === 'strategy' }"
              @click="switchSection('strategy')"
            >
              游戏攻略
            </button>
          </div>

          <div class="TabContent" v-show="activeSection === 'intro'">
            <div class="IntroContent">
              <h3 class="ContentTitle">游戏简介</h3>
              <p class="IntroText">{{ gameDetail.introduction }}</p>
              <h3 class="ContentTitle">游戏特色</h3>
              <ul class="FeatureList">
                <li class="FeatureItem" v-for="(feature, idx) in gameDetail.features" :key="idx">
                  <span class="FeatureIcon"></span>
                  <span class="FeatureText">{{ feature }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="TabContent" v-show="activeSection === 'gameplay'">
            <div class="GameplayContent">
              <h3 class="ContentTitle">游戏基础玩法</h3>
              <div class="GameplaySteps">
                <div class="GameplayStep" v-for="(step, idx) in gameDetail.gameplay" :key="idx">
                  <div class="StepNumber">{{ idx + 1 }}</div>
                  <div class="StepContent">
                    <h4 class="StepTitle">{{ step.title }}</h4>
                    <p class="StepDesc">{{ step.description }}</p>
                  </div>
                </div>
              </div>
              <h3 class="ContentTitle">操作说明</h3>
              <div class="ControlsInfo">
                <table class="ControlsTable">
                  <thead>
                    <tr>
                      <th>操作类型</th>
                      <th>说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(control, idx) in gameDetail.controls" :key="idx">
                      <td class="ControlType">{{ control.type }}</td>
                      <td class="ControlDesc">{{ control.description }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="TabContent" v-show="activeSection === 'discussion'">
            <div class="DiscussionContent">
              <div class="DiscussionHeader">
                <h3 class="ContentTitle">游戏话题讨论区</h3>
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
          </div>

          <div class="TabContent" v-show="activeSection === 'strategy'">
            <div class="StrategyContent">
              <div class="DiscussionHeader">
                <h3 class="ContentTitle">游戏基础攻略</h3>
                <button class="CreateTopicBtn" @click="showCreateStrategyModal">
                  <span class="PlusIcon"></span>
                  分享攻略
                </button>
              </div>
              <div class="StrategyFilters">
                <div class="FilterTags">
                  <button
                    class="TopicFilterBtn"
                    :class="{ active: selectedStrategyTag === 'all' }"
                    @click="filterStrategies('all')"
                  >
                    全部攻略
                  </button>
                  <button
                    class="TopicFilterBtn"
                    :class="{ active: selectedStrategyTag === 'beginner' }"
                    @click="filterStrategies('beginner')"
                  >
                    新手入门
                  </button>
                  <button
                    class="TopicFilterBtn"
                    :class="{ active: selectedStrategyTag === 'advanced' }"
                    @click="filterStrategies('advanced')"
                  >
                    进阶技巧
                  </button>
                  <button
                    class="TopicFilterBtn"
                    :class="{ active: selectedStrategyTag === 'boss' }"
                    @click="filterStrategies('boss')"
                  >
                    BOSS攻略
                  </button>
                </div>
              </div>
              <div class="StrategyList">
                <div
                  class="StrategyItem"
                  v-for="strategy in filteredStrategies"
                  :key="strategy.id"
                  @click="viewStrategy(strategy)"
                >
                  <div class="StrategyCover">
                    <img :src="strategy.cover" :alt="strategy.title" />
                  </div>
                  <div class="StrategyInfo">
                    <div class="StrategyHeader">
                      <h4 class="StrategyTitle">{{ strategy.title }}</h4>
                      <span class="StrategyType" :class="strategy.type">{{ strategy.typeName }}</span>
                    </div>
                    <p class="StrategyExcerpt">{{ strategy.excerpt }}</p>
                    <div class="StrategyMeta">
                      <span class="StrategyAuthor">{{ strategy.authorName }}</span>
                      <span class="StrategyTime">{{ strategy.createdAt }}</span>
                      <span class="StrategyStats">
                        <span class="StatItem">
                          <span class="StatIcon ViewIcon"></span>
                          {{ strategy.viewCount }}
                        </span>
                        <span class="StatItem">
                          <span class="StatIcon LikeIcon"></span>
                          {{ strategy.likeCount }}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="TopicEmpty" v-if="filteredStrategies.length === 0">
                <p>暂无相关攻略，快来分享你的游戏心得吧！</p>
              </div>
            </div>
          </div>
        </div>

        <div class="UserReviews-Section bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">玩家评价</h3>
            <div class="ReviewStats">
              <div class="RatingDistribution">
                <div class="RatingBar" v-for="i in 5" :key="i">
                  <span class="RatingLabel">{{ 6 - i }}星</span>
                  <div class="RatingBarContainer">
                    <div class="RatingBarFill" :style="{ width: getRatingPercent(6 - i) + '%' }"></div>
                  </div>
                  <span class="RatingCount">{{ getRatingCount(6 - i) }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="ReviewList">
            <div class="ReviewItem" v-for="review in gameReviews" :key="review.id">
              <div class="ReviewHeader">
                <div class="ReviewUser">
                  <img class="UserAvatar" :src="review.userAvatar" :alt="review.userName" />
                  <div class="UserInfo">
                    <span class="UserName">{{ review.userName }}</span>
                    <div class="UserRating">
                      <div class="Stars">
                        <span
                          class="Star"
                          :class="{ filled: star <= review.rating }"
                          v-for="star in 5"
                          :key="star"
                        ></span>
                      </div>
                    </div>
                  </div>
                </div>
                <span class="ReviewTime">{{ review.createdAt }}</span>
              </div>
              <div class="ReviewContent">
                <p class="ReviewText">{{ review.content }}</p>
                <div class="ReviewImages" v-if="review.images && review.images.length > 0">
                  <div class="ReviewImage" v-for="(img, idx) in review.images.slice(0, 4)" :key="idx">
                    <img :src="img" alt="" />
                  </div>
                </div>
              </div>
              <div class="ReviewActions">
                <button class="ActionBtn LikeBtn" @click="likeReview(review)">
                  <span class="ActionIcon LikeIcon"></span>
                  有用 ({{ review.usefulCount }})
                </button>
                <button class="ActionBtn ReplyBtn">
                  <span class="ActionIcon ReplyIcon"></span>
                  回复
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Sidebar fr">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">游戏信息</h4>
          </div>
          <div class="GameInfoCard">
            <div class="InfoItem">
              <span class="InfoLabel">游戏平台</span>
              <span class="InfoValue">{{ gameDetail.platform }}</span>
            </div>
            <div class="InfoItem">
              <span class="InfoLabel">游戏大小</span>
              <span class="InfoValue">{{ gameDetail.size }}</span>
            </div>
            <div class="InfoItem">
              <span class="InfoLabel">游戏语言</span>
              <span class="InfoValue">{{ gameDetail.language }}</span>
            </div>
            <div class="InfoItem">
              <span class="InfoLabel">游戏价格</span>
              <span class="InfoValue">{{ gameDetail.price }}</span>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">热门攻略</h4>
          </div>
          <div class="HotStrategyList">
            <div
              class="HotStrategyItem"
              v-for="(strategy, index) in hotStrategies"
              :key="strategy.id"
            >
              <span class="HotStrategyRank" :class="'hot-rank-' + (index + 1)">{{ index + 1 }}</span>
              <span class="HotStrategyTitle">{{ strategy.title }}</span>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">活跃玩家</h4>
          </div>
          <div class="ActiveUserList">
            <div class="ActiveUserItem" v-for="user in activeUsers" :key="user.id">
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

    <div class="RatingModal" v-if="isShowRatingModal">
      <div class="ModalOverlay" @click="hideRatingModal"></div>
      <div class="ModalContent">
        <div class="ModalHeader">
          <h3 class="ModalTitle">为游戏评分</h3>
          <button class="ModalClose" @click="hideRatingModal"></button>
        </div>
        <div class="ModalBody">
          <div class="RatingSelectSection">
            <label class="FormLabel">游戏评分</label>
            <div class="StarRating">
              <span
                class="RatingStar"
                :class="{ active: i <= userRating, hover: i <= hoverRating }"
                v-for="i in 5"
                :key="i"
                @click="setRating(i)"
                @mouseenter="hoverRating = i"
                @mouseleave="hoverRating = 0"
              ></span>
              <span class="RatingText">{{ getRatingText(userRating) }}</span>
            </div>
          </div>
          <div class="FormItem">
            <label class="FormLabel">评价标题</label>
            <input
              type="text"
              class="FormInput"
              v-model="userReview.title"
              placeholder="用一句话概括你的游戏体验"
              maxlength="50"
            />
          </div>
          <div class="FormItem">
            <label class="FormLabel">游戏体验评价</label>
            <textarea
              class="FormTextarea"
              v-model="userReview.content"
              placeholder="分享你的游戏体验，帮助其他玩家了解这款游戏..."
              rows="6"
            ></textarea>
          </div>
          <div class="FormItem">
            <label class="FormLabel">上传截图（可选）</label>
            <div class="ImageUploadArea">
              <div class="UploadPlaceholder">
                <span class="UploadIcon"></span>
                <span class="UploadText">点击上传游戏截图</span>
              </div>
            </div>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideRatingModal">取消</button>
          <button class="SubmitBtn" @click="submitReview">提交评价</button>
        </div>
      </div>
    </div>

    <div class="CreateTopicModal" v-if="isShowCreateTopicModal">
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

    <div class="CreateStrategyModal" v-if="isShowCreateStrategyModal">
      <div class="ModalOverlay" @click="hideCreateStrategyModal"></div>
      <div class="ModalContent">
        <div class="ModalHeader">
          <h3 class="ModalTitle">分享游戏攻略</h3>
          <button class="ModalClose" @click="hideCreateStrategyModal"></button>
        </div>
        <div class="ModalBody">
          <div class="FormItem">
            <label class="FormLabel">攻略类型</label>
            <select class="FormSelect" v-model="newStrategy.type">
              <option value="beginner">新手入门</option>
              <option value="advanced">进阶技巧</option>
              <option value="boss">BOSS攻略</option>
              <option value="equipment">装备搭配</option>
              <option value="team">队伍配置</option>
            </select>
          </div>
          <div class="FormItem">
            <label class="FormLabel">攻略标题</label>
            <input
              type="text"
              class="FormInput"
              v-model="newStrategy.title"
              placeholder="请输入攻略标题（5-50字）"
              maxlength="50"
            />
          </div>
          <div class="FormItem">
            <label class="FormLabel">攻略简介</label>
            <textarea
              class="FormTextarea"
              v-model="newStrategy.excerpt"
              placeholder="简要描述你的攻略内容..."
              rows="3"
            ></textarea>
          </div>
          <div class="FormItem">
            <label class="FormLabel">详细攻略</label>
            <textarea
              class="FormTextarea"
              v-model="newStrategy.content"
              placeholder="详细分享你的游戏攻略和技巧..."
              rows="10"
            ></textarea>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideCreateStrategyModal">取消</button>
          <button class="SubmitBtn" @click="submitStrategy">发布攻略</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GameZoneDetail',
  data () {
    return {
      activeSection: 'intro',
      selectedTopicTag: 'all',
      selectedStrategyTag: 'all',
      isShowRatingModal: false,
      isShowCreateTopicModal: false,
      isShowCreateStrategyModal: false,
      userRating: 0,
      hoverRating: 0,
      userReview: {
        title: '',
        content: ''
      },
      newTopic: {
        tagType: 'normal',
        title: '',
        content: ''
      },
      newStrategy: {
        type: 'beginner',
        title: '',
        excerpt: '',
        content: ''
      },
      gameDetail: {
        id: 1,
        name: '原神',
        category: 'rpg',
        categoryName: '角色扮演',
        cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20logo%20icon%20style&image_size=square',
        tags: ['开放世界', '二次元', '动作'],
        rating: 9.2,
        ratingCount: 125680,
        developer: 'miHoYo 米哈游',
        releaseDate: '2020-09-28',
        platform: 'PC / PS5 / iOS / Android',
        size: '约80GB',
        language: '简体中文 / 繁体中文 / 英文 / 日文',
        price: '免费游玩（内购）',
        introduction: '《原神》是由米哈游自研的一款全新开放世界冒险RPG。你将在游戏中探索一个被称作「提瓦特」的幻想世界。在这广阔的世界中，你可以踏遍七国，邂逅性格各异、能力独特的同伴，与他们一同对抗强敌，踏上寻回血亲之路；也可以不带目的地漫游，沉浸在充满生机的世界里，让好奇心驱使自己发掘各个角落的奥秘。',
        features: [
          '超大开放世界，自由探索',
          '七种元素互动战斗系统',
          '丰富的角色阵容与故事剧情',
          '多人联机合作玩法',
          '持续更新的内容与活动'
        ],
        gameplay: [
          {
            title: '探索世界',
            description: '在提瓦特大陆自由探索，解锁传送点、发现隐藏宝箱、完成世界任务。使用角色的元素能力探索各种环境，如火元素点燃火把、冰元素冻结水面等。'
          },
          {
            title: '角色培养',
            description: '通过抽卡获取新角色，升级角色等级、天赋和武器。每个角色都有独特的元素属性和战斗风格，合理搭配队伍可以发挥更强的战斗力。'
          },
          {
            title: '战斗系统',
            description: '使用七种元素（火、水、风、雷、草、冰、岩）进行战斗。不同元素之间可以产生各种反应效果，如水+火产生蒸发，雷+水产生感电等。'
          },
          {
            title: '任务与活动',
            description: '完成主线剧情任务推进故事发展，参与每日委托获取奖励。游戏会定期推出限时活动，提供丰厚的奖励和独特的游戏体验。'
          }
        ],
        controls: [
          { type: '移动', description: 'WASD / 方向键' },
          { type: '普通攻击', description: '鼠标左键 / 手机屏幕点击' },
          { type: '元素战技', description: 'E键 / 技能按钮' },
          { type: '元素爆发', description: 'Q键 / 大招按钮' },
          { type: '冲刺', description: 'Shift / 冲刺按钮' },
          { type: '跳跃', description: '空格键 / 跳跃按钮' },
          { type: '切换角色', description: '数字键1-4 / 角色头像' }
        ]
      },
      ratingDistribution: {
        5: 68520,
        4: 35210,
        3: 15680,
        2: 4520,
        1: 1750
      },
      gameReviews: [
        {
          id: 1,
          userId: 101,
          userName: '原神老玩家',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square',
          rating: 5,
          content: '玩了三年了，这游戏真的太棒了！画面精美，剧情丰富，每个角色都有自己的故事。开放世界的探索感非常好，每次新版本更新都有新的惊喜。虽然有人说氪金，但其实不氪也能玩得很开心，月卡党完全够用。强烈推荐给喜欢RPG的玩家！',
          images: [],
          createdAt: '2024-01-20 14:30',
          usefulCount: 289
        },
        {
          id: 2,
          userId: 102,
          userName: '萌新小白',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20newbie%20cute%20character&image_size=square',
          rating: 4,
          content: '刚入坑一个月，整体体验还不错。画面确实是手游天花板级别，角色设计也很精美。唯一的问题是新手引导稍微有点弱，刚开始玩的时候有点懵，很多系统不知道怎么用。建议加个更详细的新手教程。不过瑕不掩瑜，还是一款好游戏。',
          images: [],
          createdAt: '2024-01-19 10:15',
          usefulCount: 156
        },
        {
          id: 3,
          userId: 103,
          userName: '休闲玩家',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20casual%20gamer%20character&image_size=square',
          rating: 5,
          content: '作为一款休闲游戏来玩真的很舒服。想玩的时候上线做下每日，不想玩的时候可以放很久。剧情很好，特别喜欢枫丹的主线，水神的故事太感人了。音乐也是一绝，每次听到璃月的BGM都感觉心旷神怡。五星好评！',
          images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20liyue%20landscape%20screenshot&image_size=square_hd'
          ],
          createdAt: '2024-01-18 18:45',
          usefulCount: 423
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
        }
      ],
      strategies: [
        {
          id: 1,
          gameId: 1,
          title: '新手入门：从零开始的提瓦特之旅',
          excerpt: '本文将从最基础的操作开始，教你如何快速上手原神，包括探索技巧、战斗入门、资源规划等内容。',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20beginners%20guide%20tutorial%20cover&image_size=square_hd',
          type: 'beginner',
          typeName: '新手入门',
          authorName: '攻略达人小明',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square',
          createdAt: '2024-01-20 14:30',
          viewCount: 35680,
          likeCount: 2890
        },
        {
          id: 2,
          gameId: 1,
          title: '元素反应进阶指南：如何打出最高伤害',
          excerpt: '详细讲解各种元素反应的机制和触发条件，教你如何合理搭配队伍，最大化元素反应伤害。',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20elemental%20reaction%20combat%20guide&image_size=square_hd',
          type: 'advanced',
          typeName: '进阶技巧',
          authorName: '原神老玩家',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square',
          createdAt: '2024-01-19 10:15',
          viewCount: 28960,
          likeCount: 2156
        },
        {
          id: 3,
          gameId: 1,
          title: '4.6版本深渊BOSS攻略：吞星之鲸打法详解',
          excerpt: '本期深渊新BOSS吞星之鲸机制详解，包括技能解析、闪避时机、输出窗口等完整攻略。',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20boss%20fight%20whale%20monster%20screenshot&image_size=square_hd',
          type: 'boss',
          typeName: 'BOSS攻略',
          authorName: '深渊满星达人',
          authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20character&image_size=square',
          createdAt: '2024-01-18 18:45',
          viewCount: 42560,
          likeCount: 3568
        }
      ],
      hotStrategies: [
        { id: 1, title: '4.6版本深渊满星攻略' },
        { id: 2, title: '那维莱特配队详解' },
        { id: 3, title: '新手必抽角色推荐' },
        { id: 4, title: '元素反应机制解析' },
        { id: 5, title: '每日委托高效路线' }
      ],
      activeUsers: [
        { id: 1, nickname: '原神老玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square', postCount: 568 },
        { id: 2, nickname: '攻略达人小明', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20gamer%20character%20male&image_size=square', postCount: 425 },
        { id: 3, nickname: '深渊满星达人', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20character&image_size=square', postCount: 389 },
        { id: 4, nickname: '萌新玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20newbie%20cute%20character&image_size=square', postCount: 356 },
        { id: 5, nickname: '休闲玩家', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20casual%20gamer%20character&image_size=square', postCount: 289 }
      ]
    }
  },
  computed: {
    filteredTopics () {
      let topics = [...this.topics]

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
    filteredStrategies () {
      let strategies = [...this.strategies]

      if (this.selectedStrategyTag !== 'all') {
        strategies = strategies.filter(s => s.type === this.selectedStrategyTag)
      }

      return strategies
    }
  },
  methods: {
    checkLogin () {
      const isLogin = localStorage.getItem('isLogin') === 'true'
      if (!isLogin) {
        localStorage.setItem('redirectAfterLogin', this.$route.fullPath)
        alert('请先登录后再进行此操作')
        this.$router.push({ name: 'login' })
        return false
      }
      return true
    },
    switchSection (section) {
      this.activeSection = section
    },
    filterTopics (tag) {
      this.selectedTopicTag = tag
    },
    filterStrategies (tag) {
      this.selectedStrategyTag = tag
    },
    viewTopic (topic) {
      console.log('查看话题:', topic.title)
    },
    viewStrategy (strategy) {
      console.log('查看攻略:', strategy.title)
    },
    showRatingModal () {
      if (!this.checkLogin()) {
        return
      }
      this.isShowRatingModal = true
      this.userRating = 0
      this.hoverRating = 0
      this.userReview = { title: '', content: '' }
    },
    hideRatingModal () {
      this.isShowRatingModal = false
    },
    setRating (rating) {
      this.userRating = rating
    },
    getRatingText (rating) {
      const texts = {
        0: '请选择评分',
        1: '很差',
        2: '较差',
        3: '一般',
        4: '不错',
        5: '非常棒'
      }
      return texts[rating] || texts[0]
    },
    submitReview () {
      if (!this.checkLogin()) {
        return
      }
      if (this.userRating === 0) {
        alert('请先选择评分')
        return
      }
      if (!this.userReview.content.trim()) {
        alert('请输入评价内容')
        return
      }

      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
      const newReview = {
        id: this.gameReviews.length + 1,
        userId: userInfo.id || 999,
        userName: userInfo.nickname || '当前用户',
        userAvatar: userInfo.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        rating: this.userRating,
        content: this.userReview.content,
        images: [],
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
        usefulCount: 0
      }

      this.gameReviews.unshift(newReview)
      this.hideRatingModal()
      alert('评价提交成功！感谢您的反馈')
    },
    showCreateTopicModal () {
      if (!this.checkLogin()) {
        return
      }
      this.isShowCreateTopicModal = true
      this.newTopic = { tagType: 'normal', title: '', content: '' }
    },
    hideCreateTopicModal () {
      this.isShowCreateTopicModal = false
    },
    submitTopic () {
      if (!this.checkLogin()) {
        return
      }
      if (!this.newTopic.title.trim()) {
        alert('请输入话题标题')
        return
      }
      if (!this.newTopic.content.trim()) {
        alert('请输入话题内容')
        return
      }

      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
      const tagNames = {
        normal: '讨论',
        strategy: '攻略',
        question: '求助',
        activity: '活动'
      }

      const newTopic = {
        id: this.topics.length + 1,
        gameId: this.gameDetail.id,
        title: this.newTopic.title,
        excerpt: this.newTopic.content.substring(0, 150) + (this.newTopic.content.length > 150 ? '...' : ''),
        images: [],
        tagType: this.newTopic.tagType,
        tagName: tagNames[this.newTopic.tagType],
        authorName: userInfo.nickname || '当前用户',
        authorAvatar: userInfo.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
        viewCount: 0,
        replyCount: 0,
        likeCount: 0
      }

      this.topics.unshift(newTopic)
      this.hideCreateTopicModal()
      alert('话题发布成功！')
    },
    showCreateStrategyModal () {
      if (!this.checkLogin()) {
        return
      }
      this.isShowCreateStrategyModal = true
      this.newStrategy = { type: 'beginner', title: '', excerpt: '', content: '' }
    },
    hideCreateStrategyModal () {
      this.isShowCreateStrategyModal = false
    },
    submitStrategy () {
      if (!this.checkLogin()) {
        return
      }
      if (!this.newStrategy.title.trim()) {
        alert('请输入攻略标题')
        return
      }
      if (!this.newStrategy.content.trim()) {
        alert('请输入攻略内容')
        return
      }

      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
      const typeNames = {
        beginner: '新手入门',
        advanced: '进阶技巧',
        boss: 'BOSS攻略',
        equipment: '装备搭配',
        team: '队伍配置'
      }

      const newStrategy = {
        id: this.strategies.length + 1,
        gameId: this.gameDetail.id,
        title: this.newStrategy.title,
        excerpt: this.newStrategy.excerpt || this.newStrategy.content.substring(0, 100),
        cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20strategy%20guide%20cover&image_size=square_hd',
        type: this.newStrategy.type,
        typeName: typeNames[this.newStrategy.type],
        authorName: userInfo.nickname || '当前用户',
        authorAvatar: userInfo.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
        viewCount: 0,
        likeCount: 0
      }

      this.strategies.unshift(newStrategy)
      this.hideCreateStrategyModal()
      alert('攻略发布成功！')
    },
    getRatingPercent (stars) {
      const total = Object.values(this.ratingDistribution).reduce((a, b) => a + b, 0)
      return total > 0 ? Math.round((this.ratingDistribution[stars] / total) * 100) : 0
    },
    getRatingCount (stars) {
      return this.ratingDistribution[stars]
    },
    likeReview (review) {
      if (!this.checkLogin()) {
        return
      }
      review.usefulCount++
      alert('感谢您的反馈！')
    }
  },
  mounted () {
    if (this.$route.params && this.$route.params.gameId) {
      console.log('游戏ID:', this.$route.params.gameId)
    }
  }
}
</script>

<style scoped>
.GameZoneDetail {
  width: 1002px;
  margin: 0 auto;
}

.GameDetail-Header {
  padding: 20px;
  margin-bottom: 16px;
  border-radius: 4px;
}

.GameInfo-Section {
  display: flex;
  gap: 24px;
}

.GameCover-Large {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.GameCover-Large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.GameInfo-Main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.GameTitle-Row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
}

.GameName {
  margin: 0;
  font-size: 28px;
  font-weight: bold;
  color: #404040;
}

.GameTags-Large {
  display: flex;
  gap: 8px;
}

.GameTag-Large {
  padding: 4px 12px;
  background: #e8f4ff;
  color: #00aaff;
  font-size: 13px;
  border-radius: 16px;
}

.GameMeta-Row {
  display: flex;
  gap: 24px;
  margin-bottom: 16px;
}

.GameCategory,
.GameDeveloper,
.GameReleaseDate {
  display: flex;
  align-items: center;
  gap: 6px;
}

.MetaLabel {
  font-size: 13px;
  color: #999;
}

.MetaValue {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
}

.GameRating-Section {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.RatingDisplay {
  display: flex;
  align-items: center;
  gap: 16px;
}

.RatingScore {
  font-size: 48px;
  font-weight: bold;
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
  font-size: 13px;
  color: #999;
}

.RateGameBtn {
  padding: 12px 32px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  border: none;
  color: #fff;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.RateGameBtn:hover {
  background: linear-gradient(135deg, #0099e5, #00bbee);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 170, 255, 0.3);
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

.SectionTabNav {
  display: flex;
  gap: 4px;
  padding: 16px 20px;
  border-bottom: 1px solid #eef0f1;
  background: #fafbfc;
}

.TabNavBtn {
  padding: 10px 24px;
  background: transparent;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.TabNavBtn:hover {
  background: #eef0f1;
  color: #404040;
}

.TabNavBtn.active {
  background: #fff;
  color: #00aaff;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.TabContent {
  padding: 20px;
}

.ContentTitle {
  margin: 0 0 16px 0;
  font-size: 18px;
  color: #404040;
  font-weight: 600;
}

.IntroText {
  margin: 0 0 24px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}

.FeatureList {
  margin: 0;
  padding: 0;
  list-style: none;
}

.FeatureItem {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f5f6f8;
}

.FeatureIcon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E") no-repeat center;
}

.FeatureText {
  font-size: 14px;
  color: #404040;
}

.GameplaySteps {
  margin-bottom: 24px;
}

.GameplayStep {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #f5f6f8;
}

.StepNumber {
  width: 36px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  color: #fff;
  border-radius: 50%;
  font-size: 16px;
  font-weight: bold;
  flex-shrink: 0;
}

.StepContent {
  flex: 1;
}

.StepTitle {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
}

.StepDesc {
  margin: 0;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.ControlsTable {
  width: 100%;
  border-collapse: collapse;
}

.ControlsTable th,
.ControlsTable td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #f5f6f8;
}

.ControlsTable th {
  background: #fafbfc;
  font-size: 13px;
  font-weight: 500;
  color: #666;
}

.ControlsTable td {
  font-size: 13px;
  color: #404040;
}

.ControlType {
  font-weight: 500;
}

.DiscussionHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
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

.TopicFilters,
.StrategyFilters {
  padding: 12px 0;
  background: #fafbfc;
  border-radius: 8px;
  margin-bottom: 16px;
}

.FilterTags {
  display: flex;
  gap: 8px;
  padding: 0 16px;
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
  padding: 0;
}

.TopicItem {
  display: flex;
  padding: 16px 0;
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

.StrategyList {
  padding: 0;
}

.StrategyItem {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  cursor: pointer;
  border-bottom: 1px solid #f5f6f8;
  transition: background 0.3s;
}

.StrategyItem:hover {
  background: #fafbfc;
}

.StrategyCover {
  width: 160px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.StrategyCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.StrategyInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.StrategyHeader {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.StrategyTitle {
  margin: 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
  line-height: 1.4;
}

.StrategyTitle:hover {
  color: #00aaff;
}

.StrategyType {
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 4px;
  flex-shrink: 0;
}

.StrategyType.beginner {
  background: #e3f2fd;
  color: #2196f3;
}

.StrategyType.advanced {
  background: #fce4ec;
  color: #e91e63;
}

.StrategyType.boss {
  background: #ffebee;
  color: #f44336;
}

.StrategyType.equipment {
  background: #fff3e0;
  color: #ff9800;
}

.StrategyType.team {
  background: #e8f5e9;
  color: #4caf50;
}

.StrategyExcerpt {
  margin: 8px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.StrategyMeta {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #999;
  gap: 12px;
}

.StrategyAuthor {
  color: #666;
}

.StrategyStats {
  display: flex;
  gap: 16px;
  margin-left: auto;
}

.UserReviews-Section {
  margin-top: 16px;
}

.SectionHeader {
  padding: 16px 20px;
  border-bottom: 1px solid #eef0f1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.SectionTitle {
  margin: 0;
  font-size: 18px;
  color: #404040;
  font-weight: 600;
}

.ReviewStats {
  margin-top: 16px;
}

.RatingDistribution {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 300px;
}

.RatingBar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.RatingLabel {
  width: 40px;
  font-size: 12px;
  color: #666;
}

.RatingBarContainer {
  flex: 1;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.RatingBarFill {
  height: 100%;
  background: linear-gradient(90deg, #ffc107, #ff9800);
  border-radius: 4px;
  transition: width 0.3s;
}

.RatingCount {
  width: 60px;
  text-align: right;
  font-size: 12px;
  color: #999;
}

.ReviewList {
  padding: 0;
}

.ReviewItem {
  padding: 20px;
  border-bottom: 1px solid #f5f6f8;
}

.ReviewHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.ReviewUser {
  display: flex;
  align-items: center;
  gap: 12px;
}

.UserAvatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.UserInfo {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.UserName {
  font-size: 14px;
  color: #404040;
  font-weight: 500;
}

.UserRating {
  display: flex;
  align-items: center;
}

.UserRating .Stars {
  display: flex;
  gap: 1px;
}

.UserRating .Star {
  width: 14px;
  height: 14px;
}

.ReviewTime {
  font-size: 12px;
  color: #999;
}

.ReviewContent {
  margin-bottom: 12px;
}

.ReviewText {
  margin: 0;
  font-size: 14px;
  color: #404040;
  line-height: 1.6;
}

.ReviewImages {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.ReviewImage {
  width: 80px;
  height: 80px;
  border-radius: 4px;
  overflow: hidden;
}

.ReviewImage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ReviewActions {
  display: flex;
  gap: 16px;
}

.ActionBtn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: transparent;
  border: 1px solid #e6e7eb;
  border-radius: 16px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.ActionBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.ActionIcon {
  width: 14px;
  height: 14px;
  opacity: 0.6;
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

.InfoItem {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f5f6f8;
}

.InfoLabel {
  font-size: 13px;
  color: #999;
}

.InfoValue {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
}

.HotStrategyList {
  padding: 10px 0;
}

.HotStrategyItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.HotStrategyItem:hover {
  background: #fafbfc;
}

.HotStrategyRank {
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

.HotStrategyRank.hot-rank-1,
.HotStrategyRank.hot-rank-2,
.HotStrategyRank.hot-rank-3 {
  color: #fff;
}

.HotStrategyRank.hot-rank-1 {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
}

.HotStrategyRank.hot-rank-2 {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.HotStrategyRank.hot-rank-3 {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
}

.HotStrategyTitle {
  flex: 1;
  font-size: 13px;
  color: #404040;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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

.ActiveUserItem .UserAvatar {
  width: 36px;
  height: 36px;
  margin-right: 10px;
}

.ActiveUserItem .UserInfo {
  flex: 1;
}

.ActiveUserItem .UserName {
  font-size: 13px;
}

.ActiveUserItem .UserPosts {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.RatingModal,
.CreateTopicModal,
.CreateStrategyModal {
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

.RatingSelectSection {
  margin-bottom: 20px;
}

.StarRating {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
}

.RatingStar {
  display: inline-block;
  width: 32px;
  height: 32px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%23ddd' stroke='%23ddd' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
  cursor: pointer;
  transition: transform 0.2s;
}

.RatingStar:hover {
  transform: scale(1.1);
}

.RatingStar.active,
.RatingStar.hover {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.RatingText {
  font-size: 14px;
  color: #666;
  margin-left: 8px;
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

.ImageUploadArea {
  border: 2px dashed #e6e7eb;
  border-radius: 8px;
  padding: 32px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.ImageUploadArea:hover {
  border-color: #00aaff;
  background: #f8fbff;
}

.UploadPlaceholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.UploadIcon {
  display: inline-block;
  width: 40px;
  height: 40px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='17 8 12 3 7 8'/%3E%3Cline x1='12' y1='3' x2='12' y2='15'/%3E%3C/svg%3E") no-repeat center;
  opacity: 0.6;
}

.UploadText {
  font-size: 13px;
  color: #999;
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