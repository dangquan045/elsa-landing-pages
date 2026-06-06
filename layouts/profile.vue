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
            <div  v-if="loaded" class="content">
                <Nuxt />
            </div>
        </div>
    </div>
  </template>
  
  <script>
  import { mapState } from 'vuex'
  export default {
    head: () => ({
      title: 'ELSA | APP',
    }),
    computed: {
      ...mapState(['isGlobalLoading']),
    },
  }
  </script>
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