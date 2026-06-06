/* eslint-disable */
const { brazeAPIKey: API_KEY} = process.env
const { brazeSDKEndpoint: SDK_ENDPOINT } = process.env
const { enviroment } = process.env

export function initBraze(braze) {
    console.log(API_KEY)
    console.log(process.env.brazeAPIKey)
    braze.initialize(process.env.brazeAPIKey, {
      baseUrl: process.env.brazeSDKEndpoint,
      enableLogging: process.env.enviroment !== 'prod',
      noCookies: true,
      serviceWorkerLocation: '/braze-service-worker.js'
    })
  
    // optionally show all in-app messages without custom handling
    braze.automaticallyShowInAppMessages()
  
    // if you use Content Cards
    // braze.subscribeToContentCardsUpdates(function (cards) {
    //   // cards have been updated
    // })
  
    // Be sure to call `openSession` after `automaticallyShowInAppMessages`
    braze.openSession()
    window.braze = braze
}