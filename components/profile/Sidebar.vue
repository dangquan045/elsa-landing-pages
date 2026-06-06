<template>
 <div class="navig-bar">
	<div class="topbar">
		<div class="topbar__left">
			<a href="https://elsaspeak.com/en/" aria-current="page" class="nuxt-link-exact-active nuxt-link-active">
				<img class="logo-img" src="https://d1t11jpd823i7r.cloudfront.net/homepage/exp-logo.svg" alt="Logo">
			</a>
		</div>
		<button class="elsa-navbar-toggler" type="button" @click="togglerNav()">
			<span class="navbar-toggler-icon">
				<svg xmlns="http://www.w3.org/2000/svg" width="25" height="20" viewBox="0 0 25 20" fill="none">
					<path d="M23.5275 20.0004C23.9014 20.0123 24.2649 19.8769 24.5399 19.6234C24.8149 19.37 24.9794 19.0187 24.9981 18.6451C25.0167 18.2716 24.8879 17.9057 24.6394 17.6261C24.391 17.3466 24.0427 17.1758 23.6695 17.1504L23.5275 17.1444H2.46654C2.09294 17.133 1.72979 17.2687 1.45515 17.5222C1.18051 17.7757 1.01631 18.1269 0.997839 18.5002C0.979369 18.8735 1.10811 19.2392 1.35638 19.5186C1.60466 19.798 1.95264 19.9689 2.32554 19.9944L2.46654 20.0004H23.5275ZM15.4965 11.4284C15.6896 11.4373 15.8825 11.4069 16.0636 11.3391C16.2446 11.2713 16.41 11.1675 16.5498 11.034C16.6895 10.9004 16.8008 10.74 16.8768 10.5622C16.9528 10.3845 16.992 10.1932 16.992 9.99991C16.992 9.8066 16.9528 9.61531 16.8768 9.43758C16.8008 9.25984 16.6895 9.09937 16.5498 8.96585C16.41 8.83233 16.2446 8.72854 16.0636 8.66074C15.8825 8.59295 15.6896 8.56255 15.4965 8.57141H2.49654C2.30344 8.56255 2.11055 8.59295 1.92952 8.66074C1.7485 8.72854 1.5831 8.83233 1.44332 8.96585C1.30354 9.09937 1.19228 9.25984 1.11627 9.43758C1.04025 9.61531 1.00106 9.8066 1.00106 9.99991C1.00106 10.1932 1.04025 10.3845 1.11627 10.5622C1.19228 10.74 1.30354 10.9004 1.44332 11.034C1.5831 11.1675 1.7485 11.2713 1.92952 11.3391C2.11055 11.4069 2.30344 11.4373 2.49654 11.4284H15.4965ZM2.99654 2.85841H23.4965C23.885 2.86753 24.2613 2.72204 24.5425 2.45389C24.8238 2.18575 24.9871 1.8169 24.9965 1.42841C24.9866 1.04027 24.8231 0.671927 24.5418 0.404212C24.2606 0.136497 23.8847 -0.00872646 23.4965 0.000406076H2.49654C2.10838 -0.00872646 1.73245 0.136497 1.45124 0.404212C1.17002 0.671927 1.0065 1.04027 0.996541 1.42841C1.00461 1.79165 1.14801 2.13878 1.39865 2.40182C1.64929 2.66485 1.98911 2.82483 2.35154 2.85041L2.49654 2.85741L2.99654 2.85841Z" fill="#8793A5"/>
				</svg>
			</span>
		</button>
		<div class="topbar__menu" :class="{ d_flex: showMenu }">
			<a class="menu-item" :class="{ active: focusTab=='purchase' }" @click="moveToProfile">
				<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M10.3374 0.987538C10.1158 0.941979 9.88738 0.941979 9.66586 0.987538C9.4098 1.0402 9.18093 1.16839 8.99898 1.2703L8.94938 1.29801C8.40435 1.60081 7.71945 1.9814 7.00193 2.38016L14.471 6.52962L16.4119 5.43787C16.7514 5.24688 16.9212 5.15138 16.9774 5.02613C17.0264 4.91694 17.0261 4.79195 16.9765 4.68301C16.9197 4.55804 16.7496 4.46349 16.4093 4.27439C15.0082 3.49555 12.5229 2.11418 11.0538 1.29801L11.0042 1.2703C10.8223 1.16839 10.5934 1.0402 10.3374 0.987538Z" fill="#3CADFF"/>
					<path d="M12.7657 7.48884L5.28634 3.33366C4.65323 3.68555 4.06282 4.01372 3.59385 4.2744C3.25365 4.4635 3.08355 4.55806 3.0267 4.68302C2.97715 4.79196 2.97683 4.91695 3.02584 5.02614C3.08204 5.15139 3.25181 5.24689 3.59135 5.43788L9.67474 8.85981C9.79396 8.92687 9.85357 8.96041 9.91678 8.97354C9.97271 8.98517 10.0304 8.98517 10.0864 8.97354C10.1496 8.96041 10.2092 8.92687 10.3284 8.85981L12.7657 7.48884Z" fill="#3CADFF"/>
					<path d="M18.3315 7.40844C18.3312 7.03484 18.3311 6.84803 18.2523 6.73896C18.1835 6.6438 18.0778 6.58205 17.9612 6.56889C17.8275 6.55381 17.6644 6.64558 17.3381 6.82911L11.1748 10.296C11.051 10.3656 10.9892 10.4004 10.9442 10.4496C10.9043 10.4932 10.8742 10.5447 10.8558 10.6007C10.8349 10.6641 10.8349 10.7351 10.8349 10.877V17.6898C10.8349 18.0624 10.8349 18.2487 10.9133 18.3577C10.9817 18.4528 11.0869 18.5148 11.2032 18.5284C11.3365 18.544 11.4989 18.4538 11.8237 18.2734C13.2123 17.5024 15.7362 16.1008 17.2205 15.2762L17.2731 15.2471C17.4657 15.1411 17.7079 15.0076 17.8939 14.8058C18.0547 14.6314 18.1764 14.4246 18.2508 14.1993C18.3369 13.9387 18.3359 13.6622 18.3351 13.4423L18.3349 13.3822C18.3349 11.7463 18.3328 8.96357 18.3315 7.40844Z" fill="#3CADFF"/>
					<path d="M8.8 18.5284C8.66668 18.5439 8.5043 18.4538 8.17953 18.2734C6.7909 17.5024 4.26704 16.1008 2.78272 15.2762L2.73007 15.2471C2.53747 15.141 2.2953 15.0077 2.10933 14.8058C1.94854 14.6314 1.82685 14.4246 1.75242 14.1993C1.66632 13.9387 1.66733 13.6622 1.66813 13.4423L1.66828 13.3822C1.66828 11.7463 1.67039 8.9636 1.67169 7.40848C1.672 7.03486 1.67216 6.84805 1.75095 6.73898C1.81968 6.64382 1.92537 6.58207 2.04202 6.56891C2.17572 6.55383 2.33886 6.6456 2.66514 6.82913L8.82845 10.296C8.95216 10.3656 9.01403 10.4004 9.05905 10.4496C9.09889 10.4932 9.12902 10.5447 9.14745 10.6008C9.16827 10.6641 9.16827 10.7351 9.16827 10.8771V17.6897C9.16827 18.0624 9.16827 18.2487 9.08992 18.3577C9.02156 18.4528 8.91633 18.5148 8.8 18.5284Z" fill="#3CADFF"/>
				</svg>
				{{$t('profile.purchases')}}			
			</a>
			<a class="menu-item" :class="{ active: focusTab=='account' }" @click="moveToAccount">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
					<path fill-rule="evenodd" clip-rule="evenodd" d="M5.83398 7.91634C5.83398 5.61515 7.69946 3.74967 10.0007 3.74967C12.3018 3.74967 14.1673 5.61515 14.1673 7.91634C14.1673 10.2175 12.3018 12.083 10.0007 12.083C7.69946 12.083 5.83398 10.2175 5.83398 7.91634Z" fill="#BCBBC7"/>
					<path fill-rule="evenodd" clip-rule="evenodd" d="M10.0007 0.833008C4.93804 0.833008 0.833984 4.93706 0.833984 9.99967C0.833984 15.0623 4.93804 19.1663 10.0007 19.1663C15.0633 19.1663 19.1673 15.0623 19.1673 9.99967C19.1673 4.93706 15.0633 0.833008 10.0007 0.833008ZM2.50065 9.99967C2.50065 5.85754 5.85851 2.49967 10.0007 2.49967C14.1428 2.49967 17.5006 5.85754 17.5006 9.99967C17.5006 11.8506 16.8302 13.5449 15.7188 14.853C14.9554 13.9258 13.7976 13.333 12.5007 13.333H7.50069C6.20371 13.333 5.04598 13.9258 4.28252 14.8531C3.17115 13.545 2.50065 11.8506 2.50065 9.99967Z" fill="#BCBBC7"/>
				</svg>
				{{$t('profile.account')}}			
			</a>
			
			<p class="mobile-only menu-item">{{email}}</p>
			<a class="menu-item logout mobile-only" href="javascript:void(0)" @click="$parent.$parent.logOut">{{$t('profile.logout')}}</a>
		</div>
	</div>
</div>
</template>

<script>
export default {
  props: {
	email: {
		type: String,
		default: ''
	},
	refererLandingPage: {
		type: String,
		default: ''
	},
	focusTab: {
		type: String,
		default: ''
	},
  },
  data: () => ({
    showMenu: false,
  }),
  methods: {
    togglerNav() {
      this.showMenu = !this.showMenu
    },
    jumpToAnchor(path, hash) {
      if (window.location.hash === `#${hash}`) {
        history.replaceState(null, null, ' ');
        window.location.hash = hash;
      } else {
        this.$router.push({ path, hash });
      }
    },
	moveToAccount() {
		this.$router.push({ path: `/${this.$i18n.locale}/profile/account` })
    },
	moveToProfile() {
		this.$router.push({ path: `/${this.$i18n.locale}/profile` })
    },
  },
}
</script>

<style lang="scss" scoped>
	.navig-bar {
		background-color: white;
		z-index: 99;
		display: flex;
		width: 15.55%;
		justify-content: center;
		font-size: 10px;
		min-width: 200px;
	}

	.topbar {
		width: 100%;
		color: #121131;
		background-color: #F7F7F7;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		flex-wrap: nowrap;
		box-sizing: border-box;
		padding: 1em 0;
		gap: 4em;
	}

	.topbar__left {
		display: flex;
		align-items: center;
		.logo-img {
			width: 16.4em;
		}
	}

	.topbar__menu {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-start;
		gap: 1.6em;
		flex-basis: 100%;
		 .menu-item {
			color: #1F1D44;
			font-size: 1.6em;
			font-weight: 500;
			text-decoration: none;
			display: flex;
			align-items: center;
			gap: 1em;
			text-decoration: none;
			color: #8793A5;
			padding: 0.75em 1.5em;
			cursor: pointer;
			// :hover{
			// 	background: #E2F3FF;
			// 	padding: 0.75em 1.5em;
			// 	border-radius: 0.5em;
			// 	color: #322F65;
			// }
			svg {
				width: 1.25em;
				height: 1.25em;
			}
		}
		.active {
			background: #E2F3FF;
			border-radius: 0.5em;
			color: #3CADFF;
		}
	}
	.elsa-navbar-toggler {
		display: none;
		border: none;
		background-color: transparent;
	}

	.mobile-only {
		display: none!important;
	}
	@media screen and (max-width: 1180px) {
		.topbar__menu {
			.menu-item {
				font-size: 1.2em;
			}
		}
		.topbar__left {
			.logo-img {
				width: 12.4em;
			}
		}
	}

	@media screen and (max-width: 992px) {
		.navig-bar {
			min-width: 150px;
		}
	}

	@media screen and (max-width: 840px) {
		.navig-bar {
			min-width: unset;
			width: 100%;
			margin-bottom: 0.8em;
		}
		.topbar__menu {
			max-width: 100%;
			display: none;
			flex-direction: column;
			align-items: flex-start;
			flex-basis: 100%;
			margin: 0;
			z-index: 99999999;
			background-color: white;
			padding: 1.6em 1.6em;
			.menu-item {
				font-size: 1.6em;
				margin-left: 0;
			}
		}

		.elsa-navbar-toggler {
			display: block;
			margin-top: 0.4em;
		}

		.topbar {
			flex-wrap: wrap;
			z-index: 9999999999;
			gap: 0;
			flex-direction: row;
			justify-content: space-between;
			padding: 1.2em 1.6em;
			background-color: white;
		}

		.topbar__left .logo-img {
			width: 11.5em;
		}
		.d_flex {
			display: flex;
		}
		.logout {
			color: red!important;
		}
		.mobile-only {
			display: block!important;
		}
	}

	/* for extra-screen */
	@media (min-width: 1440px) {
		.navig-bar {
			font-size: 0.6944444444vw;
		}

		.topbar {
			max-width: 79.16666667vw;
			//height: 4.444444444vw;
		}

		.topbar__menu {
			max-width: 57.22222222vw;
		}
	}
</style>
