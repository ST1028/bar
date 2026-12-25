import type { MenuItem } from '../../types';

// Illustrative images only. Menu IDs, names and prices always come from the API.
const drinks: [RegExp, number, string?][] = [
  [/ジントニック/i, 0, 'Gin & Tonic'], [/^ハイボール$/, 1, 'Highball'],
  [/赤ワイン|ワイン.*赤|red wine/i, 2, 'Red Wine'], [/モヒート/, 3, 'Mojito'],
  [/ソルティドッグ/, 4, 'Salty Dog'], [/白ワイン|ワイン.*白|white wine/i, 5, 'White Wine'],
  [/ウィ?スキー|バーボン/, 6, 'Whisky'], [/オレンジジュース/, 7, 'Orange Juice'],
  [/コーヒー/, 8], [/オールドファッション/, 9, 'Old Fashioned'],
  [/ビール|ビア|シャンディ/, 10], [/マティーニ/, 11, 'Martini'],
  [/シャーリーテンプル/, 12, 'Shirley Temple'], [/レモン|シトラス|サラトガ/, 13],
  [/梅酒|ロック|おうしゅく/, 14], [/コーラ|コーク|ラムコーク/, 15],
  [/ジンジャーハイ|ジンバック|ジンジャーエール/, 16], [/烏龍茶|ウーロン/, 17],
  [/カシスオレンジ/, 18, 'Cassis Orange'], [/カシスグレフル|ざくろ/, 20],
  [/カシス|キティ|カリモーチョ|カーディナル/, 19], [/ミモザ/, 21, 'Mimosa'],
  [/ファジーネーブル|オレンジ|スクリュードライバー/, 22], [/パイン/, 23],
  [/サングリア/, 25], [/ジンソーダ/, 26, 'Gin Soda'], [/モスコミュール/, 27, 'Moscow Mule'],
  [/日本酒/, 28], [/フルーツパンチ/, 29], [/ピーチ|プラム/, 16],
  [/グレフル|ライチ|ブルドック|オペレーター|キール/, 24],
];

export function drinkArt(item: MenuItem) {
  const match = drinks.find(([pattern]) => pattern.test(item.name));
  return { fallback: match ? '/bistro/' + match[1] + '.webp' : undefined, english: match?.[2] };
}
