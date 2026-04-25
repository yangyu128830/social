<template>
  <div id="CommunityActivities" class="CommunityActivities">
    <div class="ActivityBannerCarousel">
      <div class="CarouselWrapper" ref="carouselWrapper">
        <div
          class="CarouselSlide"
          v-for="(banner, index) in carouselBanners"
          :key="index"
          :style="{ transform: `translateX(${(index - currentSlide) * 100}%)` }"
        >
          <div class="BannerOverlay">
            <div class="BannerContent">
              <h2 class="BannerTitle">{{ banner.title }}</h2>
              <p class="BannerSubtitle">{{ banner.subtitle }}</p>
              <div class="BannerTags">
                <span class="BannerTag" v-for="(tag, tIndex) in banner.tags" :key="tIndex">{{ tag }}</span>
              </div>
              <button class="BannerActionBtn" @click="onBannerClick(banner)">
                {{ banner.actionText }}
              </button>
            </div>
            <img class="BannerImage" :src="banner.image" :alt="banner.title" />
          </div>
        </div>
      </div>

      <div class="CarouselControls">
        <button class="CarouselArrow PrevArrow" @click="prevSlide">
          <span class="ArrowIcon"></span>
        </button>
        <button class="CarouselArrow NextArrow" @click="nextSlide">
          <span class="ArrowIcon"></span>
        </button>
      </div>

      <div class="CarouselIndicators">
        <button
          class="IndicatorDot"
          :class="{ active: index === currentSlide }"
          v-for="(banner, index) in carouselBanners"
          :key="index"
          @click="goToSlide(index)"
        ></button>
      </div>
    </div>

    <div class="Activities-Header bgWhite">
      <div class="HeaderContent">
        <h1 class="PageTitle">社区活动中心</h1>
        <p class="PageSubtitle">参与游戏比赛，完成任务，赢取丰厚奖励！</p>
      </div>
    </div>

    <div class="Activities-Main clearfix">
      <div class="MainContent fl">
        <div class="TournamentSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="SectionIcon TournamentIcon"></span>
              游戏比赛活动
            </h3>
            <div class="TournamentFilters">
              <button
                class="FilterBtn"
                :class="{ active: selectedGameFilter === 'all' }"
                @click="filterTournaments('all')"
              >
                全部游戏
              </button>
              <button
                class="FilterBtn"
                :class="{ active: selectedGameFilter === '原神' }"
                @click="filterTournaments('原神')"
              >
                原神
              </button>
              <button
                class="FilterBtn"
                :class="{ active: selectedGameFilter === '王者荣耀' }"
                @click="filterTournaments('王者荣耀')"
              >
                王者荣耀
              </button>
              <button
                class="FilterBtn"
                :class="{ active: selectedGameFilter === '和平精英' }"
                @click="filterTournaments('和平精英')"
              >
                和平精英
              </button>
            </div>
          </div>

          <div class="TournamentList">
            <div
              class="TournamentCard"
              v-for="tournament in filteredTournaments"
              :key="tournament.id"
            >
              <div class="TournamentCover">
                <img :src="tournament.cover" :alt="tournament.name" />
                <div class="TournamentStatus" :class="tournament.status">
                  {{ getStatusText(tournament.status) }}
                </div>
              </div>
              <div class="TournamentInfo">
                <div class="TournamentHeader">
                  <h4 class="TournamentName">{{ tournament.name }}</h4>
                  <span class="GameTag">{{ tournament.game }}</span>
                </div>
                <p class="TournamentDesc">{{ tournament.description }}</p>
                <div class="TournamentMeta">
                  <div class="MetaItem">
                    <span class="MetaIcon DateIcon"></span>
                    <span class="MetaText">{{ tournament.startDate }} - {{ tournament.endDate }}</span>
                  </div>
                  <div class="MetaItem">
                    <span class="MetaIcon PlayersIcon"></span>
                    <span class="MetaText">已报名 {{ tournament.registeredPlayers }}/{{ tournament.maxPlayers }}</span>
                  </div>
                  <div class="MetaItem">
                    <span class="MetaIcon PrizeIcon"></span>
                    <span class="MetaText PrizeAmount">{{ tournament.prize }}</span>
                  </div>
                </div>
                <div class="TournamentActions">
                  <button
                    class="ActionBtn DetailBtn"
                    @click="viewTournamentDetail(tournament)"
                  >
                    查看详情
                  </button>
                  <button
                    class="ActionBtn RegisterBtn"
                    :class="{ disabled: tournament.status === 'ended' || tournament.registeredPlayers >= tournament.maxPlayers }"
                    @click="showRegisterModal(tournament)"
                    :disabled="tournament.status === 'ended' || tournament.registeredPlayers >= tournament.maxPlayers"
                  >
                    立即报名
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="TournamentEmpty" v-if="filteredTournaments.length === 0">
            <p>暂无相关比赛活动</p>
          </div>
        </div>

        <div class="TasksSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="SectionIcon TaskIcon"></span>
              任务领取板块
            </h3>
            <div class="TaskTabs">
              <button
                class="TabBtn"
                :class="{ active: selectedTaskType === 'all' }"
                @click="switchTaskType('all')"
              >
                全部任务
              </button>
              <button
                class="TabBtn"
                :class="{ active: selectedTaskType === 'daily' }"
                @click="switchTaskType('daily')"
              >
                每日任务
              </button>
              <button
                class="TabBtn"
                :class="{ active: selectedTaskType === 'weekly' }"
                @click="switchTaskType('weekly')"
              >
                每周任务
              </button>
              <button
                class="TabBtn"
                :class="{ active: selectedTaskType === 'activity' }"
                @click="switchTaskType('activity')"
              >
                活动任务
              </button>
            </div>
          </div>

          <div class="TasksList">
            <div
              class="TaskCard"
              v-for="task in filteredTasks"
              :key="task.id"
              :class="{ completed: task.status === 'completed', claimed: task.status === 'claimed' }"
            >
              <div class="TaskHeader">
                <h4 class="TaskName">{{ task.name }}</h4>
                <span class="TaskType">{{ getTaskTypeText(task.type) }}</span>
              </div>
              <p class="TaskDesc">{{ task.description }}</p>
              <div class="TaskProgress" v-if="task.progress !== undefined">
                <div class="ProgressBar">
                  <div class="ProgressFill" :style="{ width: (task.progress / task.target) * 100 + '%' }"></div>
                </div>
                <span class="ProgressText">{{ task.progress }}/{{ task.target }}</span>
              </div>
              <div class="TaskRewards">
                <span class="RewardsLabel">奖励：</span>
                <div class="RewardsList">
                  <div class="RewardItem" v-for="(reward, idx) in task.rewards" :key="idx">
                    <span class="RewardIcon" :class="reward.type"></span>
                    <span class="RewardText">{{ reward.value }}</span>
                  </div>
                </div>
              </div>
              <div class="TaskActions">
                <button
                  class="ActionBtn ClaimBtn"
                  v-if="task.status === 'completed'"
                  @click="claimTaskReward(task)"
                >
                  领取奖励
                </button>
                <button
                  class="ActionBtn AcceptedBtn"
                  v-else-if="task.status === 'claimed'"
                  disabled
                >
                  已领取
                </button>
                <button
                  class="ActionBtn AcceptBtn"
                  v-else
                  @click="acceptTask(task)"
                >
                  接受任务
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="ReviewsSection bgWhite">
          <div class="SectionHeader">
            <h3 class="SectionTitle">
              <span class="SectionIcon ReviewIcon"></span>
              活动评分与评论
            </h3>
            <div class="SectionStats">
              <div class="AverageRating">
                <span class="RatingValue">{{ averageRating.toFixed(1) }}</span>
                <div class="Stars">
                  <span
                    class="Star"
                    :class="{ filled: i <= Math.floor(averageRating) }"
                    v-for="i in 5"
                    :key="i"
                  ></span>
                </div>
                <span class="RatingCount">({{ reviews.length }} 条评价)</span>
              </div>
            </div>
          </div>

          <div class="WriteReviewSection">
            <h4 class="WriteTitle">发表您的评价</h4>
            <div class="RatingInput">
              <span class="RatingLabel">评分：</span>
              <div class="StarRating">
                <span
                  class="Star"
                  :class="{ filled: i <= userRating, hover: i <= hoverRating }"
                  v-for="i in 5"
                  :key="i"
                  @mouseenter="hoverRating = i"
                  @mouseleave="hoverRating = 0"
                  @click="userRating = i"
                ></span>
              </div>
            </div>
            <textarea
              class="ReviewTextarea"
              v-model="newReviewContent"
              placeholder="分享您的活动体验和建议..."
              rows="4"
            ></textarea>
            <div class="ReviewActions">
              <button
                class="SubmitReviewBtn"
                @click="submitReview"
                :disabled="!newReviewContent.trim() || userRating === 0"
              >
                发表评价
              </button>
            </div>
          </div>

          <div class="ReviewsList">
            <div class="ReviewItem" v-for="review in reviews" :key="review.id">
              <div class="ReviewHeader">
                <img class="UserAvatar" :src="review.userAvatar" :alt="review.userName" />
                <div class="UserInfo">
                  <span class="UserName">{{ review.userName }}</span>
                  <div class="UserRating">
                    <div class="Stars">
                      <span
                        class="Star"
                        :class="{ filled: i <= review.rating }"
                        v-for="i in 5"
                        :key="i"
                      ></span>
                    </div>
                    <span class="ReviewDate">{{ review.createdAt }}</span>
                  </div>
                </div>
              </div>
              <p class="ReviewContent">{{ review.content }}</p>
              <div class="ReviewActions">
                <button class="ReviewActionBtn" @click="likeReview(review)">
                  <span class="ActionIcon LikeIcon"></span>
                  <span>{{ review.likeCount }}</span>
                </button>
                <button class="ReviewActionBtn" @click="toggleReplySection(review)">
                  <span class="ActionIcon ReplyIcon"></span>
                  <span>回复 ({{ review.replies.length }})</span>
                </button>
              </div>
              <div class="ReplySection" v-if="review.showReplySection">
                <div class="ReplyInputArea">
                  <textarea
                    class="ReplyTextarea"
                    v-model="review.replyContent"
                    placeholder="写下您的回复..."
                    rows="2"
                  ></textarea>
                  <button
                    class="SubmitReplyBtn"
                    @click="submitReply(review)"
                    :disabled="!review.replyContent.trim()"
                  >
                    回复
                  </button>
                </div>
                <div class="RepliesList">
                  <div class="ReplyItem" v-for="(reply, idx) in review.replies" :key="idx">
                    <img class="ReplyUserAvatar" :src="reply.userAvatar" :alt="reply.userName" />
                    <div class="ReplyContent">
                      <span class="ReplyUserName">{{ reply.userName }}</span>
                      <span class="ReplyText">{{ reply.content }}</span>
                      <span class="ReplyDate">{{ reply.createdAt }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Sidebar fr">
        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">我的活动</h4>
          </div>
          <div class="MyActivitiesList">
            <div class="MyActivityItem" v-for="activity in myActivities" :key="activity.id" @click="showMyActivityDetail(activity)">
              <div class="ActivityIcon" :class="activity.type"></div>
              <div class="ActivityInfo">
                <span class="ActivityName">{{ activity.name }}</span>
                <span class="ActivityStatus" :class="activity.status">{{ getStatusText(activity.status) }}</span>
              </div>
            </div>
          </div>
          <div class="NoActivities" v-if="myActivities.length === 0">
            <p>您还没有参与任何活动</p>
            <p class="HintText">快去报名参加吧！</p>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">我的奖励</h4>
          </div>
          <div class="MyRewardsSummary">
            <div class="RewardSummaryItem" @click="showMyRewardsModal">
              <span class="SummaryIcon CashIcon"></span>
              <div class="SummaryInfo">
                <span class="SummaryLabel">现金红包</span>
                <span class="SummaryValue">¥ {{ myRewards.cash }}</span>
              </div>
            </div>
            <div class="RewardSummaryItem" @click="showMyRewardsModal">
              <span class="SummaryIcon CoinsIcon"></span>
              <div class="SummaryInfo">
                <span class="SummaryLabel">游戏金币</span>
                <span class="SummaryValue">{{ myRewards.coins }} 金币</span>
              </div>
            </div>
            <div class="RewardSummaryItem" @click="showMyRewardsModal">
              <span class="SummaryIcon ItemsIcon"></span>
              <div class="SummaryInfo">
                <span class="SummaryLabel">游戏装备</span>
                <span class="SummaryValue">{{ myRewards.items }} 件</span>
              </div>
            </div>
          </div>
        </div>

        <div class="SidebarModule bgWhite">
          <div class="ModuleHeader">
            <h4 class="ModuleTitle">热门活动</h4>
          </div>
          <div class="HotActivitiesList">
            <div
              class="HotActivityItem"
              v-for="(activity, index) in hotActivities"
              :key="activity.id"
              @click="viewTournamentDetail(activity)"
            >
              <span class="HotRank" :class="'hot-rank-' + (index + 1)">{{ index + 1 }}</span>
              <div class="HotActivityInfo">
                <span class="HotActivityName">{{ activity.name }}</span>
                <span class="HotActivityPrize">{{ activity.prize }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="RegisterModal" v-if="isShowRegisterModal">
      <div class="ModalOverlay" @click="hideRegisterModal"></div>
      <div class="ModalContent">
        <div class="ModalHeader">
          <h3 class="ModalTitle">活动报名</h3>
          <button class="ModalClose" @click="hideRegisterModal"></button>
        </div>
        <div class="ModalBody">
          <div class="ActivityInfoBox">
            <img class="ActivityCover" :src="selectedTournament.cover" :alt="selectedTournament.name" />
            <div class="ActivityInfo">
              <h4 class="ActivityName">{{ selectedTournament.name }}</h4>
              <p class="ActivityGame">{{ selectedTournament.game }}</p>
              <p class="ActivityTime">{{ selectedTournament.startDate }} - {{ selectedTournament.endDate }}</p>
            </div>
          </div>

          <div class="RegisterForm">
            <h4 class="FormTitle">填写报名信息</h4>

            <div class="FormItem">
              <label class="FormLabel">真实姓名 <span class="Required">*</span></label>
              <input
                type="text"
                class="FormInput"
                v-model="registerForm.realName"
                placeholder="请输入真实姓名"
              />
            </div>

            <div class="FormItem">
              <label class="FormLabel">联系电话 <span class="Required">*</span></label>
              <input
                type="tel"
                class="FormInput"
                v-model="registerForm.phone"
                placeholder="请输入联系电话"
                maxlength="11"
              />
            </div>

            <div class="FormItem">
              <label class="FormLabel">游戏ID/昵称 <span class="Required">*</span></label>
              <input
                type="text"
                class="FormInput"
                v-model="registerForm.gameId"
                placeholder="请输入游戏内ID或昵称"
              />
            </div>

            <div class="FormItem">
              <label class="FormLabel">所在大区 <span class="Required">*</span></label>
              <select class="FormSelect" v-model="registerForm.server">
                <option value="">请选择所在大区</option>
                <option value="q1">QQ一区</option>
                <option value="q2">QQ二区</option>
                <option value="w1">微信一区</option>
                <option value="w2">微信二区</option>
                <option value="other">其他</option>
              </select>
            </div>

            <div class="FormItem">
              <label class="FormLabel">队伍名称</label>
              <input
                type="text"
                class="FormInput"
                v-model="registerForm.teamName"
                placeholder="如有队伍请填写队伍名称（选填）"
              />
            </div>

            <div class="FormItem">
              <label class="FormLabel">备注信息</label>
              <textarea
                class="FormTextarea"
                v-model="registerForm.remarks"
                placeholder="其他需要说明的信息（选填）"
                rows="3"
              ></textarea>
            </div>

            <div class="FormItem AgreementItem">
              <label class="CheckboxLabel">
                <input
                  type="checkbox"
                  v-model="registerForm.agreed"
                />
                <span>我已阅读并同意《活动参赛须知》和《用户协议》</span>
              </label>
            </div>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideRegisterModal">取消</button>
          <button class="SubmitBtn" @click="submitRegistration" :disabled="!canSubmitRegistration">
            提交报名
          </button>
        </div>
      </div>
    </div>

    <div class="DetailModal" v-if="isShowDetailModal">
      <div class="ModalOverlay" @click="hideDetailModal"></div>
      <div class="ModalContent LargeModal">
        <div class="ModalHeader">
          <h3 class="ModalTitle">活动详情</h3>
          <button class="ModalClose" @click="hideDetailModal"></button>
        </div>
        <div class="ModalBody DetailBody">
          <div class="DetailHeader">
            <img class="DetailCover" :src="selectedTournament.cover" :alt="selectedTournament.name" />
            <div class="DetailInfo">
              <h2 class="DetailName">{{ selectedTournament.name }}</h2>
              <div class="DetailMeta">
                <span class="DetailTag GameTag">{{ selectedTournament.game }}</span>
                <span class="DetailStatus" :class="selectedTournament.status">
                  {{ getStatusText(selectedTournament.status) }}
                </span>
              </div>
              <div class="DetailStats">
                <div class="DetailStat">
                  <span class="StatLabel">比赛时间</span>
                  <span class="StatValue">{{ selectedTournament.startDate }} - {{ selectedTournament.endDate }}</span>
                </div>
                <div class="DetailStat">
                  <span class="StatLabel">报名人数</span>
                  <span class="StatValue">{{ selectedTournament.registeredPlayers }}/{{ selectedTournament.maxPlayers }}</span>
                </div>
                <div class="DetailStat">
                  <span class="StatLabel">总奖池</span>
                  <span class="StatValue PrizeAmount">{{ selectedTournament.prize }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="DetailContent">
            <div class="ContentSection">
              <h4 class="SectionTitle">活动介绍</h4>
              <p class="ContentText">{{ selectedTournament.description }}</p>
            </div>

            <div class="ContentSection">
              <h4 class="SectionTitle">比赛规则</h4>
              <ul class="RuleList">
                <li>参赛选手需使用自己的游戏账号进行比赛</li>
                <li>比赛采用单败淘汰赛制，每局比赛为BO3</li>
                <li>参赛选手需在比赛开始前30分钟进入指定比赛房间</li>
                <li>禁止使用任何外挂或作弊软件，一经查实取消参赛资格</li>
                <li>比赛过程中如遇网络问题，请及时联系裁判</li>
                <li>最终解释权归活动主办方所有</li>
              </ul>
            </div>

            <div class="ContentSection">
              <h4 class="SectionTitle">奖励设置</h4>
              <div class="PrizeList">
                <div class="PrizeItem">
                  <span class="PrizeRank">冠军</span>
                  <span class="PrizeReward">¥ 10,000 现金 + 限定皮肤</span>
                </div>
                <div class="PrizeItem">
                  <span class="PrizeRank">亚军</span>
                  <span class="PrizeReward">¥ 5,000 现金 + 史诗皮肤</span>
                </div>
                <div class="PrizeItem">
                  <span class="PrizeRank">季军</span>
                  <span class="PrizeReward">¥ 2,000 现金 + 稀有皮肤</span>
                </div>
                <div class="PrizeItem">
                  <span class="PrizeRank">参与奖</span>
                  <span class="PrizeReward">游戏道具礼包</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideDetailModal">关闭</button>
          <button
            class="SubmitBtn"
            @click="showRegisterModal(selectedTournament)"
            :disabled="!selectedTournament || selectedTournament.status === 'ended' || selectedTournament.registeredPlayers >= selectedTournament.maxPlayers"
          >
            立即报名
          </button>
        </div>
      </div>
    </div>

    <div class="MyActivityModal" v-if="isShowMyActivityModal">
      <div class="ModalOverlay" @click="hideMyActivityModal"></div>
      <div class="ModalContent LargeModal">
        <div class="ModalHeader">
          <h3 class="ModalTitle">我的活动详情</h3>
          <button class="ModalClose" @click="hideMyActivityModal"></button>
        </div>
        <div class="ModalBody">
          <div class="ActivityInfoBox" v-if="selectedMyActivity">
            <img class="ActivityCover" :src="selectedMyActivityTournament.cover" :alt="selectedMyActivityTournament.name" />
            <div class="ActivityInfo">
              <h4 class="ActivityName">{{ selectedMyActivityTournament.name }}</h4>
              <p class="ActivityGame">{{ selectedMyActivityTournament.game }}</p>
              <p class="ActivityTime">{{ selectedMyActivityTournament.startDate }} - {{ selectedMyActivityTournament.endDate }}</p>
              <span class="DetailStatus" :class="selectedMyActivityTournament.status">
                {{ getStatusText(selectedMyActivityTournament.status) }}
              </span>
            </div>
          </div>

          <div class="TabSection">
            <div class="TabButtons">
              <button
                class="TabBtn"
                :class="{ active: myActivityTab === 'basic' }"
                @click="myActivityTab = 'basic'"
              >
                基础信息
              </button>
              <button
                class="TabBtn"
                :class="{ active: myActivityTab === 'registration' }"
                @click="myActivityTab = 'registration'"
              >
                报名信息
              </button>
            </div>

            <div class="TabContent" v-if="myActivityTab === 'basic'">
              <div class="BasicInfoSection">
                <h4 class="SectionTitle">活动介绍</h4>
                <p class="ContentText">{{ selectedMyActivityTournament.description }}</p>
              </div>

              <div class="BasicInfoSection">
                <h4 class="SectionTitle">比赛规则</h4>
                <ul class="RuleList">
                  <li>参赛选手需使用自己的游戏账号进行比赛</li>
                  <li>比赛采用单败淘汰赛制，每局比赛为BO3</li>
                  <li>参赛选手需在比赛开始前30分钟进入指定比赛房间</li>
                  <li>禁止使用任何外挂或作弊软件，一经查实取消参赛资格</li>
                  <li>比赛过程中如遇网络问题，请及时联系裁判</li>
                  <li>最终解释权归活动主办方所有</li>
                </ul>
              </div>

              <div class="BasicInfoSection">
                <h4 class="SectionTitle">奖励设置</h4>
                <div class="PrizeList">
                  <div class="PrizeItem">
                    <span class="PrizeRank">冠军</span>
                    <span class="PrizeReward">¥ 10,000 现金 + 限定皮肤</span>
                  </div>
                  <div class="PrizeItem">
                    <span class="PrizeRank">亚军</span>
                    <span class="PrizeReward">¥ 5,000 现金 + 史诗皮肤</span>
                  </div>
                  <div class="PrizeItem">
                    <span class="PrizeRank">季军</span>
                    <span class="PrizeReward">¥ 2,000 现金 + 稀有皮肤</span>
                  </div>
                  <div class="PrizeItem">
                    <span class="PrizeRank">参与奖</span>
                    <span class="PrizeReward">游戏道具礼包</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="TabContent" v-if="myActivityTab === 'registration'">
              <div class="RegisterForm">
                <h4 class="FormTitle">报名信息
                  <span class="EditHint" v-if="!isEditingRegistration" @click="startEditRegistration">（点击修改）</span>
                  <span class="EditHint editing" v-else>（编辑中）</span>
                </h4>

                <div class="FormItem">
                  <label class="FormLabel">真实姓名 <span class="Required">*</span></label>
                  <input
                    type="text"
                    class="FormInput"
                    v-model="myRegistrationForm.realName"
                    placeholder="请输入真实姓名"
                    :disabled="!isEditingRegistration"
                  />
                </div>

                <div class="FormItem">
                  <label class="FormLabel">联系电话 <span class="Required">*</span></label>
                  <input
                    type="tel"
                    class="FormInput"
                    v-model="myRegistrationForm.phone"
                    placeholder="请输入联系电话"
                    maxlength="11"
                    :disabled="!isEditingRegistration"
                  />
                </div>

                <div class="FormItem">
                  <label class="FormLabel">游戏ID/昵称 <span class="Required">*</span></label>
                  <input
                    type="text"
                    class="FormInput"
                    v-model="myRegistrationForm.gameId"
                    placeholder="请输入游戏内ID或昵称"
                    :disabled="!isEditingRegistration"
                  />
                </div>

                <div class="FormItem">
                  <label class="FormLabel">所在大区 <span class="Required">*</span></label>
                  <select class="FormSelect" v-model="myRegistrationForm.server" :disabled="!isEditingRegistration">
                    <option value="">请选择所在大区</option>
                    <option value="q1">QQ一区</option>
                    <option value="q2">QQ二区</option>
                    <option value="w1">微信一区</option>
                    <option value="w2">微信二区</option>
                    <option value="other">其他</option>
                  </select>
                </div>

                <div class="FormItem">
                  <label class="FormLabel">队伍名称</label>
                  <input
                    type="text"
                    class="FormInput"
                    v-model="myRegistrationForm.teamName"
                    placeholder="如有队伍请填写队伍名称（选填）"
                    :disabled="!isEditingRegistration"
                  />
                </div>

                <div class="FormItem">
                  <label class="FormLabel">备注信息</label>
                  <textarea
                    class="FormTextarea"
                    v-model="myRegistrationForm.remarks"
                    placeholder="其他需要说明的信息（选填）"
                    rows="3"
                    :disabled="!isEditingRegistration"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideMyActivityModal" v-if="!isEditingRegistration">关闭</button>
          <button class="CancelBtn" @click="cancelEditRegistration" v-else>取消</button>
          <button
            class="SubmitBtn"
            @click="saveRegistrationChanges"
            v-if="isEditingRegistration"
            :disabled="!canSaveRegistration"
          >
            保存修改
          </button>
          <button
            class="SubmitBtn DangerBtn"
            @click="showCancelConfirm"
            v-if="myActivityTab === 'registration' && !isEditingRegistration && selectedMyActivityTournament.status !== 'ended'"
          >
            取消报名
          </button>
        </div>
      </div>
    </div>

    <div class="ConfirmModal" v-if="isShowCancelConfirm">
      <div class="ModalOverlay" @click="hideCancelConfirm"></div>
      <div class="ModalContent SmallModal">
        <div class="ModalHeader">
          <h3 class="ModalTitle">确认取消报名</h3>
          <button class="ModalClose" @click="hideCancelConfirm"></button>
        </div>
        <div class="ModalBody">
          <p class="ConfirmText">确定要取消报名"{{ selectedMyActivityTournament.name }}"吗？</p>
          <p class="ConfirmHint">取消后将无法恢复，您需要重新报名才能参与活动。</p>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideCancelConfirm">再想想</button>
          <button class="SubmitBtn DangerBtn" @click="confirmCancelRegistration">确定取消</button>
        </div>
      </div>
    </div>

    <div class="MyRewardsModal" v-if="isShowMyRewardsModal">
      <div class="ModalOverlay" @click="hideMyRewardsModal"></div>
      <div class="ModalContent LargeModal RewardsModal">
        <div class="ModalHeader">
          <h3 class="ModalTitle">我的奖励</h3>
          <button class="ModalClose" @click="hideMyRewardsModal"></button>
        </div>
        <div class="ModalBody RewardsBody">
          <div class="RewardsHeader">
            <div class="RewardsSummary">
              <div class="RewardCard CashCard">
                <div class="RewardCardIcon CashIconLarge"></div>
                <div class="RewardCardInfo">
                  <span class="RewardCardLabel">现金红包</span>
                  <span class="RewardCardValue">¥ {{ myRewards.cash }}</span>
                </div>
              </div>
              <div class="RewardCard CoinsCard">
                <div class="RewardCardIcon CoinsIconLarge"></div>
                <div class="RewardCardInfo">
                  <span class="RewardCardLabel">游戏金币</span>
                  <span class="RewardCardValue">{{ myRewards.coins }} 金币</span>
                </div>
              </div>
              <div class="RewardCard ItemsCard">
                <div class="RewardCardIcon ItemsIconLarge"></div>
                <div class="RewardCardInfo">
                  <span class="RewardCardLabel">游戏装备</span>
                  <span class="RewardCardValue">{{ myRewards.items }} 件</span>
                </div>
              </div>
            </div>
          </div>

          <div class="RewardsTabs">
            <button
              class="RewardsTabBtn"
              :class="{ active: myRewardsTab === 'cash' }"
              @click="myRewardsTab = 'cash'"
            >
              现金红包
            </button>
            <button
              class="RewardsTabBtn"
              :class="{ active: myRewardsTab === 'coins' }"
              @click="myRewardsTab = 'coins'"
            >
              游戏金币
            </button>
            <button
              class="RewardsTabBtn"
              :class="{ active: myRewardsTab === 'items' }"
              @click="myRewardsTab = 'items'"
            >
              游戏装备
            </button>
          </div>

          <div class="RewardsContent">
            <div class="CashSection" v-if="myRewardsTab === 'cash'">
              <div class="CashActions">
                <button class="ActionBtn PrimaryBtn" @click="showWithdrawModal">
                  <span class="BtnIcon WithdrawIcon"></span>
                  立即提现
                </button>
              </div>

              <div class="CashRecords">
                <h4 class="SectionSubtitle">交易记录</h4>
                <div class="RecordsList">
                  <div class="RecordItem" v-for="(record, index) in cashTransactions" :key="index">
                    <div class="RecordIcon" :class="record.type === 'income' ? 'IncomeIcon' : 'ExpenseIcon'"></div>
                    <div class="RecordInfo">
                      <span class="RecordTitle">{{ record.title }}</span>
                      <span class="RecordTime">{{ record.time }}</span>
                    </div>
                    <div class="RecordAmount" :class="record.type === 'income' ? 'income' : 'expense'">
                      {{ record.type === 'income' ? '+' : '-' }}¥ {{ record.amount }}
                    </div>
                  </div>
                </div>
                <div class="NoRecords" v-if="cashTransactions.length === 0">
                  <p>暂无交易记录</p>
                </div>
              </div>
            </div>

            <div class="CoinsSection" v-if="myRewardsTab === 'coins'">
              <div class="ExchangeInfo">
                <div class="ExchangeRate">
                  <span class="RateText">兑换比例：</span>
                  <span class="RateValue">100 金币 = ¥ 1</span>
                </div>
                <div class="CurrentCoins">
                  <span class="CoinsText">当前金币：</span>
                  <span class="CoinsValue">{{ myRewards.coins }} 金币</span>
                  <span class="CoinsEquivalent">（≈ ¥ {{ (myRewards.coins / 100).toFixed(2) }}）</span>
                </div>
              </div>

              <div class="ExchangeOptions">
                <h4 class="SectionSubtitle">选择兑换方式</h4>
                <div class="ExchangeTypeList">
                  <div
                    class="ExchangeTypeItem"
                    :class="{ selected: exchangeType === 'qcoin' }"
                    @click="exchangeType = 'qcoin'"
                  >
                    <div class="ExchangeTypeIcon QCoinIcon"></div>
                    <div class="ExchangeTypeInfo">
                      <span class="ExchangeTypeName">Q币</span>
                      <span class="ExchangeTypeDesc">100金币 = 1Q币</span>
                    </div>
                    <div class="ExchangeTypeCheck" :class="{ checked: exchangeType === 'qcoin' }"></div>
                  </div>
                  <div
                    class="ExchangeTypeItem"
                    :class="{ selected: exchangeType === 'cash' }"
                    @click="exchangeType = 'cash'"
                  >
                    <div class="ExchangeTypeIcon CashExchangeIcon"></div>
                    <div class="ExchangeTypeInfo">
                      <span class="ExchangeTypeName">现金红包</span>
                      <span class="ExchangeTypeDesc">100金币 = ¥1</span>
                    </div>
                    <div class="ExchangeTypeCheck" :class="{ checked: exchangeType === 'cash' }"></div>
                  </div>
                </div>

                <div class="ExchangeAmount">
                  <h4 class="SectionSubtitle">兑换数量</h4>
                  <div class="AmountInputWrapper">
                    <input
                      type="number"
                      class="AmountInput"
                      v-model.number="exchangeAmount"
                      placeholder="请输入金币数量"
                      min="100"
                      :max="myRewards.coins"
                    />
                    <span class="AmountUnit">金币</span>
                  </div>
                  <div class="QuickAmounts">
                    <button
                      class="QuickAmountBtn"
                      @click="exchangeAmount = Math.min(100, myRewards.coins)"
                    >100</button>
                    <button
                      class="QuickAmountBtn"
                      @click="exchangeAmount = Math.min(500, myRewards.coins)"
                    >500</button>
                    <button
                      class="QuickAmountBtn"
                      @click="exchangeAmount = Math.min(1000, myRewards.coins)"
                    >1000</button>
                    <button
                      class="QuickAmountBtn"
                      @click="exchangeAmount = myRewards.coins"
                    >全部</button>
                  </div>
                  <div class="ExchangePreview" v-if="exchangeAmount > 0">
                    <span class="PreviewLabel">预计获得：</span>
                    <span class="PreviewValue">
                      {{ exchangeType === 'qcoin' ? (exchangeAmount / 100).toFixed(0) + ' Q币' : '¥ ' + (exchangeAmount / 100).toFixed(2) }}
                    </span>
                  </div>
                </div>

                <div class="ExchangeActions">
                  <button
                    class="ActionBtn PrimaryBtn ExchangeBtn"
                    @click="submitExchange"
                    :disabled="!canExchange"
                  >
                    确认兑换
                  </button>
                </div>
              </div>
            </div>

            <div class="ItemsSection" v-if="myRewardsTab === 'items'">
              <div class="ItemsHeader">
                <h4 class="SectionSubtitle">装备兑换码</h4>
                <span class="ItemsCount">共 {{ equipmentCodes.length }} 个兑换码</span>
              </div>
              <div class="ItemsList">
                <div class="ItemCard" v-for="(item, index) in equipmentCodes" :key="index">
                  <div class="ItemIcon" :class="'Item-' + item.game.replace(/\s/g, '')"></div>
                  <div class="ItemInfo">
                    <h5 class="ItemName">{{ item.name }}</h5>
                    <p class="ItemGame">{{ item.game }}</p>
                    <p class="ItemValidity">有效期至：{{ item.validity }}</p>
                  </div>
                  <div class="ItemCode">
                    <span class="CodeLabel">兑换码</span>
                    <div class="CodeValueWrapper">
                      <input type="text" class="CodeValue" :value="item.code" readonly />
                      <button class="CopyBtn" @click="copyCode(item.code)">复制</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="NoItems" v-if="equipmentCodes.length === 0">
                <div class="NoItemsIcon"></div>
                <p>暂无装备兑换码</p>
                <p class="HintText">参与活动赢取游戏装备奖励！</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="WithdrawModal" v-if="isShowWithdrawModal">
      <div class="ModalOverlay" @click="hideWithdrawModal"></div>
      <div class="ModalContent WithdrawModalContent">
        <div class="ModalHeader">
          <h3 class="ModalTitle">提现</h3>
          <button class="ModalClose" @click="hideWithdrawModal"></button>
        </div>
        <div class="ModalBody">
          <div class="WithdrawInfo">
            <div class="WithdrawBalance">
              <span class="BalanceLabel">可提现金额</span>
              <span class="BalanceValue">¥ {{ myRewards.cash }}</span>
            </div>
            <div class="WithdrawTip">
              <span class="TipIcon"></span>
              <span class="TipText">最低提现金额 ¥1，提现后24小时内到账</span>
            </div>
          </div>

          <div class="WithdrawForm">
            <div class="FormItem">
              <label class="FormLabel">提现方式</label>
              <div class="WithdrawMethodList">
                <div
                  class="WithdrawMethodItem"
                  :class="{ selected: withdrawMethod === 'alipay' }"
                  @click="withdrawMethod = 'alipay'"
                >
                  <div class="MethodIcon AlipayIcon"></div>
                  <span class="MethodName">支付宝</span>
                  <div class="MethodCheck" :class="{ checked: withdrawMethod === 'alipay' }"></div>
                </div>
                <div
                  class="WithdrawMethodItem"
                  :class="{ selected: withdrawMethod === 'wechat' }"
                  @click="withdrawMethod = 'wechat'"
                >
                  <div class="MethodIcon WechatIcon"></div>
                  <span class="MethodName">微信支付</span>
                  <div class="MethodCheck" :class="{ checked: withdrawMethod === 'wechat' }"></div>
                </div>
              </div>
            </div>

            <div class="FormItem">
              <label class="FormLabel">提现金额</label>
              <div class="AmountInputWrapper WithdrawAmountWrapper">
                <span class="CurrencySymbol">¥</span>
                <input
                  type="number"
                  class="AmountInput"
                  v-model.number="withdrawAmount"
                  placeholder="0.00"
                  min="1"
                  :max="myRewards.cash"
                  step="0.01"
                />
              </div>
              <div class="QuickWithdrawAmounts">
                <button
                  class="QuickAmountBtn"
                  @click="withdrawAmount = Math.min(10, myRewards.cash)"
                >¥10</button>
                <button
                  class="QuickAmountBtn"
                  @click="withdrawAmount = Math.min(50, myRewards.cash)"
                >¥50</button>
                <button
                  class="QuickAmountBtn"
                  @click="withdrawAmount = Math.min(100, myRewards.cash)"
                >¥100</button>
                <button
                  class="QuickAmountBtn"
                  @click="withdrawAmount = myRewards.cash"
                >全部</button>
              </div>
            </div>

            <div class="FormItem">
              <label class="FormLabel">
                {{ withdrawMethod === 'alipay' ? '支付宝账号' : '微信号' }}
              </label>
              <input
                type="text"
                class="FormInput"
                v-model="withdrawAccount"
                :placeholder="withdrawMethod === 'alipay' ? '请输入支付宝账号' : '请输入微信号'"
              />
            </div>

            <div class="FormItem">
              <label class="FormLabel">真实姓名</label>
              <input
                type="text"
                class="FormInput"
                v-model="withdrawRealName"
                placeholder="请输入真实姓名"
              />
            </div>
          </div>
        </div>
        <div class="ModalFooter">
          <button class="CancelBtn" @click="hideWithdrawModal">取消</button>
          <button
            class="SubmitBtn"
            @click="submitWithdraw"
            :disabled="!canWithdraw"
          >
            确认提现
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CommunityActivities',
  data () {
    return {
      selectedGameFilter: 'all',
      selectedTaskType: 'all',
      userRating: 0,
      hoverRating: 0,
      newReviewContent: '',
      isShowRegisterModal: false,
      isShowDetailModal: false,
      isShowMyActivityModal: false,
      isShowCancelConfirm: false,
      selectedTournament: null,
      selectedMyActivity: null,
      myActivityTab: 'basic',
      isEditingRegistration: false,
      registerForm: {
        realName: '',
        phone: '',
        gameId: '',
        server: '',
        teamName: '',
        remarks: '',
        agreed: false
      },
      currentSlide: 0,
      carouselInterval: null,
      carouselBanners: [
        {
          id: 1,
          title: '王者荣耀S37赛季排位赛',
          subtitle: '新赛季冲分大赛！参与即有机会获得现金红包和稀有皮肤！',
          tags: ['进行中', '王者荣耀', '现金奖励'],
          actionText: '立即报名',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%20epic%20battle%20scene%20banner%20blue%20orange%20heroes&image_size=landscape_16_9',
          linkTo: 'tournament',
          tournamentId: 2
        },
        {
          id: 2,
          title: '和平精英新春杯',
          subtitle: '四排模式，谁将成为最终的吃鸡王者？丰厚现金奖励等你来拿！',
          tags: ['即将开始', '和平精英', '四排组队'],
          actionText: '抢先报名',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20pubg%20mobile%20battle%20royale%20military%20themed%20banner%20green%20black&image_size=landscape_16_9',
          linkTo: 'tournament',
          tournamentId: 3
        },
        {
          id: 3,
          title: '原神4.6版本深渊挑战赛',
          subtitle: '展示你的配队实力和操作技巧！赢取限定皮肤和丰厚奖励！',
          tags: ['进行中', '原神', '深渊挑战'],
          actionText: '查看详情',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20fantasy%20medieval%20magic%20banner%20purple%20gold&image_size=landscape_16_9',
          linkTo: 'tournament',
          tournamentId: 1
        }
      ],
      tournaments: [
        {
          id: 1,
          name: '原神4.6版本深渊挑战赛',
          game: '原神',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20abyss%20challenge%20banner&image_size=square_hd',
          description: '参与原神4.6版本深渊挑战，展示你的配队实力和操作技巧！使用最少的星数通关深渊12层，赢取丰厚奖励！',
          startDate: '2024-02-01',
          endDate: '2024-02-28',
          status: 'ongoing',
          registeredPlayers: 1256,
          maxPlayers: 5000,
          prize: '¥ 10,000 + 限定皮肤'
        },
        {
          id: 2,
          name: '王者荣耀S37赛季排位赛',
          game: '王者荣耀',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%20ranked%20season%20banner&image_size=square_hd',
          description: '新赛季冲分大赛！在S37赛季结束前达到最高段位，证明你的实力！参与即有机会获得现金红包和稀有皮肤！',
          startDate: '2024-01-15',
          endDate: '2024-03-15',
          status: 'ongoing',
          registeredPlayers: 3568,
          maxPlayers: 10000,
          prize: '¥ 15,000 + 传说皮肤'
        },
        {
          id: 3,
          name: '和平精英新春杯',
          game: '和平精英',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20pubg%20mobile%20spring%20festival%20cup%20banner&image_size=square_hd',
          description: '和平精英新春杯正式开赛！四排模式，谁将成为最终的吃鸡王者？丰厚现金奖励等你来拿！',
          startDate: '2024-02-10',
          endDate: '2024-02-24',
          status: 'upcoming',
          registeredPlayers: 892,
          maxPlayers: 2000,
          prize: '¥ 20,000 + 限定套装'
        },
        {
          id: 4,
          name: '原神角色养成大赛',
          game: '原神',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20genshin%20impact%20character%20building%20contest%20banner&image_size=square_hd',
          description: '展示你最得意的角色养成成果！圣遗物、武器、天赋等级全面比拼，看看谁才是真正的养成大师！',
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          status: 'ended',
          registeredPlayers: 2156,
          maxPlayers: 5000,
          prize: '¥ 5,000 + 原石大礼包'
        },
        {
          id: 5,
          name: '王者荣耀5v5水友赛',
          game: '王者荣耀',
          cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=game%20honor%20of%20kings%205v5%20friendly%20match%20banner&image_size=square_hd',
          description: '每周六晚8点，水友赛准时开战！自由组队，快乐竞技，输赢不重要，开心最重要！参与即可获得奖励！',
          startDate: '2024-02-03',
          endDate: '2024-02-25',
          status: 'ongoing',
          registeredPlayers: 456,
          maxPlayers: 1000,
          prize: '皮肤碎片 + 钻石礼包'
        }
      ],
      tasks: [
        {
          id: 1,
          name: '每日登录签到',
          description: '每日登录活动页面完成签到，即可获得奖励',
          type: 'daily',
          progress: 1,
          target: 1,
          status: 'available',
          rewards: [
            { type: 'coins', value: '100 金币' },
            { type: 'exp', value: '50 经验' }
          ]
        },
        {
          id: 2,
          name: '浏览3个活动详情',
          description: '浏览3个不同的游戏比赛活动详情页面',
          type: 'daily',
          progress: 2,
          target: 3,
          status: 'in_progress',
          rewards: [
            { type: 'coins', value: '50 金币' },
            { type: 'points', value: '20 积分' }
          ]
        },
        {
          id: 3,
          name: '参与一场游戏比赛',
          description: '成功报名并参与任意一场游戏比赛',
          type: 'weekly',
          progress: 0,
          target: 1,
          status: 'available',
          rewards: [
            { type: 'cash', value: '¥ 10 红包' },
            { type: 'coins', value: '500 金币' }
          ]
        },
        {
          id: 4,
          name: '完成5场游戏对局',
          description: '在活动期间完成5场游戏对局',
          type: 'weekly',
          progress: 3,
          target: 5,
          status: 'in_progress',
          rewards: [
            { type: 'item', value: '稀有装备 x1' },
            { type: 'coins', value: '300 金币' }
          ]
        },
        {
          id: 5,
          name: '邀请3位好友参与活动',
          description: '成功邀请3位好友注册并参与活动',
          type: 'activity',
          progress: 1,
          target: 3,
          status: 'in_progress',
          rewards: [
            { type: 'cash', value: '¥ 50 红包' },
            { type: 'item', value: '限定皮肤 x1' }
          ]
        },
        {
          id: 6,
          name: '分享活动到社交平台',
          description: '将活动页面分享到微信、QQ等社交平台',
          type: 'activity',
          progress: 1,
          target: 1,
          status: 'completed',
          rewards: [
            { type: 'coins', value: '200 金币' },
            { type: 'points', value: '100 积分' }
          ]
        },
        {
          id: 7,
          name: '发表活动评价',
          description: '对活动中心发表您的评价和建议',
          type: 'daily',
          progress: 1,
          target: 1,
          status: 'claimed',
          rewards: [
            { type: 'coins', value: '150 金币' },
            { type: 'points', value: '30 积分' }
          ]
        },
        {
          id: 8,
          name: '观看活动直播',
          description: '观看官方活动直播30分钟以上',
          type: 'activity',
          progress: 0,
          target: 1,
          status: 'available',
          rewards: [
            { type: 'cash', value: '¥ 5 红包' },
            { type: 'item', value: '游戏道具 x1' }
          ]
        }
      ],
      reviews: [
        {
          id: 1,
          userId: 1,
          userName: '原神老玩家',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20veteran%20player%20character&image_size=square',
          rating: 5,
          content: '活动非常棒！参与了深渊挑战赛，虽然没拿到名次，但体验很好。奖励发放也很及时，希望以后多举办这样的活动！',
          createdAt: '2024-01-25 14:30',
          likeCount: 128,
          showReplySection: false,
          replyContent: '',
          replies: [
            {
              id: 1,
              userId: 2,
              userName: '活动客服',
              userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20customer%20service%20character&image_size=square',
              content: '感谢您的支持！我们会继续努力，为大家带来更多精彩活动~',
              createdAt: '2024-01-25 15:00'
            }
          ]
        },
        {
          id: 2,
          userId: 3,
          userName: '王者大神',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20esports%20player%20character&image_size=square',
          rating: 4,
          content: '水友赛很有趣，和朋友们一起组队很开心。唯一的建议是希望能增加更多不同游戏的活动，让更多玩家都能参与进来。',
          createdAt: '2024-01-24 20:15',
          likeCount: 89,
          showReplySection: false,
          replyContent: '',
          replies: []
        },
        {
          id: 3,
          userId: 4,
          userName: '吃鸡小能手',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20pro%20gamer%20shooter&image_size=square',
          rating: 5,
          content: '新春杯的奖励太丰厚了！已经报名了，希望能拿到好成绩。任务系统也很给力，每天做任务就能领到不少奖励，赞！',
          createdAt: '2024-01-23 10:45',
          likeCount: 156,
          showReplySection: false,
          replyContent: '',
          replies: [
            {
              id: 2,
              userId: 5,
              userName: '新手玩家',
              userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20newbie%20cute%20character&image_size=square',
              content: '我也报名了！一起加油！',
              createdAt: '2024-01-23 11:30'
            }
          ]
        }
      ],
      myActivities: [
        {
          id: 2,
          name: '王者荣耀S37赛季排位赛',
          type: 'tournament',
          status: 'ongoing'
        },
        {
          id: 5,
          name: '王者荣耀5v5水友赛',
          type: 'tournament',
          status: 'ongoing'
        }
      ],
      myRegistrations: {
        2: {
          realName: '张三',
          phone: '13800138001',
          gameId: '王者大神001',
          server: 'q1',
          teamName: '无敌战队',
          remarks: '希望能和大家一起愉快比赛'
        },
        5: {
          realName: '张三',
          phone: '13800138001',
          gameId: '王者大神001',
          server: 'q1',
          teamName: '',
          remarks: ''
        }
      },
      myRegistrationForm: {
        realName: '',
        phone: '',
        gameId: '',
        server: '',
        teamName: '',
        remarks: ''
      },
      myRewards: {
        cash: 25.5,
        coins: 15680,
        items: 12
      },
      hotActivities: [],
      isShowMyRewardsModal: false,
      isShowWithdrawModal: false,
      myRewardsTab: 'cash',
      exchangeType: 'qcoin',
      exchangeAmount: 0,
      withdrawMethod: 'alipay',
      withdrawAmount: 0,
      withdrawAccount: '',
      withdrawRealName: '',
      cashTransactions: [
        {
          id: 1,
          type: 'income',
          title: '参与游戏比赛奖励',
          amount: 10.0,
          time: '2024-02-20 14:30'
        },
        {
          id: 2,
          type: 'income',
          title: '完成任务奖励',
          amount: 15.5,
          time: '2024-02-18 10:15'
        },
        {
          id: 3,
          type: 'expense',
          title: '提现到支付宝',
          amount: 5.0,
          time: '2024-02-15 16:45'
        }
      ],
      equipmentCodes: [
        {
          id: 1,
          name: '限定皮肤 - 末日机甲',
          game: '王者荣耀',
          code: 'WZRY-2024-MDJJ-001',
          validity: '2024-12-31'
        },
        {
          id: 2,
          name: '原石礼包 x1000',
          game: '原神',
          code: 'YS-2024-YSLL-002',
          validity: '2024-06-30'
        },
        {
          id: 3,
          name: '武器皮肤 - 黄金AK',
          game: '和平精英',
          code: 'HPJY-2024-HJAK-003',
          validity: '2024-09-30'
        },
        {
          id: 4,
          name: '传说皮肤 - 地狱火',
          game: '王者荣耀',
          code: 'WZRY-2024-DYH-004',
          validity: '2024-11-30'
        },
        {
          id: 5,
          name: '纠缠之缘 x10',
          game: '原神',
          code: 'YS-2024-JCZY-005',
          validity: '2024-08-31'
        },
        {
          id: 6,
          name: '枪械皮肤 - 98K梦幻',
          game: '和平精英',
          code: 'HPJY-2024-98K-006',
          validity: '2024-10-31'
        },
        {
          id: 7,
          name: '史诗皮肤 - 千年之狐',
          game: '王者荣耀',
          code: 'WZRY-2024-QNZ-007',
          validity: '2024-12-15'
        },
        {
          id: 8,
          name: '摩拉礼包 x50000',
          game: '原神',
          code: 'YS-2024-ML-008',
          validity: '2024-07-31'
        },
        {
          id: 9,
          name: '头盔皮肤 - 三级头金龙',
          game: '和平精英',
          code: 'HPJY-2024-SJT-009',
          validity: '2024-11-15'
        },
        {
          id: 10,
          name: '限定皮肤 - 引擎之心',
          game: '王者荣耀',
          code: 'WZRY-2024-YQZX-010',
          validity: '2024-12-20'
        },
        {
          id: 11,
          name: '经验书大礼包',
          game: '原神',
          code: 'YS-2024-JYS-011',
          validity: '2024-09-15'
        },
        {
          id: 12,
          name: '背包皮肤 - 黄金大亨',
          game: '和平精英',
          code: 'HPJY-2024-BB-012',
          validity: '2024-12-01'
        }
      ]
    }
  },
  computed: {
    canExchange () {
      return (
        this.exchangeAmount >= 100 &&
        this.exchangeAmount <= this.myRewards.coins &&
        this.exchangeAmount % 100 === 0
      )
    },
    canWithdraw () {
      return (
        this.withdrawAmount >= 1 &&
        this.withdrawAmount <= this.myRewards.cash &&
        this.withdrawAccount.trim() &&
        this.withdrawRealName.trim()
      )
    },
    selectedMyActivityTournament () {
      if (!this.selectedMyActivity) return {}
      return this.tournaments.find(t => t.id === this.selectedMyActivity.id) || {}
    },
    canSaveRegistration () {
      return (
        this.myRegistrationForm.realName.trim() &&
        this.myRegistrationForm.phone.trim() &&
        this.myRegistrationForm.gameId.trim() &&
        this.myRegistrationForm.server
      )
    },
    filteredTournaments () {
      if (this.selectedGameFilter === 'all') {
        return this.tournaments
      }
      return this.tournaments.filter(t => t.game === this.selectedGameFilter)
    },
    filteredTasks () {
      if (this.selectedTaskType === 'all') {
        return this.tasks
      }
      return this.tasks.filter(t => t.type === this.selectedTaskType)
    },
    averageRating () {
      if (this.reviews.length === 0) return 0
      const total = this.reviews.reduce((sum, r) => sum + r.rating, 0)
      return total / this.reviews.length
    },
    canSubmitRegistration () {
      return (
        this.registerForm.realName.trim() &&
        this.registerForm.phone.trim() &&
        this.registerForm.gameId.trim() &&
        this.registerForm.server &&
        this.registerForm.agreed
      )
    }
  },
  methods: {
    getStatusText (status) {
      const statusMap = {
        upcoming: '即将开始',
        ongoing: '进行中',
        ended: '已结束'
      }
      return statusMap[status] || status
    },
    getTaskTypeText (type) {
      const typeMap = {
        daily: '每日任务',
        weekly: '每周任务',
        activity: '活动任务'
      }
      return typeMap[type] || type
    },
    filterTournaments (game) {
      this.selectedGameFilter = game
    },
    switchTaskType (type) {
      this.selectedTaskType = type
    },
    viewTournamentDetail (tournament) {
      this.selectedTournament = tournament
      this.isShowDetailModal = true
      this.isShowRegisterModal = false
    },
    showRegisterModal (tournament) {
      if (tournament.status === 'ended') {
        alert('该活动已结束，无法报名')
        return
      }
      if (tournament.registeredPlayers >= tournament.maxPlayers) {
        alert('报名人数已满')
        return
      }
      this.selectedTournament = tournament
      this.isShowDetailModal = false
      this.isShowRegisterModal = true
    },
    hideRegisterModal () {
      this.isShowRegisterModal = false
      this.registerForm = {
        realName: '',
        phone: '',
        gameId: '',
        server: '',
        teamName: '',
        remarks: '',
        agreed: false
      }
    },
    hideDetailModal () {
      this.isShowDetailModal = false
    },
    submitRegistration () {
      if (!this.canSubmitRegistration) {
        alert('请填写完整的报名信息并同意协议')
        return
      }

      const phoneRegex = /^1[3-9]\d{9}$/
      if (!phoneRegex.test(this.registerForm.phone)) {
        alert('请输入正确的手机号码')
        return
      }

      alert('报名成功！请等待审核，审核通过后会有短信通知您。')

      if (this.selectedTournament) {
        this.selectedTournament.registeredPlayers++

        const exists = this.myActivities.some(a => a.id === this.selectedTournament.id)
        if (!exists) {
          this.myActivities.push({
            id: this.selectedTournament.id,
            name: this.selectedTournament.name,
            type: 'tournament',
            status: this.selectedTournament.status
          })
        }
      }

      this.hideRegisterModal()
    },
    acceptTask (task) {
      if (task.status === 'available') {
        task.status = 'in_progress'
        alert('已接受任务，快去完成吧！')
      }
    },
    claimTaskReward (task) {
      if (task.status === 'completed') {
        task.status = 'claimed'

        task.rewards.forEach(reward => {
          if (reward.type === 'cash') {
            const match = reward.value.match(/¥\s*(\d+(\.\d+)?)/)
            if (match) {
              this.myRewards.cash += parseFloat(match[1])
            }
          } else if (reward.type === 'coins') {
            const match = reward.value.match(/(\d+)/)
            if (match) {
              this.myRewards.coins += parseInt(match[1])
            }
          } else if (reward.type === 'item') {
            this.myRewards.items++
          }
        })

        alert('奖励领取成功！请在"我的奖励"中查看。')
      }
    },
    submitReview () {
      if (!this.newReviewContent.trim() || this.userRating === 0) {
        alert('请选择评分并填写评价内容')
        return
      }

      const newReview = {
        id: this.reviews.length + 1,
        userId: 999,
        userName: '当前用户',
        userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        rating: this.userRating,
        content: this.newReviewContent,
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
        likeCount: 0,
        showReplySection: false,
        replyContent: '',
        replies: []
      }

      this.reviews.unshift(newReview)
      this.newReviewContent = ''
      this.userRating = 0
      this.hoverRating = 0

      alert('评价发表成功！')
    },
    likeReview (review) {
      review.likeCount++
    },
    toggleReplySection (review) {
      review.showReplySection = !review.showReplySection
    },
    submitReply (review) {
      if (!review.replyContent.trim()) {
        alert('请输入回复内容')
        return
      }

      const newReply = {
        id: review.replies.length + 1,
        userId: 999,
        userName: '当前用户',
        userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20current%20user%20character&image_size=square',
        content: review.replyContent,
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5)
      }

      review.replies.push(newReply)
      review.replyContent = ''

      alert('回复成功！')
    },
    showMyActivityDetail (activity) {
      this.selectedMyActivity = activity
      this.myActivityTab = 'basic'
      this.isEditingRegistration = false

      const registration = this.myRegistrations[activity.id]
      if (registration) {
        this.myRegistrationForm = {
          realName: registration.realName,
          phone: registration.phone,
          gameId: registration.gameId,
          server: registration.server,
          teamName: registration.teamName || '',
          remarks: registration.remarks || ''
        }
      } else {
        this.myRegistrationForm = {
          realName: '',
          phone: '',
          gameId: '',
          server: '',
          teamName: '',
          remarks: ''
        }
      }

      this.isShowMyActivityModal = true
    },
    hideMyActivityModal () {
      this.isShowMyActivityModal = false
      this.isEditingRegistration = false
      this.selectedMyActivity = null
    },
    startEditRegistration () {
      this.isEditingRegistration = true
    },
    cancelEditRegistration () {
      if (this.selectedMyActivity) {
        const registration = this.myRegistrations[this.selectedMyActivity.id]
        if (registration) {
          this.myRegistrationForm = {
            realName: registration.realName,
            phone: registration.phone,
            gameId: registration.gameId,
            server: registration.server,
            teamName: registration.teamName || '',
            remarks: registration.remarks || ''
          }
        }
      }
      this.isEditingRegistration = false
    },
    saveRegistrationChanges () {
      if (!this.canSaveRegistration) {
        alert('请填写完整的报名信息')
        return
      }

      const phoneRegex = /^1[3-9]\d{9}$/
      if (!phoneRegex.test(this.myRegistrationForm.phone)) {
        alert('请输入正确的手机号码')
        return
      }

      if (this.selectedMyActivity) {
        this.myRegistrations[this.selectedMyActivity.id] = {
          realName: this.myRegistrationForm.realName,
          phone: this.myRegistrationForm.phone,
          gameId: this.myRegistrationForm.gameId,
          server: this.myRegistrationForm.server,
          teamName: this.myRegistrationForm.teamName,
          remarks: this.myRegistrationForm.remarks
        }
      }

      this.isEditingRegistration = false
      alert('报名信息修改成功！')
    },
    showCancelConfirm () {
      this.isShowCancelConfirm = true
    },
    hideCancelConfirm () {
      this.isShowCancelConfirm = false
    },
    confirmCancelRegistration () {
      if (this.selectedMyActivity) {
        delete this.myRegistrations[this.selectedMyActivity.id]

        const index = this.myActivities.findIndex(a => a.id === this.selectedMyActivity.id)
        if (index !== -1) {
          this.myActivities.splice(index, 1)
        }

        const tournament = this.tournaments.find(t => t.id === this.selectedMyActivity.id)
        if (tournament && tournament.registeredPlayers > 0) {
          tournament.registeredPlayers--
        }
      }

      this.hideCancelConfirm()
      this.hideMyActivityModal()
      alert('已成功取消报名！')
    },
    prevSlide () {
      if (this.currentSlide === 0) {
        this.currentSlide = this.carouselBanners.length - 1
      } else {
        this.currentSlide--
      }
    },
    nextSlide () {
      if (this.currentSlide === this.carouselBanners.length - 1) {
        this.currentSlide = 0
      } else {
        this.currentSlide++
      }
    },
    goToSlide (index) {
      this.currentSlide = index
    },
    startAutoPlay () {
      if (this.carouselInterval) {
        clearInterval(this.carouselInterval)
      }
      this.carouselInterval = setInterval(() => {
        this.nextSlide()
      }, 4000)
    },
    stopAutoPlay () {
      if (this.carouselInterval) {
        clearInterval(this.carouselInterval)
        this.carouselInterval = null
      }
    },
    onBannerClick (banner) {
      if (banner.linkTo === 'tournament' && banner.tournamentId) {
        const tournament = this.tournaments.find(t => t.id === banner.tournamentId)
        if (tournament) {
          this.viewTournamentDetail(tournament)
        }
      }
    },
    showMyRewardsModal () {
      this.myRewardsTab = 'cash'
      this.isShowMyRewardsModal = true
    },
    hideMyRewardsModal () {
      this.isShowMyRewardsModal = false
      this.exchangeType = 'qcoin'
      this.exchangeAmount = 0
    },
    showWithdrawModal () {
      this.withdrawAmount = 0
      this.withdrawAccount = ''
      this.withdrawRealName = ''
      this.withdrawMethod = 'alipay'
      this.isShowWithdrawModal = true
    },
    hideWithdrawModal () {
      this.isShowWithdrawModal = false
    },
    submitExchange () {
      if (!this.canExchange) {
        alert('请输入有效的兑换数量（必须是100的倍数）')
        return
      }

      const exchangeValue = this.exchangeAmount / 100

      if (this.exchangeType === 'cash') {
        this.myRewards.cash += exchangeValue
        this.cashTransactions.unshift({
          id: this.cashTransactions.length + 1,
          type: 'income',
          title: '金币兑换现金红包',
          amount: exchangeValue,
          time: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5)
        })
        alert(`兑换成功！获得 ¥${exchangeValue.toFixed(2)} 现金红包`)
      } else {
        alert(`兑换成功！获得 ${exchangeValue} Q币`)
      }

      this.myRewards.coins -= this.exchangeAmount
      this.exchangeAmount = 0
    },
    submitWithdraw () {
      if (!this.canWithdraw) {
        alert('请填写完整的提现信息')
        return
      }

      if (this.withdrawAmount < 1) {
        alert('最低提现金额为 ¥1')
        return
      }

      if (this.withdrawAmount > this.myRewards.cash) {
        alert('提现金额不能超过可提现金额')
        return
      }

      this.myRewards.cash -= this.withdrawAmount
      this.cashTransactions.unshift({
        id: this.cashTransactions.length + 1,
        type: 'expense',
        title: `提现到${this.withdrawMethod === 'alipay' ? '支付宝' : '微信'}`,
        amount: this.withdrawAmount,
        time: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5)
      })

      this.hideWithdrawModal()
      alert(`提现申请已提交！¥${this.withdrawAmount.toFixed(2)} 将在24小时内到账`)
    },
    copyCode (code) {
      const input = document.createElement('input')
      input.value = code
      document.body.appendChild(input)
      input.select()
      try {
        document.execCommand('copy')
        alert('兑换码已复制到剪贴板')
      } catch (err) {
        alert('复制失败，请手动复制：' + code)
      }
      document.body.removeChild(input)
    }
  },
  mounted () {
    this.hotActivities = [...this.tournaments]
      .sort((a, b) => b.registeredPlayers - a.registeredPlayers)
      .slice(0, 5)
    this.startAutoPlay()
  },
  beforeDestroy () {
    this.stopAutoPlay()
  }
}
</script>

<style scoped>
.CommunityActivities {
  width: 100%;
  margin: 0 auto;
}

.ActivityBannerCarousel {
  width: 100%;
  height: 320px;
  position: relative;
  overflow: hidden;
}

.CarouselWrapper {
  width: 100%;
  height: 100%;
  position: relative;
}

.CarouselSlide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease-in-out;
}

.BannerOverlay {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.BannerImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
}

.BannerContent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 170, 255, 0.9) 0%, rgba(118, 75, 162, 0.85) 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 60px;
  box-sizing: border-box;
  color: #fff;
}

.BannerTitle {
  margin: 0 0 16px 0;
  font-size: 36px;
  font-weight: 700;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.BannerSubtitle {
  margin: 0 0 20px 0;
  font-size: 18px;
  opacity: 0.95;
  text-shadow: 0 1px 5px rgba(0, 0, 0, 0.2);
  max-width: 600px;
  line-height: 1.6;
}

.BannerTags {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
}

.BannerTag {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 14px;
  backdrop-filter: blur(4px);
}

.BannerActionBtn {
  display: inline-block;
  width: fit-content;
  padding: 14px 36px;
  background: #fff;
  color: #00aaff;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.BannerActionBtn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  background: #f0f9ff;
}

.CarouselControls {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  pointer-events: none;
  z-index: 10;
}

.CarouselArrow {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  pointer-events: auto;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
}

.CarouselArrow:hover {
  background: #fff;
  transform: scale(1.1);
}

.ArrowIcon {
  width: 12px;
  height: 12px;
  border: solid #00aaff;
  border-width: 0 2px 2px 0;
}

.PrevArrow .ArrowIcon {
  transform: rotate(135deg) translate(1px, -1px);
}

.NextArrow .ArrowIcon {
  transform: rotate(-45deg) translate(1px, -1px);
}

.CarouselIndicators {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 10;
}

.IndicatorDot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.IndicatorDot.active {
  background: #fff;
  width: 30px;
  border-radius: 5px;
}

.IndicatorDot:hover:not(.active) {
  background: rgba(255, 255, 255, 0.8);
}

.Activities-Header {
  padding: 30px 20px;
  margin-bottom: 16px;
  margin-top: 16px;
  border-radius: 4px;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.Activities-Main {
  width: 1002px;
  margin: 0 auto;
}

.HeaderContent {
  color: #fff;
}

.PageTitle {
  margin: 0 0 10px 0;
  font-size: 28px;
  font-weight: 600;
}

.PageSubtitle {
  margin: 0;
  font-size: 16px;
  opacity: 0.9;
}

.Activities-Main {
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

.SectionIcon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.TournamentIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2300aaff' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpolygon points='10,8 16,12 10,16 10,8' fill='%2300aaff'/%3E%3C/svg%3E");
}

.TaskIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%234caf50' stroke-width='2'%3E%3Cpath d='M22 11.08V12a10 10 0 1 1-5.93-9.14'/%3E%3Cpolyline points='22 4 12 14.01 9 11.01' fill='none'/%3E%3C/svg%3E");
}

.ReviewIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23ff9800' stroke-width='2'%3E%3Cpath d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/%3E%3C/svg%3E");
}

.TournamentFilters,
.TaskTabs {
  display: flex;
  gap: 8px;
}

.FilterBtn,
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

.FilterBtn:hover,
.TabBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.FilterBtn.active,
.TabBtn.active {
  background: #00aaff;
  border-color: #00aaff;
  color: #fff;
}

.TournamentList {
  padding: 10px 0;
}

.TournamentCard {
  display: flex;
  padding: 16px 20px;
  border-bottom: 1px solid #f5f6f8;
  transition: background 0.3s;
}

.TournamentCard:hover {
  background: #fafbfc;
}

.TournamentCover {
  width: 160px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.TournamentCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.TournamentStatus {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.TournamentStatus.upcoming {
  background: #fff3e0;
  color: #ff9800;
}

.TournamentStatus.ongoing {
  background: #e8f5e9;
  color: #4caf50;
}

.TournamentStatus.ended {
  background: #f5f5f5;
  color: #999;
}

.TournamentInfo {
  flex: 1;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.TournamentHeader {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.TournamentName {
  margin: 0;
  font-size: 16px;
  color: #404040;
  font-weight: 600;
}

.GameTag {
  display: inline-block;
  padding: 2px 8px;
  background: #e3f2fd;
  color: #2196f3;
  font-size: 12px;
  border-radius: 4px;
}

.TournamentDesc {
  margin: 0 0 10px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.TournamentMeta {
  display: flex;
  gap: 20px;
  margin-bottom: 12px;
}

.MetaItem {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #999;
}

.MetaIcon {
  display: inline-block;
  width: 14px;
  height: 14px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  opacity: 0.6;
}

.DateIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'/%3E%3Cline x1='16' y1='2' x2='16' y2='6'/%3E%3Cline x1='8' y1='2' x2='8' y2='6'/%3E%3Cline x1='3' y1='10' x2='21' y2='10'/%3E%3C/svg%3E");
}

.PlayersIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='9' cy='7' r='4'/%3E%3Cpath d='M23 21v-2a4 4 0 0 0-3-3.87'/%3E%3Cpath d='M16 3.13a4 4 0 0 1 0 7.75'/%3E%3C/svg%3E");
}

.PrizeIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Ccircle cx='12' cy='8' r='7'/%3E%3Cpolygon points='8.21 13.89 7 23 12 20 17 23 15.79 13.88'/%3E%3Cline x1='12' y1='1' x2='12' y2='3'/%3E%3Cline x1='4.22' y1='4.22' x2='5.64' y2='5.64'/%3E%3Cline x1='1' y1='8' x2='3' y2='8'/%3E%3Cline x1='4.22' y1='11.78' x2='5.64' y2='10.36'/%3E%3C/svg%3E");
}

.PrizeAmount {
  color: #ff4c4c;
  font-weight: 600;
}

.TournamentActions {
  display: flex;
  gap: 10px;
}

.ActionBtn {
  padding: 8px 20px;
  border-radius: 16px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.DetailBtn {
  background: #fff;
  border: 1px solid #e6e7eb;
  color: #666;
}

.DetailBtn:hover {
  border-color: #00aaff;
  color: #00aaff;
}

.RegisterBtn {
  background: #00aaff;
  color: #fff;
}

.RegisterBtn:hover:not(:disabled) {
  background: #0099e5;
}

.RegisterBtn.disabled,
.RegisterBtn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.TournamentEmpty {
  padding: 60px 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.TasksSection {
  margin-top: 16px;
}

.TasksList {
  padding: 10px 0;
}

.TaskCard {
  padding: 16px 20px;
  border-bottom: 1px solid #f5f6f8;
  transition: background 0.3s;
}

.TaskCard:hover {
  background: #fafbfc;
}

.TaskCard.completed {
  background: #f8fff8;
}

.TaskCard.claimed {
  background: #f5f5f5;
  opacity: 0.7;
}

.TaskHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.TaskName {
  margin: 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
}

.TaskType {
  padding: 2px 8px;
  background: #f5f6f8;
  color: #666;
  font-size: 12px;
  border-radius: 4px;
}

.TaskDesc {
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #666;
}

.TaskProgress {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.ProgressBar {
  flex: 1;
  height: 6px;
  background: #e6e7eb;
  border-radius: 3px;
  overflow: hidden;
}

.ProgressFill {
  height: 100%;
  background: linear-gradient(90deg, #00aaff, #00ccff);
  border-radius: 3px;
  transition: width 0.3s;
}

.ProgressText {
  font-size: 12px;
  color: #999;
  min-width: 50px;
}

.TaskRewards {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.RewardsLabel {
  font-size: 13px;
  color: #666;
}

.RewardsList {
  display: flex;
  gap: 15px;
}

.RewardItem {
  display: flex;
  align-items: center;
  gap: 5px;
}

.RewardIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.RewardIcon.coins {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='6' x2='12' y2='18'/%3E%3Cpath d='M17 9.94a4 4 0 1 0 0 4.12'/%3E%3C/svg%3E");
}

.RewardIcon.exp {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%239c27b0' stroke='%239c27b0' stroke-width='2'%3E%3Cpolygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/%3E%3C/svg%3E");
}

.RewardIcon.points {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%232196f3' stroke='%232196f3' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='8' x2='12' y2='12'/%3E%3Cline x1='12' y1='16' x2='12.01' y2='16'/%3E%3C/svg%3E");
}

.RewardIcon.cash {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%234caf50' stroke='%234caf50' stroke-width='2'%3E%3Crect x='1' y='4' width='22' height='16' rx='2' ry='2'/%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3Cline x1='1' y1='10' x2='1' y2='14'/%3E%3Cline x1='23' y1='10' x2='23' y2='14'/%3E%3C/svg%3E");
}

.RewardIcon.item {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%23ff9800' stroke='%23ff9800' stroke-width='2'%3E%3Cpath d='M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z'/%3E%3Cline x1='7' y1='7' x2='7.01' y2='7'/%3E%3C/svg%3E");
}

.RewardText {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
}

.TaskActions {
  display: flex;
  justify-content: flex-end;
}

.AcceptBtn {
  background: #00aaff;
  color: #fff;
}

.AcceptBtn:hover {
  background: #0099e5;
}

.ClaimBtn {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
  color: #fff;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 76, 76, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 76, 76, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 76, 76, 0);
  }
}

.ClaimBtn:hover {
  background: linear-gradient(135deg, #ff3333, #ff5555);
}

.AcceptedBtn {
  background: #e6e7eb;
  color: #999;
  cursor: not-allowed;
}

.ReviewsSection {
  margin-top: 16px;
}

.SectionStats {
  display: flex;
  align-items: center;
}

.AverageRating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.RatingValue {
  font-size: 24px;
  font-weight: bold;
  color: #ffc107;
}

.Stars {
  display: flex;
  gap: 2px;
}

.Star {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='%23ddd' stroke='%23ddd' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.Star.filled {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.Star.hover {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='%23ffc107' stroke='%23ffc107' stroke-width='1'%3E%3Cpolygon points='12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
  cursor: pointer;
}

.RatingCount {
  font-size: 13px;
  color: #999;
}

.WriteReviewSection {
  padding: 20px;
  border-bottom: 1px solid #eef0f1;
}

.WriteTitle {
  margin: 0 0 15px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
}

.RatingInput {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.RatingLabel {
  font-size: 14px;
  color: #666;
}

.StarRating {
  display: flex;
  gap: 5px;
}

.StarRating .Star {
  cursor: pointer;
}

.ReviewTextarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #404040;
  resize: vertical;
  box-sizing: border-box;
  font-family: inherit;
  margin-bottom: 15px;
}

.ReviewTextarea:focus {
  outline: none;
  border-color: #00aaff;
}

.ReviewActions {
  display: flex;
  justify-content: flex-end;
}

.SubmitReviewBtn {
  padding: 10px 24px;
  background: #00aaff;
  border: none;
  color: #fff;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
}

.SubmitReviewBtn:hover:not(:disabled) {
  background: #0099e5;
}

.SubmitReviewBtn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.ReviewsList {
  padding: 10px 0;
}

.ReviewItem {
  padding: 16px 20px;
  border-bottom: 1px solid #f5f6f8;
}

.ReviewHeader {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.UserAvatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.UserInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.UserName {
  font-size: 14px;
  color: #404040;
  font-weight: 500;
}

.UserRating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.UserRating .Stars {
  gap: 1px;
}

.UserRating .Stars .Star {
  width: 14px;
  height: 14px;
}

.ReviewDate {
  font-size: 12px;
  color: #999;
}

.ReviewContent {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #404040;
  line-height: 1.6;
}

.ReviewActions {
  display: flex;
  gap: 20px;
}

.ReviewActionBtn {
  display: flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  font-size: 12px;
  color: #999;
  cursor: pointer;
  transition: color 0.3s;
}

.ReviewActionBtn:hover {
  color: #00aaff;
}

.ActionIcon {
  display: inline-block;
  width: 14px;
  height: 14px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  opacity: 0.6;
}

.LikeIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'/%3E%3C/svg%3E");
}

.ReplyIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/%3E%3C/svg%3E");
}

.ReplySection {
  margin-top: 15px;
  padding: 15px;
  background: #fafbfc;
  border-radius: 4px;
}

.ReplyInputArea {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 15px;
}

.ReplyTextarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 13px;
  resize: vertical;
  box-sizing: border-box;
  font-family: inherit;
}

.ReplyTextarea:focus {
  outline: none;
  border-color: #00aaff;
}

.SubmitReplyBtn {
  align-self: flex-end;
  padding: 6px 16px;
  background: #00aaff;
  border: none;
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.3s;
}

.SubmitReplyBtn:hover:not(:disabled) {
  background: #0099e5;
}

.SubmitReplyBtn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.RepliesList {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ReplyItem {
  display: flex;
  gap: 10px;
  padding: 10px;
  background: #fff;
  border-radius: 4px;
}

.ReplyUserAvatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.ReplyContent {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ReplyUserName {
  font-size: 12px;
  color: #00aaff;
  font-weight: 500;
}

.ReplyText {
  font-size: 13px;
  color: #404040;
}

.ReplyDate {
  font-size: 11px;
  color: #999;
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

.MyActivitiesList {
  padding: 10px 0;
}

.MyActivityItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  gap: 10px;
}

.ActivityIcon {
  display: inline-block;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.ActivityIcon.tournament {
  background: linear-gradient(135deg, #00aaff, #00ccff);
}

.ActivityInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.ActivityName {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ActivityStatus {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-top: 2px;
  width: fit-content;
}

.ActivityStatus.upcoming {
  background: #fff3e0;
  color: #ff9800;
}

.ActivityStatus.ongoing {
  background: #e8f5e9;
  color: #4caf50;
}

.ActivityStatus.ended {
  background: #f5f5f5;
  color: #999;
}

.NoActivities {
  padding: 20px 16px;
  text-align: center;
}

.NoActivities p {
  margin: 0 0 5px 0;
  font-size: 13px;
  color: #999;
}

.NoActivities .HintText {
  font-size: 12px;
  color: #00aaff;
}

.MyRewardsSummary {
  padding: 10px 0;
}

.RewardSummaryItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  gap: 12px;
  border-bottom: 1px solid #f5f6f8;
}

.RewardSummaryItem:last-child {
  border-bottom: none;
}

.SummaryIcon {
  display: inline-block;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.CashIcon {
  background: linear-gradient(135deg, #4caf50, #66bb6a);
}

.CoinsIcon {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
}

.ItemsIcon {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.SummaryInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.SummaryLabel {
  font-size: 12px;
  color: #999;
}

.SummaryValue {
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.HotActivitiesList {
  padding: 10px 0;
}

.HotActivityItem {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  gap: 10px;
  cursor: pointer;
  transition: background 0.3s;
}

.HotActivityItem:hover {
  background: #fafbfc;
}

.HotRank {
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  font-size: 12px;
  font-weight: bold;
  color: #999;
  border-radius: 4px;
}

.HotRank.hot-rank-1,
.HotRank.hot-rank-2,
.HotRank.hot-rank-3 {
  color: #fff;
}

.HotRank.hot-rank-1 {
  background: linear-gradient(135deg, #ff4c4c, #ff6b6b);
}

.HotRank.hot-rank-2 {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.HotRank.hot-rank-3 {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
}

.HotActivityInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.HotActivityName {
  font-size: 13px;
  color: #404040;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.HotActivityPrize {
  font-size: 11px;
  color: #ff4c4c;
  margin-top: 2px;
}

.RegisterModal,
.DetailModal {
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

.ModalContent.LargeModal {
  width: 700px;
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

.ActivityInfoBox {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: #fafbfc;
  border-radius: 8px;
  margin-bottom: 20px;
}

.ActivityCover {
  width: 120px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
}

.ActivityInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.ActivityName {
  margin: 0 0 6px 0;
  font-size: 16px;
  color: #404040;
  font-weight: 600;
}

.ActivityGame {
  margin: 0 0 4px 0;
  font-size: 13px;
  color: #00aaff;
}

.ActivityTime {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.RegisterForm {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.FormTitle {
  margin: 0 0 5px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 500;
}

.FormItem {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.FormLabel {
  font-size: 14px;
  color: #404040;
  font-weight: 500;
}

.Required {
  color: #ff4c4c;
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
  box-sizing: border-box;
}

.FormSelect:focus {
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

.AgreementItem {
  flex-direction: row;
  align-items: center;
}

.CheckboxLabel {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
}

.CheckboxLabel input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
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

.SubmitBtn:hover:not(:disabled) {
  background: #0099e5;
}

.SubmitBtn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.DetailBody {
  padding: 0;
}

.DetailHeader {
  display: flex;
  gap: 20px;
  padding: 24px;
  border-bottom: 1px solid #eef0f1;
}

.DetailCover {
  width: 200px;
  height: 130px;
  border-radius: 8px;
  object-fit: cover;
}

.DetailInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.DetailName {
  margin: 0 0 10px 0;
  font-size: 20px;
  color: #404040;
  font-weight: 600;
}

.DetailMeta {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.DetailTag {
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 13px;
}

.DetailStatus {
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
}

.DetailStatus.upcoming {
  background: #fff3e0;
  color: #ff9800;
}

.DetailStatus.ongoing {
  background: #e8f5e9;
  color: #4caf50;
}

.DetailStatus.ended {
  background: #f5f5f5;
  color: #999;
}

.DetailStats {
  display: flex;
  gap: 30px;
}

.DetailStat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.StatLabel {
  font-size: 12px;
  color: #999;
}

.StatValue {
  font-size: 15px;
  color: #404040;
  font-weight: 500;
}

.DetailContent {
  padding: 24px;
}

.ContentSection {
  margin-bottom: 24px;
}

.ContentSection:last-child {
  margin-bottom: 0;
}

.ContentSection .SectionTitle {
  margin: 0 0 12px 0;
  font-size: 16px;
  color: #404040;
  font-weight: 600;
}

.ContentText {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}

.RuleList {
  margin: 0;
  padding: 0 0 0 20px;
}

.RuleList li {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 6px;
}

.RuleList li:last-child {
  margin-bottom: 0;
}

.PrizeList {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.PrizeItem {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fafbfc;
  border-radius: 8px;
}

.PrizeRank {
  width: 60px;
  font-size: 14px;
  font-weight: 600;
  color: #404040;
}

.PrizeReward {
  font-size: 14px;
  color: #ff4c4c;
  font-weight: 500;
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

.MyActivityItem {
  cursor: pointer;
  transition: background 0.3s;
}

.MyActivityItem:hover {
  background: #fafbfc;
}

.MyActivityModal,
.ConfirmModal {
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

.ModalContent.SmallModal {
  width: 420px;
}

.TabSection {
  display: flex;
  flex-direction: column;
}

.TabButtons {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eef0f1;
}

.TabButtons .TabBtn {
  padding: 8px 24px;
  background: #f5f6f8;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.TabButtons .TabBtn:hover {
  background: #eef0f1;
  color: #404040;
}

.TabButtons .TabBtn.active {
  background: #00aaff;
  color: #fff;
}

.TabContent {
  min-height: 300px;
}

.BasicInfoSection {
  margin-bottom: 24px;
}

.BasicInfoSection:last-child {
  margin-bottom: 0;
}

.FormTitle {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.EditHint {
  font-size: 12px;
  color: #00aaff;
  cursor: pointer;
  font-weight: normal;
}

.EditHint:hover {
  text-decoration: underline;
}

.EditHint.editing {
  color: #ff9800;
  cursor: default;
}

.DangerBtn {
  background: #ff4c4c !important;
}

.DangerBtn:hover:not(:disabled) {
  background: #e64545 !important;
}

.ConfirmText {
  font-size: 16px;
  color: #404040;
  margin: 0 0 10px 0;
  text-align: center;
}

.ConfirmHint {
  font-size: 13px;
  color: #999;
  margin: 0;
  text-align: center;
}

.MyRewardsModal,
.WithdrawModal {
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

.RewardsModal {
  max-height: 85vh;
}

.RewardsBody {
  padding: 0;
  max-height: calc(85vh - 120px);
}

.RewardsHeader {
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.RewardsSummary {
  display: flex;
  gap: 20px;
}

.RewardCard {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.RewardCardIcon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.CashIconLarge {
  background: linear-gradient(135deg, #4caf50, #66bb6a);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: #fff;
}

.CashIconLarge::after {
  content: '¥';
}

.CoinsIconLarge {
  background: linear-gradient(135deg, #ffc107, #ffd54f);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: #fff;
}

.CoinsIconLarge::after {
  content: '币';
}

.ItemsIconLarge {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: #fff;
}

.ItemsIconLarge::after {
  content: '装';
}

.RewardCardInfo {
  display: flex;
  flex-direction: column;
}

.RewardCardLabel {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

.RewardCardValue {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}

.RewardsTabs {
  display: flex;
  border-bottom: 1px solid #eef0f1;
  padding: 0 24px;
}

.RewardsTabBtn {
  padding: 16px 24px;
  background: none;
  border: none;
  font-size: 15px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
  border-bottom: 2px solid transparent;
}

.RewardsTabBtn:hover {
  color: #00aaff;
}

.RewardsTabBtn.active {
  color: #00aaff;
  border-bottom-color: #00aaff;
  font-weight: 600;
}

.RewardsContent {
  padding: 24px;
}

.SectionSubtitle {
  margin: 0 0 16px 0;
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.CashActions {
  margin-bottom: 24px;
}

.PrimaryBtn {
  padding: 12px 32px;
  background: linear-gradient(135deg, #00aaff, #00ccff);
  border: none;
  color: #fff;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.PrimaryBtn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 170, 255, 0.4);
}

.BtnIcon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.WithdrawIcon {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Cline x1='12' y1='5' x2='12' y2='19'/%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3C/svg%3E");
}

.CashRecords {
  border-top: 1px solid #eef0f1;
  padding-top: 20px;
}

.RecordsList {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.RecordItem {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fafbfc;
  border-radius: 8px;
}

.RecordIcon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
}

.IncomeIcon {
  background: #e8f5e9;
}

.IncomeIcon::after {
  content: '+';
  font-size: 20px;
  color: #4caf50;
  font-weight: bold;
}

.ExpenseIcon {
  background: #ffebee;
}

.ExpenseIcon::after {
  content: '-';
  font-size: 20px;
  color: #f44336;
  font-weight: bold;
}

.RecordInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.RecordTitle {
  font-size: 14px;
  color: #404040;
  font-weight: 500;
}

.RecordTime {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.RecordAmount {
  font-size: 16px;
  font-weight: 600;
}

.RecordAmount.income {
  color: #4caf50;
}

.RecordAmount.expense {
  color: #f44336;
}

.NoRecords,
.NoItems {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

.NoItemsIcon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%23ddd' stroke-width='1'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Cline x1='9' y1='9' x2='15' y2='9'/%3E%3Cline x1='9' y1='15' x2='15' y2='15'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
}

.NoItems .HintText {
  font-size: 12px;
  color: #00aaff;
  margin-top: 8px;
}

.ExchangeInfo {
  padding: 16px;
  background: linear-gradient(135deg, #fff8e1, #ffecb3);
  border-radius: 8px;
  margin-bottom: 24px;
}

.ExchangeRate,
.CurrentCoins {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.CurrentCoins {
  margin-bottom: 0;
}

.RateText,
.CoinsText {
  font-size: 14px;
  color: #666;
}

.RateValue {
  font-size: 16px;
  font-weight: 600;
  color: #ff9800;
}

.CoinsValue {
  font-size: 18px;
  font-weight: 600;
  color: #404040;
}

.CoinsEquivalent {
  font-size: 13px;
  color: #999;
}

.ExchangeTypeList {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.ExchangeTypeItem {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid #eef0f1;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.ExchangeTypeItem:hover {
  border-color: #00aaff;
}

.ExchangeTypeItem.selected {
  border-color: #00aaff;
  background: #e3f2fd;
}

.ExchangeTypeIcon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
}

.QCoinIcon {
  background: linear-gradient(135deg, #2196f3, #64b5f6);
  color: #fff;
}

.QCoinIcon::after {
  content: 'Q';
}

.CashExchangeIcon {
  background: linear-gradient(135deg, #4caf50, #81c784);
  color: #fff;
}

.CashExchangeIcon::after {
  content: '¥';
}

.ExchangeTypeInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.ExchangeTypeName {
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.ExchangeTypeDesc {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.ExchangeTypeCheck {
  width: 20px;
  height: 20px;
  border: 2px solid #ddd;
  border-radius: 50%;
  transition: all 0.3s;
}

.ExchangeTypeCheck.checked {
  background: #00aaff;
  border-color: #00aaff;
  position: relative;
}

.ExchangeTypeCheck.checked::after {
  content: '';
  position: absolute;
  top: 5px;
  left: 6px;
  width: 6px;
  height: 10px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.ExchangeAmount {
  border-top: 1px solid #eef0f1;
  padding-top: 20px;
}

.AmountInputWrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.AmountInput {
  flex: 1;
  height: 48px;
  padding: 0 16px;
  border: 1px solid #e6e7eb;
  border-radius: 8px;
  font-size: 16px;
  color: #404040;
  outline: none;
  transition: border-color 0.3s;
}

.AmountInput:focus {
  border-color: #00aaff;
}

.AmountUnit {
  font-size: 14px;
  color: #666;
  padding-right: 8px;
}

.QuickAmounts,
.QuickWithdrawAmounts {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.QuickAmountBtn {
  padding: 8px 20px;
  background: #f5f6f8;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.QuickAmountBtn:hover {
  background: #eef0f1;
  color: #404040;
}

.ExchangePreview {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #e8f5e9;
  border-radius: 8px;
  margin-bottom: 20px;
}

.PreviewLabel {
  font-size: 14px;
  color: #666;
}

.PreviewValue {
  font-size: 18px;
  font-weight: 600;
  color: #4caf50;
}

.ExchangeActions {
  display: flex;
  justify-content: flex-end;
}

.ExchangeBtn:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.ItemsHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.ItemsCount {
  font-size: 13px;
  color: #999;
}

.ItemsList {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ItemCard {
  display: flex;
  align-items: center;
  padding: 16px;
  background: #fafbfc;
  border-radius: 8px;
  gap: 16px;
}

.ItemIcon {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.Item-王者荣耀 {
  background: linear-gradient(135deg, #ff6b6b, #ffa502);
}

.Item-原神 {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
}

.Item-和平精英 {
  background: linear-gradient(135deg, #00b894, #55efc4);
}

.ItemInfo {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ItemName {
  margin: 0;
  font-size: 15px;
  color: #404040;
  font-weight: 600;
}

.ItemGame {
  margin: 0;
  font-size: 13px;
  color: #00aaff;
}

.ItemValidity {
  margin: 0;
  font-size: 12px;
  color: #999;
}

.ItemCode {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.CodeLabel {
  font-size: 12px;
  color: #999;
}

.CodeValueWrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.CodeValue {
  width: 180px;
  padding: 10px 12px;
  background: #fff;
  border: 1px solid #e6e7eb;
  border-radius: 4px;
  font-size: 14px;
  color: #404040;
  font-family: 'Courier New', monospace;
  letter-spacing: 1px;
}

.CopyBtn {
  padding: 10px 16px;
  background: #00aaff;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  color: #fff;
  cursor: pointer;
  transition: background 0.3s;
}

.CopyBtn:hover {
  background: #0099e5;
}

.WithdrawModalContent {
  width: 480px;
}

.WithdrawInfo {
  padding: 16px;
  background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
  border-radius: 8px;
  margin-bottom: 20px;
}

.WithdrawBalance {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 12px;
}

.BalanceLabel {
  font-size: 14px;
  color: #666;
}

.BalanceValue {
  font-size: 28px;
  font-weight: 700;
  color: #4caf50;
}

.WithdrawTip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 4px;
}

.TipIcon {
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ff9800' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='8' x2='12' y2='12'/%3E%3Cline x1='12' y1='16' x2='12.01' y2='16'/%3E%3C/svg%3E") no-repeat center;
}

.TipText {
  font-size: 12px;
  color: #ff9800;
}

.WithdrawMethodList {
  display: flex;
  gap: 16px;
}

.WithdrawMethodItem {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: 2px solid #eef0f1;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.WithdrawMethodItem:hover {
  border-color: #00aaff;
}

.WithdrawMethodItem.selected {
  border-color: #00aaff;
  background: #e3f2fd;
}

.MethodIcon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

.AlipayIcon {
  background: linear-gradient(135deg, #1677ff, #4096ff);
  color: #fff;
}

.AlipayIcon::after {
  content: '支';
}

.WechatIcon {
  background: linear-gradient(135deg, #07c160, #22c55e);
  color: #fff;
}

.WechatIcon::after {
  content: '微';
}

.MethodName {
  font-size: 14px;
  color: #404040;
  font-weight: 500;
}

.MethodCheck {
  width: 18px;
  height: 18px;
  border: 2px solid #ddd;
  border-radius: 50%;
  margin-left: auto;
  transition: all 0.3s;
}

.MethodCheck.checked {
  background: #00aaff;
  border-color: #00aaff;
  position: relative;
}

.MethodCheck.checked::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 5px;
  width: 5px;
  height: 8px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.WithdrawAmountWrapper {
  position: relative;
}

.CurrencySymbol {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  font-weight: 600;
  color: #404040;
}

.WithdrawAmountWrapper .AmountInput {
  padding-left: 36px;
}

.RewardSummaryItem {
  cursor: pointer;
  transition: all 0.3s;
}

.RewardSummaryItem:hover {
  background: #f5f6f8;
}
</style>
