// Платформа по умолчанию (браузер, APK): без рекламы. Сборки для VK и GameDistribution подменяют этот файл.
window.PLAT = {
  name: 'web', lang: null,
  init: async () => {},
  ready: () => {},
  gameStart: () => {}, gameStop: () => {},
  hasRewarded: () => false,
  interstitial: async () => {},
  rewarded: async () => false,
  onAdStart: null, onAdEnd: null,
};
