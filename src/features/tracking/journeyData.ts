export interface Waypoint {
    km: number;
    oldName: string;
    modernName?: string;
    iteration: string;
    year?: string;
    description?: string;
    lat: number;
    lng: number;
}

export const journeyWaypoints: Waypoint[] = [
{ km: 0.0, oldName: "江戸 深川黒江町", modernName: "東京都江東区門前仲町", iteration: "第1次測量", year: "1800年", description: "55歳で測量の旅へ出発。", lat: 35.6722, lng: 139.7995 },
    { km: 24.4, oldName: "大沢宿", modernName: "埼玉県越谷市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月19日 (1800年6月11日): 江戸深川黒江町自宅出発（小雨、朝5時前）。富岡八幡宮参詣、浅草司天台へ立ち寄り。測量隊: 忠敬、門人（高橋至時子息の文次郎、平山宗兵衛）、息子秀蔵、使用人吉助・長助。", lat: 35.8911, lng: 139.7909 },
    { km: 58.5, oldName: "古河城下", modernName: "茨城県古河市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月20日 (1800年6月12日): 大沢宿から添触写しを発送。", lat: 36.1915, lng: 139.7101 },
    { km: 101.8, oldName: "宇都宮城下", modernName: "栃木県宇都宮市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月21日 (1800年6月13日): なし。", lat: 36.5551, lng: 139.8831 },
    { km: 139.0, oldName: "大田原宿", modernName: "栃木県大田原市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月22日 (1800年6月14日): なし。", lat: 36.8715, lng: 140.0163 },
    { km: 172.9, oldName: "白河城下", modernName: "福島県白河市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月23日 (1800年6月15日): 宿主は下総佐原の酒造人。", lat: 37.1294, lng: 140.2197 },
    { km: 218.3, oldName: "本宮宿", modernName: "福島県本宮市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月24日 (1800年6月16日): なし。", lat: 37.5135, lng: 140.3957 },
    { km: 246.7, oldName: "瀬上宿", modernName: "福島県福島市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月25日 (1800年6月17日): なし。", lat: 37.7608, lng: 140.4748 },
    { km: 286.0, oldName: "大河原宿", modernName: "宮城県大河原町", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月26日 (1800年6月18日): なし。", lat: 38.0494, lng: 140.7346 },
    { km: 311.9, oldName: "仙台城下", modernName: "宮城県仙台市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月27日 (1800年6月19日): なし。", lat: 38.2591, lng: 140.8614 },
    { km: 348.2, oldName: "古川宿", modernName: "宮城県大崎市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月28日 (1800年6月20日): 日記に「古河宿」と誤記か。", lat: 38.5772, lng: 140.9575 },
    { km: 380.6, oldName: "有壁宿", modernName: "宮城県栗原市", iteration: "第1次測量", year: "1800年", description: "寛政12年閏4月29日 (1800年6月21日): なし。", lat: 38.8354, lng: 141.1302 },
    { km: 414.9, oldName: "水沢宿", modernName: "岩手県奥州市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月1日 (1800年6月22日): なし。", lat: 39.1437, lng: 141.1444 },
    { km: 442.3, oldName: "花巻宿", modernName: "岩手県花巻市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月2日 (1800年6月23日): なし。", lat: 39.3892, lng: 141.1166 },
    { km: 477.4, oldName: "盛岡城下", modernName: "岩手県盛岡市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月3日 (1800年6月24日): なし。", lat: 39.7036, lng: 141.1527 },
    { km: 506.2, oldName: "沼宮内宿", modernName: "岩手県岩手町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月4日 (1800年6月25日): なし。", lat: 39.9575, lng: 141.2185 },
    { km: 541.7, oldName: "福岡宿", modernName: "岩手県二戸市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月5日 (1800年6月26日): なし。", lat: 40.2711, lng: 141.2954 },
    { km: 568.9, oldName: "五戸宿", modernName: "青森県五戸町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月6日 (1800年6月27日): なし。", lat: 40.5158, lng: 141.3122 },
    { km: 610.6, oldName: "野辺地", modernName: "青森県野辺地町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月7日 (1800年6月28日): なし。", lat: 40.8617, lng: 141.1219 },
    { km: 643.0, oldName: "青森", modernName: "青森県青森市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月8日 (1800年6月29日): なし。", lat: 40.8243, lng: 140.74 },
    { km: 680.0, oldName: "平館", modernName: "青森県外ヶ浜町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月9日 (1800年6月30日): なし。", lat: 41.1481, lng: 140.6358 },
    { km: 697.0, oldName: "三厩", modernName: "青森県外ヶ浜町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月10日 (1800年7月1日): 中食: 母衣月。津軽海峡渡海準備。", lat: 41.1925, lng: 140.4419 },
    { km: 697.0, oldName: "三厩。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年5月11日～18日 (1800年7月2日～9日): 東風（ヤマセ）や無風で渡海できず逗留。17日試渡海失敗し帰還。", lat: 41.1925, lng: 140.4419 },
    { km: 725.8, oldName: "吉岡", modernName: "北海道福島町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月19日 (1800年7月10日): 津軽侯の御船で渡海。風向き悪く箱館予定が吉岡上陸。蝦夷地測量開始（日本地図第一歩）。", lat: 41.4461, lng: 140.5097 },
    { km: 747.3, oldName: "福島", modernName: "北海道福島町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月20日 (1800年7月11日): なし。", lat: 41.4742, lng: 140.2541 },
    { km: 768.1, oldName: "木古内", modernName: "北海道木古内町", iteration: "第1次測量", year: "1800年", description: "寛政12年5月21日 (1800年7月12日): なし。", lat: 41.6033, lng: 140.4347 },
    { km: 798.6, oldName: "箱館", modernName: "北海道函館市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月22日 (1800年7月13日): 函館山登山し方位測量。緯度観測実施。間宮林蔵と出会う（日記未記載）。", lat: 41.7687, lng: 140.7288 },
    { km: 798.6, oldName: "箱館。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年5月23日～28日 (1800年7月14日～19日): 緯度観測続き。25日: 使用人長助病気で帰還許可。26日: 冷気で体調不良。27日: 初の暑気で単衣着用。28日: 函館山方位測量。", lat: 41.7687, lng: 140.7288 },
    { km: 811.9, oldName: "大野村", modernName: "北海道北斗市", iteration: "第1次測量", year: "1800年", description: "寛政12年5月29日 (1800年7月20日): 箱館出発。間縄で方位測量開始。", lat: 41.8797, lng: 140.6692 },
    { km: 811.9, oldName: "大野村。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年5月30日 (1800年7月21日): なし。", lat: 41.8797, lng: 140.6692 },
    { km: 838.5, oldName: "鷲の木村", modernName: "北海道森町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月1日 (1800年7月22日): 村上島之丞見舞い。", lat: 42.1156, lng: 140.6214 },
    { km: 838.5, oldName: "鷲の木村。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年6月2日～4日 (1800年7月23日～25日): 雨天逗留。3日: 三厩から銅具到着。", lat: 42.1156, lng: 140.6214 },
    { km: 866.5, oldName: "山越内", modernName: "北海道八雲町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月5日 (1800年7月26日): 中食: オトシベ村。", lat: 42.2725, lng: 140.3547 },
    { km: 866.5, oldName: "山越内。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年6月6日～7日 (1800年7月27日～28日): 7日: 先の川増水で難渋予報。", lat: 42.2725, lng: 140.3547 },
    { km: 893.2, oldName: "長万部", modernName: "北海道長万部町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月8日 (1800年7月29日): 冷気続きで体調注意。", lat: 42.5117, lng: 140.3753 },
    { km: 893.2, oldName: "長万部。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年6月9日 (1800年7月30日): 冷く袷着用。", lat: 42.5117, lng: 140.3753 },
    { km: 912.6, oldName: "礼文華", modernName: "北海道豊浦町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月10日 (1800年7月31日): 朝冷く袷、午後暑く単衣。", lat: 42.5936, lng: 140.5847 },
    { km: 912.6, oldName: "礼文華。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年6月11日～12日 (1800年8月1日～2日): 11日: 暑気で単衣。", lat: 42.5936, lng: 140.5847 },
    { km: 928.4, oldName: "虻田", modernName: "北海道洞爺湖町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月13日 (1800年8月3日): ヤマセ風。", lat: 42.5483, lng: 140.7672 },
    { km: 928.4, oldName: "虻田。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年6月14日～15日 (1800年8月4日～5日): 14日: ヤマセ風で冷く袷。15日: 東蝦夷図写し。", lat: 42.5483, lng: 140.7672 },
    { km: 959.3, oldName: "室蘭", modernName: "北海道室蘭市", iteration: "第1次測量", year: "1800年", description: "寛政12年6月16日 (1800年8月6日): 朝夕袷着用。", lat: 42.3152, lng: 140.9738 },
    { km: 974.3, oldName: "幌別", modernName: "北海道登別市", iteration: "第1次測量", year: "1800年", description: "寛政12年6月17日 (1800年8月7日): 中食: 鷲別。", lat: 42.4147, lng: 141.0967 },
    { km: 974.3, oldName: "幌別。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年6月18日 (1800年8月8日): 雨天逗留。", lat: 42.4147, lng: 141.0967 },
    { km: 1000.4, oldName: "白老", modernName: "北海道白老町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月19日～20日 (1800年8月9日～10日): なし。", lat: 42.5539, lng: 141.3533 },
    { km: 1022.9, oldName: "勇払", modernName: "北海道苫小牧市", iteration: "第1次測量", year: "1800年", description: "寛政12年6月21日～22日 (1800年8月11日～12日): 中食: コイトイ・ユウブツ川（舟）。22日: 午後地震。", lat: 42.634, lng: 141.605 },
    { km: 1049.8, oldName: "サルモン別", modernName: "北海道厚真町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年6月23日 (1800年8月13日): なし。", lat: 42.6153, lng: 141.9333 },
    { km: 1093.0, oldName: "新冠", modernName: "北海道新冠町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月24日～25日 (1800年8月14日～15日): 25日: 雨天逗留。", lat: 42.3572, lng: 142.3275 },
    { km: 1122.5, oldName: "三石", modernName: "北海道新ひだか町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月26日～27日 (1800年8月16日～17日): 中食: ウセナイ。", lat: 42.2464, lng: 142.6531 },
    { km: 1139.8, oldName: "ムクチ", modernName: "北海道様似町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年6月28日 (1800年8月18日): 中食: ウラカワ。", lat: 42.1856, lng: 142.8467 },
    { km: 1149.4, oldName: "様似", modernName: "北海道様似町", iteration: "第1次測量", year: "1800年", description: "寛政12年6月29日 (1800年8月19日): なし。", lat: 42.1264, lng: 142.9304 },
    { km: 1149.4, oldName: "様似。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年7月1日 (1800年8月20日): 蝦夷地大絵図閲覧。", lat: 42.1264, lng: 142.9304 },
    { km: 1171.2, oldName: "幌泉", modernName: "北海道えりも町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月2日～3日 (1800年8月21日～22日): 中食: オトロシャンナ（海岸砂地）。", lat: 42.0153, lng: 143.1486 },
    { km: 1194.5, oldName: "猿留", modernName: "北海道広尾町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月4日～7日 (1800年8月23日～26日): 6日: 勾陳奎九測量。7日: 前夜深更測量で逗留。", lat: 42.2056, lng: 143.2678 },
    { km: 1203.2, oldName: "広尾", modernName: "北海道広尾町", iteration: "第1次測量", year: "1800年", description: "寛政12年7月8日～13日 (1800年8月27日～9月1日): 中食: ルベシベツ。9日: 雨天逗留。10日: 江戸からの書状到着。", lat: 42.2797, lng: 143.2981 },
    { km: 1235.9, oldName: "トウブイ", modernName: "北海道十勝郡付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月14日～15日 (1800年9月2日～3日): 中食: モンベツ。", lat: 42.5033, lng: 143.5567 },
    { km: 1268.7, oldName: "大津内", modernName: "北海道十勝郡付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月16日～17日 (1800年9月4日～5日): 中食: ユウトウ。", lat: 42.7167, lng: 143.8333 },
    { km: 1297.2, oldName: "尺別", modernName: "北海道釧路市付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月18日～21日 (1800年9月6日～9日): 中食: オコツペアツナイ。19日: 高波で丘まで波打ち上る。", lat: 42.8667, lng: 144.1167 },
    { km: 1307.8, oldName: "白糠", modernName: "北海道白糠町", iteration: "第1次測量", year: "1800年", description: "寛政12年7月22日～23日 (1800年9月10日～11日): 中食: パシクロ。", lat: 42.9575, lng: 144.0772 },
    { km: 1332.7, oldName: "クスリ", modernName: "北海道釧路市", iteration: "第1次測量", year: "1800年", description: "寛政12年7月24日 (1800年9月12日): 中食: オタノシケ。", lat: 42.9849, lng: 144.3813 },
    { km: 1344.5, oldName: "昆布森", modernName: "北海道厚岸郡付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月25日～26日 (1800年9月13日～14日): 中食: カチロコイ。", lat: 42.9467, lng: 144.5167 },
    { km: 1364.8, oldName: "仙凰趾", modernName: "北海道根室市付近", iteration: "第1次測量", year: "1800年", description: "寛政12年7月27日～28日 (1800年9月15日～16日): 中食: ションデキ。28日: 雨天逗留。", lat: 42.9967, lng: 144.7567 },
    { km: 1373.2, oldName: "厚岸", modernName: "北海道厚岸町", iteration: "第1次測量", year: "1800年", description: "寛政12年7月29日～8月1日 (1800年9月17日～19日): 1日: 役所へ江戸宛用状。", lat: 43.0326, lng: 144.8475 },
    { km: 1401.4, oldName: "ノコベリ別", modernName: "北海道厚岸郡付近", iteration: "第1次測量", year: "1800年", description: "寛政12年8月2日 (1800年9月20日): 中食: ヤブイ。", lat: 43.1533, lng: 145.1533 },
    { km: 1412.5, oldName: "姉別", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月3日～6日 (1800年9月21日～24日): 中食: オイナオシ。迎え船待ち。6日: 西別から船到着。", lat: 43.1833, lng: 145.2833 },
    { km: 1433.4, oldName: "西別", modernName: "北海道別海町", iteration: "第1次測量", year: "1800年", description: "寛政12年8月7日～8日 (1800年9月25日～26日): 最東端測量（根室・国後島岬方位遠測）。鮭漁期で人馬不足、陸測断念し河舟使用。飛脚で報告。", lat: 43.3105, lng: 145.4744 },
    { km: 1454.4, oldName: "姉別。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月9日 (1800年9月27日): 帰途開始。", lat: 43.1833, lng: 145.2833 },
    { km: 1465.5, oldName: "ノコベリ別。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月10日 (1800年9月28日): 中食: オイナオシ。", lat: 43.1533, lng: 145.1533 },
    { km: 1493.7, oldName: "厚岸。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月11日～12日 (1800年9月29日～30日): 中食: ヤブイ。12日: 先触発送。", lat: 43.0326, lng: 144.8475 },
    { km: 1522.2, oldName: "昆布森。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月13日 (1800年10月1日): 中食: ションデキ。", lat: 42.9467, lng: 144.5167 },
    { km: 1534.1, oldName: "クスリ。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月14日 (1800年10月2日): なし。", lat: 42.9849, lng: 144.3813 },
    { km: 1559.0, oldName: "白糠。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月15日 (1800年10月3日): 中食: オタノシケ。", lat: 42.9575, lng: 144.0772 },
    { km: 1569.6, oldName: "尺別。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月16日～17日 (1800年10月4日～5日): 17日: 雨天逗留。", lat: 42.8667, lng: 144.1167 },
    { km: 1598.1, oldName: "大津内。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月18日 (1800年10月6日): 中食: アツナイ岬。", lat: 42.7167, lng: 143.8333 },
    { km: 1630.9, oldName: "トウブイ。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月19日 (1800年10月7日): 中食: ユウトウ。", lat: 42.5033, lng: 143.5567 },
    { km: 1663.6, oldName: "広尾。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月20日 (1800年10月8日): 中食: モンベツ。", lat: 42.2797, lng: 143.2981 },
    { km: 1672.2, oldName: "猿留。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月21日 (1800年10月9日): 中食: ルベシベツ。", lat: 42.2056, lng: 143.2678 },
    { km: 1695.5, oldName: "幌泉。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月22日 (1800年10月10日): 中食: アツヒ。", lat: 42.0153, lng: 143.1486 },
    { km: 1717.4, oldName: "様似。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月23日～24日 (1800年10月11日～12日): 中食: ホロマンベツ。", lat: 42.1264, lng: 142.9304 },
    { km: 1726.9, oldName: "ムクチ。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月25日 (1800年10月13日): なし。", lat: 42.1856, lng: 142.8467 },
    { km: 1744.2, oldName: "三石。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月26日 (1800年10月14日): 中食: 浦川。", lat: 42.2464, lng: 142.6531 },
    { km: 1773.7, oldName: "新冠。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月27日 (1800年10月15日): 中食: ウセナイ。", lat: 42.3572, lng: 142.3275 },
    { km: 1816.9, oldName: "サルモン別。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月28日 (1800年10月16日): 中食: アツベツ。", lat: 42.6153, lng: 141.9333 },
    { km: 1843.9, oldName: "勇払。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年8月29日 (1800年10月17日): 中食: ムカワ。", lat: 42.634, lng: 141.605 },
    { km: 1866.3, oldName: "白老。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月1日 (1800年10月18日): 中食: コイトイ。", lat: 42.5539, lng: 141.3533 },
    { km: 1892.4, oldName: "幌別。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月2日 (1800年10月19日): 中食: アイロ。", lat: 42.4147, lng: 141.0967 },
    { km: 1907.4, oldName: "エトモ", modernName: "北海道登別市付近", iteration: "第1次測量", year: "1800年", description: "寛政12年9月3日～4日 (1800年10月20日～21日): 小休: 鷲別。", lat: 42.3152, lng: 140.9738 },
    { km: 1938.4, oldName: "虻田。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月5日 (1800年10月22日): 中食: サルベツ。", lat: 42.5483, lng: 140.7672 },
    { km: 2027.0, oldName: "茂辺地", modernName: "北海道上磯郡知内町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年9月9日 (1800年10月26日): 中食: 戸切地。", lat: 41.7611, lng: 140.6011 },
    { km: 2050.3, oldName: "知内", modernName: "北海道上磯郡知内町", iteration: "第1次測量", year: "1800年", description: "寛政12年9月10日 (1800年10月27日): 中食: 喜古内。", lat: 41.6033, lng: 140.4167 },
    { km: 2070.0, oldName: "福島。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月11日 (1800年10月28日): 中食: 一ノ渡。", lat: 41.4742, lng: 140.2541 },
    { km: 2083.0, oldName: "松前城下", modernName: "北海道松前町", iteration: "第1次測量", year: "1800年", description: "寛政12年9月12日 (1800年10月29日): 中食: アラヤ。弁天前山登り大島方位測量。", lat: 41.4297, lng: 140.1102 },
    { km: 2121.2, oldName: "三厩。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月13日～14日 (1800年10月30日～31日): 松前出帆、三厩寄航。蝦夷地離脱。", lat: 41.1925, lng: 140.4419 },
    { km: 2138.2, oldName: "平館村。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月15日 (1800年11月1日): 中食: 母衣月。", lat: 41.1481, lng: 140.6358 },
    { km: 2175.2, oldName: "青森。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月16日～17日 (1800年11月2日～3日): 17日: 雨天・病気逗留。", lat: 40.8243, lng: 140.74 },
    { km: 2198.7, oldName: "小湊", modernName: "青森県東津軽郡平内町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年9月18日 (1800年11月4日): なし。", lat: 40.9233, lng: 140.9867 },
    { km: 2212.0, oldName: "野辺地。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月19日 (1800年11月5日): なし。", lat: 40.8617, lng: 141.1219 },
    { km: 2229.9, oldName: "七戸宿", modernName: "青森県七戸町", iteration: "第1次測量", year: "1800年", description: "寛政12年9月20日 (1800年11月6日): なし。", lat: 40.7017, lng: 141.1483 },
    { km: 2254.8, oldName: "五戸宿。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月21日 (1800年11月7日): なし。", lat: 40.5158, lng: 141.3122 },
    { km: 2270.7, oldName: "三戸宿", modernName: "青森県三戸町", iteration: "第1次測量", year: "1800年", description: "寛政12年9月22日 (1800年11月8日): なし。", lat: 40.3803, lng: 141.2525 },
    { km: 2289.1, oldName: "一戸宿", modernName: "岩手県一戸町", iteration: "第1次測量", year: "1800年", description: "寛政12年9月23日 (1800年11月9日): 中食: 金田一。雪降る。", lat: 40.2181, lng: 141.295 },
    { km: 2318.8, oldName: "沼宮内宿。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月24日 (1800年11月10日): 中食: 小繋。", lat: 39.9575, lng: 141.2185 },
    { km: 2347.6, oldName: "盛岡城下。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月25日～26日 (1800年11月11日～12日): 中食: 渋民。26日: 三橋氏へ新暦草稿。", lat: 39.7036, lng: 141.1527 },
    { km: 2382.7, oldName: "花巻宿。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月27日 (1800年11月13日): 中食: 石鳥谷。", lat: 39.3892, lng: 141.1166 },
    { km: 2410.1, oldName: "水沢宿。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年9月28日 (1800年11月14日): 中食: 鬼柳。", lat: 39.1437, lng: 141.1444 },
    { km: 2434.5, oldName: "一関町", modernName: "岩手県一関市", iteration: "第1次測量", year: "1800年", description: "寛政12年9月29日 (1800年11月15日): なし。", lat: 38.9242, lng: 141.1347 },
    { km: 2458.1, oldName: "築館", modernName: "宮城県栗原市", iteration: "第1次測量", year: "1800年", description: "寛政12年9月30日 (1800年11月16日): なし。", lat: 38.7297, lng: 141.0253 },
    { km: 2763.3, oldName: "吉岡", modernName: "宮城県大崎市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月1日 (1800年11月17日): 中食: 古川。", lat: 41.4461, lng: 140.5097 },
    { km: 3119.0, oldName: "仙台城下。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年10月2日～3日 (1800年11月18日～19日): 3日: 高橋至時へ書状。", lat: 38.2591, lng: 140.8614 },
    { km: 3131.3, oldName: "舟廻", modernName: "宮城県名取市付近", iteration: "第1次測量", year: "1800年", description: "寛政12年10月4日 (1800年11月20日): 中食: 岩沼。岩沼大明神参詣。", lat: 38.1567, lng: 140.9167 },
    { km: 3167.8, oldName: "越河", modernName: "宮城県白石市付近", iteration: "第1次測量", year: "1800年", description: "寛政12年10月5日 (1800年11月21日): 中食: 白石。", lat: 37.915, lng: 140.635 },
    { km: 3564.9, oldName: "福島城下。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年10月6日 (1800年11月22日): 中食: 瀬上。", lat: 41.4742, lng: 140.2541 },
    { km: 3997.8, oldName: "二本松城下", modernName: "福島県二本松市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月7日 (1800年11月23日): なし。", lat: 37.5833, lng: 140.4333 },
    { km: 4031.7, oldName: "須賀川", modernName: "福島県須賀川市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月8日 (1800年11月24日): 中食: 福原。", lat: 37.2833, lng: 140.3667 },
    { km: 4053.2, oldName: "白河城下。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年10月9日 (1800年11月25日): 中食: 小田川。", lat: 37.1294, lng: 140.2197 },
    { km: 4066.2, oldName: "越堀宿", modernName: "福島県矢祭町付近", iteration: "第1次測量", year: "1800年", description: "寛政12年10月10日 (1800年11月26日): 中食: 芦野。", lat: 37.0167, lng: 140.1833 },
    { km: 4107.9, oldName: "喜連川", modernName: "栃木県さくら市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月11日 (1800年11月27日): 中食: 佐久山。", lat: 36.6833, lng: 139.9667 },
    { km: 4124.0, oldName: "宇都宮城下。街道", modernName: "", iteration: "第1次測量", year: "1800年", description: "寛政12年10月12日 (1800年11月28日): 中食: 依之宮宿。", lat: 36.5551, lng: 139.8831 },
    { km: 4161.3, oldName: "間々田宿", modernName: "栃木県小山市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月13日 (1800年11月29日): 中食: 新田大町新田。", lat: 36.2333, lng: 139.7667 },
    { km: 4180.4, oldName: "幸手宿", modernName: "埼玉県幸手市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月14日 (1800年11月30日): 中食: 栗橋。", lat: 36.0667, lng: 139.7167 },
    { km: 4208.2, oldName: "草加宿", modernName: "埼玉県草加市", iteration: "第1次測量", year: "1800年", description: "寛政12年10月15日 (1800年12月1日): なし。", lat: 35.8272, lng: 139.8058 },
    { km: 4225.4, oldName: "深川黒江町", modernName: "東京都江東区", iteration: "第1次測量", year: "1800年", description: "寛政12年10月16日 (1800年12月2日): 中食: 千住。江戸帰還。測量終了、人々出迎え。", lat: 35.6722, lng: 139.7995 },
];

export function getCurrentWaypoint(currentKm: number): Waypoint {
    const reversed = [...journeyWaypoints].reverse();
    const found = reversed.find(wp => wp.km <= currentKm);
    return found || journeyWaypoints[0];
}

export function getProgressToNextWaypoint(currentKm: number): number {
    const current = getCurrentWaypoint(currentKm);
    const currentIndex = journeyWaypoints.indexOf(current);
    const next = journeyWaypoints[currentIndex + 1];
    if (!next) return 100;
    const segmentDistance = next.km - current.km;
    const distanceIntoSegment = currentKm - current.km;
    if (segmentDistance <= 0) return 100;
    return Math.min(100, (distanceIntoSegment / segmentDistance) * 100);
}
