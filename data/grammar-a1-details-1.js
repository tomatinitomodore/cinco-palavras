// Gramatyka A1, ujęcie szczegółowe: tematy 1–8. Format bloków jak w grammar-a1.js.
window.GRAMMAR_A1_DETAILS = {};
// Odmiana z formą vós (6 form w kolejności osób).
window.GRAMMAR_CONJ = verbs => ({
  table: {
    head: ['osoba', ...Object.keys(verbs).map(v => `*${v}*`)],
    rows: ['eu', 'tu', 'ele / ela / você', 'nós', '(vós)', 'eles / elas / vocês'].map((p, i) =>
      [p, ...Object.values(verbs).map(forms => forms.split(' ')[i])])
  }
});

Object.assign(window.GRAMMAR_A1_DETAILS, {
  zaimki: [
    { h: 'Pełny system form' },
    'Portugalski zachował w zaimkach resztki łacińskich przypadków. Osobne formy mają: podmiot, dopełnienie bliższe (*complemento direto*), dopełnienie dalsze (*complemento indireto*) i pozycja po przyimku.',
    { table: { head: ['podmiot', 'bliższe', 'dalsze', 'po przyimku', 'z *com*'], rows: [
      ['eu', 'me', 'me', 'mim', 'comigo'], ['tu', 'te', 'te', 'ti', 'contigo'], ['ele / ela', 'o / a', 'lhe', 'ele / ela', 'com ele / ela'],
      ['nós', 'nos', 'nos', 'nós', 'connosco'], ['(vós)', 'vos', 'vos', 'vós', 'convosco'], ['eles / elas', 'os / as', 'lhes', 'eles / elas', 'com eles / elas']] } },
    'Formy *me, te, o, lhe, nos, vos* są nieakcentowane (klityczne) i zawsze opierają się na czasowniku. Ich miejsce w zdaniu opisuje temat „Czasowniki zwrotne”. Zwrotne formy trzeciej osoby to *se*, po przyimku *si*, a z *com* – *consigo*.',
    { ex: [['Vejo-o todos os dias.', 'Widzę go codziennie.'], ['Telefono-lhe amanhã.', 'Zadzwonię do niego jutro.'], ['Queres vir comigo?', 'Chcesz iść ze mną?']] },
    { h: 'Pomijanie podmiotu' },
    'Portugalski europejski jest językiem z podmiotem zerowym (*sujeito nulo*). Zaimek wyraża się tylko wtedy, gdy coś wnosi:',
    { table: { head: ['powód', 'przykład'], pl: [0], rows: [
      ['kontrast', 'Eu trabalho, tu descansas.'], ['nacisk', 'Eu é que pago!'], ['usunięcie dwuznaczności', 'Ele tem razão, ela não.'], ['samodzielna odpowiedź', 'Quem quer? – Eu.']] } },
    'Zdania bezosobowe nigdy nie mają podmiotu, nawet formalnego: *Chove* (pada), *É tarde* (jest późno), *Há tempo* (jest czas). Nadużywanie *eu* brzmi nienaturalnie, tak jak ciągłe „ja” po polsku.',
    { h: 'Co się stało z vós' },
    'Dawna druga osoba liczby mnogiej *vós* (*vós falais*) wyszła z użycia w normie ogólnej. Żyje w gwarach północy, w liturgii i w tekstach uroczystych. Zastąpiło ją *vocês* z czasownikiem w trzeciej osobie.',
    'System jest jednak mieszany: przy *vocês* zachowały się dawne formy *vos*, *convosco* i *vosso*. Mówi się więc *Vocês sabem que eu vos ajudo* oraz *Vocês trouxeram o vosso carro?*',
    { h: 'Formas de tratamento' },
    'Portugalia ma wyjątkowo rozbudowany system zwracania się do rozmówcy. Oprócz zaimków używa się rzeczowników z rodzajnikiem i czasownikiem w trzeciej osobie, zupełnie jak w polskim „Czy Ania chce kawy?” powiedzianym do Ani.',
    { table: { head: ['forma', 'kiedy'], pl: [1], rows: [
      ['tu', 'rodzina, znajomi, rówieśnicy, dzieci'], ['o Pedro / a Ana', 'dystans średni: znamy imię, ale nie jesteśmy na ty'],
      ['você', 'zależnie od regionu i środowiska neutralne albo niegrzeczne'], ['a dona Ana', 'uprzejmie do kobiety, z imieniem'],
      ['o senhor / a senhora', 'oficjalnie, do nieznajomych i starszych'], ['o senhor doutor, a senhora engenheira', 'z tytułem, bardzo oficjalnie']] } },
    { ex: [['O Pedro quer um café?', 'Chce pan kawy, panie Pedro?'], ['A senhora doutora tem um minuto?', 'Czy ma pani doktor minutę?']] },
    '*Você* powstało z *vossa mercê* („wasza łaska”) przez *vossemecê*. Stąd trzecia osoba czasownika. Najbezpieczniej jest pominąć podmiot: *Quer um café?*',
    'Do wszystkich form oficjalnych dopełnienie to *o / a* i *lhe*, a zaimek dzierżawczy *seu / sua*: *Posso ajudá-lo?* (Czy mogę panu pomóc?).',
    { h: 'A gente' },
    'W mowie potocznej *a gente* znaczy „my”, ale czasownik stoi w trzeciej osobie liczby pojedynczej: *A gente vai ao cinema*. Połączenie *a gente vamos* jest uznawane za błąd.',
    { h: 'Zaimki po przyimkach: wyjątki' },
    'Po przyimku używa się *mim* i *ti*: *para mim*, *de ti*, *entre mim e ti*. Są dwa wyjątki:',
    'Po słowach *exceto, salvo, segundo, conforme, como* zostaje forma podmiotu: *todos exceto eu*, *como tu*.',
    'Gdy zaimek jest podmiotem bezokolicznika, też jest w formie podmiotu: *Este livro é para eu ler* (dla mnie do czytania), ale *Este livro é para mim*.',
    { h: 'Zmiany form o, a, os, as' },
    { table: { head: ['czasownik kończy się na', 'zmiana', 'przykład'], pl: [0, 1], rows: [
      ['-r, -s, -z', 'spółgłoska znika, zaimek to -lo, -la', 'comprar + o → comprá-lo'], ['głoskę nosową (-m, -ão, -õe)', 'zaimek to -no, -na', 'compram + o → compram-no'],
      ['inną głoskę', 'bez zmian', 'compro + o → compro-o']] } },
    'Łączą się też z dopełnieniem dalszym w jedno słowo: *me + o = mo*, *te + o = to*, *lhe + o = lho*, *lhes + o = lho*, *nos + o = no-lo*, *vos + o = vo-lo*. Na przykład *Dou-to* znaczy „Daję ci to”.'
  ],

  ser: [
    { h: 'Pochodzenie i odmiana' },
    '*Ser* łączy dwa łacińskie czasowniki: *esse* (być) i *sedere* (siedzieć). Stąd tak różne formy. Czas przeszły *fui* dzieli z czasownikiem *ir*.',
    window.GRAMMAR_CONJ({ presente: 'sou és é somos sois são', perfeito: 'fui foste foi fomos fostes foram', imperfeito: 'era eras era éramos éreis eram' }),
    'Tryb rozkazujący: *sê* (tu), *seja* (pan, pani), *sejam* (wy). Tryb łączący: *seja, sejas, seja, sejamos, sejam*.',
    { h: 'Wszystkie główne użycia' },
    { table: { head: ['funkcja', 'przykład'], pl: [0], rows: [
      ['tożsamość', 'Eu sou o Rui.'], ['zawód, funkcja', 'Ela é advogada.'], ['cecha', 'O Rui é alto.'], ['pochodzenie', 'Sou de Varsóvia.'],
      ['materiał', 'A mesa é de madeira.'], ['własność', 'O carro é da Ana.'], ['przeznaczenie', 'A carta é para ti.'], ['czas', 'É cedo. São três horas.'],
      ['cena', 'Quanto é? São dez euros.'], ['miejsce wydarzenia', 'A festa é em minha casa.'], ['stałe położenie', 'A farmácia é ali.'], ['strona bierna', 'O pão é feito aqui.']] } },
    { h: 'Rodzajnik przy orzeczniku' },
    'Zawód, narodowość, wyznanie i funkcja stoją bez rodzajnika: *É médico*, *É católica*. Rodzajnik nieokreślony wraca, gdy rzeczownik ma określenie oceniające: *É um bom médico*, *É uma médica famosa*.',
    'Rodzajnik określony identyfikuje jedyną osobę: *É o médico da minha mãe* (to ten lekarz mojej mamy). Narodowości i języki pisze się małą literą: *português, polaca*.',
    { h: 'Zgoda czasownika' },
    'Czasownik *ser* może uzgadniać się z orzecznikiem, a nie z podmiotem. To wyjątek od ogólnej zasady.',
    { table: { head: ['sytuacja', 'przykład'], pl: [0], rows: [
      ['godziny, odległości', 'São duas horas.'], ['podmiot isto, isso, tudo + l. mn.', 'Isto são problemas.'], ['podmiot rzeczowy + orzecznik w l. mn.', 'O problema são os preços.'],
      ['zaimek osobowy zawsze wygrywa', 'O responsável sou eu.'], ['ilość jako całość', 'Vinte euros é muito.']] } },
    'Na pytanie *Quem é?* odpowiada się *Sou eu* (dosłownie „jestem ja”), a nie *É eu*. Liczebność grupy: *Somos quatro* (jest nas czworo).',
    { h: 'Zdania rozszczepione' },
    '*Ser* służy do wyróżniania części zdania. Są trzy podstawowe wzory:',
    { ex: [['É o Pedro que paga.', 'To Pedro płaci.'], ['O Pedro é que paga.', 'To właśnie Pedro płaci.'], ['Quem paga é o Pedro.', 'Tym, kto płaci, jest Pedro.']] },
    'W pierwszym i trzecim wzorze *ser* przyjmuje czas zdania: *Foi o Pedro que pagou*. Partykuła *é que* z drugiego wzoru jest nieodmienna.',
    { h: 'Odpowiedź przez powtórzenie czasownika' },
    'Na pytanie „czy” Portugalczycy odpowiadają zwykle samym czasownikiem, a nie słowem *sim*.',
    { ex: [['És polaco? – Sou.', 'Jesteś Polakiem? – Tak.'], ['É longe? – É, sim.', 'Czy to daleko? – Tak, daleko.']] },
    { h: 'Wymowa' },
    '*sou* [so], *és* [ɛʃ], *é* [ɛ], *somos* [ˈsomuʃ], *são* [sɐ̃w̃]. Na północy kraju *sou* bywa wymawiane z dyftongiem [sow].'
  ],

  rodzajniki: [
    { h: 'Rodzaj według zakończenia' },
    'Łaciński rodzaj nijaki zanikł, a większość jego rzeczowników przeszła do męskiego. Zakończenie jest tylko wskazówką.',
    { table: { head: ['zakończenie', 'typowo', 'wyjątki'], pl: [0, 1], rows: [
      ['-o', 'męski', 'a mão, a tribo, a foto, a moto, a libido'], ['-a', 'żeński', 'o dia, o mapa, o planeta, o cometa, o sofá'],
      ['-ma (z greki)', 'męski', '–'], ['-ção, -são', 'żeński', 'o coração'],
      ['-ão (konkretne)', 'męski', 'a mão'], ['-ão (abstrakcyjne)', 'żeński', '–'], ['-dade, -tude', 'żeński', '–'],
      ['-gem', 'żeński', 'o personagem (obok a personagem)'], ['-ez, -eza, -ice, -ie, -ise', 'żeński', 'o xadrez, o índice'], ['-or', 'męski', 'a cor, a dor, a flor'],
      ['-l', 'męski', 'a catedral, a capital, a vogal'], ['-r', 'męski', 'a colher, a mulher'], ['-z', 'różnie', 'o nariz, a luz, a voz, a paz, a vez'], ['-em', 'różnie', 'a nuvem, a ordem, o homem, o armazém']] } },
    'Greckie rzeczowniki na *-ma* to między innymi *o problema, o sistema, o tema, o clima, o programa, o telegrama, o idioma, o diploma, o cinema, o poema, o drama*. Zwykłe słowa na *-ma* są żeńskie: *a cama, a alma, a arma, a lágrima*.',
    { h: 'Końcówka -e jest nieprzewidywalna' },
    { table: { head: ['męskie', 'żeńskie'], rows: [
      ['o leite, o nome, o dente', 'a noite, a tarde, a chave'], ['o peixe, o sangue, o pente', 'a ponte, a carne, a gente'], ['o filme, o restaurante', 'a parede, a sede, a fome']] } },
    { h: 'Rodzaj według znaczenia' },
    'Męskie są zwykle: liczby, litery, kolory, języki, miesiące, rzeki, morza, góry i wiatry (*o Tejo, o Atlântico, o português*). Żeńskie: wyspy (*a Madeira*), nauki (*a física*), dni z *-feira* oraz większość owoców (*a maçã, a pera*, ale *o figo, o limão, o ananás*).',
    { h: 'Osoby i zwierzęta' },
    { table: { head: ['wzór', 'przykłady'], pl: [0], rows: [
      ['-o → -a', 'o filho / a filha'], ['-or, -ês, -z + a', 'o professor / a professora, o juiz / a juíza'], ['-ão → -ã', 'o irmão / a irmã, o alemão / a alemã'],
      ['-ão → -oa', 'o leão / a leoa, o patrão / a patroa'], ['-ão → -ona', 'o solteirão / a solteirona'], ['-triz', 'o ator / a atriz, o imperador / a imperatriz'],
      ['-esa, -essa, -isa, -ina', 'o duque / a duquesa, o conde / a condessa, o poeta / a poetisa, o herói / a heroína'], ['zmiana samogłoski', 'o avô / a avó'],
      ['różne słowa', 'o homem / a mulher, o pai / a mãe, o rapaz / a rapariga, o genro / a nora, o boi / a vaca, o cavalo / a égua'],
      ['ta sama forma', 'o / a estudante, o / a colega, o / a dentista, o / a jovem']] } },
    'Niektóre słowa mają jeden rodzaj bez względu na płeć: *a pessoa, a criança, a vítima, a testemunha, o cônjuge*. U zwierząt dodaje się *macho* lub *fêmea*: *a girafa macho*.',
    { h: 'Rodzaj zmienia znaczenie' },
    { table: { head: ['męski', 'znaczenie', 'żeński', 'znaczenie'], pl: [1, 3], rows: [
      ['o capital', 'kapitał', 'a capital', 'stolica'], ['o rádio', 'odbiornik; rad', 'a rádio', 'stacja, radiofonia'], ['o cabeça', 'przywódca', 'a cabeça', 'głowa'],
      ['o cura', 'proboszcz', 'a cura', 'leczenie'], ['o moral', 'morale, nastrój', 'a moral', 'moralność'], ['o grama', 'gram', 'a grama', 'trawa']] } },
    { h: 'Pułapki dla Polaków' },
    { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
      ['a árvore', 'drzewo (n.)'], ['a cor', 'kolor (m.)'], ['a dor', 'ból (m.)'], ['a ponte', 'most (m.)'], ['a viagem', 'podróż (ż.), zgodnie'], ['a equipa', 'zespół (m.)'], ['o leite', 'mleko (n.)'], ['o sangue', 'krew (ż.)'], ['o sal', 'sól (ż.)'], ['o mar', 'morze (n.)']] } },
    { h: 'Kiedy używać rodzajnika określonego' },
    'Portugalski używa go szerzej niż angielski. Jest potrzebny między innymi w tych sytuacjach:',
    { table: { head: ['sytuacja', 'przykład'], pl: [0], rows: [
      ['rzecz znana lub jedyna', 'O sol já nasceu.'], ['cały gatunek, uogólnienie', 'Os gatos dormem muito.'], ['pojęcia ogólne', 'A vida é bela.'], ['imiona znanych osób', 'A Marta chegou.'],
      ['zaimek dzierżawczy', 'o meu carro'], ['części ciała i ubranie', 'Lavo as mãos.'], ['godziny', 'às duas'], ['tytuły (o kimś)', 'O professor Silva não está.'], ['po todo i ambos', 'todos os dias, ambos os livros']] } },
    { h: 'Kiedy rodzajnika nie ma' },
    { table: { head: ['sytuacja', 'przykład'], pl: [0], rows: [
      ['zawód po ser', 'Sou enfermeiro.'], ['nieokreślona ilość', 'Bebo leite. Há pão.'], ['język po falar', 'Falo português.'], ['miesiące', 'em maio'], ['własny dom', 'em casa, para casa'],
      ['zwrot do osoby', 'Bom dia, Ana!'], ['postacie historyczne', 'Camões, Fernando Pessoa'], ['środki transportu', 'de carro'], ['stałe wyrażenia', 'ter fome, ter razão']] } },
    { h: 'Nazwy geograficzne' },
    'Kraje, kontynenty, regiony, rzeki i wyspy mają zwykle rodzajnik: *a Polónia, o Brasil, os Estados Unidos, a Europa, o Algarve, os Açores*.',
    'Bez rodzajnika: *Portugal, Angola, Moçambique, Cabo Verde, São Tomé e Príncipe, Timor-Leste, Marrocos, Israel, Cuba, Andorra, Malta, Mónaco, Singapura*.',
    'Wahania w Portugalii: *Espanha, França, Itália, Inglaterra* występują po przyimku w obu wersjach: *em França* i *na França*.',
    'Miasta są bez rodzajnika, chyba że nazwa pochodzi od rzeczownika pospolitego: *o Porto, a Guarda, o Funchal, a Figueira da Foz, a Covilhã, o Rio de Janeiro*. Do tego *o Cairo* i *a Haia*.',
    { h: 'Szczegóły rodzajnika nieokreślonego' },
    '*Uns / umas* przed liczbą znaczy „około”: *uns vinte euros*. Przed *outro* nie używa się *um*: *Quero outro café* (Chcę jeszcze jedną kawę). Zdanie *Tenho carro* znaczy „jestem zmotoryzowany”, a *Tenho um carro* mówi o konkretnym aucie.',
    { h: 'Wymowa' },
    '*o* [u], *a* [ɐ], *os* [uʃ], *as* [ɐʃ]. Końcowe *-s* przed samogłoską brzmi [z]: *os amigos* [uz ɐˈmiɡuʃ], a przed spółgłoską dźwięczną [ʒ]: *os dias* [uʒ ˈdiɐʃ].'
  ],

  'liczba-mnoga': [
    { h: 'Samogłoski i spółgłoski' },
    { table: { head: ['zakończenie', 'zasada', 'przykłady'], pl: [0, 1], rows: [
      ['samogłoska, dyftong', '+ s', 'a casa → casas, o pai → pais'], ['-ã, -ãe', '+ s', 'a maçã → maçãs, a mãe → mães'], ['-r, -z', '+ es', 'a mulher → mulheres, a luz → luzes'],
      ['-s akcentowane', '+ es, często bez kreski', 'o mês → meses, o país → países, o português → portugueses'], ['-s nieakcentowane', 'bez zmian', 'o lápis, o ténis, o oásis'],
      ['-x', 'bez zmian', 'o tórax → os tórax'], ['-m', '-ns', 'o jardim → jardins'], ['-n', '-nes lub -ns', 'o hífen → hífenes / hifens']] } },
    'Wyjątek: *o cais* (nabrzeże) jest nieodmienne mimo akcentu na końcu. W *júnior → juniores* i *sénior → seniores* akcent przesuwa się o sylabę.',
    { h: 'Rzeczowniki na -l' },
    { table: { head: ['zakończenie', 'zmiana', 'przykłady'], pl: [0, 1], rows: [
      ['-al', '-ais', 'o animal → animais'], ['-el akcentowane', '-éis', 'o papel → papéis'], ['-el nieakcentowane', '-eis', 'o túnel → túneis'], ['-ol', '-óis', 'o lençol → lençóis'],
      ['-ul', '-uis', 'azul → azuis'], ['-il akcentowane', '-is', 'o barril → barris'], ['-il nieakcentowane', '-eis', 'fácil → fáceis, o réptil → répteis']] } },
    'Wyjątki: *o mal → os males*, *o cônsul → os cônsules*, *o real → os réis* (dawna moneta; współczesny *real* ma *reais*). Słowo *mel* ma dwie formy: *méis* i *meles*, a *álcool* – *álcoois*.',
    { h: 'Rzeczowniki na -ão' },
    'Trzy końcówki odpowiadają trzem różnym łacińskim zakończeniom, które w liczbie pojedynczej zlały się w *-ão*: *-ones* dało *-ões*, *-anes* dało *-ães*, a *-anos* dało *-ãos*.',
    { table: { head: ['typ', 'słowa'], pl: [], rows: [
      ['-ões', 'avião, botão, coração, estação, leão, limão, lição, melão, opinião, patrão, televisão'],
      ['-ães', 'alemão, cão, capitão, catalão, escrivão, pão, tabelião'],
      ['-ãos', 'cidadão, cristão, grão, irmão, mão, pagão, vão'],
      ['-ãos (nieakcentowane)', 'bênção, órfão, órgão, sótão']] } },
    'Typ *-ões* jest otwarty: trafiają do niego wszystkie nowe słowa, zgrubienia i rzeczowniki na *-ção*. Pozostałe dwa trzeba zapamiętać.',
    'Kilka słów ma formy oboczne: *ancião* i *aldeão* (*-ãos, -ões, -ães*), *anão* i *corrimão* (*-ões, -ãos*), *guardião* i *charlatão* (*-ões, -ães*), *vulcão* i *verão* (dziś zwykle *-ões*).',
    { h: 'Metafonia: zmiana barwy samogłoski' },
    'W wielu słowach męskich zamknięte *o* [o] w liczbie mnogiej otwiera się do [ɔ]. Pisownia tego nie pokazuje: *o ovo* [ˈovu], ale *os ovos* [ˈɔvuʃ].',
    { table: { head: ['z otwarciem [ɔ]', 'bez zmiany [o]'], rows: [
      ['ovo, olho, osso, porto', 'bolo, almoço, dono'], ['jogo, fogo, povo, corpo', 'lobo, polvo, rosto'], ['porco, poço, esforço, imposto', 'bolso, acordo, gosto']] } },
    { h: 'Tylko liczba mnoga i zmiana znaczenia' },
    'Tylko w liczbie mnogiej używa się między innymi *os óculos* (okulary), *os parabéns* (gratulacje), *as férias* (wakacje), *os arredores* (okolice), *as costas* (plecy; *a costa* to wybrzeże). *As calças* (spodnie) mówi się zwykle w liczbie mnogiej.',
    'Forma męska obejmuje obie płcie: *os pais* (rodzice), *os irmãos* (rodzeństwo), *os filhos* (dzieci), *os tios* (wujostwo). Wyjątkowo „dziadkowie” to *os avós* z otwartym *ó*, od formy żeńskiej. *Os avôs* to sami dziadkowie płci męskiej.',
    { h: 'Rzeczowniki złożone' },
    { table: { head: ['budowa', 'co się odmienia', 'przykłady'], pl: [0, 1], rows: [
      ['rzeczownik + przymiotnik', 'oba', 'segunda-feira → segundas-feiras'], ['przymiotnik + rzeczownik', 'oba', 'pequeno-almoço → pequenos-almoços'],
      ['czasownik + rzeczownik', 'tylko drugi', 'guarda-chuva → guarda-chuvas'], ['z przyimkiem', 'tylko pierwszy', 'fim de semana → fins de semana'],
      ['drugi określa pierwszy', 'pierwszy, czasem oba', 'palavra-chave → palavras-chave'], ['drugi już w l. mn.', 'nic', 'o saca-rolhas → os saca-rolhas']] } },
    { h: 'Zdrobnienia i zapożyczenia' },
    'Przy *-zinho* liczbę mnogą ma także rdzeń, ale bez jego końcowego *-s*: *pão → pãezinhos*, *animal → animaizinhos*. Zapożyczenia przyswojone idą za regułami: *o bar → bares*, *o líder → líderes*, *o hambúrguer → hambúrgueres*.',
    { h: 'Liczba pojedyncza zamiast mnogiej' },
    'Rzeczowniki zbiorowe mają czasownik w liczbie pojedynczej: *A gente é simpática*, *A polícia chegou*, *A família está em casa*.'
  ],

  przymiotniki: [
    { h: 'Tworzenie rodzaju żeńskiego' },
    { table: { head: ['męski', 'żeński', 'przykłady i wyjątki'], pl: [], rows: [
      ['-o', '-a', 'alto / alta'], ['-ês', '-esa', 'português / portuguesa (ale: cortês)'], ['-or', '-ora', 'trabalhador / trabalhadora'], ['-u', '-ua', 'cru / crua, nu / nua (ale: hindu)'],
      ['-eu', '-eia', 'europeu / europeia (ale: judeu / judia)'], ['-ão', '-ã', 'alemão / alemã, são / sã'], ['-ão', '-ona', 'comilão / comilona'], ['-ol', '-ola', 'espanhol / espanhola']] } },
    'Porównawcze na *-or* są wspólne dla obu rodzajów: *maior, menor, melhor, pior, superior, inferior, anterior, posterior, interior, exterior*.',
    'Jedną formę mają też przymiotniki na *-e* (*verde*), *-a* (*belga, careca, agrícola*), *-l* (*azul, fácil*, wyjątek *espanhol*), *-ar* (*popular*), *-z* (*feliz*, wyjątek *andaluz / andaluza*), *-m* (*comum, jovem*, wyjątek *bom / boa*) i *-s* nieakcentowane (*simples*).',
    'Całkiem nieregularne: *bom / boa*, *mau / má*. Liczba mnoga: *bons / boas*, *maus / más*.',
    { h: 'Metafonia w przymiotnikach' },
    'W części przymiotników zamknięte [o] otwiera się do [ɔ] w rodzaju żeńskim i w obu formach mnogich: *novo* [ˈnovu], ale *nova, novos, novas* z [ɔ]. Tak samo *grosso, morto, torto* oraz wszystkie na *-oso* (*famoso, gostoso*).',
    'Bez zmiany pozostają między innymi *gordo, louco, fofo, roxo, todo, oco*.',
    { h: 'Kolory' },
    'Zwykłe nazwy odmieniają się: *preto, branco, amarelo, vermelho, roxo*, a *azul, verde, cinzento* według swoich końcówek. Nazwy pochodzące od rzeczowników są nieodmienne: *cor de rosa, cor de laranja, creme, cinza*.',
    'W złożeniach z przymiotnikiem odmienia się tylko drugi człon: *camisas azul-claras*. Złożenia z rzeczownikiem są nieodmienne: *saias verde-garrafa*. Nieodmienne są też *azul-marinho* i *azul-celeste*.',
    { h: 'Zgoda w trudniejszych przypadkach' },
    { table: { head: ['sytuacja', 'przykład'], pl: [0], rows: [
      ['różne rodzaje razem: męski, l. mn.', 'O pai e a mãe estão cansados.'], ['przymiotnik przed kilkoma: zgoda z najbliższym', 'boa comida e vinho'], ['forma grzecznościowa: płeć osoby', 'A senhora está cansada?'],
      ['isto, tudo, bezokolicznik: męski', 'Tudo é bonito. Fumar é mau.'], ['podmiot bez rodzajnika: męski', 'É proibido entrada.'], ['podmiot z rodzajnikiem: zgoda', 'É proibida a entrada.']] } },
    { h: 'Miejsce przymiotnika' },
    'Po rzeczowniku przymiotnik wyróżnia i klasyfikuje. Przed nim raczej ocenia lub przypisuje cechę znaną. Zawsze po rzeczowniku stoją przymiotniki relacyjne (*comida portuguesa*), kolory, kształty i imiesłowy (*porta aberta*).',
    'Zwykle przed rzeczownikiem stoją *bom, mau*, liczebniki porządkowe oraz *próximo, último, outro, mesmo*.',
    { h: 'Miejsce zmienia znaczenie' },
    { table: { head: ['przed', 'znaczenie', 'po', 'znaczenie'], pl: [1, 3], rows: [
      ['um grande homem', 'wybitny', 'um homem grande', 'wysoki, duży'], ['um velho amigo', 'dawny', 'um amigo velho', 'w podeszłym wieku'], ['uma pobre mulher', 'biedna, żal jej', 'uma mulher pobre', 'uboga'],
      ['um novo carro', 'kolejny', 'um carro novo', 'nowy, nieużywany'], ['certa pessoa', 'pewna, jakaś', 'a pessoa certa', 'właściwa'], ['um simples aluno', 'zaledwie', 'um aluno simples', 'skromny'],
      ['várias cores', 'kilka', 'cores várias', 'rozmaite'], ['o próprio pai', 'sam ojciec', 'casa própria', 'własny']] } },
    { h: 'Formy skrócone' },
    '*Santo* skraca się do *São* przed spółgłoską: *São Pedro*, ale *Santo António*. *Grande* ma formę *grã / grão* w nazwach: *Grã-Bretanha*.',
    { h: 'Stopniowanie' },
    { table: { head: ['stopień', 'wzór', 'przykład'], pl: [0], rows: [
      ['wyższy', 'mais … (do) que', 'mais alto do que eu'], ['niższy', 'menos … (do) que', 'menos caro que o outro'], ['równy', 'tão … como', 'tão alta como a mãe'], ['najwyższy', 'o mais … de', 'o mais alto da turma'], ['bezwzględny', 'muito …; -íssimo', 'muito caro, caríssimo']] } },
    { table: { head: ['równy', 'wyższy', 'bezwzględny'], rows: [
      ['bom', 'melhor', 'ótimo'], ['mau', 'pior', 'péssimo'], ['grande', 'maior', 'máximo'], ['pequeno', 'mais pequeno / menor', 'mínimo']] } },
    'W Portugalii *mais pequeno* jest w pełni poprawne. *Mais bom* i *mais grande* są dopuszczalne tylko przy porównaniu dwóch cech tej samej osoby: *É mais bom do que inteligente*.',
    'Przyrostek *-íssimo* zmienia temat: *feliz → felicíssimo*, *amável → amabilíssimo*, *antigo → antiquíssimo*. Formy uczone: *fácil → facílimo*, *difícil → dificílimo*, *pobre → paupérrimo* (obok *pobríssimo*).'
  ],

  'przeczenie-pytania': [
    { h: 'Podwójne przeczenie' },
    'Tak jak w polskim, przeczenia się sumują, ale tylko wtedy, gdy słowo przeczące stoi po czasowniku. Gdy stoi przed nim, *não* znika.',
    { table: { head: ['po czasowniku: z *não*', 'przed czasownikiem: bez *não*'], rows: [
      ['Não veio ninguém.', 'Ninguém veio.'], ['Não bebo nunca vinho.', 'Nunca bebo vinho.'], ['Não funciona nada.', 'Nada funciona.'], ['Não veio nenhum aluno.', 'Nenhum aluno veio.']] } },
    { h: 'Słowa przeczące' },
    { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
      ['ninguém', 'nikt'], ['nada', 'nic'], ['nenhum / nenhuma', 'żaden / żadna'], ['nunca, jamais', 'nigdy'], ['nem … nem', 'ani … ani'], ['nem', 'ani; nawet nie'], ['já não', 'już nie'], ['ainda não', 'jeszcze nie'], ['também não', 'też nie']] } },
    { ex: [['Já não moro aqui.', 'Już tu nie mieszkam.'], ['Ainda não sei.', 'Jeszcze nie wiem.'], ['Eu também não.', 'Ja też nie.'], ['Ele nem respondeu.', 'On nawet nie odpowiedział.']] },
    '*Algum* postawione po rzeczowniku ma znaczenie przeczące i jest mocniejsze niż *nenhum*: *de modo algum* (w żadnym razie). Potocznie zaprzecza też *lá*: *Sei lá!* (A skąd mam wiedzieć!).',
    { h: 'Dopełnienie po przeczeniu' },
    'Zaprzeczenie nie zmienia formy dopełnienia, inaczej niż polski dopełniacz: *Tenho tempo* i *Não tenho tempo*.',
    { h: 'Odpowiedzi i pois' },
    'Krótka odpowiedź twierdząca powtarza czasownik: *Queres? – Quero.* Przecząca to *Não* albo *Não quero*. Na pytanie przeczące też odpowiada się czasownikiem: *Não vens? – Vou, vou.*',
    'Partykuła *pois* potwierdza słowa rozmówcy: *Pois é* (no właśnie), *Pois não* (no nie, zgadzam się, że nie). Samo *Pois…* podtrzymuje rozmowę, jak polskie „no tak”.',
    { h: 'Szyk w pytaniach' },
    'Po słowie pytającym podmiot stoi zwykle za czasownikiem. Konstrukcja *é que* przywraca szyk zwykły.',
    { table: { head: ['wzór', 'przykład'], pl: [0], rows: [
      ['inwersja', 'Onde mora a Ana?'], ['z é que, bez inwersji', 'Onde é que a Ana mora?'], ['słowo pytające na końcu (potocznie)', 'A Ana mora onde?'], ['podmiotem jest quem', 'Quem fala?']] } },
    'Przyimek zawsze stoi przed słowem pytającym, nigdy na końcu: *Com quem falas?*, *De que gostas?*, *Para onde vais?*, *A que horas?*',
    { h: 'Que, o que, quê' },
    { table: { head: ['forma', 'kiedy', 'przykład'], pl: [1], rows: [
      ['que', 'przed rzeczownikiem', 'Que livro queres?'], ['que / o que', 'samodzielnie, przed czasownikiem', 'O que queres?'], ['quê / o quê', 'na końcu lub samo, akcentowane', 'Queres o quê?']] } },
    { h: 'Porque, porquê, por que' },
    'W Portugalii *porque* pisze się razem i w pytaniu, i w odpowiedzi: *Porque choras? – Porque estou triste.* Akcentowane *porquê* stoi samo albo na końcu, a jako rzeczownik znaczy „powód”: *o porquê*.',
    'Rozdzielnie *por que* pisze się tylko wtedy, gdy *que* określa rzeczownik: *Por que razão?* W Brazylii w pytaniach zawsze pisze się *por que*.',
    { h: 'Qual czy que' },
    '*Qual* wybiera z określonego zbioru i często stoi przed *ser*: *Qual é a tua morada?* (Jaki jest twój adres?). *Que* pyta o rodzaj rzeczy: *Que música ouves?* Liczba mnoga od *qual* to *quais*.',
    { h: 'Onde, aonde, donde' },
    '*Onde* to miejsce, *aonde* cel ruchu (*Aonde vais?*), *donde* lub *de onde* punkt wyjścia. W mowie *onde* często zastępuje *aonde*.',
    { h: 'Pytania dopowiadające i zależne' },
    'Po zdaniu twierdzącym dodaje się *não é?* albo *não* + czasownik. Po przeczącym *pois não?*',
    { ex: [['Gostas de peixe, não gostas?', 'Lubisz ryby, prawda?'], ['Não vens, pois não?', 'Nie przyjdziesz, prawda?'], ['Não sei se ela vem.', 'Nie wiem, czy ona przyjdzie.'], ['Diz-me onde moras.', 'Powiedz mi, gdzie mieszkasz.']] }
  ],

  estar: [
    { h: 'Pochodzenie i formy' },
    '*Estar* pochodzi od łacińskiego *stare* (stać). To pierwotne znaczenie tłumaczy związek z położeniem i stanem. W mowie formy się skracają: *tou, tás, tá, tamos, tão*. Tak się mówi, ale nie pisze w tekstach oficjalnych.',
    window.GRAMMAR_CONJ({ presente: 'estou estás está estamos estais estão', perfeito: 'estive estiveste esteve estivemos estivestes estiveram', imperfeito: 'estava estavas estava estávamos estáveis estavam' }),
    { h: 'Na czym polega różnica' },
    'Nie chodzi po prostu o „stałe” i „chwilowe”. *Ser* przypisuje cechę podmiotowi jako takiemu, a *estar* mówi, w jakim stanie się on znajduje. Dlatego mówi się *Está morto* (nie żyje), choć to stan trwały: jest on wynikiem zmiany.',
    'Podobnie *É jovem* (jest młody) używa *ser*, choć młodość przemija, bo to cecha, a nie stan.',
    { h: 'Przymiotniki, które zmieniają znaczenie' },
    { table: { head: ['przymiotnik', 'z *ser*', 'z *estar*'], pl: [1, 2], rows: [
      ['bom', 'dobry', 'smaczny; zdrowy'], ['mau', 'zły, niedobry', 'zepsuty, w złym stanie'], ['aborrecido', 'nudny', 'znudzony; zły na kogoś'], ['vivo', 'żywy, bystry', 'żyjący'], ['doente', 'przewlekle chory', 'chory teraz'],
      ['triste', 'smutny z natury, przygnębiający', 'smutny teraz'], ['bonito', 'ładny', 'ładnie wygląda (dziś)'], ['calado', 'małomówny', 'milczący teraz'], ['livre', 'wolny (niezależny)', 'niezajęty'], ['atento', 'uważny, uprzejmy', 'skupiony teraz'], ['seguro', 'bezpieczny, pewny', 'pewien czegoś; zabezpieczony']] } },
    'Przy stanie cywilnym możliwe są oba: *É casado* podaje kategorię, *Está casado* podkreśla obecny stan. Przy *solteiro* i *viúvo* częstsze jest *ser*.',
    { h: 'Z imiesłowem: stan czy czynność' },
    '*Estar* + imiesłów opisuje wynik, a *ser* + imiesłów tworzy stronę bierną. Imiesłów w obu wypadkach zgadza się z podmiotem.',
    { ex: [['A porta está aberta.', 'Drzwi są otwarte.'], ['A porta é aberta às nove.', 'Drzwi są otwierane o dziewiątej.']] },
    { h: 'Położenie: trzy czasowniki' },
    { table: { head: ['czasownik', 'dla czego', 'przykład'], pl: [1], rows: [
      ['estar', 'osoby i rzeczy ruchome', 'O livro está ali.'], ['ser / ficar', 'budynki, miejsca, miasta', 'O museu é ali. Braga fica no norte.'], ['ser', 'wydarzenia', 'O concerto é no parque.']] } },
    { h: 'Pogoda i pora' },
    'Pogoda to stan: *Está frio, está calor, está sol, está vento, está nublado*. Pory roku i dnia to klasyfikacja: *É inverno, é de noite, é cedo*. Wyrażenie *Faz frio* istnieje, ale w Portugalii jest rzadsze.',
    { h: 'Estar z przyimkami' },
    { table: { head: ['wzór', 'znaczenie', 'przykład'], pl: [1], rows: [
      ['estar com', 'odczuwać; mieć (chwilowo)', 'Estou com fome.'], ['estar de', 'być w pozycji, na, w', 'Estou de férias. Está de pé.'], ['estar a + bezok.', 'być w trakcie', 'Estou a ler.'], ['estar para + bezok.', 'mieć zaraz coś zrobić', 'Estou para sair.'],
      ['estar por + bezok.', 'być jeszcze niezrobionym', 'A cama está por fazer.'], ['estar sem', 'nie mieć (chwilowo)', 'Estou sem dinheiro.']] } },
    { h: 'Inne czasowniki stanu' },
    '*Ficar* oznacza zmianę: *Fiquei contente* (ucieszyłem się). *Andar* oznacza stan z ostatniego czasu: *Ando cansado* (ostatnio jestem zmęczony). *Continuar* to trwanie: *Continua doente* (nadal jest chory).',
    { h: 'Zwroty codzienne' },
    { ex: [['Está bem.', 'Dobrze, zgoda.'], ['Estou? Quem fala?', 'Halo? Kto mówi?'], ['Já está!', 'Gotowe!'], ['Está lá?', 'Halo, jest tam kto?']] }
  ],

  ter: [
    { h: 'Pełna odmiana' },
    window.GRAMMAR_CONJ({ presente: 'tenho tens tem temos tendes têm', perfeito: 'tive tiveste teve tivemos tivestes tiveram', imperfeito: 'tinha tinhas tinha tínhamos tínheis tinham' }),
    'Pochodzi od łacińskiego *tenere* (trzymać), które wyparło *habere* (*haver*) w znaczeniu „posiadać”. W wymowie *tem* [tɐ̃j̃] ma jedną sylabę, a *têm* w starannej wymowie europejskiej dwie: [ˈtɐ̃j̃ɐ̃j̃].',
    { h: 'Czasowniki pochodne i akcent' },
    'Tak samo odmieniają się *conter, manter, obter, reter, deter, entreter, abster-se*. Mają jednak kreskę w liczbie pojedynczej: *tu conténs, ele contém*, a w mnogiej daszek: *eles contêm*.',
    { h: 'Ter + rzeczownik' },
    { table: { head: ['wyrażenie', 'po polsku'], pl: [1], rows: [
      ['ter fome / sede / sono', 'być głodnym / spragnionym / śpiącym'], ['ter frio / calor', 'komuś jest zimno / gorąco'], ['ter medo de', 'bać się'], ['ter pressa', 'spieszyć się'], ['ter razão', 'mieć rację'], ['ter sorte / azar', 'mieć szczęście / pecha'],
      ['ter saudades de', 'tęsknić za'], ['ter vontade de', 'mieć ochotę na'], ['ter cuidado com', 'uważać na'], ['ter vergonha de', 'wstydzić się'], ['ter jeito para', 'mieć smykałkę do'], ['ter lugar', 'odbywać się']] } },
    'Są to rzeczowniki, więc „bardzo” musi się z nimi zgadzać: *Tenho muita fome*, *Tenho muita sede*, ale *Tenho muito sono*, *Tenho muitas saudades*.',
    { h: 'Wiek' },
    { ex: [['Ela tem vinte anos.', 'Ona ma dwadzieścia lat.'], ['Faço anos em maio.', 'Mam urodziny w maju.'], ['Aos dez anos já nadava.', 'W wieku dziesięciu lat już pływałem.']] },
    'Słowo *anos* jest obowiązkowe, chyba że pada w pytaniu. Rzeczownik „wiek” to *a idade*: *Que idade tens?*',
    { h: 'Rodzajnik przy ter' },
    'Bez rodzajnika mówi się o samym fakcie posiadania: *Tenho carro*, *Tens filhos?*. Z *um* chodzi o konkretny egzemplarz. Cechy wyglądu mają często rodzajnik określony: *Tem os olhos verdes*, ale poprawne jest też *Tem olhos verdes*.',
    { h: 'Konieczność: ter de i ter que' },
    'Norma europejska zaleca *ter de* dla obowiązku: *Tenho de estudar*. *Ter que* jest dziś bardzo częste w tym samym znaczeniu. Tradycyjnie *ter que fazer* znaczy „mieć co robić”: *Tenho muito que fazer*.',
    'Przeczenie znosi obowiązek: *Não tens de vir* (nie musisz przychodzić). Zakaz to *Não podes* albo *Não deves*.',
    { h: 'Czas złożony: tenho + imiesłów' },
    '*Pretérito perfeito composto* wygląda jak angielskie „I have done”, ale znaczy co innego: czynność powtarzaną lub trwającą od niedawna aż do teraz. Imiesłów jest nieodmienny.',
    { ex: [['Tenho trabalhado muito.', 'Ostatnio dużo pracuję.'], ['Tem chovido todos os dias.', 'Od jakiegoś czasu codziennie pada.']] },
    'Pojedynczą czynność przeszłą wyraża czas prosty: *Já comi* (już zjadłem), a nie forma z *ter*. Gdy imiesłów zgadza się z dopełnieniem, zdanie mówi o wyniku: *Tenho a mala feita* (mam spakowaną walizkę).',
    { h: 'Ter a haver' },
    'W Portugalii istnienie wyraża *haver*: *Há um problema*. Brazylijskie *Tem um problema* w tym sensie brzmi obco. W czasach złożonych *haver* zamiast *ter* (*havia feito*) jest dziś książkowe.'
  ]
});
