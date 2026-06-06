<template>
    <div class="elsa-upgrade">
        <CommonLoading v-if="!loaded&&isGlobalLoading"/>
        <ProfileSidebar :email="email" :referer-landing-page="$parent.refererLandingPage" :focus-tab="focusTab"/>
        <div class="subscription">
            <div class="header">
                <ProfileCommonTitle
                custom-class="title"
                :text="$t('profile.account')"
                />
                <p>{{email}}<br><a href="javascript:void(0)" @click="$parent.logOut">{{$t('profile.logout')}}</a></p>
            </div>
            <hr>
            <div  v-if="loaded" class="content">

                <ProfileScreenAccountDelete v-if="deleteScreen" @cancel="screenType=INFO"/>
                <template v-else>
                    <ProfileAccountInfo :user="user"/>
                    <div class="actions">
                        <span class="delete" @click="screenType=DELETE">Delete my account</span>
                        <span class="export">Export my data</span>
                    </div>
                </template>
            </div>
        </div>
    </div>
  </template>
  <script>
  import { mapState, mapGetters, mapActions } from 'vuex'
  const INFO = 'info';
  const DELETE = 'delete';
  const DOWNLOAD = 'download';
  export default {
    data() {
      return {
        loaded: false,
        focusTab: 'account',
        screenType: INFO,
        errorMsg: '',
        INFO,
        DELETE,
        DOWNLOAD
      }
    },
    head () {
      return {
        title: 'ELSA - Account'
      }
    },
    computed: {
        ...mapState(['isGlobalLoading', 'country']),
        ...mapState('auth3', ['isLoggedIn', 'user']),
        ...mapGetters('auth3', ['sessionToken', 'email', 'page', 'mediaSourceApp']),
        languageCode() {
            return this.$i18n.locale
        },
        deleteScreen() {
            return this.screenType === DELETE;
        },
        downloadScreen() {
            return this.screenType === DOWNLOAD;
        }
    },
    async mounted() {
        this.setGlobalLoading(true);
        if (!this.email) await this.initUserInfoFromLocal();
        this.setGlobalLoading(false);
        if (!this.sessionToken) this.$parent.handleSessionExpired();
        if (!this.user.username) this.callAccountInfoApi();
        this.loaded = true;
    },
    methods: {
        ...mapActions(['setGlobalLoading']),
        ...mapActions('auth3', ['initUserInfoFromLocal', 'updateUserInfo']),
        callAccountInfoApi() {
            this.setGlobalLoading(true)
            const accountApi = process.env.beURL + '/user/api/v1/account';
            const headers = { 'x-session-token': this.sessionToken }
            this.$axios.get(accountApi, {headers})
            .then((response) => {
                this.updateUserInfo(response.data);
            })
            .catch((error) => {
                if (error?.response?.status === 401) {
                    this.$parent.handleSessionExpired();
                    return null;
                }
                const errorStatus = error.response.status
                this.errorMsg = this.deleteErrormessage(errorStatus) || error.response.data.message
                this.$emit('onError', this.errorMsg)
            })
            .finally(() => {
                this.setGlobalLoading(false)
            })
        }
    },
  }
  </script>
  <style lang="scss" scoped>
  .actions {
    display: flex;
    font-size: 10px;
    width: 56em;
    max-width: 100%;
    margin-top: 1.6em;
    justify-content: space-between;
  }
  .delete {
    color: var(--light-colour-typography-content-icons-error, #DD3F44);
    font-family: SF Pro Display;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 1.5; /* 150% */
    cursor: pointer;
  }
  .export {
    color: var(--light-colour-typography-content-icons-link, #3CADFF);
    /* Speech Analyzer -> SF Pro/Body -> Bold */
    font-family: SF Pro Display;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 1.6; /* 150% */
    cursor: pointer;
  }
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
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        // gap: 4em;
          .plans {
            width: 49.25%;
            min-width: 49.25%;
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
  @media (max-width: 840px){
    .actions {
        font-size: 8px;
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
