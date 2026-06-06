<!-- eslint-disable no-console -->
<template>
    <div class="registration-form">
        <CreatorsLoading v-if="isLoading"/>
        <h2>Registration</h2>
        <p class="mandatory">* this field is mandatory</p>
        <form @submit.prevent="submitForm">
            <div class="form-group">
                <label for="full-name">Full Name <span class="required">*</span></label>
                <input id="full-name" v-model="fullName" type="text" placeholder="Enter name" :class="{ error: errors['name'] }" autocomplete="off" maxlength="128">
                <p v-if="errors['name']" class="error-msg">{{errors['name']}}</p>
            </div>
            <div class="form-group">
                <label for="email">Email <span class="required">*</span></label>
                <input id="email" v-model="email" type="text" placeholder="Enter email" :class="{ error: errors['email'] }" autocomplete="off" maxlength="128">
                <p v-if="errors['email']" class="error-msg">{{errors['email']}}</p>
            </div>
            <div class="form-group">
                <label for="social-media">Share the links to your social media platforms you'll use to promote ELSA <span class="required">*</span></label>
                <div class="social-media-row">
                    <input id="social-media" v-model="selectedSocialMedia" class="social-media"  readonly @click="changeArrowDirection" @blur="focusOutSocialMedia">
                    <div v-if="showSocialOptions" id="social-media-list" class="social-media-list">
                        <li @click="selectSocialMedia('Youtube')">Youtube</li>
                        <li @click="selectSocialMedia('Facebook')">Facebook</li>
                        <li @click="selectSocialMedia('Instagram')">Instagram</li>
                        <li @click="selectSocialMedia('TikTok')">TikTok</li>
                        <li @click="selectSocialMedia('X')">X</li>
                        <li @click="selectSocialMedia('Snapchat')">Snapchat</li>
                        <li @click="selectSocialMedia('Twitch')">Twitch</li>
                        <li @click="selectSocialMedia('Other')">Other</li>
                    </div>
                    <svg :class="showSocialOptions?`rotate arrow`:`arrow`" xmlns="http://www.w3.org/2000/svg"  width="24" height="24" viewBox="0 0 24 24" fill="none" @click="changeArrowDirection">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M5.29289 8.29289C5.68342 7.90237 6.31658 7.90237 6.70711 8.29289L12 13.5858L17.2929 8.29289C17.6834 7.90237 18.3166 7.90237 18.7071 8.29289C19.0976 8.68342 19.0976 9.31658 18.7071 9.70711L12.7071 15.7071C12.3166 16.0976 11.6834 16.0976 11.2929 15.7071L5.29289 9.70711C4.90237 9.31658 4.90237 8.68342 5.29289 8.29289Z" fill="#25292C"/>
                    </svg>
                    <p v-if="showTooltip" class="tooltip">{{ tooltipText }}</p>
                    <input v-model="socialMediaLink" type="text" class="input-link" :class="{ pr_80:showLinkBoxButtons , error: errors['link'] }" placeholder="Drop your link here" autocomplete="off" maxlength="256" @input="showLinkBoxButtons=true" @keydown="showTooltip=true" @blur="showTooltip=false">
                    <svg v-if="showLinkBoxButtons" class="close-btn1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" @click="resetLink">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#007DF7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <div v-if="showLinkBoxButtons" class="saperator"></div>
                    <svg v-if="showLinkBoxButtons" class="add-btn"  xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" @click="addLink">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1ZM12 7C12.5523 7 13 7.44772 13 8V11H16C16.5523 11 17 11.4477 17 12C17 12.5523 16.5523 13 16 13H13V16C13 16.5523 12.5523 17 12 17C11.4477 17 11 16.5523 11 16V13H8C7.44772 13 7 12.5523 7 12C7 11.4477 7.44772 11 8 11H11V8C11 7.44772 11.4477 7 12 7Z" fill="#007DF7"/>
                    </svg>
                </div>
                <p v-if="errors['link']" class="error-msg">{{errors['link']}}</p>
                <div v-for="(item, index) in socialMediaLinks" :key="index" class="social-link">
                    <img :src="`https://d1t11jpd823i7r.cloudfront.net/elsa-social/${item.type.toLowerCase()}-creator.svg`" :alt="index" />
                    <p>{{ item.link.split('?')[0] }}</p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" @click="removeLink(index)">
                        <path d="M12 4L4 12M4 4L12 12" stroke="#FF5656" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
            </div>
            <div class="form-group relative">
                <label for="country">Where is your audience from?</label>
                <div class="country-input">
                    <input ref="audienceCountryInput" v-model="audienceCountry" :class="{ error: errors['audienceCountry'] }" type="text" placeholder="Enter country" autocomplete="off" maxlength="256" @blur="focusOutAudienceCountry"  @keydown="searchAudienceCountry" @click="searchAudienceCountry" @touchstart="handleTouchStartAudienceCountry" @focus="searchAudienceCountry">
                    <svg v-if="showAudienceBoxButton" class="close-btn1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" @click="resetAudienceCountry">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#007DF7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <p v-if="errors['audienceCountry']" class="error-msg">{{errors['audienceCountry']}}</p>
                <div v-if="showAudienceCountryList" id="country-list" class="country-list"></div>
            </div>
            <div class="form-group relative">
                <label for="country">Where are you based?</label>
                <div class="country-input">
                    <input ref="countryInput" v-model="country" :class="{ error: errors['country'] }" type="text" placeholder="Enter country" autocomplete="off" maxlength="256" @blur="focusOutCountry" @keydown="searchCountry" @click="searchCountry" @touchstart="handleTouchStartCountry" @focus="searchCountry">
                    <svg v-if="showCountryBoxButton" class="close-btn1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" @click="resetCountry">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#007DF7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <p v-if="errors['country']" class="error-msg">{{errors['country']}}</p>
                <div v-if="showCountryList" id="country-list-2" class="country-list"></div>
            </div>
            <div class="form-group">
                <label for="about-yourself">Tell me more about yourself</label>
                <textarea id="about-yourself" v-model="aboutYourself" maxlength="2048" minlength="300"></textarea>
            </div>
            <div class="form-group">
                <p class="tc">By submitting, you accept the <a href="/terms" target="_blank">Terms & Conditions</a> and <a href="/privacy" target="_blank">Privacy Policy.</a></p>
            </div>
            <p v-if="errorMessage" class="error-msg-2 error-msg">{{errorMessage}}</p>
            <button type="submit" :class="!isFormValid?`btn-inactive`:``" :disabled="!isFormValid">Submit</button>
        </form>
    </div>
</template>

<script>
export default {
    data() {
        return {
            fullName: '',
            email: '',
            emailTimeout: null,
            errors: {
                email: null,
                name: null,
                link: null,
                country: null,
                audienceCountry: null,
            },
            errorMessage: '',
            errorLinks: [],
            selectedSocialMedia: 'Youtube',
            socialMediaLink: '',
            socialMediaLinks: [],
            audienceCountry: '',
            audienceCountryCode: '',
            countryCode: '',
            country: '',
            aboutYourself: '',
            showSocialOptions: false,
            agreeToTerms: false,
            showLinkBoxButtons: false,
            showAudienceBoxButton: false,
            showCountryBoxButton: false,
            countryData: [],
            showAudienceCountryList: false,
            showCountryList: false,
            isLoading: false,
            showTooltip: false,
            tooltipText: 'Click on the “+” CTA in order to add a link',
        };
    },
    computed: {
        isFormValid() {
            return (
                this.fullName &&
                this.email &&
                this.socialMediaLinks.length > 0
            )
        },
    },
    watch: {
      email (newValue, oldValue) {
        if (newValue !== oldValue) {
          if (this.emailTimeout) clearTimeout(this.emailTimeout)
          this.emailTimeout = setTimeout(() => {
            this.$sentry.setUser({email: this.email})
          }, 3000)
        }
      }
    },
    mounted() {
        this.fetchData()
    },
    methods: {
        async fetchData() {
            try {
                const response = await fetch(`${process.env.beURL}/product-catalog/v1/countries`);
                if (!response.ok) {
                    throw new Error(`API request failed with status ${response.status}`);
                }
                const data = await response.json();
                this.countryData = data;
            } catch (error) {
              const that = this;
              this.$sentry.withScope(function (scope) {
                scope.setTransactionName("LoadingCountryList");
                scope.setTag("api", "/product-catalog/v1/countries");
                that.$sentry.captureException(error);
              });
            }

        },
        submitForm() {
            this.isLoading = true
            try {
              this.$sentry.setUser({email: this.email})
            } catch (error) {
              console.log(error);
            }
            const payload = {
                socials: this.socialMediaLinks,
                name: this.fullName,
                email: this.email,
                introduction: this.aboutYourself
            }
            if(this.audienceCountry) {
                const countryAudience = this.countryData.find(country => country.name.toLowerCase() === this.country.toLowerCase());
                if (countryAudience) {
                    payload.audience_country_code = countryAudience.code;
                }
            }
            if(this.country) {
                const country = this.countryData.find(country => country.name.toLowerCase() === this.country.toLowerCase());
                if (country) {
                    payload.country_code = country.code;
                }
            }
            this.errors = {
                email: null,
                name: null,
                link: null,
                country: null,
                audienceCountry: null,
            }
            try {
                const apiUrl = document.getElementById('reg_tok')?.value || `${process.env.beURL}/product-catalog/v1/influencer/register`;
                this.$axios.post(apiUrl, payload)
                .then((response) => {
                  try {
                    const that = this;
                    this.$sentry.withScope(function (scope) {
                      scope.setTransactionName("FormSubmit");
                      scope.setTag("api", "/product-catalog/v1/influencer/register");
                      scope.setTag("status", 200);
                      that.$sentry.captureMessage(response.data?.message || 'Form submitted successfully');
                    });
                  } catch (error) {
                    console.log(error);
                  }
                  this.$router.push('/en/creators/thankyou')
                })
                .catch((error) => {

                    const errorData = error.response.data
                    const errorStatus = error.response.status
                    try {
                      const that = this;
                      console.log(errorData)
                      this.$sentry.withScope(function (scope) {
                        scope.setTransactionName("FormSubmit");
                        scope.setTag("api", "/product-catalog/v1/influencer/register");
                        scope.setTag("status", errorStatus);
                        if(errorData && errorData.detail) {
                          try {
                            scope.setTag("errorDetail", errorData.detail[0]?.message);
                          } catch (error1) {
                            console.log(error1)
                          }
                        }
                        try {
                          scope.setContext("response", error.response.data);
                        } catch (error3) {
                          console.log(error3)
                        }
                        that.$sentry.captureException(error);
                      });
                    } catch (error2) {
                      console.log(error2);
                    }

                    if(errorData && errorData.detail) {
                        if(errorStatus && errorStatus === 400) {
                            for (let i = 0; i < errorData.detail.length; i++) {
                                if (errorData.detail[i].code === 'EMAIL_EXISTED' || errorData.detail[i].code === 'EMAIL_INVALID') {
                                    this.errors.email = errorData.detail[i].message
                                }
                                else if (errorData.detail[i].code === 'LINK_EXISTED' || errorData.detail[i].code === 'LINK_INVALID' || errorData.detail[i].code === 'SOCIALS_REQUIRED') {
                                    this.linkError(errorData.detail[i])
                                }
                                else if(errorData.detail[i].code === 'NAME_IS_INVALID') {
                                    this.errors.name= errorData.detail[i].message
                                }
                                else if(errorData.detail[i].code === 'AUDIENCE_COUNTRY_CODE_INVALID') {
                                    this.errors.audienceCountry = 'Please select country from the list'
                                }
                                else if(errorData.detail[i].code === 'COUNTRY_CODE_INVALID') {
                                    this.errors.country = 'Please select country from the list'
                                }
                                else {
                                    this.errorMessage = 'Something went wrong. Please try again later.'
                                }
                            }
                        }
                        else {
                            this.errorMessage = 'Something went wrong. Please try again later.'
                        }
                    }
                    else {
                        this.errorMessage = 'Something went wrong. Please try again later.'
                    }

                })
                .finally(() => {
                    this.isLoading = false
                })
            } catch (error) {
                this.isLoading = false
                this.errorMessage = 'Something went wrong. Please try again later.'
                console.log(error);
                const that = this;
                this.$sentry.withScope(function (scope) {
                  scope.setTransactionName("FormSubmit");
                  scope.setTag("api", "/product-catalog/v1/influencer/register");
                  that.$sentry.captureException(error);
                });
            }
        },
        changeArrowDirection() {
            this.showSocialOptions = !this.showSocialOptions
        },
        resetLink() {
            this.socialMediaLink = ''
            this.showLinkBoxButtons = false
        },
        addLink() {
            this.showTooltip=false
            if(this.socialMediaLinks.length >= 5) {
                this.errors.link = 'You can add a maximum of 5 social media links'
                return
            }
            if(this.socialMediaLinks.some(link => link.link === this.socialMediaLink)) {
                this.errors.link = 'You have already added this link'
                return
            }
            if(this.socialMediaLink.includes(this.selectedSocialMedia.toLowerCase()) || this.selectedSocialMedia === 'Other') {
                this.socialMediaLinks.push({
                    "link": this.socialMediaLink,
                    "type": this.selectedSocialMedia.toLowerCase()
                });
                this.resetLink()
                this.errors.link = null
            }
            else {
                this.errors.link = 'Please enter a valid link for the selected social media'
            }
        },
        removeLink(index) {
            this.socialMediaLinks.splice(index, 1)
        },
        resetCountry() {
            this.country = ''
            this.showCountryBoxButton = false
            this.showLocationList = false
        },
        resetAudienceCountry() {
            this.audienceCountry = ''
            this.showAudienceBoxButton = false
            this.showAudienceCountryList = false
        },
        handleTouchStartAudienceCountry(event) {
            this.searchAudienceCountry()
            document.activeElement.blur(); // Blur any currently focused element
            event.target.focus();
        },
        handleTouchStartCountry(event) {
            this.searchCountry()
            document.activeElement.blur(); // Blur any currently focused element
            event.target.focus();
        },
        async searchAudienceCountry() {
            this.showAudienceCountryList = true
            this.showAudienceBoxButton = true
            // console.log(this.countryData)
            await new Promise(resolve => setTimeout(resolve, 100));
            if(!this.audienceCountry) {
                this.filteredCountries = this.countryData
            }
            else {
                this.filteredCountries = this.countryData.filter(country => {
                    return country.name.toLowerCase().includes(this.audienceCountry.toLowerCase())
                })
            }
            const countryList = document.getElementById('country-list');
            countryList.innerHTML = ''
            this.filteredCountries.forEach(country => {
                const li = document.createElement('li')
                li.style.width = '100%'
                li.textContent = country.name
                countryList.appendChild(li)
                li.addEventListener('click', () => {
                    this.audienceCountry = li.textContent
                    this.showAudienceCountryList = false
                    this.showAudienceBoxButton = false
                })
            })
        },
        async searchCountry() {
            this.showCountryBoxButton = true
            this.showCountryList = true
            await new Promise(resolve => setTimeout(resolve, 200));
            if(!this.audienceCountry) {
                this.filteredCountries = this.countryData
            }
            else {
                this.filteredCountries = this.countryData.filter(country => {
                    return country.name.toLowerCase().includes(this.country.toLowerCase())
                })
            }
            const countryList = document.getElementById('country-list-2')
            countryList.innerHTML = ''
            this.filteredCountries.forEach(country => {
                const li = document.createElement('li')
                li.textContent = country.name
                li.style.width = '100%'
                countryList.appendChild(li)
                li.addEventListener('click', () => {
                    this.country = li.textContent
                    this.showCountryList = false
                    this.showCountryBoxButton = false
                })
            })
        },
        focusOutAudienceCountry() {
            setTimeout(() => {
                this.showAudienceCountryList = false
            }, 200)
        },
        focusOutCountry() {
            setTimeout(() => {
                this.showCountryList = false
            }, 200)
        },
        focusOutSocialMedia() {
            setTimeout(() => {
                this.showSocialOptions = false
            }, 200)
        },
        selectSocialMedia(socialMedia) {
            this.selectedSocialMedia = socialMedia
            this.showSocialOptions = false
        },
        linkError(errorData) {
            this.errors.link = errorData.message
            if (errorData?.values) {
                this.errorLinks = errorData.values
                this.socialMediaLinks.forEach((item, index) => {
                    if (this.errorLinks.includes(item.link)) {
                        this.socialMediaLinks.splice(index, 1)
                        this.errors.link = `${this.errors.link} [${item.link}] `
                    }
                })
            }
        }
    }
};
</script>

<style scoped lang="scss">
input::-webkit-contacts-auto-fill-button {
  visibility: hidden;
  display: none !important;
  pointer-events: none;
  position: absolute;
  right: 0;
}
.registration-form {
    background-color: #ffffff;
    padding: 40px 72px;
    border-radius: 24px 24px 0 0;
    max-width: 632px;
    margin-top: 76px;
    h2 {
        font-size: 32px;
        font-weight: 700;
        text-align: center;
        line-height: 40px;
        margin-bottom: 8px;
        color: #25292C;
    }
    .mandatory {
        color: var(--Secondary-Error-Default, #FF5656);
        text-align: center;
        font-family: "SF Pro Display";
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 171.429% */
    }
    @media (max-width: 540px) {
        padding: 40px 24px 80px;
        margin: 40px 8px 0px 8px;
    }
    @media (max-width: 450px) {
        padding: 40px 24px 96px;
    }
}

.required {
    color: red;
}

.form-group {
    margin-bottom: 16px;
}

label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
}

input[type="text"],
input[type="email"],
textarea {
    display: flex;
    padding: 12px 16px 12px 16px;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    border-radius: 24px;
    border: 1px solid var(--Grayscalse-Border-Default, #B6BDC3);
    background: var(--Grayscalse-Surface-Subtle, #F6F7F8);
    width: 100%;
    color: var(--Grayscalse-Text-Body, #383D42);
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 16px;
}
input[type="text"]:focus, input[type="email"]:focus, textarea:focus {
    border-radius: 24px;
    border: 2px solid var(--Primary-Default, #007DF7);
    background: var(--Primary-Subtle, #E5F2FF);
}
input[type="text"]::placeholder, input[type="email"]::placeholder, textarea::placeholder {
    color: var(--Grayscalse-Text-Placeholder, #8E98A2);
    font-weight: 500;
}
.social-media {
    display: flex;
    width: 35%;
    height: 48px;
    padding: 12px var(--Spacing-System-spacing-md, 16px);
    align-items: center;
    gap: 8px;
    border-radius: 32px;
    background: var(--Gradients-Secondary-Grey, linear-gradient(180deg, #FCFCFC -28.97%, #D4D6E2 91.85%));
    color: var(--Grayscalse-Text-Title, #25292C);
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 16px;
}

button {
    display: flex;
    width: 248px;
    height: 52px;
    padding: 12px var(--Spacing-System-spacing-lg, 20px);
    align-items: center;
    gap: 8px;
    border-radius: 32px;
    background: var(--Gradients-Primary-Blue, linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%));
    justify-content: center;
    color: var(--Grayscalse-Text-Negative, #F6F7F8);
    text-align: center;
    font-family: "SF Pro Display";
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 16px;
    margin: auto;
    cursor: pointer;
    :hover {
        background: var(--Gradients-Primary-Blue, linear-gradient(360deg, #29F4FF -46.11%, #5257FF 151.97%));
    }
}

.btn-inactive {
    background: var(--Gradients-Secondary-Grey, linear-gradient(180deg, #FCFCFC -28.97%, #D4D6E2 91.85%));
    color: var(--Grayscalse-Text-Placeholder, #8E98A2);
    cursor: not-allowed;
}

.tc {
    color: var(--Grayscalse-Text-Body, #383D42) !important;
    text-align: center;

    /* Speech Analyzer -> SF Pro/Body -> Reg */
    font-family: "SF Pro Display";
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px; /* 150% */
    a {
        color: var(--Primary-Default, #007DF7);
        text-decoration: none;
    }
}

.social-media-row {
    display: flex;
    gap: 8px;
    position: relative;
    .arrow {
        position: absolute;
        left: 25%;
        bottom: 12px;
    }
    .rotate {
        transform: rotate(180deg);
    }
    select {
        width: 160px;
        border: none;
    }
    .input-link {
        width: 65%;
    }
    .saperator {
        width: 2px;
        height: 24px;
        border-radius: 123px;
        background: var(--Color-Primary-Blue-200, #94C9FF);
        position: absolute;
        right: 45px;
        top: 14px;
    }
    .close-btn1 {
        position: absolute;
        right: 53px;
        top: 14px;
        cursor: pointer;
    }
    .add-btn {
        position: absolute;
        right: 14px;
        top: 14px;
        cursor: pointer;
    }
}
.social-link {
    display: flex;
    padding: var(--Spacing-System-spacing-xxs, 4px) var(--Spacing-System-spacing-sm, 12px);
    align-items: center;
    gap: var(--Spacing-System-spacing-xs, 8px);
    border-radius: var(--Spacing-System-radius-lg, 16px);
    border: 1px solid var(--Color-Primary-Blue-500, #007DF7);
    margin-top: 8px;
    width: max-content;
    max-width: 100%;
    p {
        overflow: hidden;
        color: var(--Primary-Default, #007DF7);
        text-overflow: ellipsis;
        font-family: "SF Pro Display";
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px; /* 114.286% */
        margin: 0;
    }
}
.country-input {
    position: relative;
    .close-btn1 {
        position: absolute;
        right: 16px;
        top: 12px;
        cursor: pointer;
    }
}
.country-list, .social-media-list {
    list-style: none;
    display: flex;
    padding: var(--Spacing-System-spacing-xs, 16px) var(--Spacing-System-spacing-md, 16px);
    flex-direction: column;
    align-items: flex-start;
    position: absolute;
    top: 80px;
    z-index: 9999;
    width: 100%;
    border-radius: var(--Spacing-System-radius-lg, 16px);
    background: var(--Color-Base-White, #FFF);
    box-shadow: 0px 4px 12px 0px rgba(13, 12, 12, 0.20);
    gap: 8px;
    width: 100%;
    color: var(--Grayscalse-Text-Body, #383D42);
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    cursor: pointer;
    max-height: 250px;
    overflow-y: scroll;
    li {
        width: 100%;
    }
}

.social-media-list {
    width: 35%;
    top: 48px;
}

.error {
    border: 2px solid var(--Color-Secondary-Red-500, #FF5656) !important;
    background: var(--Secondary-Error-Subtle, #FFF0EE) !important;
}

.error-msg {
    color: var(--Secondary-Error-Default, #FF5656);
    font-family: "SF Pro Display";
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 16px; /* 114.286% */
    text-align: left;
    margin-top: 8px;
}

.error-msg-2 {
    font-weight: 600 !important;
    line-height: 24px; /* 150% */
    text-align: center !important;
    margin: 8px 0 !important;
}

.pr_80 {
    padding-right: 80px !important;
}
.tooltip {
  position: absolute;
  width: 100%;
  left: 460px;
  bottom: 50px;
  transform: translatex(-50%);
  display: flex;
  padding: 6px 12px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  align-self: stretch;
  color: white;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  border-radius: 8px;
  background: var(--Color-Base-Black, #121131);
  max-width: 150px;
  @media screen and (max-width: 1024px) {
    left: 340px;
  }
  @media screen and (max-width: 540px) {
    left: 88%;
    font-size: 12px;
    line-height: 20px;
    max-width: 120px;
    padding: 4px 6px;
  }

  &:after {
    position: absolute;
    bottom: -1rem;
    left: 50%;
    transform: translatex(-50%);
    height: 0;
    width: 0;
    border: .5rem solid;
    border-color: #121131 transparent transparent;
    content: '';
  }
}
</style>
