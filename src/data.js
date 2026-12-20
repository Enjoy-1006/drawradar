// Sample seed data — clearly labeled "sample" in the UI.
// Structure mirrors the planned Amplify Gen 2 Data model (Giveaway + UserEntry).
export const CATEGORIES = [
  { id: 'all', en: 'All', zh: '全部' },
  { id: 'digital', en: 'Digital', zh: '数码' },
  { id: 'food', en: 'Food & Drink', zh: '餐饮' },
  { id: 'beauty', en: 'Beauty', zh: '美妆' },
  { id: 'travel', en: 'Travel', zh: '旅行' },
  { id: 'shows', en: 'Shows & Tickets', zh: '演出' },
  { id: 'gaming', en: 'Gaming', zh: '游戏' },
  { id: 'home', en: 'Home', zh: '家居' },
  { id: 'giftcard', en: 'Gift Cards', zh: '购物卡' },
  { id: 'sports', en: 'Sports', zh: '运动' },
  { id: 'pets', en: 'Pets', zh: '宠物' },
];

const d = (daysFromNow, hour = 20) => {
  const t = new Date(); t.setDate(t.getDate() + daysFromNow); t.setHours(hour, 0, 0, 0);
  return t.toISOString();
};

// All entries below are SAMPLE data for demonstration, not live campaigns.
export const SAMPLE_GIVEAWAYS = [
  { id: 's1', sample: true, title: 'Win a flagship smartphone (16GB + 1TB)', organizer: 'Sample Tech Creator', category: 'digital', prize: 'Flagship phone, top configuration', prizeValue: '¥5,599', howToEnter: 'Follow the organizer and repost the original post.', sourceUrl: 'https://m.weibo.cn/detail/5368049235660908', drawAt: d(2), winners: 1, entries: 48210 },
  { id: 's2', sample: true, title: '60 cash prizes — like & repost to enter', organizer: 'Sample Lifestyle Creator', category: 'giftcard', prize: 'Cash prize × 60 winners', prizeValue: '¥6,000 pool', howToEnter: 'Like and repost the original post before the draw.', sourceUrl: 'https://m.weibo.cn/detail/5376327991431007', drawAt: d(0, 23), winners: 60, entries: 129340 },
  { id: 's3', sample: true, title: 'Coffee vouchers for 10 followers', organizer: 'Sample Coffee Brand', category: 'food', prize: 'Coffee voucher × 10', prizeValue: '¥25 each', howToEnter: 'Follow and comment on the original post.', sourceUrl: 'https://m.weibo.cn/detail/5376710109565906', drawAt: d(2), winners: 10, entries: 8930 },
  { id: 's4', sample: true, title: 'Sealed white smartphone, cash-convertible', organizer: 'Sample Digital Creator', category: 'digital', prize: 'Brand-new sealed smartphone', prizeValue: '¥5,999', howToEnter: 'Follow and repost. No filtering of winners.', sourceUrl: 'https://m.weibo.cn/detail/5368788684114476', drawAt: d(3), winners: 1, entries: 96400 },
  { id: 's5', sample: true, title: 'Winter foodie gift box (noodle + snack bundle)', organizer: 'Sample Food Brands', category: 'food', prize: 'Winter gift box × 1', prizeValue: '¥199', howToEnter: 'Follow both brands, like, repost and comment.', sourceUrl: 'https://m.weibo.cn/detail/5376373532656033', drawAt: d(19), winners: 1, entries: 3120 },
  { id: 's6', sample: true, title: 'Wireless ear-clip earbuds — comment to win', organizer: 'Sample Audio Creator', category: 'digital', prize: 'Ear-clip earbuds × 1', prizeValue: '¥499', howToEnter: 'Comment on the post; reposting boosts your chance.', sourceUrl: 'https://m.weibo.cn/detail/5374589304570634', drawAt: d(2), winners: 1, entries: 21560 },
  { id: 's7', sample: true, title: '¥20 no-threshold food voucher × 3', organizer: 'Sample Snack Brand', category: 'food', prize: '¥20 voucher × 3', prizeValue: '¥20 each', howToEnter: 'Follow the brand and repost with the campaign hashtag.', sourceUrl: 'https://m.weibo.cn/detail/5376757276344503', drawAt: d(11), winners: 3, entries: 5410 },
  { id: 's8', sample: true, title: 'Cola merch mystery gift', organizer: 'Sample Beverage Partner', category: 'food', prize: 'Random branded merch × 1', prizeValue: '¥129', howToEnter: 'Repost and comment with the campaign hashtag.', sourceUrl: 'https://m.weibo.cn/detail/5376675518612677', drawAt: d(3), winners: 1, entries: 7740 },
  { id: 's9', sample: true, title: 'Budget 5G smartphone for loyal fans', organizer: 'Sample Phone Reviewer', category: 'digital', prize: '5G smartphone × 1', prizeValue: '¥1,299', howToEnter: 'Follow and repost; loyal-fan badge required.', sourceUrl: 'https://m.weibo.cn/detail/5370555505311994', drawAt: d(4), winners: 1, entries: 18220 },
  { id: 's10', sample: true, title: 'Plush mascot keychain × 3', organizer: 'Sample Platform Official', category: 'home', prize: 'Plush keychain × 3', prizeValue: '¥59 each', howToEnter: 'Follow and repost with the campaign hashtag.', sourceUrl: 'https://m.weibo.cn/detail/5376305580999801', drawAt: d(9), winners: 3, entries: 22140 },
  { id: 's11', sample: true, title: 'Over-ear headphones — repost to enter', organizer: 'Sample Tech Reviewer', category: 'digital', prize: 'Over-ear headphones × 1', prizeValue: '¥899', howToEnter: 'Repost the original post.', sourceUrl: 'https://m.weibo.cn/detail/5375759961033914', drawAt: d(6), winners: 1, entries: 13480 },
  { id: 's12', sample: true, title: 'Joint winter gift pack from 22 brands', organizer: 'Sample Food Alliance', category: 'food', prize: '22-brand joint gift pack × 1', prizeValue: '¥888', howToEnter: 'Follow and leave a warm comment.', sourceUrl: 'https://m.weibo.cn/detail/5376358429229983', drawAt: d(19), winners: 1, entries: 6890 },
];
