import type { MenuItem } from '../../types';

// Illustrative images only. Menu IDs, names and prices always come from the API.
const drinks: [RegExp, number, string?][] = [
  // Specific recipes take precedence over the generic ingredient matches below.
  [/アメリカンレモネード/, 30, 'American Lemonade'],
  [/しゅうの気まぐれ|しゅうのきまぐれ/, 31, "Shu’s Selection"],
  [/すだち酒/, 32, 'Sudachi'], [/杏露酒/, 33, 'Apricot'],
  [/白桃酒/, 34, 'White Peach'], [/奄美黒糖焼酎/, 35, 'Amami'],
  [/川越/, 36, 'Kawagoe'], [/薩摩茶屋/, 37, 'Satsuma Chaya'],
  [/魔王/, 38, 'Maou'], [/黒霧島/, 39, 'Kuro Kirishima'],
  [/ビネガーアサイー/, 40, 'Acai Vinegar'], [/ビネガーアセロラ/, 41, 'Acerola Vinegar'],
  [/ビネガーキウイ/, 42, 'Kiwi Vinegar'], [/ビネガーザクロ/i, 43, 'Pomegranate Vinegar'],
  [/ビネガーパイナップル/, 44, 'Pineapple Vinegar'], [/マンゴージュース/, 45, 'Mango Juice'],
  [/世界のビール/, 46, 'World Beer'], [/シャンディーガフ/, 47, 'Shandy'],
  [/ピーチビア/, 48, 'Peach Beer'], [/ビターオレンジ/, 49, 'Bitter Orange'],
  [/オペレーター/, 50, 'Operator'], [/カーディナル/, 51, 'Cardinal'],
  [/キール/, 52, 'Kir'], [/キティ/, 53, 'Kitty'],
  [/プラムエール/, 54, 'Plum Ale'], [/プラムオレンジ/, 55, 'Plum Orange'],
  [/濃厚梅酒/, 56, 'Umeshu'], [/黒糖梅酒/, 57, 'Brown Sugar Umeshu'],
  [/ウィ?スキーピーチソーダ/, 58, 'Whisky Peach Soda'], [/カシスウーロン/, 59, 'Cassis Oolong'],
  [/カシスジンジャー/, 60, 'Cassis Ginger'], [/カシスソーダ/, 61, 'Cassis Soda'],
  [/ジンバック/, 62, 'Gin Buck'], [/スクリュードライバー/, 63, 'Screwdriver'],
  [/トロピカルファジー/, 64, 'Tropical Fuzzy Navel'], [/ピーチウーロン/, 65, 'Peach Oolong'],
  [/ピーチジンジャー/, 66, 'Peach Ginger'], [/ライチオレンジ/, 67, 'Lychee Orange'],
  [/ラムオレンジ/, 68, 'Rum Orange'], [/サラトガクーラー/, 69, 'Saratoga Cooler'],
  [/パインクーラー/, 70, 'Pineapple Cooler'], [/ビネガーグレフル/, 71, 'Grapefruit Vinegar'],
  [/ビネガーシトラス/, 72, 'Citrus Vinegar'], [/ジンジャーエール/, 73, 'Ginger Ale'],
  [/烏龍茶/, 74, 'Oolong Tea'], [/ジンジャーハイ/, 75, 'Ginger Highball'],
  [/あんずサングリア/, 76, 'Apricot Sangria'],
  [/shu|しゅう|スペシャル/i, 77, "Shu’s Special"],
  [/ジントニック/i, 0, 'Gin & Tonic'], [/^ハイボール$/, 1, 'Highball'],
  [/赤ワイン|ワイン.*赤|red wine/i, 2, 'Red Wine'], [/モヒート/, 3, 'Mojito'],
  [/ソルティドッグ/, 4, 'Salty Dog'], [/白ワイン|ワイン.*白|white wine/i, 5, 'White Wine'],
  [/ウィ?スキー|バーボン/, 6, 'Whisky'], [/オレンジジュース/, 7, 'Orange Juice'],
  [/コーヒー/, 8], [/オールドファッション/, 9, 'Old Fashioned'],
  [/ビール|ビア|シャンディ/, 10], [/マティーニ/, 11, 'Martini'],
  [/シャーリーテンプル/, 12, 'Shirley Temple'], [/レモン|シトラス|サラトガ/, 13],
  [/梅酒|ロック|おうしゅく/, 14], [/コーラ|コーク|ラムコーク/, 15],
  [/ジンジャー/, 16], [/ウーロン/, 17],
  [/カシスオレンジ/, 18, 'Cassis Orange'], [/カシスグレフル|ざくろ/, 20],
  [/カシス|カリモーチョ/, 19], [/ミモザ/, 21, 'Mimosa'],
  [/ファジーネーブル|オレンジ/, 22], [/パイン/, 23],
  [/サングリア/, 25], [/ジンソーダ/, 26, 'Gin Soda'], [/モスコミュール/, 27, 'Moscow Mule'],
  [/日本酒/, 28], [/フルーツパンチ/, 29], [/ピーチ|プラム/, 16],
  [/グレフル|ライチ|ブルドック/, 24],
];

export function drinkArt(item: MenuItem) {
  const match = drinks.find(([pattern]) => pattern.test(item.name));
  return { fallback: match ? '/bistro/' + match[1] + '.webp' : undefined, english: match?.[2] };
}
