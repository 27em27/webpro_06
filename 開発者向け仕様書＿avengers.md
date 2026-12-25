# Webアプリケーション開発 仕様書

# 開発者向け仕様
## アベンジャーズ キャラクター図鑑

| 項目 | 内容 |
| --- | --- |
| 対象システム | アベンジャーズ キャラクター図鑑 |
| 対象者 | Webアプリケーション開発者 |

## 1. 目的

本システムは「アベンジャーズ」のキャラクター情報を画像付きで管理することを目的とする．キャラクターの一覧表示，詳細表示，新規追加，編集，削除を実装する．3作品で共通の画面・処理構成を採用し，対象作品のデータのみを操作する．

## 2. 開発環境

| 項目 | 使用技術 |
| --- | --- |
| サーバー | Node.js，Express |
| プログラミング言語 | JavaScript |
| テンプレートエンジン | EJS |
| 画面 | HTML，CSS |
| データ管理 | JavaScriptの配列 |
| クライアント通信 | HTMLフォーム，HTTP GET・POST |
| バージョン管理 | Git |
| 使用ポート | 8080 |

## 3. システム構成

```mermaid
flowchart LR
    A[Webブラウザ] -->|HTTPリクエスト| B[Express]
    B --> C[キャラクター配列]
    C --> B
    B --> D[EJSテンプレート]
    D -->|HTMLレスポンス| A
    B --> E[public内の画像・CSS]
    E --> A
```

| ファイル・ディレクトリ | 役割 |
| --- | --- |
| app5.js | サーバー設定，画面ルート，フォームの受信，データ操作 |
| views/character_home.ejs | 作品選択画面 |
| views/character_list.ejs | 3作品共通の一覧画面 |
| views/character_detail.ejs | 詳細画面 |
| views/character_form.ejs | 新規追加・編集フォーム |
| views/character_delete.ejs | 削除確認画面 |
| public/character.css | 共通の画面デザイン |
| public/ | 画像やCSSなどの静的ファイル |
| package.json | 依存パッケージ等の管理 |

## 4. データ仕様

対象作品のデータを配列 `avengersCharacters` で管理する設計とする．各キャラクターをJavaScriptオブジェクトで表現する．初期登録件数は11件とする．

| 項目名 | 型 | 内容 | 入力条件 |
| --- | --- | --- | --- |
| id | Number | 識別番号 | 作品内で一意，自動付与 |
| name | String | キャラクター名 | 必須，1〜100文字 |
| affiliation | String | 所属 | 任意，100文字以内 |
| description | String | キャラクターの紹介文 | 任意，1000文字以内 |
| image | String | 一覧用画像パス | 初期データのみ設定，新規登録時は空文字，編集不可 |
| fullImage | String | 詳細用画像パス | 初期データのみ設定，新規登録時は空文字，編集不可 |

データの例：

```javascript
let avengersCharacters = [
  {
    id: 1,
    name: "アイアンマン",
    affiliation: "アベンジャーズ",
    description: "キャラクターの紹介文",
    image: "/public/images/avengers/ironman.png",
    fullImage: ""
  }
];
```

画像は既存の `public/images/avengers/` 内の実ファイルを参照する．一覧と詳細に同じ画像を表示する．新規登録では画像パスを空文字とし，編集時は元の画像パスを保持する．追加時には既存IDと重複しない識別番号を割り当てる．サーバー停止後のデータ保持は行わない．

## 5. リソース名とHTTPメソッド

ブラウザはGETで画面を取得し，HTMLフォームのPOSTで登録・更新・削除を実行する．データ操作専用のJSON APIは別に設けない．

| HTTPメソッド・パス | 処理 | パラメータ | 正常時 |
| --- | --- | --- | --- |
| GET /avengers | 一覧画面 | なし | 200 HTML |
| GET /avengers/create | 新規追加画面 | なし | 200 HTML |
| GET /avengers/:id | 詳細画面 | id | 200 HTML |
| GET /avengers/edit/:id | 編集画面 | id | 200 HTML |
| POST /avengers | 新規登録 | フォーム入力 | 302 一覧へ |
| POST /avengers/update/:id | 更新 | id，フォーム入力 | 302 詳細へ |
| GET /avengers/delete/:id | 削除確認画面 | id | 200 HTML |
| POST /avengers/delete/:id | 削除の確定 | id | 302 一覧へ |

フォームの送信項目は name，affiliation，description とする．POSTは `express.urlencoded({ extended: true })` によって受け取り，`req.body` から各項目を取得する．パスのIDは `req.params.id` で取得する．入力が不正な場合は400，存在しないIDの場合は404を返す．

## 6. 画面仕様・画面遷移

| 画面 | 表示・操作項目 |
| --- | --- |
| 一覧画面 | キャラクター名，画像，所属，詳細へのリンク，追加操作 |
| 詳細画面 | 名前，所属，説明，画像，編集・削除・一覧へ戻る操作 |
| 削除確認画面 | 対象の名前，削除確定，キャンセル |
| 編集画面 | 既存情報を表示するフォーム，保存・キャンセル操作 |
| 追加画面 | 名前，所属，説明の入力欄，登録操作 |

```mermaid
flowchart TD
    A[一覧画面] --> B[詳細画面]
    B --> E[編集画面]
    E -->|更新・キャンセル| B
    A --> C[追加画面]
    B -->|戻る| A
    B --> F[削除確認画面]
    F -->|確定| A
    F -->|キャンセル| B
    C -->|登録成功・キャンセル| A
    C -->|入力エラー| G[エラーメッセージ]
```

## 7. 機能別の通信・処理仕様

```mermaid
sequenceDiagram
    actor U as 利用者
    participant B as ブラウザ
    participant S as Express
    participant D as キャラクター配列
    U->>B: 一覧を開く
    B->>S: GET /avengers
    S->>D: 配列を参照
    S-->>B: EJSで生成したHTML
    U->>B: 新規情報を登録
    B->>S: POST /avengers
    S->>D: pushで追加
    S-->>B: 一覧へリダイレクト
    U->>B: 編集フォームを送信
    B->>S: POST /avengers/update/:id
    S->>D: 対象の項目を更新
    S-->>B: 詳細へリダイレクト
    U->>B: 削除確認画面で確定
    B->>S: POST /avengers/delete/:id
    S->>D: spliceで対象を削除
    S-->>B: 一覧へリダイレクト
```