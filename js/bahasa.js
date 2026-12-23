// Semua tulisan di layar. Kunci tiap baris adalah kalimat bahasa Indonesianya, lalu terjemahan dengan urutan di KODE.
// Menambah bahasa: tambah satu kode di KODE dan LANGS, lalu satu kolom di setiap baris. Isi {n} jangan diterjemahkan.
export const LANGS=[['en','English'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['es','Español'],['pt','Português'],['fr','Français'],['ja','日本語'],['zh','中文']];
const KODE=['id','en','ms','es','pt','fr','ja','zh'],LOKAL={id:'id-ID',en:'en-US',ms:'ms-MY',es:'es-ES',pt:'pt-BR',fr:'fr-FR',ja:'ja-JP',zh:'zh-CN'};
const TABEL=`
Menyiapkan sungai…|Preparing the river…|Menyediakan sungai…|Preparando el río…|Preparando o rio…|Préparation de la rivière…|川を準備中…|正在准备河道…
Mengganti mutu gambar…|Changing graphics quality…|Menukar mutu grafik…|Cambiando la calidad gráfica…|Mudando a qualidade gráfica…|Changement de la qualité graphique…|画質を変更中…|正在切换画质…
Browser ini belum bisa menampilkan 3D. Coba buka di Chrome atau Safari terbaru.|This browser can't show 3D. Try the latest Chrome or Safari.|Pelayar ini tidak dapat memaparkan 3D. Cuba Chrome atau Safari terkini.|Este navegador no puede mostrar 3D. Prueba con la última versión de Chrome o Safari.|Este navegador não consegue mostrar 3D. Tente a versão mais recente do Chrome ou Safari.|Ce navigateur ne peut pas afficher la 3D. Essayez la dernière version de Chrome ou Safari.|このブラウザは3D表示に対応していません。最新のChromeかSafariをお試しください。|此浏览器无法显示3D。请使用最新版Chrome或Safari。
Dayung seirama, joget di haluan, sampai duluan.|Row as one, dance on the bow, finish first.|Dayung serentak, menari di haluan, sampai dahulu.|Remen al unísono, bailen en la proa y lleguen primero.|Remem juntos, dancem na proa e cheguem primeiro.|Ramez ensemble, dansez à la proue, arrivez premiers.|息を合わせて漕ぎ、舳先で踊り、一番にゴール。|齐心划桨，船头起舞，率先冲线。
Main|Play|Main|Jugar|Jogar|Jouer|プレイ|开始游戏
Main bareng|Multiplayer|Main bersama|Multijugador|Multijogador|Multijoueur|マルチプレイ|多人游戏
Pengaturan|Settings|Tetapan|Ajustes|Configurações|Réglages|設定|设置
Cara main|How to play|Cara bermain|Cómo jugar|Como jogar|Comment jouer|遊び方|玩法说明
Tentang|About|Perihal|Acerca de|Sobre|À propos|このゲームについて|关于
Kembali|Back|Kembali|Volver|Voltar|Retour|戻る|返回
Menu utama|Main menu|Menu utama|Menú principal|Menu principal|Menu principal|メインメニュー|主菜单
Jeda|Paused|Jeda|Pausa|Pausa|Pause|一時停止|暂停
Lanjut|Resume|Sambung|Continuar|Continuar|Reprendre|再開|继续
Ulangi|Restart|Mula semula|Reiniciar|Recomeçar|Recommencer|やり直す|重新开始
Keluar ke menu|Quit to menu|Keluar ke menu|Salir al menú|Sair para o menu|Quitter vers le menu|メニューに戻る|退出到菜单
Balapan tetap jalan selama menu ini terbuka.|The race keeps going while this menu is open.|Perlumbaan tetap berjalan semasa menu ini dibuka.|La carrera sigue mientras este menú está abierto.|A corrida continua enquanto este menu está aberto.|La course continue pendant que ce menu est ouvert.|このメニューを開いている間もレースは続きます。|打开此菜单时比赛仍在继续。
Rekor {t}, {n} aura|Best {t}, {n} aura|Rekod {t}, {n} aura|Récord {t}, {n} de aura|Recorde {t}, {n} de aura|Record {t}, {n} d'aura|ベスト {t}、オーラ {n}|最佳 {t}，气场 {n}
Bahasa|Language|Bahasa|Idioma|Idioma|Langue|言語|语言
Kendali|Controls|Kawalan|Controles|Controles|Commandes|操作|操作方式
Santai|Easy|Santai|Fácil|Fácil|Facile|かんたん|轻松
Kru mendayung sendiri. Kamu belok dan tahan satu tombol untuk ngebut.|The crew rows on its own. You steer and hold one button to sprint.|Kru mendayung sendiri. Anda membelok dan tahan satu butang untuk memecut.|La tripulación rema sola. Tú giras y mantienes un botón para esprintar.|A tripulação rema sozinha. Você vira e segura um botão para acelerar.|L'équipage rame tout seul. Vous dirigez et maintenez un bouton pour sprinter.|クルーは自動で漕ぎます。あなたは舵取りと、長押しでダッシュ。|船员自动划桨。你负责转向，按住一个键冲刺。
Irama|Rhythm|Irama|Ritmo|Ritmo|Rythme|リズム|节奏
Semua kamu pegang: dayung ikut ketukan, belok, joget, dan sentak.|You do it all: row to the beat, steer, dance and surge.|Semuanya anda kawal: dayung ikut rentak, belok, menari dan sentak.|Lo haces todo: remar al ritmo, girar, bailar y dar el tirón.|Você faz tudo: rema no ritmo, vira, dança e dá a puxada.|Vous faites tout : ramer en rythme, diriger, danser et accélérer.|すべて自分で操作：リズムに合わせて漕ぎ、舵を取り、踊り、猛スパート。|一切由你掌控：跟节拍划桨、转向、跳舞和爆发。
Kendali baru berlaku mulai balapan berikutnya.|The new controls apply from the next race.|Kawalan baharu bermula pada perlumbaan seterusnya.|Los nuevos controles se aplican desde la próxima carrera.|Os novos controles valem a partir da próxima corrida.|Les nouvelles commandes s'appliquent à la prochaine course.|新しい操作は次のレースから有効です。|新的操作方式从下一场比赛开始生效。
Gambar|Graphics|Grafik|Gráficos|Gráficos|Graphismes|画質|画质
Otomatis|Automatic|Automatik|Automático|Automático|Automatique|自動|自动
Otomatis ({g})|Automatic ({g})|Automatik ({g})|Automático ({g})|Automático ({g})|Automatique ({g})|自動（{g}）|自动（{g}）
Rendah|Low|Rendah|Bajo|Baixo|Bas|低|低
Sedang|Medium|Sederhana|Medio|Médio|Moyen|中|中
Tinggi|High|Tinggi|Alto|Alto|Élevé|高|高
Ultra|Ultra|Ultra|Ultra|Ultra|Ultra|最高|极致
Mengganti gambar memuat ulang game.|Changing graphics reloads the game.|Menukar grafik akan memuat semula permainan.|Cambiar los gráficos recarga el juego.|Mudar os gráficos recarrega o jogo.|Changer les graphismes recharge le jeu.|画質を変えるとゲームが再読み込みされます。|更改画质会重新加载游戏。
Musik|Music|Muzik|Música|Música|Musique|音楽|音乐
Efek suara|Sound effects|Kesan bunyi|Efectos de sonido|Efeitos sonoros|Effets sonores|効果音|音效
Suara nyala|Sound on|Bunyi hidup|Sonido activado|Som ligado|Son activé|サウンド オン|声音开
Suara mati|Sound off|Bunyi mati|Sonido desactivado|Som desligado|Son coupé|サウンド オフ|声音关
Layar penuh|Fullscreen|Skrin penuh|Pantalla completa|Tela cheia|Plein écran|全画面|全屏
Keluar dari layar penuh|Exit fullscreen|Keluar dari skrin penuh|Salir de pantalla completa|Sair da tela cheia|Quitter le plein écran|全画面を終了|退出全屏
Panah kiri dan kanan untuk belok.|Left and right arrows to steer.|Anak panah kiri dan kanan untuk membelok.|Flechas izquierda y derecha para girar.|Setas esquerda e direita para virar.|Flèches gauche et droite pour diriger.|左右の矢印キーで舵取り。|左右方向键转向。
Tahan Spasi untuk ngebut.|Hold Space to sprint.|Tahan Space untuk memecut.|Mantén Espacio para esprintar.|Segure Espaço para acelerar.|Maintenez Espace pour sprinter.|スペースキー長押しでダッシュ。|按住空格键冲刺。
Spasi untuk mendayung, pas ketukan.|Space to row, right on the beat.|Space untuk mendayung, tepat pada rentak.|Espacio para remar, justo al ritmo.|Espaço para remar, bem no ritmo.|Espace pour ramer, pile en rythme.|スペースキーでリズムに合わせて漕ぐ。|空格键划桨，踩准节拍。
Tahan panah atas untuk joget, lepas untuk menyimpan aura.|Hold the up arrow to dance, release to bank your aura.|Tahan anak panah atas untuk menari, lepas untuk menyimpan aura.|Mantén la flecha arriba para bailar y suelta para guardar el aura.|Segure a seta para cima para dançar e solte para guardar a aura.|Maintenez la flèche du haut pour danser, relâchez pour garder l'aura.|上矢印キー長押しで踊り、離すとオーラを獲得。|按住上方向键跳舞，松开收下气场。
Panah bawah untuk sentak saat lingkarannya penuh.|Down arrow to surge when the ring is full.|Anak panah bawah untuk sentak apabila bulatan penuh.|Flecha abajo para el tirón cuando el anillo esté lleno.|Seta para baixo para a puxada quando o anel encher.|Flèche du bas pour accélérer quand l'anneau est plein.|リングが満ちたら下矢印キーで猛スパート。|圆环充满时按下方向键爆发。
Esc untuk jeda, M untuk suara.|Esc to pause, M for sound.|Esc untuk jeda, M untuk bunyi.|Esc para pausar, M para el sonido.|Esc para pausar, M para o som.|Échap pour la pause, M pour le son.|Escで一時停止、Mでサウンド切替。|Esc暂停，M开关声音。
Geser jempol kiri untuk belok.|Slide your left thumb to steer.|Leret ibu jari kiri untuk membelok.|Desliza el pulgar izquierdo para girar.|Deslize o polegar esquerdo para virar.|Glissez le pouce gauche pour diriger.|左の親指をスライドして舵取り。|左手拇指滑动转向。
Tahan jempol kanan untuk ngebut.|Hold your right thumb to sprint.|Tahan ibu jari kanan untuk memecut.|Mantén el pulgar derecho para esprintar.|Segure o polegar direito para acelerar.|Maintenez le pouce droit pour sprinter.|右の親指を長押ししてダッシュ。|右手拇指按住冲刺。
Tap jempol kanan untuk mendayung, pas ketukan.|Tap your right thumb to row, right on the beat.|Ketik ibu jari kanan untuk mendayung, tepat pada rentak.|Toca con el pulgar derecho para remar, justo al ritmo.|Toque com o polegar direito para remar, bem no ritmo.|Tapez du pouce droit pour ramer, pile en rythme.|右の親指をリズムに合わせてタップして漕ぐ。|右手拇指踩准节拍点按划桨。
Jempol kiri ke atas dan tahan untuk joget, lepas untuk menyimpan aura.|Pull your left thumb up and hold to dance, release to bank your aura.|Tarik ibu jari kiri ke atas dan tahan untuk menari, lepas untuk menyimpan aura.|Sube el pulgar izquierdo y mantén para bailar; suelta para guardar el aura.|Puxe o polegar esquerdo para cima e segure para dançar; solte para guardar a aura.|Montez le pouce gauche et maintenez pour danser, relâchez pour garder l'aura.|左の親指を上に引いて長押しで踊り、離すとオーラを獲得。|左手拇指上推并按住跳舞，松开收下气场。
Ketuk lingkaran Sentak saat penuh.|Tap the Surge ring when it is full.|Ketik bulatan Sentak apabila penuh.|Toca el anillo Tirón cuando esté lleno.|Toque no anel Puxada quando encher.|Touchez l'anneau Élan quand il est plein.|満ちたらスパートのリングをタップ。|圆环充满时点按爆发。
Ngebut memakai tenaga. Lepas sebentar supaya terisi lagi.|Sprinting uses energy. Let go for a moment to refill it.|Memecut menggunakan tenaga. Lepas sebentar supaya terisi semula.|Esprintar gasta energía. Suelta un momento para recuperarla.|Acelerar gasta energia. Solte um pouco para recuperar.|Le sprint consomme de l'énergie. Relâchez un instant pour la recharger.|ダッシュは体力を使います。少し離すと回復します。|冲刺消耗体力。松开片刻即可恢复。
Tanda panah kuning menunjukkan sisi yang aman dari kayu dan batu.|Yellow arrows show the side that is clear of logs and rocks.|Anak panah kuning menunjukkan sisi yang selamat daripada kayu dan batu.|Las flechas amarillas indican el lado libre de troncos y rocas.|As setas amarelas mostram o lado livre de troncos e pedras.|Les flèches jaunes indiquent le côté sans troncs ni rochers.|黄色い矢印は丸太や岩のない安全な側を示します。|黄色箭头指向没有木头和岩石的一侧。
Ada tiga jalan pintas di sungai. Semuanya sempit.|The river hides three shortcuts. All of them are narrow.|Ada tiga jalan pintas di sungai. Semuanya sempit.|Hay tres atajos en el río. Todos son estrechos.|Há três atalhos no rio. Todos são estreitos.|La rivière cache trois raccourcis. Tous sont étroits.|川には3つの近道があります。どれも狭いので注意。|河道中有三条捷径，全都很窄。
Satu tim: berdekatan supaya tenaga cepat terisi, tolong perahu yang terbalik, dan kalahkan bos bareng-bareng.|One team: stay close to refill energy faster, help capsized boats, and beat the boss together.|Satu pasukan: berdekatan supaya tenaga cepat terisi, bantu perahu yang terbalik, dan kalahkan bos bersama-sama.|Un equipo: manténganse cerca para recuperar energía más rápido, ayuden a los botes volcados y venzan juntos al jefe.|Um time: fiquem perto para recuperar energia mais rápido, ajudem barcos virados e vençam o chefe juntos.|Une équipe : restez proches pour récupérer plus vite, aidez les bateaux chavirés et battez le boss ensemble.|ワンチーム：近くにいると体力が早く回復。転覆した仲間を助け、力を合わせてボスに勝とう。|同一队伍：靠近队友恢复更快，帮助翻船的伙伴，一起击败头目。
Pacu jalur adalah lomba perahu panjang dari Kuantan Singingi, Riau, Indonesia. Satu perahu didayung puluhan orang, dan seorang anak menari di haluan untuk menyemangati mereka.|Pacu jalur is a longboat race from Kuantan Singingi in Riau, Indonesia. Dozens of rowers power each boat while a child dances on the bow to spur them on.|Pacu jalur ialah perlumbaan perahu panjang dari Kuantan Singingi, Riau, Indonesia. Setiap perahu didayung puluhan orang, dan seorang kanak-kanak menari di haluan untuk menyemangati mereka.|Pacu jalur es una carrera de botes largos de Kuantan Singingi, en Riau, Indonesia. Decenas de remeros impulsan cada bote mientras un niño baila en la proa para animarlos.|Pacu jalur é uma corrida de barcos longos de Kuantan Singingi, em Riau, na Indonésia. Dezenas de remadores movem cada barco enquanto uma criança dança na proa para animá-los.|Le pacu jalur est une course de longues pirogues de Kuantan Singingi, à Riau, en Indonésie. Des dizaines de rameurs propulsent chaque bateau pendant qu'un enfant danse à la proue pour les encourager.|パチュ・ジャルールは、インドネシア・リアウ州クアンタン・シンギンギの長舟レースです。数十人が一艘を漕ぎ、舳先で子どもが踊って仲間を鼓舞します。|Pacu Jalur是印度尼西亚廖内省宽丹辛宜的传统长舟赛。每条船由数十人划桨，一个孩子在船头跳舞为大家鼓劲。
Dibuat oleh {n}|Made by {n}|Dibuat oleh {n}|Creado por {n}|Criado por {n}|Créé par {n}|制作：{n}|制作：{n}
Portofolio|Portfolio|Portfolio|Portafolio|Portfólio|Portfolio|ポートフォリオ|作品集
Dukung game ini|Support this game|Sokong permainan ini|Apoya este juego|Apoie este jogo|Soutenir ce jeu|このゲームを応援|支持这款游戏
Dukungan|Support|Sokongan|Apoyo|Apoio|Soutien|応援|支持
Suka game ini? Dukunganmu membantuku terus mengembangkannya.|Enjoying the game? Your support helps me keep building it.|Suka permainan ini? Sokongan anda membantu saya terus membangunkannya.|¿Te gusta el juego? Tu apoyo me ayuda a seguir desarrollándolo.|Está gostando do jogo? Seu apoio me ajuda a continuar criando.|Le jeu vous plaît ? Votre soutien m'aide à continuer.|気に入っていただけたら、応援が開発の力になります。|喜欢这款游戏吗？你的支持能帮助我继续开发。
Kredit|Credits|Kredit|Créditos|Créditos|Crédits|クレジット|制作名单
Model orang dari MakeHuman (CC0). Tekstur dan tanaman dari Poly Haven (CC0). Mesin 3D Three.js (MIT). Huruf Barlow Condensed dan Shrikhand (OFL).|People models from MakeHuman (CC0). Textures and plants from Poly Haven (CC0). 3D engine Three.js (MIT). Fonts Barlow Condensed and Shrikhand (OFL).|Model orang daripada MakeHuman (CC0). Tekstur dan tumbuhan daripada Poly Haven (CC0). Enjin 3D Three.js (MIT). Fon Barlow Condensed dan Shrikhand (OFL).|Modelos de personas de MakeHuman (CC0). Texturas y plantas de Poly Haven (CC0). Motor 3D Three.js (MIT). Fuentes Barlow Condensed y Shrikhand (OFL).|Modelos de pessoas do MakeHuman (CC0). Texturas e plantas do Poly Haven (CC0). Motor 3D Three.js (MIT). Fontes Barlow Condensed e Shrikhand (OFL).|Personnages de MakeHuman (CC0). Textures et plantes de Poly Haven (CC0). Moteur 3D Three.js (MIT). Polices Barlow Condensed et Shrikhand (OFL).|人物モデル：MakeHuman（CC0）。テクスチャと植物：Poly Haven（CC0）。3Dエンジン：Three.js（MIT）。フォント：Barlow Condensed、Shrikhand（OFL）。|人物模型：MakeHuman（CC0）。贴图与植物：Poly Haven（CC0）。3D引擎：Three.js（MIT）。字体：Barlow Condensed、Shrikhand（OFL）。
Versi {v}|Version {v}|Versi {v}|Versión {v}|Versão {v}|Version {v}|バージョン {v}|版本 {v}
dari {n}|of {n}|daripada {n}|de {n}|de {n}|sur {n}|/ {n}|/ {n}
aura|aura|aura|aura|aura|aura|オーラ|气场
Aura|Aura|Aura|Aura|Aura|Aura|オーラ|气场
{n} aura|{n} aura|{n} aura|{n} de aura|{n} de aura|{n} d'aura|オーラ {n}|气场 {n}
Angin|Wind|Angin|Viento|Vento|Vent|風|风
km/jam|km/h|km/j|km/h|km/h|km/h|km/h|公里/时
Tenaga|Energy|Tenaga|Energía|Energia|Énergie|体力|体力
Sentak|Surge|Sentak|Tirón|Puxada|Élan|スパート|爆发
Ngebut|Sprint|Pecut|Sprint|Sprint|Sprint|ダッシュ|冲刺
Spasi|Space|Space|Espacio|Espaço|Espace|Space|空格
beruntun|in a row|berturut-turut|seguidos|seguidas|d'affilée|連続|连击
Oleng|Wobble|Oleng|Balanceo|Balanço|Roulis|ぐらつき|摇晃
Joget|Dance|Tari|Baile|Dança|Danse|踊る|跳舞
Sorak|Cheer|Sorak|Ánimo|Torcida|Ovation|声援|助威
Sejajar|Level|Seiring|A la par|Lado a lado|À égalité|並走|并驾齐驱
Sejajar {o}|Level with {o}|Seiring {o}|A la par de {o}|Lado a lado com {o}|À égalité avec {o}|{o}と並走|与{o}并驾齐驱
{n} m di depan|{n} m ahead|{n} m di hadapan|{n} m por delante|{n} m à frente|{n} m devant|{n} mリード|领先{n}米
{n} m di belakang|{n} m behind|{n} m di belakang|{n} m por detrás|{n} m atrás|{n} m derrière|{n} m遅れ|落后{n}米
{n} m di depan {o}|{n} m ahead of {o}|{n} m di hadapan {o}|{n} m por delante de {o}|{n} m à frente de {o}|{n} m devant {o}|{o}に{n} mリード|领先{o}{n}米
{n} m di belakang {o}|{n} m behind {o}|{n} m di belakang {o}|{n} m por detrás de {o}|{n} m atrás de {o}|{n} m derrière {o}|{o}から{n} m遅れ|落后{o}{n}米
Tim {n} m di depan {o}|Team {n} m ahead of {o}|Pasukan {n} m di hadapan {o}|Equipo {n} m por delante de {o}|Time {n} m à frente de {o}|Équipe {n} m devant {o}|チーム：{o}に{n} mリード|队伍领先{o}{n}米
Tim {n} m di belakang {o}|Team {n} m behind {o}|Pasukan {n} m di belakang {o}|Equipo {n} m por detrás de {o}|Time {n} m atrás de {o}|Équipe {n} m derrière {o}|チーム：{o}から{n} m遅れ|队伍落后{o}{n}米
Jempol kanan: tap saat garis bertemu di tengah|Right thumb: tap when the lines meet in the middle|Ibu jari kanan: ketik apabila garis bertemu di tengah|Pulgar derecho: toca cuando las líneas se junten en el centro|Polegar direito: toque quando as linhas se encontrarem no centro|Pouce droit : tapez quand les lignes se rejoignent au centre|右の親指：線が中央で重なったらタップ|右手拇指：线条在中间相遇时点按
Jempol kiri: geser untuk belok|Left thumb: slide to steer|Ibu jari kiri: leret untuk membelok|Pulgar izquierdo: desliza para girar|Polegar esquerdo: deslize para virar|Pouce gauche : glissez pour diriger|左の親指：スライドで舵取り|左手拇指：滑动转向
Jempol kiri ke atas dan tahan: joget. Lepas untuk menyimpan aura|Left thumb up and hold: dance. Release to bank your aura|Ibu jari kiri ke atas dan tahan: menari. Lepas untuk menyimpan aura|Pulgar izquierdo arriba y mantén: baila. Suelta para guardar el aura|Polegar esquerdo para cima e segure: dance. Solte para guardar a aura|Pouce gauche en haut et maintenez : dansez. Relâchez pour garder l'aura|左の親指を上へ長押し：踊る。離すとオーラ獲得|左手拇指上推按住：跳舞。松开收下气场
Tap saat garis bertemu di tengah. Temanmu yang belok|Tap when the lines meet in the middle. Your friend steers|Ketik apabila garis bertemu di tengah. Rakan anda yang membelok|Toca cuando las líneas se junten en el centro. Tu compañero gira|Toque quando as linhas se encontrarem no centro. Seu amigo vira|Tapez quand les lignes se rejoignent au centre. Votre ami dirige|線が中央で重なったらタップ。舵取りは仲間の担当|线条在中间相遇时点按。由队友转向
Geser untuk belok. Tarik ke atas dan tahan untuk joget|Slide to steer. Pull up and hold to dance|Leret untuk membelok. Tarik ke atas dan tahan untuk menari|Desliza para girar. Sube y mantén para bailar|Deslize para virar. Puxe para cima e segure para dançar|Glissez pour diriger. Montez et maintenez pour danser|スライドで舵取り。上に引いて長押しで踊る|滑动转向。上推按住跳舞
Ketuk tombol Sentak untuk mendayung sekuat tenaga|Tap Surge to row with all your might|Ketik Sentak untuk mendayung sekuat tenaga|Toca Tirón para remar con todas tus fuerzas|Toque em Puxada para remar com toda a força|Touchez Élan pour ramer de toutes vos forces|スパートをタップして全力で漕ぐ|点按爆发全力划桨
Tenaga menipis. Joget sebentar, lalu simpan auranya|Energy is low. Dance for a bit, then bank the aura|Tenaga semakin kurang. Menari sebentar, kemudian simpan aura|Queda poca energía. Baila un poco y guarda el aura|Energia baixa. Dance um pouco e guarde a aura|Énergie faible. Dansez un peu, puis gardez l'aura|体力が少ない。少し踊ってオーラを獲得しよう|体力不足。跳一会儿舞，再收下气场
Perahu miring! Belok ke sisi yang turun|The boat is tipping! Steer toward the low side|Perahu senget! Belok ke sisi yang rendah|¡El bote se inclina! Gira hacia el lado bajo|O barco está inclinando! Vire para o lado baixo|Le bateau penche ! Tournez vers le côté bas|舟が傾いている！下がった側へ舵を切れ|船身倾斜！向低的一侧转向
Spasi saat garis bertemu di tengah|Space when the lines meet in the middle|Space apabila garis bertemu di tengah|Espacio cuando las líneas se junten en el centro|Espaço quando as linhas se encontrarem no centro|Espace quand les lignes se rejoignent au centre|線が中央で重なったらスペースキー|线条在中间相遇时按空格
Panah kiri dan kanan untuk belok|Left and right arrows to steer|Anak panah kiri dan kanan untuk membelok|Flechas izquierda y derecha para girar|Setas esquerda e direita para virar|Flèches gauche et droite pour diriger|左右の矢印キーで舵取り|左右方向键转向
Tahan panah atas: joget. Lepas untuk menyimpan aura|Hold the up arrow: dance. Release to bank your aura|Tahan anak panah atas: menari. Lepas untuk menyimpan aura|Mantén la flecha arriba: baila. Suelta para guardar el aura|Segure a seta para cima: dance. Solte para guardar a aura|Maintenez la flèche du haut : dansez. Relâchez pour garder l'aura|上矢印キー長押し：踊る。離すとオーラ獲得|按住上方向键：跳舞。松开收下气场
Spasi saat garis bertemu di tengah. Temanmu yang belok|Space when the lines meet in the middle. Your friend steers|Space apabila garis bertemu di tengah. Rakan anda yang membelok|Espacio cuando las líneas se junten en el centro. Tu compañero gira|Espaço quando as linhas se encontrarem no centro. Seu amigo vira|Espace quand les lignes se rejoignent au centre. Votre ami dirige|線が中央で重なったらスペースキー。舵取りは仲間の担当|线条在中间相遇时按空格。由队友转向
Panah kiri dan kanan untuk belok. Tahan panah atas untuk joget|Left and right arrows to steer. Hold the up arrow to dance|Anak panah kiri dan kanan untuk membelok. Tahan anak panah atas untuk menari|Flechas izquierda y derecha para girar. Mantén la flecha arriba para bailar|Setas esquerda e direita para virar. Segure a seta para cima para dançar|Flèches gauche et droite pour diriger. Maintenez la flèche du haut pour danser|左右の矢印キーで舵取り。上矢印キー長押しで踊る|左右方向键转向。按住上方向键跳舞
Panah bawah: sentak, dayung sekuat tenaga|Down arrow: surge, row with all your might|Anak panah bawah: sentak, dayung sekuat tenaga|Flecha abajo: tirón, rema con todas tus fuerzas|Seta para baixo: puxada, reme com toda a força|Flèche du bas : élan, ramez de toutes vos forces|下矢印キー：猛スパートで全力漕ぎ|下方向键：爆发，全力划桨
Jempol kiri: geser untuk belok. Kru mendayung sendiri|Left thumb: slide to steer. The crew rows on its own|Ibu jari kiri: leret untuk membelok. Kru mendayung sendiri|Pulgar izquierdo: desliza para girar. La tripulación rema sola|Polegar esquerdo: deslize para virar. A tripulação rema sozinha|Pouce gauche : glissez pour diriger. L'équipage rame tout seul|左の親指：スライドで舵取り。漕ぐのはクルーにおまかせ|左手拇指：滑动转向。船员自动划桨
Tahan jempol kanan untuk ngebut|Hold your right thumb to sprint|Tahan ibu jari kanan untuk memecut|Mantén el pulgar derecho para esprintar|Segure o polegar direito para acelerar|Maintenez le pouce droit pour sprinter|右の親指を長押ししてダッシュ|右手拇指按住冲刺
Tenaga habis. Lepas dulu supaya terisi lagi|Out of energy. Let go so it can refill|Tenaga habis. Lepas dahulu supaya terisi semula|Sin energía. Suelta para que se recupere|Sem energia. Solte para recuperar|Plus d'énergie. Relâchez pour la recharger|体力切れ。離して回復させよう|体力耗尽。松开让它恢复
Ikuti tanda panah kalau ada halangan|Follow the arrows when something is in the way|Ikut anak panah apabila ada halangan|Sigue las flechas cuando haya obstáculos|Siga as setas quando houver obstáculos|Suivez les flèches s'il y a un obstacle|障害物があるときは矢印に従おう|遇到障碍时跟着箭头走
Dekat dengan teman, tenaga lebih cepat terisi|Stay near a teammate to refill energy faster|Dekat dengan rakan, tenaga lebih cepat terisi|Cerca de un compañero, la energía se recupera antes|Perto de um colega, a energia volta mais rápido|Près d'un coéquipier, l'énergie revient plus vite|仲間の近くでは体力が早く回復|靠近队友，体力恢复更快
Geser untuk belok. Tarik ke atas untuk joget|Slide to steer. Pull up to dance|Leret untuk membelok. Tarik ke atas untuk menari|Desliza para girar. Sube para bailar|Deslize para virar. Puxe para cima para dançar|Glissez pour diriger. Montez pour danser|スライドで舵取り。上に引いて踊る|滑动转向。上推跳舞
Tap saat garis bertemu di tengah. Meleset tidak apa-apa|Tap when the lines meet in the middle. Missing is fine|Ketik apabila garis bertemu di tengah. Tersasar tidak mengapa|Toca cuando las líneas se junten en el centro. No pasa nada si fallas|Toque quando as linhas se encontrarem no centro. Errar não faz mal|Tapez quand les lignes se rejoignent au centre. Rater n'est pas grave|線が中央で重なったらタップ。外しても大丈夫|线条在中间相遇时点按。没按准也没关系
Panah kiri dan kanan untuk belok. Kru mendayung sendiri|Left and right arrows to steer. The crew rows on its own|Anak panah kiri dan kanan untuk membelok. Kru mendayung sendiri|Flechas izquierda y derecha para girar. La tripulación rema sola|Setas esquerda e direita para virar. A tripulação rema sozinha|Flèches gauche et droite pour diriger. L'équipage rame tout seul|左右の矢印キーで舵取り。漕ぐのはクルーにおまかせ|左右方向键转向。船员自动划桨
Tahan Spasi untuk ngebut|Hold Space to sprint|Tahan Space untuk memecut|Mantén Espacio para esprintar|Segure Espaço para acelerar|Maintenez Espace pour sprinter|スペースキー長押しでダッシュ|按住空格键冲刺
Tenaga habis. Lepas Spasi supaya terisi lagi|Out of energy. Let go of Space so it can refill|Tenaga habis. Lepas Space supaya terisi semula|Sin energía. Suelta Espacio para que se recupere|Sem energia. Solte Espaço para recuperar|Plus d'énergie. Relâchez Espace pour la recharger|体力切れ。スペースキーを離して回復させよう|体力耗尽。松开空格让它恢复
Spasi saat garis bertemu di tengah. Meleset tidak apa-apa|Space when the lines meet in the middle. Missing is fine|Space apabila garis bertemu di tengah. Tersasar tidak mengapa|Espacio cuando las líneas se junten en el centro. No pasa nada si fallas|Espaço quando as linhas se encontrarem no centro. Errar não faz mal|Espace quand les lignes se rejoignent au centre. Rater n'est pas grave|線が中央で重なったらスペースキー。外しても大丈夫|线条在中间相遇时按空格。没按准也没关系
← Jalan pintas|← Shortcut|← Jalan pintas|← Atajo|← Atalho|← Raccourci|← 近道|← 捷径
Jalan pintas →|Shortcut →|Jalan pintas →|Atajo →|Atalho →|Raccourci →|近道 →|捷径 →
{n}, gelap dan sempit|{n}, dark and narrow|{n}, gelap dan sempit|{n}, oscuro y estrecho|{n}, escuro e estreito|{n}, sombre et étroit|{n}：暗くて狭い|{n}，又暗又窄
{n}, curam dan licin|{n}, steep and slippery|{n}, curam dan licin|{n}, empinado y resbaladizo|{n}, íngreme e escorregadio|{n}, raide et glissant|{n}：急で滑りやすい|{n}，又陡又滑
{n}, sempit|{n}, narrow|{n}, sempit|{n}, estrecho|{n}, estreito|{n}, étroit|{n}：狭い|{n}，狭窄
Gelanggang pacu|The racing ground|Gelanggang pacu|El campo de regatas|O campo de regatas|Le bassin de course|レース会場|竞渡水域
Hutan lebat berkelok|Winding deep forest|Hutan tebal berliku|Selva densa y sinuosa|Mata densa e sinuosa|Forêt dense et sinueuse|曲がりくねる深い森|蜿蜒密林
Arus deras dan batu besar|Fast water and big rocks|Arus deras dan batu besar|Aguas rápidas y grandes rocas|Correnteza forte e pedras grandes|Eaux vives et gros rochers|急流と大岩|激流与巨石
Ada jalan pintas lewat gua|A shortcut runs through the cave|Ada jalan pintas melalui gua|Hay un atajo por la cueva|Há um atalho pela caverna|Un raccourci passe par la grotte|洞窟を抜ける近道がある|有一条穿过洞穴的捷径
Tarik napas dulu|Catch your breath|Tarik nafas dahulu|Toma aire|Recupere o fôlego|Reprenez votre souffle|ひと息つこう|先喘口气
Awas angin dan batu jatuh|Watch for wind and falling rocks|Awas angin dan batu jatuh|Cuidado con el viento y las rocas que caen|Cuidado com o vento e as pedras que caem|Attention au vent et aux chutes de pierres|強風と落石に注意|当心大风和落石
Tiga terjunan beruntun|Three drops in a row|Tiga terjunan berturut-turut|Tres saltos seguidos|Três quedas seguidas|Trois chutes d'affilée|三連続の落差|连续三道跌水
Hujan, pusaran, kayu hanyut|Rain, whirlpools, driftwood|Hujan, pusaran, kayu hanyut|Lluvia, remolinos y troncos a la deriva|Chuva, redemoinhos e troncos à deriva|Pluie, tourbillons et bois flotté|雨、渦、流木|暴雨、漩涡、浮木
Hujan mulai reda|The rain is easing|Hujan mulai reda|La lluvia amaina|A chuva está passando|La pluie se calme|雨が弱まってきた|雨渐渐小了
Habis-habisan sampai finis|All out to the finish|Bermati-matian hingga tamat|A todo hasta la meta|Tudo ou nada até a chegada|À fond jusqu'à l'arrivée|ゴールまで全力で|全力冲向终点
Satu|One|Satu|Uno|Um|Un|いち|一
Dua|Two|Dua|Dos|Dois|Deux|に|二
Tigo|Three|Tiga|Tres|Três|Trois|さん|三
Siap|Ready|Sedia|Listos|Preparar|Prêts|用意|准备
Dayung!|Row!|Dayung!|¡A remar!|Remem!|Ramez !|漕げ！|划！
{n} kali|{n} in a row|{n} kali|{n} seguidos|{n} seguidas|{n} d'affilée|{n}連続|{n}连击
kompak!|in sync!|sepadu!|¡en sincronía!|em sintonia!|en rythme !|息ぴったり！|整齐划一！
Kurang pas|Off the beat|Kurang tepat|Fuera de ritmo|Fora do ritmo|À contretemps|ずれた|没踩准
Aura masuk|Aura banked|Aura disimpan|Aura guardada|Aura guardada|Aura gagnée|オーラ獲得|气场入账
Mantap!|Smooth!|Mantap!|¡Qué estilo!|Que estilo!|La classe !|いいね！|漂亮！
Aura naik!|Aura rising!|Aura naik!|¡Sube el aura!|Aura subindo!|L'aura monte !|オーラ上昇！|气场上涨！
Aura tak terbendung!|Unstoppable aura!|Aura tidak terbendung!|¡Aura imparable!|Aura imparável!|Aura irrésistible !|オーラ全開！|气场爆棚！
Kecebur!|Splash!|Tercebur!|¡Al agua!|Caiu na água!|À l'eau !|ドボン！|落水！
{n} aura hanyut|{n} aura washed away|{n} aura hanyut|{n} de aura perdida|{n} de aura perdida|{n} d'aura perdue|オーラ {n} が流された|{n}气场被冲走
Terbalik!|Capsized!|Terbalik!|¡Volcado!|Virou!|Chaviré !|転覆！|翻船！
Tunggu sebentar, perahunya ditegakkan|Hold on, the crew is righting the boat|Tunggu sebentar, perahu sedang ditegakkan|Espera, están enderezando el bote|Espere, estão desvirando o barco|Patientez, on redresse le bateau|舟を起こしています。少し待って|稍等，正在扶正船身
Dayung seirama supaya cepat tegak|Row in time to right it faster|Dayung seirama supaya cepat tegak|Rema a ritmo para enderezarlo antes|Reme no ritmo para desvirar mais rápido|Ramez en rythme pour le redresser plus vite|リズムよく漕ぐと早く起きる|跟上节拍划桨能更快扶正
Kena kayu!|Hit a log!|Terlanggar kayu!|¡Un tronco!|Bateu num tronco!|Un tronc !|丸太に衝突！|撞上木头！
Kena batu!|Hit a rock!|Terlanggar batu!|¡Una roca!|Bateu numa pedra!|Un rocher !|岩に衝突！|撞上岩石！
Kena pohon!|Hit a tree!|Terlanggar pokok!|¡Un árbol!|Bateu numa árvore!|Un arbre !|木に衝突！|撞上大树！
Kena papan!|Hit a plank!|Terlanggar papan!|¡Una tabla!|Bateu numa tábua!|Une planche !|板に衝突！|撞上木板！
Kena!|Hit!|Terlanggar!|¡Golpe!|Bateu!|Touché !|衝突！|撞上了！
Nyaris!|Close call!|Nyaris!|¡Por poco!|Por pouco!|De justesse !|間一髪！|好险！
Arus cepat!|Fast current!|Arus laju!|¡Corriente rápida!|Correnteza!|Courant rapide !|速い流れ！|急流助推！
Senggol!|Bump!|Bergesel!|¡Roce!|Esbarrão!|Contact !|接触！|碰擦！
Jalan pintas!|Shortcut!|Jalan pintas!|¡Atajo!|Atalho!|Raccourci !|近道！|捷径！
Sentak!|Surge!|Sentak!|¡Tirón!|Puxada!|Élan !|スパート！|爆发！
Awas!|Watch out!|Awas!|¡Cuidado!|Cuidado!|Attention !|危ない！|当心！
Pohon tumbang|Falling tree|Pokok tumbang|Árbol que cae|Árvore caindo|Arbre qui tombe|倒木|树倒下来了
Jembatan rontok|Bridge breaking up|Jambatan runtuh|Puente que se rompe|Ponte desabando|Pont qui s'effondre|橋が崩れる|桥要塌了
Longsor|Landslide|Tanah runtuh|Derrumbe|Deslizamento|Éboulement|土砂崩れ|山体滑坡
Batu jatuh|Falling rocks|Batu jatuh|Caen rocas|Pedras caindo|Chute de pierres|落石|落石
Beriringan!|Side by side!|Beriringan!|¡Lado a lado!|Lado a lado!|Côte à côte !|並んで進もう！|并肩前进！
Tenaga kalian lebih cepat terisi|You both refill energy faster|Tenaga kalian lebih cepat terisi|Los dos recuperan energía más rápido|Vocês recuperam energia mais rápido|Vous récupérez tous plus vite|お互いの体力が早く回復|你们的体力恢复更快
Tolong {n}!|Help {n}!|Bantu {n}!|¡Ayuda a {n}!|Ajude {n}!|Aidez {n} !|{n}を助けよう！|帮帮{n}！
{n} menolongmu!|{n} is helping you!|{n} membantu anda!|¡{n} te ayuda!|{n} está ajudando você!|{n} vous aide !|{n}が助けてくれた！|{n}来帮你了！
Perahunya lebih cepat tegak|Their boat rights itself faster|Perahunya lebih cepat tegak|Su bote se endereza antes|O barco desvira mais rápido|Son bateau se redresse plus vite|舟が早く起き上がる|他们的船会更快扶正
Sorak kampung!|The crowd roars!|Sorak kampung!|¡El pueblo ruge!|A torcida vibra!|La foule s'enflamme !|大声援！|全村呐喊！
Satu tim ngebut|The whole team sprints|Seluruh pasukan memecut|Todo el equipo acelera|O time inteiro acelera|Toute l'équipe sprinte|チーム全員がダッシュ|全队冲刺
Pusaran!|Whirlpool!|Pusaran!|¡Remolino!|Redemoinho!|Tourbillon !|渦だ！|漩涡！
Eceng gondok|Water hyacinth|Keladi bunting|Jacintos de agua|Aguapé|Jacinthes d'eau|ホテイアオイ|水葫芦
Perahu melambat|The boat slows down|Perahu menjadi perlahan|El bote pierde velocidad|O barco perde velocidade|Le bateau ralentit|舟が減速|船速变慢
Angin kencang!|Strong wind!|Angin kencang!|¡Viento fuerte!|Vento forte!|Vent fort !|強風！|大风！
Dari kiri, tahan ke kiri|From the left, steer left|Dari kiri, tahan ke kiri|Desde la izquierda, gira a la izquierda|Da esquerda, vire à esquerda|De la gauche, tenez à gauche|左から。左へ舵を|从左吹来，向左顶住
Dari kanan, tahan ke kanan|From the right, steer right|Dari kanan, tahan ke kanan|Desde la derecha, gira a la derecha|Da direita, vire à direita|De la droite, tenez à droite|右から。右へ舵を|从右吹来，向右顶住
Menang!|You win!|Menang!|¡Victoria!|Vitória!|Victoire !|勝利！|胜利！
Kalah tipis|So close|Kalah tipis|Por muy poco|Quase lá|De justesse|惜敗|惜败
Tertinggal|Left behind|Ketinggalan|Te quedaste atrás|Ficou para trás|Distancé|出遅れた|被甩开了
{a} lebih dulu dari {b}|{a} beat {b} to the line|{a} mendahului {b}|{a} llegó antes que {b}|{a} chegou antes de {b}|{a} devance {b}|{a}が{b}に先着|{a}先于{b}冲线
{a} sampai lebih dulu|{a} got there first|{a} sampai dahulu|{a} llegó primero|{a} chegou primeiro|{a} est arrivé premier|{a}が先にゴール|{a}率先冲线
Rekor baru|New record|Rekod baharu|Nuevo récord|Novo recorde|Nouveau record|新記録|新纪录
Rekor {n}|Best {n}|Rekod {n}|Récord {n}|Recorde {n}|Record {n}|ベスト {n}|最佳 {n}
Waktu|Time|Masa|Tiempo|Tempo|Temps|タイム|时间
Dayung pas|On-beat strokes|Dayungan tepat|Remadas a ritmo|Remadas no ritmo|Coups en rythme|リズム率|踩点率
Tabrakan|Crashes|Perlanggaran|Choques|Batidas|Collisions|衝突|碰撞
Bersih!|Clean run!|Bersih!|¡Limpio!|Sem bater!|Sans faute !|ノーミス！|零碰撞！
{n} kali beruntun|{n} in a row|{n} kali berturut-turut|{n} seguidas|{n} seguidas|{n} d'affilée|{n}連続|{n}连击
Lawan {n}|Race {n}|Lawan {n}|Contra {n}|Contra {n}|Affronter {n}|{n}に挑む|挑战{n}
Balas|Rematch|Balas|Revancha|Revanche|Revanche|再戦|再战
Main lagi|Play again|Main lagi|Jugar de nuevo|Jogar de novo|Rejouer|もう一度|再玩一次
Balapan lagi|Race again|Berlumba lagi|Otra carrera|Correr de novo|Nouvelle course|もう一度レース|再来一场
Kita menang!|We won!|Kita menang!|¡Ganamos!|Vencemos!|On a gagné !|みんなの勝利！|我们赢了！
Belum menang|Not this time|Belum menang|Esta vez no|Não foi dessa vez|Pas cette fois|今回は届かず|这次没赢
Belum sampai|Did not finish|Belum sampai|Sin terminar|Não terminou|Non arrivé|未完走|未完赛
Urutan ke-{n}|Place {n}|Tempat ke-{n}|Puesto {n}|{n}º lugar|Place {n}|{n}位|第{n}名
{n} kalah.|{n} is beaten.|{n} kalah.|{n} ha caído.|{n} foi derrotado.|{n} est battu.|{n}に勝利。|击败了{n}。
Sorak kampung {n} kali, tolong-menolong {m} kali.|Crowd cheers: {n}. Rescues: {m}.|Sorak kampung: {n}. Bantuan: {m}.|Ovaciones: {n}. Rescates: {m}.|Ovações: {n}. Resgates: {m}.|Ovations : {n}. Sauvetages : {m}.|大声援 {n}回、助け合い {m}回。|全村呐喊{n}次，互助{m}次。
Kalian kompak!|Great teamwork!|Kalian sepadu!|¡Gran trabajo en equipo!|Belo trabalho em equipe!|Beau travail d'équipe !|息ぴったり！|配合默契！
{n} sampai duluan. Coba lagi bareng-bareng.|{n} got there first. Try again together.|{n} sampai dahulu. Cuba lagi bersama-sama.|{n} llegó primero. Inténtenlo juntos otra vez.|{n} chegou primeiro. Tentem juntos de novo.|{n} est arrivé premier. Réessayez ensemble.|{n}が先着。みんなでもう一度。|{n}率先冲线。大家再试一次。
Menunggu perahu lain sampai.|Waiting for the other boats.|Menunggu perahu lain sampai.|Esperando a los demás botes.|Esperando os outros barcos.|En attente des autres bateaux.|他の舟を待っています。|正在等待其他船只。
Perahumu paling dulu sampai.|Your boat came in first.|Perahu anda paling dahulu sampai.|Tu bote llegó primero.|Seu barco chegou primeiro.|Votre bateau est arrivé premier.|あなたの舟が一番にゴール。|你的船率先冲线。
{n} paling dulu sampai.|{n} came in first.|{n} paling dahulu sampai.|{n} llegó primero.|{n} chegou primeiro.|{n} est arrivé premier.|{n}が一番にゴール。|{n}率先冲线。
keluar|left|keluar|salió|saiu|parti|退出|已退出
belum sampai|did not finish|belum sampai|sin terminar|não terminou|non arrivé|未完走|未完赛
masih mendayung|still rowing|masih mendayung|sigue remando|ainda remando|rame encore|まだ漕いでいる|仍在划桨
Menyambungkan…|Connecting…|Menyambung…|Conectando…|Conectando…|Connexion…|接続中…|正在连接…
Main bareng belum bisa tersambung. Masuk dulu ke akun Claude, lalu buka game ini dari undangan temanmu.|Multiplayer can't connect. Sign in to Claude, then open the game from your friend's invitation.|Main bersama tidak dapat disambung. Log masuk ke Claude, kemudian buka permainan daripada jemputan rakan anda.|El multijugador no puede conectarse. Inicia sesión en Claude y abre el juego desde la invitación de tu amigo.|O multijogador não conseguiu conectar. Entre no Claude e abra o jogo pelo convite do seu amigo.|Le multijoueur ne peut pas se connecter. Connectez-vous à Claude, puis ouvrez le jeu depuis l'invitation de votre ami.|マルチプレイに接続できません。Claudeにサインインし、友だちの招待からゲームを開いてください。|无法连接多人游戏。请先登录Claude，再从朋友的邀请中打开游戏。
Main bareng belum bisa tersambung. Coba muat ulang halamannya.|Multiplayer can't connect. Try reloading the page.|Main bersama tidak dapat disambung. Cuba muat semula halaman.|El multijugador no puede conectarse. Prueba a recargar la página.|O multijogador não conseguiu conectar. Tente recarregar a página.|Le multijoueur ne peut pas se connecter. Essayez de recharger la page.|マルチプレイに接続できません。ページを再読み込みしてください。|无法连接多人游戏。请尝试刷新页面。
Namamu|Your name|Nama anda|Tu nombre|Seu nome|Votre nom|あなたの名前|你的名字
Bikin ruang|Create room|Cipta bilik|Crear sala|Criar sala|Créer une salle|ルームを作る|创建房间
Punya kode dari teman?|Got a code from a friend?|Ada kod daripada rakan?|¿Tienes un código de un amigo?|Tem um código de um amigo?|Un ami vous a donné un code ?|友だちのコードがある？|有朋友给的房间码？
Kode|Code|Kod|Código|Código|Code|コード|房间码
Gabung|Join|Sertai|Unirse|Entrar|Rejoindre|参加|加入
Ruang yang lagi buka|Open rooms|Bilik yang dibuka|Salas abiertas|Salas abertas|Salles ouvertes|開いているルーム|开放的房间
Salin link|Copy link|Salin pautan|Copiar enlace|Copiar link|Copier le lien|リンクをコピー|复制链接
Tersalin|Copied|Disalin|Copiado|Copiado|Copié|コピーしました|已复制
Kirim link ini ke temanmu: {l}|Send this link to your friends: {l}|Hantar pautan ini kepada rakan anda: {l}|Envía este enlace a tus amigos: {l}|Envie este link aos seus amigos: {l}|Envoyez ce lien à vos amis : {l}|このリンクを友だちに送ってください：{l}|把这个链接发给朋友：{l}
Satu tim|One team|Satu pasukan|Un equipo|Um time|Une équipe|ワンチーム|同一队伍
Perahu masing-masing, kalahkan bos bareng|A boat each, beat the boss together|Perahu masing-masing, kalahkan bos bersama|Un bote cada uno, venzan juntos al jefe|Um barco cada, vençam o chefe juntos|Un bateau chacun, battez le boss ensemble|一人一艘、力を合わせてボスに挑む|各划一船，合力击败头目
Satu perahu|One boat|Satu perahu|Un bote|Um barco|Un bateau|同じ舟|同乘一船
Berdua: satu mendayung, satu belok dan joget|In pairs: one rows, one steers and dances|Berdua: seorang mendayung, seorang membelok dan menari|En pareja: uno rema, otro gira y baila|Em dupla: um rema, outro vira e dança|À deux : l'un rame, l'autre dirige et danse|二人一組：一人が漕ぎ、一人が舵と踊り|两人一组：一人划桨，一人转向跳舞
Adu perahu|Boat battle|Lawan perahu|Duelo de botes|Duelo de barcos|Duel de bateaux|舟バトル|船只对决
Saling lomba, satu orang satu perahu|Race each other, one boat each|Saling berlumba, seorang satu perahu|Compitan entre ustedes, un bote cada uno|Corram entre si, um barco cada|Affrontez-vous, un bateau chacun|一人一艘で競い合う|互相竞速，一人一船
Mulai balapan|Start race|Mula berlumba|Empezar carrera|Começar corrida|Lancer la course|レース開始|开始比赛
Keluar dari ruang|Leave room|Keluar dari bilik|Salir de la sala|Sair da sala|Quitter la salle|ルームを出る|离开房间
Isi namamu dulu, biar temanmu tahu itu kamu.|Enter your name first, so your friends know it's you.|Isi nama anda dahulu supaya rakan tahu itu anda.|Escribe tu nombre para que tus amigos sepan que eres tú.|Digite seu nome para seus amigos saberem que é você.|Entrez d'abord votre nom, pour que vos amis vous reconnaissent.|友だちにわかるように、先に名前を入力してください。|请先填写名字，让朋友知道是你。
Kode ruang ada 4 huruf atau angka.|Room codes have 4 letters or numbers.|Kod bilik ada 4 huruf atau nombor.|Los códigos de sala tienen 4 letras o números.|Os códigos de sala têm 4 letras ou números.|Les codes de salle ont 4 lettres ou chiffres.|ルームコードは4文字の英数字です。|房间码为4位字母或数字。
Mencari ruang {c}…|Looking for room {c}…|Mencari bilik {c}…|Buscando la sala {c}…|Procurando a sala {c}…|Recherche de la salle {c}…|ルーム {c} を探しています…|正在查找房间 {c}…
Ruang {c} sudah penuh, maksimal 4 orang.|Room {c} is full. The limit is 4 people.|Bilik {c} sudah penuh, maksimum 4 orang.|La sala {c} está llena. El máximo es de 4 personas.|A sala {c} está cheia. O limite é de 4 pessoas.|La salle {c} est pleine. 4 personnes maximum.|ルーム {c} は満員です（最大4人）。|房间 {c} 已满，最多4人。
Ruang {c} belum ketemu. Cek kodenya, dan pastikan temanmu masih di ruang itu.|Room {c} wasn't found. Check the code, and make sure your friend is still in the room.|Bilik {c} tidak ditemui. Semak kodnya dan pastikan rakan anda masih di bilik itu.|No se encontró la sala {c}. Revisa el código y que tu amigo siga en la sala.|A sala {c} não foi encontrada. Confira o código e se seu amigo ainda está na sala.|Salle {c} introuvable. Vérifiez le code et que votre ami est toujours dans la salle.|ルーム {c} が見つかりません。コードと、友だちがまだルームにいるかを確認してください。|未找到房间 {c}。请检查房间码，并确认朋友仍在房间内。
Teman|Friend|Rakan|Amigo|Amigo|Ami|友だち|朋友
mendayung|rows|mendayung|rema|rema|rame|漕ぎ手|划桨
belok dan joget|steers and dances|membelok dan menari|gira y baila|vira e dança|dirige et danse|舵と踊り|转向跳舞
pegang dua-duanya|does both|pegang kedua-duanya|hace ambas cosas|faz os dois|fait les deux|両方担当|两者兼顾
{n} (kamu)|{n} (you)|{n} (anda)|{n} (tú)|{n} (você)|{n} (vous)|{n}（あなた）|{n}（你）
Tukar peran|Swap roles|Tukar peranan|Cambiar roles|Trocar papéis|Échanger les rôles|役割を交代|交换分工
Sambungan putus, mencoba lagi…|Connection lost, trying again…|Sambungan terputus, mencuba lagi…|Conexión perdida, reintentando…|Conexão perdida, tentando de novo…|Connexion perdue, nouvelle tentative…|接続が切れました。再接続中…|连接中断，正在重试…
Balapan sedang jalan. Kamu ikut di ronde berikutnya.|A race is under way. You join the next one.|Perlumbaan sedang berjalan. Anda menyertai pusingan berikutnya.|Hay una carrera en marcha. Entrarás en la siguiente.|Há uma corrida em andamento. Você entra na próxima.|Une course est en cours. Vous rejoindrez la prochaine.|レース中です。次のレースから参加します。|比赛正在进行。你将加入下一场。
Kirim kode atau link ini ke temanmu. Undang dulu mereka lewat tombol Share di halaman ini.|Send this code or link to your friends. Invite them first with the Share button on this page.|Hantar kod atau pautan ini kepada rakan anda. Jemput mereka dahulu melalui butang Share di halaman ini.|Envía este código o enlace a tus amigos. Invítalos antes con el botón Share de esta página.|Envie este código ou link aos seus amigos. Convide-os antes pelo botão Share desta página.|Envoyez ce code ou ce lien à vos amis. Invitez-les d'abord avec le bouton Share de cette page.|このコードかリンクを友だちに送ってください。先にこのページのShareボタンで招待が必要です。|把房间码或链接发给朋友。请先用本页的Share按钮邀请他们。
Kirim kode atau link ini ke temanmu.|Send this code or link to your friends.|Hantar kod atau pautan ini kepada rakan anda.|Envía este código o enlace a tus amigos.|Envie este código ou link aos seus amigos.|Envoyez ce code ou ce lien à vos amis.|このコードかリンクを友だちに送ってください。|把房间码或链接发给朋友。
Tunggu {n} memulai balapan.|Waiting for {n} to start the race.|Tunggu {n} memulakan perlumbaan.|Esperando a que {n} empiece la carrera.|Esperando {n} começar a corrida.|En attente que {n} lance la course.|{n}がレースを始めるのを待っています。|等待{n}开始比赛。
Bos yang dihadapi: {n}.|Boss to beat: {n}.|Bos yang dihadapi: {n}.|Jefe a vencer: {n}.|Chefe a vencer: {n}.|Boss à battre : {n}.|対戦するボス：{n}。|要挑战的头目：{n}。
Satu tim!|One team!|Satu pasukan!|¡Un equipo!|Um time!|Une équipe !|ワンチーム！|同心协力！
Siap-siap!|Get ready!|Bersedia!|¡Prepárense!|Preparem-se!|Préparez-vous !|準備！|准备好！
Kamu mendayung|You row|Anda mendayung|Tú remas|Você rema|Vous ramez|あなたは漕ぎ手|你负责划桨
Kamu belok dan joget|You steer and dance|Anda membelok dan menari|Tú giras y bailas|Você vira e dança|Vous dirigez et dansez|あなたは舵と踊り|你负责转向和跳舞
Kalahkan {n} bareng-bareng|Beat {n} together|Kalahkan {n} bersama-sama|Venzan juntos a {n}|Vençam {n} juntos|Battez {n} ensemble|みんなで{n}に勝とう|一起击败{n}
{n} keluar|{n} left|{n} keluar|{n} salió|{n} saiu|{n} est parti|{n}が退出|{n}已退出
Sekarang kamu pegang semuanya|You control everything now|Sekarang anda pegang semuanya|Ahora lo controlas todo|Agora você controla tudo|Vous contrôlez tout maintenant|ここからは全部あなたの担当|现在全部由你操作
{n} sampai!|{n} finished!|{n} sampai!|¡{n} llegó!|{n} chegou!|{n} est arrivé !|{n}がゴール！|{n}冲线了！
Bosnya duluan. Tetap sampai finis, ya|The boss got there first. Keep going to the finish|Bos sampai dahulu. Teruskan hingga tamat|El jefe llegó antes. Sigue hasta la meta|O chefe chegou antes. Continue até a chegada|Le boss est arrivé avant. Continuez jusqu'à l'arrivée|ボスが先着。最後まで漕ごう|头目先到了。坚持到终点吧
Tim kalian menang!|Your team wins!|Pasukan anda menang!|¡Tu equipo gana!|Seu time venceu!|Votre équipe gagne !|チームの勝利！|你们队赢了！
Jalurku|My boat|Jalur saya|Mi barco|Meu barco|Mon bateau|マイボート|我的船
Upgrade|Upgrades|Naik taraf|Mejoras|Melhorias|Améliorer|強化|升级
Warna|Color|Warna|Color|Cor|Couleur|カラー|颜色
Ukiran|Carving|Ukiran|Tallado|Entalhe|Gravure|彫刻|雕纹
Baju kru|Crew outfit|Baju kru|Tripulación|Tripulação|Équipage|クルー衣装|船员服装
Penari|Dancer|Penari|Bailarín|Dançarino|Danseur|踊り手|舞者
Hiasan|Ornaments|Hiasan|Adornos|Enfeites|Ornements|飾り|装饰
{n} koin|{n} coins|{n} syiling|{n} monedas|{n} moedas|{n} pièces|{n}コイン|{n}金币
Dayung|Paddles|Dayung|Remos|Remos|Pagaies|パドル|船桨
Kemudi|Steering|Kemudi|Dirección|Direção|Direction|舵|船舵
Lambung|Hull|Badan perahu|Casco|Casco|Coque|船体|船身
Tiap kayuhan mendorong lebih kuat|Every stroke pushes harder|Setiap kayuhan menolak lebih kuat|Cada palada empuja más|Cada remada empurra mais|Chaque coup de pagaie pousse plus fort|ひと漕ぎの推進力がアップ|每一桨推力更强
Ngebut lebih lama, terisi lebih cepat|Sprint longer, recover faster|Pecut lebih lama, pulih lebih cepat|Esprinta más tiempo y recupera antes|Acelere por mais tempo e recupere mais rápido|Sprint plus long, récupération plus rapide|ダッシュが長持ち、回復も速い|冲刺更久，恢复更快
Perahu lebih cepat berbelok|The boat turns faster|Perahu membelok lebih cepat|El barco gira más rápido|O barco vira mais rápido|Le bateau tourne plus vite|船がすばやく曲がる|船转向更快
Tabrakan tidak terlalu memperlambat|Crashes slow you down less|Pelanggaran kurang memperlahankan|Los choques te frenan menos|As batidas freiam menos|Les chocs vous ralentissent moins|ぶつかっても減速しにくい|碰撞减速更少
Penuh|Maxed|Penuh|Al máximo|No máximo|Au max|最大|已满级
Naikkan {n}, {k}|Upgrade {n}, {k}|Naik taraf {n}, {k}|Mejorar {n}, {k}|Melhorar {n}, {k}|Améliorer {n}, {k}|{n}を強化、{k}|升级{n}，{k}
Upgrade berlaku di main sendiri dan satu tim. Di Adu perahu semua perahu sama kuat.|Upgrades count in solo and One team races. In Boat battle, every boat is equal.|Naik taraf digunakan semasa bermain sendiri dan satu pasukan. Dalam Lawan perahu, semua perahu sama kuat.|Las mejoras cuentan en solitario y en equipo. En Duelo de botes, todos son iguales.|As melhorias valem sozinho e em equipe. Em Duelo de barcos, todos são iguais.|Les améliorations comptent en solo et en équipe. En Duel de bateaux, tous sont à égalité.|強化はソロとチーム戦で有効。舟バトルでは全員同じ性能です。|升级在单人和组队中有效。船只对决中所有船性能相同。
Dipakai|In use|Digunakan|En uso|Em uso|Utilisé|使用中|使用中
Punyamu|Owned|Milik anda|Tuyo|Seu|Acquis|所持|已拥有
Beli, {k}|Buy, {k}|Beli, {k}|Comprar, {k}|Comprar, {k}|Acheter, {k}|購入、{k}|购买，{k}
Kurang {k} lagi. Balapan dulu, yuk|You need {k} more. Go race!|Kurang {k} lagi. Jom berlumba!|Te faltan {k}. ¡A competir!|Faltam {k}. Bora correr!|Il manque {k}. En course !|あと{k}。レースで稼ごう！|还差{k}。去比赛吧！
Lagi dicoba. Beli supaya jadi milikmu|Trying it on. Buy it to keep it|Sedang dicuba. Beli untuk memilikinya|Lo estás probando. Cómpralo para quedártelo|Você está testando. Compre para ficar com ele|À l'essai. Achetez-le pour le garder|試着中。購入すると自分のものに|试用中。购买后归你所有
Nama di lambung|Name on the hull|Nama pada badan perahu|Nombre en el casco|Nome no casco|Nom sur la coque|船体の名前|船身名称
Merah|Red|Merah|Rojo|Vermelho|Rouge|赤|红色
Hijau|Green|Hijau|Verde|Verde|Vert|緑|绿色
Biru|Blue|Biru|Azul|Azul|Bleu|青|蓝色
Kuning|Yellow|Kuning|Amarillo|Amarelo|Jaune|黄|黄色
Putih gading|Ivory|Putih gading|Marfil|Marfim|Ivoire|アイボリー|象牙白
Ungu|Purple|Ungu|Morado|Roxo|Violet|紫|紫色
Merah muda|Pink|Merah jambu|Rosa|Rosa|Rose|ピンク|粉色
Hitam|Black|Hitam|Negro|Preto|Noir|黒|黑色
Emas|Gold|Emas|Dorado|Dourado|Or|金|金色
Tunas bambu|Bamboo shoots|Pucuk buluh|Brotes de bambú|Brotos de bambu|Pousses de bambou|たけのこ|竹笋
Awan berarak|Drifting clouds|Awan berarak|Nubes a la deriva|Nuvens à deriva|Nuages flottants|流れる雲|流云
Siku kelelawar|Bat wings|Siku kelawar|Alas de murciélago|Asas de morcego|Ailes de chauve-souris|コウモリの翼|蝙蝠翼
Barisan itik|Row of ducks|Barisan itik|Fila de patos|Fila de patos|File de canards|アヒルの列|归巢鸭群
Kelopak manggis|Mangosteen petals|Kelopak manggis|Pétalos de mangostán|Pétalas de mangostão|Pétales de mangoustan|マンゴスチンの花|山竹花瓣
Sisik naga|Dragon scales|Sisik naga|Escamas de dragón|Escamas de dragão|Écailles de dragon|竜のうろこ|龙鳞
Polos|Plain|Kosong|Ninguno|Nenhum|Aucun|なし|无
Umbul-umbul|Banners|Umbul-umbul|Estandartes|Estandartes|Bannières|のぼり旗|幡旗
Payung kuning|Yellow parasol|Payung kuning|Parasol amarillo|Guarda-sol amarelo|Ombrelle jaune|黄色い傘|黄伞
Lampion|Lanterns|Tanglung|Farolillos|Lanternas|Lanternes|ちょうちん|灯笼
Kepala naga|Dragon head|Kepala naga|Cabeza de dragón|Cabeça de dragão|Tête de dragon|竜の頭|龙头
Anak Tepian|Riverside kid|Anak Tepian|Novato del río|Novato do rio|Enfant du rivage|川辺の子|河岸少年
Pendayung|Rower|Pendayung|Remero|Remador|Rameur|漕ぎ手|桨手
Tukang Onjai|Helm|Jurumudi|Timonel|Timoneiro|Barreur|舵取り|舵手
Jagoan Gelanggang|Arena champion|Jaguh Gelanggang|Campeón|Campeão|Champion|競技場の王者|赛场冠军
Rajo Sungai|River king|Raja Sungai|Rey del río|Rei do rio|Roi de la rivière|川の王|江河之王
aura {n}|aura {n}|aura {n}|aura {n}|aura {n}|aura {n}|オーラ {n}|气场 {n}
menang {n}|win {n}|menang {n}|victoria {n}|vitória {n}|victoire {n}|勝利 {n}|胜利 {n}
tanpa tabrakan {n}|no crashes {n}|tanpa pelanggaran {n}|sin choques {n}|sem batidas {n}|sans choc {n}|無事故 {n}|零碰撞 {n}
sampai finis {n}|finish {n}|sampai penamat {n}|llegada {n}|chegada {n}|arrivée {n}|完走 {n}|完赛 {n}
Gelar baru: {g}!|New title: {g}!|Gelaran baharu: {g}!|¡Nuevo título: {g}!|Novo título: {g}!|Nouveau titre : {g} !|新しい称号：{g}！|新称号：{g}！
Aura dari tiap balapan jadi koin untuk upgrade dan hiasan di Jalurku.|Aura from every race turns into coins for upgrades and looks in My boat.|Aura daripada setiap perlumbaan menjadi syiling untuk naik taraf dan hiasan di Jalur saya.|El aura de cada carrera se convierte en monedas para mejoras y adornos en Mi barco.|A aura de cada corrida vira moedas para melhorias e enfeites em Meu barco.|L'aura de chaque course devient des pièces pour améliorer et décorer dans Mon bateau.|レースのオーラはコインになり、マイボートで強化や飾りに使えます。|每场比赛的气场会变成金币，可在“我的船”里升级和装饰。
Lawan yang sudah kalah akan datang lagi, lebih kuat.|Rivals you beat come back stronger.|Lawan yang sudah kalah akan datang lagi, lebih kuat.|Los rivales vencidos vuelven más fuertes.|Os rivais vencidos voltam mais fortes.|Les rivaux battus reviennent plus forts.|倒したライバルはもっと強くなって戻ってきます。|被击败的对手会变得更强再回来。
Musim Pacu|Race Season|Musim Pacu|Temporada|Temporada|Saison|シーズン|赛季
Musim {n}|Season {n}|Musim {n}|Temporada {n}|Temporada {n}|Saison {n}|シーズン{n}|第{n}赛季
juara {n} kali|{n}× champion|juara {n} kali|{n}× campeón|{n}× campeão|{n}× champion|優勝{n}回|{n}次夺冠
Peta sungai|River map|Peta sungai|Mapa del río|Mapa do rio|Carte de la rivière|川の地図|河道地图
Pagi berembun, air tenang|Misty morning, calm water|Pagi berembun, air tenang|Mañana de rocío, agua tranquila|Manhã de orvalho, água calma|Matin de rosée, eau calme|朝もや、穏やかな水面|晨雾弥漫，水面平静
Siang terik, ada jalan pintas lewat gua|Blazing noon, a shortcut through the cave|Tengah hari terik, ada jalan pintas melalui gua|Sol de mediodía, un atajo por la cueva|Sol de meio-dia, um atalho pela caverna|Plein soleil, un raccourci par la grotte|炎天下、洞窟の近道あり|烈日当空，洞穴有捷径
Angin samping, batu jatuh, dan terjunan|Crosswinds, falling rocks and waterfalls|Angin sisi, batu jatuh dan air terjun|Viento lateral, rocas y cascadas|Vento lateral, pedras e cachoeiras|Vent de côté, chutes de pierres et cascades|横風、落石、滝|侧风、落石与瀑布
Badai, pusaran, kayu hanyut|Storm, whirlpools, driftwood|Ribut, pusaran, kayu hanyut|Tormenta, remolinos y troncos|Tempestade, redemoinhos e troncos|Orage, tourbillons, bois flottant|嵐、渦、流木|风暴、漩涡、浮木
Final malam, diterangi lampion|Night final by lantern light|Final malam, diterangi tanglung|Final nocturna entre farolillos|Final noturna à luz de lanternas|Finale de nuit aux lanternes|ちょうちんが照らす夜の決勝|灯笼映照的夜间决赛
Penyisihan|Heat|Saringan|Eliminatoria|Eliminatória|Éliminatoire|予選|预赛
Semifinal|Semifinal|Separuh akhir|Semifinal|Semifinal|Demi-finale|準決勝|半决赛
Final|Final|Akhir|Final|Final|Finale|決勝|决赛
{b}, lawan {n}|{b} against {n}|{b}, lawan {n}|{b} contra {n}|{b} contra {n}|{b} contre {n}|{b}：{n}戦|{b}，对阵{n}
Hadiah juara: {h}|Champion's prize: {h}|Hadiah juara: {h}|Premio del campeón: {h}|Prêmio do campeão: {h}|Prix du champion : {h}|優勝賞品：{h}|冠军奖品：{h}
Lolos ke semifinal {g}.|Through to the {g} semifinal.|Mara ke separuh akhir {g}.|Pasas a la semifinal de {g}.|Você avança à semifinal de {g}.|Qualifié pour la demi-finale de {g}.|{g}の準決勝に進出。|晋级{g}半决赛。
Lolos ke final {g}.|Through to the {g} final.|Mara ke perlawanan akhir {g}.|Pasas a la final de {g}.|Você avança à final de {g}.|Qualifié pour la finale de {g}.|{g}の決勝に進出。|晋级{g}决赛。
Juara!|Champion!|Juara!|¡Victoria!|Campeão!|Champion !|優勝！|冠军！
Kita juara!|We're champions!|Kita juara!|¡Somos campeones!|Somos campeões!|Champions !|みんなで優勝！|我们夺冠了！
Juara {g}|Champion of {g}|Juara {g}|Campeón de {g}|Campeão de {g}|Champion de {g}|{g}優勝|{g}冠军
Juara Musim Pacu {n}|Season {n} champion|Juara Musim Pacu {n}|Campeón de la temporada {n}|Campeão da temporada {n}|Champion de la saison {n}|シーズン{n}総合優勝|第{n}赛季总冠军
{h} sekarang ada di Jalurku.|{h} is now in My boat.|{h} kini ada di Jalur saya.|{h} ya está en Mi barco.|{h} já está em Meu barco.|{h} vous attend dans Mon bateau.|{h}をマイボートに追加しました。|{h}已放入“我的船”。
Babak ini bisa langsung diulang.|You can retry this round right away.|Pusingan ini boleh diulang terus.|Puedes repetir esta ronda ahora mismo.|Você pode repetir esta fase agora mesmo.|Vous pouvez rejouer cette manche tout de suite.|このラウンドはすぐに再挑戦できます。|可以立即重赛本轮。
Lanjut ke semifinal|On to the semifinal|Ke separuh akhir|A la semifinal|Ir à semifinal|Vers la demi-finale|準決勝へ|进入半决赛
Lanjut ke final|On to the final|Ke perlawanan akhir|A la final|Ir à final|Vers la finale|決勝へ|进入决赛
Gelanggang berikutnya|Next arena|Gelanggang seterusnya|Siguiente sede|Próxima arena|Prochaine arène|次の会場へ|下一个赛场
Musim berikutnya|Next season|Musim seterusnya|Próxima temporada|Próxima temporada|Saison suivante|次のシーズンへ|下个赛季
juara {n}|champion {n}|juara {n}|campeón {n}|campeão {n}|champion {n}|優勝 {n}|冠军 {n}
Hanya untuk juara {g} di Musim Pacu|Only for the {g} champion in Race Season|Hanya untuk juara {g} dalam Musim Pacu|Solo para el campeón de {g} en la Temporada|Só para o campeão de {g} na Temporada|Réservé au champion de {g} en Saison|シーズンの{g}優勝者だけの賞品|仅限赛季{g}冠军获得
Badai|Storm|Ribut|Tormenta|Tempestade|Orage|嵐|风暴
Ikat padi|Rice sheaves|Berkas padi|Gavillas de arroz|Feixes de arroz|Gerbes de riz|稲束|稻束
Naga emas|Golden dragon|Naga emas|Dragón dorado|Dragão dourado|Dragon d'or|黄金の竜|金龙
Pita angin|Wind ribbons|Reben angin|Cintas al viento|Fitas ao vento|Rubans au vent|風のリボン|风之彩带
Mahkota Narosa|Narosa crown|Mahkota Narosa|Corona de Narosa|Coroa de Narosa|Couronne de Narosa|ナロサの冠|纳罗萨之冠
Satu tim, babak demi babak sampai juara|One team, round by round to the title|Satu pasukan, pusingan demi pusingan hingga juara|Un equipo, ronda a ronda hasta el título|Um time, fase a fase até o título|Une équipe, manche après manche jusqu'au titre|チームで勝ち進み、優勝を目指す|组队逐轮晋级，直到夺冠
{g}, {b}. Lawan: {n}.|{g}, {b}. Rival: {n}.|{g}, {b}. Lawan: {n}.|{g}, {b}. Rival: {n}.|{g}, {b}. Rival: {n}.|{g}, {b}. Rival : {n}.|{g}、{b}。相手：{n}。|{g}，{b}。对手：{n}。
{n} piala|trophies: {n}|{n} piala|trofeos: {n}|troféus: {n}|trophées : {n}|トロフィー{n}|奖杯{n}
Lima gelanggang, masing-masing tiga babak. Menang lanjut, kalah ulangi babak itu saja.|Five arenas, three rounds each. Win to move on, lose and you only repeat that round.|Lima gelanggang, tiga pusingan setiap satu. Menang terus mara, kalah ulang pusingan itu sahaja.|Cinco sedes, tres rondas cada una. Si ganas avanzas; si pierdes, solo repites esa ronda.|Cinco arenas, três fases cada. Vença para avançar; se perder, repita só aquela fase.|Cinq arènes, trois manches chacune. Gagnez pour avancer ; en cas de défaite, rejouez seulement la manche.|5つの会場で各3ラウンド。勝てば次へ、負けてもそのラウンドだけやり直し。|五个赛场，每场三轮。赢了晋级，输了只需重赛本轮。
Juara gelanggang dapat piala dan hiasan yang tidak dijual.|Arena champions win a trophy and gear that can't be bought.|Juara gelanggang mendapat piala dan hiasan yang tidak dijual.|El campeón de cada sede gana un trofeo y un adorno que no se vende.|O campeão de cada arena ganha um troféu e um enfeite que não está à venda.|Le champion de chaque arène gagne un trophée et un ornement qui ne s'achète pas.|会場の優勝者にはトロフィーと非売品の飾りを進呈。|赛场冠军可获得奖杯和非卖装饰。
Peringkat|Leaderboard|Kedudukan|Clasificación|Ranking|Classement|ランキング|排行榜
Akun|Account|Akaun|Cuenta|Conta|Compte|アカウント|账号
Piala|Trophies|Piala|Trofeos|Troféus|Trophées|トロフィー|奖杯
Waktu tercepat|Fastest time|Masa terpantas|Mejor tiempo|Melhor tempo|Meilleur temps|最速タイム|最快用时
Aura terbanyak|Most aura|Aura terbanyak|Más aura|Mais aura|Plus d'aura|最多オーラ|最高气场
Rentang waktu|Time range|Julat masa|Periodo|Período|Période|期間|时间范围
Minggu ini|This week|Minggu ini|Esta semana|Esta semana|Cette semaine|今週|本周
Sepanjang masa|All time|Sepanjang masa|Histórico|Geral|De tout temps|全期間|历史总榜
Memuat…|Loading…|Memuatkan…|Cargando…|Carregando…|Chargement…|読み込み中…|加载中…
Papan peringkat belum bisa dibuka. Coba lagi sebentar.|The leaderboard can't be opened right now. Try again in a moment.|Papan kedudukan belum dapat dibuka. Cuba lagi sebentar.|La clasificación no está disponible ahora. Inténtalo en un momento.|O ranking não está disponível agora. Tente de novo em instantes.|Le classement est indisponible. Réessayez dans un instant.|ランキングを開けません。少し待ってからお試しください。|暂时无法打开排行榜，请稍后再试。
Juarai satu gelanggang Musim Pacu untuk masuk papan ini.|Win one Race Season arena to get on this board.|Juarai satu gelanggang Musim Pacu untuk masuk papan ini.|Gana una sede de la Temporada para entrar en esta tabla.|Vença uma arena da Temporada para entrar neste ranking.|Remportez une arène de la Saison pour figurer ici.|シーズンの会場で1つ優勝するとランクインします。|在赛季中赢下一个赛场即可上榜。
Selesaikan satu balapan biasa untuk masuk papan ini.|Finish one regular race to get on this board.|Tamatkan satu perlumbaan biasa untuk masuk papan ini.|Termina una carrera normal para entrar en esta tabla.|Termine uma corrida normal para entrar neste ranking.|Terminez une course normale pour figurer ici.|通常レースを1回完走するとランクインします。|完成一场普通比赛即可上榜。
peringkat {n}|rank {n}|kedudukan {n}|puesto {n}|posição {n}|rang {n}|{n}位|第{n}名
Nama pemain|Player name|Nama pemain|Nombre de jugador|Nome do jogador|Nom du joueur|プレイヤー名|玩家名
Progresmu tersimpan di akun ini.|Your progress is saved to this account.|Kemajuan anda disimpan dalam akaun ini.|Tu progreso está guardado en esta cuenta.|Seu progresso está salvo nesta conta.|Votre progression est enregistrée sur ce compte.|進行状況はこのアカウントに保存されています。|你的进度已保存到此账号。
Lagi tidak tersambung. Progresmu aman di perangkat ini dan dikirim nanti.|You're offline. Your progress is safe on this device and will sync later.|Anda di luar talian. Kemajuan anda selamat pada peranti ini dan akan disegerakkan nanti.|Sin conexión. Tu progreso está a salvo en este dispositivo y se sincronizará después.|Sem conexão. Seu progresso está seguro neste aparelho e será sincronizado depois.|Hors ligne. Votre progression est conservée sur cet appareil et sera synchronisée plus tard.|オフラインです。進行状況はこの端末に保存され、後で同期されます。|当前离线。进度已保存在本设备，稍后会同步。
Di sini progres hanya tersimpan di perangkat ini.|Here, progress is saved on this device only.|Di sini, kemajuan disimpan pada peranti ini sahaja.|Aquí el progreso solo se guarda en este dispositivo.|Aqui o progresso fica salvo só neste aparelho.|Ici, la progression est enregistrée sur cet appareil uniquement.|ここでは進行状況はこの端末にのみ保存されます。|在这里，进度仅保存在本设备上。
Balapan|Races|Perlumbaan|Carreras|Corridas|Courses|レース|比赛
Menang|Wins|Menang|Victorias|Vitórias|Victoires|勝利|胜场
Gelar|Title|Gelaran|Título|Título|Titre|称号|称号
Kode akun|Account code|Kod akaun|Código de cuenta|Código da conta|Code du compte|アカウントコード|账号代码
Pakai kode ini untuk membuka akunmu di perangkat lain. Siapa pun yang punya kodenya bisa masuk, jadi jangan dibagikan.|Use this code to open your account on another device. Anyone with the code can get in, so don't share it.|Guna kod ini untuk membuka akaun anda pada peranti lain. Sesiapa yang ada kod ini boleh masuk, jadi jangan kongsikan.|Usa este código para abrir tu cuenta en otro dispositivo. Quien lo tenga puede entrar, así que no lo compartas.|Use este código para abrir sua conta em outro aparelho. Quem tiver o código consegue entrar, então não compartilhe.|Utilisez ce code pour ouvrir votre compte sur un autre appareil. Toute personne qui l'a peut entrer : ne le partagez pas.|別の端末でアカウントを開くときに使うコードです。知っている人は誰でも入れるので、共有しないでください。|在其他设备上用此代码打开你的账号。任何拥有代码的人都能登录，请勿分享。
Lihat kode|Show code|Lihat kod|Ver código|Ver código|Voir le code|コードを表示|显示代码
Sembunyikan|Hide|Sembunyikan|Ocultar|Ocultar|Masquer|隠す|隐藏
Salin kode|Copy code|Salin kod|Copiar código|Copiar código|Copier le code|コードをコピー|复制代码
Batal|Cancel|Batal|Cancelar|Cancelar|Annuler|キャンセル|取消
Punya akun di perangkat lain?|Have an account on another device?|Ada akaun pada peranti lain?|¿Tienes una cuenta en otro dispositivo?|Tem uma conta em outro aparelho?|Un compte sur un autre appareil ?|別の端末にアカウントがありますか？|在其他设备上有账号？
Masuk|Sign in|Masuk|Entrar|Entrar|Se connecter|ログイン|登录
Ganti kode|Change code|Tukar kod|Cambiar código|Trocar código|Changer le code|コードを変更|更换代码
Keluar|Sign out|Keluar|Salir|Sair|Se déconnecter|ログアウト|退出登录
Hapus akun|Delete account|Padam akaun|Eliminar cuenta|Excluir conta|Supprimer le compte|アカウントを削除|删除账号
Kode tersalin. Simpan di tempat aman.|Code copied. Keep it somewhere safe.|Kod disalin. Simpan di tempat selamat.|Código copiado. Guárdalo en un lugar seguro.|Código copiado. Guarde em um lugar seguro.|Code copié. Gardez-le en lieu sûr.|コピーしました。安全な場所に保管してください。|代码已复制，请妥善保管。
Belum bisa menyalin. Catat kodenya dari layar.|Couldn't copy. Write the code down from the screen.|Tidak dapat menyalin. Catat kod daripada skrin.|No se pudo copiar. Anota el código de la pantalla.|Não foi possível copiar. Anote o código da tela.|Copie impossible. Notez le code affiché.|コピーできません。画面のコードを書き留めてください。|无法复制，请抄下屏幕上的代码。
Kode akun ada 16 huruf dan angka.|An account code has 16 letters and numbers.|Kod akaun ada 16 huruf dan nombor.|El código tiene 16 letras y números.|O código tem 16 letras e números.|Le code comporte 16 lettres et chiffres.|アカウントコードは英数字16文字です。|账号代码为16位字母和数字。
Kamu sudah memakai akun ini.|You're already using this account.|Anda sudah menggunakan akaun ini.|Ya estás usando esta cuenta.|Você já está usando esta conta.|Vous utilisez déjà ce compte.|すでにこのアカウントを使用中です。|你已在使用此账号。
Berhasil masuk.|Signed in.|Berjaya masuk.|Sesión iniciada.|Login feito.|Connexion réussie.|ログインしました。|登录成功。
Kode itu tidak ditemukan. Cek lagi hurufnya.|That code wasn't found. Check the letters.|Kod itu tidak ditemui. Semak semula hurufnya.|No se encontró ese código. Revisa las letras.|Código não encontrado. Confira as letras.|Code introuvable. Vérifiez les lettres.|コードが見つかりません。文字を確認してください。|未找到该代码，请检查字母。
Terlalu sering mencoba. Tunggu sebentar.|Too many tries. Wait a moment.|Terlalu kerap mencuba. Tunggu sebentar.|Demasiados intentos. Espera un momento.|Tentativas demais. Espere um momento.|Trop d'essais. Patientez un instant.|試行回数が多すぎます。少しお待ちください。|尝试过于频繁，请稍候。
Belum bisa tersambung. Coba lagi sebentar.|Can't connect. Try again in a moment.|Belum dapat disambung. Cuba lagi sebentar.|No se puede conectar. Inténtalo en un momento.|Não foi possível conectar. Tente de novo em instantes.|Connexion impossible. Réessayez dans un instant.|接続できません。少し待ってからお試しください。|无法连接，请稍后再试。
Perangkat ini akan pindah ke akun itu. Catat dulu kode akunmu yang sekarang di atas, supaya bisa kembali.|This device will switch to that account. First write down your current code above, so you can come back.|Peranti ini akan bertukar ke akaun itu. Catat dahulu kod akaun anda sekarang di atas supaya boleh kembali.|Este dispositivo pasará a esa cuenta. Antes anota tu código actual de arriba para poder volver.|Este aparelho vai mudar para aquela conta. Antes, anote seu código atual acima para poder voltar.|Cet appareil passera à ce compte. Notez d'abord votre code actuel ci-dessus pour pouvoir revenir.|この端末はそのアカウントに切り替わります。戻れるように、上の現在のコードを先に控えてください。|本设备将切换到该账号。请先记下上方的当前代码，以便以后返回。
Masuk ke akun itu|Switch to that account|Masuk ke akaun itu|Pasar a esa cuenta|Mudar para aquela conta|Passer à ce compte|切り替える|切换到该账号
Perangkat ini akan mulai lagi sebagai tamu baru. Catat dulu kode akunmu di atas, supaya bisa kembali.|This device will start over as a new guest. First write down your code above, so you can come back.|Peranti ini akan bermula semula sebagai tetamu baharu. Catat dahulu kod anda di atas supaya boleh kembali.|Este dispositivo empezará de nuevo como invitado. Antes anota tu código de arriba para poder volver.|Este aparelho vai recomeçar como convidado. Antes, anote seu código acima para poder voltar.|Cet appareil repartira comme nouvel invité. Notez d'abord votre code ci-dessus pour pouvoir revenir.|この端末は新しいゲストとして始まります。戻れるように、上のコードを先に控えてください。|本设备将以新访客身份重新开始。请先记下上方代码，以便以后返回。
Mulai sebagai tamu baru|Start as a new guest|Mula sebagai tetamu baharu|Empezar como invitado|Começar como convidado|Repartir en invité|新しいゲストで始める|以新访客开始
Kode lama tidak bisa dipakai lagi, dan perangkat lain harus masuk ulang.|The old code will stop working, and other devices must sign in again.|Kod lama tidak boleh digunakan lagi, dan peranti lain perlu masuk semula.|El código anterior dejará de funcionar y los otros dispositivos deberán entrar de nuevo.|O código antigo deixará de funcionar e os outros aparelhos terão de entrar de novo.|L'ancien code ne marchera plus et les autres appareils devront se reconnecter.|古いコードは使えなくなり、他の端末は再ログインが必要です。|旧代码将失效，其他设备需要重新登录。
Kode baru sudah aktif. Catat, ya.|The new code is active. Write it down.|Kod baharu sudah aktif. Sila catat.|El nuevo código está activo. Anótalo.|O novo código está ativo. Anote.|Le nouveau code est actif. Notez-le.|新しいコードが有効になりました。控えてください。|新代码已生效，请记下来。
Akun, progres, dan peringkatmu dihapus selamanya. Ini tidak bisa dibatalkan.|Your account, progress and rankings will be deleted forever. This can't be undone.|Akaun, kemajuan dan kedudukan anda akan dipadam selamanya. Ini tidak boleh dibatalkan.|Tu cuenta, progreso y puestos se eliminarán para siempre. No se puede deshacer.|Sua conta, progresso e posições serão excluídos para sempre. Não dá para desfazer.|Votre compte, votre progression et vos classements seront supprimés définitivement.|アカウント、進行状況、順位は完全に削除されます。元に戻せません。|你的账号、进度和排名将被永久删除，且无法撤销。
Hapus selamanya|Delete forever|Padam selamanya|Eliminar para siempre|Excluir para sempre|Supprimer définitivement|完全に削除|永久删除
Akun sudah dihapus. Sekarang kamu tamu baru.|Account deleted. You're now a new guest.|Akaun telah dipadam. Anda kini tetamu baharu.|Cuenta eliminada. Ahora eres un nuevo invitado.|Conta excluída. Agora você é um novo convidado.|Compte supprimé. Vous êtes maintenant un nouvel invité.|アカウントを削除しました。新しいゲストになりました。|账号已删除，你现在是新访客。
Progres tersimpan otomatis di akun tamu. Buka Akun untuk melihat kodenya.|Progress is saved to a guest account automatically. Open Account to see its code.|Kemajuan disimpan secara automatik dalam akaun tetamu. Buka Akaun untuk melihat kodnya.|El progreso se guarda solo en una cuenta de invitado. Abre Cuenta para ver su código.|O progresso é salvo sozinho em uma conta de convidado. Abra Conta para ver o código.|La progression est enregistrée automatiquement sur un compte invité. Ouvrez Compte pour voir son code.|進行状況はゲストアカウントに自動保存されます。コードはアカウント画面で確認できます。|进度会自动保存到访客账号。打开“账号”可查看代码。
Ombak Naga|Dragon Wave|Ombak Naga|Ola del dragón|Onda do dragão|Vague du dragon|龍の大波|龙之巨浪
Harimau Menghadang|Tiger Block|Harimau Menghadang|Tigre al acecho|Tigre no caminho|Le tigre barre la route|立ちはだかる虎|猛虎拦路
Rahang Buayo|Croc Jaws|Rahang Buaya|Fauces del cocodrilo|Mandíbula do crocodilo|Mâchoires du crocodile|ワニの大あご|鳄鱼巨口
Lewati celahnya, atau ngebut untuk memecahnya|Go through the gap, or sprint to break the wave|Lalu celahnya, atau pecut untuk memecahkannya|Pasa por el hueco o esprinta para romper la ola|Passe pela abertura ou acelere para quebrar a onda|Passe par la brèche, ou sprinte pour briser la vague|すき間を通るか、ダッシュで波をくだこう|穿过缺口，或冲刺把浪撞碎
Satu orang ngebut memecah ombak, yang lain ikut di belakangnya|One boat sprints to break the wave, the rest follow behind|Seorang pecut memecah ombak, yang lain ikut di belakang|Uno esprinta y rompe la ola, los demás lo siguen|Um acelera e quebra a onda, os outros vêm atrás|L'un sprinte pour briser la vague, les autres suivent|一人がダッシュで波をくだき、ほかは後ろに続こう|一人冲刺破浪，其他人跟在后面
Belok tajam ke satu sisi sampai dia terkecoh|Swerve hard to one side until it is fooled|Belok tajam ke satu sisi sampai dia terpedaya|Gira fuerte a un lado hasta engañarlo|Vire forte para um lado até enganá-lo|Braque d'un côté jusqu'à le tromper|片側へ大きく曲がって虎をだまそう|向一侧急转，把它骗过去
Yang dihadang memancing ke satu sisi, temannya lewat di sisi lain|The blocked boat lures it to one side, a teammate passes on the other|Yang dihadang memancing ke satu sisi, rakan lalu di sisi lain|El bloqueado lo atrae a un lado y un compañero pasa por el otro|Quem está bloqueado atrai o tigre e o colega passa pelo outro lado|Le bateau bloqué l'attire d'un côté, un équipier passe de l'autre|止められた船が片側へ誘い、仲間が反対側を抜けよう|被拦的船把它引到一边，队友从另一边过去
Keluar dari lingkaran sebelum mulutnya menutup|Get out of the ring before the jaws shut|Keluar dari bulatan sebelum mulutnya tertutup|Sal del círculo antes de que se cierren las fauces|Saia do círculo antes que a boca se feche|Sors du cercle avant que la mâchoire se referme|口が閉じる前に輪の外へ出よう|在巨口合上前离开圆圈
Keluar dari lingkaran. Yang tergigit, dekati untuk menolong|Get out of the ring. Go near a bitten teammate to free them|Keluar dari bulatan. Dekati rakan yang digigit untuk menolong|Sal del círculo. Acércate a quien fue mordido para liberarlo|Saia do círculo. Chegue perto de quem foi mordido para ajudar|Sors du cercle. Approche un équipier mordu pour le libérer|輪の外へ。かまれた仲間には近づいて助けよう|离开圆圈。靠近被咬的队友救他
Kena ombak!|Hit by the wave!|Terkena ombak!|¡Te dio la ola!|Pego pela onda!|Pris par la vague !|波をかぶった！|被浪打中！
Ombaknya pecah!|Wave broken!|Ombaknya pecah!|¡Ola rota!|Onda quebrada!|Vague brisée !|波をくだいた！|巨浪碎了！
Lolos lewat celah!|Through the gap!|Lepas melalui celah!|¡Por el hueco!|Passou pela abertura!|Par la brèche !|すき間を抜けた！|穿过缺口！
Harimaunya terkecoh!|You fooled the tiger!|Harimau terpedaya!|¡Engañaste al tigre!|Você enganou o tigre!|Tigre trompé !|虎をだました！|骗过了老虎！
{n} melambat|{n} slows down|{n} menjadi perlahan|{n} pierde velocidad|{n} perde velocidade|{n} ralentit|{n}が減速|{n}减速了
{n} memecah ombak!|{n} broke the wave!|{n} memecahkan ombak!|¡{n} rompió la ola!|{n} quebrou a onda!|{n} a brisé la vague !|{n}が波をくだいた！|{n}撞碎了巨浪！
{n} mengecoh harimaunya!|{n} fooled the tiger!|{n} memperdaya harimau!|¡{n} engañó al tigre!|{n} enganou o tigre!|{n} a trompé le tigre !|{n}が虎をだました！|{n}骗过了老虎！
Tergigit!|Bitten!|Digigit!|¡Mordido!|Mordido!|Mordu !|かまれた！|被咬住了！
Tahan, temanmu bisa menolong|Hold on, a teammate can free you|Tahan, rakanmu boleh menolong|Aguanta, un compañero puede liberarte|Aguente, um colega pode soltar você|Tiens bon, un équipier peut te libérer|がまん、仲間が助けてくれる|坚持住，队友能救你
Tahan ngebut supaya cepat lepas|Hold sprint to break free faster|Tahan pecut supaya cepat lepas|Mantén el sprint para soltarte antes|Segure a arrancada para se soltar mais rápido|Maintiens le sprint pour te libérer plus vite|ダッシュ長押しで早く抜け出そう|按住冲刺更快挣脱
Berhasil menghindar!|Dodged!|Berjaya mengelak!|¡Esquivado!|Desviou!|Esquivé !|よけた！|躲开了！
Lepas!|You're free!|Terlepas!|¡Libre!|Solto!|Libre !|抜け出した！|挣脱了！
Tantangan harian|Daily challenge|Cabaran harian|Desafío diario|Desafio diário|Défi du jour|デイリーチャレンジ|每日挑战
Dunia|World|Dunia|Mundo|Mundo|Monde|世界|世界
Kodemu:|Your code:|Kod anda:|Tu código:|Seu código:|Ton code :|あなたのコード：|你的码：
Salin undangan|Copy invite|Salin jemputan|Copiar invitación|Copiar convite|Copier l'invitation|招待をコピー|复制邀请
Tambah teman|Add a friend|Tambah rakan|Añadir amigo|Adicionar amigo|Ajouter un ami|フレンドを追加|添加好友
Kode teman|Friend code|Kod rakan|Código de amigo|Código de amigo|Code ami|フレンドコード|好友码
Tambah|Add|Tambah|Añadir|Adicionar|Ajouter|追加|添加
Pilih lawan|Choose a rival|Pilih lawan|Elige rival|Escolha o rival|Choisis ton rival|相手を選ぶ|选择对手
Sungainya sama untuk semua orang, dan ganti tiap hari. Semua perahu sama kuat.|Everyone gets the same river, and it changes every day. All boats are equally strong.|Sungainya sama untuk semua orang dan bertukar setiap hari. Semua perahu sama kuat.|El río es el mismo para todos y cambia cada día. Todas las barcas son igual de fuertes.|O rio é o mesmo para todos e muda todo dia. Todos os barcos têm a mesma força.|La rivière est la même pour tous et change chaque jour. Tous les bateaux se valent.|川は全員同じで、毎日変わります。船の強さはみんな同じです。|所有人的河道相同，每天更换。所有船实力一样。
Pilih bayangan yang mau dilawan: pelatih, rekormu sendiri, atau rekor teman.|Pick a ghost to race: the coach, your own best, or a friend's best.|Pilih bayang yang mahu dilawan: jurulatih, rekod sendiri atau rekod rakan.|Elige un fantasma: el entrenador, tu mejor marca o la de un amigo.|Escolha um fantasma: o treinador, seu recorde ou o de um amigo.|Choisis un fantôme : l'entraîneur, ton record ou celui d'un ami.|対戦するゴーストを選びましょう。コーチ、自分の記録、フレンドの記録。|选择要挑战的幽灵：教练、自己的纪录或好友的纪录。
Siang cerah|Clear day|Siang cerah|Día despejado|Dia claro|Journée claire|晴れた昼|晴朗白天
Pagi berembun|Misty morning|Pagi berembun|Mañana con niebla|Manhã com neblina|Matin brumeux|霧の朝|晨雾
Senja|Dusk|Senja|Atardecer|Entardecer|Crépuscule|夕暮れ|黄昏
Mendung dan hujan|Overcast and rainy|Mendung dan hujan|Nublado y lluvioso|Nublado e chuvoso|Couvert et pluvieux|くもりと雨|阴雨
Malam berlampion|Lantern night|Malam bertanglung|Noche de farolillos|Noite de lanternas|Nuit des lampions|灯籠の夜|灯笼之夜
Ganti dalam {n} jam|Changes in {n} h|Bertukar dalam {n} jam|Cambia en {n} h|Muda em {n} h|Change dans {n} h|あと{n}時間で更新|{n}小时后更换
Ganti dalam {n} menit|Changes in {n} min|Bertukar dalam {n} minit|Cambia en {n} min|Muda em {n} min|Change dans {n} min|あと{n}分で更新|{n}分钟后更换
{a} sampai {b}|{a} to {b}|{a} ke {b}|De {a} a {b}|De {a} a {b}|De {a} à {b}|{a}から{b}まで|{a}到{b}
Semua perahu sama kuat|All boats equal|Semua perahu sama kuat|Barcas igualadas|Barcos iguais|Bateaux à égalité|船の強さは同じ|船只实力相同
perunggu|bronze|gangsa|bronce|bronze|bronze|ブロンズ|铜牌
emas|gold|emas|oro|ouro|or|ゴールド|金牌
perak|silver|perak|plata|prata|argent|シルバー|银牌
Sudah {n} hari berturut-turut. Medali lebih tinggi masih menambah koin.|{n} days in a row. A better medal still earns more coins.|Sudah {n} hari berturut-turut. Pingat lebih tinggi masih menambah syiling.|{n} días seguidos. Una medalla mejor aún da más monedas.|{n} dias seguidos. Uma medalha melhor ainda rende moedas.|{n} jours d'affilée. Une meilleure médaille rapporte encore des pièces.|{n}日連続。上のメダルを取るとコインが増えます。|已连续{n}天。更高的奖牌还能获得金币。
Runtun {n} hari. Selesaikan hari ini: {k}.|{n}-day streak. Finish today: {k}.|Rentetan {n} hari. Selesaikan hari ini: {k}.|Racha de {n} días. Termina hoy: {k}.|Sequência de {n} dias. Termine hoje: {k}.|Série de {n} jours. Termine aujourd'hui : {k}.|{n}日連続中。今日も完走で{k}。|连续{n}天。今天完赛：{k}。
Selesaikan hari ini: {k}. Main tiap hari, hadiahnya naik.|Finish today: {k}. Play every day and the reward grows.|Selesaikan hari ini: {k}. Main setiap hari, ganjarannya naik.|Termina hoy: {k}. Juega a diario y el premio sube.|Termine hoje: {k}. Jogue todo dia e o prêmio aumenta.|Termine aujourd'hui : {k}. Joue chaque jour, la récompense augmente.|今日の完走で{k}。毎日遊ぶとごほうびが増えます。|今天完赛：{k}。每天玩，奖励会增加。
Bayangan pelatih|Coach's ghost|Bayang jurulatih|Fantasma del entrenador|Fantasma do treinador|Fantôme de l'entraîneur|コーチのゴースト|教练幽灵
Pengemudi otomatis|Computer helm|Jurumudi automatik|Timonel automático|Timoneiro automático|Barreur automatique|自動操縦|自动舵手
Rekormu hari ini|Your best today|Rekod anda hari ini|Tu mejor hoy|Seu melhor hoje|Ton record du jour|今日の自己ベスト|你今天的最佳
Lawanmu|Your rival|Lawan anda|Tu rival|Seu rival|Ton rival|対戦相手|你的对手
Hapus|Remove|Buang|Quitar|Remover|Retirer|削除|删除
Hapus {n} dari daftar teman|Remove {n} from friends|Buang {n} daripada senarai rakan|Quitar a {n} de amigos|Remover {n} dos amigos|Retirer {n} des amis|{n}をフレンドから削除|从好友中删除{n}
Belum main hari ini|Not played today|Belum main hari ini|Aún no jugó hoy|Ainda não jogou hoje|Pas encore joué aujourd'hui|今日はまだ|今天还没玩
{n} pemain sudah ikut hari ini. Ketuk nama untuk melawan bayangannya.|{n} players today. Tap a name to race their ghost.|{n} pemain sudah ikut hari ini. Ketik nama untuk melawan bayangnya.|{n} jugadores hoy. Toca un nombre para correr contra su fantasma.|{n} jogadores hoje. Toque num nome para correr contra o fantasma.|{n} joueurs aujourd'hui. Touche un nom pour affronter son fantôme.|今日の参加者は{n}人。名前をタップするとゴーストと対戦。|今天有{n}名玩家。点名字即可挑战其幽灵。
Kirim kodemu ke teman, atau masukkan kode mereka di atas.|Send your code to a friend, or enter theirs above.|Hantar kod anda kepada rakan, atau masukkan kod mereka di atas.|Envía tu código a un amigo o escribe el suyo arriba.|Envie seu código a um amigo ou digite o dele acima.|Envoie ton code à un ami, ou saisis le sien ci-dessus.|コードを送るか、上にフレンドのコードを入力してください。|把你的码发给好友，或在上面输入他们的码。
Papan hari ini belum bisa dibuka. Kamu tetap bisa main.|Today's board isn't available. You can still race.|Papan hari ini belum boleh dibuka. Anda tetap boleh main.|La tabla de hoy no está disponible. Aún puedes correr.|A tabela de hoje não abriu. Você ainda pode correr.|Le classement du jour est indisponible. Tu peux quand même jouer.|今日のランキングは開けませんが、レースはできます。|今天的排行榜暂时打不开，但仍可比赛。
Rekormu|Your best|Rekod anda|Tu récord|Seu recorde|Ton record|自己ベスト|你的纪录
Pelatih|Coach|Jurulatih|Entrenador|Treinador|Entraîneur|コーチ|教练
Kode teman ada 8 huruf dan angka.|Friend codes have 8 letters and numbers.|Kod rakan ada 8 huruf dan nombor.|El código de amigo tiene 8 letras y números.|O código de amigo tem 8 letras e números.|Un code ami compte 8 lettres et chiffres.|フレンドコードは英数字8文字です。|好友码是8位字母和数字。
Itu kodemu sendiri.|That's your own code.|Itu kod anda sendiri.|Ese es tu propio código.|Esse é o seu próprio código.|C'est ton propre code.|それは自分のコードです。|那是你自己的码。
Sudah ada di daftar temanmu.|Already in your friends.|Sudah ada dalam senarai rakan.|Ya está entre tus amigos.|Já está nos seus amigos.|Déjà dans tes amis.|すでに登録済みです。|已经在好友列表中。
{n} masuk daftar temanmu.|{n} is now your friend.|{n} masuk senarai rakan anda.|{n} ya es tu amigo.|{n} agora é seu amigo.|{n} est maintenant ton ami.|{n}をフレンドに追加しました。|已添加{n}为好友。
Lawan bayanganku di Pacu Jalur: Riverbound! {l}|Race my ghost in Pacu Jalur: Riverbound! {l}|Lawan bayang saya dalam Pacu Jalur: Riverbound! {l}|¡Corre contra mi fantasma en Pacu Jalur: Riverbound! {l}|Corra contra meu fantasma no Pacu Jalur: Riverbound! {l}|Affronte mon fantôme dans Pacu Jalur: Riverbound ! {l}|Pacu Jalur: Riverboundで私のゴーストと勝負！ {l}|来Pacu Jalur: Riverbound挑战我的幽灵！{l}
Tekan Tambah untuk menyimpan teman ini.|Press Add to save this friend.|Tekan Tambah untuk menyimpan rakan ini.|Pulsa Añadir para guardar a este amigo.|Toque em Adicionar para salvar este amigo.|Appuie sur Ajouter pour garder cet ami.|「追加」を押すと保存されます。|按"添加"保存这位好友。
Lawan bayangan {n}|Racing {n}'s ghost|Lawan bayang {n}|Contra el fantasma: {n}|Contra o fantasma: {n}|Contre le fantôme : {n}|ゴースト：{n}|对战幽灵：{n}
{n} detik|{n} s|{n} saat|{n} s|{n} s|{n} s|{n}秒|{n}秒
Sampai finis!|Finished!|Sampai penamat!|¡En la meta!|Chegou!|Arrivée !|ゴール！|到达终点！
Medali perunggu!|Bronze medal!|Pingat gangsa!|¡Medalla de bronce!|Medalha de bronze!|Médaille de bronze !|ブロンズメダル！|铜牌！
Medali perak!|Silver medal!|Pingat perak!|¡Medalla de plata!|Medalha de prata!|Médaille d'argent !|シルバーメダル！|银牌！
Medali emas!|Gold medal!|Pingat emas!|¡Medalla de oro!|Medalha de ouro!|Médaille d'or !|ゴールドメダル！|金牌！
{d} lebih cepat dari {n}|{d} faster than {n}|{d} lebih pantas daripada {n}|{d} más rápido que {n}|{d} mais rápido que {n}|{d} plus vite que {n}|{n}より{d}速い|比{n}快{d}
{d} di belakang {n}|{d} behind {n}|{d} di belakang {n}|{d} detrás de {n}|{d} atrás de {n}|{d} derrière {n}|{n}まであと{d}|落后{n} {d}
Kurang {d} lagi untuk {m}|{d} away from {m}|Kurang {d} lagi untuk {m}|A {d} de {m}|A {d} de {m}|À {d} de : {m}|{m}まであと{d}|距离{m}还差{d}
tantangan hari ini {n}|daily {n}|cabaran hari ini {n}|diario {n}|diário {n}|défi du jour {n}|デイリー{n}|每日挑战{n}
runtun {n}|streak {n}|rentetan {n}|racha {n}|sequência {n}|série {n}|連続{n}|连续{n}
medali {n}|medal {n}|pingat {n}|medalla {n}|medalha {n}|médaille {n}|メダル{n}|奖牌{n}
Coba lagi|Try again|Cuba lagi|Otra vez|De novo|Réessayer|もう一度|再试一次
peringkat {n} dari {m}|rank {n} of {m}|kedudukan {n} daripada {m}|puesto {n} de {m}|posição {n} de {m}|{n}e sur {m}|{m}人中{n}位|第{n}名，共{m}人
Temanmu|Friends|Rakan anda|Amigos|Amigos|Amis|フレンド|好友
Tiap orang satu peran, dua sampai empat orang|One role each, two to four players|Seorang satu peranan, dua hingga empat orang|Un rol por persona, de dos a cuatro jugadores|Um papel para cada um, de dois a quatro jogadores|Un rôle chacun, de deux à quatre joueurs|一人ひと役、2〜4人|每人一个角色，两到四人
Berpasangan|In pairs|Berpasangan|En parejas|Em duplas|En duo|ペア|双人搭档
Air di perahu|Water aboard|Air dalam perahu|Agua a bordo|Água a bordo|Eau à bord|船内の水|船内积水
Serempak!|Together!|Serentak!|¡A la vez!|Juntos!|Ensemble !|いっせいに！|一起！
Belok dan ngebut|Steer and sprint|Belok dan pecut|Girar y esprintar|Virar e acelerar|Diriger et sprinter|舵とダッシュ|转向和冲刺
Anak Pacu|Rower|Pendayung|Remero|Remador|Rameur|漕ぎ手|桨手
Mendayung ikut irama|Row to the beat|Mendayung ikut rentak|Remar al ritmo|Remar no ritmo|Ramer en rythme|リズムで漕ぐ|跟着节奏划桨
Tukang Tari|Dancer|Penari|Bailarín|Dançarino|Danseur|踊り手|舞者
Joget, jangan sampai kecebur|Dance, don't fall in|Menari, jangan jatuh|Bailar sin caerse|Dançar sem cair|Danser sans tomber|落ちないように踊る|跳舞，别落水
Timbo Ruang|Bailer|Penimba|Achicador|Esgotador|Écopeur|水かき役|舀水手
Menimba air dan memukul gendang|Bail water and drum|Menimba air dan memukul gendang|Achicar agua y tocar el tambor|Tirar água e tocar tambor|Écoper et battre le tambour|水をかき出し太鼓を打つ|舀水和打鼓
Timba|Bail|Timba|Achicar|Tirar|Écoper|くみ出す|舀水
Gendang|Drum|Gendang|Tambor|Tambor|Tambour|太鼓|打鼓
Tahan layar untuk joget. Lepas sebelum olengnya penuh|Hold the screen to dance. Let go before the wobble fills up|Tahan skrin untuk joget. Lepas sebelum oleng penuh|Mantén pulsada la pantalla para bailar. Suelta antes de que se llene el balanceo|Segure a tela para dançar. Solte antes que o balanço encha|Maintiens l'écran pour danser. Relâche avant que le roulis soit plein|画面長押しで踊る。ゆれが満タンになる前に離す|按住屏幕跳舞，摇晃满格前松开
Ketuk layar. Ada air: ditimba. Kering: pukul gendang ikut irama|Tap the screen. Water aboard: bail. Dry: drum to the beat|Ketik skrin. Ada air: timba. Kering: pukul gendang ikut rentak|Toca la pantalla. Con agua: achica. En seco: tambor al ritmo|Toque na tela. Com água: tire. Seco: tambor no ritmo|Touche l'écran. De l'eau : écope. À sec : tambour en rythme|画面をタップ。水があればくみ出し、なければリズムで太鼓|点击屏幕。有水就舀，没水就跟节奏打鼓
Tahan Spasi untuk joget. Lepas sebelum olengnya penuh|Hold Space to dance. Let go before the wobble fills up|Tahan Space untuk joget. Lepas sebelum oleng penuh|Mantén Espacio para bailar. Suelta antes de que se llene el balanceo|Segure Espaço para dançar. Solte antes que o balanço encha|Maintiens Espace pour danser. Relâche avant que le roulis soit plein|スペース長押しで踊る。ゆれが満タンになる前に離す|按住空格跳舞，摇晃满格前松开
Ketuk Spasi. Ada air: ditimba. Kering: pukul gendang ikut irama|Tap Space. Water aboard: bail. Dry: drum to the beat|Ketik Space. Ada air: timba. Kering: pukul gendang ikut rentak|Pulsa Espacio. Con agua: achica. En seco: tambor al ritmo|Aperte Espaço. Com água: tire. Seco: tambor no ritmo|Appuie sur Espace. De l'eau : écope. À sec : tambour en rythme|スペースを押す。水があればくみ出し、なければリズムで太鼓|按空格。有水就舀，没水就跟节奏打鼓
Semua kompak, perahu melesat|Everyone in sync, the boat flies|Semua kompak, perahu melesat|Todos a una, la barca vuela|Todos em sintonia, o barco voa|Tous ensemble, le bateau s'envole|全員そろって船が加速|全员同步，船飞起来了
{n} dari {m} serempak|{n} of {m} in sync|{n} daripada {m} serentak|{n} de {m} a la vez|{n} de {m} juntos|{n} sur {m} ensemble|{m}人中{n}人そろった|{m}人中{n}人同步
Kamu {p}|You: {p}|Anda {p}|Tu rol: {p}|Seu papel: {p}|Ton rôle : {p}|あなたは{p}|你是{p}
{n} kembali|{n} is back|{n} kembali|{n} ha vuelto|{n} voltou|{n} est de retour|{n}が戻った|{n}回来了
{p} jalan otomatis|{p} is automatic now|{p} kini automatik|{p} ahora es automático|{p} agora é automático|{p} passe en automatique|{p}は自動になりました|{p}改为自动
Joget terlama|Longest dance|Joget terlama|Baile más largo|Dança mais longa|Plus longue danse|最長ダンス|最长舞蹈
Kayuh|Row|Kayuh|Remar|Remar|Ramer|漕ぐ|划桨
Andilmu: {j} {v}.|Your part: {j} {v}.|Sumbangan anda: {j} {v}.|Tu aporte: {j} {v}.|Sua parte: {j} {v}.|Ta contribution : {j} {v}.|あなたの貢献：{j} {v}。|你的贡献：{j} {v}。
Seribu Lampion|Thousand Lanterns|Seribu Tanglung|Mil Farolillos|Mil Lanternas|Mille Lanternes|千のちょうちん|千灯齐放
Harimau Cindaku|Cindaku Tiger|Harimau Cindaku|Tigre Cindaku|Tigre Cindaku|Tigre Cindaku|チンダクの虎|灵虎辛达古
Buayo Putih|White Crocodile|Buaya Putih|Cocodrilo Blanco|Crocodilo Branco|Crocodile Blanc|白ワニ|白鳄
Elang Kuantan|Kuantan Eagle|Helang Kuantan|Águila de Kuantan|Águia de Kuantan|Aigle de Kuantan|クアンタンの鷲|关丹神鹰
Halilintar|Thunderbolt|Halilintar|Relámpago|Relâmpago|Foudre|いかずち|雷霆
Naga Sati|Sacred Dragon|Naga Sakti|Dragón Sagrado|Dragão Sagrado|Dragon Sacré|聖なる竜|圣龙
Tenaga penuh, dan perisai yang menahan tabrakan|Full energy, plus a shield that blocks crashes|Tenaga penuh, dan perisai yang menahan perlanggaran|Energía llena y un escudo que frena choques|Energia cheia e um escudo contra batidas|Énergie pleine, et un bouclier contre les chocs|力が全回復し、衝突を防ぐ盾がつく|体力全满，并获得抵挡碰撞的护盾
Membuka jalan dan menghancurkan rintangan di depan|Clears the way and smashes obstacles ahead|Membuka laluan dan memusnahkan halangan di hadapan|Abre paso y destroza los obstáculos|Abre caminho e destrói os obstáculos à frente|Ouvre la voie et brise les obstacles|道を開き、前の障害物を打ち砕く|开路并击碎前方障碍
Menyeret perahu lawan, lalu mendorong perahumu|Drags rival boats back, then pushes yours|Mengheret perahu lawan, lalu menolak perahu anda|Frena a los rivales y empuja tu bote|Puxa os rivais para trás e empurra seu barco|Retient les rivaux, puis pousse ta pirogue|相手の舟を引き戻し、自分の舟を押す|拖住对手的船，再推你一把
Mengangkat perahu terbang di atas semua rintangan|Lifts your boat over every obstacle|Mengangkat perahu terbang melepasi semua halangan|Levanta tu bote sobre todos los obstáculos|Ergue seu barco acima de todos os obstáculos|Soulève ta pirogue au-dessus des obstacles|舟をつかんで、すべての障害物の上を飛ぶ|抓起船只飞越所有障碍
Menyambar lawan, dan ngebut tanpa menghabiskan tenaga|Strikes rivals, and lets you sprint without using energy|Menyambar lawan, dan memecut tanpa guna tenaga|Golpea a los rivales y te deja acelerar sin gastar energía|Atinge os rivais e deixa você acelerar sem gastar energia|Frappe les rivaux et permet de sprinter sans effort|相手を打ち、力を使わずに全力でこげる|劈中对手，冲刺不消耗体力
Membelah sungai dengan laju paling tinggi|Splits the river at the highest speed|Membelah sungai dengan kelajuan tertinggi|Parte el río a la máxima velocidad|Corta o rio na maior velocidade|Fend la rivière à la vitesse maximale|最高の速さで川を切り裂く|以最高速度劈开河面
Biasa|Common|Biasa|Común|Comum|Commun|ふつう|普通
Langka|Rare|Jarang Ditemui|Raro|Raro|Rare|レア|稀有
Sakti|Mythic|Sakti|Mítico|Mítico|Mythique|神秘|神圣
Asli|Original|Asal|Original|Original|D'origine|オリジナル|原版
Lampion Giok|Jade Lanterns|Tanglung Jed|Farolillos de Jade|Lanternas de Jade|Lanternes de Jade|翡翠のちょうちん|翡翠灯笼
Lampion Mawar|Rose Lanterns|Tanglung Mawar|Farolillos Rosa|Lanternas Rosa|Lanternes Roses|バラのちょうちん|玫瑰灯笼
Harimau Putih|White Tiger|Harimau Putih|Tigre Blanco|Tigre Branco|Tigre Blanc|白虎|白虎
Harimau Malam|Night Tiger|Harimau Malam|Tigre Nocturno|Tigre Noturno|Tigre de Nuit|夜の虎|夜虎
Buayo Emas|Golden Crocodile|Buaya Emas|Cocodrilo Dorado|Crocodilo Dourado|Crocodile d'Or|黄金のワニ|金鳄
Buayo Rawa|Swamp Crocodile|Buaya Paya|Cocodrilo del Pantano|Crocodilo do Pântano|Crocodile des Marais|沼のワニ|沼泽鳄
Elang Salju|Snow Eagle|Helang Salji|Águila de Nieve|Águia da Neve|Aigle des Neiges|雪の鷲|雪鹰
Elang Api|Fire Eagle|Helang Api|Águila de Fuego|Águia de Fogo|Aigle de Feu|炎の鷲|火鹰
Petir Merah|Red Lightning|Petir Merah|Rayo Rojo|Raio Vermelho|Éclair Rouge|赤い稲妻|赤色闪电
Petir Emas|Golden Lightning|Petir Emas|Rayo Dorado|Raio Dourado|Éclair d'Or|黄金の稲妻|金色闪电
Naga Emas|Golden Dragon|Naga Emas|Dragón Dorado|Dragão Dourado|Dragon d'Or|黄金の竜|金龙
Naga Api|Fire Dragon|Naga Api|Dragón de Fuego|Dragão de Fogo|Dragon de Feu|炎の竜|火龙
Jurus siap!|Power ready!|Jurus sedia!|¡Poder listo!|Poder pronto!|Pouvoir prêt !|奥義の準備完了！|绝技就绪！
Ketuk lambangnya|Tap its emblem|Ketik lambangnya|Toca su emblema|Toque no emblema|Touche son emblème|紋章をタップ|点击图标
Tekan E|Press E|Tekan E|Pulsa E|Aperte E|Appuie sur E|Eキーを押す|按 E 键
Tertahan!|Blocked!|Ditahan!|¡Bloqueado!|Bloqueado!|Bloqué !|防いだ！|挡住了！
Perisai lampion melindungi perahumu|The lantern shield protected your boat|Perisai tanglung melindungi perahu anda|El escudo de farolillos protegió tu bote|O escudo de lanternas protegeu seu barco|Le bouclier de lanternes a protégé ta pirogue|ちょうちんの盾が舟を守った|灯笼护盾保护了你的船
{n} melepas {j}!|{n} unleashed {j}!|{n} melepaskan {j}!|¡{n} desató {j}!|{n} soltou {j}!|{n} déclenche {j} !|{n}が{j}を発動！|{n} 施展了 {j}！
Tenagamu ikut terisi|Your energy refills too|Tenaga anda turut terisi|Tu energía también se recarga|Sua energia também recarrega|Ton énergie se recharge aussi|あなたの力も回復|你的体力也恢复了
Perahu lawan melambat|Rival boats slow down|Perahu lawan menjadi perlahan|Los rivales van más lento|Os rivais ficam mais lentos|Les rivaux ralentissent|相手の舟が遅くなる|对手的船减速了
Keluar dulu dari jalan pintas|Leave the shortcut first|Keluar dari jalan pintas dahulu|Sal primero del atajo|Saia do atalho primeiro|Sors d'abord du raccourci|先に近道を出よう|先离开捷径
Adegan jurus|Power scenes|Babak jurus|Escenas de poder|Cenas de poder|Scènes de pouvoir|奥義の演出|绝技动画
Singkat|Short|Ringkas|Breves|Curtas|Courtes|短め|简短
Singkat: kamera tetap di belakang perahu dan layar tidak berkedip.|Short: the camera stays behind the boat and the screen doesn't flash.|Ringkas: kamera kekal di belakang perahu dan skrin tidak berkelip.|Breves: la cámara sigue detrás del bote y la pantalla no parpadea.|Curtas: a câmera fica atrás do barco e a tela não pisca.|Courtes : la caméra reste derrière la pirogue et l'écran ne clignote pas.|短め：カメラは舟の後ろのまま、画面は点滅しません。|简短：镜头留在船后，画面不会闪烁。
Saat lambang jurus penuh, ketuk lambangnya atau tekan E. Selama adegannya, perahu melaju sendiri.|When the power emblem is full, tap it or press E. The boat steers itself during the scene.|Apabila lambang jurus penuh, ketik lambangnya atau tekan E. Semasa babaknya, perahu bergerak sendiri.|Cuando el emblema de poder esté lleno, tócalo o pulsa E. Durante la escena el bote avanza solo.|Quando o emblema de poder encher, toque nele ou aperte E. Durante a cena, o barco segue sozinho.|Quand l'emblème de pouvoir est plein, touche-le ou appuie sur E. La pirogue avance seule pendant la scène.|紋章がいっぱいになったらタップするかEキー。演出中、舟は自動で進みます。|绝技图标充满后，点击它或按 E 键。动画期间船会自动前进。
Jurus terisi pelan-pelan, dan lebih cepat kalau kamu berani: nyaris menabrak, menikung tajam, dan kompak dengan tim.|Your power fills slowly, and faster when you're bold: near misses, sharp turns and team play.|Jurus terisi perlahan-lahan, dan lebih cepat jika anda berani: hampir melanggar, selekoh tajam, dan kompak dengan pasukan.|El poder se llena poco a poco, y más rápido si te arriesgas: roces, curvas cerradas y juego en equipo.|O poder enche aos poucos, e mais rápido se você ousar: quase batidas, curvas fechadas e jogo em equipe.|Le pouvoir se remplit peu à peu, et plus vite si tu oses : frôlements, virages serrés et jeu d'équipe.|奥義は少しずつたまります。ギリギリの回避、急カーブ、チームプレイでもっと早くたまります。|绝技会慢慢充能，大胆一点会更快：擦身而过、急转弯、团队配合。
Jurus|Powers|Jurus|Poderes|Poderes|Pouvoirs|奥義|绝技
Lengkap|Full|Penuh|Completas|Completas|Complètes|フル|完整
{n} mutiara|{n} pearls|{n} mutiara|{n} perlas|{n} pérolas|{n} perles|真珠{n}個|{n}颗珍珠
Terpasang|Equipped|Dipasang|Equipado|Equipado|Équipé|装備中|已装备
Tingkat {n}|Level {n}|Tahap {n}|Nivel {n}|Nível {n}|Niveau {n}|レベル{n}|{n}级
Lihat adegan|Watch scene|Lihat babak|Ver escena|Ver cena|Voir la scène|シーンを見る|观看演出
Tingkat {n} dari {m}|Level {n} of {m}|Tahap {n} daripada {m}|Nivel {n} de {m}|Nível {n} de {m}|Niveau {n} sur {m}|レベル{n}/{m}|{n}级，最高{m}级
Belum punya|Not owned yet|Belum dimiliki|Aún no lo tienes|Você ainda não tem|Pas encore acquis|未所持|尚未拥有
Beli dengan koin, atau dapatkan dari Peti Roh.|Buy it with coins, or find it in a Spirit Chest.|Beli dengan syiling, atau dapatkan dari Peti Roh.|Cómpralo con monedas o encuéntralo en un Cofre Espiritual.|Compre com moedas ou encontre em um Baú Espiritual.|Achetez-le avec des pièces ou trouvez-le dans un Coffre des esprits.|コインで買うか、精霊の宝箱から手に入ります。|可用金币购买，也可从灵匣中获得。
Sudah tingkat tertinggi.|Already at the highest level.|Sudah tahap tertinggi.|Ya está en el nivel máximo.|Já está no nível máximo.|Déjà au niveau maximum.|最高レベルです。|已达到最高等级。
Butuh {n} salinan lagi untuk naik tingkat. Tiap tingkat menambah tenaga 10%.|Copies needed to level up: {n}. Each level adds 10% power.|Perlu {n} salinan lagi untuk naik tahap. Setiap tahap menambah kuasa 10%.|Copias para subir de nivel: {n}. Cada nivel suma un 10% de fuerza.|Cópias para subir de nível: {n}. Cada nível dá 10% a mais de força.|Copies pour monter de niveau : {n}. Chaque niveau ajoute 10 % de puissance.|あと{n}枚でレベルアップ。1レベルごとに力が10%上がります。|再集{n}份即可升级。每升一级力量增加10%。
Penampilan|Look|Penampilan|Aspecto|Visual|Apparence|見た目|外观
Mutiara kurang {n} lagi.|Pearls still needed: {n}.|Mutiara kurang {n} lagi.|Perlas que faltan: {n}.|Pérolas que faltam: {n}.|Perles manquantes : {n}.|真珠があと{n}個足りません。|还差{n}颗珍珠。
Penampilan hanya hiasan, kekuatannya tetap sama.|Looks are only cosmetic. The power stays the same.|Penampilan hanya hiasan, kekuatannya tetap sama.|El aspecto es solo decorativo. La fuerza no cambia.|O visual é só enfeite. A força continua igual.|L'apparence est purement décorative. La puissance ne change pas.|見た目だけの変化で、強さは同じです。|外观仅作装饰，力量不变。
Sekarang milikmu.|It's yours now.|Kini milik anda.|Ya es tuyo.|Agora é seu.|C'est à vous.|手に入れました。|现在归你了。
{n} terpasang dan siap dipakai.|{n} is equipped and ready.|{n} dipasang dan sedia digunakan.|{n}: equipado y listo.|{n}: equipado e pronto.|{n} : équipé et prêt.|{n}を装備しました。|{n}已装备，随时可用。
Pasang|Equip|Pasang|Equipar|Equipar|Équiper|装備する|装备
Naik tingkat, {k}|Level up, {k}|Naik tahap, {k}|Subir nivel, {k}|Subir nível, {k}|Améliorer, {k}|レベルアップ、{k}|升级，{k}
{n} naik ke tingkat {l}.|{n} is now level {l}.|{n} naik ke tahap {l}.|{n} sube al nivel {l}.|{n} subiu para o nível {l}.|{n} passe au niveau {l}.|{n}がレベル{l}になりました。|{n}升到{l}级。
Peti gratis lagi dalam {n} jam|Next free chest in {n} h|Peti percuma lagi dalam {n} jam|Próximo cofre gratis en {n} h|Próximo baú grátis em {n} h|Prochain coffre gratuit dans {n} h|次の無料宝箱まで{n}時間|{n}小时后可再开免费灵匣
Peti gratis lagi dalam {n} menit|Next free chest in {n} min|Peti percuma lagi dalam {n} minit|Próximo cofre gratis en {n} min|Próximo baú grátis em {n} min|Prochain coffre gratuit dans {n} min|次の無料宝箱まで{n}分|{n}分钟后可再开免费灵匣
Isinya jurus baru, salinan untuk naik tingkat, penampilan, atau koin.|Holds new powers, copies to level up, looks or coins.|Isinya jurus baharu, salinan untuk naik tahap, penampilan atau syiling.|Contiene poderes nuevos, copias para subir de nivel, aspectos o monedas.|Contém poderes novos, cópias para subir de nível, visuais ou moedas.|Contient de nouveaux pouvoirs, des copies pour monter de niveau, des apparences ou des pièces.|新しい奥義、レベルアップ用の写し、見た目、コインのどれかが入っています。|可开出新绝技、升级用的副本、外观或金币。
Buka peti gratis|Open free chest|Buka peti percuma|Abrir cofre gratis|Abrir baú grátis|Ouvrir le coffre gratuit|無料の宝箱を開ける|打开免费灵匣
Sekali sehari|Once a day|Sekali sehari|Una vez al día|Uma vez por dia|Une fois par jour|1日1回|每天一次
Buka 1 peti|Open 1 chest|Buka 1 peti|Abrir 1 cofre|Abrir 1 baú|Ouvrir 1 coffre|1個開ける|开1个灵匣
Buka 10 peti|Open 10 chests|Buka 10 peti|Abrir 10 cofres|Abrir 10 baús|Ouvrir 10 coffres|10個開ける|开10个灵匣
Buka dengan koin|Open with coins|Buka dengan syiling|Abrir con monedas|Abrir com moedas|Ouvrir avec des pièces|コインで開ける|用金币打开
sisa {n} hari ini|{n} left today|baki {n} hari ini|quedan {n} hoy|restam {n} hoje|encore {n} aujourd'hui|本日あと{n}回|今日还剩{n}次
Habis untuk hari ini|None left today|Habis untuk hari ini|No quedan más hoy|Acabou por hoje|Épuisé pour aujourd'hui|本日分は終了|今日次数已用完
Langka atau Sakti|Rare or Mythic|Jarang Ditemui atau Sakti|Raro o Mítico|Raro ou Mítico|Rare ou Mythique|レアか神秘|稀有或神圣
Pasti di peti berikutnya|Guaranteed in the next chest|Pasti dalam peti seterusnya|Garantizado en el próximo cofre|Garantido no próximo baú|Garanti dans le prochain coffre|次の宝箱で必ず出ます|下一个灵匣必得
Paling lambat {n} peti lagi|Within {n} chests at most|Selewat-lewatnya {n} peti lagi|En {n} cofres como máximo|Em até {n} baús|Dans {n} coffres au plus|あと{n}個以内に必ず出ます|最多再开{n}个必得
Yang sudah kamu punya tidak hangus: jurus menjadi salinan, penampilan menjadi mutiara, dan jurus di tingkat tertinggi menjadi koin.|Duplicates are never wasted: powers become copies, looks become pearls, and powers at the highest level become coins.|Yang sudah anda miliki tidak terbuang: jurus menjadi salinan, penampilan menjadi mutiara, dan jurus di tahap tertinggi menjadi syiling.|Lo repetido no se pierde: los poderes se vuelven copias, los aspectos se vuelven perlas y los poderes al nivel máximo se vuelven monedas.|Nada repetido se perde: poderes viram cópias, visuais viram pérolas e poderes no nível máximo viram moedas.|Aucun doublon n'est perdu : les pouvoirs deviennent des copies, les apparences des perles, et les pouvoirs au niveau maximum des pièces.|重複も無駄になりません。奥義は写しに、見た目は真珠に、最高レベルの奥義はコインに変わります。|重复获得也不会浪费：绝技变成副本，外观变成珍珠，满级绝技变成金币。
Peti gratis: sekali sehari|Free chest: once a day|Peti percuma: sekali sehari|Cofre gratis: una vez al día|Baú grátis: uma vez por dia|Coffre gratuit : une fois par jour|無料の宝箱：1日1回|免费灵匣：每天一次
Menyelesaikan tantangan harian: {n}|Finishing the daily challenge: {n}|Menyelesaikan cabaran harian: {n}|Completar el desafío diario: {n}|Concluir o desafio diário: {n}|Terminer le défi du jour : {n}|デイリーチャレンジを完走：{n}|完成每日挑战：{n}
Medali harian: sampai {n}|Daily medals: up to {n}|Pingat harian: sehingga {n}|Medallas diarias: hasta {n}|Medalhas diárias: até {n}|Médailles du jour : jusqu'à {n}|デイリーメダル：最大{n}|每日奖牌：最多{n}
Tiap tujuh hari berturut-turut: {n}|Every seven days in a row: {n}|Setiap tujuh hari berturut-turut: {n}|Cada siete días seguidos: {n}|A cada sete dias seguidos: {n}|Tous les sept jours d'affilée : {n}|7日連続ごと：{n}|每连续七天：{n}
Juara satu gelanggang: {n}|Winning an arena: {n}|Menjuarai satu gelanggang: {n}|Ganar una sede: {n}|Vencer uma arena: {n}|Remporter une arène : {n}|会場で優勝：{n}|赢下一个赛场：{n}
Juara satu musim: {n}|Winning a whole season: {n}|Menjuarai satu musim: {n}|Ganar una temporada: {n}|Vencer uma temporada: {n}|Remporter une saison : {n}|シーズン優勝：{n}|赢下整个赛季：{n}
Peluang isi peti|Chest odds|Kebarangkalian isi peti|Probabilidades del cofre|Chances do baú|Probabilités du coffre|宝箱の確率|灵匣概率
Cara dapat mutiara|How to get pearls|Cara mendapat mutiara|Cómo conseguir perlas|Como conseguir pérolas|Comment obtenir des perles|真珠の集め方|如何获得珍珠
Beli mutiara|Buy pearls|Beli mutiara|Comprar perlas|Comprar pérolas|Acheter des perles|真珠を買う|购买珍珠
{n} masuk ke simpananmu.|Added to your account: {n}.|{n} dimasukkan ke simpanan anda.|Añadido a tu cuenta: {n}.|Adicionado à sua conta: {n}.|Ajouté à votre compte : {n}.|{n}を受け取りました。|已存入你的账户：{n}。
Pembelian belum berhasil. Tidak ada yang dibayar.|The purchase didn't go through. You weren't charged.|Pembelian tidak berjaya. Tiada bayaran dikenakan.|La compra no se completó. No se te ha cobrado.|A compra não foi concluída. Nada foi cobrado.|L'achat n'a pas abouti. Rien n'a été débité.|購入できませんでした。料金は発生していません。|购买未成功，没有扣款。
Penampilan baru!|New look!|Penampilan baharu!|¡Aspecto nuevo!|Visual novo!|Nouvelle apparence !|新しい見た目！|新外观！
Sudah punya, jadi {k}|Already owned, became {k}|Sudah dimiliki, jadi {k}|Repetido, ahora {k}|Repetido, virou {k}|Déjà acquis, devient {k}|所持済み、{k}に変換|已拥有，变成{k}
Jurus baru!|New power!|Jurus baharu!|¡Poder nuevo!|Poder novo!|Nouveau pouvoir !|新しい奥義！|新绝技！
Naik ke tingkat {n}!|Up to level {n}!|Naik ke tahap {n}!|¡Sube al nivel {n}!|Subiu para o nível {n}!|Passe au niveau {n} !|レベル{n}にアップ！|升到{n}级！
Sudah tertinggi, jadi {k}|Already maxed, became {k}|Sudah tertinggi, jadi {k}|Ya al máximo, ahora {k}|Já no máximo, virou {k}|Déjà au maximum, devient {k}|最高レベル、{k}に変換|已满级，变成{k}
Salinan {a} dari {b}|Copy {a} of {b}|Salinan {a} daripada {b}|Copia {a} de {b}|Cópia {a} de {b}|Copie {a} sur {b}|写し {a}/{b}|副本 {a}/{b}
Selesai|Done|Selesai|Listo|Pronto|Terminé|完了|完成
Pasang {n}|Equip {n}|Pasang {n}|Equipar {n}|Equipar {n}|Équiper {n}|{n}を装備|装备{n}
Koin yang didapat: {n}|Coins received: {n}|Syiling diperoleh: {n}|Monedas recibidas: {n}|Moedas recebidas: {n}|Pièces reçues : {n}|獲得コイン：{n}|获得金币：{n}
Jurusku|My powers|Jurus saya|Mis poderes|Meus poderes|Mes pouvoirs|所持奥義|我的绝技
Peti Roh|Spirit Chest|Peti Roh|Cofre Espiritual|Baú Espiritual|Coffre des esprits|精霊の宝箱|灵匣
Isi peti|Chest contents|Isi peti|Contenido del cofre|Conteúdo do baú|Contenu du coffre|宝箱の中身|灵匣内容
Jurus baru dibeli dengan koin, atau didapat dari Peti Roh. Satu peti gratis tiap hari.|Buy new powers with coins, or find them in Spirit Chests. One chest is free every day.|Jurus baharu dibeli dengan syiling, atau diperoleh dari Peti Roh. Satu peti percuma setiap hari.|Compra poderes nuevos con monedas o encuéntralos en Cofres Espirituales. Cada día hay un cofre gratis.|Compre poderes novos com moedas ou encontre em Baús Espirituais. Todo dia há um baú grátis.|Achetez de nouveaux pouvoirs avec des pièces ou trouvez-les dans les Coffres des esprits. Un coffre est offert chaque jour.|新しい奥義はコインで買うか、精霊の宝箱で手に入ります。宝箱は毎日1つ無料です。|新绝技可用金币购买，或从灵匣中获得。每天可免费开一个灵匣。
Peringkat {n}|Rank {n}|Kedudukan {n}|Puesto {n}|Posição {n}|Rang {n}|{n}位|第{n}名
Papan ini terisi lagi begitu kamu tersambung.|This board fills in again once you're back online.|Papan ini terisi semula sebaik sahaja anda dalam talian.|Esta tabla se llenará cuando vuelvas a conectarte.|Este quadro volta a carregar quando você se conectar.|Ce tableau se remplira dès que tu seras reconnecté.|接続が戻ると表示されます。|重新联网后会再次显示。
Kendali Irama|Rhythm controls|Kawalan Irama|Control Ritmo|Controle Ritmo|Commandes Rythme|リズム操作|节奏操作
Kendali Santai|Easy controls|Kawalan Santai|Control Fácil|Controle Fácil|Commandes Facile|かんたん操作|轻松操作
Belum ada juara. Raih piala pertama di Musim Pacu.|No champions yet. Win the first trophy in Race Season.|Belum ada juara. Raih piala pertama dalam Musim Pacu.|Aún no hay campeones. Gana el primer trofeo en la Temporada.|Ainda não há campeões. Ganhe o primeiro troféu na Temporada.|Aucun champion pour l'instant. Gagne le premier trophée en Saison.|まだ優勝者がいません。シーズンで最初のトロフィーを獲得しよう。|还没有冠军。去赛季赢下第一座奖杯吧。
Belum ada catatan. Selesaikan satu balapan untuk mengisinya.|No records yet. Finish a race to set one.|Belum ada rekod. Tamatkan satu perlumbaan untuk mengisinya.|Aún no hay registros. Termina una carrera para poner el primero.|Ainda não há registros. Termine uma corrida para abrir a lista.|Aucun record pour l'instant. Termine une course pour en poser un.|まだ記録がありません。レースを完走して記録を残そう。|还没有纪录。完成一场比赛即可上榜。
Pemain|Player|Pemain|Jugador|Jogador|Joueur|プレイヤー|玩家
Level {n}|Level {n}|Tahap {n}|Nivel {n}|Nível {n}|Niveau {n}|レベル{n}|{n}级
Buka profil {n}|Open {n}'s profile|Buka profil {n}|Abrir el perfil de {n}|Abrir o perfil de {n}|Ouvrir le profil de {n}|{n}のプロフィールを開く|打开{n}的资料
Ganti avatar|Change avatar|Tukar avatar|Cambiar avatar|Trocar avatar|Changer d'avatar|アバターを変更|更换头像
Ganti nama|Change name|Tukar nama|Cambiar nombre|Mudar nome|Changer de nom|名前を変更|更改名字
Salin Player ID|Copy Player ID|Salin Player ID|Copiar Player ID|Copiar Player ID|Copier le Player ID|プレイヤーIDをコピー|复制玩家ID
Player ID tersalin.|Player ID copied.|Player ID disalin.|Player ID copiado.|Player ID copiado.|Player ID copié.|プレイヤーIDをコピーしました。|玩家ID已复制。
Player ID|Player ID|Player ID|Player ID|Player ID|Player ID|プレイヤーID|玩家ID
{a} dari {b} XP|{a} of {b} XP|{a} daripada {b} XP|{a} de {b} XP|{a} de {b} XP|{a} sur {b} XP|{a}/{b} XP|{a}/{b} 经验
{n} XP|{n} XP|{n} XP|{n} XP|{n} XP|{n} XP|{n} XP|{n} 经验
Kamu bermain sebagai tamu. Kaitkan akun supaya progresmu tidak hilang kalau browser dibersihkan atau ganti perangkat.|You're playing as a guest. Link an account so you keep your progress if you clear the browser or switch devices.|Anda bermain sebagai tetamu. Pautkan akaun supaya kemajuan anda tidak hilang jika pelayar dikosongkan atau peranti ditukar.|Juegas como invitado. Vincula una cuenta para no perder tu progreso si borras el navegador o cambias de dispositivo.|Você está jogando como convidado. Vincule uma conta para não perder o progresso se limpar o navegador ou trocar de dispositivo.|Tu joues en invité. Associe un compte pour garder ta progression si tu vides le navigateur ou changes d'appareil.|ゲストでプレイ中です。アカウントを連携すると、ブラウザの消去や機種変更をしても進行状況が残ります。|你正以游客身份游玩。绑定账号后，清除浏览器数据或更换设备也不会丢失进度。
Kaitkan akun|Link account|Pautkan akaun|Vincular cuenta|Vincular conta|Associer un compte|アカウントを連携|绑定账号
Rasio menang|Win rate|Kadar menang|Porcentaje de victorias|Taxa de vitórias|Taux de victoire|勝率|胜率
juara musim {n} kali|season champion {n} times|juara musim {n} kali|campeón de temporada {n} veces|campeão da temporada {n} vezes|champion de saison {n} fois|シーズン優勝{n}回|赛季冠军{n}次
Rekor pribadi|Personal bests|Rekod peribadi|Récords personales|Recordes pessoais|Records personnels|自己ベスト|个人最佳
Waktu, Santai|Time, Easy|Masa, Santai|Tiempo, Fácil|Tempo, Fácil|Temps, Facile|タイム（かんたん）|时间（轻松）
Waktu, Irama|Time, Rhythm|Masa, Irama|Tiempo, Ritmo|Tempo, Ritmo|Temps, Rythme|タイム（リズム）|时间（节奏）
Aura, Santai|Aura, Easy|Aura, Santai|Aura, Fácil|Aura, Fácil|Aura, Facile|オーラ（かんたん）|气场（轻松）
Aura, Irama|Aura, Rhythm|Aura, Irama|Aura, Ritmo|Aura, Ritmo|Aura, Rythme|オーラ（リズム）|气场（节奏）
Perjalanan|Your journey|Perjalanan|Tu recorrido|Sua jornada|Ton parcours|これまでの歩み|你的历程
Medali emas harian|Daily gold medals|Pingat emas harian|Medallas de oro diarias|Medalhas de ouro diárias|Médailles d'or du jour|デイリー金メダル|每日金牌
Hari berturut-turut|Days in a row|Hari berturut-turut|Días seguidos|Dias seguidos|Jours d'affilée|連続日数|连续天数
Finis tanpa tabrakan|Finishes without a crash|Tamat tanpa pelanggaran|Llegadas sin choques|Chegadas sem batidas|Arrivées sans choc|無事故で完走|零碰撞完赛
{a} dari {b}|{a} of {b}|{a} daripada {b}|{a} de {b}|{a} de {b}|{a} sur {b}|{a}/{b}|{a}/{b}
Barang|Items|Barang|Objetos|Itens|Objets|アイテム|物品
Koin yang pernah didapat|Coins earned in total|Jumlah syiling diperoleh|Monedas ganadas en total|Moedas ganhas no total|Pièces gagnées au total|獲得コイン累計|累计获得金币
{a} dari {b} pencapaian terbuka.|{a} of {b} achievements unlocked.|{a} daripada {b} pencapaian dibuka.|{a} de {b} logros desbloqueados.|{a} de {b} conquistas desbloqueadas.|{a} succès débloqués sur {b}.|実績を{b}個中{a}個達成。|已解锁{a}/{b}项成就。
Kamu belum masuk.|You're not signed in.|Anda belum masuk.|No has iniciado sesión.|Você não entrou na conta.|Tu n'es pas connecté.|ログインしていません。|你还没有登录。
Pengaturan akun terbuka lagi begitu kamu tersambung.|Account settings come back once you're online.|Tetapan akaun dibuka semula sebaik sahaja anda dalam talian.|Los ajustes de cuenta volverán cuando te conectes.|As configurações da conta voltam quando você se conectar.|Les réglages du compte reviendront dès que tu seras connecté.|接続が戻るとアカウント設定を開けます。|重新联网后即可打开账号设置。
Cara masuk|Sign-in methods|Cara masuk|Formas de entrar|Formas de entrar|Moyens de connexion|ログイン方法|登录方式
Email|Email|E-mel|Correo|E-mail|E-mail|メール|邮箱
belum terverifikasi|not verified|belum disahkan|sin verificar|não verificado|non vérifié|未確認|未验证
Belum terkait|Not linked|Belum dipautkan|Sin vincular|Não vinculado|Non associé|未連携|未绑定
Kirim ulang|Resend|Hantar semula|Reenviar|Reenviar|Renvoyer|再送信|重新发送
Kaitkan|Link|Pautkan|Vincular|Vincular|Associer|連携する|绑定
Lepas|Unlink|Nyahpaut|Desvincular|Desvincular|Dissocier|連携を解除|解绑
Terkait|Linked|Dipautkan|Vinculado|Vinculado|Associé|連携済み|已绑定
Kode akun lama|Old account code|Kod akaun lama|Código de cuenta antiguo|Código de conta antigo|Ancien code de compte|旧アカウントコード|旧账号代码
Kode lama berhenti berlaku begitu email atau Google terkait.|The old code stops working once an email or Google is linked.|Kod lama tidak lagi sah sebaik sahaja e-mel atau Google dipautkan.|El código antiguo deja de servir al vincular un correo o Google.|O código antigo para de valer quando um e-mail ou o Google é vinculado.|L'ancien code ne marche plus dès qu'un e-mail ou Google est associé.|メールかGoogleを連携すると、旧コードは使えなくなります。|绑定邮箱或Google后，旧代码即失效。
Masuk ke akun yang sudah ada|Sign in to an existing account|Masuk ke akaun sedia ada|Entrar en una cuenta existente|Entrar em uma conta existente|Se connecter à un compte existant|既存のアカウントにログイン|登录已有账号
Keamanan|Security|Keselamatan|Seguridad|Segurança|Sécurité|セキュリティ|安全
Password|Password|Kata laluan|Contraseña|Senha|Mot de passe|パスワード|密码
Ganti kalau kamu curiga ada yang tahu.|Change it if you think someone else knows it.|Tukar jika anda rasa ada orang lain tahu.|Cámbiala si crees que alguien más la sabe.|Troque se achar que mais alguém sabe.|Change-le si tu penses que quelqu'un le connaît.|誰かに知られたと思ったら変更してください。|如果怀疑别人知道了，请及时更换。
Ganti password|Change password|Tukar kata laluan|Cambiar contraseña|Mudar senha|Changer le mot de passe|パスワードを変更|更改密码
Bermain sejak {t}.|Playing since {t}.|Bermain sejak {t}.|Juegas desde el {t}.|Joga desde {t}.|Joue depuis le {t}.|{t}からプレイ中。|自{t}开始游玩。
Avatar|Avatar|Avatar|Avatar|Avatar|Avatar|アバター|头像
Pilih avatar|Choose an avatar|Pilih avatar|Elige un avatar|Escolha um avatar|Choisis un avatar|アバターを選ぶ|选择头像
Tutup|Close|Tutup|Cerrar|Fechar|Fermer|閉じる|关闭
Avatar {n}|Avatar {n}|Avatar {n}|Avatar {n}|Avatar {n}|Avatar {n}|アバター{n}|头像{n}
Avatar tersimpan.|Avatar saved.|Avatar disimpan.|Avatar guardado.|Avatar salvo.|Avatar enregistré.|アバターを保存しました。|头像已保存。
3 sampai 14 huruf. Nama ini yang dilihat pemain lain.|3 to 14 characters. This is the name other players see.|3 hingga 14 aksara. Nama inilah yang dilihat pemain lain.|De 3 a 14 caracteres. Es el nombre que ven los demás.|De 3 a 14 caracteres. É o nome que os outros veem.|De 3 à 14 caractères. C'est le nom que voient les autres.|3～14文字。ほかのプレイヤーに表示される名前です。|3到14个字符。其他玩家看到的就是这个名字。
Simpan|Save|Simpan|Guardar|Salvar|Enregistrer|保存|保存
Nama tersimpan.|Name saved.|Nama disimpan.|Nombre guardado.|Nome salvo.|Nom enregistré.|名前を保存しました。|名字已保存。
Password sekarang|Current password|Kata laluan sekarang|Contraseña actual|Senha atual|Mot de passe actuel|現在のパスワード|当前密码
Password baru|New password|Kata laluan baharu|Nueva contraseña|Nova senha|Nouveau mot de passe|新しいパスワード|新密码
Minimal 8 karakter. Makin panjang makin aman.|At least 8 characters. Longer is safer.|Sekurang-kurangnya 8 aksara. Lebih panjang lebih selamat.|Mínimo 8 caracteres. Cuanto más larga, más segura.|Mínimo de 8 caracteres. Quanto maior, mais segura.|8 caractères minimum. Plus il est long, plus il est sûr.|8文字以上。長いほど安全です。|至少8个字符，越长越安全。
Ulangi password baru|Repeat new password|Ulang kata laluan baharu|Repite la nueva contraseña|Repita a nova senha|Répète le nouveau mot de passe|新しいパスワード（確認）|再次输入新密码
Simpan password|Save password|Simpan kata laluan|Guardar contraseña|Salvar senha|Enregistrer le mot de passe|パスワードを保存|保存密码
Password baru tersimpan. Perangkat lain harus masuk lagi.|New password saved. Other devices must sign in again.|Kata laluan baharu disimpan. Peranti lain perlu masuk semula.|Nueva contraseña guardada. Los demás dispositivos deben volver a entrar.|Nova senha salva. Os outros dispositivos precisam entrar de novo.|Nouveau mot de passe enregistré. Les autres appareils devront se reconnecter.|新しいパスワードを保存しました。ほかの端末は再ログインが必要です。|新密码已保存。其他设备需要重新登录。
Lepas {n}?|Unlink {n}?|Nyahpaut {n}?|¿Desvincular {n}?|Desvincular {n}?|Dissocier {n} ?|{n}の連携を解除しますか？|要解绑{n}吗？
{n} sudah dilepas.|{n} unlinked.|{n} telah dinyahpaut.|{n} desvinculado.|{n} desvinculado.|{n} dissocié.|{n}の連携を解除しました。|已解绑{n}。
Sesudah ini kamu hanya bisa masuk lewat Google.|After this you can only sign in with Google.|Selepas ini anda hanya boleh masuk melalui Google.|Después solo podrás entrar con Google.|Depois disso você só poderá entrar com o Google.|Ensuite, tu ne pourras te connecter qu'avec Google.|今後はGoogleでのみログインできます。|之后只能用Google登录。
Sesudah ini kamu hanya bisa masuk lewat email dan password.|After this you can only sign in with your email and password.|Selepas ini anda hanya boleh masuk melalui e-mel dan kata laluan.|Después solo podrás entrar con correo y contraseña.|Depois disso você só poderá entrar com e-mail e senha.|Ensuite, tu ne pourras te connecter qu'avec ton e-mail et ton mot de passe.|今後はメールとパスワードでのみログインできます。|之后只能用邮箱和密码登录。
Siapa pun yang tahu kode ini bisa membuka akunmu. Jangan dibagikan.|Anyone who knows this code can open your account. Don't share it.|Sesiapa yang tahu kod ini boleh membuka akaun anda. Jangan kongsi.|Quien sepa este código puede abrir tu cuenta. No lo compartas.|Quem souber este código pode abrir sua conta. Não compartilhe.|Toute personne qui connaît ce code peut ouvrir ton compte. Ne le partage pas.|このコードを知っている人は誰でもアカウントを開けます。共有しないでください。|任何知道此代码的人都能打开你的账号。请勿分享。
baru saja|just now|baru sahaja|ahora mismo|agora mesmo|à l'instant|たった今|刚刚
{n} menit lalu|{n} min ago|{n} minit lalu|hace {n} min|há {n} min|il y a {n} min|{n}分前|{n}分钟前
{n} jam lalu|{n} h ago|{n} jam lalu|hace {n} h|há {n} h|il y a {n} h|{n}時間前|{n}小时前
Perangkat lain|Another device|Peranti lain|Otro dispositivo|Outro dispositivo|Autre appareil|別の端末|其他设备
Perangkat ini|This device|Peranti ini|Este dispositivo|Este dispositivo|Cet appareil|この端末|本设备
Keluarkan|Sign out device|Log keluar peranti|Cerrar sesión ahí|Desconectar|Déconnecter|ログアウトさせる|移除设备
Perangkat itu harus masuk lagi.|That device must sign in again.|Peranti itu perlu masuk semula.|Ese dispositivo deberá volver a entrar.|Esse dispositivo terá que entrar de novo.|Cet appareil devra se reconnecter.|その端末は再ログインが必要です。|该设备需要重新登录。
Perangkat yang masuk|Signed-in devices|Peranti yang masuk|Dispositivos conectados|Dispositivos conectados|Appareils connectés|ログイン中の端末|已登录的设备
Keluar dari semua perangkat lain|Sign out of all other devices|Log keluar daripada semua peranti lain|Cerrar sesión en los demás dispositivos|Sair de todos os outros dispositivos|Déconnecter tous les autres appareils|ほかの端末をすべてログアウト|退出所有其他设备
Semua perangkat lain sudah dikeluarkan.|All other devices are signed out.|Semua peranti lain telah dilog keluar.|Se cerró la sesión en los demás dispositivos.|Todos os outros dispositivos foram desconectados.|Tous les autres appareils sont déconnectés.|ほかの端末をすべてログアウトしました。|已退出所有其他设备。
Progres yang diganti|Replaced progress|Kemajuan yang diganti|Progreso reemplazado|Progresso substituído|Progression remplacée|置き換えた進行状況|被替换的进度
Disimpan 30 hari sejak digabung atau diganti.|Kept for 30 days after merging or replacing.|Disimpan 30 hari selepas digabung atau diganti.|Se guarda 30 días tras combinar o reemplazar.|Guardado por 30 dias após juntar ou substituir.|Conservée 30 jours après une fusion ou un remplacement.|統合または置き換えから30日間保存されます。|合并或替换后保留30天。
Level {l}, {k}, {m}. Sampai {t}.|Level {l}, {k}, {m}. Until {t}.|Tahap {l}, {k}, {m}. Hingga {t}.|Nivel {l}, {k}, {m}. Hasta el {t}.|Nível {l}, {k}, {m}. Até {t}.|Niveau {l}, {k}, {m}. Jusqu'au {t}.|レベル{l}、{k}、{m}。{t}まで。|{l}级，{k}，{m}。保留至{t}。
Kembalikan|Restore|Pulihkan|Restaurar|Restaurar|Restaurer|復元する|恢复
Kembalikan progres ini?|Restore this progress?|Pulihkan kemajuan ini?|¿Restaurar este progreso?|Restaurar este progresso?|Restaurer cette progression ?|この進行状況を復元しますか？|要恢复这份进度吗？
Progresmu sekarang diganti dengan yang ini, dan disimpan 30 hari di daftar yang sama.|This replaces your current progress, which is kept for 30 days in the same list.|Kemajuan semasa anda diganti dengan yang ini, dan disimpan 30 hari dalam senarai yang sama.|Reemplaza tu progreso actual, que se guardará 30 días en esta misma lista.|Isto substitui seu progresso atual, que fica guardado por 30 dias nesta mesma lista.|Elle remplace ta progression actuelle, conservée 30 jours dans la même liste.|現在の進行状況と入れ替わります。今のデータは同じ一覧に30日間残ります。|它会替换你当前的进度，当前进度会在同一列表中保留30天。
Progres sudah dikembalikan.|Progress restored.|Kemajuan telah dipulihkan.|Progreso restaurado.|Progresso restaurado.|Progression restaurée.|進行状況を復元しました。|进度已恢复。
Keluar sebagai tamu?|Sign out as a guest?|Keluar sebagai tetamu?|¿Salir como invitado?|Sair como convidado?|Quitter la partie invité ?|ゲストを終了しますか？|要退出游客账号吗？
Akun tamu tidak bisa dibuka lagi setelah keluar, dan progresnya hilang. Kaitkan email atau Google dulu kalau mau menyimpannya.|A guest account can't be opened again after you sign out, and its progress is lost. Link an email or Google first to keep it.|Akaun tetamu tidak boleh dibuka lagi selepas keluar, dan kemajuannya hilang. Pautkan e-mel atau Google dahulu untuk menyimpannya.|Una cuenta de invitado no se puede volver a abrir al salir, y su progreso se pierde. Vincula antes un correo o Google para conservarlo.|Uma conta de convidado não pode ser reaberta depois de sair, e o progresso se perde. Vincule antes um e-mail ou o Google para guardá-lo.|Un compte invité ne peut plus être rouvert après la déconnexion, et sa progression est perdue. Associe d'abord un e-mail ou Google pour la garder.|ゲストアカウントはログアウトすると二度と開けず、進行状況も失われます。残すには先にメールかGoogleを連携してください。|游客账号退出后无法再次打开，进度也会丢失。想保留请先绑定邮箱或Google。
Keluar dan hapus progres|Sign out and lose progress|Keluar dan padam kemajuan|Salir y borrar el progreso|Sair e apagar o progresso|Se déconnecter et tout effacer|ログアウトして進行状況を消す|退出并删除进度
Keluar dari akun?|Sign out?|Keluar daripada akaun?|¿Cerrar sesión?|Sair da conta?|Se déconnecter ?|ログアウトしますか？|要退出登录吗？
Catat dulu kode akunmu. Kode itu satu-satunya cara membuka akun ini lagi.|Write down your account code first. It's the only way to open this account again.|Catat dahulu kod akaun anda. Kod itu satu-satunya cara membuka akaun ini lagi.|Anota antes tu código de cuenta. Es la única forma de volver a abrirla.|Anote antes o código da conta. É o único jeito de abri-la de novo.|Note d'abord ton code de compte. C'est le seul moyen de rouvrir ce compte.|先にアカウントコードを控えてください。このアカウントを再び開く唯一の方法です。|请先记下账号代码。这是再次打开此账号的唯一方式。
Progresmu tersimpan di akun. Masuk lagi kapan saja untuk melanjutkan.|Your progress is saved to your account. Sign in any time to continue.|Kemajuan anda disimpan dalam akaun. Masuk semula bila-bila masa untuk menyambung.|Tu progreso está guardado en la cuenta. Entra cuando quieras para seguir.|Seu progresso está salvo na conta. Entre quando quiser para continuar.|Ta progression est enregistrée sur ton compte. Reconnecte-toi quand tu veux pour continuer.|進行状況はアカウントに保存されています。いつでもログインして続けられます。|进度已保存在账号中。随时登录即可继续。
Kamu sudah keluar.|You're signed out.|Anda telah keluar.|Has cerrado sesión.|Você saiu da conta.|Tu es déconnecté.|ログアウトしました。|你已退出登录。
Hapus akun ini?|Delete this account?|Padam akaun ini?|¿Eliminar esta cuenta?|Excluir esta conta?|Supprimer ce compte ?|このアカウントを削除しますか？|要删除此账号吗？
Yang dihapus: level {l}, {k}, {m}, {b} barang, {p} piala, dan semua peringkatmu.|This deletes: level {l}, {k}, {m}, {b} items, {p} trophies, and all your rankings.|Yang dipadam: tahap {l}, {k}, {m}, {b} barang, {p} piala, dan semua kedudukan anda.|Se eliminará: nivel {l}, {k}, {m}, {b} objetos, {p} trofeos y todos tus puestos.|Será excluído: nível {l}, {k}, {m}, {b} itens, {p} troféus e todas as suas posições.|Seront supprimés : niveau {l}, {k}, {m}, {b} objets, {p} trophées et tous tes classements.|削除されるもの：レベル{l}、{k}、{m}、アイテム{b}個、トロフィー{p}個、すべてのランキング。|将删除：{l}级、{k}、{m}、{b}件物品、{p}座奖杯，以及你的所有排名。
Penghapusan ini tidak bisa dibatalkan.|This can't be undone.|Pemadaman ini tidak boleh dibatalkan.|Esto no se puede deshacer.|Isto não pode ser desfeito.|Cette action est irréversible.|この操作は取り消せません。|此操作无法撤销。
Lanjut menghapus|Continue to delete|Teruskan memadam|Continuar y eliminar|Continuar a exclusão|Continuer la suppression|削除へ進む|继续删除
Ketik {n} untuk memastikan|Type {n} to confirm|Taip {n} untuk mengesahkan|Escribe {n} para confirmar|Digite {n} para confirmar|Saisis {n} pour confirmer|確認のため「{n}」と入力|输入“{n}”以确认
Hapus akun selamanya|Delete account forever|Padam akaun selama-lamanya|Eliminar cuenta para siempre|Excluir conta para sempre|Supprimer définitivement|アカウントを完全に削除|永久删除账号
Pastikan ini kamu|Confirm it's you|Pastikan ini anda|Confirma que eres tú|Confirme que é você|Confirme que c'est bien toi|本人確認|确认是你本人
Masuk sekali lagi dengan Google, lalu ulangi penghapusannya.|Sign in with Google once more, then delete again.|Masuk sekali lagi dengan Google, kemudian ulangi pemadaman.|Entra otra vez con Google y repite la eliminación.|Entre mais uma vez com o Google e repita a exclusão.|Reconnecte-toi avec Google, puis relance la suppression.|もう一度Googleでログインしてから、削除をやり直してください。|请再次用Google登录，然后重新删除。
Lanjut dengan Google|Continue with Google|Teruskan dengan Google|Continuar con Google|Continuar com o Google|Continuer avec Google|Googleで続ける|使用Google继续
Akunmu sudah dihapus.|Your account has been deleted.|Akaun anda telah dipadam.|Tu cuenta fue eliminada.|Sua conta foi excluída.|Ton compte a été supprimé.|アカウントを削除しました。|你的账号已删除。
Dari Indonesia|From Indonesia|Dari Indonesia|Desde Indonesia|Da Indonésia|Depuis l'Indonésie|インドネシアから|印尼国内
Bayar dengan QRIS, e-wallet, atau transfer bank.|Pay with QRIS, e-wallet, or bank transfer.|Bayar dengan QRIS, e-dompet, atau pindahan bank.|Paga con QRIS, billetera digital o transferencia.|Pague com QRIS, carteira digital ou transferência.|Paie par QRIS, portefeuille mobile ou virement.|QRIS、電子ウォレット、銀行振込で支払えます。|可用QRIS、电子钱包或银行转账付款。
Dari luar Indonesia|From anywhere else|Dari luar Indonesia|Desde fuera de Indonesia|De fora da Indonésia|Hors d'Indonésie|インドネシア国外から|印尼以外
Bayar dengan PayPal atau kartu.|Pay with PayPal or card.|Bayar dengan PayPal atau kad.|Paga con PayPal o tarjeta.|Pague com PayPal ou cartão.|Paie par PayPal ou carte.|PayPalまたはカードで支払えます。|可用PayPal或银行卡付款。
Pilih cara mendukung|Choose how to support|Pilih cara menyokong|Elige cómo apoyar|Escolha como apoiar|Choisis comment soutenir|応援方法を選ぶ|选择支持方式
Pacu Jalur: Riverbound gratis dimainkan. Kalau kamu suka, dukunganmu membantu game ini terus dikembangkan.|Pacu Jalur: Riverbound is free to play. If you enjoy it, your support keeps it growing.|Pacu Jalur: Riverbound percuma untuk dimainkan. Jika anda suka, sokongan anda membantu permainan ini terus berkembang.|Pacu Jalur: Riverbound es gratis. Si te gusta, tu apoyo ayuda a que siga creciendo.|Pacu Jalur: Riverbound é grátis. Se você gosta, seu apoio ajuda o jogo a continuar crescendo.|Pacu Jalur: Riverbound est gratuit. S'il te plaît, ton soutien aide le jeu à continuer d'évoluer.|Pacu Jalur: Riverboundは無料で遊べます。気に入ったら、応援が開発の力になります。|Pacu Jalur: Riverbound可免费游玩。如果你喜欢，你的支持能让游戏继续完善。
Pembayaran diproses di halaman resmi mereka. Dukungan ini sukarela, dan tidak menambah koin atau mutiara.|Payment happens on their official page. Support is voluntary and doesn't add coins or pearls.|Bayaran diproses di halaman rasmi mereka. Sokongan ini sukarela dan tidak menambah syiling atau mutiara.|El pago se hace en su página oficial. El apoyo es voluntario y no da monedas ni perlas.|O pagamento é feito na página oficial deles. O apoio é voluntário e não dá moedas nem pérolas.|Le paiement se fait sur leur page officielle. Ce soutien est volontaire et ne donne ni pièces ni perles.|支払いは各サービスの公式ページで行われます。応援は任意で、コインや真珠は増えません。|付款在对方官方页面完成。支持纯属自愿，不会增加金币或珍珠。
Buka {n}|Open {n}|Buka {n}|Abrir {n}|Abrir {n}|Ouvrir {n}|{n}を開く|打开{n}
Terima kasih sudah mendukung Pacu Jalur: Riverbound!|Thank you for supporting Pacu Jalur: Riverbound!|Terima kasih kerana menyokong Pacu Jalur: Riverbound!|¡Gracias por apoyar Pacu Jalur: Riverbound!|Obrigado por apoiar Pacu Jalur: Riverbound!|Merci de soutenir Pacu Jalur: Riverbound !|Pacu Jalur: Riverboundへの応援ありがとうございます！|感谢你支持Pacu Jalur: Riverbound！
Link tersalin.|Link copied.|Pautan disalin.|Enlace copiado.|Link copiado.|Lien copié.|リンクをコピーしました。|链接已复制。
Kirim undangan ke temanmu, atau masukkan Player ID mereka di atas.|Send your friend an invite, or enter their Player ID above.|Hantar jemputan kepada rakan, atau masukkan Player ID mereka di atas.|Envía una invitación a tu amigo o escribe su Player ID arriba.|Envie um convite ao seu amigo ou digite o Player ID dele acima.|Envoie une invitation à un ami, ou saisis son Player ID ci-dessus.|招待を送るか、上にフレンドのプレイヤーIDを入力してください。|给好友发送邀请，或在上面输入对方的玩家ID。
Player ID ada 8 huruf dan angka.|A Player ID has 8 letters and numbers.|Player ID ada 8 huruf dan nombor.|El Player ID tiene 8 letras y números.|O Player ID tem 8 letras e números.|Un Player ID compte 8 lettres et chiffres.|プレイヤーIDは英数字8文字です。|玩家ID是8位字母和数字。
Itu Player ID kamu sendiri.|That's your own Player ID.|Itu Player ID anda sendiri.|Ese es tu propio Player ID.|Esse é o seu próprio Player ID.|C'est ton propre Player ID.|それは自分のプレイヤーIDです。|那是你自己的玩家ID。
Player ID itu tidak ditemukan. Cek lagi hurufnya.|No player has that ID. Check the letters again.|Player ID itu tidak dijumpai. Semak semula hurufnya.|No existe ese Player ID. Revisa las letras.|Esse Player ID não existe. Confira as letras.|Ce Player ID est introuvable. Vérifie les lettres.|そのプレイヤーIDは見つかりません。文字を確認してください。|找不到该玩家ID。请检查字母。
Undangan tersalin. Kirim ke temanmu.|Invite copied. Send it to your friend.|Jemputan disalin. Hantar kepada rakan anda.|Invitación copiada. Envíasela a tu amigo.|Convite copiado. Envie ao seu amigo.|Invitation copiée. Envoie-la à ton ami.|招待をコピーしました。フレンドに送ってください。|邀请已复制。发给好友吧。
{n} menit|{n} min|{n} minit|{n} min|{n} min|{n} min|{n}分|{n}分钟
Nama pemain minimal 3 huruf.|Player names need at least 3 characters.|Nama pemain sekurang-kurangnya 3 aksara.|El nombre necesita al menos 3 caracteres.|O nome precisa de pelo menos 3 caracteres.|Le nom doit compter au moins 3 caractères.|名前は3文字以上にしてください。|名字至少需要3个字符。
Nama hanya boleh berisi huruf, angka, spasi, titik, dan tanda hubung.|Names can only use letters, numbers, spaces, dots, and hyphens.|Nama hanya boleh mengandungi huruf, nombor, ruang, titik, dan sempang.|El nombre solo puede llevar letras, números, espacios, puntos y guiones.|O nome só pode ter letras, números, espaços, pontos e hifens.|Le nom ne peut contenir que des lettres, chiffres, espaces, points et tirets.|名前に使えるのは文字、数字、スペース、ピリオド、ハイフンだけです。|名字只能包含字母、数字、空格、句点和连字符。
Nama itu tidak bisa dipakai. Coba nama lain.|That name can't be used. Try another one.|Nama itu tidak boleh digunakan. Cuba nama lain.|Ese nombre no se puede usar. Prueba otro.|Esse nome não pode ser usado. Tente outro.|Ce nom ne peut pas être utilisé. Essaie-en un autre.|その名前は使えません。別の名前にしてください。|该名字无法使用，请换一个。
Namanya belum sama persis.|The name doesn't match yet.|Namanya belum sama tepat.|El nombre no coincide.|O nome não coincide.|Le nom ne correspond pas.|名前が一致していません。|名字不一致。
Isi alamat emailmu.|Enter your email address.|Isi alamat e-mel anda.|Escribe tu correo.|Digite seu e-mail.|Saisis ton adresse e-mail.|メールアドレスを入力してください。|请输入邮箱地址。
Alamat email belum lengkap. Contoh: nama@email.com|That email address isn't complete. Example: name@email.com|Alamat e-mel belum lengkap. Contoh: nama@email.com|El correo está incompleto. Ejemplo: nombre@email.com|O e-mail está incompleto. Exemplo: nome@email.com|Cette adresse est incomplète. Exemple : nom@email.com|メールアドレスが不完全です。例：name@email.com|邮箱地址不完整。例如：name@email.com
Email ini sudah terdaftar. Masuk saja, atau pakai email lain.|This email already has an account. Sign in, or use another email.|E-mel ini sudah berdaftar. Masuk sahaja, atau guna e-mel lain.|Este correo ya está registrado. Entra o usa otro correo.|Este e-mail já tem conta. Entre ou use outro e-mail.|Cet e-mail a déjà un compte. Connecte-toi ou utilise un autre e-mail.|このメールは登録済みです。ログインするか、別のメールを使ってください。|该邮箱已注册。请直接登录，或换一个邮箱。
Akun ini sudah punya email.|This account already has an email.|Akaun ini sudah ada e-mel.|Esta cuenta ya tiene un correo.|Esta conta já tem um e-mail.|Ce compte a déjà un e-mail.|このアカウントには既にメールがあります。|该账号已有邮箱。
Emailmu sudah terverifikasi.|Your email is already verified.|E-mel anda sudah disahkan.|Tu correo ya está verificado.|Seu e-mail já está verificado.|Ton e-mail est déjà vérifié.|メールは確認済みです。|你的邮箱已验证。
Daftar dengan email belum dibuka di sini.|Email sign-up isn't available here yet.|Pendaftaran dengan e-mel belum dibuka di sini.|El registro con correo aún no está disponible aquí.|O cadastro com e-mail ainda não está disponível aqui.|L'inscription par e-mail n'est pas encore ouverte ici.|メール登録はまだ利用できません。|此处尚未开放邮箱注册。
Password minimal 8 karakter.|Passwords need at least 8 characters.|Kata laluan sekurang-kurangnya 8 aksara.|La contraseña necesita al menos 8 caracteres.|A senha precisa de pelo menos 8 caracteres.|Le mot de passe doit compter au moins 8 caractères.|パスワードは8文字以上にしてください。|密码至少需要8个字符。
Password maksimal 128 karakter.|Passwords can have up to 128 characters.|Kata laluan maksimum 128 aksara.|La contraseña admite hasta 128 caracteres.|A senha pode ter até 128 caracteres.|Le mot de passe est limité à 128 caractères.|パスワードは128文字までです。|密码最多128个字符。
Password ini terlalu mudah ditebak. Coba yang lebih panjang.|This password is too easy to guess. Try a longer one.|Kata laluan ini terlalu mudah diteka. Cuba yang lebih panjang.|Esta contraseña es muy fácil de adivinar. Prueba una más larga.|Esta senha é fácil demais de adivinhar. Tente uma mais longa.|Ce mot de passe est trop facile à deviner. Essaie-en un plus long.|推測されやすいパスワードです。もっと長くしてください。|这个密码太容易猜到，请换个更长的。
Password jangan sama dengan nama atau emailmu.|Don't use your name or email as the password.|Jangan gunakan nama atau e-mel anda sebagai kata laluan.|No uses tu nombre ni tu correo como contraseña.|Não use seu nome nem seu e-mail como senha.|N'utilise pas ton nom ni ton e-mail comme mot de passe.|名前やメールと同じパスワードは使えません。|密码不要与名字或邮箱相同。
Password salah.|Wrong password.|Kata laluan salah.|Contraseña incorrecta.|Senha incorreta.|Mot de passe incorrect.|パスワードが違います。|密码错误。
Kedua password belum sama.|The two passwords don't match.|Kedua-dua kata laluan tidak sama.|Las contraseñas no coinciden.|As senhas não coincidem.|Les deux mots de passe ne correspondent pas.|2つのパスワードが一致しません。|两次输入的密码不一致。
Isi password-mu.|Enter your password.|Isi kata laluan anda.|Escribe tu contraseña.|Digite sua senha.|Saisis ton mot de passe.|パスワードを入力してください。|请输入密码。
Akun ini belum punya password.|This account has no password yet.|Akaun ini belum ada kata laluan.|Esta cuenta aún no tiene contraseña.|Esta conta ainda não tem senha.|Ce compte n'a pas encore de mot de passe.|このアカウントにはまだパスワードがありません。|该账号还没有密码。
Email atau password salah.|Wrong email or password.|E-mel atau kata laluan salah.|Correo o contraseña incorrectos.|E-mail ou senha incorretos.|E-mail ou mot de passe incorrect.|メールかパスワードが違います。|邮箱或密码错误。
Terlalu banyak percobaan. Coba lagi dalam {t}.|Too many attempts. Try again in {t}.|Terlalu banyak percubaan. Cuba lagi dalam {t}.|Demasiados intentos. Prueba de nuevo en {t}.|Tentativas demais. Tente de novo em {t}.|Trop de tentatives. Réessaie dans {t}.|試行回数が多すぎます。{t}後にもう一度お試しください。|尝试次数过多。请在{t}后重试。
Link ini sudah kedaluwarsa atau sudah dipakai. Minta link baru.|This link has expired or was already used. Request a new one.|Pautan ini telah tamat tempoh atau sudah digunakan. Minta pautan baharu.|Este enlace caducó o ya se usó. Pide uno nuevo.|Este link expirou ou já foi usado. Peça um novo.|Ce lien a expiré ou a déjà servi. Demandes-en un nouveau.|このリンクは期限切れか使用済みです。新しいリンクを請求してください。|该链接已过期或已使用。请重新获取。
Ini satu-satunya cara masukmu, jadi belum bisa dilepas.|This is your only way to sign in, so it can't be unlinked.|Ini satu-satunya cara masuk anda, jadi belum boleh dinyahpaut.|Es tu única forma de entrar, así que no se puede desvincular.|É a sua única forma de entrar, então não pode ser desvinculada.|C'est ton seul moyen de connexion, il ne peut donc pas être dissocié.|唯一のログイン方法のため解除できません。|这是你唯一的登录方式，暂时无法解绑。
Progres akun itu sudah terlalu sering diganti bulan ini. Kamu masih bisa memakai progres akunnya.|That account's progress was replaced too many times this month. You can still use the account's progress.|Kemajuan akaun itu terlalu kerap diganti bulan ini. Anda masih boleh menggunakan kemajuan akaun tersebut.|El progreso de esa cuenta se reemplazó demasiadas veces este mes. Aún puedes usar el progreso de la cuenta.|O progresso dessa conta foi substituído vezes demais este mês. Você ainda pode usar o progresso da conta.|La progression de ce compte a été remplacée trop souvent ce mois-ci. Tu peux toujours utiliser celle du compte.|今月はこのアカウントの進行状況の置き換え回数が上限です。アカウント側のデータは使えます。|该账号本月替换进度次数过多。你仍可使用账号中的进度。
Waktu memilih sudah habis. Masuk lagi untuk mengulang.|Time to choose has run out. Sign in again to retry.|Masa memilih telah tamat. Masuk semula untuk mengulang.|Se acabó el tiempo para elegir. Entra de nuevo para repetir.|O tempo para escolher acabou. Entre de novo para repetir.|Le délai de choix est écoulé. Reconnecte-toi pour recommencer.|選択の時間が切れました。もう一度ログインしてください。|选择时间已过。请重新登录再试。
Sesimu sudah berakhir. Masuk lagi untuk melanjutkan.|Your session has ended. Sign in again to continue.|Sesi anda telah tamat. Masuk semula untuk menyambung.|Tu sesión terminó. Vuelve a entrar para seguir.|Sua sessão terminou. Entre de novo para continuar.|Ta session est terminée. Reconnecte-toi pour continuer.|セッションが終了しました。続けるにはもう一度ログインしてください。|会话已结束。请重新登录以继续。
Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.|Too many requests. Wait a moment, then try again.|Terlalu banyak permintaan. Tunggu sebentar, kemudian cuba lagi.|Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.|Solicitações demais. Espere um pouco e tente de novo.|Trop de demandes. Attends un instant, puis réessaie.|リクエストが多すぎます。少し待ってからお試しください。|请求过多。请稍等片刻再试。
Masuk dengan Google belum dibuka di sini.|Google sign-in isn't available here yet.|Masuk dengan Google belum dibuka di sini.|Entrar con Google aún no está disponible aquí.|Entrar com o Google ainda não está disponível aqui.|La connexion avec Google n'est pas encore ouverte ici.|Googleログインはまだ利用できません。|此处尚未开放Google登录。
Server sedang bermasalah. Coba lagi sebentar.|The server has a problem. Try again shortly.|Pelayan sedang bermasalah. Cuba lagi sebentar.|El servidor tiene un problema. Inténtalo en un momento.|O servidor está com problema. Tente de novo em instantes.|Le serveur a un problème. Réessaie dans un instant.|サーバーに問題が発生しています。しばらくしてお試しください。|服务器出现问题，请稍后再试。
Server sedang ramai. Coba lagi sebentar.|The server is busy. Try again shortly.|Pelayan sedang sibuk. Cuba lagi sebentar.|El servidor está lleno. Inténtalo en un momento.|O servidor está cheio. Tente de novo em instantes.|Le serveur est très sollicité. Réessaie dans un instant.|サーバーが混み合っています。しばらくしてお試しください。|服务器繁忙，请稍后再试。
Belum bisa tersambung. Cek internetmu, lalu coba lagi.|Can't connect. Check your internet, then try again.|Belum dapat bersambung. Semak internet anda, kemudian cuba lagi.|No se pudo conectar. Revisa tu internet e inténtalo de nuevo.|Não foi possível conectar. Confira sua internet e tente de novo.|Connexion impossible. Vérifie ton internet, puis réessaie.|接続できません。インターネットを確認してもう一度お試しください。|无法连接。请检查网络后重试。
Waktu masuk dengan Google habis. Coba sekali lagi.|Google sign-in timed out. Try once more.|Masa masuk dengan Google tamat. Cuba sekali lagi.|Se agotó el tiempo para entrar con Google. Inténtalo otra vez.|O tempo para entrar com o Google acabou. Tente mais uma vez.|La connexion avec Google a expiré. Réessaie.|Googleログインの時間が切れました。もう一度お試しください。|Google登录超时，请再试一次。
Masuk dengan Google dibatalkan.|Google sign-in canceled.|Masuk dengan Google dibatalkan.|Se canceló la entrada con Google.|Entrada com o Google cancelada.|Connexion avec Google annulée.|Googleログインをキャンセルしました。|已取消Google登录。
Itu bukan akun Google yang terkait dengan akun ini.|That's not the Google account linked to this account.|Itu bukan akaun Google yang dipautkan dengan akaun ini.|Esa no es la cuenta de Google vinculada a esta cuenta.|Essa não é a conta do Google vinculada a esta conta.|Ce n'est pas le compte Google associé à ce compte.|このアカウントに連携しているGoogleアカウントではありません。|这不是与此账号绑定的Google账号。
Akun Google itu sudah dipakai akun lain.|That Google account is already used by another account.|Akaun Google itu sudah digunakan oleh akaun lain.|Esa cuenta de Google ya la usa otra cuenta.|Essa conta do Google já é usada por outra conta.|Ce compte Google est déjà utilisé par un autre compte.|そのGoogleアカウントは別のアカウントで使われています。|该Google账号已被其他账号使用。
Akun ini sudah punya akun Google.|This account already has a Google account.|Akaun ini sudah ada akaun Google.|Esta cuenta ya tiene una cuenta de Google.|Esta conta já tem uma conta do Google.|Ce compte a déjà un compte Google.|このアカウントには既にGoogleが連携されています。|该账号已绑定Google账号。
Email akun Google itu sudah terdaftar. Masuk dengan email dulu, lalu kaitkan Google dari profilmu.|That Google account's email is already registered. Sign in with email first, then link Google from your profile.|E-mel akaun Google itu sudah berdaftar. Masuk dengan e-mel dahulu, kemudian pautkan Google dari profil anda.|El correo de esa cuenta de Google ya está registrado. Entra primero con tu correo y vincula Google desde tu perfil.|O e-mail dessa conta do Google já está cadastrado. Entre primeiro com o e-mail e vincule o Google no seu perfil.|L'e-mail de ce compte Google est déjà inscrit. Connecte-toi d'abord par e-mail, puis associe Google depuis ton profil.|そのGoogleアカウントのメールは登録済みです。先にメールでログインし、プロフィールからGoogleを連携してください。|该Google账号的邮箱已注册。请先用邮箱登录，再在资料页绑定Google。
Google belum bisa dihubungi. Coba lagi sebentar.|Can't reach Google. Try again shortly.|Google belum dapat dihubungi. Cuba lagi sebentar.|No se pudo contactar con Google. Inténtalo en un momento.|Não foi possível contatar o Google. Tente de novo em instantes.|Impossible de joindre Google. Réessaie dans un instant.|Googleに接続できません。しばらくしてお試しください。|无法连接Google，请稍后再试。
Sembunyikan password|Hide password|Sembunyikan kata laluan|Ocultar contraseña|Ocultar senha|Masquer le mot de passe|パスワードを隠す|隐藏密码
Lihat password|Show password|Lihat kata laluan|Mostrar contraseña|Mostrar senha|Afficher le mot de passe|パスワードを表示|显示密码
Terlalu lemah|Too weak|Terlalu lemah|Muy débil|Fraca demais|Trop faible|弱すぎます|太弱
Cukup|Okay|Memadai|Aceptable|Razoável|Correct|普通|一般
Kuat|Strong|Kuat|Fuerte|Forte|Solide|強い|强
Sangat kuat|Very strong|Sangat kuat|Muy fuerte|Muito forte|Très solide|とても強い|很强
Halo, {n}!|Hi, {n}!|Hai, {n}!|¡Hola, {n}!|Olá, {n}!|Salut, {n} !|{n}さん、こんにちは！|你好，{n}！
Ingat aku|Remember me|Ingat saya|Recordarme|Lembrar de mim|Se souvenir de moi|ログインを保持|记住我
Masuk otomatis saat game dibuka lagi di perangkat ini.|Sign in automatically next time on this device.|Masuk secara automatik apabila permainan dibuka lagi pada peranti ini.|Entrar automáticamente la próxima vez en este dispositivo.|Entrar automaticamente da próxima vez neste dispositivo.|Connexion automatique la prochaine fois sur cet appareil.|次回からこの端末で自動ログインします。|下次在本设备上自动登录。
Kaitkan akunmu|Link your account|Pautkan akaun anda|Vincula tu cuenta|Vincule sua conta|Associe ton compte|アカウントを連携|绑定你的账号
Progresmu tetap utuh. Setelah dikaitkan, kamu bisa melanjutkannya di perangkat lain.|Your progress stays intact. Once linked, you can continue on other devices.|Kemajuan anda kekal. Selepas dipautkan, anda boleh menyambungnya pada peranti lain.|Tu progreso se mantiene. Al vincularla podrás seguir en otros dispositivos.|Seu progresso continua intacto. Depois de vincular, você pode continuar em outros dispositivos.|Ta progression reste intacte. Une fois associée, tu peux la reprendre sur d'autres appareils.|進行状況はそのままです。連携すると別の端末でも続きを遊べます。|你的进度保持不变。绑定后可在其他设备上继续。
Selamat datang|Welcome|Selamat datang|Te damos la bienvenida|Boas-vindas|Bienvenue|ようこそ|欢迎
Main langsung sebagai tamu, atau masuk supaya progresmu ikut ke perangkat lain.|Jump in as a guest, or sign in to take your progress to other devices.|Terus main sebagai tetamu, atau masuk supaya kemajuan anda dibawa ke peranti lain.|Juega ya como invitado, o entra para llevar tu progreso a otros dispositivos.|Jogue já como convidado, ou entre para levar seu progresso a outros dispositivos.|Joue tout de suite en invité, ou connecte-toi pour retrouver ta progression sur d'autres appareils.|ゲストですぐに遊ぶか、ログインして別の端末でも続きを遊べます。|可直接以游客身份游玩，或登录以便在其他设备上继续进度。
Main sebagai tamu|Play as a guest|Main sebagai tetamu|Jugar como invitado|Jogar como convidado|Jouer en invité|ゲストで遊ぶ|以游客身份游玩
Selamat bermain!|Have fun!|Selamat bermain!|¡A disfrutar!|Bom jogo!|Amuse-toi bien !|楽しんでください！|祝你玩得开心！
Kaitkan Google|Link Google|Pautkan Google|Vincular Google|Vincular o Google|Associer Google|Googleを連携|绑定Google
Daftar dengan email|Sign up with email|Daftar dengan e-mel|Registrarse con correo|Cadastrar com e-mail|S'inscrire par e-mail|メールで登録|用邮箱注册
Masuk dengan email|Sign in with email|Masuk dengan e-mel|Entrar con correo|Entrar com e-mail|Se connecter par e-mail|メールでログイン|用邮箱登录
Progres tamu tersimpan di browser ini, dan bisa dikaitkan ke akun kapan saja.|Guest progress is kept in this browser, and you can link it to an account any time.|Kemajuan tetamu disimpan dalam pelayar ini, dan boleh dipautkan ke akaun bila-bila masa.|El progreso de invitado se guarda en este navegador y puedes vincularlo a una cuenta cuando quieras.|O progresso de convidado fica neste navegador, e você pode vinculá-lo a uma conta quando quiser.|La progression invité reste dans ce navigateur, et tu peux l'associer à un compte quand tu veux.|ゲストの進行状況はこのブラウザに保存され、いつでもアカウントに連携できます。|游客进度保存在此浏览器中，可随时绑定到账号。
Punya kode akun lama?|Have an old account code?|Ada kod akaun lama?|¿Tienes un código de cuenta antiguo?|Tem um código de conta antigo?|Tu as un ancien code de compte ?|旧アカウントコードをお持ちですか？|有旧的账号代码？
Lupa password?|Forgot password?|Lupa kata laluan?|¿Olvidaste tu contraseña?|Esqueceu a senha?|Mot de passe oublié ?|パスワードを忘れた？|忘记密码？
Belum punya akun?|No account yet?|Belum ada akaun?|¿Aún no tienes cuenta?|Ainda não tem conta?|Pas encore de compte ?|アカウントがない？|还没有账号？
Daftar|Sign up|Daftar|Registrarse|Cadastrar|S'inscrire|登録|注册
Semua progresmu sekarang ikut ke akun ini.|All your current progress moves into this account.|Semua kemajuan anda sekarang dibawa ke akaun ini.|Todo tu progreso actual pasa a esta cuenta.|Todo o seu progresso atual vai para esta conta.|Toute ta progression actuelle est transférée sur ce compte.|今の進行状況はすべてこのアカウントに引き継がれます。|你当前的全部进度都会转入此账号。
Ulangi password|Repeat password|Ulang kata laluan|Repite la contraseña|Repita a senha|Répète le mot de passe|パスワード（確認）|再次输入密码
Akunmu sudah jadi. Selamat datang, {n}!|Your account is ready. Welcome, {n}!|Akaun anda sudah siap. Selamat datang, {n}!|Tu cuenta está lista. ¡Hola, {n}!|Sua conta está pronta. Olá, {n}!|Ton compte est prêt. Bienvenue, {n} !|アカウントができました。{n}さん、ようこそ！|账号已创建。欢迎你，{n}！
Sudah punya akun?|Already have an account?|Sudah ada akaun?|¿Ya tienes cuenta?|Já tem conta?|Déjà un compte ?|アカウントをお持ちですか？|已有账号？
Cek emailmu|Check your email|Semak e-mel anda|Revisa tu correo|Confira seu e-mail|Vérifie tes e-mails|メールを確認してください|查看你的邮箱
Mulai main|Start playing|Mula bermain|Empezar a jugar|Começar a jogar|Commencer à jouer|プレイ開始|开始游玩
Kami mengirim link verifikasi ke {e}. Buka link itu dalam 24 jam. Sambil menunggu, kamu sudah bisa main.|We sent a verification link to {e}. Open it within 24 hours. You can play in the meantime.|Kami menghantar pautan pengesahan ke {e}. Buka pautan itu dalam 24 jam. Sementara menunggu, anda sudah boleh bermain.|Enviamos un enlace de verificación a {e}. Ábrelo en 24 horas. Mientras tanto, ya puedes jugar.|Enviamos um link de verificação para {e}. Abra em até 24 horas. Enquanto isso, você já pode jogar.|Nous avons envoyé un lien de vérification à {e}. Ouvre-le sous 24 heures. En attendant, tu peux déjà jouer.|{e}に確認リンクを送りました。24時間以内に開いてください。その間もプレイできます。|验证链接已发送到{e}，请在24小时内打开。等待期间即可开始游玩。
Lupa password|Forgot password|Lupa kata laluan|Contraseña olvidada|Esqueci a senha|Mot de passe oublié|パスワードを忘れた|忘记密码
Tulis email akunmu. Kami kirim link untuk membuat password baru.|Enter your account's email. We'll send a link to set a new password.|Tulis e-mel akaun anda. Kami akan hantar pautan untuk membuat kata laluan baharu.|Escribe el correo de tu cuenta. Te enviaremos un enlace para crear una nueva contraseña.|Digite o e-mail da sua conta. Enviaremos um link para criar uma nova senha.|Saisis l'e-mail de ton compte. Nous t'enverrons un lien pour choisir un nouveau mot de passe.|アカウントのメールを入力してください。新しいパスワードを設定するリンクを送ります。|输入账号邮箱，我们会发送设置新密码的链接。
Kirim link|Send link|Hantar pautan|Enviar enlace|Enviar link|Envoyer le lien|リンクを送る|发送链接
Kembali ke halaman masuk|Back to sign in|Kembali ke halaman masuk|Volver a entrar|Voltar para entrar|Retour à la connexion|ログインに戻る|返回登录
Kalau {e} terdaftar, link untuk membuat password baru sudah dikirim. Link itu berlaku 30 menit.|If {e} has an account, a link to set a new password is on its way. It works for 30 minutes.|Jika {e} berdaftar, pautan untuk membuat kata laluan baharu telah dihantar. Pautan itu sah selama 30 minit.|Si {e} está registrado, ya enviamos un enlace para crear una nueva contraseña. Sirve durante 30 minutos.|Se {e} tiver conta, já enviamos um link para criar uma nova senha. Ele vale por 30 minutos.|Si {e} a un compte, un lien pour choisir un nouveau mot de passe vient d'être envoyé. Il est valable 30 minutes.|{e}が登録済みなら、新しいパスワードを設定するリンクを送りました。有効期限は30分です。|如果{e}已注册，设置新密码的链接已发送，30分钟内有效。
Setelah disimpan, semua perangkat lain harus masuk lagi.|Once saved, all other devices must sign in again.|Selepas disimpan, semua peranti lain perlu masuk semula.|Al guardarla, los demás dispositivos deberán volver a entrar.|Depois de salvar, todos os outros dispositivos terão que entrar de novo.|Une fois enregistré, tous les autres appareils devront se reconnecter.|保存すると、ほかの端末はすべて再ログインが必要です。|保存后，所有其他设备都需要重新登录。
Password baru tersimpan. Kamu sudah masuk.|New password saved. You're signed in.|Kata laluan baharu disimpan. Anda sudah masuk.|Nueva contraseña guardada. Ya has entrado.|Nova senha salva. Você já entrou.|Nouveau mot de passe enregistré. Tu es connecté.|新しいパスワードを保存しました。ログイン済みです。|新密码已保存，你已登录。
Link tidak berlaku|Link not valid|Pautan tidak sah|Enlace no válido|Link inválido|Lien non valide|リンクが無効です|链接无效
Link ini sudah kedaluwarsa atau sudah dipakai.|This link has expired or was already used.|Pautan ini telah tamat tempoh atau sudah digunakan.|Este enlace caducó o ya se usó.|Este link expirou ou já foi usado.|Ce lien a expiré ou a déjà servi.|このリンクは期限切れか使用済みです。|该链接已过期或已使用。
Minta link baru|Request a new link|Minta pautan baharu|Pedir un enlace nuevo|Pedir um novo link|Demander un nouveau lien|新しいリンクを請求|获取新链接
Dulu akun dibuka dengan kode 16 huruf dan angka. Tulis kodenya di sini, lalu kaitkan email atau Google supaya kode itu tidak perlu lagi.|Accounts used to open with a 16-character code. Enter it here, then link an email or Google so you no longer need it.|Dahulu akaun dibuka dengan kod 16 huruf dan nombor. Tulis kod itu di sini, kemudian pautkan e-mel atau Google supaya kod itu tidak diperlukan lagi.|Antes las cuentas se abrían con un código de 16 caracteres. Escríbelo aquí y vincula un correo o Google para no necesitarlo más.|Antes as contas abriam com um código de 16 caracteres. Digite-o aqui e vincule um e-mail ou o Google para não precisar mais dele.|Avant, les comptes s'ouvraient avec un code de 16 caractères. Saisis-le ici, puis associe un e-mail ou Google pour ne plus en avoir besoin.|以前は16文字のコードでアカウントを開いていました。ここに入力し、メールかGoogleを連携すればコードは不要になります。|以前账号用16位代码打开。在此输入代码，再绑定邮箱或Google，以后就不再需要它。
Buka akun|Open account|Buka akaun|Abrir cuenta|Abrir conta|Ouvrir le compte|アカウントを開く|打开账号
Progres mana yang dipakai?|Which progress should we use?|Kemajuan mana yang digunakan?|¿Qué progreso usamos?|Qual progresso usar?|Quelle progression utiliser ?|どちらの進行状況を使いますか？|使用哪份进度？
Akun {n} sudah punya progres. Bandingkan dulu, belum ada yang diubah.|{n}'s account already has progress. Compare them first, nothing has changed yet.|Akaun {n} sudah ada kemajuan. Bandingkan dahulu, belum ada yang diubah.|La cuenta de {n} ya tiene progreso. Compáralos, aún no se ha cambiado nada.|A conta de {n} já tem progresso. Compare antes, nada foi alterado ainda.|Le compte de {n} a déjà une progression. Compare d'abord, rien n'a encore changé.|{n}のアカウントには既に進行状況があります。まず比べてください。まだ何も変更されていません。|{n}的账号已有进度。请先比较，目前尚未做任何更改。
Level|Level|Tahap|Nivel|Nível|Niveau|レベル|等级
Koin|Coins|Syiling|Monedas|Moedas|Pièces|コイン|金币
Mutiara|Pearls|Mutiara|Perlas|Pérolas|Perles|真珠|珍珠
Terakhir main|Last played|Kali terakhir main|Última partida|Última partida|Dernière partie|最後にプレイ|上次游玩
Akun tujuan|Your account|Akaun tujuan|Tu cuenta|Sua conta|Ton compte|アカウント側|目标账号
Gabungkan|Merge|Gabungkan|Combinar|Juntar|Fusionner|統合する|合并
Pakai progres akun|Use account progress|Guna kemajuan akaun|Usar el de la cuenta|Usar o da conta|Utiliser celle du compte|アカウント側を使う|使用账号进度
Pakai progres perangkat ini|Use this device's progress|Guna kemajuan peranti ini|Usar el de este dispositivo|Usar o deste dispositivo|Utiliser celle de cet appareil|この端末側を使う|使用本设备进度
Gabungkan keduanya|Merge both|Gabungkan kedua-duanya|Combinar ambos|Juntar os dois|Fusionner les deux|両方を統合|合并两份进度
Barang, jurus, piala, dan rekor disatukan. Koin mengikuti progres yang lebih jauh.|Items, powers, trophies, and records are combined. Coins follow whichever progress is further along.|Barang, jurus, piala, dan rekod digabungkan. Syiling mengikut kemajuan yang lebih jauh.|Se unen objetos, poderes, trofeos y récords. Las monedas siguen al progreso más avanzado.|Itens, poderes, troféus e recordes são reunidos. As moedas seguem o progresso mais avançado.|Objets, pouvoirs, trophées et records sont réunis. Les pièces suivent la progression la plus avancée.|アイテム、奥義、トロフィー、記録をまとめます。コインはより進んだ方に合わせます。|物品、绝技、奖杯和纪录会合并。金币以进度更靠前的一份为准。
Progres di perangkat ini diganti dengan milik akun.|This device's progress is replaced by the account's.|Kemajuan pada peranti ini diganti dengan milik akaun.|El progreso de este dispositivo se reemplaza por el de la cuenta.|O progresso deste dispositivo é substituído pelo da conta.|La progression de cet appareil est remplacée par celle du compte.|この端末の進行状況をアカウントのもので置き換えます。|本设备的进度会被账号进度替换。
Progres di akun diganti dengan yang ada di sini.|The account's progress is replaced by what's here.|Kemajuan dalam akaun diganti dengan yang ada di sini.|El progreso de la cuenta se reemplaza por el de aquí.|O progresso da conta é substituído pelo daqui.|La progression du compte est remplacée par celle d'ici.|アカウントの進行状況をここのもので置き換えます。|账号中的进度会被此处的进度替换。
Batal masuk|Cancel sign-in|Batal masuk|Cancelar la entrada|Cancelar entrada|Annuler la connexion|ログインをやめる|取消登录
Progres yang tidak dipakai disimpan 30 hari, dan bisa dikembalikan dari profilmu.|Unused progress is kept for 30 days and can be restored from your profile.|Kemajuan yang tidak digunakan disimpan 30 hari, dan boleh dipulihkan dari profil anda.|El progreso que no uses se guarda 30 días y puedes restaurarlo desde tu perfil.|O progresso não usado fica guardado por 30 dias e pode ser restaurado no seu perfil.|La progression non utilisée est conservée 30 jours et peut être restaurée depuis ton profil.|使わなかった進行状況は30日間保存され、プロフィールから復元できます。|未使用的进度会保留30天，可在资料页恢复。
Batal masuk. Progresmu di perangkat ini tidak berubah.|Sign-in canceled. Your progress on this device hasn't changed.|Batal masuk. Kemajuan anda pada peranti ini tidak berubah.|Entrada cancelada. Tu progreso en este dispositivo no cambió.|Entrada cancelada. Seu progresso neste dispositivo não mudou.|Connexion annulée. Ta progression sur cet appareil n'a pas changé.|ログインをやめました。この端末の進行状況は変わっていません。|已取消登录。本设备上的进度没有变化。
Link verifikasi sudah dikirim. Cek emailmu.|Verification link sent. Check your email.|Pautan pengesahan telah dihantar. Semak e-mel anda.|Enlace de verificación enviado. Revisa tu correo.|Link de verificação enviado. Confira seu e-mail.|Lien de vérification envoyé. Vérifie tes e-mails.|確認リンクを送りました。メールを確認してください。|验证链接已发送，请查看邮箱。
Email belum bisa dikirim dari sini. Coba lagi nanti.|Email can't be sent from here right now. Try again later.|E-mel belum dapat dihantar dari sini. Cuba lagi nanti.|Ahora no se puede enviar el correo. Inténtalo más tarde.|Não foi possível enviar o e-mail agora. Tente mais tarde.|L'e-mail ne peut pas être envoyé pour l'instant. Réessaie plus tard.|今はメールを送れません。後でお試しください。|暂时无法发送邮件，请稍后再试。
Email terverifikasi. Akunmu sekarang aman.|Email verified. Your account is now secure.|E-mel disahkan. Akaun anda kini selamat.|Correo verificado. Tu cuenta ya está protegida.|E-mail verificado. Sua conta agora está protegida.|E-mail vérifié. Ton compte est maintenant protégé.|メールを確認しました。アカウントは安全です。|邮箱已验证，你的账号现在很安全。
Google sudah terkait. Progresmu aman.|Google linked. Your progress is safe.|Google telah dipautkan. Kemajuan anda selamat.|Google vinculado. Tu progreso está a salvo.|Google vinculado. Seu progresso está seguro.|Google associé. Ta progression est en sécurité.|Googleを連携しました。進行状況は安全です。|已绑定Google，你的进度很安全。
Penawaran harian|Daily offers|Tawaran harian|Ofertas del día|Ofertas do dia|Offres du jour|本日のセール|每日特惠
Empat barang dengan potongan harga. Pilihannya ganti tiap hari.|Four discounted items. The selection changes every day.|Empat barang dengan potongan harga. Pilihannya bertukar setiap hari.|Cuatro objetos rebajados. La selección cambia cada día.|Quatro itens com desconto. A seleção muda todo dia.|Quatre objets en promo. La sélection change chaque jour.|4つの商品が割引中。毎日入れ替わります。|四件折扣商品，每天更换。
Perkuat perahumu, dan beri nama di lambungnya.|Upgrade your boat and paint a name on its hull.|Perkuat perahu anda, dan namakan pada badannya.|Mejora tu barco y ponle nombre en el casco.|Melhore seu barco e dê um nome ao casco.|Améliore ton bateau et inscris un nom sur sa coque.|ボートを強化し、船体に名前を入れよう。|强化你的船，并在船身写上名字。
Satu jurus dibawa di tiap balapan. Makin tinggi tingkatnya, makin kuat.|You bring one power to each race. Higher levels hit harder.|Satu jurus dibawa dalam setiap perlumbaan. Lebih tinggi tahapnya, lebih kuat.|Llevas un poder a cada carrera. A más nivel, más fuerza.|Você leva um poder a cada corrida. Quanto maior o nível, mais forte.|Tu emportes un pouvoir par course. Plus son niveau est haut, plus il est fort.|レースに持ち込める奥義は1つ。レベルが高いほど強力です。|每场比赛可带一个绝技，等级越高越强。
Skin perahu|Boat skins|Kulit perahu|Diseños del barco|Visuais do barco|Habillages du bateau|ボートスキン|船只外观
Warna, ukiran, dan hiasan. Tekan untuk mencobanya di perahumu.|Colors, carvings, and ornaments. Tap one to try it on your boat.|Warna, ukiran, dan hiasan. Tekan untuk mencubanya pada perahu anda.|Colores, tallados y adornos. Toca uno para probarlo en tu barco.|Cores, entalhes e enfeites. Toque para testar no seu barco.|Couleurs, gravures et ornements. Touche pour les essayer sur ton bateau.|カラー、彫刻、飾り。タップするとボートで試せます。|颜色、雕纹和装饰。点击即可在船上试用。
Kostum karakter|Character outfits|Kostum watak|Trajes|Trajes|Tenues|衣装|角色服装
Baju anak pacu, dan baju penari di haluan.|Outfits for the paddlers and for the dancer at the bow.|Baju anak pacu, dan baju penari di haluan.|Ropa para los remeros y para el bailarín de proa.|Roupas dos remadores e do dançarino na proa.|Tenues des rameurs et du danseur à la proue.|漕ぎ手と、舳先の踊り手の衣装です。|桨手与船头舞者的服装。
Efek dayung|Paddle effects|Kesan dayung|Efectos de remo|Efeitos de remo|Effets de pagaie|パドルエフェクト|划桨特效
Percikan di ujung dayung, di tiap kayuhan.|Sparks at the tip of the paddle on every stroke.|Percikan di hujung dayung, pada setiap kayuhan.|Destellos en la punta del remo con cada palada.|Faíscas na ponta do remo a cada remada.|Des étincelles au bout de la pagaie à chaque coup.|漕ぐたびにパドルの先がきらめきます。|每划一桨，桨尖都会飞溅特效。
Inventaris|Inventory|Inventori|Inventario|Inventário|Inventaire|所持品|背包
Semua yang sudah kamu punya.|Everything you own.|Semua yang sudah anda miliki.|Todo lo que tienes.|Tudo o que você tem.|Tout ce que tu possèdes.|持っているものすべて。|你拥有的全部物品。
Didapat dari balapan. Untuk upgrade dan barang.|Earned in races. Spend them on upgrades and items.|Diperoleh daripada perlumbaan. Untuk naik taraf dan barang.|Se ganan en carreras. Sirven para mejoras y objetos.|Ganhas em corridas. Servem para melhorias e itens.|Gagnées en course. Pour les améliorations et les objets.|レースで獲得。強化やアイテムに使えます。|通过比赛获得，用于升级和购买物品。
Didapat dari tantangan harian dan piala. Untuk Peti Roh dan penampilan jurus.|Earned from daily challenges and trophies. Spend them on Spirit Chests and power looks.|Diperoleh daripada cabaran harian dan piala. Untuk Peti Roh dan penampilan jurus.|Se ganan con desafíos diarios y trofeos. Sirven para Cofres Espirituales y aspectos de poderes.|Ganhas em desafios diários e troféus. Servem para Baús Espirituais e visuais de poderes.|Gagnées aux défis du jour et avec les trophées. Pour les Coffres des esprits et l'apparence des pouvoirs.|デイリーチャレンジとトロフィーで獲得。精霊の宝箱と奥義の見た目に使えます。|通过每日挑战和奖杯获得，用于灵匣和绝技外观。
Bundle spesial|Special bundles|Bundle istimewa|Paquetes especiales|Pacotes especiais|Lots spéciaux|特別バンドル|特惠礼包
Satu set dengan harga lebih murah. Yang sudah kamu punya tidak ikut dibayar.|A full set for less. You don't pay for pieces you already own.|Satu set dengan harga lebih murah. Yang sudah anda miliki tidak perlu dibayar.|Un conjunto por menos. No pagas lo que ya tienes.|Um conjunto por menos. Você não paga o que já tem.|Un ensemble à prix réduit. Tu ne paies pas ce que tu as déjà.|セットでお得。既に持っているものの分は支払いません。|整套更优惠，已拥有的部分无需付款。
Anak pacu|Paddlers|Anak pacu|Remeros|Remadores|Rameurs|漕ぎ手|桨手
Semua|All|Semua|Todo|Tudo|Tout|すべて|全部
Perahu|Boat|Perahu|Barco|Barco|Bateau|ボート|船只
Kostum|Outfits|Kostum|Trajes|Trajes|Tenues|衣装|服装
Efek|Effects|Kesan|Efectos|Efeitos|Effets|エフェクト|特效
Warna perahu|Boat color|Warna perahu|Color del barco|Cor do barco|Couleur du bateau|ボートの色|船只颜色
Ukiran perahu|Boat carving|Ukiran perahu|Tallado del barco|Entalhe do barco|Gravure du bateau|ボートの彫刻|船只雕纹
Hiasan perahu|Boat ornament|Hiasan perahu|Adorno del barco|Enfeite do barco|Ornement du bateau|ボートの飾り|船只装饰
Baju anak pacu|Paddler outfit|Baju anak pacu|Ropa de remeros|Roupa dos remadores|Tenue des rameurs|漕ぎ手の衣装|桨手服装
Baju penari|Dancer outfit|Baju penari|Ropa del bailarín|Roupa do dançarino|Tenue du danseur|踊り手の衣装|舞者服装
Penampilan jurus|Power look|Penampilan jurus|Aspecto de poder|Visual do poder|Apparence du pouvoir|奥義の見た目|绝技外观
Upgrade perahu|Boat upgrade|Naik taraf perahu|Mejora del barco|Melhoria do barco|Amélioration du bateau|ボート強化|船只升级
Bundle|Bundle|Bundle|Paquete|Pacote|Lot|バンドル|礼包
Juara|Champion|Juara|Campeón|Campeão|Champion|優勝|冠军
Bandingkan|Compare|Bandingkan|Comparar|Comparar|Comparer|比べる|比较
Pilihanmu|Your pick|Pilihan anda|Tu elección|Sua escolha|Ton choix|選択中|你的选择
Tambahan laju {n} km/jam|Adds {n} km/h|Tambahan laju {n} km/j|Suma {n} km/h|Soma {n} km/h|Ajoute {n} km/h|速度 +{n} km/h|速度 +{n} 公里/时
Beli|Buy|Beli|Comprar|Comprar|Acheter|購入|购买
Kurang {k} lagi.|You need {k} more.|Kurang {k} lagi.|Te faltan {k}.|Faltam {k}.|Il manque {k}.|あと{k}必要です。|还差{k}。
Penampilannya sudah ada. Jurusnya belum kamu punya.|You have the look, but not the power yet.|Penampilannya sudah ada. Jurusnya belum anda miliki.|Tienes el aspecto, pero aún no el poder.|Você tem o visual, mas ainda não o poder.|Tu as l'apparence, mais pas encore le pouvoir.|見た目はありますが、奥義はまだ持っていません。|已有外观，但还没有该绝技。
Naik tingkat|Level up|Naik tahap|Subir de nivel|Subir de nível|Monter de niveau|レベルアップ|提升等级
Semua isinya sudah kamu punya.|You own everything in it.|Semua isinya sudah anda miliki.|Ya tienes todo lo que incluye.|Você já tem tudo o que vem nele.|Tu possèdes déjà tout son contenu.|中身はすべて持っています。|其中的物品你已全部拥有。
Saldomu tidak cukup.|You don't have enough.|Baki anda tidak mencukupi.|No tienes saldo suficiente.|Seu saldo não é suficiente.|Ton solde est insuffisant.|残高が足りません。|余额不足。
Barang ini tidak bisa dibeli lagi. Mungkin sudah kamu punya.|This item can't be bought anymore. You may already own it.|Barang ini tidak boleh dibeli lagi. Mungkin sudah anda miliki.|Este objeto ya no se puede comprar. Quizá ya lo tienes.|Este item não pode mais ser comprado. Talvez você já o tenha.|Cet objet ne peut plus être acheté. Tu l'as peut-être déjà.|この商品はもう購入できません。既に持っているかもしれません。|该物品无法再购买，你可能已经拥有。
Peti koin untuk hari ini sudah habis.|No coin chests left today.|Peti syiling untuk hari ini sudah habis.|Hoy ya no quedan cofres con monedas.|Não há mais baús por moedas hoje.|Plus de coffres à pièces aujourd'hui.|今日のコイン宝箱は終了しました。|今天的金币灵匣已开完。
Kamu perlu masuk lagi ke akunmu.|You need to sign in again.|Anda perlu masuk semula ke akaun anda.|Tienes que volver a entrar en tu cuenta.|Você precisa entrar de novo na sua conta.|Tu dois te reconnecter à ton compte.|もう一度ログインしてください。|你需要重新登录账号。
Sambungan putus. Saldomu dicocokkan lagi begitu tersambung.|Connection lost. Your balance will sync once you're back online.|Sambungan terputus. Baki anda diselaraskan semula sebaik sahaja dalam talian.|Se perdió la conexión. Tu saldo se sincronizará al volver.|Conexão perdida. Seu saldo será sincronizado quando você voltar.|Connexion perdue. Ton solde sera synchronisé dès ton retour en ligne.|接続が切れました。再接続後に残高を同期します。|连接已断开。重新联网后会同步余额。
Harga|Price|Harga|Precio|Preço|Prix|価格|价格
Saldomu|Your balance|Baki anda|Tu saldo|Seu saldo|Ton solde|残高|你的余额
Sisa setelah ini|Left after this|Baki selepas ini|Te quedará|Vai sobrar|Reste après achat|購入後の残り|购买后剩余
Masih kurang|Still missing|Masih kurang|Te falta|Ainda falta|Il manque encore|不足分|还差
Cara dapat koin|How to earn coins|Cara dapat syiling|Cómo ganar monedas|Como ganhar moedas|Comment gagner des pièces|コインの集め方|如何获得金币
Beli {n}?|Buy {n}?|Beli {n}?|¿Comprar {n}?|Comprar {n}?|Acheter {n} ?|{n}を購入しますか？|购买{n}？
Semua isi bundle sudah jadi milikmu.|Everything in the bundle is yours.|Semua isi bundle kini milik anda.|Todo el paquete es tuyo.|Tudo no pacote é seu.|Tout le contenu du lot est à toi.|バンドルの中身をすべて手に入れました。|礼包中的物品已全部归你。
{n} sudah jadi milikmu, dan langsung terpasang.|{n} is yours, and it's equipped.|{n} kini milik anda, dan terus dipasang.|{n} ya es tuyo y está equipado.|{n} é seu e já está equipado.|{n} est à toi, et déjà équipé.|{n}を手に入れて装備しました。|{n}已归你所有，并已装备。
{n} terpasang.|{n} equipped.|{n} dipasang.|{n} equipado.|{n} equipado.|{n} équipé.|{n}を装備しました。|已装备{n}。
Naikkan {n}?|Upgrade {n}?|Naikkan {n}?|¿Mejorar {n}?|Melhorar {n}?|Améliorer {n} ?|{n}を強化しますか？|升级{n}？
Naikkan|Upgrade|Naikkan|Mejorar|Melhorar|Améliorer|強化する|升级
Tingkat|Level|Tahap|Nivel|Nível|Niveau|レベル|等级
Pengaruh|Effect|Kesan|Efecto|Efeito|Effet|効果|效果
Koin ini membayar {n} salinan yang masih kurang.|These coins cover the {n} copies you're missing.|Syiling ini membayar {n} salinan yang masih kurang.|Estas monedas cubren las {n} copias que faltan.|Estas moedas cobrem as {n} cópias que faltam.|Ces pièces remplacent les {n} copies manquantes.|足りない写し{n}枚分をコインで補います。|这些金币用于补足缺少的{n}个副本。
Tambahan laju|Added speed|Tambahan laju|Velocidad extra|Velocidade extra|Vitesse ajoutée|速度アップ|额外速度
{n} km/jam|{n} km/h|{n} km/j|{n} km/h|{n} km/h|{n} km/h|{n} km/h|{n} 公里/时
{n} jam lagi|in {n} h|{n} jam lagi|en {n} h|em {n} h|dans {n} h|あと{n}時間|{n}小时后
{n} menit lagi|in {n} min|{n} minit lagi|en {n} min|em {n} min|dans {n} min|あと{n}分|{n}分钟后
Peti gratis hari ini|Today's free chest|Peti percuma hari ini|Cofre gratis de hoy|Baú grátis de hoje|Coffre gratuit du jour|今日の無料宝箱|今日免费灵匣
Belum dibuka. Sekali sehari, tanpa mutiara.|Not opened yet. Once a day, no pearls needed.|Belum dibuka. Sekali sehari, tanpa mutiara.|Sin abrir. Una vez al día, sin perlas.|Ainda fechado. Uma vez por dia, sem pérolas.|Pas encore ouvert. Une fois par jour, sans perles.|まだ開けていません。1日1回、真珠は不要です。|尚未打开。每天一次，无需珍珠。
Nama perahu tersimpan.|Boat name saved.|Nama perahu disimpan.|Nombre del barco guardado.|Nome do barco salvo.|Nom du bateau enregistré.|ボートの名前を保存しました。|船名已保存。
{k} lagi menuju {g}|{k} more to reach {g}|{k} lagi untuk {g}|{k} más para {g}|Mais {k} para {g}|Encore {k} pour {g}|{g}まであと{k}|再得{k}即可成为{g}
Gelar tertinggi|Highest title|Gelaran tertinggi|Título máximo|Título máximo|Titre le plus haut|最高の称号|最高称号
Upgrade berlaku di main sendiri dan satu tim. Di Adu perahu dan Tantangan harian semua perahu sama kuat.|Upgrades count in solo and One team races. In Boat battle and the Daily challenge, every boat is equal.|Naik taraf digunakan semasa bermain sendiri dan satu pasukan. Dalam Lawan perahu dan Cabaran harian, semua perahu sama kuat.|Las mejoras cuentan en solitario y en equipo. En Duelo de botes y en el Desafío diario, todos son iguales.|As melhorias valem sozinho e em equipe. No Duelo de barcos e no Desafio diário, todos são iguais.|Les améliorations comptent en solo et en équipe. En Duel de bateaux et au Défi du jour, tous sont à égalité.|強化はソロとチーム戦で有効。舟バトルとデイリーチャレンジでは全員同じ性能です。|升级在单人和组队中有效。船只对决和每日挑战中所有船性能相同。
{n} dari {m} barang sudah terkumpul.|{n} of {m} items collected.|{n} daripada {m} barang telah dikumpul.|{n} de {m} objetos reunidos.|{n} de {m} itens reunidos.|{n} objets réunis sur {m}.|{m}個中{n}個を収集。|已收集{n}/{m}件物品。
Tukar {a} jadi {b}|Trade {a} for {b}|Tukar {a} kepada {b}|Cambiar {a} por {b}|Trocar {a} por {b}|Échanger {a} contre {b}|{a}を{b}に交換|用{a}兑换{b}
Tukar mutiara?|Trade pearls?|Tukar mutiara?|¿Cambiar perlas?|Trocar pérolas?|Échanger des perles ?|真珠を交換しますか？|兑换珍珠？
Tukar|Trade|Tukar|Cambiar|Trocar|Échanger|交換|兑换
Tukar mutiara jadi koin|Trade pearls for coins|Tukar mutiara kepada syiling|Cambiar perlas por monedas|Trocar pérolas por moedas|Échanger des perles contre des pièces|真珠をコインに交換|用珍珠兑换金币
{k} masuk ke saldomu.|{k} added to your balance.|{k} masuk ke baki anda.|{k} añadidas a tu saldo.|{k} no seu saldo.|{k} ajoutées à ton solde.|残高に{k}を追加しました。|{k}已计入余额。
Menang balapan|Win a race|Menang perlumbaan|Ganar una carrera|Vencer uma corrida|Gagner une course|レースに勝つ|赢下比赛
Menang di Musim Pacu|Win in Race Season|Menang dalam Musim Pacu|Ganar en la Temporada|Vencer na Temporada|Gagner en Saison|シーズンで勝つ|赛季中获胜
Juara satu gelanggang|Win an arena|Juara satu gelanggang|Ganar una sede|Vencer uma arena|Remporter une arène|会場で優勝|赢下一个赛场
Juara satu musim|Win a season|Juara satu musim|Ganar una temporada|Vencer uma temporada|Remporter une saison|シーズン優勝|赢下整个赛季
Sampai finis tanpa tabrakan|Finish without a crash|Sampai ke garisan tamat tanpa pelanggaran|Llegar sin chocar|Chegar sem bater|Arriver sans choc|無事故で完走する|零碰撞到达终点
Aura sepanjang balapan|Aura earned in a race|Aura sepanjang perlumbaan|Aura durante la carrera|Aura durante a corrida|Aura gagnée en course|レース中のオーラ|比赛中获得的气场
sampai {n}|up to {n}|sehingga {n}|hasta {n}|até {n}|jusqu'à {n}|最大{n}|最多{n}
Tantangan harian selesai|Finish the daily challenge|Cabaran harian selesai|Completar el desafío diario|Concluir o desafio diário|Terminer le défi du jour|デイリーチャレンジ完走|完成每日挑战
Medali harian|Daily medal|Pingat harian|Medalla diaria|Medalha diária|Médaille du jour|デイリーメダル|每日奖牌
Tujuh hari berturut-turut|Seven days in a row|Tujuh hari berturut-turut|Siete días seguidos|Sete dias seguidos|Sept jours d'affilée|7日連続|连续七天
Penampilan kembar dari peti|Duplicate look from a chest|Penampilan pendua daripada peti|Aspecto repetido de un cofre|Visual repetido de um baú|Apparence en double d'un coffre|宝箱で重複した見た目|灵匣中的重复外观
Peti gratis berikutnya|Next free chest|Peti percuma seterusnya|Próximo cofre gratis|Próximo baú grátis|Prochain coffre gratuit|次の無料宝箱|下一个免费灵匣
Buka 10 peti?|Open 10 chests?|Buka 10 peti?|¿Abrir 10 cofres?|Abrir 10 baús?|Ouvrir 10 coffres ?|宝箱を10個開けますか？|打开10个灵匣？
Buka 1 peti?|Open 1 chest?|Buka 1 peti?|¿Abrir 1 cofre?|Abrir 1 baú?|Ouvrir 1 coffre ?|宝箱を1個開けますか？|打开1个灵匣？
Buka|Open|Buka|Abrir|Abrir|Ouvrir|開ける|打开
{h} sekarang ada di Inventaris.|{h} is now in your Inventory.|{h} kini ada dalam Inventori.|{h} ya está en tu Inventario.|{h} já está no seu Inventário.|{h} est maintenant dans ton Inventaire.|{h}を所持品に追加しました。|{h}已放入背包。
Hasil balapan ini tidak bisa dicatat server, jadi hadiahnya tidak masuk.|The server couldn't record this race, so its reward wasn't added.|Keputusan perlumbaan ini tidak dapat direkodkan pelayan, jadi hadiahnya tidak masuk.|El servidor no pudo registrar esta carrera, así que no se sumó la recompensa.|O servidor não conseguiu registrar esta corrida, então a recompensa não entrou.|Le serveur n'a pas pu enregistrer cette course, la récompense n'a donc pas été ajoutée.|サーバーがこのレースを記録できなかったため、報酬は追加されませんでした。|服务器未能记录这场比赛，因此奖励没有发放。
Link tersalin. Kirim ke temanmu.|Link copied. Send it to your friends.|Pautan disalin. Hantar kepada rakan anda.|Enlace copiado. Envíalo a tus amigos.|Link copiado. Envie aos seus amigos.|Lien copié. Envoie-le à tes amis.|リンクをコピーしました。フレンドに送ってください。|链接已复制。发给好友吧。
Shop|Shop|Kedai|Tienda|Loja|Boutique|ショップ|商店
Lihat semua|See all|Lihat semua|Ver todo|Ver tudo|Tout voir|すべて見る|查看全部
Geser untuk memutar|Drag to rotate|Seret untuk memutar|Arrastra para girar|Arraste para girar|Glisse pour tourner|ドラッグで回転|拖动旋转
Player ID kamu:|Your Player ID:|Player ID anda:|Tu Player ID:|Seu Player ID:|Ton Player ID :|あなたのプレイヤーID：|你的玩家ID：
Player ID teman|Friend's Player ID|Player ID rakan|Player ID de un amigo|Player ID de um amigo|Player ID d'un ami|フレンドのプレイヤーID|好友的玩家ID
Profil pemain|Player profile|Profil pemain|Perfil del jugador|Perfil do jogador|Profil du joueur|プレイヤープロフィール|玩家资料
Profil|Profile|Profil|Perfil|Perfil|Profil|プロフィール|资料
Pencapaian|Achievements|Pencapaian|Logros|Conquistas|Succès|実績|成就
Akun dan keamanan|Account and security|Akaun dan keselamatan|Cuenta y seguridad|Conta e segurança|Compte et sécurité|アカウントと安全|账号与安全
Aura dari tiap balapan jadi koin untuk upgrade, jurus, dan hiasan.|Aura from every race turns into coins for upgrades, powers, and ornaments.|Aura daripada setiap perlumbaan menjadi syiling untuk naik taraf, jurus, dan hiasan.|El aura de cada carrera se convierte en monedas para mejoras, poderes y adornos.|A aura de cada corrida vira moedas para melhorias, poderes e enfeites.|L'aura de chaque course devient des pièces pour les améliorations, pouvoirs et ornements.|レースのオーラはコインになり、強化、奥義、飾りに使えます。|每场比赛的气场会变成金币，用于升级、绝技和装饰。
Semua barangmu ada di Inventaris. Ketuk satu barang untuk memakainya.|All your items are in the Inventory. Tap one to use it.|Semua barang anda ada dalam Inventori. Ketik satu barang untuk memakainya.|Todos tus objetos están en el Inventario. Toca uno para usarlo.|Todos os seus itens estão no Inventário. Toque em um para usar.|Tous tes objets sont dans l'Inventaire. Touches-en un pour l'utiliser.|アイテムはすべて所持品にあります。タップして使いましょう。|你的物品都在背包里，点击即可使用。
Progres tersimpan otomatis, juga saat kamu main sebagai tamu.|Progress saves automatically, even when you play as a guest.|Kemajuan disimpan secara automatik, juga semasa anda bermain sebagai tetamu.|El progreso se guarda solo, también si juegas como invitado.|O progresso é salvo sozinho, mesmo jogando como convidado.|La progression s'enregistre toute seule, même en invité.|進行状況はゲストでも自動保存されます。|进度会自动保存，游客也一样。
Kaitkan email atau Google di profilmu supaya progresnya bisa dibuka di perangkat lain.|Link an email or Google in your profile to open your progress on other devices.|Pautkan e-mel atau Google dalam profil anda supaya kemajuan boleh dibuka pada peranti lain.|Vincula un correo o Google en tu perfil para abrir tu progreso en otros dispositivos.|Vincule um e-mail ou o Google no seu perfil para abrir o progresso em outros dispositivos.|Associe un e-mail ou Google dans ton profil pour retrouver ta progression sur d'autres appareils.|プロフィールでメールかGoogleを連携すると、別の端末でも続きを遊べます。|在资料页绑定邮箱或Google，即可在其他设备上打开进度。
Air sungai|River water|Air sungai|Agua del río|Água do rio|Eau de rivière|川の水|河水
Buih salju|Snow foam|Buih salji|Espuma de nieve|Espuma de neve|Écume de neige|雪の泡|雪沫
Percik emas|Gold sparks|Percik emas|Chispas doradas|Faíscas douradas|Étincelles d'or|金のしぶき|金色飞溅
Arus biru|Blue current|Arus biru|Corriente azul|Correnteza azul|Courant bleu|青い流れ|蓝色激流
Daun giok|Jade leaves|Daun jed|Hojas de jade|Folhas de jade|Feuilles de jade|翡翠の葉|翡翠叶
Bara api|Embers|Bara api|Brasas|Brasas|Braises|火の粉|火焰余烬
Kertas pesta|Confetti|Kertas pesta|Confeti|Confete|Confettis|紙吹雪|彩纸
Kabut ungu|Purple mist|Kabus ungu|Niebla púrpura|Névoa roxa|Brume violette|紫の霧|紫色迷雾
Paket Anak Tepian|Riverside Kid Pack|Pakej Anak Tepian|Paquete Novato del río|Pacote Novato do rio|Lot Enfant du rivage|川辺の子パック|河岸少年礼包
Bekal pertama untuk perahu yang beda sendiri.|A first kit for a boat like no other.|Bekalan pertama untuk perahu yang tersendiri.|Lo primero para un barco distinto a todos.|O primeiro kit para um barco diferente de todos.|Un premier équipement pour un bateau unique.|自分だけのボートへの第一歩。|打造独特船只的第一步。
Paket Pesisir Riau|Riau Coast Pack|Pakej Pesisir Riau|Paquete Costa de Riau|Pacote Costa de Riau|Lot Côte de Riau|リアウ海岸パック|廖内海岸礼包
Kuning dan merah kebesaran, lengkap dengan payungnya.|Royal yellow and red, parasol included.|Kuning dan merah kebesaran, lengkap dengan payungnya.|Amarillo y rojo reales, con su parasol.|Amarelo e vermelho reais, com guarda-sol.|Jaune et rouge royaux, ombrelle comprise.|王家の黄と赤に、傘もセット。|皇家黄与红，附带礼伞。
Paket Malam Narosa|Narosa Night Pack|Pakej Malam Narosa|Paquete Noche de Narosa|Pacote Noite de Narosa|Lot Nuit de Narosa|ナロサの夜パック|纳罗萨之夜礼包
Hitam dan emas di bawah cahaya lampion.|Black and gold by lantern light.|Hitam dan emas di bawah cahaya tanglung.|Negro y oro a la luz de los farolillos.|Preto e dourado à luz das lanternas.|Noir et or à la lueur des lanternes.|ちょうちんに照らされた黒と金。|灯笼映照下的黑与金。
Paket Tiga Roh|Three Spirits Pack|Pakej Tiga Roh|Paquete Tres Espíritus|Pacote Três Espíritos|Lot Trois Esprits|三精霊パック|三灵礼包
Penampilan lain untuk harimau, buayo, dan elang.|New looks for the tiger, crocodile, and eagle.|Penampilan lain untuk harimau, buaya, dan helang.|Nuevos aspectos para el tigre, el cocodrilo y el águila.|Novos visuais para o tigre, o crocodilo e a águia.|De nouvelles apparences pour le tigre, le crocodile et l'aigle.|虎、ワニ、鷲の新しい見た目。|老虎、鳄鱼和雄鹰的新外观。
Kayuhan pertama|First stroke|Kayuhan pertama|Primera palada|Primeira remada|Premier coup de pagaie|最初のひと漕ぎ|第一桨
Selesaikan satu balapan|Finish a race|Tamatkan satu perlumbaan|Termina una carrera|Termine uma corrida|Termine une course|レースを1回完走する|完成一场比赛
Menang perdana|First win|Kemenangan pertama|Primera victoria|Primeira vitória|Première victoire|初勝利|首胜
Menangkan satu balapan|Win a race|Menangi satu perlumbaan|Gana una carrera|Vença uma corrida|Gagne une course|レースに1回勝つ|赢下一场比赛
Langganan menang|Winning habit|Langganan menang|Costumbre de ganar|Vício em vencer|Abonné à la victoire|勝利の常連|常胜将军
Menangkan 25 balapan|Win 25 races|Menangi 25 perlumbaan|Gana 25 carreras|Vença 25 corridas|Gagne 25 courses|レースに25回勝つ|赢下25场比赛
Tanpa gores|Not a scratch|Tanpa calar|Sin un rasguño|Sem um arranhão|Sans une égratignure|かすり傷ひとつなし|毫发无伤
Secepat arus|Fast as the current|Sepantas arus|Rápido como la corriente|Rápido como a correnteza|Vif comme le courant|流れの速さで|快如激流
Balapan penuh di bawah 4 menit 20 detik|Finish a full race in under 4 min 20 s|Perlumbaan penuh di bawah 4 minit 20 saat|Completa una carrera entera en menos de 4 min 20 s|Complete uma corrida inteira em menos de 4 min 20 s|Termine une course complète en moins de 4 min 20 s|フルレースを4分20秒以内に完走する|在4分20秒内完成整场比赛
Juara gelanggang|Arena champion|Juara gelanggang|Campeón de sede|Campeão da arena|Champion d'arène|会場の王者|赛场冠军
Raih satu piala|Win a trophy|Raih satu piala|Gana un trofeo|Ganhe um troféu|Remporte un trophée|トロフィーを1つ獲得する|获得一座奖杯
Penakluk musim|Season conqueror|Penakluk musim|Conquistador de la temporada|Conquistador da temporada|Conquérant de la saison|シーズン制覇|赛季征服者
Tamatkan satu Musim Pacu|Complete a Race Season|Tamatkan satu Musim Pacu|Completa una Temporada|Complete uma Temporada|Termine une Saison|シーズンを1つ制覇する|完成一个赛季
Medali emas|Gold medal|Pingat emas|Medalla de oro|Medalha de ouro|Médaille d'or|金メダル|金牌
Dapat emas di tantangan harian|Win gold in the daily challenge|Dapatkan emas dalam cabaran harian|Gana el oro en el desafío diario|Ganhe ouro no desafio diário|Décroche l'or au défi du jour|デイリーチャレンジで金を取る|在每日挑战中获得金牌
Tujuh hari setia|Seven loyal days|Tujuh hari setia|Siete días fiel|Sete dias fiel|Sept jours fidèles|7日間の忠誠|坚持七天
Main tantangan harian 7 hari berturut-turut|Play the daily challenge 7 days in a row|Main cabaran harian 7 hari berturut-turut|Juega el desafío diario 7 días seguidos|Jogue o desafio diário 7 dias seguidos|Joue au défi du jour 7 jours d'affilée|デイリーチャレンジを7日連続で遊ぶ|连续7天参加每日挑战
Seirama|In sync|Seirama|En sintonía|Em sintonia|À l'unisson|息ぴったり|同心协力
Selesaikan 5 balapan main bareng|Finish 5 multiplayer races|Tamatkan 5 perlumbaan main bersama|Termina 5 carreras multijugador|Termine 5 corridas multijogador|Termine 5 courses multijoueur|マルチプレイのレースを5回完走する|完成5场多人比赛
Enam roh|Six spirits|Enam roh|Seis espíritus|Seis espíritos|Six esprits|六つの精霊|六灵
Miliki semua jurus|Own every power|Miliki semua jurus|Consigue todos los poderes|Tenha todos os poderes|Possède tous les pouvoirs|すべての奥義を手に入れる|拥有所有绝技
Roh terkuat|Strongest spirit|Roh terkuat|El espíritu más fuerte|O espírito mais forte|Le plus fort des esprits|最強の精霊|最强之灵
Naikkan satu jurus ke tingkat tertinggi|Raise a power to its highest level|Naikkan satu jurus ke tahap tertinggi|Sube un poder al nivel máximo|Suba um poder ao nível máximo|Monte un pouvoir au niveau maximal|奥義を1つ最高レベルにする|将一个绝技升到最高级
Kolektor|Collector|Pengumpul|Coleccionista|Colecionador|Collectionneur|コレクター|收藏家
Kumpulkan 12 barang hiasan|Collect 12 cosmetic items|Kumpul 12 barang hiasan|Reúne 12 objetos decorativos|Reúna 12 itens decorativos|Réunis 12 objets décoratifs|飾りアイテムを12個集める|收集12件装饰物品
Perahu kebanggaan|Pride of the river|Perahu kebanggaan|El orgullo del río|O orgulho do rio|La fierté de la rivière|自慢のボート|引以为傲的船
Penuhi semua upgrade perahu|Max out every boat upgrade|Penuhkan semua naik taraf perahu|Lleva al máximo todas las mejoras del barco|Leve ao máximo todas as melhorias do barco|Pousse toutes les améliorations du bateau au maximum|ボートの強化をすべて最大にする|将所有船只升级点满
Capai gelar tertinggi|Reach the highest title|Capai gelaran tertinggi|Alcanza el título máximo|Alcance o título máximo|Atteins le titre le plus haut|最高の称号に到達する|获得最高称号
`;
const BARIS=new Map();for(const b of TABEL.trim().split('\n')){const k=b.split('|');BARIS.set(k[0],k)}
export let lang='en';
// bahasa perangkat pemain; yang belum ada terjemahannya memakai Inggris
export const tebak=()=>{for(const l of navigator.languages||[navigator.language||'']){const k=l.toLowerCase().slice(0,2),c=k==='in'?'id':k;if(KODE.includes(c))return c}return'en'};
export const tr=(k,v)=>{const b=BARIS.get(k);if(!b&&v)(tr.hilang??=new Set()).add(k);let s=b?b[KODE.indexOf(lang)]||b[1]:k;if(v)s=s.replace(/\{(\w+)\}/g,(m,n)=>v[n]??m);return s};
export const angka=n=>Math.round(n).toLocaleString(LOKAL[lang]).replace(/\u202f/g,'\u00a0'),jejer=(...a)=>a.join(/^(ja|zh)$/.test(lang)?'、':', '),koma=()=>/^(id|es|pt|fr)$/.test(lang)?',':'.';
// tulisan tetap di halaman: kalimat aslinya diingat, supaya bisa ganti bahasa kapan saja
const tetap=[];
export function catat(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();){const k=n.nodeValue.trim();if(BARIS.has(k)&&!n.parentElement.closest('script,[data-asli]'))tetap.push([n,k,n.nodeValue])}
  for(const e of root.querySelectorAll('[aria-label],[placeholder]'))for(const a of['aria-label','placeholder']){const k=e.getAttribute(a);if(BARIS.has(k))tetap.push([e,k,a])}}
export function setLang(l){lang=KODE.includes(l)?l:'en';document.documentElement.lang=lang==='zh'?'zh-Hans':lang;for(const[n,k,o]of tetap)n.nodeType===3?n.nodeValue=o.replace(k,()=>tr(k)):n.setAttribute(o,tr(k))}
export const periksa=()=>[...BARIS.values()].filter(b=>b.length!==KODE.length||b.some(x=>!x.trim())||b.some(x=>(x.match(/\{\w+\}/g)||[]).sort().join()!==(b[0].match(/\{\w+\}/g)||[]).sort().join())).map(b=>b.length+': '+b[0]);
