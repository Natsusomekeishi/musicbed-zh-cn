// ==UserScript==
// @name         Musicbed 中文化（羊阿闹）
// @name:zh-CN   Musicbed 汉化插件
// @namespace    https://space.bilibili.com/23785358
// @version      1.0.0
// @description  汉化 Musicbed 顶部导航、左侧筛选分类（流派/情绪/乐器/属性）、页脚与常用固定文案；自动适配页面跳转与动态加载内容。
// @author       羊阿闹
// @homepageURL  https://space.bilibili.com/23785358
// @supportURL   https://space.bilibili.com/23785358
// @match        *://www.musicbed.com/*
// @match        *://musicbed.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  Musicbed 汉化插件
 *  作者：羊阿闹    B 站：https://space.bilibili.com/23785358
 *
 *  安装后打开 musicbed.com 自动生效，无需任何操作。
 *  左下角有一个小小的「中」按钮：
 *    · 点击可暂时关闭汉化（会刷新页面，按钮变成 EN）
 *    · 再点一次即可重新开启
 *
 *  想自己补充词条？直接修改下方「词条区」即可，注意英文 key 用小写。
 * ─────────────────────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  /* =========================================================================
   * 1. 基础配置
   * ======================================================================= */
  const STORAGE_KEY = 'musicbed-zh-cn:enabled';
  const AUTHOR = '羊阿闹';
  const AUTHOR_URL = 'https://space.bilibili.com/23785358';

  let enabled = true;
  try {
    enabled = localStorage.getItem(STORAGE_KEY) !== '0';
  } catch (e) {
    /* 隐私模式下忽略 */
  }

  /* =========================================================================
   * 2. 词条区
   * -------------------------------------------------------------------------
   * GLOBAL：整句 / 专属短语，在页面任何位置精确匹配即替换（不会误伤歌名）。
   * SCOPED：单个常见词，只在导航、菜单、侧边筛选栏、页脚等 UI 区域替换，
   *         避免把歌名里的 “Love”“Home” 之类误翻。
   * ======================================================================= */

  // —— 全局：导航、页脚、固定营销文案、按钮等 ——
  const GLOBAL_DICT = {
    // 顶部导航 / 账号
    'songs': '歌曲',
    'sounds': '音效',
    'playlists': '歌单',
    'artists': '艺术家',
    'pricing': '价格',
    'enterprise': '企业版',
    'login': '登录',
    'log in': '登录',
    'sign in': '登录',
    'sign up': '注册',
    'sign out': '退出登录',
    'log out': '退出登录',
    'logout': '退出登录',
    'account': '账户',
    'my account': '我的账户',
    'menus': '菜单',
    'create original songs, scores, and customizations': '创作原创歌曲、配乐与定制内容',
    'license any song in the world': '为全球任意歌曲获取授权',
    'let our music curators find the sound you are looking for': '让我们的音乐顾问为你寻找理想声音',
    'start a free account. no credit card needed.': '免费创建账户，无需信用卡。',
    'by creating an account, i agree to the': '创建账户即表示你同意',
    'sign in with apple': '使用 Apple 登录',
    'sign in with google': '使用 Google 登录',
    'view all playlists': '查看全部歌单',
    'explore all playlists': '浏览全部歌单',
    'menu': '菜单',
    'search': '搜索',
    'create free account': '免费注册',
    'create account': '创建账户',
    'start free trial': '开始免费试用',
    'start your free trial': '开始免费试用',
    'get started': '立即开始',
    'start your subscription': '开始订阅',
    'upgrade': '升级',
    'subscription': '订阅',
    'projects': '项目',
    'my projects': '我的项目',
    'favorites': '收藏',
    'cart': '购物车',

    // 菜单 / 服务
    'services': '服务',
    'original music': '原创音乐',
    'rights & clearances': '版权与授权',
    'rights and clearances': '版权与授权',
    'song search': '歌曲搜索',
    'find my song': '帮我找歌',
    'this is musicbed': '了解 Musicbed',
    'our story': '品牌故事',
    'our work': '我们的作品',
    'articles': '文章',
    'curated playlists': '精选歌单',
    'help & support': '帮助与支持',
    'help and support': '帮助与支持',
    'contact us': '联系我们',
    'faq': '常见问题',
    'careers': '招聘',
    'privacy policy': '隐私政策',
    'license terms': '授权条款',
    'terms of use': '使用条款',
    'music licensing for filmmakers': '面向电影人的音乐授权',
    'footage licensing for productions': '面向影视制作的素材授权',
    'image licensing for creatives': '面向创意人的图片授权',
    'a family of brands dedicated to empowering the creative.': '一个致力于赋能创意人的品牌家族。',

    // 搜索 / 筛选通用
    'search by song': '按歌曲搜索',
    'search by song™': '按歌曲搜索™',
    'sort by': '排序方式',
    'filters': '筛选',
    'filter': '筛选',
    'clear all': '清除全部',
    'clear filters': '清除筛选',
    'view all': '查看全部',
    'see all': '查看全部',
    'show more': '展开更多',
    'show less': '收起',
    'load more': '加载更多',
    'load more songs': '加载更多歌曲',
    'apply': '应用',
    'reset': '重置',
    'done': '完成',
    'close': '关闭',
    'cancel': '取消',
    'save': '保存',
    'delete': '删除',
    'edit': '编辑',
    'back': '返回',
    'next': '下一步',
    'previous': '上一步',
    'continue': '继续',
    'submit': '提交',
    'next page': '下一页',
    'previous page': '上一页',

    // 首页 / 落地页固定文案
    'license music from emerging artists': '为新兴艺术家提供音乐授权',
    'music licensing for film': '面向电影的音乐授权',
    'no credit card required.': '无需信用卡。',
    'browse the entire musicbed collection.': '浏览 Musicbed 全部曲库。',
    'we connect creatives, agencies, and production companies with authentic, emotionally resonant artists from around the world. fully released and ready for film, tv, and advertising.': '我们将创意人、广告机构与制作公司，与来自世界各地、真实且富有情感共鸣的艺术家连接起来。所有作品均已完成版权清理，可直接用于电影、电视与广告。',
    'powerful features for high performing creative teams.': '为高效创意团队打造的强大功能。',
    'set the vibe with the most curated authentic music and sounds.': '用最精选的真实音乐与音效营造氛围。',
    'discover an unrivaled collection of music and sound effects for your films. hear the difference, only on musicbed.': '为你的影片探索无可比拟的音乐与音效曲库。听见不同，只在 Musicbed。',
    'get instant access to over 150,000+ premium sound effects and the largest curated collection of music for filmmakers, all in one subscription.': '一次订阅，即可立即使用 150,000+ 高品质音效，以及为电影人打造的最大精选音乐曲库。',
    'the most trusted music for film, now with 150,000+ premium sound effects. get access with a musicbed subscription today.': '深受信赖的电影音乐，现已加入 150,000+ 高品质音效。立即订阅 Musicbed 即可使用。',
    'the most trusted music for film, now with 150,000+ premium sound effects.': '深受信赖的电影音乐，现已拥有 150,000+ 高品质音效。',
    'get access with a musicbed subscription today.': '立即订阅 Musicbed 即可使用。',
    'the most trusted music for film, now with 150,000+': '深受信赖的电影音乐，现已拥有 150,000+',
    'premium sound effects. get access with a musicbed subscription today.': '高品质音效。立即订阅 Musicbed 即可使用。',
    'curated playlists updated weekly.': '精选歌单，每周更新。',
    'expertly curated by our team': '由我们的团队专业精选',
    'all playlists': '全部歌单',
    'filmmakers': '电影人',
    'trends': '趋势',
    'sort': '排序',
    'most recent': '最新',
    'alphabetical': '按字母顺序',
    'recently added': '最近添加',
    'length (shortest)': '时长（从短到长）',
    'length (longest)': '时长（从长到短）',
    'recent': '最近',
    'library': '资料库',
    'albums': '专辑',
    'favorite songs': '收藏的歌曲',
    'discover your favorite songs.': '发现你喜欢的歌曲。',
    "favorite songs on musicbed, and they'll appear here.": '在 Musicbed 收藏的歌曲会显示在这里。',
    'view all songs': '查看全部歌曲',
    'active': '进行中',
    'new project': '新建项目',
    'all clients': '所有客户',
    'my clients': '我的客户',
    'stay organized with projects': '用项目并并有条地管理作品',
    'plus get helpful song suggestions, collaborate with your team or clients and never lose track of your licenses.': '获取实用的歌曲推荐，与团队或客户协作，再也不会遗漏任何授权。',
    'view song versions': '查看歌曲版本',
    'hand-picked by our a&r team.': '由我们的 A&R 团队精选。',
    'fresh music from exclusive artists': '独家艺术家的新鲜音乐',
    'new single': '新单曲',
    'personalize': '个性化',
    'save with subscription': '订阅更省',
    'over 70k premium songs': '超过 7 万首精选歌曲',
    'access the largest curated collection of music.': '畅享最大的精选音乐曲库。',
    'monetize your content on youtube': '在 YouTube 上变现你的内容',
    'subscription covers monetization.': '订阅即涵盖变现授权。',
    'unlimited licenses': '无限授权',
    'license unlimited songs for your projects.': '为你的项目无限授权歌曲。',
    'quick preview': '快速预览',
    'played in the last': '最近',
    'more options': '更多选项',
    'music and sound effects for every genre, mood, and vibe.': '涵盖每种流派、情绪与氛围的音乐与音效。',
    'in-demand artists and composers.': '备受欢迎的艺术家与作曲家。',
    '1,500+ artists & composers': '1,500+ 艺术家与作曲家',
    'spark inspiration from anywhere.': '随时随地激发灵感。',
    'stay creative and connected wherever you are, whenever you want with the free musicbed ios app.': '使用免费的 Musicbed iOS App，随时随地保持创意与连接。',
    'additional links': '更多链接',
    'tailored to meet the unique needs of large organizations, agencies, and media productions, enterprise offers unparalleled flexibility and options. contact our sales team to get started.': '企业版专为大型组织、广告机构和影视制作的独特需求而设计，提供无可匹敌的灵活性与方案。联系我们的销售团队开始合作。',
    'amplify the emotion in every scene.': '让每个场景的情绪更具感染力。',
    'an exclusive collection with unmatched curation.': '独家曲库，无可比拟的精选。',
    "in-demand artists defining what's next.": '定义潮流的热门艺术家。',
    "highly curated music. now with sounds.": '极致精选音乐，现已加入音效。',
    'premium sound and music, all in one place.': '高品质音效与音乐，一站尽享。',
    'get instant access with a musicbed subscription.': '订阅 Musicbed，即刻畅享。',
    'trusted by the world\'s most creative brands.': '深受全球最具创意的品牌信赖。',
    'unmatched curation for filmmakers.': '为电影人打造的极致精选。',
    'new music and sound effects added daily.': '每日更新音乐与音效。',
    "trusted by millions of the world's best agencies, filmmakers, and creatives.": '深受全球顶尖机构、电影人和创意人信赖。',
    '100% curated. 0% filler.': '100% 精选，0% 凑数。',
    'hand-crafted. never synthetic.': '手工打造，绝非合成。',
    "match the vibe of any reference song, guaranteed.": '精准匹配任意参考歌曲的氛围。',
    'features built for filmmakers.': '为电影人打造的功能。',
    'need help finding the right song?': '还在为找不到合适的音乐发愁？',
    'have it delivered to your account within one business day.': '一个工作日内送达你的账户。',
    'get in touch': '联系我们',
    'browse by category': '按分类浏览',
    'ambience': '环境音',
    'designed': '设计音效',
    'foley': '拟音',
    'source': '素材音源',
    'curated songs': '精选歌曲',
    'premium sound effects': '高品质音效',
    'premium sound effects and music': '高品质音效与音乐',
    'the most trusted music for film': '深受电影人信赖的音乐',
    'hand-picked by our team': '由我们的团队精选',
    'most popular': '最受欢迎',
    'most licensed': '授权最多',
    'newest': '最新',
    'oldest': '最早',
    'trending': '热门趋势',

    // 歌曲详情 / 播放器固定文案
    'add to project': '添加到项目',
    'add to favorites': '添加到收藏',
    'add to playlist': '添加到歌单',
    'remove from favorites': '取消收藏',
    'similar songs': '相似歌曲',
    'related songs': '相关歌曲',
    'more by this artist': '该艺术家的更多作品',
    'song details': '歌曲信息',
    'song options': '歌曲选项',
    'show similar': '显示相似',
    'show similar songs': '显示相似歌曲',
    'add to cart': '加入购物车',
    'view cart': '查看购物车',
    'checkout': '结算',
    'details': '详情',
    'versions': '版本',
    'duration': '时长',
    'release date': '发行日期',
    'song versions': '歌曲版本',
    'credits': '制作名单',
    'composer': '作曲',
    'label': '厂牌',
    'tags': '标签',
    'lyrics': '歌词',
    'featured in': '收录于',
    'your projects': '你的项目',
    'download': '下载',
    'downloads': '下载',
    'share': '分享',
    'license': '授权',
    'licensed': '已授权',
    'billing': '账单',
    'invoices': '发票',
    'team': '团队',
    'workspace': '工作区',
    'create new workspace': '创建新工作区',
    'licenses': '授权记录',
    'owner': '所有者',
    'musicbed logo - music licensing for film': 'Musicbed 标志 - 面向电影的音乐授权',
    'overview': '概览',
    'notifications': '通知',
    'user avatar': '用户头像',
    'payment methods': '支付方式',
    'orders': '订单',
    'referrals': '推荐奖励',
    'profile settings': '个人资料设置',
    'account overview': '账户概览',
    'settings': '设置',
    'profile': '个人资料',
    'email address': '邮箱地址',
    'password': '密码',
    'forgot password?': '忘记密码？',
    'reset password': '重置密码',
    'already have an account?': '已有账户？',
    'first name': '名',
    'last name': '姓',
    'company': '公司',
    'phone': '电话',

    // 价格页
    'pay per-project or unlock savings with a subscription': '按项目付费，或通过订阅解锁更多优惠',
    'the largest curated collection of music and sounds for film.': '为电影打造的最大精选音乐与音效曲库。',
    'individual': '个人',
    'business': '企业',
    'perfect for freelance filmmakers, wedding filmmakers, creators, and podcasters.': '适合自由电影人、婚礼影像团队、创作者与播客主。',
    'perfect for production companies, agencies, brands, and non-profits.': '适合制作公司、广告机构、品牌与非营利组织。',
    'perfect for large brands or projects that need extended coverage.': '适合需要更广泛授权的大型品牌或项目。',
    'view pricing': '查看价格',
    'request quote': '获取报价',
    'social accounts up to 1m followers': '粉丝量 100 万以内的社交账号',
    'monetization (only in subscription)': '变现（仅订阅版）',
    'client and brand work': '客户与品牌项目',
    'clients up to 250 employees': '员工 250 人以内的客户',
    'clients of any size': '任意规模的客户',
    'cinema / film festival': '影院 / 电影节',
    'vod / ott / ctv': '视频点播 / OTT / 联网电视',
    'video game': '电子游戏',
    'celebrities with 1m+ followers': '粉丝量 100 万以上的名人',
    'sound effects': '音效',
    'plans': '套餐',
    'choose plan': '选择套餐',
    'compare plans': '比较套餐',
    'contact sales': '联系销售',
    'monthly': '按月',
    'annual': '按年',
    'annually': '按年',
    'per month': '每月',
    'per year': '每年',
    'billed annually': '按年计费',
    "what's included": '包含内容',
    'what is included': '包含内容',
    'custom licensing options': '定制授权方案',
    'unwatermarked downloads': '无水印下载',
    'custom music': '定制音乐',
    'single song': '单曲',
    'features': '功能',
    'all rights reserved.': '保留所有权利。'
  };

  // —— 仅在 UI 区域内生效的单词（防止误伤歌曲名）——
  const SCOPED_DICT = {
    // 筛选面板标题
    'genre': '流派',
    'genres': '流派',
    'mood': '情绪',
    'moods': '情绪',
    'artist': '艺术家',
    'attributes': '属性',
    'instrument': '乐器',
    'instruments': '乐器',
    'advanced': '高级',
    'relevance': '相关度',
    'popular': '热门',
    'all': '全部',
    'any': '不限',
    'free': '免费',
    'new': '新增',
    'updated': '已更新',
    'updated today': '今日更新',
    'updated yesterday': '昨日更新',
    'select': '选择',
    'selected': '已选择',
    'options': '选项',
    'more': '更多',
    'less': '更少',
    'home': '首页',
    'explore': '探索',
    'discover': '发现',
    'featured': '精选',
    'browse': '浏览',
    'shop': '商店',
    'learn': '了解',
    'about': '关于',
    'support': '支持',
    'help': '帮助',
    'contact': '联系',
    'legal': '法律',
    'follow': '关注',
    'language': '语言',
    'english': '英语',
    'back to top': '回到顶部',

    // 歌单浮层 / 播放列表
    'vibes': '氛围',
    'inspirational': '励志',
    'travel': '旅行',
    'feeling good': '感觉真好',
    "what's new": '最新上架',
    'artists on tour': '艺术家巡演',
    '2025 musicbed awards': '2025 Musicbed 大奖',
    'vintage revival': '复古复兴',
    'y2k nostalgia': 'Y2K 怀旧',
    'earworm melodies': '洗脑旋律',

    // 艺术家筛选 / 注册页
    'artist country': '艺术家国家/地区',
    'artist name': '艺术家姓名',
    'url search': '链接搜索',
    'email': '邮箱',
    'or': '或',
    'terms': '条款',
    'listen': '试听',
    'create': '创建',
    'to full songs.': '完整歌曲。',
    'temp songs.': '临时歌曲。',

    // 筛选状态 / 时间范围
    'downloaded': '已下载',
    'purchased': '已购买',
    'recently played': '最近播放',
    'in cart': '购物车中',
    'played in the last 30 days': '最近 30 天内播放',
    '30 days': '30 天',
    '60 days': '60 天',
    '90 days': '90 天',

    // 密码规则
    '8 characters minimum': '至少 8 个字符',
    '1 uppercase character': '至少 1 个大写字母',
    '1 lowercase character': '至少 1 个小写字母',
    '1 numerical digit': '至少 1 个数字',

    // 公司账户引导
    'set up your company account': '设置公司账户',
    "we'll customize musicbed for your business needs": '我们将根据你的业务需求定制 Musicbed',
    'company website': '公司网站',
    'enter your url to auto-fill your company info': '输入网址以自动填充公司信息',
    'company name': '公司名称',
    'company type': '公司类型',
    'select your industry': '选择你的行业',
    'set up your workspace': '设置你的工作区',
    'organize your music, team, and projects': '管理你的音乐、团队与项目',
    'name your workspace': '为工作区命名',
    'png or jpeg. max 1mb': 'PNG 或 JPEG，最大 1MB',

    // 流派
    'acoustic': '原声',
    'alternative': '另类',
    'ambient': '氛围',
    'americana': '美式',
    'beats': '节拍',
    'bluegrass': '蓝草',
    'blues': '蓝调',
    'children\'s': '儿童',
    'cinematic': '电影感',
    'classical': '古典',
    'country': '乡村',
    'dance': '舞曲',
    'disco': '迪斯科',
    'edm': '电子舞曲',
    'electronic': '电子',
    'experimental': '实验',
    'folk': '民谣',
    'funk': '放克',
    'gospel': '福音',
    'hip hop': '嘻哈',
    'hip-hop': '嘻哈',
    'hip hop/rap': '嘻哈/说唱',
    'holiday': '节日',
    'house': '浩室',
    'indie': '独立',
    'indie pop': '独立流行',
    'indie rock': '独立摇滚',
    'jazz': '爵士',
    'kids': '儿童',
    'latin': '拉丁',
    'lo-fi': '低保真',
    'lofi': '低保真',
    'metal': '金属',
    'new age': '新世纪',
    'orchestral': '管弦乐',
    'pop': '流行',
    'pop rock': '流行摇滚',
    'post rock': '后摇',
    'punk': '朋克',
    'r&b': '节奏布鲁斯',
    'r&b/soul': '节奏布鲁斯/灵魂',
    'rap': '说唱',
    'reggae': '雷鬼',
    'rock': '摇滚',
    'singer-songwriter': '唱作人',
    'soul': '灵魂',
    'soundtrack': '原声配乐',
    'spoken word': '口语',
    'techno': '科技舞曲',
    'trap': '陷阱说唱',
    'vintage': '复古',
    'world': '世界音乐',

    // 情绪
    'adventurous': '冒险',
    'aggressive': '激烈',
    'angry': '愤怒',
    'atmospheric': '氛围感',
    'beautiful': '唯美',
    'bittersweet': '苦乐参半',
    'calm': '平静',
    'carefree': '无忧无虑',
    'confident': '自信',
    'contemplative': '沉思',
    'dark': '黑暗',
    'determined': '坚定',
    'dramatic': '戏剧化',
    'dreamy': '梦幻',
    'driving': '推进感',
    'eccentric': '怪诞',
    'ecstatic': '狂喜',
    'eerie': '诡异',
    'elegant': '优雅',
    'emotional': '感性',
    'energetic': '活力',
    'epic': '史诗',
    'euphoric': '欢欣',
    'feel good': '愉悦',
    'fun': '有趣',
    'funny': '搞笑',
    'groovy': '律动',
    'happy': '快乐',
    'haunting': '萦绕',
    'heartbreak': '心碎',
    'hopeful': '充满希望',
    'inspiring': '鼓舞人心',
    'intense': '紧张激烈',
    'light': '轻快',
    'love': '爱情',
    'melancholy': '忧郁',
    'minimal': '极简',
    'mysterious': '神秘',
    'nostalgic': '怀旧',
    'peaceful': '宁静',
    'playful': '俏皮',
    'powerful': '有力',
    'quirky': '古怪',
    'relaxing': '放松',
    'romantic': '浪漫',
    'sad': '悲伤',
    'scary': '恐怖',
    'serious': '严肃',
    'sexy': '性感',
    'smooth': '顺滑',
    'somber': '沉重',
    'soulful': '深情',
    'suspense': '悬疑',
    'tender': '温柔',
    'tense': '紧张',
    'triumphant': '凯旋',
    'uplifting': '振奋',
    'upbeat': '欢快',
    'warm': '温暖',
    'weird': '怪诞',
    'chill': '惬意',
    'moody': '情绪化',
    'anthemic': '颂歌感',
    'corporate': '企业宣传',
    'cinematic epic': '电影史诗',

    // 乐器
    'piano': '钢琴',
    'guitar': '吉他',
    'acoustic guitar': '原声吉他',
    'electric guitar': '电吉他',
    'bass': '贝斯',
    'double bass': '低音提琴',
    'drums': '鼓',
    'drum kit': '架子鼓',
    'percussion': '打击乐',
    'strings': '弦乐',
    'violin': '小提琴',
    'viola': '中提琴',
    'cello': '大提琴',
    'brass': '铜管',
    'horns': '号角',
    'trumpet': '小号',
    'trombone': '长号',
    'saxophone': '萨克斯',
    'woodwinds': '木管',
    'flute': '长笛',
    'clarinet': '单簧管',
    'synth': '合成器',
    'synthesizer': '合成器',
    'organ': '管风琴',
    'ukulele': '尤克里里',
    'banjo': '班卓琴',
    'mandolin': '曼陀林',
    'harp': '竖琴',
    'choir': '合唱',
    'orchestra': '管弦乐团',
    'keys': '键盘',
    'vocals': '人声',

    // 乐器（补充）
    'accordion': '手风琴',
    'ambient sounds': '环境音效',
    'bells': '铃音',
    'claps': '拍手',
    'clav': '克拉维琴',
    'fiddle': '提琴',
    'harmonica': '口琴',
    'harpsichord': '羽管键琴',
    'humming': '哼唱',
    'kazoo': '卡祖笛',
    'nature sounds': '自然音效',
    'rhodes': '电钢琴',
    'snaps': '响指',
    'sound fx': '音效',
    'steel guitar': '钢弦吉他',
    'stomps': '跺脚',
    'string bass': '弦贝斯',
    'theremin': '特雷门琴',
    'turntable': '唱盘',
    'vocoder': '声码器',
    'whistling': '口哨',
    'wurlitzer': '电风琴',

    // 高级筛选
    'exclude': '排除',
    'lyrical': '抒情',
    'key': '调性',
    'major': '大调',
    'all major': '所有大调',
    'minor': '小调',
    'all minor': '所有小调',
    'build': '推进',
    'steady': '稳定',
    'song length': '歌曲时长',
    'slow': '慢速',
    'med-slow': '中慢速',
    'medium': '中速',
    'med-fast': '中快速',
    'fast': '快速',
    'duet': '二重唱',
    'female': '女声',
    'male': '男声',
    'group': '合唱组',
    'harmony': '和声',
    'oohs & ahhs': '哦啊和声',
    'screaming': '嘶吼',
    'shouts': '呼喊',

    // 属性
    'instrumental': '纯音乐',
    'instrumentals': '纯音乐',
    'vocal': '有人声',
    'male vocals': '男声',
    'female vocals': '女声',
    'lyrics included': '含歌词',
    'explicit': '露骨歌词',
    'clean': '洁净版',
    'clean version': '洁净版',
    'live': '现场版',
    'remix': '混音版',
    'cover': '翻唱',
    'loop': '循环',
    'loops': '循环',
    'stems': '分轨',
    'no vocals': '无人声',
    'with vocals': '有人声',

    // 属性（补充）
    'a cappella': '阿卡贝拉',
    'abstract': '抽象',
    'african': '非洲',
    'ballad': '叙事歌',
    'beach': '海滩',
    'beat': '节拍',
    'bouncy': '弹跳感',
    'caribbean': '加勒比',
    'celtic': '凯尔特',
    'chinese': '中国风',
    'classical collection': '古典合集',
    'dubstep': '回响贝斯',
    'earthy': '质朴',
    'east asian': '东亚',
    'easy listening': '轻松聆听',
    'enchanted': '奇幻',
    'espionage': '谍战',
    'ethereal': '空灵',
    'foreign language': '外语',
    'french': '法语',
    'funky': '放克风',
    'glitchy': '故障感',
    'gloomy': '阴郁',
    'groove': '律动',
    'grungy': '垃圾摇滚风',
    'industrial': '工业风',
    'italian': '意大利',
    'korean': '韩语',
    'lounge': '休闲',
    'lullaby': '摇篮曲',
    'mandarin': '国语',
    'middle eastern': '中东',
    'motown': '摩城',
    'native american': '美洲原住民',
    'norwegian': '挪威',
    'psychedelic': '迷幻',
    'public domain': '公有领域',
    'pulsing': '脉动',
    'raw': '粗粝',
    'retro': '复古',
    'russian': '俄语',
    'sci-fi': '科幻',
    'shuffle': '摇摆节奏',
    'soft': '柔和',
    'solo instrument': '独奏乐器',
    'spanish': '西班牙',
    'spiritual': '灵性',
    'static': '静止',
    'surf': '冲浪',
    'swagger': '张扬',
    'tagalog/filipino': '他加禄语/菲律宾语',
    'train beat': '列车节拍',
    'tribal': '部落',
    'vintage collection': '复古合集',
    'western': '西部',
    'whimsical': '奇想',
    'wild': '狂野',
    'wondrous': '奇妙',
    'worship': '敬拜',

    // 音效分类：环境音（Ambience）
    'warfare ambience': '战争环境',
    'urban ambience': '城市环境',
    'transportation ambience': '交通环境',
    'traffic ambience': '车流环境',
    'town ambience': '城镇环境',
    'scifi ambience': '科幻环境',
    'restaurant & bar ambience': '餐厅与酒吧环境',
    'residential & suburban ambience': '住宅与郊区环境',
    'public place ambience': '公共场所环境',
    'office ambience': '办公室环境',
    'nautical ambience': '航海环境',
    'lakeside & tropical ambience': '湖畔与热带环境',
    'industrial ambience': '工业环境',
    'hospital ambience': '医院环境',
    'hitech ambience': '高科技环境',
    'forest & nature ambience': '森林与自然环境',
    'emergency ambience': '紧急情况环境',
    'crowd - small ambience': '小型人群环境',
    'crowd - large ambience': '大型人群环境',

    // 音效分类：设计音效（Designed）
    'whoosh - long': '长呼啸',
    'whoosh - short': '短呼啸',
    'whoosh': '呼啸',
    'tonal': '音调',
    'stinger': '冲击音',
    'rhythmic': '节奏',
    'rumble': '轰隆',
    'riser': '上升音',
    'reverses': '倒放',
    'ping': '叮声',
    'impact - long': '长冲击',
    'impact - short': '短冲击',
    'impact - soft': '柔和冲击',
    'impact - hard': '强烈冲击',
    'impact': '冲击',
    'ethereal': '空灵',
    'eerie': '诡异',
    'drone': '持续低鸣',
    'braam': '铜管轰鸣',
    'boom': '轰鸣',
    'bass dive': '低音下潜',

    // 音效分类：拟音（Foley）
    'whistles': '口哨',
    'voices': '人声',
    'swooshes': '呼啸',
    'objects - wheeled': '带轮物体',
    'objects - general': '普通物体',
    'objects - bags & accessories': '包袋与配件',
    'leather': '皮革',
    'human body': '人体',
    'gore': '血腥',
    'footsteps - human': '人类脚步',
    'footsteps - animal': '动物脚步',
    'fight': '打斗',
    'equipment': '设备',
    'cloth': '布料',
    'crowds - general': '人群（通用）',
    'crowds - battle': '人群（战斗）',
    'crowds - applause and celebration': '人群（掌声与庆祝）',
    'cartoon': '卡通',
    'food & drink - eating & drinking': '食品与饮品（饮食）',
    'food & drink - cooking, glassware, tableware': '食品与饮品（烹饪、玻璃器皿、餐具）',
    'movement - animals & creatures': '运动（动物与生物）',
    'movement - crowd, human, & presence': '运动（人群、人类与存在感）',

    // 音效分类：素材音源（Source）
    'wood': '木材',
    'wings': '翅膀',
    'windows': '窗户',
    'weather': '天气',
    'weapons': '武器',
    'weapons - armor': '武器与盔甲',
    'water': '水',
    'vehicle - electric, utility, bicycle': '车辆（电动、工程、自行车）',
    'vehicle - racing': '赛车',
    'vehicle - military': '军用车辆',
    'vehicles - mechanism': '车辆机械',
    'vehicles - doors': '车门',
    'vegetation': '植被',
    'user interface': '用户界面',
    'trains': '列车',
    'toys': '玩具',
    'tools': '工具',
    'sports': '运动',
    'snow': '雪',
    'scifi - weapons': '科幻武器',
    'scifi - general': '科幻（通用）',
    'rubber': '橡胶',
    'rope': '绳索',
    'rocks': '岩石',
    'robots': '机器人',
    'rain': '雨',
    'plastic': '塑料',
    'paper': '纸张',
    'natural disaster': '自然灾害',
    'musical': '乐器声',
    'motors': '马达',
    'mechanical': '机械',
    'magic': '魔法',
    'machines': '机器',
    'lasers': '激光',
    'ice': '冰',
    'guns': '枪械',
    'glass': '玻璃',
    'geothermal': '地热',
    'games': '游戏',
    'fireworks': '烟花',
    'fire': '火焰',
    'explosions': '爆炸',
    'electricity': '电力',
    'drawers': '抽屉',
    'doors - knocking': '敲门',
    'doors - hardware': '门五金',
    'doors - electric, hitech, hydraulic': '电动/高科技/液压门',
    'doors - creaking': '门吱呀声',
    'doors - closing': '关门',
    'destruction': '破坏',
    'creatures - ethereal': '生灵（空灵）',
    'creatures - dinosaurs': '生物（恐龙）',
    'creatures - general': '生物（通用）',
    'computers': '电脑',
    'communications - cellphone': '通讯（手机）',
    'communications - camera': '通讯（相机）',
    'communications - general': '通讯（通用）',
    'clocks': '时钟',
    'chemicals': '化学品',
    'chains': '链条',
    'ceramics': '陶瓷',
    'bullets': '子弹',
    'beeps': '提示音',
    'animals - general': '动物（通用）',
    'animals - wild': '野生动物',
    'animals - farm': '农场动物',
    'animals - domesticated': '家养动物',
    'animals - birds': '鸟类',
    'alarms': '警报',
    'aircraft': '飞机',
    'air & wind': '空气与风',
    'animals - amphibian & aquatic': '动物（两栖与水生）',
    'animals - insects & bugs': '动物（昆虫与虫类）',
    'boats, ships, & submarines': '船只、舰艇与潜艇',
    'creatures - beasts & monsters': '生物（野兽与怪物）',
    'dirt & sand': '泥土与沙',
    'liquid & mud': '液体与泥浆',
    'scifi - ships & vehicles': '科幻（飞船与载具）',
    'vehicles - alarms, horns, & sirens': '车辆（警报、喇叭与警笛）',
    'vehicles - cars, trucks, bus, & construction': '车辆（轿车、卡车、公交与工程车）',
    'vehicles - atv & motorcycle': '车辆（全地形车与摩托车）',

    // Coverage 弹窗
    'coverage': '覆盖范围',
    'standard': '标准',
    'covers web/social, podcast, internal, industrial': '涵盖网络/社交媒体、播客、内部使用、工业用途',
    'add extended options': '添加扩展选项',
    'tv, cinema, broadcast, vod, ott, ctv, film festival or radio': '电视、影院、广播电视、VOD、OTT、CTV、电影节或广播',
    'client size': '客户规模',
    'small': '小型',
    '0-100 employees': '0-100 名员工',
    '101-250 employees': '101-250 名员工',
    '250+ employees': '250+ 名员工',
    'need assistance?': '需要帮助？',
    'contact support': '联系客服'
  };

  // —— 属性文案（title / aria-label / placeholder / value）——
  const ATTR_DICT = {
    'search (moods, genres, or themes)': '搜索（情绪、流派或主题）',
    'search projects': '搜索项目',
    'view song versions': '查看歌曲版本',
    'describe a sound effect or scene': '描述一个音效或场景',
    'select your industry': '选择你的行业',
    'name your workspace': '为工作区命名',
    'company name': '公司名称',
    'company website': '公司网站',
    'enter your url to auto-fill your company info': '输入网址以自动填充公司信息',
    'png or jpeg. max 1mb': 'PNG 或 JPEG，最大 1MB',
    'enter your email': '输入邮箱',
    'create a password': '创建密码',
    'enter your password': '输入密码',
    'confirm password': '确认密码',
    'search songs, sounds, artists, playlists...': '搜索歌曲、音效、艺术家、歌单…',
    'search songs, sounds, artists, playlists': '搜索歌曲、音效、艺术家、歌单',
    'search': '搜索',
    'song options': '歌曲选项',
    'play': '播放',
    'pause': '暂停',
    'play song': '播放歌曲',
    'pause song': '暂停歌曲',
    'previous page': '上一页',
    'next page': '下一页',
    'previous': '上一步',
    'next': '下一步',
    'close': '关闭',
    'open menu': '打开菜单',
    'open navigation menu': '打开导航菜单',
    'close menu': '关闭菜单',
    'main navigation': '主导航',
    'footer navigation': '页脚导航',
    'toggle filters': '切换筛选',
    'show filters': '显示筛选',
    'hide filters': '隐藏筛选',
    'clear filters': '清除筛选',
    'remove': '移除',
    'remove filter': '移除筛选',
    'close filters': '关闭筛选',
    'search and filter songs': '搜索并筛选歌曲',
    'play button': '播放按钮',
    'not covered by subscription': '订阅不涵盖',
    'more options': '更多选项',
    'played in the last 30 days': '最近 30 天内播放',
    'sort by': '排序方式',
    'select an option': '请选择',
    'breadcrumb': '面包屑导航',
    'skip to content': '跳到主要内容',
    'loading': '加载中'
  };

  /* =========================================================================
   * 3. 词典工具
   * ======================================================================= */
  const ZERO_WIDTH = /[\u200B-\u200D\uFEFF]/g;

  function normKey(str) {
    return String(str)
      .replace(ZERO_WIDTH, '')
      .replace(/[’‘`´]/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function toMap(obj) {
    const map = new Map();
    for (const key of Object.keys(obj)) {
      map.set(normKey(key), obj[key]);
    }
    return map;
  }

  const GLOBAL_MAP = toMap(GLOBAL_DICT);
  const SCOPED_MAP = toMap(SCOPED_DICT);
  const ATTR_MAP = toMap(ATTR_DICT);

  const TRAILING_PUNCT = /[\s.,:;!?…·\-–—›»"'）)】\]]+$/;

  const REL_TIME_UNIT = {
    second: '秒',
    minute: '分钟',
    hour: '小时',
    day: '天',
    week: '周',
    month: '个月',
    year: '年'
  };

  // “Updated 1 week ago” / “Updated just now” 这类会变的文案
  function translateRelativeTime(key) {
    const match = key.match(/^updated\s+(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago$/);
    if (match) {
      return `更新于 ${match[1]} ${REL_TIME_UNIT[match[2]]}前`;
    }
    if (key === 'updated just now') return '刚刚更新';

    const played = key.match(/^played in the last (\d+) days?$/);
    if (played) return `最近 ${played[1]} 天内播放`;

    const range = key.match(/^(\d+)\s+(day|week|month|year)s?$/);
    if (range) {
      return `${range[1]} ${REL_TIME_UNIT[range[2]]}`;
    }

    return null;
  }

  /**
   * 个别单词在不同位置含义不同，用上下文修正。
   * 例如 Coverage 弹窗里的 Medium 指“中型”，不是 BPM 的“中速”。
   */
  function contextualTranslate(el, key) {
    if (!el || !el.closest) return null;
    try {
      const dialog = el.closest('[role="dialog"], [class*="chakra-modal"], [class*="chakra-dialog"]');
      if (dialog) {
        const text = dialog.textContent || '';
        if (/client\s*size|客户规模/i.test(text)) {
          if (key === 'medium') return '中型';
          if (key === 'small') return '小型';
        }
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function lookup(key, includeScoped) {
    let hit = GLOBAL_MAP.get(key);
    if (hit) return hit;

    if (includeScoped) {
      hit = SCOPED_MAP.get(key);
      if (hit) return hit;
    }

    // 允许 “Create Free Account.” / “Genre:” 这类带标点的写法
    const core = key.replace(TRAILING_PUNCT, '');
    if (core && core !== key) {
      hit = GLOBAL_MAP.get(core);
      if (hit) return hit;
      if (includeScoped) {
        hit = SCOPED_MAP.get(core);
        if (hit) return hit;
      }
    }
    return null;
  }

  function lookupAttr(value) {
    const key = normKey(value);
    let hit = ATTR_MAP.get(key);
    if (hit) return hit;
    hit = GLOBAL_MAP.get(key);
    if (hit) return hit;
    const core = key.replace(TRAILING_PUNCT, '');
    if (core && core !== key) {
      return ATTR_MAP.get(core) || GLOBAL_MAP.get(core) || null;
    }
    return null;
  }

  /* =========================================================================
   * 4. 作用域判断
   * -------------------------------------------------------------------------
   * 只在“界面区域”内翻译单个单词，避免把歌曲名、艺术家名翻掉。
   * ======================================================================= */
  const SCOPE_SELECTOR = [
    '[data-cy^="_Header"]',
    '[data-cy^="_Menu"]',
    '[data-cy^="_SideFilters"]',
    '[data-cy^="_FilterCategory"]',
    '[data-cy^="_FiltersSegment"]',
    '[data-cy^="_SortSegment"]',
    '[data-cy^="_SearchSegment"]',
    '[data-cy^="_SearchBySong"]',
    '[data-cy^="_BrowseBar"]',
    '[data-cy^="_FindMySong"]',
    '[data-cy^="_Footer"]',
    '[data-cy^="_SubFooter"]',
    '[data-cy^="_BrandBar"]',
    '[data-cy^="_PlaylistsPopover"]',
    '[data-cy^="_CategoryFilters"]',
    '[data-cy^="_CategoryButton"]',
    '[data-cy^="_Register"]',
    'form',
    'header',
    'nav',
    'footer',
    'aside',
    'select',
    'option',
    '[role="navigation"]',
    '[role="menu"]',
    '[role="menubar"]',
    '[role="listbox"]',
    '[role="dialog"]',
    '[role="tablist"]',
    '[role="toolbar"]',
    '[role="banner"]',
    '[role="contentinfo"]',
    '[class*="chakra-accordion"]',
    '[class*="chakra-menu"]',
    '[class*="chakra-popover"]',
    '[class*="chakra-select"]',
    '[class*="chakra-modal"]',
    '[class*="chakra-tabs"]',
    '[class*="sidebar"]',
    '[class*="Sidebar"]',
    '[class*="navigation"]',
    '[class*="Navigation"]',
    '[class*="breadcrumb"]',
    '[class*="Breadcrumb"]',
    'a[href*="/genres/"]',
    'a[href*="/moods/"]',
    'a[href*="/instruments/"]',
    'a[href*="/attributes/"]',
    'a[href*="/playlists/"]',
    'a[href*="/terms-and-conditions"]',
    'a[href*="/privacy-policy"]'
  ].join(',');

  let scopeCache = new WeakMap();

  function inScope(el) {
    if (!el || el.nodeType !== 1) return false;
    if (scopeCache.has(el)) return scopeCache.get(el);

    let result = false;
    try {
      result = !!el.closest(SCOPE_SELECTOR);
    } catch (e) {
      result = false;
    }
    scopeCache.set(el, result);
    return result;
  }

  /* =========================================================================
   * 5. 翻译执行
   * ======================================================================= */
  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CODE', 'PRE',
    'KBD', 'SAMP', 'SVG', 'MATH', 'CANVAS', 'IFRAME', 'VIDEO', 'AUDIO', 'OBJECT'
  ]);

  const SKIP_SELECTOR = '[translate="no"], .notranslate, [contenteditable="true"], #mb-zh-toggle-host';

  function isSkippedNode(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    if (SKIP_TAGS.has(parent.tagName)) return true;
    try {
      if (parent.closest(SKIP_SELECTOR)) return true;
    } catch (e) {
      /* ignore */
    }
    return false;
  }

  const HAS_LATIN = /[A-Za-z]/;

  function translateTextNode(node) {
    if (!enabled) return;
    const raw = node.nodeValue;
    if (!raw || !HAS_LATIN.test(raw)) return;

    const scoped = inScope(node.parentElement);
    const key = normKey(raw);
    if (!key) return;

    const hit = contextualTranslate(node.parentElement, key) || translateRelativeTime(key) || lookup(key, scoped);
    if (!hit) return;

    const leading = (raw.match(/^\s*/) || [''])[0];
    const trailing = (raw.match(/\s*$/) || [''])[0];
    const next = leading + hit + trailing;
    if (next !== raw) {
      node.nodeValue = next;
    }
  }

  const ATTR_NAMES = ['placeholder', 'title', 'aria-label'];

  function translateAttributes(el) {
    if (!enabled || el.nodeType !== 1) return;

    for (const name of ATTR_NAMES) {
      const value = el.getAttribute(name);
      if (!value || !HAS_LATIN.test(value)) continue;
      const hit = lookupAttr(value);
      if (hit) el.setAttribute(name, hit);
    }

    // 图片描述也用全局词条，但不用单词表，降低误伤
    const alt = el.getAttribute('alt');
    if (alt && HAS_LATIN.test(alt)) {
      const hit = GLOBAL_MAP.get(normKey(alt));
      if (hit) el.setAttribute('alt', hit);
    }

    // <input type="button|submit|reset" value="...">
    if (el.tagName === 'INPUT') {
      const type = (el.getAttribute('type') || '').toLowerCase();
      if (type === 'button' || type === 'submit' || type === 'reset') {
        const val = el.value;
        if (val && HAS_LATIN.test(val)) {
          const hit = lookupAttr(val);
          if (hit) el.value = hit;
        }
      }
    }
  }

  function walkTextNodes(root, callback) {
    if (!root) return;
    if (root.nodeType === 3) {
      callback(root);
      return;
    }
    if (root.nodeType !== 1) return;

    let walker;
    try {
      walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          return isSkippedNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
    } catch (e) {
      return;
    }

    const batch = [];
    let node = walker.nextNode();
    while (node) {
      batch.push(node);
      node = walker.nextNode();
    }
    for (let i = 0; i < batch.length; i++) callback(batch[i]);
  }

  /**
   * 处理被 <br> 拆成两段的句子，例如：
   *   <p>Have it delivered to your account<br/>within one business day.</p>
   * 整段命中词条时直接替换为中文，去掉 br。
   */
  function translateSplitBlock(el) {
    const nodes = el.childNodes;
    if (!nodes || nodes.length !== 3) return false;
    if (nodes[0].nodeType !== 3 || nodes[2].nodeType !== 3) return false;
    if (nodes[1].nodeType !== 1 || nodes[1].tagName !== 'BR') return false;

    const fullKey = normKey(nodes[0].nodeValue + ' ' + nodes[2].nodeValue);
    if (!fullKey) return false;

    const hit = lookup(fullKey, inScope(el));
    if (!hit) return false;

    el.textContent = hit;
    return true;
  }

  function walkSplitBlocks(root) {
    if (!root || root.nodeType !== 1) return;
    let walker;
    try {
      walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    } catch (e) {
      return;
    }

    let el = walker.nextNode();
    while (el) {
      if (!(el.closest && el.closest(SKIP_SELECTOR))) {
        translateSplitBlock(el);
        translateSimpleBlock(el);
      }
      el = walker.nextNode();
    }
  }

  /**
   * 处理只含文本节点（可能被 React 注释 <!-- --> 分割）的整段文案，
   * 例如音效页标语：text<!-- -->text
   */
  function translateSimpleBlock(el) {
    let hasText = false;
    const nodes = el.childNodes;
    if (!nodes || !nodes.length) return false;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (node.nodeType === 3) {
        if (node.nodeValue && node.nodeValue.trim()) hasText = true;
      } else if (node.nodeType !== 8) {
        return false;
      }
    }
    if (!hasText) return false;

    const key = normKey(el.textContent);
    if (!key) return false;

    const hit = contextualTranslate(el, key) || translateRelativeTime(key) || lookup(key, inScope(el));
    if (!hit) return false;

    el.textContent = hit;
    return true;
  }

  function scanElement(el) {
    if (!enabled || !el || el.nodeType !== 1) return;
    if (el.closest && el.closest(SKIP_SELECTOR)) return;

    translateAttributes(el);

    walkSplitBlocks(el);
    if (translateSplitBlock(el)) return;

    // 同时处理当前元素上的所有属性节点
    if (el.querySelectorAll) {
      const withAttrs = el.querySelectorAll('[placeholder], [title], [aria-label], [alt]');
      for (let i = 0; i < withAttrs.length; i++) translateAttributes(withAttrs[i]);
      const inputs = el.querySelectorAll('input[type="button"], input[type="submit"], input[type="reset"]');
      for (let i = 0; i < inputs.length; i++) translateAttributes(inputs[i]);
    }

    walkTextNodes(el, translateTextNode);
  }

  function scanNode(node) {
    if (!enabled || !node) return;
    if (node.nodeType === 3) {
      if (!isSkippedNode(node)) translateTextNode(node);
      return;
    }
    if (node.nodeType !== 1) return;
    scanElement(node);
  }

  function fullScan() {
    if (!enabled) return;
    scopeCache = new WeakMap();
    scanElement(document.body);
  }

  /* =========================================================================
   * 6. MutationObserver：适配 React 动态渲染 / 无限滚动 / 弹窗
   * ======================================================================= */
  const pendingNodes = new Set();
  let flushTimer = null;

  function scheduleFlush() {
    if (flushTimer || !enabled) return;
    flushTimer = setTimeout(() => {
      flushTimer = null;
      if (!enabled) {
        pendingNodes.clear();
        return;
      }
      const batch = Array.from(pendingNodes);
      pendingNodes.clear();
      for (let i = 0; i < batch.length; i++) {
        scanNode(batch[i]);
      }
    }, 100);
  }

  function queueNode(node) {
    if (!node) return;
    pendingNodes.add(node);
    scheduleFlush();
  }

  function handleMutations(mutations) {
    if (!enabled) return;
    for (let i = 0; i < mutations.length; i++) {
      const mutation = mutations[i];

      if (mutation.type === 'characterData') {
        queueNode(mutation.target);
        continue;
      }

      if (mutation.type === 'attributes') {
        queueNode(mutation.target);
        continue;
      }

      const added = mutation.addedNodes;
      for (let j = 0; j < added.length; j++) {
        const node = added[j];
        if (node.nodeType === 1 || node.nodeType === 3) queueNode(node);
      }
    }
  }

  let observer = null;

  function startObserver() {
    if (observer || !document.body) return;
    observer = new MutationObserver(handleMutations);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label', 'alt', 'value']
    });
  }

  /* =========================================================================
   * 7. SPA 路由变化（站内跳转不会刷新页面）
   * ======================================================================= */
  let lastUrl = location.href;

  function handleUrlChange() {
    if (location.href === lastUrl) return;
    lastUrl = location.href;
    if (!enabled) return;
    scopeCache = new WeakMap();
    // 等新页面渲染出来再整体扫一遍
    setTimeout(fullScan, 300);
    setTimeout(fullScan, 1200);
  }

  window.addEventListener('popstate', handleUrlChange);
  setInterval(handleUrlChange, 800);

  /* =========================================================================
   * 8. 左下角开关
   * ======================================================================= */
  function showToggle() {
    if (document.getElementById('mb-zh-toggle-host')) return;

    const host = document.createElement('div');
    host.id = 'mb-zh-toggle-host';
    host.style.cssText = [
      'position:fixed',
      'left:14px',
      'bottom:14px',
      'z-index:2147483000',
      'width:34px',
      'height:34px'
    ].join(';');

    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        :host { all: initial; }
        button {
          width: 34px;
          height: 34px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: ${enabled ? 'rgba(17,17,17,.72)' : 'rgba(160,160,160,.55)'};
          color: #fff;
          font: 600 12px/34px -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
          text-align: center;
          cursor: pointer;
          opacity: .45;
          transition: opacity .18s ease, transform .18s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,.18);
        }
        button:hover { opacity: 1; transform: scale(1.06); }
      </style>
      <button type="button"></button>
    `;

    const button = shadow.querySelector('button');
    button.textContent = enabled ? '中' : 'EN';
    button.title = enabled
      ? `Musicbed 汉化已启用（作者：${AUTHOR}）\n点击关闭汉化并刷新页面\n${AUTHOR_URL}`
      : `Musicbed 汉化已关闭（作者：${AUTHOR}）\n点击重新启用并刷新页面\n${AUTHOR_URL}`;

    button.addEventListener('click', () => {
      try {
        localStorage.setItem(STORAGE_KEY, enabled ? '0' : '1');
      } catch (e) {
        /* 隐私模式下也能用，只是不记忆 */
      }
      enabled = !enabled;
      location.reload();
    });

    document.documentElement.appendChild(host);
  }

  /* =========================================================================
   * 9. 启动
   * ======================================================================= */
  function boot() {
    showToggle();

    if (!enabled) {
      console.info(`[Musicbed 汉化] 已关闭（作者：${AUTHOR} ${AUTHOR_URL}）`);
      return;
    }

    fullScan();
    startObserver();

    // 二次补扫，兜底首屏异步渲染
    setTimeout(fullScan, 600);
    setTimeout(fullScan, 1800);

    console.info(
      `%c Musicbed 汉化已启用 %c 作者：${AUTHOR} · ${AUTHOR_URL} `,
      'background:#111;color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;',
      'background:#e8e8e8;color:#111;padding:2px 6px;border-radius:0 4px 4px 0;'
    );
  }

  // 便于调试：在控制台执行 MusicbedZh.rescan()
  try {
    window.MusicbedZh = {
      rescan: fullScan,
      dict: { global: GLOBAL_DICT, scoped: SCOPED_DICT, attr: ATTR_DICT },
      get enabled() {
        return enabled;
      }
    };
  } catch (e) {
    /* ignore */
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
