# Musicbed 汉化插件（Tampermonkey）

> 适用于 Microsoft Edge / Google Chrome 的 Musicbed 中文化油猴脚本。
> 作者：**羊阿闹** · B 站：<https://space.bilibili.com/23785358>

安装后打开 [musicbed.com](https://www.musicbed.com/) 自动生效，无需额外操作。

---

## 功能

- **顶部导航**：歌曲、音效、歌单、服务、价格、企业版、登录、免费注册等
- **歌单下拉菜单**：流派 / 氛围栏目、全部分类与精选歌单名
- **左侧筛选栏**：流派、情绪、艺术家、属性、乐器、高级，以及展开后的全部选项
- **筛选状态**：收藏、已下载、已授权、最近播放、时间范围等
- **音效页**：环境音 / 设计音效 / 拟音 / 素材音源及全部子分类标签
- **歌单 / 资料库 / 项目**：页签、排序菜单、收藏与项目空状态文案
- **账户 / 注册**：账户侧边栏、注册页文案、密码规则、公司账户引导、Coverage 授权范围弹窗
- **页面固定文案**：首页、音效页、价格页、页脚等
- **动态时间**：`Updated 1 week ago` → `更新于 1 周前`，`30 days` → `30 天`

脚本只翻译界面文案，不会翻译歌曲名、艺术家名、歌单名等内容，避免把 `Love`、`Home` 这类歌名误翻。

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)（Edge 加载项商店 / Chrome 应用商店均可）。
2. 下载本仓库的 `musicbed-zh-cn.user.js`，拖进浏览器窗口，在 Tampermonkey 弹窗中点击「安装」。
3. 打开 <https://www.musicbed.com/>，脚本自动运行。

也可以打开 Tampermonkey 管理面板 →「+」新建脚本 → 粘贴脚本全文 → `Ctrl + S` 保存。

## 开关

页面左下角有一个圆形小按钮：

- 显示 **中**：汉化已开启
- 点击后页面刷新，按钮变为 **EN**，汉化关闭
- 再点一次重新开启

## 自定义词条

脚本顶部「词条区」分为：

| 字典 | 作用 |
| --- | --- |
| `GLOBAL_DICT` | 整句 / 专属短语，页面任意位置精确匹配 |
| `SCOPED_DICT` | 单个单词，只在导航、菜单、筛选栏等界面区域生效 |
| `ATTR_DICT` | 搜索框提示、`title` / `aria-label` 等属性文案 |

补充时注意英文 key 使用小写，整句需与页面文本一致（脚本会自动忽略多余空格和常见标点）。

## 文件

- `musicbed-zh-cn.user.js` —— 油猴脚本本体
- `使用说明.md` —— 详细安装与自定义说明

## 说明

- 支持域名：`www.musicbed.com`、`musicbed.com`
- 不包含 `support.musicbed.com` 帮助中心
- 与 Musicbed 官方无关，仅供个人学习与浏览便利使用
