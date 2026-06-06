<template>
  <div class="elsa-upgrade">
    <CommonLoading v-if="!loaded&&isGlobalLoading"/>
    <ProfileSidebar :email="email" :referer-landing-page="$parent.refererLandingPage" :focus-tab="focusTab"/>
    <div class="subscription">
      <div class="header">
        <ProfileCommonTitle
          custom-class="title"
          :text="$t('profile.purchases')"
        />
        <p>{{email}}<br><a href="javascript:void(0)" @click="$parent.logOut">{{$t('profile.logout')}}</a></p>
      </div>
      <hr>
      <div v-if="is_b2b">
        <ProfileCommonMessage
          :text="$t('profile.b2b_not_supported')"
        />
      </div>
      <div v-else-if="loaded" class="content">
        <div class="plans">
          <ProfileCurrentPlan :info="currentInfo" :has-addon="hasAddon"/>
          <ProfileQRcode
            v-if="showInApp"
            :media-source-app="mediaSourceApp"
            :tier="currentInfo.code"
          />
          <div v-else-if="!isGlobalLoading && !hasAddon">
            <ProfilePackageOptions
            :package-options=_packageOptions
            @optionSelect=selectOption
            />
            <template v-if="isLifetime">
              <ProfileCommonProLTUnusedMoney
                :info="retrievedUnusedMoney"
                :package-options=_packageOptions
              ></ProfileCommonProLTUnusedMoney>
            </template>
            <template v-else>
              <ProfileCommonUnusedMoney
                v-if="retrievedUnusedMoney && retrievedUnusedMoney.total > 0 && !isCatalogEmpty"
                :info="retrievedUnusedMoney"
              />
            </template>
            <div v-if="isCatalogEmpty && !hasAddon" class="text-base lg:text-xl text-slate-900 font-medium">
              {{$t('profile.no_option_message')}}
            </div>
            <ProfileCommonButton v-if="!isCatalogEmpty" :text="$t('profile.continue')" @click="moveToCheckout"/>
          </div>
        </div>
        <ProfileBenefits
          v-if="benefits !== null && benefits.length>0"
          :items="benefits"
          :title="$t('profile.premium_benefits')"
        />
      </div>
    </div>
  </div>
</template>

<script>
  import { mapState, mapGetters, mapActions } from 'vuex'
  import { API_UPGRADE_GET_PACKAGE, API_UPGRADE_GET_UNUSED_MONEY, API_ENTITLEMENT } from '@/constants/apiUrl'
  import { PROFILE_UPGRADE_API, PROFILE_UNUSED_MONEY, PROFILE_TIER } from '@/constants/profile'
  export default {
    name: 'Profile',
    layout: 'elsa',
    data () {
      return {
        screenType: 'subscription',
        focusTab: 'purchase',
        loaded: false,
        retrievedLocalStorageData: null,
        retrievedUpgradeData: null,
        retrievedUnusedMoney: null,
        retrievedTier: null,
        selectedCatalog: 0,
        selectedVariant: 0,
        inAppStoreList: ['ios', 'ios-sandbox', 'android', 'google_play', 'apple_store ']
      }
    },
    head() {
      return {
      title: 'ELSA | PREMIUM UPGRADE'
      }
    },
    computed: {
      ...mapState(['isGlobalLoading', 'country']),
      ...mapGetters('auth3', ['sessionToken', 'email', 'page', 'mediaSourceApp', 'is_b2b']),
      _packageOptions() {
        if (this.retrievedUpgradeData == null) return [];
        return this.retrievedUpgradeData.catalogs;
      },
      benefits() {
        return this._packageOptions.length>0?this._packageOptions[this.selectedCatalog].benefits:[];
      },
      currentInfo() {
        if (this.retrievedTier == null) return {};
        return this.retrievedTier.tier;
        // {
        //   "code": "premium",
        //   "start_at": 1692786180,
        //   "expire_at": 1695464580
        // }
      },
      showInApp() {
        return (this.currentInfo.code  === 'pro' && this.isInApp) || this.currentInfo.code === 'premium';
      },
      isInApp() {
        if (this.retrievedTier == null) return false;
        if (this.retrievedTier.tier && this.retrievedTier.tier.code === 'pro' && !this.retrievedTier.tier.expire_at) return false;
        for (let i = 0; i < this.retrievedTier.transactions.length; i++) {
          const element = this.retrievedTier.transactions[i];
          let expiredAt = 0;
          try {
            expiredAt = this.addDurationToTimestamp(element.created_at, element.duration);
          } catch (error) {
            this.callClientLog(error.message)
          }
          if (element.status === 'granted' && this.inAppStoreList.includes(element.store) && element.interval === 'subscription' && !this.isExpired(expiredAt))
            return true;
        }
        return false;
      },
      hasAddon() {
        if (this.retrievedTier == null) return false;
        for (let i = 0; i < this.retrievedTier.transactions.length; i++) {
          const element = this.retrievedTier.transactions[i];
          if (element.status === 'granted' && element.catalog === 'ai_role_play_sa' && element.duration === 'lifetime') return true;
        }
        return false;
      },
      isLifetime() {
        // if (this.retrievedTier == null) return false;
        if (this.retrievedTier && this.retrievedTier.tier && this.retrievedTier.tier.code === 'pro' && !this.retrievedTier.tier.expire_at) return true;
        return false;
      },
      isCatalogEmpty() {
        return this._packageOptions.length === 0;
      },
      isMobile() {
        if (process.client && window) {
          return window.innerWidth < 840;
        }
        return false;
      }
    },
    async mounted() {
      this.setGlobalLoading(true);
      if (!this.email) await this.initUserInfoFromLocal();
      this.setGlobalLoading(false);
      this.setCountry(this.page.country);
      if (!this.sessionToken) this.$parent.handleSessionExpired();
      else if (!this.is_b2b) {
        await this.getBeData();
      } else {
        this.loaded = true;
      }
    },
    methods: {
      ...mapActions('auth3', ['initUserInfoFromLocal', 'loginWithUserInfo']),
      ...mapState('auth3', ['user']),
      ...mapActions(['setGlobalLoading', 'setCountry']),
      isExpired(expireAt) {
        if (Number(expireAt) < Date.now()/1000) return true;
        return false;
      },
      async getBeData() {
        let siteCode = 'main-website-product'
        let country = 'US'
        let language = 'en'
        if (this.page.pageId) {
          siteCode = encodeURIComponent(this.page.pageId)
        }
        if (this.page.country) {
          country = this.page.country
        }
        if (this.page.language) {
          language = this.page.language
        }
        const urlGetPackage = process.env.beURL + API_UPGRADE_GET_PACKAGE.replace('<site_id>', siteCode).replace('country=US&language=en', `country=${country}&language=${language}`)
        // const packages = await this.callApi(urlGetPackage, this.sessionToken);
        const urlGetUnusedMoney = process.env.paymentURL + API_UPGRADE_GET_UNUSED_MONEY.replace('currency=vnd', `currency=${this.page.currency || this.page.prices?.currency || ''}`)
        // const money = await this.callApi(urlGetUnusedMoney, this.sessionToken);
        const urlEntitlement = process.env.beURL + API_ENTITLEMENT;
        // const tier = await this.callApi(urlEntitlement, this.sessionToken);

        const [packages, money, tier] = await Promise.all([
          this.callApi(urlGetPackage, this.sessionToken),
          this.callApi(urlGetUnusedMoney, this.sessionToken),
          this.callApi(urlEntitlement, this.sessionToken)
        ])
        this.retrievedUpgradeData = packages;
        this.retrievedUnusedMoney = money;
        this.retrievedTier = tier;
        this.logNoOption()
        this.loaded = true;
        if (packages) this.saveAPIData(PROFILE_UPGRADE_API, packages);
        if (money) this.saveAPIData(PROFILE_UNUSED_MONEY, money);
        if (tier) {
          this.saveAPIData(PROFILE_TIER, tier);
          if (tier?.tier.code === 'premium') {
            this.loginWithUserInfo({
              ...this.user,
              profile: {
                ...this.user.profile,
                nova_mode: true
              }
            })
          } else if (tier?.tier.code === 'pro' && tier?.tier?.expire_at === null) {
            this.loginWithUserInfo({
              ...this.user,
              profile: {
                ...this.user.profile,
                nova_mode: true
              }
            })
          }
        }
        this.pageLoadEvent();
      },
      addDurationToTimestamp(timestamp, duration) {
        // Convert timestamp to milliseconds since epoch
        const date = new Date(timestamp * 1000);
        const unitList = ['days', 'months', 'years', 'weeks', 'day', 'month', 'year', 'week'];
        const numberList = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
        const numbers = numberList.reduce((acc, cur, i) => {
          acc[cur] = i + 1;
          return acc;
        }, {});
        // combine numberList and unitList to create a list of possible durations
        const durationList = unitList.reduce((acc, cur) => {
          numberList.forEach(number => {
            acc.push(`${number}_${cur}`);
          });
          return acc;
        }, []);
        const parts = duration.split('_');
        let number, unit;
        if(durationList.includes(duration)) {
        // Extract number and unit from the duration string
          number = numbers[parts[0]];
          unit = parts[1].toLowerCase();
        }
        else if(parts[0].toLowerCase() === 'custom') {
          number = parseInt(parts[1]);
          unit = 'days';
        }
        else if(parts[0].toLowerCase() === 'lifetime') {
          unit = 'lifetime'
        }
        else {
          unit = null;
        }

        // Add the duration based on the unit
        switch (unit) {
          case 'days':
            date.setDate(date.getDate() + number);
            break;
          case 'months':
            date.setMonth(date.getMonth() + number);
            break;
          case 'years':
            date.setFullYear(date.getFullYear() + number);
            break;
          case 'weeks':
            date.setDate(date.getDate() + number * 7);
            break;
          case 'day':
            date.setDate(date.getDate() + number);
            break;
          case 'month':
            date.setMonth(date.getMonth() + number);
            break;
          case 'year':
            date.setFullYear(date.getFullYear() + number);
            break;
          case 'week':
            date.setDate(date.getDate() + number * 7);
            break;
          case 'lifetime':
            break;
          default:
            throw new Error(`Invalid duration unit:  ${duration}`);
        }

        // Return the new timestamp in seconds
        return Math.floor(date.getTime() / 1000);
      },
      logNoOption() {
        try {
          if (this.isCatalogEmpty || this.isInApp  || this.showInApp) {
            const info = {
              'email': this.email,
              'showInApp': this.showInApp,
              'tier': this.currentInfo,
              'page': this.page,
              'options': this.retrievedUpgradeData,
              'unused_money': this.retrievedUnusedMoney,
            }
            this.callClientLog(info)
          }
        } catch (error) {

        }

      },
      callClientLog(info) {
        const bodyFormData = new FormData();
        bodyFormData.append('level', 'warn');
        bodyFormData.append('message', JSON.stringify(info));
        this.$axios({
          method: 'post',
          url: `${process.env.websiteURL}/internal/logit`,
          withCredentials: false,
          crossdomain: true,
          data: bodyFormData
        });
      },
      selectOption(index1, index2) {
        this.selectedCatalog = index1;
        this.selectedVariant = index2;
      },
      async callApi(url, token, output) {
        if (!token) return null;
        this.setGlobalLoading(true)
        try {
          const headers = { 'x-session-token': token }
          const { data } = await this.$axios.get(url, { headers })
          return data;
        } catch (error) {
          if (error?.response?.status === 401) {
            this.$parent.handleSessionExpired();
            return null;
          }
        } finally {
          this.setGlobalLoading(false)
        }
      },
      saveAPIData(name, data) {
        localStorage.setItem(name, JSON.stringify(data));
      },
      moveToCheckout() {
        const query = Object.assign({}, this.$route.query, { catalog: this.selectedCatalog, variant: this.selectedVariant })
        this.$router.push({ path: `/${this.$i18n.locale}/profile/upgrade-checkout/`, query })
        const selectedPackage = this._packageOptions[this.selectedCatalog].variants[this.selectedVariant].interface.package;
        if(this.$parent.sendAppsFlyerEvent) this.$parent.sendAppsFlyerEvent('profile_click', this.currentInfo.code , selectedPackage, null);
      },
      getStore() {
        if (this.retrievedTier == null) return null;
        for (let i = 0; i < this.retrievedTier.transactions.length; i++) {
          const element = this.retrievedTier.transactions[i];
          if (element.status === 'granted' && this.inAppStoreList.includes(element.store) && element.interval === 'subscription') return 'App';
        }
        return 'Web';
      },
      pageLoadEvent() {
        const store = this.getStore();
        if(this.$parent.sendAppsFlyerEvent) this.$parent.sendAppsFlyerEvent('profile_load', this.currentInfo.code , null, store);
      }
    }
  }
</script>


<style lang="scss" scoped>

  .elsa-upgrade {
    display: flex;
    gap: 2.5em;
    font-size: 10px;
    min-height: 100vh;
  }
  .subscription {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      position: relative;
      align-items: center;
      justify-content: flex-start;
      width: 84.5%;
      padding-right: 4em;
      padding-top: 2.4em;

      .elsa-button {
        margin-top: 1.35em;
      }
      .header {
        position: relative;
        width: 100%;
        height: auto;
        background: #FFFFFF;
        display: flex;
        justify-content: space-between;
        align-items: center;

        p {
          text-align: right;
          font-size: 1.4em;
          font-weight: 500;
          a {
            color: red;
          }
        }
      }
      hr {
        margin: 2em auto 2.4em;
        width: 100%;
      }
      .content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        width: 100%;
        gap: 4em;
          .plans {
            width: 49.25%;
            min-width: 49.25%;
            margin-bottom: 30px;
          }
      }
  }
  @media (max-width: 1180px) {
    .subscription {
      width: 100%;
      .content {
        flex-direction: column;
        .plans {
          min-width: 100%;
        }
      }
    }
  }

  @media (max-width: 840px) {
    .elsa-upgrade {
      flex-direction: column;
      gap: 0;
      font-size: 10px;
    }
    .subscription {
      padding: 1.6em 2.4em;
      gap: 2.4em;
      .header {
        p {
          display: none;
        }
      }
      hr {
        display: none;
      }
      .content {
        .plans {
          min-width: 100%;
        }
      }
    }

  }
  /* for extra-screen */
	@media (min-width: 1440px) {
		.elsa-upgrade {
			font-size: 0.6944444444vw;
		}
	}
  </style>
