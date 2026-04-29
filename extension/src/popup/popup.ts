const marketplaceElement = document.querySelector<HTMLSpanElement>('[data-marketplace]');
const statusElement = document.querySelector<HTMLParagraphElement>('[data-status]');

async function renderPopup(): Promise<void> {
  const data = await chrome.storage.local.get(['enabled', 'latestMarketplace']);
  const enabled = Boolean(data['enabled']);
  const latestMarketplace = data['latestMarketplace'];

  if (marketplaceElement) {
    marketplaceElement.textContent = typeof latestMarketplace === 'string'
      ? latestMarketplace
      : 'No marketplace detected yet';
  }

  if (statusElement) {
    statusElement.textContent = enabled
      ? 'Cashback tracking is ready.'
      : 'Cashback tracking is disabled.';
  }
}

void renderPopup();
