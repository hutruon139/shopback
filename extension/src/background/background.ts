type MarketplaceDetectedMessage = {
  type: 'MARKETPLACE_DETECTED';
  marketplace: 'shopee' | 'lazada' | 'tiktok-shop';
  url: string;
};

chrome.runtime.onInstalled.addListener(() => {
  void chrome.storage.local.set({
    enabled: true,
  });
});

chrome.runtime.onMessage.addListener((message: MarketplaceDetectedMessage) => {
  if (message.type !== 'MARKETPLACE_DETECTED') {
    return;
  }

  void chrome.storage.local.set({
    latestMarketplace: message.marketplace,
    latestUrl: message.url,
  });
});
