<template>
  <div class="ps-footer md:py-10 md:px-5 xl:px-32">
    <div class="ps-container xl:max-w-[90rem] mx-auto">
      <div class="ps-footer__logo">
        <div class="logo">
          <a href="https://elsaspeak.com/en/">
            <img :src="require('@/assets/images/elsa-api/black-logo.svg')" height="45" width="203" alt="" />
          </a>
        </div>
        <div class="contact-info opacity-90">
          <p>World's Best English Pronunciation App</p>
          <p class="flex items-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-2">
              <g clip-path="url(#clip0_223_313)">
                <path
                  d="M0.857693 1.53711C0.260037 1.68242 -0.114963 2.2918 0.0350368 2.8707C0.0819118 3.04649 0.168631 3.20586 0.285818 3.32774C0.391287 3.43555 5.38347 6.77539 5.56629 6.85742C5.84519 6.98399 6.17566 6.9793 6.4616 6.8457C6.68426 6.74024 11.5757 3.46602 11.6999 3.33945C12.2835 2.74414 11.9647 1.73164 11.1303 1.53477C10.91 1.4832 1.07332 1.48555 0.857693 1.53711Z"
                  fill="white" />
                <path
                  d="M0 6.75928C0 8.65771 0.00703125 9.52725 0.0257813 9.61396C0.1125 10.0265 0.445313 10.364 0.869531 10.4647C1.08984 10.5163 10.8703 10.5163 11.1164 10.4647C11.543 10.3757 11.8875 10.0335 11.9742 9.61396C12.0047 9.471 12.0117 4.02178 11.9813 4.03584C11.9719 4.03818 10.8398 4.79287 9.46406 5.71162C8.08828 6.63037 6.88828 7.42022 6.79453 7.46475C6.53672 7.596 6.31641 7.64522 6 7.64522C5.68359 7.64522 5.46328 7.596 5.20547 7.46475C5.11172 7.42022 3.91172 6.63037 2.53594 5.71162C1.16016 4.79287 0.028125 4.03818 0.01875 4.03584C0.00703125 4.03115 0 5.25693 0 6.75928Z"
                  fill="white" />
              </g>
              <defs>
                <clipPath id="clip0_223_313">
                  <rect width="12" height="12" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <a id="send-mail" href="mailto:b2bsupport@elsanow.io" target="_blank" class="ga-footer-track">b2bsupport@elsanow.io</a>
          </p>
          <p class="flex items-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-2">
              <g clip-path="url(#clip0_223_308)">
                <path
                  d="M0.738393 0.0327015C0.365737 0.121763 0.0868309 0.428795 0.0188621 0.817857C-0.0162941 1.02411 0.0235496 1.86786 0.0938621 2.38583C0.384487 4.52333 1.20714 6.38895 2.60402 8.07411C2.8548 8.37645 3.62355 9.1452 3.92589 9.39598C5.61105 10.7929 7.47668 11.6155 9.61417 11.9061C10.1368 11.9765 10.9759 12.0163 11.1845 11.9811C11.5806 11.9132 11.8923 11.6179 11.9743 11.2311C11.9907 11.1491 12.0001 10.7132 12.0001 9.93036C12.0001 8.67411 11.9954 8.61083 11.8806 8.38817C11.8173 8.26161 11.6626 8.0952 11.5431 8.02723C11.365 7.92176 11.2501 7.89598 10.8634 7.87489C10.1345 7.8327 9.66808 7.7577 9.08214 7.58895C8.78449 7.50223 8.73761 7.4952 8.54074 7.50458C8.35324 7.51161 8.30871 7.52333 8.17277 7.59364C8.08605 7.63817 7.70167 7.91473 7.31496 8.21004C6.92824 8.50301 6.60246 8.74208 6.59308 8.74208C6.56261 8.74208 6.11027 8.47723 5.83605 8.30145C4.82355 7.64286 4.05011 6.81551 3.42199 5.70926C3.27902 5.46083 3.25324 5.40223 3.27667 5.36708C3.29074 5.34364 3.53683 5.01551 3.82277 4.63817C4.10871 4.25848 4.36886 3.90692 4.39699 3.85536C4.42746 3.80145 4.46964 3.69364 4.49074 3.61161C4.53761 3.42176 4.52355 3.29989 4.40636 2.8827C4.24464 2.30614 4.16496 1.79754 4.13683 1.17176C4.12042 0.810826 4.08527 0.635045 3.99386 0.478014C3.86261 0.255358 3.60246 0.0702009 3.35167 0.0233259C3.16652 -0.0118303 0.888393 -0.00479889 0.738393 0.0327015Z"
                  fill="white" />
              </g>
              <defs>
                <clipPath id="clip0_223_308">
                  <rect width="12" height="12" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <a id="call" href="tel:+13182028752" target="_blank" class="ga-footer-track">+1 3182028752</a>
          </p>
        </div>
        <div class="copy-right">Copyright ©{{currentDate.getFullYear()}} ELSA, All rights reserved</div>
        <div class="social-icon">
          <a href="https://www.facebook.com/elsaspeak/" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M21 12.0548C21 7.05433 16.9702 3 12 3C7.02981 3 3 7.05433 3 12.0548C3 16.5739 6.29068 20.32 10.5939 21V14.6728H8.30811V12.0548H10.5939V10.0594C10.5939 7.79032 11.938 6.53608 13.9934 6.53608C14.9781 6.53608 16.0083 6.71307 16.0083 6.71307V8.94143H14.873C13.7554 8.94143 13.4061 9.63922 13.4061 10.3561V12.0548H15.902L15.5033 14.6728H13.4061V21C17.7093 20.3213 21 16.5751 21 12.0548Z"
                fill="white" />
            </svg>
          </a>
          <a href="https://www.instagram.com/elsa_speak/" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M3 12C3 8.73081 3 7.09621 3.67277 5.86413C4.17807 4.93873 4.93873 4.17807 5.86413 3.67277C7.09621 3 8.73081 3 12 3C15.2692 3 16.9038 3 18.1359 3.67277C19.0613 4.17807 19.8219 4.93873 20.3272 5.86413C21 7.09621 21 8.73081 21 12C21 15.2692 21 16.9038 20.3272 18.1359C19.8219 19.0613 19.0613 19.8219 18.1359 20.3272C16.9038 21 15.2692 21 12 21C8.73081 21 7.09621 21 5.86413 20.3272C4.93873 19.8219 4.17807 19.0613 3.67277 18.1359C3 16.9038 3 15.2692 3 12ZM12.0001 7.23535C9.36875 7.23535 7.23535 9.36875 7.23535 12.0001C7.23535 14.6314 9.36875 16.7648 12.0001 16.7648C14.6314 16.7648 16.7648 14.6314 16.7648 12.0001C16.7648 9.36875 14.6314 7.23535 12.0001 7.23535ZM12.0001 14.978C10.3586 14.978 9.02212 13.6415 9.02212 12.0001C9.02212 10.3574 10.3586 9.02212 12.0001 9.02212C13.6415 9.02212 14.978 10.3574 14.978 12.0001C14.978 13.6415 13.6415 14.978 12.0001 14.978ZM17.7581 6.87806C17.7581 7.22871 17.4738 7.51296 17.1232 7.51296C16.7725 7.51296 16.4883 7.22871 16.4883 6.87806C16.4883 6.52742 16.7725 6.24316 17.1232 6.24316C17.4738 6.24316 17.7581 6.52742 17.7581 6.87806Z"
                fill="white" />
            </svg>
          </a>
          <a href="https://twitter.com/elsa_speak?lang=en" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M21 6.65642C20.3375 6.93751 19.6266 7.12814 18.8798 7.21324C19.6424 6.77597 20.2261 6.08239 20.5028 5.25847C19.7875 5.66342 18.9978 5.95746 18.1565 6.11686C17.4828 5.42866 16.5244 5 15.4615 5C13.4223 5 11.7688 6.5832 11.7688 8.53473C11.7688 8.81151 11.8014 9.08184 11.8644 9.34034C8.79601 9.19277 6.07515 7.78514 4.25412 5.64618C3.9358 6.16747 3.75471 6.77487 3.75471 7.42325C3.75471 8.64997 4.40709 9.73236 5.39692 10.3656C4.79177 10.3462 4.22262 10.1868 3.72435 9.92189V9.96605C3.72435 11.6785 4.99762 13.1077 6.68592 13.4329C6.37659 13.5126 6.05042 13.5568 5.71297 13.5568C5.47453 13.5568 5.24394 13.5342 5.01786 13.4911C5.488 14.8966 6.85127 15.9187 8.46648 15.9467C7.20333 16.8944 5.61062 17.4577 3.88071 17.4577C3.58265 17.4577 3.28906 17.4405 3 17.4093C4.63433 18.4141 6.57459 19 8.65995 19C15.4525 19 19.1655 13.6128 19.1655 8.94077L19.1531 8.48305C19.8786 7.98759 20.5062 7.3651 21 6.65642Z"
                fill="white" />
            </svg>
          </a>
          <a href="https://www.youtube.com/channel/UC-ytFRrtZ2s3xASXa47VDiQ" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1.68338 7.45583C1.77978 5.97175 2.97296 4.80867 4.45835 4.73508C6.60929 4.62852 9.6836 4.5 12 4.5C14.3164 4.5 17.3907 4.62852 19.5417 4.73508C21.027 4.80867 22.2202 5.97175 22.3166 7.45583C22.409 8.87769 22.5 10.6272 22.5 12C22.5 13.3728 22.409 15.1223 22.3166 16.5442C22.2202 18.0283 21.027 19.1913 19.5417 19.2649C17.3907 19.3715 14.3164 19.5 12 19.5C9.6836 19.5 6.60929 19.3715 4.45835 19.2649C2.97296 19.1913 1.77978 18.0283 1.68338 16.5442C1.59102 15.1223 1.5 13.3728 1.5 12C1.5 10.6272 1.59102 8.87769 1.68338 7.45583Z"
                fill="white" />
              <path d="M9.75 9V15L15.75 12L9.75 9Z" fill="#121131" />
            </svg>
          </a>
        </div>
      </div>
      <div class="ps-footer__menu">
        <div class="footer__menu">
          <ul>
            <li class="title">FOR INDIVIDUALS</li>
            <li><a target="_blank" class="footer-link" href="https://elsaspeak.com/en/product">ELSA Subscriptions</a></li>
            <li><a target="_blank" class="footer-link" href="https://elsaspeak.com/en/elsa-instant">ELSA Instant</a></li>
          </ul>
        </div>
        <div class="footer__menu">
          <ul>
            <li class="title">for organizations</li>
            <li><a target="_blank" class="footer-link" href="https://elsaspeak.com/en/schools/homepage">English for Schools</a></li>
            <li><a target="_blank" class="footer-link" href="https://elsaspeak.com/en/english-for-companies/homepage">English for Companies</a></li>
            <li><a target="_blank" class="footer-link" href="https://elsaspeak.com/en/elsa-api">ELSA API</a></li>
          </ul>
        </div>
        <div class="footer__menu">
          <ul>
            <li class="title">COMPANY</li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/about-us">About Us</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/careers">Career</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/en/creators">Creators Program</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/blog">Blog</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/en/english-for-companies/homepage#customer-stories">Customers</a></li>
          </ul>
        </div>
        <div class="footer__menu">
          <ul>
            <li class="title">SOLUTIONS</li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/en/english-for-companies/english-for-airlines">ELSA for Airlines</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/en/english-for-companies/homepage#customizer">ELSA for Hotels</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/en/english-for-companies/homepage#customizer">ELSA for IT &#38; Consulting</a></li>
            <li><a class="footer-link" target="_blank" href="https://elsaspeak.com/en/english-for-companies/homepage#customizer">ELSA for Call Centers</a></li>
          </ul>
        </div>
        <div class="footer__menu">
          <ul>
            <li class="title">DOWNLOAD</li>
            <li>
              <a class="AppStore app-download-CTA" href="https://elsaspeak.onelink.me/A06P/3k8z12te" target="_blank" @click="showModal=true">
                <img src="https://elsaspeak.com/wp-content/themes/theme_lp_b2b/dist/static/img/pages/download-apple.png" alt="Apple Download">
              </a>
            </li>
            <li>
              <a class="GooglePlay app-download-CTA" href="https://elsaspeak.onelink.me/l4WW/48f2a05u" target="_blank" @click="showModal=true">
                <img src="https://elsaspeak.com/wp-content/themes/theme_lp_b2b/dist/static/img/pages/download-chplay.png" alt="CHPlay Download">
              </a>
            </li>
              <li>
						  <a href="https://www.producthunt.com/posts/elsa-speech-analyzer?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-elsa&#0045;speech&#0045;analyzer" target="_blank" class="product-hunt">
							  <img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=364950&theme=neutral" alt="ELSA&#0032;SPEECH&#0032;ANALYZER - AI&#0045;powered&#0032;English&#0032;communication&#0032;coach | Product Hunt" style="width: 100%; height: 54px;margin-top: 1rem" width="250" height="54" />
						  </a>
					  </li>
          </ul>
        </div>
      </div>
      <div class="ps-footer__copyright">
        <hr class="md:hidden opacity-30 my-6">
        <div class="copy-right">Copyright ©{{currentDate.getFullYear()}} ELSA, All rights reserved</div>
        <div class="social-icon">
          <a href="https://www.facebook.com/elsaspeak/" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M21 12.0548C21 7.05433 16.9702 3 12 3C7.02981 3 3 7.05433 3 12.0548C3 16.5739 6.29068 20.32 10.5939 21V14.6728H8.30811V12.0548H10.5939V10.0594C10.5939 7.79032 11.938 6.53608 13.9934 6.53608C14.9781 6.53608 16.0083 6.71307 16.0083 6.71307V8.94143H14.873C13.7554 8.94143 13.4061 9.63922 13.4061 10.3561V12.0548H15.902L15.5033 14.6728H13.4061V21C17.7093 20.3213 21 16.5751 21 12.0548Z"
                fill="white" />
            </svg>
          </a>
          <a href="https://www.instagram.com/elsa_speak/" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M3 12C3 8.73081 3 7.09621 3.67277 5.86413C4.17807 4.93873 4.93873 4.17807 5.86413 3.67277C7.09621 3 8.73081 3 12 3C15.2692 3 16.9038 3 18.1359 3.67277C19.0613 4.17807 19.8219 4.93873 20.3272 5.86413C21 7.09621 21 8.73081 21 12C21 15.2692 21 16.9038 20.3272 18.1359C19.8219 19.0613 19.0613 19.8219 18.1359 20.3272C16.9038 21 15.2692 21 12 21C8.73081 21 7.09621 21 5.86413 20.3272C4.93873 19.8219 4.17807 19.0613 3.67277 18.1359C3 16.9038 3 15.2692 3 12ZM12.0001 7.23535C9.36875 7.23535 7.23535 9.36875 7.23535 12.0001C7.23535 14.6314 9.36875 16.7648 12.0001 16.7648C14.6314 16.7648 16.7648 14.6314 16.7648 12.0001C16.7648 9.36875 14.6314 7.23535 12.0001 7.23535ZM12.0001 14.978C10.3586 14.978 9.02212 13.6415 9.02212 12.0001C9.02212 10.3574 10.3586 9.02212 12.0001 9.02212C13.6415 9.02212 14.978 10.3574 14.978 12.0001C14.978 13.6415 13.6415 14.978 12.0001 14.978ZM17.7581 6.87806C17.7581 7.22871 17.4738 7.51296 17.1232 7.51296C16.7725 7.51296 16.4883 7.22871 16.4883 6.87806C16.4883 6.52742 16.7725 6.24316 17.1232 6.24316C17.4738 6.24316 17.7581 6.52742 17.7581 6.87806Z"
                fill="white" />
            </svg>
          </a>
          <a href="https://twitter.com/elsa_speak?lang=en" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M21 6.65642C20.3375 6.93751 19.6266 7.12814 18.8798 7.21324C19.6424 6.77597 20.2261 6.08239 20.5028 5.25847C19.7875 5.66342 18.9978 5.95746 18.1565 6.11686C17.4828 5.42866 16.5244 5 15.4615 5C13.4223 5 11.7688 6.5832 11.7688 8.53473C11.7688 8.81151 11.8014 9.08184 11.8644 9.34034C8.79601 9.19277 6.07515 7.78514 4.25412 5.64618C3.9358 6.16747 3.75471 6.77487 3.75471 7.42325C3.75471 8.64997 4.40709 9.73236 5.39692 10.3656C4.79177 10.3462 4.22262 10.1868 3.72435 9.92189V9.96605C3.72435 11.6785 4.99762 13.1077 6.68592 13.4329C6.37659 13.5126 6.05042 13.5568 5.71297 13.5568C5.47453 13.5568 5.24394 13.5342 5.01786 13.4911C5.488 14.8966 6.85127 15.9187 8.46648 15.9467C7.20333 16.8944 5.61062 17.4577 3.88071 17.4577C3.58265 17.4577 3.28906 17.4405 3 17.4093C4.63433 18.4141 6.57459 19 8.65995 19C15.4525 19 19.1655 13.6128 19.1655 8.94077L19.1531 8.48305C19.8786 7.98759 20.5062 7.3651 21 6.65642Z"
                fill="white" />
            </svg>
          </a>
          <a href="https://www.youtube.com/channel/UC-ytFRrtZ2s3xASXa47VDiQ" target="_blank">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1.68338 7.45583C1.77978 5.97175 2.97296 4.80867 4.45835 4.73508C6.60929 4.62852 9.6836 4.5 12 4.5C14.3164 4.5 17.3907 4.62852 19.5417 4.73508C21.027 4.80867 22.2202 5.97175 22.3166 7.45583C22.409 8.87769 22.5 10.6272 22.5 12C22.5 13.3728 22.409 15.1223 22.3166 16.5442C22.2202 18.0283 21.027 19.1913 19.5417 19.2649C17.3907 19.3715 14.3164 19.5 12 19.5C9.6836 19.5 6.60929 19.3715 4.45835 19.2649C2.97296 19.1913 1.77978 18.0283 1.68338 16.5442C1.59102 15.1223 1.5 13.3728 1.5 12C1.5 10.6272 1.59102 8.87769 1.68338 7.45583Z"
                fill="white" />
              <path d="M9.75 9V15L15.75 12L9.75 9Z" fill="#121131" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    <DownloadPopup
      v-show="showModal"
      @close-modal="showModal=false"
    />
  </div>
</template>
<script>
import DownloadPopup from './DownloadPopup.vue'
export default {
  components: { DownloadPopup },
  data () {
    return {
      currentDate: new Date(),
      showModal: false
    }
  },
  mounted() {
    const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
    const appDownloadCTA = document.querySelectorAll(".app-download-CTA")
    if(width >= 840) {
        for (let i = 0; i < appDownloadCTA.length; i++) {
            appDownloadCTA[i].removeAttribute("href")
        }
    }
  }
}
</script>
<style scoped>
.logo {
  height: 61px;
}

.footer-link {
  opacity: 0.7;
}

.ps-footer {
  height: auto;
  width: 100%;
  /* padding: 5rem; */
  background: #121131;
}

.ps-footer .ps-container {
  display: grid;
  grid-template-columns: auto auto;
  grid-template-rows: 1fr;
}

.ps-footer .ps-container .ps-footer__menu {
  display: grid;
  grid-template-columns: auto auto auto auto auto;
  grid-gap: 0 2.5vw;
  gap: 0 2.5vw;
}

.ps-footer .ps-container .ps-footer__menu .footer__menu ul {
  list-style: none;
  padding: 0;
}

.ps-footer .ps-container .ps-footer__menu .footer__menu ul li {
  color: #fff;
  font-size: 0.875rem;
  margin-bottom: 0.75rem;
}

.ps-footer .ps-container .ps-footer__menu .footer__menu ul li.title {
  font-size: 0.875rem;
  color: #fff;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
  margin-top: 1rem;
}

/* .ps-footer .ps-container .ps-footer__logo .logo {
  margin-bottom: 0.75rem;
} */

.ps-footer .ps-container .ps-footer__logo .contact-info {
  margin-bottom: 1.5rem;
}

.ps-footer .ps-container .ps-footer__logo .contact-info p {
  font-size: 0.875rem;
  color: #fff;
  margin-bottom: 0.5rem;
}

.ps-footer .ps-container .ps-footer__logo .contact-info p i {
  margin-right: 0.625rem;
}

.ps-footer .ps-container .ps-footer__logo .copy-right {
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.5);
}

.ps-footer .ps-container .ps-footer__logo .social-icon {
  width: 50%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.ps-footer .ps-container .ps-footer__logo .social-icon i {
  font-size: 10.5rem;
  color: rgba(255, 255, 255, 0.5);
}

.ps-footer .ps-container .ps-footer__copyright {
  display: none;
}

@media only screen and (max-width: 560px) {
  .ps-footer {
    padding: 2rem 1.25rem;
  }

  .ps-footer .ps-container {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
  }

  .ps-footer .ps-container .ps-footer__menu {
    display: grid;
    grid-template-columns: auto auto;
    grid-template-rows: auto auto auto;
    grid-gap: 30px;
    gap: 30px;
  }

  .ps-footer .ps-container .ps-footer__menu .footer__menu:last-child {
    grid-column-start: 1;
    grid-column-end: 3;
  }

  .ps-footer .ps-container .ps-footer__menu .footer__menu:last-child ul {
    width: 100%;
    display: grid;
    grid-template-rows: auto auto;
    grid-template-columns: auto auto;
  }

  .ps-footer
    .ps-container
    .ps-footer__menu
    .footer__menu:last-child
    ul
    li:first-child {
    grid-column-start: 1;
    grid-column-end: 3;
  }

  .ps-footer .ps-container .ps-footer__logo .logo {
    margin-bottom: 0.75rem;
  }

  .ps-footer .ps-container .ps-footer__logo .contact-info {
    margin-bottom: 1.5rem;
  }

  .ps-footer .ps-container .ps-footer__logo .contact-info p {
    font-size: 0.875rem;
    color: #fff;
    margin-bottom: 0.5rem;
  }

  .ps-footer .ps-container .ps-footer__logo .contact-info p i {
    margin-right: 0.625rem;
  }

  .ps-footer .ps-container .ps-footer__logo .copy-right,
  .ps-footer .ps-container .ps-footer__logo .social-icon {
    display: none;
  }

  .ps-footer .ps-container .ps-footer__copyright {
    display: block;
    text-align: center;
  }

  .ps-footer .ps-container .ps-footer__copyright .copy-right {
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.5);
  }

  .ps-footer .ps-container .ps-footer__copyright .social-icon {
    padding: 0 50px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    opacity: 0.7;
  }

  .ps-footer .ps-container .ps-footer__copyright .social-icon i {
    font-size: 10.5rem;
    color: rgba(255, 255, 255, 0.5);
  }

  .product-hunt {
    position: relative;
    left:6em;
  }
}
</style>
