// App.js — version finale (scroll poème corrigé, menu flottant, animations)
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
  Easing,
  Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function App() {
  // -------------------------
  // États
  // -------------------------
  const [selectedCategory, setSelectedCategory] = useState('Mpanoratra');
  const [selectedPoem, setSelectedPoem] = useState(null);

  // -------------------------
  // Animations (fade + slide)
  // -------------------------
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const animateContent = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
        easing: Easing.out(Easing.exp),
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 420,
        useNativeDriver: true,
        easing: Easing.out(Easing.exp),
      }),
    ]).start();
  };

  useEffect(() => {
    animateContent();
  }, [selectedCategory, selectedPoem]);

  // -------------------------
  // Données d'exemple
  // -------------------------
  const categories = [
    'Mpanoratra',
    'Sokajy rehetra',
    'Fitiavana',
    'Fiainana',
    'Tanindrazana',
    'Alahelo',
    'Fahatsiarovana',
    'Hafa',
    'A propos',
  ];

  // Quelques poèmes d'exemple (remplace / ajoute les tiens)
  const poems = [
  {
    id: '1',
    title: 'Tsy maty',
    content: `Angamba tsy hay tohanana ny volana sy taona\nFa ny fahatsiarovana mitoetra am-poko foana\n\nAngamba ny alahelo tsy hamoa izay natory\nFa ny saiko adala tsy mino izany akory\n\nAngamba raha ny lasa tsy afaka ny hiverina\nFa ny fahatsiarovana toa sarotra toherina\n\nAngamba raha ny marina no tsorina dia izao\nManina aho ry Dada a, mahatsiaro anao\n\nNy fiononana aloha tsisy e, raha izay no mbola andrasana\nFa ny fahatsiarovana … hoentiko any am-pasana\n\nKintana\nTononkalom-pahatsiarovana (tao anaty alahelo)\n\n06 Mey 2025`,
category: 'Fahatsiarovana',
  },
  {
    id: '2',
    title: 'Fiainana',
    content: ` Raha sendra ny dona izay mampitomany\nDia aza misaona amin’ny zavatra vita\nFa efa izay ilay fiainana an- tany\nHiaraha- mahalala sy hiaraha- mahita\n\nNy tany hatry ny ela no be sotasota\nMaro mpisompatra , feno herisetra\nKanefa sakaiza mba tsarovy kosa\nMisy farany ihany ny zava-drehetra\n\nNy eto mazàna izay lalana ho diaviana\nSy kasaina aleha dia mideza avokoa\nRaha izay fahasambarana … saro-tadiavina\nTsy hita hoe aiza no misy ny soa\n\nFa mafy ny fiainana , izay aza adino\nIsika dia efa voaozona hitady\nKa manombok’izao , ny herin-tsaina fihino\nDia hivoaka ho mpandresy ao anatin’ny ady\n\nNy zava-drehetra matoa izay miseho\nSy hiainana eto dia zaka ihany\nAry ity koa no aoka tsy ho adino zareo\nAo anatin’ny ngidy no misy ny mamy\n\nKintana\n22_01_2024 `,
    category: 'Fiainana',
  },
  {
    id: '3',
    title: 'Gaga',
    content: ` Dia gaga teo ny saiko\nNahita masoandro nazava sasakalina\nNitsilo nanazava ny haizim pito lalina\nIzay antony tsy haiko\n\nDia mbola gaga ihany\nNahatazana ny kintana raha mitatao vovonana\nNameno izato lanitra tahaka ny hilanonana\nSy ho ravaky ny tany\n\nDia gaga indray ny saiko\nNandinika izay antoy nahatonga ireo\nFa tranga tsy fahita ary mbola tsy niseho\nKanjo nefa haiko\nFa ho avy izay ilay tiako\nHameno ny hafaliako\n\nkintana `,
    category: 'Fitiavana',
  },
  {
    id: '4',
    title: 'Hafa ny taloha',
    content:  `Izaho ilay nilaozanao iny\nAnkehitriny dia sitrana ihany\nAdinoko teo ny fahiny\nFa niova ny pejiko androany\n\nIzaho kay hatramin’izay\nKa jambam pitia sarisary\nNanantena ho silam panahy\nAy fitaka be miharihary\n\nTia tokoa aho tamin’ireny\nKa nanaiky nandefitra lava\nNangina tsy sahy mba niteny\nFa androany aho nahita mazava\n\nFony aho teo anilanao\nDia tsy mba nisambatra akory\nAlahelo no tsapako tao\nKa tomany aho rehefa matory\n\nKanefa androany rahavako\nDia nofiko sisa izany\nNoratrainao tokoa ny fitiavako\nFa androany dia sitrana ihany\n\nKintana\n19 febroary 2023 `,
    category: 'Fitiavana',
  },
  {
    id: '5',
    title: 'Heviny hafa',
    "content":  `Fa rivo-mandalo miserana ihany\nDia ampy nanaitra ny foko natory\nNahery fitsoka sy mafy aok’izany\nKa tsy nahitako fiadanana akory\n\nFa kotroka izay mbola mora fidona\nSy ora manify dia sahy nitory\nHo afaka hamono ilay afom-pinoana\nKa tsy nahitako fiadanana akory\n\nTsy tafio-drivotra handrendrika sambo\nTsy izay no nahavaky ny sisin-kamory\nFa loza tsy ampoizina toa ranotrambo\nKa tsy nahitako fiadanana akory\n\nFa fahatsiarovana kely dia kely\nNo sahy nandratra ilay foko efa ory\nNahery vaika toa elatr’anjely\nKa tsy nahitako fiadanana akory\n\nKintana `,
    category: 'Hafa',
  },
  {
    id: '6',
    title: 'Iny Dadako iny',
    content:  `Iny dadako iny na esoina ho mafy ady\nMitafy vorodamba\nKanefa izany indrindra no mainka hitiavako azy\nTsy ilaiko izay saranga\nIny dadako iny na lazaina mavomavo\nDia tsotra ny ahy ny teniko\nFa mamy sady tiako iny tohanako tsy ho lavo\nIzay aloha tsy afeniko\nIny dadako iny dia manam pikirizana\nMba ahitako soa\nNiezaka niarina fa tsy mba nety vizana\nKa sitrako tokoa\nIny dadako iny dia dada mpampahery\nRaha tojo ny mangidy\nNanambitamby hatrany fa tsy namela ho irery\nNanao izay tsy hahakivy\nIny dadako iny tsy misy mahasolo\nFa mbola hafa ihany\nDada tia ny zanany sy mahakolokolo\nTsy mety ho lany mamy\nIny dadako iny dia aoka ho lazaiko\nFa tena fifaliako\nIny no harenako , andrianiko lalaiko\nNo sady tena tiako\nIny dadako iny dia tokako eto an tany\nAvahako amin’ny maro\nNa inona na inona vavan’olona any\nDia iny tsy atakalo\nIny dadako iny na inona midona\nDia eo izy mijoro\nRehefa eo anilany aho dia manana finoana\nFa tsy mba mihorohoro\nIny dadako iny sakaiza mahatoky\nIny no harenako\nIny tsy mpamitaka na faly ny hisoloky\nKa tiako noho ny tenako\nIny dadako iny na mafy aza ny adiny\nSy kely ny fananany\nDia nohalaviriny no sady tena fadiny\nRaha ny hahafoy ny zanany\nIny dadako iny tsy sasatra nikendry\nIzay lalana hahatafita\nDada hafa loatra , dada tena hendry\nSy mampitsiriritra\nIny dadako iny dia niezaka nameno\nNy banga tato anatiko\nAndriamanetra o , iny dadako iny ambeno\nIzay no tena satriko\nIny dadako iny ilay mpanambitamby\nRaha tojo fahoriana\nMpiara milalao , miaraka misangy\nKa mendrika ho tiana\nIny dadako iny masoandro mpanazava\nFanilon’ny ho aviko\nHo ahy aloha ny dadako dia tena manan kaja\nKa tiako ankatoaviko\n\n\nDADA O\nTsy haiko ny hanadino ireo vitanao fahiny\nFa ho tsaroako hatrany\nIzaho no toy izao dia noho INY DADAKO INY\nKa hoy aho androany\n\nMISAOTRA INDRINDRA DADA A\nKintana\n13 04 2022 `,
    category:'Fahatsiarovana',
  },
  {
    id: '7',
    title: 'Aloka',
    content:  `Tandindom pitiavanao azy no hany nitiavanao ahy\nTsy nisy fitia tena izy fa kisary no betsaka tao\nIzaho nanantena sy niandry, nataoko ho silam panahy\nFa ianao tsy naharitra akory , nilaza sahady fa lao\n\nNanorina mandam pitia aho , nanao fefiloha ho fiarovana\nFa tso drivo malefaka ihany dia ampy nandrava izany\nVao nofafafafazan ‘ny erika, avy hatrany dia efa nirodana\nLasa mangidy tsy laitra ilay mba noheveriko ho mamy\n\nNa tia sy tsy mbola mahafoy aza tsy maintsy manaiky ny didy\nManaraka am pahendrena ny lamina efa natao\nTe hitroatra ny foko kanefa indrisy tsy manan tsafidy\nDia miaritra lava eny foana , misotro ny ranon talaho\n\n\nAtao ahoana fa ALOKA ihany e, miserana mety ho voafafa\nTsy afak’hifikitra akory , misitaka rehefa tsy ilaina\nNy hany mba sisa azo atao dia mitsabo mangina ny ratra\nMitsiky ao anaty alahelo , mampahery ny fo sy ny saina\n\nMafy ny miatrika izany, saingy ekena tsy satry\nFitiavana tsy mifamaly hono , fasan’ny fo ao anaty\n\nKintana\n13 APRILY 2023 `,
    category:'Alahelo',
  },
  {
    id: '8',
    title: 'I Dada',
    content:  `Maro ireo voro-misidina ambony\nTsy vitsy ny biby mitoetra ao an’ala\nNy kintana ve ? Tsy ho lazaiko intsony\nFa tsy tambo isaina hiaraha mahalala\n\nFa ny hany tokana izaho dia milaza\nTsy mbola misy ny toa an'i Dada\n\nKintana `,
    category:'Fahatsiarovana',
  },
  {
    id: '9',
    title: 'Tiako ianao',
    content:  `ianao akia malala no hany fifaliako\nianao irery ihany no tena fahasambarako\nianao ilay voatokana nalahatra ho tiako\nianao ilay safidiko sy efa ilay anjarako\n\nianao no volana aman-kintana manazava ny aliko\nianao ilay tadiaviko anaty fahanginana\nianao no mahatony sy mahafaka ny jaliko\nianao ilay nandrasako hitondra filaminana\n\nianao no sary vita voarakitro ao an-tsaina\nianao no alaiko nofy ny alina tontolo\nianao no fahazavako ,masoandroko maraina\nianao ilay diamondrako tsy misy mahasolo\n\nianao ilay tadiaviko raha sendra aho tomany\nianao no hantenaiko hanaisotra alahelo\nianao dia ianao ihany no tokako eto an tany\nianao no hany tiako tsy misy roa na telo\n\nka toky akia no homeko a,toky avy ao am po\ntsy lainga sanatria , ny marina dia izao\nIanao no ho mpanjakako tsy misy faharoa\nEny hoy aho Malala, TENA TIAKO IANAO\n\nKintana\n25 novambra 2022 `,
    category:'Fitiavana',
  },
  {
    id: '10',
    title: 'Ilay any aminay',
    content:  `Any ambanivohitra any\nIlay tanana tiako loatra\nTsy hatakaloko ny hafa\nNa lazaina tsy mivoatra\n\nAny ambanivohitra any\nAny ireo Fianakaviako\nKa tsy mety ho adino\nFa tanana tena tiako\n\nAny ambanivohitra any\nIreo sakaiza mbola kely\nNahitako fahasambarana\nKa tsy ho adino velively\n\nAny ambanivohitra any\nIlay tanana niaviako\nAry any aho no hilevina\nIzay no tena faniriako\n\nKintana `,
    category:'Fahatsiarovana',
  },
  {
    id: '11',
    title: 'Indrisy',
    content:  `Nitia izany foko fa tsy mba notiavina\nNilaozan’ilay nantenainy nidify\nNaniry fitia izy saingy nolavina\nTsy nisy niantra akory, eee indrisy\n\nkintana\n11_02_2021 `,
    category:'Alahelo',
  },
  {
    id: '12',
    title: 'Tsy mipody',
    content:  `Malagasy Ray, malagasy Reny\nSaingy mba jereo anie ny zavatra omeny\nHo an’ny Gasy namany mitaky izay mba zony\nDarohany amin’ny baomba tsy hiaina firy intsony\n\nNy eto efa miaina ao anaty fahantrana\nDia tonga mba mitolona miandrandra fiovana\nSaingy indrisy anefa , ireo nantenaina hiaro\nNo nandrangaranga basy sy nandray ho fahavalo\n\nFa tena mahagaga a baiko aloha vao aina\nTana-polo monja dia sahiny ratraina\nOlona mikiaka “ mila jiro , mila rano “\nDia hataony hazalambo hatrany anelakelatrano\n\nIlay hoe samy Malagasy, mba resaka iny sisa\nFandemena saina sy fampandriana adrisa\nFa ny basy sy baomba matoa izay mipoaka\nDia entina hamonoana sy hamoretana vahoaka\n\nEny , manoloana izany dia lasa teo ny saiko\nFa mba iza loatra no mandatsaka ny baiko\nAoka tsy ho afenina e, avoahy aloha jerena\nFa izy izay no fositra, fahavalom-pirenena\n\nKanefa ry sakaiza ny hafatray dia izao\nAtaovy foana foana izay tinareo hatao\nFa ity efa nandroso , ka tsy afaka mipody\nTsy maintsy ho fongorina ireo tsy mataho-tody\n\nKintana\nTolom-bahoaka 2025 tany Ambojatovo\n03 octobra 2025" `,
    category:'Tanindrazana',

  },
  {
    id: '13',
    "title": 'Ho an`i Neny',
    content:  `Mangidy loatra neny a,iny andro tokana iny\nIlay nandaozanao anay nandaozanao ny tany\nMbola mitambesatra ny alahelo izany\nMbola tsy hay adino ny vitanao fahiny\n\nOra tsy nampoizina hanakona masoandro\nIny maraina iny,marainan dranomaso\nIzay tena nahalalako hoe ny tany hay ankaso\nTsy natao hifaliana fa vorika sy atambo\n\nEfa ampy angamba neny ny vitanao ho anay a !\nVita koa ny adidy nosahaninao taty\nKa tsy afaka intsony ny hiaraka hankafy\nNy fiainana eto an tany f’any amparadisa indray\n\nIsaorako andriamanitra namela antsika niaraka\nna dia kely ihany ny fotoana izay nomeny\ndia ataoko ampy sy hifaliako ireny\nfa voafetran’ny fotoana isika dia tsy maintsy hisaraka\n\nTsy asiko ranomaso milatsaka intsony\nFa ampy ho fiononako ireo anatranatrao\nMbola voatahiriko ato an tsaina hatramizao\nFaniloko manoatra ny volana eny ambony\n\nkanefa aoka ihany aloha ny foko mbola hisaona\nsatria mbola tsy sitrana ny fery ao anatiny\nmangirifiry loatra ka mila tsy ho tantiny\nsaingy ekena f’efa lahatra tsy hita atao ahoana\nnahafa po indrindra neny ny vitanao ho anay a\nfitiavana tsy miofo fa ho mandrakizay\nKOA MISAOTRA INDRINDRA NENY O\nmandria ampiadanana any ankoatra isika mihaona\n\nkintan’’natiora\n20 novambra 2022 ( Tononkalom-pahatsiarovana) `,
    category:'Fahatsiarovana',
  },
  {
    id: '14',
    title:'Masina ny Tanindrazana',
    content:  `Ry Gasikara mamiko\nRaha toa tsy avy ao am po no hilazako anao ho taniko\nFa eo am-bava ihany\nDia vonoy mihitsy aho ho faty ka hody ho vovontany\nAza havela akory\nHo lava andro hiainana fa avy dia fongory\n\nRy Firenena mamiko\nRaha toa aho ka hanilika izay tokony hosahaniko\nKa tsy hampandroso anao\nFa hiamboho adidy sy izay tokony hatao\nDia tsotra no ho lazaiko\nFa mendrika ahy ny fasana ka dia esory ny aiko\n\nRy Nosy tena mamiko\nRaha toa aho ka tsy hamerina ny harena izay nindramiko\nFa hisoloky anao\nDia aza andrasana ela fa ozony izao dia izao\nHo very hatramin’ny fatiko\nEny,hatramin’ny taranako no hijinja izay nafafiko\n\nDia toky no homeko\nFa manan-kasina amiko ianao ry Fireneko\nKa sanatria tsy izaho\nNo mainka koa hamotika sy hampahantra anao\nNy adidiko ,eny efaiko\nIzay ho fetran’izany dia ny farafofonaiko\n\nKintan’’natiora\n01 desambra 2022 `,
    category:'Tanindrazana ',
  },
  {
    id: '15',
    title: 'Mba ampaherezo',
    content:  `Ry tampo kavoana tsy hilaozan’akanga\nRy bozaka lava fierem borokely\nRy ala fonenan’ireo voromanga\nMba ampaherezo ny fo izay voavely\n\nRy rano madio izay misosa any an’ony\nRy rivo malefa pitsoka any ho any\nRy vola mazava mitoetra any ambony\nMba ampaherezo ny fo mitomany\n\nRy masoandro mody madiva hisoka\nRy rahona maloka mamelovelo\nRy kotro midona fa tsy hita popoka\nMba ampaherezo ny fo malahelo\n\nRy havana izay maroloko sy kanto\nRy lala mahitsy falehan’ny maro\nRy onja mitopa sy milantolanto\nMba ampaherezo ny fon’ny mimalo\n\nRy kinta mamiratra tsy tambo hisaina\nRy zavona fotsy manoatra ny voaly\nRy felana manitra eny anjaridaina\nMba ampaherezo ny fon’ ny mijaly\n\nRy feon’anjely miredona hoby\nRy tany volena mahefa ny adidy\nRy vorona manao andiany hody\nMba ampaherezo ny fo mila ho kivy\n\nRy ora-mikija hamonto ny tany\nRy ando tsy saraky ny andro maraina\nRy ilay Saha Edena fonenana mamy\nMba ampaherezo ny fo mitaraina\n\nKintana `,
    category:'Hafa',
  },
  {
    id: '16',
    title: 'Miangatra ny lanitra ,miangatra ny tany',
    content:  `Nahoana kay no misy hoe mahantra sy ny manana\nOviana ka oviana vao ho foana ny sampanana\nSy teva manasaraka ny fari piainana eto\nFa mahavalalanina sy mahavaky sento\nNy mahita zokiolona manajanaja hoe “tompoko” ny zaza maitso volo\nMangataka izay foy\nMba ho sakafo androany\nDia ontsa tena ontsa ny fo te hanontany\nAiza re no anjarany e\nSa miangatra ny tany\nDia misy ireo avelany hiaina am piadanana\nMilomano anaty harena\nFa misy koa anefa na sakafo aza tsy hananana\nMbola ady mafy no hitadiavana izany\nindrisy mahonena\nOlona manjoko izay mendrika ho hajaina\nNo mangataka eny an tsena\nTeren’ny tsy fisiana , ny hanoanana mianjady\nSaingy tsy afaka ny hitady\nKa manaiky izay tsy fidiny\n\nDia lasa hoy aho ny saina e, mamisavisa izany\nMiangatra ny lanitra , miangatra ny tany\n\nKintana\n13 02 2024 `,
    category:'Fiainana',
  },
  {
    id:'17',
    title:'Tisaro an`i Neny',
    content:`
Tava kotsan dranomaso no hitsenako ny andro androany\nAnaty fahatsiarovana ireo fotoana mamy\nNalaky dia nifarana\nTsy nisy nisambaran\nity foko mbola kely\nFa segondra iray monja \nDia ampy nahasarona ilay volana nazava \nNitsilo izato fiainako\nFa izao kosa indrisy \nFasana no sisa mandre ny fitarainako\nDia fasana mirindrina tsy afaka ny hamaly ny hetahetam poko\nManiry anao hiverina \nAny ho any zao,maro ireo mifaly fa mbola misy neny\nIzaho kosa indrisy,miaina anaty sento tsy afaka ny hiteny\nFa rakom pahatsiarovana ny foko ka marary\nAny ianao ry  neny,,tsy azoko adinoina fa efa vita sary\nAto anatiko ato\nBanga izao ny fiainako,banga tsisy anao\nKanefa mino aho neny fa \nAny andro iray mbola hiaonantsika\nAmin'ny fiainana vaovao\nAny ankoatra any\nVeloma vetivety a\nMandria ampiadanana izany Neny tiako izany\nKintana
`,
category:'Fahatsiarovana',
  },
  {
    id: '18',
    title: 'Ny tolom-bahoaka',
    content:  `Na baomba harefotra be mifanesy\nNy tolom bahoaka tsy maintsy mandresy\nNa basy hapoaka hanako eran tany\nNy tolom bahoaka tsy miemotra izany\n\nNa iza na iza koa hampiorohoro\nNy tolom bahoaka tsy maintsy mijoro\nNa iza hanaratsy sy hanao eson teny\nNy tolom bahoaka tsy resin'ireny\n\nNa hamoritra foana aza ireto '' gendarmes''\nNy tolom bahoaka tsy maintsy tafarina\nNa dia korontanina hatramin'ny farany\nNy tolom bahoaka, mandresy no anarany\n\nNa hatramin'ny aina no misy mifofo\nNy tolom bahoaka tsy maintsy mandroso\nNy eto efa vonona, tsy hisy mitsoaka\nTSY MAINTSY MANDRESY NY TOLOM-MBAHOAKA\n\nKintana\nTolom-bahoaka 2023(Hetsika Fotsy) `,
    category:'Tanindrazana',
  },
  {
    id: '19',
    title: 'Ho eo anilanao',
    content:  `Na orana mikija na haizina mikitroka\nNa rivotra mifofo na tafiotra koa hiritsoka\nNa varatra hirefotra na tselatra handoro\nDia sanatria ny ho kivy fa vonona aho hijoro\nHiainga ka hamonjy ny eo anilanao\n\nNa rahona hitatao na andro koa higaina\nNa ny hatsiaka mamanala na ny zavona maraina\nNa ny aloky ny fasana aza sahiko dinganina\nEfa roso izao ny dia ka sanatria ny hijanona\nHiainga ka hamonjy ny eo anilanao\n\nKintana `,
    category:'Fitiavana',
  },
  {
    id: '20',
    title: 'Nankaiza',
    content:  `Nankaiza ary ny akon ‘ireo tabataba nifanesy teto amintsika\nNankaiza daholo ireo aina nafoy sy ny valin’ireo ra nandrika\nNangina ary ve ka tsy tsaroina intsony ireny herisetran’ny basy\nNankaiza ny setrin’ny tolona vita, nankaiza ireny ry Gasy a\n\nNankaiza ny akon’ny fahatsiarovana ny andron’ny ‘’karantisety’’\nEkentsika ve ny hanadino an’izany ‘’nefa hita izao fa tsy mety’’\nFa nankaiza loatra ny valin’ny ezaka vitan’ireo Maritiora\nToa zary nangina tsy tazana intsony, lefy ny fofon’ny miora\n\nFa nankaiza ary moa ireo toe tsaina nanefy ny Gasy hatrizay ela izay\nNahoana isika no mora nivadika niova filamatra indray\nFiry amintsika no mbola manaiky ny hasin’ny Firaisankina\nFiry no mbola mandala izany dia firy koa no efa tsy liana\n\nNankaiza ny vokatr’ireo fikarohana ny olona nahavanon doza\nNamono nahafatsy an dRATSIMANDRAVA sy ireo izay nandoro ny ROVA\nToa voasarontsarona mora eny foana , nankaiza ny valin’ireny e\nMahantra toe tsaina ny eto amintsika f’izany dia mody nekeny\n\nNankaiza daholo ireo harena miafina nahondrana antsokosoko\nNahoana no afa mandositra foana ireo manana ‘’dossier’’ maloto\nFa inona mihitsy ary moa ny lalàna hampiarina eto an-tanana e\nDia iza no mety hampiarana izany dia iza no tsy azo raràna\n\nNankaiza ary moa ireo safidim bahoaka nahodina hatrami’izay\nNy marina nafenimpenina teto , nankaiza sa kosa efa may\nIreo Olomanga nijoro fahiny , nahoana no tsisy mpandova\nMaty niaraka taminy ny asany , fa angaha hoy ianao moa tsy loza e\n\nNankaiza ary izao ilay fahaleovantena namoizana aina fahiny\nNahoana ny tanin’ny Gasy no avela hanjakazakan’ny vahiny\nNy marina momba ireny ankehitriny , nahoana no mbola mifono\nDia izao lasa isika samy eto an tanana no miady sy mila hifamono\n\nAndriamanitro o, marary ny fireneko\n\nKintana `,
    category:'tanindrazana',
  },
  {
    id: '21',
    title: 'Neny',
    content: `Neny o\nFeno fahoriana ny fiainako eto androany\nFa tsy misy anao intsony\nRakotra alahelo ny anatiko any\nToa tsy afaka ny hitony\nMbola te hiantsoantso hoe aiza ianao ry NENY\nFa kikisan’alahelo ity zanakao kamboty\nMbola tsy mahasaraka miandry anao hiteny\nHo tonga hanambitamby sy hamaly ireo angoty\nFanaoko taminao\nSaingy aiza izany izao ?\nLasa fandatsana ho ahy ankehitriny\nNy tsiaro mitambesatra ato anaty lohako ato\nNy foko izay noheveriko ho mafy toy vato\nNo tsapako voatrobaky ny sabatr’alahelo\nMahatsiaro anao ry Neny\nDia maniry mbola hiverina amin’ny lasantsika ireny\nFa mila tsy ho tantiko ny ritsoky ny lasa\nMandratra ny ato anatiko\nIreo fahatsiarovana mitoetra mbola tsy voafafa\nEee malahelo anao aho\nNo sady mbola miandry hoe rahoviana ianao no hiverina\nKa hiaona indray isika\nFa tsy maninona ry NENY a\nVonona aho ny hiandry sy hanaja ny fotoana\nKa na oviana na ovina dia ianao mbola mitoetra ho Neny tiako foana\nKanefa tsy ho tsiniko raha toa ny foko hilaza fa\n\nMandrampaha aloha HISAONA\n\nKintana\n( 05 12 2022) tononkalom-pahatsiarovana`,
    category:'Alahelo',
  },
  {
    id: '22',
    title: 'Ny alahelon-drazandry',
    content: `Izao no tsarovy Razandriko izany\nFa efa kamboty tokoa isika izao\nKanefa mangina fa aza tomany\nAtrakao ny loha ,ny alahelo fafao\n\n_ Indrisy Razoky ,marary ny foko\nNilaozan’ilay Reny fiantahantana\nToa lasa alahelo nanjary toloko\nIreny angotingotin’ny fahazazana\n\n_ Mafy ny mahazo antsika ekena\nKanefa Razandry herezo ny saina\nF’izao e ny anjara izay efa nomena\nKa tsy afaka hialana tsy maintsy zakaina\n\n_ Ny anjara Razoky dia meloka amiko\nRaha toa ka izy no nahavita izany\nF’ilay NENY tiako tsy foiko sy mamiko\nNo dia nosarahany be fahatany\n\n_ Aoka leroa a,fadio dia fadio\nNy hanohitra izay nandidian’ny mpanendry\nIzao e Razandry no mba tadidio\nFa izy dia tena mahay sady hendry\n\n_ Tsia Razoky ,toa tsy eken’ny saiko\nNy hanaiky ho voarebirebin’izany\nZavatra tokana ihany no haiko\nMiangatra loatra ny lalan’ny tany\n\nTandremo Razandry a aza mbola mikomy\nF’izao aloha no misy dia aleo mody ekena\nI NENY raha lasa tsy hiverina intsony\nKa mety amintsika ny mampionon_tena\n\n_ Hionona hoe ! F’angaha mora izany\nHo vitako ve ny hamafa ny lasa\nToa mitamberina an tsaina ato ihany\nNy fanantenako nalaky voasasa\n\n_ kanefa tsarovy fa raha ny alahelo\nTsy hamerina izay efa mihidy ao am pasana\nNa hody aza izy f’angaha moa tsy avelo\nMbola hiaona any an koatra e ! izay sisa andrasana\n\n_ koa raha izany ny zavatra marina\nDia aleoko koa mba ho faty androany\nAmin’izay angaha ny saiko vao ho azoko amboarina\nFa tsy andriko ery lahy ny fiavian’izany\n\n_ kanefa i NENY raha nandao antsika\nRaha lasa nanakatra lanitra ambony\nDia izao no tsarovy ny adidiny vita\nTsy misy izay tsy tontosany intsony\n\n_ Ka izao e Razandry no ataovy ao an_ tsaina\nFa matoa isika mbola miaina toy izao\nDia misy ny adidy izay ho tontosaina\nKoa raha izay no vita vao lasa mandao\n\n\n_ Na inona marina ,n’inona diso\nDia izao ihany no haiko, marary ny foko\nMaloka hatramin’ilay androko ampitso\nNo sady vesarana ziogan toloko\n\n_ tsy misy mahaisotra raha ny alaheloko\nNy fahatsiarovako akory tsy ho ravan’ny taona\nNy marina Zoky a ,aoka tsy afeniko\nFa mandrakizay ity foko no hisaona\n\n_ Aleo ho fararana ary ny tafa e !\nFa toa mampahatsiahy indray ny fiainana lasa\nNo sady koa mbola mamoha fota mandry\nAleo izay no androany fa mahereza Razandry\n\nKintana\n03 fevrier 2023`,
    category:'Alahelo',
  },
  {
    id: '23',
    title: 'Ny fahasambarako',
    content: `Ny fahasambarana amiko\nTsy hoe to izay voalazako\nNa izay sitrako sy mamiko\nFa faly ianao rahavako\n\nNy fahasambarana lazaiko\nTsy hoe be mpitsiriritra\nKa ho azoko ny ilaiko\nFa ilay tiako no tafita\n\nHo ahy ny tena fahasambarana\nTsy hoe feno fifaliana\nKa ny alahelo hifarana\nFa sambatr’olon tiana\n\nKa ny sisa ho ambarako\nHo lazaiko dia izao\nHoe ny tena fahasambarako\nDia taratry ny anao\n\nKintana\n02_04_2021`,
category:'Fitiavana',
  },
  {
    id: '24',
    title: 'Ny fahatsiarovana',
    content: `Fahatsiarovana sisa tavela\nFahatsiarovana sisa tsy foana\nFahatsiarovana rakitry ny ela\nIzay efa lasa navalon’ny taona\n\nNy saina no sisa eto mamisavisa\nHatramin’ny fo no misento tsy satry\nFa ny akon’ny fahatsiarovana sisa\nNo hany tavela mitoetra ao anaty\n\nKoa raha ny fetran’ny fahatsiarovana\nDia angamba hoy aho ny fasana ihany\nHo foana tokoa mantsy ireo nolalovana\nRehefa miala mandao ny tany\n\nKintana`,
    category:'Fahatsiarovana',
  },
  {
    id: '25',
    title: 'Ny fanantenana',
    content: `Ny eto tsy hilaozan’ny ady mafana\nSy ny olana maro mifanesisesy\nFa raha mbola misy ny fanantenana\nDia izao no tsarovy, tsy maintsy mandresy\n\nNy fahakiviana izay misy mazana\nNy famoizam po sy ny sisa rehetra\nRehefa tsilovin’ny fanantenana\nDia lasa avy hatrany tsy misy mitoetra\n\nKa na inona na inona sedra midona\nNa inona na inona zava miseho\nNy fanantenana arahim pinoana\nNo lalana tokana handresy an’ireo\n\nkintana`,
    category:'Hafa',
  },
  {
    id: '26',
    title: 'Ny havana',
    content: `Ireo ilay tsy manary fa foana tafavory\nTsy mba manadino amin’ny andro izay mahaory\nRaha sendra misy ny ady\nSy ny olana mianjady\nDia ny Havana mijoro\nManohana sy miaro ny andry tsy hikoro\nIreo tsy mba mamela ny fiainana hivarina\nAnaty hakiviana\nFa maika foana hanavotra sy maika mba hanarina\nIzany no havantiana\n\nKintana\n12 03 25 `,
    category:'Hafa',
  },
  {
    id: '28',
    title: 'Resy',
    content: `Hionona ve aho sa kosa mbola hiady\nEkeko ve ny ho resy sy ho potraka sahady\nNa aza aho tanora\nFa fantatro kanefa hoe ny adiko tsy mora\nKa angamba tsy ho tsiniko no koa tsy ho hadisoiko\nRaha toa ka tsy teliko ny ngidy nosotroiko\nHo laviko ny lalana voatokana hizorako\nFa mafy tena mafy ny gadra amam patorako\nAleoko aloha mikomy\nManohitra izay misy fa toa tsy vita intsony\nNy hiatrika izao\nKa hiangaviko indrindra raha toa ka azo atao\nHoe aoka aloha ho vato ny fo mitempo anatiko\nMba ho afaka hiatrika ireo ady ho sahaniko\nIndrindra ho mpandresy\nHahadingana ny voina sy ny sedra mifanesy\n\nFa raha toa mbola izao foko nofo izao\nDia tsy afaka akory ny tsy hitia anao\n\nKintana\nJanoary 2023`,
    category:'Alahelo',
  },
  {
    id: '29',
    title: 'Sara-kavana',
    content: `Eritreritra no sisa mba afaka mamangy\nSy mitsidika havan-tiana any ambadika tsy tazana\nIzao rafahatsiarovana tonga tsy misangy\nMamoha indray ny foko hamonjy tanindrazana\n\nDia eritreritra ihany no lasa fa tsy tana\nMamaky lohasaha sy irony havoana irony\nMisento takariva e! ranomaso no fafàna\nSara-kavana aho ity ka tsy afaka ny hitony\n\nEritreritra mandalo no mba hany solontenako\nManopy maso kely ilay akany fahazaza\nDia vita sary an-tsaina ilay trano izay noneneko\nEo anivon-takariva sy ny volana mazava\n\nTazatazan-davitra hany sisa azo atao\nFa voro-tapak’elatra aho ka mihira samirery\nTinaitram-pahatsiarovana isanandro izao\nArosy diso morona matahotra ny ho very\n\nEny ry masoandro , madiva efa hody\nEtsy ianao hafarako fa maina aho izany\nVeloma hono hoe, fara sanatria tsy tody (izy)\nDia tsy afak’hanadino na efa vovoka sy tany\n\nKintana\n22 01 2024`,
    category:'Alahelo',
  },
  {
    id: '30',
    title: 'Sisa',
    content: `Lavenona sisa no hany tavela\nLavenon’ny fanantenako efa may\nIlay nandrasan’ny foko efa hatramin’ny ela\nKinanjo voasarona mandrakizay\n\nFotaka sisa no mba novantaniko\nFotaka ho solon’ny rano madio\nIlay sisi morony mba tena mamiko\nDia voasotasotan’ny kopa tadio\n\nRaho matevina sisa no hita\nManamatroka iny habakabaka ambony\nNy tara masoandro toa tsy mba tafita\nVoageja tsy ho afa patorana intsony\n\nVorondolo no sisa mba reko maneno\nFa ny feon kakafotra efa nangina\nHenoy izany antsony hoe avereno\nNy andro ririnina hisy hifaliana\n\nFasana sisa no hany hahatsiarovana\nIreo havan tiana efa lasa nandao\nIlay fonjan’ny tany tsy azo hivalozana\nFa mandravarava izay tafiditra ao\n\nRindrina sisa mijoro eny ho eny\nRindrina izay efa mila hikoro\nTanana efa haolo tsy misy miteny\nIndrisy fa simban’ny mampiorohoro\n\nTsiaro no sisa mameno ny foko\nTsiaron’izay nodiaviko izay\nTsy hiala intsony na mbola hiofo\nAngamba hitoetra ho mandrakizay\n\nKintana`,
    category:'Alahelo',
  },
  {
    id: '31',
    title: 'Ny zanaka',
    content: `Tadiaviko ny vola\nTsy haritro ny angola\nKatsahiko ny harena\nMamiratra jerena\nKanefa mbola hafa\nSy tena latsa paka\nNy fitiavan janaka\nHo dimby sy taranaka\n\nKintana`,
    category:'Fitiavana',
  },
  {
    id: '32',
    title: 'Tena fitia',
    content: `Tsy mbola nohariana izao tontolo izao\nNo efa niara dalana ny foko sy ny anao\nHamakivaky fiainana hiaraka handrindra\nNy ho avy efa voatokana hiarahana mamindra\n\nkintana`,
    category:'Fitiavana',
  },
  {
    id: '33',
    title: 'Vazon `ny manina',
    content: `Arivariva an tanin’olona aho ity, manina ilay tanindrazana\nNy saina tsy mety mitony , ny maso tsy tana hitazana\niny masoandro mody iny mizotra mankany mankany\nInay anie aho mba toa azy e ! ka afaka hody androany\n\nIreny vorona maro andiany mikopaka mora efa lasana\nNody namonjy ny ankany , izaho mantsy sisa no andrasana\nHiainga ka hamakivaky iny lalana mbola mideza\nRy foko o ! mamy ny mody ka tohizo ny dia mahereza\n\nKintana\nJanoary 2023`,
    category:'Fahatsiarovana',
  },
  {
    id: '34',
    title: 'Veloma',
    content: `Veloma ry ilay saika hiantahantana\nVeloma masina raha tsy afak’hitoetra\nNataoko ho vato mba azo hiantefana\nKinanjo nandratra fa tsy mba nitsetra\n\nFa ny eto tsarovy tsy hanozona akory\nAry koa sanatria tsy handray ho fahavalo\nIzay vita dia sitraka enti matory\nNy ambiny kosa dia nofy mandalo\n\nNy fo mantsy na tsy nisambatra firy\nDia tsy afaka hiazona izay tsy tamana\nSatria manan’elatra izany tsiriry\nKa lasa nisosa sy niova fitàna\n\nRaha nahita ny akanga nambabo ry Lala\nDia aza manahy fa omeko tso drano\nSoavadia rehefa vonona hiala\nFa hiandry eto foana ny akoho tama trano\n\nHay moa izaho no voafitaka hatrany\nSy jamban’ireny fitia sarisary\nNataoko ho tantely hivimbina mamy\nkinanjo tangena misalotra fary\n\nkanefa sakaiza tsy tsiny na fondro\nAoka iny hivalona raha tsy tontosa\nFa ny eto dia hiandry ny anjara voatondro\nSy izay tena Malala hisambarana kosa\n\nKintana\n11_Marsa_2024`,
   category:'Hafa', 
  },
  {
    id: '35',
    title: 'zoky be fitiavana',
    content: `Ilay hany fihantako , zoky fitarainako\nFizarako ny olana mianjady eo amin’ny fiainako\nTsy sasatra mananatra , tsy sasatra miteny\nZoky be fitiavana ilay tena solon dreny\n\nNamboly fahendrena sy nampianatra ny marina\nRaha sendra aho solafaka dia teo ianao nanarina\nTsy sanatria ianao no sahy handatsalatsa\nFa zoky fitiavana , zoky tena hafa\n\nIanao ilay miasa saina amin’ny olana sedraiko\nMiaraka miatrika , mizaka ny adin tsaiko\nNa inona midona dia teny foana ianao\nZoky be fitiavana ka tsy mba sahy nandao\n\nFa mbola ianao koa ilay miaraka misangy\nMiara milalao tsy misy zoky zandry\nMijoro ho fitaratra sy tia manetry tena\nZoky be fitiavana sy feno fahendrena\n\nKa afaka milaza ho sambatra aho razoky\nFa misy anao mijoro ho andry sy ho toky\nSoa ny nataonao ka hisaorako manokana\nMankasitraka eram po ry ilay Modely tokana\n\nNy vitanao ho ahy tsy ho voasolon’iza n’iza\nMiavaka ianao\nEeee , any i kiala LIVA\n\nKintana\n(Fetin'ny Reny)`,
    category:'Fitiavana',
  },
  {
    id: '36',
    title: 'Ny fiainan`ny kamboty',
    content: `Ndriii\nKely dia miatrika ny fiainana sahady\nKely dia tsy maintsy milofo sy mitady\nTsy mba misy mpiahy, tsy afaka hiangoty\nRanomaso foana ny fiainan'ny kamboty\n\nRaha izany hafaliana efa tsy misy intsony\nFa vonton'alahelo hatrany anaty fony\nIndrisy mantsy lasa ireo Andry sady Toky\nKa sentosento lava ny fiainan'ny kamboty\n\nMipitrapitra eny e, malotoloto akanjo\nNy sakafo izay harapaka tadiavina isana'andro\nEeee mihinana ihany kanefa tsy mba voky\nTena fihafiana ny fiainan'ny kamboty\n\nIreo havana nandrasana ho tonga hampahery\nAtao ahoana moa fa ninia ny tsy nijery\nMainka aza nandatsa sy sahy nanosihosy\nMafy anie ka mafy ny fiainan'ny kamboty\n\nDify ny hazavana nitaratra ny fiainany\nTsy eo intsony i Dada sy Neny fitarainany\nTsy misy hanambitamby, nilaozan-drotsirotsy\nTomany vao maraina ny fiainan'ny Kamboty\n\nRy mpiara-belona o, miangavy an-tanandroa\n'Ndao ry hifanampy e,Andao hifanasoa\nAza latsaina intsony, tsinjovy ihany izy ireny\nFa mafy tena mafy ny nilaozan-dray sy reny\n\nKintana`,
    category:'Alahelo',
  },
  {
    id: '37',
    title: 'Kodiaran-tsarety',
    content: `Mitongy vao homana hoe\nFa angaha moa tsy ady ny fiainana\nManaiky izahay fa mahantra\nSaingy izany tsy atao hitarainana\nNa izay ho sakafo androany\nRahampitso aza mety tsy ho hita\nfa ny be ao an-tsaina dia izao\n\" Indray any tsy maintsy ho tafita \"\n\nNy fiarahamonina mantsy\nMandatsa mandatsa tsy miato\nIreo namana mba nantenaina\nNivadika nitora-bato\nKanefa tsy izay no hahakivy e\nMainka tohatra hiakarana ny avo\nRahampitso dia ho hitanao tsara\nFa namiratra ilay mavomavo\n\nMisy any miezaka mafy\nHandrava izay kely mijoro\nIzay hany mba fanananay\nSatriny ho rava daholo\nFa izao no tsarovy sakaiza a\nTsy ianao no mpandahatra akory\nMisy ao mpitsara tsy miangatra\nMamaly ny vavakay ory\n\nIzahay na latsaina isanandro\nTsy mikasa izay hamaly faty\nNy ho avy no aoka hiteny e\nRaha tonga ny ora sy daty\nKODIARAN-TSARETY ny fiainana a\nNa ambony aza mety ho ambany\nAry izahay nihosom-bovoka iny\nMbola higoka hasambarana mamy\n\nkintana`,
    category:'Fiainana',
  },
  {
    id: '38',
    title: 'Noho ianao',
    content: `Na ny ali-mangina tsy misy hazavana\nTsy ahita-mitsinjo ny lalana ombana\nDia lasa mamiratra mahatamana\nRaha toa ka mitoetra eto anilako ianao\n\nNa ny ora mangidy sy tena mafaitra\nSy ireny hasomparana mila tsy ho laitra\nDia tonga milamina tsy mahataitra\nRaha vao ny endrikao no topazan'ny maso\n\nIreo adin-tsaina mahakely finoana\nSy ny sento mafonja mateti-pidona\nDia adinodino fa toa tsy tsaroana\nRehefa ianao no fihinin'ny tanako\n\nFa ny fiainana an-tany feno ankasoparana\nSy be sotasota tsy mety mifarana\nNo lasa miova ho fahasambarana\nSatria misy anao ilay Joharin'ny foko\n\nkintana`,
     category:'Fiainana',
  },

  {
    id: '39',
    title: 'Soavadia',
    content: `(...)\nRaha izaho anie no tsisy\nInay ianao nifidy ilay afaka ny hitoetra hitoetra\nIlay eo foana hijoro amin'ny misinao rehetra\nTsy mampanahy hiofo na mbola mety hiserana\nFa tena ho malala izay afaka hianteherana\n\nNy Kintana sakaiza tsy tompon'ny safidy a\nNa satriny aza hiaina fotoana sarobidy\nDia tsy afak'izy hanohitra , alahatra izy ireny\nKa raha tonga ny maraina dia tsy afaka ny hiteny\n\nFa ny alina tontolo ihany hany fanjakany\nNo efa namiratany sy nizarany mamy\nDia raha izay no tsy ampy, akory moa atao\nNy eto mahay mionona e, soava dia ianao\n\nKintana`,
    category:'Alahelo',
  },
  {
    id: '40',
    title: 'Kintana sy Johary',
    content: `Kintana sy Johary\nFanilo tsara rafitra ho ravaky ny voary\nMamiratra sy miavaka eny an'habaka fonenany\n\nNandrava ny haizim-pito\nNiezaka nanarona ny taram-pahazavany\nFa Kintana sy Johary namiratra eny hatrany\n\nImpiry nosedraina fa tsy mbola resy an'ady\nKintana sy Johary\nTsy afaka misaraka fa efa vita voady\n\nKintana`,
    category:'Fitiavana',
  },
  {
    id: '41',
    title: 'Ny fasana hilevenako',
    content: `Ny trano izay hitoerana\nDia tsy azoko hianteherana\n\nFa ny tena ho fonenako\nDia ilay fasana hilevenako`,
    category:'Hafa',
  },
  {
    id: '42',
    title: 'Mahantra',
    content: `Indrisy ry fitiavako\nIlay saika hiantsapazako\nHay moa ianao tsy ho ahy\nFa ho an'olonkafa indray\nKa ny hany azoko atao\nDia ny manadino anao\n\nEny,ekena izao fa mafy\nSaingy hiezaka aho ny hiafy\nHampangina mora foana\nIzato foko feno saona\nTsy hanery sanatria e\nFa mangina na dia tia\n\nIzao no anjara dia ekeko\nKa tsodrano no omeko\nMba hiadananao ry Tiako\nIzay no antomp-pifaliako\nMahazoa izay irina e\nEny an-tsandrin'olontiana\n\nKintana`,
    category:'Alahelo',
  },
  {
    id: '43',
    title: 'Ny foko',
    content: `Indraindray mila hasorana\nNy mandinika ny foko\nIzay tsy azo nofenena\nFa mitia antsokosoko\n\nTsy mba mety mionona\nHiandry izay ho anjara\nFa mitady ny tsy atonona\nNa efa voarara\n\nIny anjaran'olona iny\nNo hany tokana tompoiny\nNa dia antom-pijaliany\nFa mahagaga dia tsy foiny\n\nO ry foko adaladala a\nMba henoy anie izao\nOmeo anjara ny fotoana\nIzay tsy toa dia fafao\nFa ianao dia foko foana\n\nkintana\n28 - 08 - 2021`,
    category:'Hafa',
  },
{
  id:'44',
  title:'Akany rava',
  content:`
  Tany ngazana no sisa\nHahatsiarovana azy izay\nTany haolo sy madisa\nVohitra mangahiahy\n\nFa nilaozan'ny vahoaka\nIzay nitoetra tao taloha\nSaingy irey efa nitsoaka\nSy natory tsy hifoha\n\nTrano bongo rava tafo\nRindrim-baky efa hikoro\nTokotany feno fako\nHany sisa tafajoro\n\nBabangoana ny tanana\nKa mangina dia mangina\nToa tsy misy azo hitafana\nFa tontolo tena sina\n\nFeom-borona mikalo\nSisa re manako any\nMba miantso ireo mpandalo\nHanopy maso ity akany\n\nTany ngazana no sisa\nHahatsiarovana azy izay\nTany haolo sy madisa\nVohitra mangahiahy\nZary mampitambim-bava\nÔ indrisy akany rava\n\nKintana
  `,
  category:'Fahatsiarovana',
},
{
  id:'45',
  title:'Hery',
  content:`
  Ny herin'ny fahatsiarovana\nDia hery tsy azo hivalozana\nTsy hita fa mahatorovana\nNo sady tsy lairim-pahalovana\n\nNy herin'ny fahakiviana\nDia hery tsy hita fiaiviana\nManarona ny andro hifaliana\nKa mandroson ny rano tsy tiana\n\nNy herin'ny famoizam-po\nDia hery tsy manam-paharoa\nTsy sakan'izay fefiloha\nFa tena mivaivay tokoa\n\nNy herin'ny fanantenana\nDia hery mipoitra tsy tana\nMafy orina tsy azo fafana\nNo sarotra, mafy ravana\n\nNy herin'ny fo tena tia\nDia hery hafakely satria\nMirehitra andrano maria\nAry mandrakizay , ho doria\n\nKintana\n13-01-2022
  `,
category:'Hafa',
},
{
  id:'46',
  title:'Mba tolory',
  content:`
    Mba tolory fahanginana\nRy alina mandalo\nFa ny zava-manahirana\nAsetrin'ny fahavalo\nToa tsy tohatra intsony\nÔ ampio aho mba ho tony\n\nMba tolory hazavana\nRy volana baliaka\nFa ny setom-po mafana\nAto anatiko tsy ritra\nEfa mila tsy ho zaka\nÔ ampio aho mba hitraka\n\nMba tolory namana aho\nRy kinta-maro an'isa\nFa ny ahy mantsy efa lao\nKa izao irery sisa\nNo mamaky alondrano\nÔ ampio aho ,mba tatano\n\nMba rakofy voaly fotsy\nRy rahona miavosa\nFa voafitaky ny nofy\nIzay tsy mety ho tontosa\nTena mafy sy mangidy\nÔ ampio aho tsy ho kivy\n\nMba tolory izay ho anjara\nRy fiainana eto antany\nF'efa leo ny voarara\nSady afapo tomany\nKa miandrandra fanampiana e\nMba ho tojo olontiana\n\nKintana\n15-02-2022
  `,
category:'Hafa',
},
{
  id:'47',
  title:'Fahasambarana tsy feno',
  content:`
   Sambatra ny foko,sambatra kanefa\nTsy mety ho safononoka fa tapatapany ihany\nFa ao anaty nofy no hany mba voaefa\nNy tanjona kinendriny ho tanteraka eto antany\n\nSambatra ny foko,sambatra f'izao\nMbola mialokaloka amin'ny alom-pahakiviana\nTanteraka avokoa izay kasainy hatao\nFa tanteraka ao anaty sasakalina mangina\n\nKintana
  `,
category:'Alahelo',
},
{
  id:'48',
  title:'Misy fetra',
  content:`Tapitra mantsy fetra\nTonga ny fotoana farany\nNy mponin'ny tany rehetra\nDia ny fasana ihany no anjarany\nTsy misy na olona iray\nHandaha izay voalahatry ny avo\nKa ho velona mandrakizay\nFa felana mora malazo\nMandalo ny fiainana antany\nHita fa tsy mba maharitra\nSatria moa ny lalana ombany\nDia lalana efa voafaritra\nAloka mora manjavona\nRahona mora misava\nMiserana tahaka ny zavona\nTsy miandry ilay andro mazava\n\nKintana
  `,
category:'Alahelo',
},
{
  id:'49',
  title:'Ny fanantenana',
  content:`
  Io ilay nirin'ny foko ho azo\nIo ilay nandrasany efa hatramin'ny ela\nIo ilay mamelana tsy mba malazo\nIo ilay fikiriny tsy ho afabela\nIo ilay kintany hitondra hazavana\nTsy inona izay fa ny FANANTENANA\n\nKintana
  `,
category:'Hafa',
},
{
  id:'50',
  title:'Ny fiainako?',
  content:`
  Ny masoandroko?\nMaosandro ao anaty ririnina\nNy olontiako?\nOlontiana tsy azo fihinina\nNy ho aviko?\nHo avy toa saro-banjinina\nNy fiainako?\nFiainana tsy mba nambinina\n\nNy fitiavako?\nFitiavana tsy novaliana\nNy fanahiko?Fanahy feno fitomaniana\nNy foko?Fo tsy mba nahatsapa hafaliana\nNy fiainako?\nFiainana lany hamamiana\n\nNy anjarako?\nAnjara tsy azo fantarina\nNy lasako?\nLasa tsy haiko namboarina\nNy alaheloko?\nAlahelo toa mainka nitarina\nNy fiainako?\nMahantra izy raha ny marina\n\nKintana\n19-04-2022
  `,
category:'Alahelo',
},
{
  id:'51',
  title:'Lapa paradisa',
  content:`
  Eo anie Malala e,miandrandrà ianao ny lanitra\nKa jereo fa tena kanto,tsara rindra mahafinaritra\nFa ny anaranao indrindra no hitanao misotra eny\nKa ny kintana mihitsy no nandrafitra azy ho teny\n\nDia jereo fa misy sary,Sarisary voninkazo\nSady misy voronkely toa miaraka mivazo\nHe izay topa-maso dia mitory fahasambarana\nFa tontolo tena lafatra,paradisa tsy hifarana\n\nDia ny rahona aza moa,zary voaly tsara zaitra\nKa ny maso izay mijery,zovy moa no tsy ho taitra\nEny hoy aho hatrami'ny fo no hidoboka tsy tana\nManolona izato hakantony,tena voaly mahatamana\n\nHo ela velona ny fitiavana e\n\nKintana
  `,
  category:'Fitiavana',
},
{
  id:'52',
  title:'Efa ao am-poko',
  content:`
  Ny ora mety handalo\nHivalona ho tsiaro\nFa raha tany koa ny tany\nNY DINAN'NY FITIA\nDia tsy mba miova izany\n\nNy tsiaro mety ho lefin'\nny fotoana mifanesy\nFa ny tsy afak'hisoloky\nSy tsy hifanadino\nDIA NY FO MIFAMPATOKY\n\nNy fotoana mety ho lasana\nAny ambadiky ny fasana\nFA NY TOKY IZAY NOMENA\nTsy misy mampanahy\nNy hivadi-panekena\n\nNy fasana tsy sahy\nHiazona fanahy\nFa ny azo antoka tsy hiala\nHitoetra am-poko foana\nDIA NY ANARANAO MALALA\n\nKintana
  `,
  category:'Fitiavana',
},
{
  id:'53',
  title:'Tsy manana sahala',
  content:`
  Ny faravodilanitra,lafatra iny ekena\nTarafin'ny masoandro miloko volamena\nKanefa hoy aho malala ny mamiko jerena\nMambabo izato foko\nDia ny endrikao sariaka , ilay tokana tsy foiko\n\nNy taratry ny volana mamangy itony tany\nTsy manana sahala fa lafatra aok'izany\nKanefa hoy aho malala toa mbola hafa ihany\nIlay tsiky imolotrao\nNanaitra ny ati-foko ho babo tsotr'izao\n\nNy kintana mamiratra mameno ny habakabaka\nIzay voary tonga lafatra,haingo sy firavaka\nKanefa hoy aho malala toa mbola tena miavaka\nIanao mitoetra anilako\nHo fifalian'ny saiko,antsoina koa hoe" Silako "\n\nKintana
  `,
  category:'Fitiavana',
},
{
  id:'54',
  title:'Ampy',
  content:`
  Ny teto hatramin'izay anie tsy sasatra niangavy e\nImpiry nitalaho fa impiry mba mba nitserana\nKa mbola ho adisoina ve ny hanapaka ny tady\nRaha feno ny kapoaka sy ny fetra fandeferana\nAngamba tsy ho tsiny\n\nRehefa mba niezaka  sy niaritra ny mafy\nDia foana foana ve  hanaiky ho farahidiny\nNiaina anaty tolona , mba efa tena niafy,\nsaingy  kosa tafahoatra ny faitra sy ny ngidiny\nKa aleo hivalona any\n\nRaha ilay paradisa izay tokony hisambarana\nNo lasa afo be sy toerana hijaliana\nDia inona intsony e, tsy aleo ve moa hifarana\nRaha toa iny foana tsy mendrika ho olon tiana\nK'any an kafa indray manorina\n\nKintana
  `,
  category:'Hafa',
},
{
  id:'55',
  title:'Embona',
  content:` 
Izany farany tazako izany\nMoa tsy havoana sy rahona ihany\nDia lasa e ny saina tsy tana\nHoe any tokoa ilay tanana\nFa takona mantsy tsy hita \nKa ny saina no mamisavisa\nManiry ny hody any indray\nFa vitsika nomba kitay\n\nInjany vorona mora fikalo\nMila tsy ho ren’ny mpandalo\nNo mihira any ambadikin’ny ala\nMampisento ny lavi malala\nNy tongotra izany te hiainga \nSarotra mantsy ny handainga\nFa rehefa ny tena no manina\nDia hatramin’ny saina no fanina\n\nKintana
  `,
category:'Alahelo',
},
{
  id:'56',
  title:'Enti-mody',
  content:`
Fa ny zavatra mahagaga a\nIzay mba hirian'ny fo sy satriny hiantefana dia\nMisy foana sakana sy teva manasaraka\nIo mety ho saranga na tahotra fitia\nTsy hahafahana mitory\nDia lasa fahoriana sy hilanjana zioga ilay tokony hisambarana\nRaha tsy voalaza mantsy ilay teny hoe
''TIAKO IANAO''\nDia vesatra sy fonja mangeja fo marary\nMararin'ny fitiavana tsy sahiny lazaina\nKanefa tsy hita akory hoe aiza no fanefitra \nNa izay mety ho fanafody\nKa zary aretina mitaiza tsy manam pahasitranana\nAreina enti-mody\nIlay MITIA  MANGINA\n\nKintana
  `,
  category:'Hafa',
},
{
  id:'57',
  title:'Aza maika hiova',
  content:`
Fihavanana no hirahiraina\nKanefa ny be ao an tsaina\nDia ny vola , ny vola ihany\n\nNy resaka firaisankina\nEny , maro izao no efa tsy liana\nTsy mahalala ny fisian'izany\n\nIzay mba nampalaza ny gasy\nNa firesaka io na fitafy\nEfa tsara levenana angamba\n\nGasy efa hoe liam pivoarana\nNy tenim bahiny nianarana\nNy an'ny tena tsy nomena lanja\n\nDia gaga ny saina zareo a\nHo aiza ary izato ianareo e\nToa haingam pamindra aok'izany\n\nAza maika hiova taranja e
Ho revo amin'ny fiainana jamba\nFa ny Gasy dia mbola hafa ihany\n\nKintana\n30-11-2023
  `,
category:'Tanindrazana',
},
{
  id:'58',
  title:'Fitia voarara',
  content:`
Na satry aza hiaraka foana dia terena ny fo mba hionona\nMandoro ny afom- pitia, tsy hay sakanana tsy azo kobonina\nSaingy indrisy fa sompatra kosa , eee ry tany tsy hilaozan' ankaso\nTsy nisy fitserana akory , toa mainka naha be ranomaso\n\nSarotra re ny hanadino ireo mamy nifampizarana \nIreo raozy niaraha namboly , toa mamelona fanantenana\nTsy maty ny fahatsiarovana e, ary tsy mba ho rava'ny taona\nNa voatery ary isika hifandao , ianao dia Malalako foana\n\nVeloma izany havako izany a, fa tonga dia teboka farany\nHikatonan'ilay bokintsika , sy hamarana koa ny tantarany\nDia misaotra indrindra malala a, fa mamy ireo vita hatrizay\nRaha mety sy mbola azo atao, any ankoatra tohizana indray\n\nKintana 
  `,
  category:'Alahelo',
},
{
  id:'59',
  title:'Mionona',
  content:`
Satria ianao nifidy ny hiara-dalana aminy dia avia aty tolorako tsodrano\nSoavadia Rahavako, mahazoa izay irina indrindra mahorena tokatrano\nRaha ilay antsika iny dia aza asiana resaka ary aza mba hiasana saina akory\nFa ato am-poko foana ka na mety hoe nangina , dia tsy maty fa fotsiny matory\n\nDia ireo zavatra efa vita sy lalana nodiavina dia aoka ireny hivalona ho tantara\nIreo tanjona niombonana , akory moa atao fa heverina ho nofinofy adala\nIzao aho vao nahatsapa sy nahalala marimarina mikasika ny tena eto an-tany \nNa satry aza hampanjaka ilay hany mba safidy dia manaiky fa alahatra eny ihany\n\nIanao aza manahy fa raha izaho tsy hanozona ny olona izay efa mba notiaviko\nNa nisampana ny lalana dia mbola voatahiry , tsy niova ny tanjona tadiaviko\nIriko ianao ho sambatra, hiadana finaritra na efa tsy eto anilako eto intsony \nMalalaka ny lalana hivoahanao ny foko ka ndehana indray misambatra ao am-pony\n\nEny e, angamba aho alahelo sy hatsiarotsiaro kely dia mety mba hanembona ny lasa\nIreo pejy izay nirakitra ny fahasambarantsika , tsy maintsy mbola hianarana mamafa\nFa tsy ataoko hita soritra amin'ny endriko eto ivelany, tsy ataoko ho fantatrao akory izany\nRaha misy ranomaso sy aretina mikiky dia afeniko any anatiko any ihany\n\nHo faranako ny resaka f'izaho koa mbola maika hamonjy ny efitranoko mangina\nDia averiko ihany ny teny izay voalazako , tsara tsodrano indrindra akia ry Tiana \nIzaho hitady toerana sy lalana hanarenana ny diako solafaka sahady\nFa tsy ianao ilay anjarako sy voninkazo tokana hisalotra ny anarana hoe '' Vady ''\n\nKintana 
  `,
  category:'Alahelo',
},
{
  id:'60',
  title:'Ho an`i dada',
  content:`
Izany dada izany teo\nNa inona midona na inona miseho\nDia tsy mba mety kivy\nNitraka lalandava hiatrika adidy\nSy vonona ho mpandresy\nMazana mafy ny ady no sady nifanesy\nFa foana izy nijoro\nAndry niankinana , Andry tsy nikoro\n\nEee
Izao moa atao ahoana e\nFa ny aina eto an-tany voafetran'ny fotoana \nKa  na satry aza tsy hifarana \nIreo mamy teo anilany fa feno fahasambarana \nDia tsy afaka ny handidy\nEkena angaha fa lahatra na mafy sy mangidy\nTsy navelany hitohy\nMionona ny saina na mbola tsy mahafoy \n\nAny ianao zay Dada\nLasa mantsy ianao , fa izaho eto milaza \nFa velona ianao\nVelona ato anatin'ny foko hatramizao\nTsy ho adino ianao na oviana \nNa aiza misy anao dia mbola dada tena tiana\nTsy manana sahala\nMandria ampiadanana ry Dadako malala\n\nTononkalom-pahatsiarovana ( tao anaty alahelo)\nKintana \n13 jona 2025
  `,
  category:'Alahelo',
},
{
  id:'61',
  title:'Sazio any mihitsy',
  content:`
Isika nisaraka iny tsy hoe olana be nanahoana\nFa ny zavatra mampalahelo , miraikitra ato an-tsaiko foana \nDia ity izay nataonao ho soloko, somary mba mahagaga ihany\nRaha toa tsy voalohany izy iny , faharoa ratsy indrindra eran tany\n\nNahita anareo aho omaly dia niato nandinika kely\nÔ ry ilay olontiako taloha , ny maso ihany ve no mijery e\nAngaha ary moa izato ianao natahotra tsy hisy haka vady\nSa maika ho hitako fotsiny hoe nahazo olontiana sahady\n\nFa ny tena hisaorako kosa dia Andriamanitra be indrafo\nIzay mahalala ny manao ny  ratsy ka tsy avelany ahita ny soa\nIzaho ary mbola mivavaka hoe poteo tsara mihitsy ny ho aviny\nAry enga anie izy iny Tompo,, tsy ahita izay ho tadiaviny\nAmpio mafimafy ny saziny , ho valin'ireo toetra ratsiny\nAza hitserana akory fa aleo mihitsy hinan'ny fatiny\n\nKintana
  `,
  category:'Hafa',
},
{
  id:'62',
  title:'Miofo',
  content:` 
Izao no tsara ho fantatrareo a\nRaha izay olona iray no ho leo \nDia tsy ampihemotra ny efa natomboka\n\nAleo izy hiala andaharana\nFa ny tolona akory tsy hifarana\nRaha tsy tratra ny tanjona hiombonana\n\nTsisy mahavita tena irery e\nEto isika hiarak'hijery\nIzay mbola hiafaran'ny tantara\n\nVao tsy ela no nilokaloka\nNahasondriana sy nahasodoka\nKanefa d'izao no nafitsony\n\nZao ve no mba hampandroso\nOlombelona mora miofo\nTsy mahatazona teny nomena\nMendrika antsoina ihany koe hoe\nFAHAVALON'ITY FIRENENA\n\nKintana\n23 oktobra 2023
  `,
  category:'Tanindrazana',
},
{
  id:'63',
  title:'Tsy miova',
  content:`
  Malala a\nEto no sampanana tsy maintsy hifandaozana\nEto koa no ho foana ireo dina nifanaovana\nEto no hifarana ireo tokim-panekena\nEny\nEto no hikatona ilay lapa volamena\nNonenako fahiny\n\nDia \nEto  no hisampana ny lalana hizorana\nEto no ho faty ilay fitia nifanolorana\nEto koa ny saina no tsy maintsy hifanadino\nEny\nEto no ho tanteraka ilay nofy tsy nampino\nHoe nisaraka iny isika\n\nFa\nEto kosa anefa no mbola hamafisiko\nEto no hilazako fa feno anao ny misiko\nEto no hanavaozako ny voady efa nomeko\nEny\nSanatria tsy hiova ny ENY efa nekeko\nTsy hiova mandramaty\n\nKintan'natiora
  `,
  category:'Alahelo',
},
{
  id:'64',
  title:'Miangatra ny fiainana e',
  content:`
Mba miangatra loatra ny fiainana ka\nSamy olombelona ihany,samy taranak'i Adama\nDia misy no voatsindry mafy, natao tsy ahita hazavana\nAmizany hoe resam-pitiavana\nIzay tiana sy mba niantsampazana\nNanilika nanda daholo\nMisy kanefa any tsapa sy hita fa voakolokolo\nTsy mahafantatra akory izany hoe aretim-pitia\nVao misaraka etsy ny androany, rahampitso manorina  ery\nNy marina aloha tsy hafenina fa be fialonana kely amizany a\nDia miteny mangina any anaty hoe\n"Miangatra loatra ny tany"\n\nKintana
  `,
  category:'Alahelo',
},
{
  id:'65',
  title:'Rafahantrana',
  content:`
Tsy lahatra akory rafahantrana\nNa anjara tandrify tsy azo hialana \nFa rahona sendra mandalo ihany\nTsy hahasarona mandrakizay ny tany\n\nTsy nisy natokana ho farahidiny\nHiady amin’ny fiainana sy ny ngidiny\nRaha tia mifanohana mantsy isika \nDia tsy maintsy hiaraka ho tafita\n\nKintana\n06_05_2021
  `,
  category:'Hafa',
},
{
  id:'66',
  title:'Tahak`izay namboly',
  content:`
Ny zaza Malagasy hoy aho raha mba mikiry mianatra e\nDia sasa-miandry foana ny valin-kasasarany\nEfa dimy taona nahavita ny fianarany\nFa mbola tsisy ny asa hamelomam-bady\nVao mangiran-dratsy dia lasa mba mitady\nSaingy mody maina raha maty ny masoandro \nVizaka ny tena , torovana ny ranjo\nKotsakotsan'ny hatsembohana pataloha sy akanjo\nFa ny loza sy ny atambo\nToa mandamoaka foana ny ezaka natao\nNy sakaiza fahazaza niara nilalao\nTsy mba nandia sekoly...\nMoa efa aiza izao\nAo ny manana omby, manan-tabimbary\nIalahy nianatra indray no toa tsy zarizary\n\nFa tany an-dakilasy  no be fanantenana \nHoe mba isan'ny hamiratra amin'ny samy eo an-tanana\nKanjo tsy nampoizina ny tohin'ny tantara\nFa toa niova ho mangidy ilay ho avy tsaratsara \nMba nofinofy teo\nEee zao moa atao ahoana e, tsy handrenesam-peo \nNy valin-kasasarana \nMampanontany tena hoe \nMbola mahatafita ve ny resaka fianarana \nToa kely ny finoana \nMaromaro ihany izay no hita fa  nidona\nSy tsy nahita ombana\nDia kivikivy avy eo mody any an-tanana \nSy tongatonga saina fa toa laza fotsiny ihany \nIlay hoe nandia sekoly \nAveo latsa-panenenana , tahak'izay namboly \n\nKintana \n24 janvier 2025
`,
category:'Hafa',
},
{
  id:'67',
  title:'Tsy maty ny fahatsiarovana',
  content:`
Mbola kely aho tsaroako no nilaozanao\nTsy nisy hala nenina akory natao \nFa nifarana tampoka teo ny tantara\n\nOra izay tsy nampoizina akory\nIny ianao Neny dia lasa natory\nIndrisy fa natory mandrakizay\n\nAtramin'izao mantsy dia mbola tadidy\nIlay andro manjomnona tena nangidy\nNahatsapako ny ankason'ny tany\n\nNy foko izay mbola niandrandra mazava\nNo sendra alahelo sy nanjombon dava\nEee,maty ilay kintan'ny fanantenany\n\nKanefa toky no omeko\nFa mandrakizay ianao tsy ho adino\nIzao mantsy Neny manaiky sy mino\nHoe any andro iray mbola hifankahita\n\n"Ny fahatsiarovana akory tsy maty"\nKintana\n23 oktobra 202
  `,
category:'Fahatsiarovana',
},
{
  id:'68',
  title:'Miangatra ny tany',
  content:`
Lasa ilay masoandro \nDia aizina no sisa nanarona ny tany\nNahazo laka feno ka izay mety ho fiafarany\nToa nofinofy ihany\nNy saina aza tsy mino fa hisy akory izany\n\nFa ilay hany Fianteherana sy Andry koa niankinana\nIlay tena hasambarana tsy foiko hanombinana\nNo indro f'efa lasana \nTsy ho hitako eto intsony \nVoarindrina ao am-pasana\n\nDia izao moa alahelo \nSy sentom-pahatsiarovana no io mameno kianja\nRanomaso foana no toa mifaly avanja\nMandrakotra ny androany \nMahavariana hoy aho \n" MIANGATRA NY TANY "\n\nFa ny marina tsy afenina e\nNy fo rehefa namoy ilay tena sarobidiny\nRaha terena hoe izao no lahatra ...\nKanefa tsy safidiny\nDia mandra-maty izy hiaina ny faitra sy ny ngidiny\n\nEny hoy aho ry tany\nRaha tsapanao izany \nAngamba na ianao aza nahay nitsetra ihany \n\nKintana 
  `,
  category:'Alahelo',
},
{
  id:'69',
  title:'Resy noho ny farany',
  content:`
Nizara hazavana ilay kintana sy johary\nNamiratra tsy saron'ny raho mitatao\nIreo tombam binavinany toa nofy vita sary\nFotoana vitsy monja dia rifatra nandao\n\nNahery ampiandohana ny hazavana nentiny\nFa saingy indrisy moa , toa tsy mba tra maraina\nIlay hany fibalikany,fanilo noraketiny \nNanjary haizim pito,,mampahory fo sy saina \n\nIndrisy,mafy  loatra ny aizina nianjady\nKa takona tanteraka ny momba azy rehetra\nNa aza efa niezaka nanohitra sy niady\nDia resy nony farany,fanilo iray voafetra\n\nKintana
  `,
category:'Alahelo',
},
{
  id:'70',
  title:'Ao am-ponay foana',
  content:`
Izay rehetra atao\nToa sambo koa mitondra \nAny anaty fahatsiarovana\n\nTe ahita anao\nNa iray segondra monja\nIty foko fa torovana\n\nMbola tsy mahafoy\nSy mila mafy anao\nMba ho afaka hiantana\n\nDada o, satry hitohy \nNy teo anilanao\nTsy hisy fiafarana \n\nFa tena hasambarana \nSy paradisa an-tany \nSaingy moa indrisy \n\nNalaky dia nifarana \nKa niova ho tomany \nIlay hazavana nisy\n\nKanefa ianao ry Dada \nNa voatery ho nandao\nDia Dada tiana foana \n\nNy marina mazava e\nNy fahatsiarovako ao \nTsy ho vasoky ny taona \n\nKintana \n\nTononkalom-pahatsiarovana\nKintana 
  `,
  category:'Fahatsiarovana',
},
{
  id:'71',
  title:'Nenina',
  content:`
Raha toa mantsy ny foko nanaiky ny nangina\nRaha haiko nofefena  ny tsy hitia anao \nDia tena azoko antoka tsy misy fanahiana\nFa lavitra ny fiainako izao fijalina izao\n\nRaha toa aho mba tsy dodona sy maikamaika foana\nDia mety ho namiratra io masoandroko io\nF'izao ankehitriny, voatery aho ty hisaona \nMitafy ranomaso sy jembin'ny tadio\n\nRaha toa aho mba nanaraka ny lamina sy tendry\nTsy hisavika saranga fa niandry izay ho anjara\nTahak'izay nino  anatra nitoetra ho zaza hendry \nFa neniko  androny ny nioty izay voarara \n\nRaha mba fantatro mialoha fa tsy maintsy hisy sarany\nNy fitiavana fohazina amin'ny ora tsy safidiny\nAngamba hoy aho ny foko nahay niandry ny anjarany\nKa tsy nisotro akory ny faitra sy ny ngidiny\n\nKintana
  `,
  category:'Alahelo',
},
{
  id:'72',
  title:'Nofy nitondra hasambarana',
  content:`
Misaotra ry Dada Malala a, misaotra tsy mba manadino\nAnkehitriny ny foko efa nionona, ny saiko manaiky sy mino \nEny,na efa lasa aza ianao, dia mbola eto anilako ihany\nMitondra fitiavana feno, mitondra hasambarana mamy\n\nKintana\nNy alin'ny talata 29 avrily 2025
  `,
  category:'Hafa',
},
{
  id:'73',
  title:'Sambatra ianareo',
  content:`
Vao nahita anareo aho dia niondrika avy hatrany\nTsy nahajery akory fa nibanjina ny tany\nEny, niondrika aho nanaja ny hasambaranao\n\nNa narary aza ny foko dia nanaiky mora foana\nFa tsy maintsy mbola ho avy e, tsy maintsy hisy fotoana\nHiova fahasambarana izao sentosento izao\n\nSaingy\nNy marina zareo aleo dia ho lazaina a\nTsy manozona aho akory na hafahafa saina\nFa manody ny alahelon'ny fo tsy manan tsiny\n\nEkena aloha fa sambatra sy faly ianao androany \nTsy mahatsapa akory fa any indray andro any\nTsy maintsy mbola ho rendrika iny sambonareo iny\n\nKintana\n17 novambra 2023
  `,
  category:'Alahelo',
},
{
  id:'74',
  title:'Ny lasan`ny fahazazana',
  content:`
Tadidy tsy mety ho adinon'ny saina \nIreny tantaran'ny fahazazana \nDia tao ireo ratra izay nampitaraina \nSy ireo zava-tsoa nampifaly mazàna \n\nDia ny akon'ireny no injao fa miverina  \nMbola mandindona anatin'ny fo \nToa mahery vaika tsy azo leferina \nMahasondriana , mahalasa ambiroa \n \nNy fahatsiarovana ? Tsy halako akory \nNo sady  tsy tiako fa manorisory \nMitondra alahelo sy sento ato am-poko \n \nKanefa ireo lasa tahirin'ny saina \nNo ampahatsiahiviny ahy isa- maraina \nNy lasan'ny fahazazana tsy foiko \n \nKintana \n12 avrily 2024
  `,
  category:'Fahatsiarovana',
},
{
  id:'75',
  title:'Tandindona tsy maty',
  content:`
Tandindona tsy maty na nilaozan'ny mazava\nFahatsiarovana tsy lefy fa misoritra amin'ny tava\nIreny diarin'ny fitiavana voarakitry ny saiko\nSy nafantsikao tanaty ry Malala nolalaiko\n\nEny hoy aho , tsy hahagaha raha ny tany sy ny fombany\nIlay domina nantenaina izao no babo sy ao am-ponjany\nFeno sompatra e ny fiainana, nefa kosa sasa-poana\nFa ny fahatsiarovako azy tsy ho vasoky ny taona\n\nTsy akory ny elanelana hahatapaka ny tady\nIzay tontolo samihafa sanatria tsy handrava voady\nIny sambontsika iny tsy ho rendrika na oviana\n\nAry mainka ho amafisiko ny toky efa nomeko\nTsy hiova fa ianao no ilay malala efa nekeko\nHitoetra am-poko foana , ho Malala tena tiana\n\nKintana
  `,
  category:'Fitiavana',
},
{
  id:'76',
  title:'Teny Malagasy',
  content:`
Tiako sy lalaiko fa teny nentin Drazako\nEny , reharehako tsy afaka ato am bavako\nN'aiza n'aiza alehako , andrianiko fa teniko\nYzaho no efa babony, izay aloha tsy afeniko\n\nManana aho fa manana ny Teny Malagasy
Ary tena hijoroako na iza hanaratsy \nLova sarobidiko tsy hatakalo ny hafa\nAsehoko mihitsy rehefa izaho mitafa hoe\nGasy tsy mivadika aho , na fomba na fiteny\nAry averiko lazaina hanako ombieny ombieny fa\nSitraka sy telina , mamy tena mamy\nYlay TENY MALAGASY ,tokana eto an tany\n\nKintana
`,
category:'Tanindrazana',
},
{ 
  id:'77',
  title:'Tsy hitsahatra hifanjohy',
  content:`
Efa maro izay ny lasa izay niarahan namita\nSy ny pejy tafavadika nandraketana ny antsika \nEny hoy aho, ireny akory tsy hoe fifaliana hatrany \nFa nahazo laka tao ny alahelo sy tomany \n\nDia mazana koa mandalo ireny sedra tsy hay tohaina \nMahakivy ny fanahy sy mahakely indrindra ny aina\nSaingy izay moa ilay fitia , raha tiana ho hateza\nMila miatrika sy sahy amin'ny lalana mideza\n\nFa tsaroako indrindra eto ireo fotoana nisarahana\nNilalaovana irery,toa kamboty very namana \nDia ny fo tsy mba mamoy , mbola ao ilay faniriany\nFa tsy rava sanatria ilay naorina fahiny\n\nAry ireo rehetra ireo no zary mainka nampiray\nMba ho to ilay nofinofy, dia ilay ho mandrakizay\nTsy ny aina no hametra , any ankoatra mbola hitohy\nRaha ny foko sy ny anao, tsy hitsahatra hifanjohy\n\nKintana \n26 03 2025

  `,
  category:'Fitiavana',
},
{
  id:'78',
  title:'Veloma mbola hiaona',
  content:`
Veloma mandrampihaona e, izay no sisa ambarako \nFa lasa ianao ry Dada ilay tena fahasambarako\nLasana any ankoatra tsy hiverina intsony \n\nSoavadia ry Dada a, tongava soa ianao\nMandria am piadanana amin'ny fiainana vaovao\nHandova paradisa , ilay saha edena  ambony\n\nKintana 
  `,
  category:'Alahelo',
},
{
  id:'79',
  title:'Ny malalako',
  content:`
Kanto manoatra ny taratry volana fenomanana ny tsikin'ny Malalako\nMamirapiratra manoatra ny famirapiratry ny kintana mameno ny habakabaka ny endriny\nNiantso ahy tamin'ny foe malefaka izy ka taitra tao amin'ny torimasoko aho\nFinaritra ny sofiko mandre ny tenimamy aloaky ny vavany\n\nTsy mba sasatra mizara fitiavana izy ary tsy mitsahatra manome tokim pitia\nFa na ny ranomasina lalina mbamin'ny torapasika midadasika ary menatra ny hifampitaha amin'ny fitiavany\nLapa volamena tsy  manan tsahala ny fony\nSambatra aho monina ao sy misalotra ny anaram boninahitra hoe Malalany\n\nKintana
  `,
  category:'Fitiavana',
},
{
  id:'80',
  title:'Nahoana',
  content:`
Nahoana no misy izany alina izany\nNahoana no misy raha ampitomany\nNahoana no tsy mahasambatra akory\nAlina saingy tsy ahitana tory\n\nNahoana no misy ny nofy mandalo\nNahoana no misy raha toa ho fahavalo\nNahoana no mainka manampy toloko\nNofy fa manorisory ny foko\n\nNahoana no misy ny volana ambony\nNahoana no misy raha tsy hazava intsony\nNahoana no miafina tsy sahy miseho\nVola-misaona mitondra toreo\n\nNahoana no misy ny kintana maro\nNahoana no misy raha tsy afaka hiaro\nNahoana no menatry ny andro maraina\nKinta-mamiratra mampitaraina\n\nNahoana no misy fahanginan'ny tany\nNahoana no misy raha hampitomany\nNahoana no mbola mamerina tsiahy\nFahanginana toa mampahory fanahy\n\nNahoana no misy ny fanantenana\nNahoana no misy tsy afak'hialana\nNahoana no tsy mba nametraka toky\nFanantenana fa sahy nisoloky\n\nNahoana no nisy ary izany fitiavana\nNahoana no nisy raha mila tambazana\nNahoana no tsy hita ilay tia sady tiana\nFitiavana fa tsy mba misy hifaliana\n\nNahaoana no misy ny fiainana an tany \nNahoana no misy raha sompatra hatrany\nNahoana no nisy raha mainka anahirana\nNY FIAINANA AN TANY TSY MISY MANGIRANA\n\nkintana\n15 _08 _2023

  `,
  category:'Fiainana',
},
{
  id:'81',
  title:'Voninkazo voarara',
  content:`
Fa  ny zavatra tsy tsapan'ny fonao mody adala\nDia misy fetra ihany ny fotoana hiangaviako\nHilazako hoe ianao no tena tiako\nFa rehefa tara loatra dia mety aho mba ho kivy\nHiova lasy indray\nIzao koa mbola izy\nAtaovy an-tsaina foana\nFa misy ihany fotoana\nAnehoana ambom-po\nIzaho aloha manaiky fa tena tia tokoa\nSaingy ianao refa tsy tia,aleoko koa mamoy\nAleo mampionon tena raha lanana tsy hitohy
Ka dia veloma mandrampihaona e,izay sisa azo ambara\nTiako ianao fa saingy VONINKAZO VOARARA\n\nKintana
`,
category:'Hafa',
},
{
  id:'82',
  title:'Ny fiainana eto antany',
  content:`
Eto anie izay tia dia tsy maintsy  hoe ratraina e\nFirifiry moa no efa niaritra an'izany\nMazàna ianao miteny hoe sarotra ny miaina\nFa efa izany mihitsy ny fiainana eto antany\n\nImpiry moa ianao zay no nanam-paniriana \nKanefa  mba impiry no tanteraka izany\nIanao rehefa tia dia matetika tsy tiana\nFa efa izany mihitsy ny fiainana eto antany\n\nDia toy izany foana ny zavatra miseho\nKa mety ianao ho zendana sy ho gagagaga ihany\nFa anio ny fonao iny dia amboary sy tefeo\nFa efa izany mihitsy ny fiainana eto antany\n\nMarina dia marina fa sarotra ny miaina a\nTsy misy fahasambarana fa feno ratram-po\nRehefa tena tia ianao matetika tsy ilaina\nNa mety ho tiana ihany fa laharana faharoa\n\nKintana
  `,
  category:'Fiainana',
},
{
  id:'83',
  title:'Mafy',
  content:`
Ny sobika aza hono mba manan tandrify\nKanefa ny anjarako tsy hitako ihany\nNy fanantenako efa tena manify\nFa miangatra loatra ny fiainana an tany\n\nAn- taona maro aho izay no efa niandrandra\nHoe aiza ilay tokana ho silam panahiko\nFa io tany io raha nahay nanavandra\nAngamba ho tanteraka izay nangatahiko\n\nKintana
  `,
  category:'Alahelo',
},
{
  id:'84',
  title:'Efa hifarana',
  content:`
Masoandro takariva\nKintan'ny maraina\nEee,, kely sy madiva\nTsy afak'hantenaina\nHanazava intsony\n\nAkaiky ny fotoana\nSy ny ali maizim bolana\nHo ringana sy ho foana\nIlay mba nifanolorana\nKa tsy haiko ny hitony\n\nNy sampanana efa io\nMiandry ny hifandaozana\nNopahon'ny tadio\nIlay voady nifanaovana\nKa lasa nitsilopy\n\nNy foko mirana iny\nNanjary nitoreo\nFoana izay niriany\nKa nangasihasy teo\nIlay hany nofinofy\n\nKintana
  `,
  category:'Alaheho',
},
{ 
  id:'85',
   title: 'Tsodrano',
    content:  `Misaotra akia namafa ireo vitantsika niaraka\nMisaotra nanadino ka nilaza fa hisaraka\nIzaho moa tsy hanakana hoy aho hoe mandehana\nFa ny aty tsy mihazona izay efa tsy tamana\n\nRaha toa ianao nahita ny akanga tsara soratra\nDia adinoy ny eto fa any indray miantoraka\nTsy arahiko alahelo fa tolorako tsodrano\nMahazoa izay hirina mahorena tokatrano\n\nSoa akia ny vita a tsisy ratsy nifanaovana\nTsy nisy fitapitaka ny kianja nilalaovana\nFa ny antsika mihitsy no efa tsy anjara\nKa aleo mampionon tena VELOMA RY MALALA\n\nKanefa kosa aloha izao no hany teniko\nAleo dia ho lazaiko , ny marina tsy afeniko\nRehefa ianao nandeha dia ny hevitrao hazomy\nFa aza mieritreritra ny hiverina eto intsony\n\nKintana\n24 01 2023 `,
    category:'Fitiavana',
},
 ];

  // -------------------------
  // Filtrage selon catégorie
  // -------------------------
  const filteredPoems =
    selectedCategory.toLowerCase() === 'sokajy rehetra'
      ? poems
      : poems.filter((p) => p.category === selectedCategory);

  // -------------------------
  // Render: Biographie
  // -------------------------
  const renderBiography = () => (
    <View style={styles.card}>
      <View style={styles.imageGlow}>
        {/* Remplace la source par ton image (Snack assets ou uri) */}
        <Image
          source={require('./portrait.png')}
          style={{ width: width * 0.5, height: width * 0.5, borderRadius: width * 0.25 }}
        />
      </View>

      <Text style={styles.authorName}>RANDRIANOELINA Fanambinantsoa Safidiniaina</Text>

      <ScrollView style={{ maxHeight: height * 0.5 }}>
        <Text style={styles.textContent}>
          Zanak'i RANDRIANOELINA Jhonson sy RALISOA Jacqueline, teraka ny 22 Jolay 2003 tao
          Amparamanina Ambatomainty. Nanomboka nanoratra teo amin'ny faha 18 taonany ary niditra ho
          mpikambana Malagasy Manoratra ny taona 2022. Misalotra ny solon'anarana hoe "Kintana" moa izy
          eo amin'ny sehatry ny Literatiora Malagasy, misongadina ao amin'ny asa sorany ny alahelo sy ny
          fahatsiarovana ary ny fanehoana fa sompatra ny tany.
        </Text>
      </ScrollView>
    </View>
  );

  // -------------------------
  // Render: A propos
  // -------------------------
  const renderAPropos = () => (
    <View style={styles.card}>
      <Image
        source={require('./icon.png')}
        style={{ width: width * 0.22, height: width * 0.22, marginBottom: 10 }}
      />
      <Text style={styles.title}></Text>
      <Text style={styles.textContent}>
        Kintana{'\n'}
        Version : 1.0.0{'\n'}
        Développeur : Safidiniaina{'\n'}
        Isan'ny tononkalo : 85{'\n'}
        fanambinantsoasafidiniaina@gmail.com{'\n'}{'\n'}
        ❤️ Mamakia finaritra ❤️
      </Text>
    </View>
  );

  // -------------------------
  // Render: liste poèmes
  // -------------------------
  const renderPoemList = () => (
    <View style={styles.poemList}>
      {filteredPoems.slice().reverse().map((poem) => (
        <TouchableOpacity
          key={poem.id}
          style={styles.poemCard}
          activeOpacity={0.9}
          onPress={() => setSelectedPoem(poem)}
        >
          <Text style={styles.poemTitle}>{poem.title}</Text>
          <Text style={styles.poemCategory}>({poem.category})</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  // -------------------------
  // Render: poème sélectionné (inner ScrollView pour long texte)
  // -------------------------
  const renderSelectedPoem = () => (
    <View style={styles.poemDetail}>
      <Text style={styles.poemDetailTitle}>{selectedPoem.title}</Text>

      {/* Inner ScrollView : nestedScrollEnabled important pour Android */}
      <ScrollView
        style={styles.poemScroll}
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <Text style={styles.poemText}>{selectedPoem.content}</Text>
      </ScrollView>

      {/* Bouton retour modernisé (rouge) */}
      <TouchableOpacity
        style={styles.backButtonModern}
        onPress={() => setSelectedPoem(null)}
        activeOpacity={0.85}
      >
        <Text style={styles.backButtonIcon}>←</Text>
        <Text style={styles.backButtonLabel}>Hiverina</Text>
      </TouchableOpacity>
    </View>
  );

  // -------------------------
  // UI PRINCIPALE
  // -------------------------
  return (
    <View style={styles.container}>
      {/* MENU FLOTTANT EN HAUT (descendu un peu) */}
      <View style={styles.floatingMenu}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesBar}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catButton, selectedCategory === cat && styles.catButtonSelected]}
              onPress={() => {
                setSelectedCategory(cat);
                setSelectedPoem(null);
              }}
              activeOpacity={0.8}
            >
              <Text style={[styles.catText, selectedCategory === cat && styles.catTextSelected]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* CONTENU PRINCIPAL ANIMÉ */}
      <Animated.View style={[styles.animatedContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {/* Outer ScrollView (page) : permet de défiler si la carte est plus grande que l'écran */}
        <ScrollView
          style={{ flex: 1, width: '100%' }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: height * 0.12 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Affichage conditionnel : si un poème est sélectionné, on affiche renderSelectedPoem (qui contient son propre ScrollView) */}
          {selectedCategory === 'Mpanoratra'
            ? renderBiography()
            : selectedCategory === 'A propos'
            ? renderAPropos()
            : selectedPoem
            ? renderSelectedPoem()
            : renderPoemList()}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

/* ============================
   Styles
   ============================ */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F9ED', paddingTop: height * 0.03 },

  // menu flottant (descendu légèrement)
  floatingMenu: { position: 'absolute', top: height * 0.08, left: 0, right: 0, zIndex: 30, paddingVertical: 6, alignItems: 'center' },
  categoriesBar: { paddingHorizontal: width * 0.03, alignItems: 'center' },
  catButton: { backgroundColor: '#DADADA', borderRadius: 22, paddingVertical: height * 0.012, paddingHorizontal: width * 0.04, marginHorizontal: 6 },
  catButtonSelected: { backgroundColor: 'green', elevation: 4 },
  catText: { color: '#333', fontSize: width * 0.04, fontWeight: '700' },
  catTextSelected: { color: 'white' },

  // animated container (espace pour laisser le menu)
  animatedContainer: { flex: 1, marginTop: height * 0.14 },
  // carte principale (bio / a-propos)
  card: {
    alignItems: 'center',
    padding: width * 0.04,
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: width * 0.05,
    marginVertical: height * 0.03,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  imageGlow: { shadowColor: 'green', shadowOpacity: 0.5, shadowRadius: 12, elevation: 8, borderRadius: width * 0.25, marginBottom: 12,},
  authorName: { fontSize: width * 0.065, fontWeight: '800', color: 'green', textAlign: 'center', marginBottom: 10,fontFamily:'cursive' },
  title: { fontSize: width * 0.055, fontWeight: '800', color: 'green', textAlign: 'center', marginBottom: 6},
  textContent: { fontSize: width * 0.045, textAlign: 'center', color: '#333', lineHeight: height * 0.03, fontFamily: Platform.OS === 'android' ? 'Georgia' : undefined },

  // liste poèmes
  poemList: { marginTop: height * 0.01, paddingHorizontal: width * 0.01 },
  poemCard: { backgroundColor: '#fff', padding: width * 0.010, borderRadius: 16, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 3, elevation: 3 },
  poemTitle: { fontSize: width * 0.07, fontWeight: 'bold', color: 'green', textAlign: 'center',fontFamily:'cursive',fontStyle:'italic'  },
  poemCategory: { fontSize: width * 0.04, color: 'grey', textAlign: 'center', marginTop: 6 },

  // détail poème
  poemDetail: { alignItems: 'center', paddingHorizontal: width * 0.04, paddingTop: height * 0.02 },
  poemDetailTitle: { fontSize: width * 0.07, fontWeight: 'bold', color: 'green', textAlign: 'center', marginBottom: 12 ,fontFamily:'cursive',fontStyle:'italic'},
  poemScroll: { maxHeight: height * 0.62, width: '100%' }, // important: inner scroll
  poemText: { fontSize: width * 0.040, textAlign: 'center', color: '#333', lineHeight: height * 0.03 },

  // bouton retour modernisé (rouge)
  backButtonModern: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#D9302A', paddingVertical: height * 0.014, paddingHorizontal: width * 0.06, borderRadius: 30, marginTop: height * 0.03, elevation: 6 },
  backButtonIcon: { color: 'white', fontSize: width * 0.055, marginRight: 10, fontWeight: '700' },
  backButtonLabel: { color: 'white', fontSize: width * 0.05, fontWeight: '700' },
});
