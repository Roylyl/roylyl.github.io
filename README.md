<p align="center">
  <img src="assets/portrait-160.jpg" width="96" alt="罗宇伦Roy Luo">
</p>

<h1 align="center">罗宇伦 · Roy Luo</h1>

<p align="center">面向消费电子、嵌入式系统与音频的个人作品集</p>

<p align="center">
  <a href="https://roylyl.github.io/"><img src="https://img.shields.io/badge/website-roylyl.github.io-0f172a?style=flat-square" alt="个人主页"></a>
  <a href="#网站架构"><img src="https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20JavaScript-native-485866?style=flat-square" alt="原生HTML、CSS与JavaScript"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-2563eb?style=flat-square" alt="GPL-3.0-only许可证"></a>
  <a href="https://github.com/Roylyl/roylyl.github.io/commits/main/"><img src="https://img.shields.io/github/last-commit/Roylyl/roylyl.github.io?style=flat-square&amp;label=updated&amp;color=485866" alt="仓库最近更新"></a>
</p>

<p align="center">
  <a href="https://roylyl.github.io/">访问主页</a> ·
  <a href="#主页内容">主页内容</a> ·
  <a href="#本地预览">本地预览</a> ·
  <a href="#内容维护">内容维护</a> ·
  <a href="#联系与简历">联系与简历</a>
</p>

我是湖南农业大学卓越工程师学院智能科学与技术本科生。这个网站记录我做过的硬件样机、嵌入式音频项目和软件工具，也收录智能眼镜等方向的实习经历、音乐实践及简历。

## 主页内容

[首页](index.html)从个人介绍和技术方向开始，依次展示实习经历、项目、音乐、社交媒体和联系方式。实习区收录雷鸟创新、康通电子、深圳科创学院和印梦科技四段经历。

| 展示入口 | 内容 |
| --- | --- |
| [音享贴 · LENGHE SoundShare](soundshare.html) | 蓝牙音频共享原型，介绍首版PCB、双路音频链路、多端控制和应用场景。 |
| [超声波定向扬声器](ultrasonic.html) | 基于ESP32的定向音频样机，介绍信号链、电路、工程过程与样机画面。 |
| [WinPlay](index.html#winplay) · [源码](https://github.com/Roylyl/WinPlay) | Windows上的CarPlay接收端，支持USB直连、电脑热点和局域网。 |
| [MacPlay](index.html#macplay) · [源码](https://github.com/Roylyl/MacPlay) | macOS上的CarPlay接收端，支持USB或共用Wi-Fi。 |
| [其他项目](other-projects.html) | SoundTest、ASRtest、MacDuo、READMEWriter和DeerWebTranslator，以及Astra电脑操作实验《晚渡》。 |
| [产品与创业理念](philosophy.html) | 围绕产品判断、交互设计、技术组合、使用验证、经营与长期研究的思考。 |

WinPlay和MacPlay的首页卡片提供各自的GitHub下载量和Star徽标。《晚渡》由Codex GPT-6 Astra操作MacBook上的FL Studio完成，用于记录Computer Use实验。

## 浏览体验

- 桌面端顶部导航随滚动显示当前章节，窄屏可通过菜单打开目录。首页与详情页支持连续导航和浏览器前进、后退，详情页也能直接打开。
- 支持简体中文、繁體中文与English，主页简历下载随语言切换。社交二维码可放大，账号可直接复制。
- 图片加载时显示占位，失败后可重试。演出视频按访问地区选择YouTube或哔哩哔哩原生播放器，专题试听与背景音乐互斥。

## 本地预览

在仓库根目录启动Python3预览服务器。主站使用原生HTML、CSS和JavaScript，无需安装前端依赖或打包。

| 系统 | 命令 |
| --- | --- |
| macOS/Linux | `python3 scripts/preview.py 8000` |
| Windows | `py -3 scripts/preview.py 8000` |

启动后打开[http://127.0.0.1:8000/](http://127.0.0.1:8000/)，按`Ctrl+C`停止。端口占用时，替换命令和浏览器地址里的端口。预览服务器默认只监听本机，支持音频分段请求。请通过HTTP浏览，以便加载详情页和本地资源。

## 网站架构

主站由首页和四个详情页组成，由GitHub Pages直接提供静态页面。连续导航负责详情页加载和历史记录，共用模块负责语言、导航栏、图片加载与媒体播放。照片、应用图标、二维码、音频和简历存放在`assets/`。

[`music/`音乐子站](music/README.md)独立维护播放器、音乐数据和Service Worker。演出视频、地区识别和GitHub徽标依赖对应的外部服务。

## 内容维护

| 要更新的内容 | 入口 |
| --- | --- |
| 个人介绍、能力、四段实习、首页项目卡、音乐与联系方式 | [index.html](index.html) |
| 音享贴、超声波、其他软件项目和理念详情 | [soundshare.html](soundshare.html)、[ultrasonic.html](ultrasonic.html)、[other-projects.html](other-projects.html)、[philosophy.html](philosophy.html) |
| 三语文案和简历映射 | [i18n.js](i18n.js) |
| 首页布局与通用卡片 | [style.css](style.css)、[portfolio-cards.css](portfolio-cards.css) |
| 当前章节、跨页导航和资源预加载 | [nav-scroll.js](nav-scroll.js)、[continuous-navigation.js](continuous-navigation.js)、[site-preload.js](site-preload.js) |
| 图片、演出视频、背景音乐和主页GitHub统计 | [image-loading.js](image-loading.js)、[regional-video.js](regional-video.js)、[background-music.js](background-music.js)、[github-stats.js](github-stats.js) |

修改中文正文时同步对应的繁体、英文映射。更新CSS、JavaScript或简历后，递增受影响页面对应链接的`?v=`参数。替换简历时保留下载文件名，并同步首页链接和`i18n.js`中的`resumeAssets`。详情页导航或预加载规则调整时，核对`siteNavigationVersion`和嵌入页的版本参数。

## 发布

GitHub Pages可从`main`分支根目录直接提供站点。推送发布分支后，由GitHub Pages更新[线上主页](https://roylyl.github.io/)。需保留现有页面路径，首页的详情链接和预加载规则以这些路径为入口。

## 联系与简历

- GitHub：[@Roylyl](https://github.com/Roylyl)
- 邮箱：[L3092105572@gmail.com](mailto:L3092105572@gmail.com)
- 社交账号与二维码：[首页社交区](index.html#social)

| 语言 | 简历 |
| --- | --- |
| 简体中文 | [罗宇伦_简历.pdf](assets/罗宇伦_简历.pdf) |
| 繁體中文 | [羅宇倫_履歷.pdf](assets/羅宇倫_履歷.pdf) |
| English | [Roy Luo_Resume.pdf](assets/Roy%20Luo_Resume.pdf) |

## 版权与第三方内容

本仓库中由罗宇伦Roy Luo原创且有权授权的代码、文字、视频、简历、图片及其他内容采用 [GNU General Public License v3.0](LICENSE)（`GPL-3.0-only`，仅第3版）发布。第三方依赖、音乐、商标、嵌入内容及另有说明的材料不因本次许可变更而重新授权；本地依赖声明见 [vendor/liquid-glass/LICENSES.txt](vendor/liquid-glass/LICENSES.txt)。

背景音乐《你离开了南京，从此没有人和我说话》仅用于个人作品集的非商业展示与页面体验演示。本人不主张拥有该音乐作品、录音制品或相关素材的著作权及其他权利，相关权利归原作者、表演者、录音制作者及其他合法权利人所有；此处不构成版权许可或对第三方的再授权。

页面中的YouTube、哔哩哔哩、GitHub、Instagram、微信、抖音、WhatsApp、Microsoft、Visual Studio Code等名称、商标、嵌入内容及服务归各自权利人所有；相关引用仅用于识别、链接或展示服务，不表示存在隶属、授权、赞助或官方合作关系。

如相关权利人认为网站内容或素材侵犯其合法权益，请通过上方邮箱联系；核实权利信息后，将及时停止使用并移除相关内容。

Copyright © 2026罗宇伦Roy Luo. 原创内容按GPL-3.0-only授权；第三方权利如上所述。
