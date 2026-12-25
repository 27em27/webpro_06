const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id: 1, code: "JE01", name: "東京駅" },
  { id: 2, code: "JE07", name: "舞浜駅" },
  { id: 3, code: "JE12", name: "新習志野駅" },
  { id: 4, code: "JE13", name: "幕張豊砂駅" },
  { id: 5, code: "JE14", name: "海浜幕張駅" },
  { id: 6, code: "JE05", name: "新浦安駅" },
];



let station2 = [
  { id: 1, code: "JE01", name: "東京駅", change: "総武本線，中央線，etc", passengers: 403831, distance: 0 },
  { id: 2, code: "JE02", name: "八丁堀駅", change: "日比谷線", passengers: 31071, distance: 1.2 },
  { id: 3, code: "JE05", name: "新木場駅", change: "有楽町線，りんかい線", passengers: 67206, distance: 7.4 },
  { id: 4, code: "JE07", name: "舞浜駅", change: "舞浜リゾートライン", passengers: 76156, distance: 12.7 },
  { id: 5, code: "JE12", name: "新習志野駅", change: "", passengers: 11655, distance: 28.3 },
  { id: 6, code: "JE17", name: "千葉みなと駅", change: "千葉都市モノレール", passengers: 16602, distance: 39.0 },
  { id: 7, code: "JE18", name: "蘇我駅", change: "内房線，外房線", passengers: 31328, distance: 43.0 },
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

// app.get("/keiyo2", (req, res) => {
//   // 本来ならここにDBとのやり取りが入る
//   res.render('db2', { data: station });
// });



app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', { data: station2 });
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});


app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[number];
  res.render('keiyo2_detail', {id: number, data: detail});
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});


app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});


// ===== 3作品の初期データ =====
let aotCharacters = [
  { id: 1, name: "エレン・イェーガー", affiliation: "調査兵団", description: "自由を求めて巨人と戦う物語の中心人物。", image: "/public/images/進撃/elen_face.png", fullImage: "/public/images/進撃/elen_body.png" },
  { id: 2, name: "ミカサ・アッカーマン", affiliation: "調査兵団", description: "優れた戦闘能力を持ち、仲間を守ろうとする兵士。", image: "/public/images/進撃/mikasa_face.png", fullImage: "/public/images/進撃/mikasa_body.png" },
  { id: 3, name: "アルミン・アルレルト", affiliation: "調査兵団", description: "知識と洞察力を生かして作戦を立てる兵士。", image: "/public/images/進撃/almin_face.png", fullImage: "/public/images/進撃/almin_body.png" },
  { id: 4, name: "リヴァイ", affiliation: "調査兵団", description: "卓越した戦闘技術を持つ兵士長。", image: "/public/images/進撃/rivai_face.png", fullImage: "/public/images/進撃/rivai_body.png" },
  { id: 5, name: "エルヴィン・スミス", affiliation: "調査兵団", description: "人類の未来を考え、兵団を率いる団長。", image: "/public/images/進撃/elvin_face.png", fullImage: "/public/images/進撃/elvin_body.png" },
  { id: 6, name: "ハンジ・ゾエ", affiliation: "調査兵団", description: "巨人の研究に強い関心を持つ兵士。", image: "/public/images/進撃/hanji_face.png", fullImage: "/public/images/進撃/hanji_body.png" },
  { id: 7, name: "ジャン・キルシュタイン", affiliation: "調査兵団", description: "現実的な考え方と指揮能力を持つ兵士。", image: "/public/images/進撃/jan_face.png", fullImage: "/public/images/進撃/jan_body.png" },
  { id: 8, name: "コニー・スプリンガー", affiliation: "調査兵団", description: "仲間思いで身軽な兵士。", image: "/public/images/進撃/cony_face.png", fullImage: "/public/images/進撃/cony_body.png" },
  { id: 9, name: "サシャ・ブラウス", affiliation: "調査兵団", description: "狩猟で培った感覚と弓の技術を持つ兵士。", image: "/public/images/進撃/sasha_face.png", fullImage: "/public/images/進撃/sasha_body.png" },
  { id: 10, name: "アニ・レオンハート", affiliation: "第104期訓練兵団", description: "格闘術に優れた訓練兵。", image: "/public/images/進撃/ani_face.png", fullImage: "/public/images/進撃/ani_body.png" },
  { id: 11, name: "ライナー・ブラウン", affiliation: "第104期訓練兵団", description: "体格がよく、訓練兵の中で頼られる存在。", image: "/public/images/進撃/liner_face.png", fullImage: "/public/images/進撃/liner_body.png" },
  { id: 12, name: "ベルトルト・フーバー", affiliation: "第104期訓練兵団", description: "落ち着いた性格で高い能力を持つ訓練兵。", image: "/public/images/進撃/berutolt_face.png", fullImage: "/public/images/進撃/berutolt_body.png" },
  { id: 13, name: "クリスタ・レンズ", affiliation: "第104期訓練兵団", description: "仲間に対して思いやりを持つ訓練兵。", image: "/public/images/進撃/kurista_face.png", fullImage: "/public/images/進撃/kurista_body.png" },
  { id: 14, name: "マルコ・ボット", affiliation: "第104期訓練兵団", description: "周囲をまとめることが得意な訓練兵。", image: "/public/images/進撃/maruko_face.png", fullImage: "/public/images/進撃/maruko_body.png" },
];

let harrypotterCharacters = [
  { id: 1, name: "ハリー・ポッター", affiliation: "グリフィンドール", description: "ホグワーツで魔法を学ぶ物語の主人公。", image: "/public/images/harrypotter/harry.png", fullImage: "" },
  { id: 2, name: "ハーマイオニー・グレンジャー", affiliation: "グリフィンドール", description: "豊富な知識と優れた魔法の技術を持つ。", image: "/public/images/harrypotter/hermione.png", fullImage: "" },
  { id: 3, name: "ロン・ウィーズリー", affiliation: "グリフィンドール", description: "ハリーの親友で、共に冒険する仲間。", image: "/public/images/harrypotter/ron.png", fullImage: "" },
  { id: 4, name: "ドラコ・マルフォイ", affiliation: "スリザリン", description: "ハリーと対立することの多い生徒。", image: "/public/images/harrypotter/draco.png", fullImage: "" },
  { id: 5, name: "アルバス・ダンブルドア", affiliation: "ホグワーツ", description: "ホグワーツの校長を務める魔法使い。", image: "/public/images/harrypotter/dumbledore.png", fullImage: "" },
  { id: 6, name: "セブルス・スネイプ", affiliation: "ホグワーツ", description: "魔法薬学などを教える教師。", image: "/public/images/harrypotter/snape.png", fullImage: "" },
  { id: 7, name: "ルーナ・ラブグッド", affiliation: "レイブンクロー", description: "独自の視点と豊かな想像力を持つ生徒。", image: "/public/images/harrypotter/luna.png", fullImage: "" },
  { id: 8, name: "ルビウス・ハグリッド", affiliation: "ホグワーツ", description: "魔法生物を大切にする人物。", image: "/public/images/harrypotter/hagrid.png", fullImage: "" },
  { id: 9, name: "シリウス・ブラック", affiliation: "不死鳥の騎士団", description: "ハリーの家族と深いつながりを持つ魔法使い。", image: "/public/images/harrypotter/sirius.png", fullImage: "" },
  { id: 10, name: "ヴォルデモート", affiliation: "死喰い人", description: "強大な魔力を持つ闇の魔法使い。", image: "/public/images/harrypotter/voldemort.png", fullImage: "" },
];

let avengersCharacters = [
  { id: 1, name: "アイアンマン", affiliation: "アベンジャーズ", description: "トニー・スタークが開発したスーツで戦うヒーロー。", image: "/public/images/avengers/ironman.png", fullImage: "" },
  { id: 2, name: "キャプテン・アメリカ", affiliation: "アベンジャーズ", description: "盾を使って戦うスティーブ・ロジャース。", image: "/public/images/avengers/captain_america.png", fullImage: "" },
  { id: 3, name: "ソー", affiliation: "アベンジャーズ", description: "雷の力を持つアスガルドの戦士。", image: "/public/images/avengers/thor.png", fullImage: "" },
  { id: 4, name: "ブラック・ウィドウ", affiliation: "アベンジャーズ", description: "高度な戦闘技術を持つエージェント。", image: "/public/images/avengers/black_widow.png", fullImage: "" },
  { id: 5, name: "ホークアイ", affiliation: "アベンジャーズ", description: "正確な弓の技術を持つクリント・バートン。", image: "/public/images/avengers/hawkeye.png", fullImage: "" },
  { id: 6, name: "ハルク", affiliation: "アベンジャーズ", description: "強大な力を持つブルース・バナーの変身した姿。", image: "/public/images/avengers/hulk.png", fullImage: "" },
  { id: 7, name: "ブルース・バナー", affiliation: "アベンジャーズ", description: "ハルクへ変身する科学者。", image: "/public/images/avengers/bruce_banner.png", fullImage: "" },
  { id: 8, name: "スパイダーマン", affiliation: "アベンジャーズの協力者", description: "蜘蛛の能力を持つピーター・パーカー。", image: "/public/images/avengers/spiderman.png", fullImage: "" },
  { id: 9, name: "ドクター・ストレンジ", affiliation: "魔術師", description: "魔術を操る元外科医。", image: "/public/images/avengers/doctor_strange.png", fullImage: "" },
  { id: 10, name: "ワンダ・マキシモフ", affiliation: "アベンジャーズ", description: "特殊な能力を持つスカーレット・ウィッチ。", image: "/public/images/avengers/wanda.png", fullImage: "" },
  { id: 11, name: "ロキ", affiliation: "アスガルド", description: "幻術などを使うソーの弟。", image: "/public/images/avengers/loki.png", fullImage: "" },
];

// IDを配列の添字と区別するためfor文で対象を探す
function findNumber(data, id) {
  for (let i = 0; i < data.length; i++) {
    if (String(data[i].id) === id) {
      return i;
    }
  }
  return -1;
}

// 名前は必須．前後の空白を除いて文字数を確認
function validInput(body) {
  if (!body || typeof body.name !== "string" ||
      typeof body.affiliation !== "string" ||
      typeof body.description !== "string") {
    return false;
  }
  if (body.name.trim().length == 0 || body.name.length > 100 ||
      body.affiliation.length > 100 || body.description.length > 1000) {
    return false;
  }
  return true;
}

let aotNextId = 15;
let harrypotterNextId = 11;
let avengersNextId = 12;

// 作品選択画面
app.get("/", (req, res) => {
  res.render("character_home");
});

// ===== 進撃の巨人 =====
// 一覧表示
app.get("/aot", (req, res) => {
  res.render("character_list", { title: "進撃の巨人", base: "/aot", label: "所属", data: aotCharacters });
});

// 新規登録画面
app.get("/aot/create", (req, res) => {
  res.render("character_form", { title: "進撃の巨人", base: "/aot", label: "所属", item: null });
});

// 新規登録
app.post("/aot", (req, res) => {
  if (!validInput(req.body)) {
    return res.status(400).send("入力内容を確認して、前の画面に戻ってください。");
  }
  const name = req.body.name.trim();
  const affiliation = req.body.affiliation;
  const description = req.body.description;
  aotCharacters.push({
    id: aotNextId, name: name, affiliation: affiliation, description: description,
    image: "", fullImage: ""
  });
  aotNextId += 1;
  res.redirect("/aot");
});

// 編集画面
app.get("/aot/edit/:id", (req, res) => {
  const number = findNumber(aotCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_form", { title: "進撃の巨人", base: "/aot", label: "所属", item: aotCharacters[number] });
});

// 更新
app.post("/aot/update/:id", (req, res) => {
  const number = findNumber(aotCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  if (!validInput(req.body)) {
    return res.status(400).send("入力内容を確認して、前の画面に戻ってください。");
  }
  aotCharacters[number].name = req.body.name.trim();
  aotCharacters[number].affiliation = req.body.affiliation;
  aotCharacters[number].description = req.body.description;
  res.redirect("/aot/" + req.params.id);
});

// 削除確認画面
app.get("/aot/delete/:id", (req, res) => {
  const number = findNumber(aotCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_delete", { title: "進撃の巨人", base: "/aot", label: "所属", item: aotCharacters[number] });
});

// 削除
app.post("/aot/delete/:id", (req, res) => {
  const number = findNumber(aotCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  aotCharacters.splice(number, 1);
  res.redirect("/aot");
});

// 詳細表示
app.get("/aot/:id", (req, res) => {
  const number = findNumber(aotCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_detail", { title: "進撃の巨人", base: "/aot", label: "所属", item: aotCharacters[number] });
});

// ===== ハリー・ポッター =====
// 一覧表示
app.get("/harrypotter", (req, res) => {
  res.render("character_list", { title: "ハリー・ポッター", base: "/harrypotter", label: "所属・寮", data: harrypotterCharacters });
});

// 新規登録画面
app.get("/harrypotter/create", (req, res) => {
  res.render("character_form", { title: "ハリー・ポッター", base: "/harrypotter", label: "所属・寮", item: null });
});

// 新規登録
app.post("/harrypotter", (req, res) => {
  if (!validInput(req.body)) {
    return res.status(400).send("入力内容を確認して、前の画面に戻ってください。");
  }
  const name = req.body.name.trim();
  const affiliation = req.body.affiliation;
  const description = req.body.description;
  harrypotterCharacters.push({
    id: harrypotterNextId, name: name, affiliation: affiliation, description: description,
    image: "", fullImage: ""
  });
  harrypotterNextId += 1;
  res.redirect("/harrypotter");
});

// 編集画面
app.get("/harrypotter/edit/:id", (req, res) => {
  const number = findNumber(harrypotterCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_form", { title: "ハリー・ポッター", base: "/harrypotter", label: "所属・寮", item: harrypotterCharacters[number] });
});

// 更新
app.post("/harrypotter/update/:id", (req, res) => {
  const number = findNumber(harrypotterCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  if (!validInput(req.body)) {
    return res.status(400).send("入力内容を確認して、前の画面に戻ってください。");
  }
  harrypotterCharacters[number].name = req.body.name.trim();
  harrypotterCharacters[number].affiliation = req.body.affiliation;
  harrypotterCharacters[number].description = req.body.description;
  res.redirect("/harrypotter/" + req.params.id);
});

// 削除確認画面
app.get("/harrypotter/delete/:id", (req, res) => {
  const number = findNumber(harrypotterCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_delete", { title: "ハリー・ポッター", base: "/harrypotter", label: "所属・寮", item: harrypotterCharacters[number] });
});

// 削除
app.post("/harrypotter/delete/:id", (req, res) => {
  const number = findNumber(harrypotterCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  harrypotterCharacters.splice(number, 1);
  res.redirect("/harrypotter");
});

// 詳細表示（固定のURLより後に書く）
app.get("/harrypotter/:id", (req, res) => {
  const number = findNumber(harrypotterCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_detail", { title: "ハリー・ポッター", base: "/harrypotter", label: "所属・寮", item: harrypotterCharacters[number] });
});

// ===== アベンジャーズ =====
// 一覧表示
app.get("/avengers", (req, res) => {
  res.render("character_list", { title: "アベンジャーズ", base: "/avengers", label: "所属", data: avengersCharacters });
});

// 新規登録画面
app.get("/avengers/create", (req, res) => {
  res.render("character_form", { title: "アベンジャーズ", base: "/avengers", label: "所属", item: null });
});

// 新規登録
app.post("/avengers", (req, res) => {
  if (!validInput(req.body)) {
    return res.status(400).send("入力内容を確認して、前の画面に戻ってください。");
  }
  const name = req.body.name.trim();
  const affiliation = req.body.affiliation;
  const description = req.body.description;
  avengersCharacters.push({
    id: avengersNextId, name: name, affiliation: affiliation, description: description,
    image: "", fullImage: ""
  });
  avengersNextId += 1;
  res.redirect("/avengers");
});

// 編集画面
app.get("/avengers/edit/:id", (req, res) => {
  const number = findNumber(avengersCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_form", { title: "アベンジャーズ", base: "/avengers", label: "所属", item: avengersCharacters[number] });
});

// 更新
app.post("/avengers/update/:id", (req, res) => {
  const number = findNumber(avengersCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  if (!validInput(req.body)) {
    return res.status(400).send("入力内容を確認して、前の画面に戻ってください。");
  }
  avengersCharacters[number].name = req.body.name.trim();
  avengersCharacters[number].affiliation = req.body.affiliation;
  avengersCharacters[number].description = req.body.description;
  res.redirect("/avengers/" + req.params.id);
});

// 削除確認画面（
app.get("/avengers/delete/:id", (req, res) => {
  const number = findNumber(avengersCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_delete", { title: "アベンジャーズ", base: "/avengers", label: "所属", item: avengersCharacters[number] });
});

// 削除
app.post("/avengers/delete/:id", (req, res) => {
  const number = findNumber(avengersCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  avengersCharacters.splice(number, 1);
  res.redirect("/avengers");
});

// 詳細表示
app.get("/avengers/:id", (req, res) => {
  const number = findNumber(avengersCharacters, req.params.id);
  if (number == -1) {
    return res.status(404).send("キャラクターが見つかりません。");
  }
  res.render("character_detail", { title: "アベンジャーズ", base: "/avengers", label: "所属", item: avengersCharacters[number] });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
