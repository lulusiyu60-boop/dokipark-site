// 情趣乐园主页的游戏清单。加游戏、开放待上线的游戏、把飞行棋放回来，都只改这一个文件。
// 每一项：
//   id    内部名字，也是图标的名字（图标画在 js/park.js 的 ICON 里）
//   code  项目编号，「提建议 · 报问题」里选了这个游戏就按这个编号记
//   name  游戏名
//   hook  名字下面粉色那一行
//   tags  再下面灰色小字那一行，几段，中间自动加 ·（董事长 2026-11-20：试过只留一行，觉得不如三行好看，又加回来了）
//   url   游戏网址，一律用 dokipark.com 下面的新网址
//   langUrl true = 这个游戏有按语言分的网址（/tw/、/en/、/ja/、/ko/ 四个都要有），主页是繁 / 英 / 日 / 韩时点进去直接到那一版。心跳连线做好以后加上
//   cover true = 有封面图（电脑端大屏的大卡片上用，covers/<id>-<语言>.webp，由 docs/tools/make_covers.py 从那个游戏的推特分享卡缩出来）。没有的先用图标占位
//   thumb true = 有手机上的小方块图（卡片左边那块，thumbs/<id>-<语言>.webp，由 docs/tools/make_thumbs.py 画）。没有的手机上用图标占位
//   soon  true = 待上线：看得到、点不开，虚线边，右边「待上线」。开放时把 soon 去掉
//   hidden true = 先不显示（资料留着）
// 其他四种语言（繁 / 英 / 日 / 韩）的游戏名、宣传语在 js/lang.js 的 games 里，加了游戏那边也要各补一条。
// 改了游戏名要重新出字体（标题字体只带了用到的那些字）。为什么这样排，见项目里的 AGENTS.md。
window.PARK_GAMES = [
  { id: 'duo', cover: true, thumb: true, code: '043', name: '心跳连线', hook: '在线匹配，心跳加速', tags: ['多人寸止游戏', '指挥或被指挥'], url: 'games/duo.html' },
  { id: 'beat', cover: true, thumb: true, code: '037', name: '发情节拍器', hook: '跟着节拍被玩到浑身发抖了', tags: ['红灯停', '黄灯慢', '绿灯快'], url: 'games/beat.html' },
  { id: 'seal', cover: true, thumb: true, code: '035', name: '骚货认证局', hook: '亲手盖章 · 11 种样式出图', tags: ['选出你的骚货属性', '晒出认证书'], url: 'games/seal.html' },
  { id: 'xp', cover: true, thumb: true, code: '028', name: '性癖瓶子', hook: '性癖指数都要溢出来了', tags: ['挑你的性癖，涂满每个瓶子'], url: 'games/xp.html' },
  { id: 'slot', cover: true, thumb: true, code: '055', name: '情趣老虎机', hook: '拉一下杆，一杆抽出谁和谁', tags: ['2–12 人传手机', '做什么、做多久'], url: 'games/slot.html' },
  { id: 'last', cover: true, thumb: true, code: '054', name: '最后一根', hook: '最后一个松手的人，受罚', tags: ['2–5 人', '一台手机', '真心话或大冒险'], url: 'games/last.html' },
  { id: 'rev', cover: true, thumb: true, code: '045', name: '情趣左轮', hook: '线下聚会必玩游戏，迅速升温', tags: ['2–10 人', '一台手机', '轮流扣扳机'], url: 'games/rev.html' },
  { id: 'bomb', cover: true, thumb: true, code: '046', name: '情趣炸弹', hook: '线下聚会必玩游戏，紧张刺激', tags: ['2–10 人传手机', '炸了就认罚'], url: 'games/bomb.html' },
  { id: 'hyp', cover: true, code: '044', name: '催眠游戏', hook: '跟随我的指引，慢慢沉浸', tags: ['躺好，看着屏幕，什么都别想'], url: 'https://hypno.dokipark.com/', langUrl: true, soon: true },
  { id: 'edge', code: '053', name: '寸止挑战', hook: '忍得腿都要软了', url: 'https://cichi.dokipark.com/', soon: true },
  { id: 'fight', code: '047', name: '情趣格斗', hook: '刺激有趣的格斗小游戏', url: 'https://fight.dokipark.com/', soon: true },
  { id: 'ludo', cover: true, code: '002', name: '情趣飞行棋', hook: '让骰子来替你决定', tags: ['单人情侣都能玩', '也能线上一起玩'], url: 'https://feixingqi.dokipark.com/', langUrl: true, hidden: true },
];

window.PARK_LINKS = {
  news: 'https://x.com/dokipark_cn',
  email: 'hello@dokipark.com',
  feedbackApi: 'https://houtai.jiyu12.com/api/feedback',
};
