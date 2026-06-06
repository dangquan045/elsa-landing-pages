import * as braze from '@braze/web-sdk'

export default ({ app }) => {
  const { brazeAPIKey: API_KEY, brazeSDKEndpoint: SDK_ENDPOINT, enviroment } = app.context.env

  braze.initialize(API_KEY, {
    baseUrl: SDK_ENDPOINT,
    enableLogging: enviroment !== 'prod',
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

  // location tracking
  // const success = (position) => {
  //   const coords = position.coords
  //   braze
  //     .getUser()
  //     .setLastKnownLocation(
  //       coords.latitude,
  //       coords.longitude,
  //       coords.accuracy,
  //       coords.altitude,
  //       coords.altitudeAccuracy
  //     )
  // }
  // navigator.geolocation.getCurrentPosition(success)

  // Register
  window.braze = braze
}
