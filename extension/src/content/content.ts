type Marketplace = 'shopee' | 'lazada' | 'tiktok-shop';

const BACKEND_AFFILIATE_ENDPOINT = 'http://localhost:3000/affiliate/generate';
const CASHBACK_BUTTON_ID = 'shopback-vietnam-cashback-button';
const FALLBACK_USER_ID = 'demo-user';

const MARKETPLACE_BY_HOST: Array<[RegExp, Marketplace]> = [
  [/shopee\.vn$/i, 'shopee'],
  [/lazada\.vn$/i, 'lazada'],
  [/tiktok\.com$/i, 'tiktok-shop'],
];

const PRODUCT_PAGE_PATTERNS: Record<Marketplace, RegExp[]> = {
  shopee: [
    /-i\.\d+\.\d+/i,
    /\/product\/\d+\/\d+/i,
  ],
  lazada: [
    /\/products\/.+\.html/i,
  ],
  'tiktok-shop': [
    /\/shop\/pdp\//i,
    /\/view\/product\//i,
    /\/product\/\d+/i,
  ],
};

type AffiliateResponse = {
  affiliateUrl?: string;
};

function detectMarketplace(hostname: string): Marketplace | undefined {
  return MARKETPLACE_BY_HOST.find(([pattern]) => pattern.test(hostname))?.[1];
}

function isProductPage(marketplace: Marketplace, url: string): boolean {
  return PRODUCT_PAGE_PATTERNS[marketplace].some((pattern) => pattern.test(url));
}

function createCashbackButton(): HTMLButtonElement {
  const button = document.createElement('button');
  button.id = CASHBACK_BUTTON_ID;
  button.type = 'button';
  button.textContent = 'Kích hoạt hoàn tiền';
  button.style.position = 'fixed';
  button.style.top = '50%';
  button.style.right = '16px';
  button.style.transform = 'translateY(-50%)';
  button.style.zIndex = '2147483647';
  button.style.padding = '12px 16px';
  button.style.border = '0';
  button.style.borderRadius = '999px';
  button.style.background = '#059669';
  button.style.color = '#ffffff';
  button.style.boxShadow = '0 10px 24px rgba(15, 23, 42, 0.18)';
  button.style.cursor = 'pointer';
  button.style.font = '600 14px Arial, sans-serif';
  button.style.letterSpacing = '0.01em';
  return button;
}

async function getUserId(): Promise<string> {
  const data = await chrome.storage.local.get('userId');
  return typeof data['userId'] === 'string' && data['userId'].trim()
    ? data['userId']
    : FALLBACK_USER_ID;
}

async function activateCashback(button: HTMLButtonElement): Promise<void> {
  const originalText = button.textContent ?? 'Kích hoạt hoàn tiền';

  try {
    button.disabled = true;
    button.textContent = 'Đang kích hoạt...';

    const userId = await getUserId();
    const response = await fetch(BACKEND_AFFILIATE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        originalUrl: window.location.href,
        userId,
      }),
    });

    if (!response.ok) {
      throw new Error(`Affiliate request failed with status ${response.status}`);
    }

    const data = await response.json() as AffiliateResponse;

    if (!data.affiliateUrl) {
      throw new Error('Affiliate response did not include an affiliateUrl.');
    }

    window.location.assign(data.affiliateUrl);
  } catch (error) {
    console.error('Unable to activate cashback.', error);
    button.disabled = false;
    button.textContent = originalText;
    button.title = 'Không thể kích hoạt hoàn tiền. Vui lòng thử lại.';
  }
}

function mountCashbackButton(): void {
  if (document.getElementById(CASHBACK_BUTTON_ID)) {
    return;
  }

  const button = createCashbackButton();
  button.addEventListener('click', () => {
    void activateCashback(button);
  });

  document.body.append(button);
}

const marketplace = detectMarketplace(window.location.hostname);

if (marketplace) {
  void chrome.runtime.sendMessage({
    type: 'MARKETPLACE_DETECTED',
    marketplace,
    url: window.location.href,
  });

  if (isProductPage(marketplace, window.location.href)) {
    mountCashbackButton();
  }
}
