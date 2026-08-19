const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 设置 Pug 为模板引擎
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// 将 public 文件夹设为静态资源目录（你的图片和 CSS 都在这）
app.use(express.static(path.join(__dirname, 'public')));

// 把球员数据全部存在后端！
const playersData = [
  { name: "Manuel Neuer", pos: "GK", en: "Bayern's long-serving captain and one of the most influential goalkeepers of his generation, known for redefining the 'sweeper-keeper' role.", ja: "バイエルンの長年のキャプテンであり、「スイーパーキーパー」という役割を再定義した、世代を代表するゴールキーパーの一人。" },
  { name: "Sven Ulreich", pos: "GK", en: "A reliable backup goalkeeper with years of Bundesliga experience, ready to step in whenever called upon.", ja: "豊富なブンデスリーガ経験を持つ、頼れる控えゴールキーパー。求められればいつでも準備ができている。" },
  { name: "Jonas Urbig", pos: "GK", en: "A promising young goalkeeper brought in to develop alongside Bayern's established stars.", ja: "バイエルンの実力派選手たちと共に成長することを期待される、有望な若手ゴールキーパー。" },
  { name: "Dayot Upamecano", pos: "DF", en: "A commanding central defender known for his pace and aggressive ball-winning style.", ja: "スピードと积极的なボール奪取が持ち味の、頼れるセンターバック。" },
  { name: "Kim Min-jae", pos: "DF", en: "A physically dominant South Korean defender who brings strength and composure to Bayern's backline.", ja: "バイエルンの最終ラインに強さと落ち着きをもたらす、フィジカルに秀でた韓国出身のディフェンダー。" },
  { name: "Jonathan Tah", pos: "DF", en: "A composed and experienced center-back known for his positional discipline and leadership.", ja: "冷静沈着で経験豊富なセンターバック。ポジショニングの規律とリーダーシップに定評がある。" },
  { name: "Nathaniel Brown", pos: "DF", en: "A young full-back developed through Bayern's own academy system.", ja: "バイエルン自前の育成システムから育った若手サイドバック。" },
  { name: "Alphonso Davies", pos: "DF", en: "One of the fastest full-backs in world football, famous for his explosive pace down the left flank.", ja: "世界的にも屈指のスピードを誇るサイドバックで、左サイドを駆け上がる爆発的な加速力で知られる。" },
  { name: "Hiroki Ito", pos: "DF", en: "A versatile Japanese defender capable of playing across the backline, known for his calm ball control.", ja: "冷静なボールコントロールを持ち、最終ラインの複数のポジションをこなせる万能型の日本人ディフェンダー。" },
  { name: "Josip Stanišić", pos: "DF", en: "A flexible defender who can operate as a full-back or center-back, valued for his adaptability.", ja: "サイドバックとセンターバックの両方をこなせる柔軟性が評価されているディフェンダー。" },
  { name: "Joshua Kimmich", pos: "MF", en: "A versatile leader who can play as a defensive midfielder or right-back, known for his vision and passing range.", ja: "守備的ミッドフィルダーとライトバックの両方をこなせる万能型のリーダーで、視野の広さとパスの精度に定評がある。" },
  { name: "Tom Bischof", pos: "MF", en: "A young midfield talent from Bayern's academy, seen as part of the club's next generation.", ja: "バイエルンの育成組織出身の若手中盤タレントで、クラブの次世代を担う存在と見られている。" },
  { name: "Jamal Musiala", pos: "MF", en: "One of the most technically gifted young players in world football, celebrated for his dribbling and creativity.", ja: "世界屈指の技術を持つ若手選手の一人で、ドリブルと創造性の高さで高く評価されている。" },
  { name: "Arijon Ibrahimović", pos: "MF", en: "A young attacking midfielder known for his technical skill and eye for goal.", ja: "高い技術とゴールへの嗅覚を持つ、若い攻撃的ミッドフィルダー。" },
  { name: "Konrad Laimer", pos: "MF", en: "An energetic box-to-box midfielder known for his work rate and defensive contribution.", ja: "運動量とディフェンス面での貢献で知られる、エネルギッシュなボックス・トゥ・ボックス型ミッドフィルダー。" },
  { name: "Bakcary Sapoko Ndiaye", pos: "MF", en: "A young midfielder developing his game within Bayern's competitive squad.", ja: "バイエルンの層の厚いスカッドの中でプレーの幅を広げている若手ミッドフィルダー。" },
  { name: "Lennart Karl", pos: "MF", en: "One of Bayern's most exciting academy graduates, seen as a rising star of German football.", ja: "バイエルン育成組織が生んだ最も期待される選手の一人で、ドイツサッカーの新星と目されている。" },
  { name: "Aleksandar Pavlović", pos: "MF", en: "A composed young midfielder known for his passing accuracy and game intelligence.", ja: "パスの正確さとサッカーIQの高さで知られる、落ち着いた若手ミッドフィルダー。" },
  { name: "Felipe Chávez", pos: "MF", en: "A young Paraguayan midfielder brought in to add depth and future potential to the squad.", ja: "スカッドに厚みと将来性をもたらすために加入した、若きパラグアイ人ミッドフィルダー。" },
  { name: "David Santos Daiber", pos: "MF", en: "A promising young midfielder developing through Bayern's youth pathway.", ja: "バイエルンの育成ルートを通じて成长している、期待の若手ミッドフィルダー。" },
  { name: "Harry Kane", pos: "FW", en: "A world-class striker and prolific goalscorer, renowned for his finishing and playmaking ability.", ja: "世界的なストライカーであり、得点力とゲームメイク能力の両方で高く評価される得点王。" },
  { name: "Serge Gnabry", pos: "FW", en: "A pacey winger known for cutting inside and finishing with his left foot.", ja: "内側にカットインし、左足でのフィニッシュを得意とする、スピード豊かなウインガー。" },
  { name: "Luis Díaz", pos: "FW", en: "A dynamic Colombian winger known for his dribbling, pace, and direct attacking style.", ja: "ドリブルとスピード、极端的攻撃スタイルで知られる、躍動感あふれるコロンビア人ウインガー。" },
  { name: "Michael Olise", pos: "FW", en: "A creative attacker known for his dribbling and precise set-piece delivery.", ja: "ドリブルと精密なセットプレーの供給力で知られる、创造性豊かなアタッカー。" },
  { name: "Ismael Saibari", pos: "FW", en: "A versatile attacking player who can operate across multiple forward positions.", ja: "複数の前線ポジションをこなせる、多才な攻撃的选手。" },
  { name: "Vincent Kompany", pos: "Head Coach", en: "A former world-class defender turned head coach, leading Bayern with a modern, attacking philosophy since 2024.", ja: "世界的なディフェンダーから監督に転身した人物で、2024年よりモダンで攻撃的な哲学のもとバイエルンを率いている。" }
];

// 路由：当用户访问网址时，把上面的数据塞进 index 模板里渲染出来！
app.get('/', (req, res) => {
  res.render('index', { players: playersData });
});

// 监听 3000 端口
app.listen(PORT, () => {
  console.log(`喵！服务器启动成功！请访问 http://localhost:${PORT}`);
});