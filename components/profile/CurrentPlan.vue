<template>
  <div class="current-plan">
    <ProfileCommonTitle
      text="Current membership"
      custom-class="title"
    />
    <template v-if="!nova_mode">
      <ProfileCommonClassicMessage
        :title="$t('profile.classic_mess.title')"
        :text="$t('profile.classic_mess.text')"
      />
    </template>
    <div class="content">
      <div class="info">
        <div class="left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1ZM17.2071 9.70711C17.5976 9.31658 17.5976 8.68342 17.2071 8.29289C16.8166 7.90237 16.1834 7.90237 15.7929 8.29289L10.5 13.5858L8.20711 11.2929C7.81658 10.9024 7.18342 10.9024 6.79289 11.2929C6.40237 11.6834 6.40237 12.3166 6.79289 12.7071L9.79289 15.7071C10.1834 16.0976 10.8166 16.0976 11.2071 15.7071L17.2071 9.70711Z" fill="#44BC77"/>
          </svg>
          <p class="name">{{ name }} <span v-if="(info.code=='pro' && !expire)">- {{ $t('profile.lifetime') }}</span></p>
        </div>
        <div class="right">
            <p v-if="expire" class="title">{{$t('profile.next_billing_date')}}</p>
            <p class="value">{{expire}}</p>
        </div>
      </div>
    </div>

    <div v-if="hasAddon" class="content">
      <div class="info">
        <div class="left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1ZM17.2071 9.70711C17.5976 9.31658 17.5976 8.68342 17.2071 8.29289C16.8166 7.90237 16.1834 7.90237 15.7929 8.29289L10.5 13.5858L8.20711 11.2929C7.81658 10.9024 7.18342 10.9024 6.79289 11.2929C6.40237 11.6834 6.40237 12.3166 6.79289 12.7071L9.79289 15.7071C10.1834 16.0976 10.8166 16.0976 11.2071 15.7071L17.2071 9.70711Z" fill="#44BC77"/>
          </svg>
          <p class="name2">{{ $t('profile.ai_role_play_sa') }} <span v-if="!expire">- {{ $t('profile.lifetime') }}</span></p>

        </div>
        <div class="right">
            <p v-if="expire" class="title">{{$t('profile.next_billing_date')}}</p>
            <p class="value">{{expire}}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  props: {
    info: {
      type: Object,
      default: () => {},
    },
    hasAddon: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
    }
  },
  computed: {
    ...mapGetters('auth3', ['nova_mode']),
    name() {
      const mapp = {
        pro: this.$t('profile.elsa_pro'),
        premium: this.$t('profile.elsa_premium'),
        free: this.$t('profile.elsa_free')
      }
      return mapp[this.info?.code] || ''
    },
    expire() {
      if (!this.info?.expire_at) return '';
      return (new Date(this.info?.expire_at * 1000)).toDateString();
    }
  }
}
</script>

<style lang="scss" scoped>

.current-plan {
  width: 100%;
  .name2 {
    font-size: 1.8em;
    letter-spacing: -0.25px;
    background: linear-gradient(292deg, #713FF4 25.14%, #CD55FF 104.99%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 500;
  }
  .title {
    font-size: 2.4em;
    text-align: left;
    letter-spacing: -0.0175em;
  }
  .content {
    position: relative;
    height: auto;
    margin: auto;
    margin-top: 1.6em;
    border-radius: 1.2em;
    border: 0.24em solid #D7D6D6;
    padding: 1.6em 2.4em;
    .info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .left {
        display: flex;
        gap: 2em;
        align-items: center;
        svg {
          width: 2.4em;
          height: 2.4em;
          flex-shrink: 0;
        }
      }
      .right {
        flex-direction: column;
        display: flex;
      }
      .name {
        font-size: 1.8em;
        letter-spacing: -0.25px;
        background: linear-gradient(315deg, #FC2AC2 0%, #FFB84E 100%);
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: 500;
      }
      .title  {
        font-size: 1.6em;
      }
      .value {
        font-size: 1.6em;
        font-weight: 600;
        text-align: right;
      }
    }
  }
}

@media (max-width: 840px) {
  .current-plan {
    .name2 {
      font-size: 1.6em;
    }
    .title {
      font-size: 2em;
    }
    .content {
      padding: 1.2em 1.6em;
      .info {
        .left {
          gap: 1.2em;
        }
      }
    }
  }
}

</style>
