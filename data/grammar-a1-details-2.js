// Gramatyka A1, ujęcie szczegółowe: tematy 9–16. Format bloków jak w grammar-a1.js.
Object.assign(window.GRAMMAR_A1_DETAILS, {
  ar: [
    { h: 'Budowa formy' },
    'Forma czasownika składa się z rdzenia, samogłoski tematycznej i końcówki osobowej: *fal-a-mos*. Pierwsza koniugacja (*-ar*) ma samogłoskę *-a-* i jako jedyna przyjmuje nowe czasowniki: *telefonar, clicar, googlar*.',
    window.GRAMMAR_CONJ({ falar: 'falo falas fala falamos falais falam', levar: 'levo levas leva levamos levais levam' }),
    { h: 'Akcent i redukcja samogłosek' },
    'W formach *eu, tu, ele, eles* akcent pada na rdzeń, a w *nós, vós* na końcówkę. W portugalskim europejskim samogłoska nieakcentowana się redukuje, więc ten sam rdzeń brzmi różnie.',
    { table: { head: ['forma', 'wymowa', 'uwaga'], pl: [1, 2], rows: [
      ['falo', '[ˈfalu]', 'pełne [a]'], ['falamos', '[fɐˈlɐmuʃ]', 'zredukowane [ɐ]'], ['levo', '[ˈlɛvu]', 'otwarte [ɛ]'], ['levamos', '[lɨˈvɐmuʃ]', 'zredukowane [ɨ]'], ['moro', '[ˈmɔɾu]', 'otwarte [ɔ]'], ['moramos', '[muˈɾɐmuʃ]', 'zredukowane [u]']] } },
    'W tej koniugacji rdzenne *e* i *o* pod akcentem są zwykle otwarte. Zamknięte pozostają przed spółgłoską nosową (*compro*) i w pojedynczych czasownikach, na przykład *chegar → chego* [ˈʃeɡu].',
    { h: 'Czasowniki na -ear' },
    'Wszystkie wstawiają *i* w formach z akcentem na rdzeniu: *passear, chatear, pentear, recear, estrear, cear, bloquear*.',
    { h: 'Czasowniki na -iar' },
    'Są regularne: *copiar → copio, anunciar → anuncio*. Wyjątkiem jest pięć czasowników, które odmieniają się jak te na *-ear*: *mediar, ansiar, remediar, incendiar, odiar*. Należy do nich także *intermediar*.',
    window.GRAMMAR_CONJ({ passear: 'passeio passeias passeia passeamos passeais passeiam', odiar: 'odeio odeias odeia odiamos odiais odeiam', copiar: 'copio copias copia copiamos copiais copiam' }),
    'W Portugalii kilka czasowników ma formy oboczne: *negociar* (*negocio* i *negoceio*), *premiar*, *comerciar*, *licenciar*.',
    { h: 'Akcent graficzny w odmianie' },
    'Gdy w rdzeniu spotykają się dwie samogłoski tworzące osobne sylaby, pojawia się kreska: *saudar → saúdo, saúdas, saúda, saudamos, saúdam*. Czasowniki na *-oar* mają podwójne *o* bez akcentu: *voar → voo*, *perdoar → perdoo* (przed reformą pisowni *vôo, perdôo*).',
    { h: 'Zmiany pisowni' },
    'Czas teraźniejszy oznajmujący ich nie ma, ale przed *-e* w innych formach wymowę trzeba zachować literami:',
    { table: { head: ['typ', 'zmiana', 'przykład'], rows: [['-car', 'c → qu', 'ficar → fiquei'], ['-gar', 'g → gu', 'pagar → paguei'], ['-çar', 'ç → c', 'começar → comecei']] } },
    { h: 'Naprawdę nieregularne' },
    'W całej koniugacji nieregularne są tylko dwa podstawowe czasowniki: *estar* i *dar*.',
    { h: 'Znaczenia czasu teraźniejszego' },
    { table: { head: ['użycie', 'przykład'], pl: [0], rows: [
      ['zwyczaj', 'Janto às oito.'], ['stan', 'Moro em Braga.'], ['prawda ogólna', 'A Terra gira.'], ['zaplanowana przyszłość', 'Amanhã trabalho.'], ['coś, co trwa od jakiegoś czasu', 'Moro aqui há dois anos.'], ['czas teraźniejszy historyczny', 'Em 1974 acaba a ditadura.'], ['uprzejme polecenie', 'Fecha a porta, por favor?']] } },
    { h: 'Rekcja: jaki przyimek po czasowniku' },
    { table: { head: ['czasownik', 'po polsku'], pl: [1], rows: [
      ['gostar de', 'lubić (kogoś, coś)'], ['precisar de', 'potrzebować (czegoś)'], ['telefonar a, ligar a', 'dzwonić do'], ['perguntar a', 'pytać (kogoś)'], ['ajudar (bez przyimka)', 'pomagać (komuś)'], ['entrar em', 'wchodzić do'],
      ['pensar em', 'myśleć o'], ['sonhar com', 'marzyć, śnić o'], ['casar com', 'wziąć ślub z'], ['começar a + bezok.', 'zaczynać (coś robić)'], ['acabar de + bezok.', 'właśnie coś zrobić'], ['deixar de + bezok.', 'przestać']] } }
  ],

  'er-ir': [
    { h: 'Odmiana wzorcowa' },
    window.GRAMMAR_CONJ({ comer: 'como comes come comemos comeis comem', partir: 'parto partes parte partimos partis partem' }),
    { h: 'Ukryta wymiana samogłosek w -er' },
    'W czasownikach na *-er* rdzenne *e* i *o* są zamknięte w formie *eu*, a otwarte w *tu, ele, eles*. Pisownia tego nie pokazuje.',
    { table: { head: ['bezokolicznik', 'eu', 'tu'], rows: [['beber', 'bebo [ˈbebu]', 'bebes [ˈbɛbɨʃ]'], ['comer', 'como [ˈkomu]', 'comes [ˈkɔmɨʃ]'], ['dever', 'devo [ˈdevu]', 'deves [ˈdɛvɨʃ]']] } },
    { h: 'Widoczna wymiana w -ir: cztery typy' },
    window.GRAMMAR_CONJ({ preferir: 'prefiro preferes prefere preferimos preferis preferem', dormir: 'durmo dormes dorme dormimos dormis dormem' }),
    window.GRAMMAR_CONJ({ subir: 'subo sobes sobe subimos subis sobem', agredir: 'agrido agrides agride agredimos agredis agridem' }),
    { table: { head: ['typ', 'czasowniki'], pl: [0], rows: [
      ['e → i tylko w eu', 'preferir, vestir, despir, servir, sentir, mentir, repetir, seguir, conseguir, divertir, ferir, sugerir, competir, refletir, aderir'],
      ['o → u tylko w eu', 'dormir, cobrir, descobrir, tossir, engolir'], ['u → o w tu, ele, eles', 'subir, fugir, sacudir, consumir, cuspir, acudir'],
      ['e → i we wszystkich akcentowanych na rdzeń', 'agredir, progredir, transgredir, prevenir'], ['bez wymiany', 'partir, abrir, decidir, discutir, cumprir, assumir, resumir']] } },
    { h: 'Nieregularna tylko pierwsza osoba' },
    { table: { head: ['bezokolicznik', 'eu', 'ele'], rows: [
      ['perder (tracić, gubić)', 'perco', 'perde'], ['pedir (prosić)', 'peço', 'pede'], ['medir (mierzyć)', 'meço', 'mede'], ['ouvir (słyszeć)', 'ouço / oiço', 'ouve'], ['valer (być wartym)', 'valho', 'vale'], ['caber (mieścić się)', 'caibo', 'cabe']] } },
    'Jak *pedir* odmieniają się też *despedir* i *impedir*.',
    { h: 'Zmiany pisowni przed -o' },
    { table: { head: ['typ', 'zmiana', 'przykład'], rows: [['-cer', 'c → ç', 'conhecer → conheço'], ['-ger, -gir', 'g → j', 'proteger → protejo, dirigir → dirijo'], ['-guer, -guir', 'gu → g', 'erguer → ergo, seguir → sigo']] } },
    { h: 'Czasowniki z samogłoską przed końcówką' },
    window.GRAMMAR_CONJ({ sair: 'saio sais sai saímos saís saem', ler: 'leio lês lê lemos ledes leem', rir: 'rio ris ri rimos rides riem' }),
    window.GRAMMAR_CONJ({ construir: 'construo constróis constrói construímos construís constroem', poluir: 'poluo poluis polui poluímos poluís poluem', moer: 'moo móis mói moemos moeis moem' }),
    'Jak *sair*: *cair, trair, atrair, distrair-se*. Jak *ler*: *crer* i *reler*. Jak *rir*: *sorrir*. Jak *construir*: *destruir*. Jak *poluir*: *incluir, contribuir, possuir, diminuir*.',
    { h: 'Czasowniki na -zer i -zir' },
    'W trzeciej osobie liczby pojedynczej tracą końcowe *-e*: *fazer → faz, dizer → diz, trazer → traz, conduzir → conduz, traduzir → traduz, produzir → produz*. Poza tym te na *-uzir* są regularne.',
    { h: 'Kreska w hiacie' },
    '*Proibir → proíbo, proíbes, proíbe, proibimos, proíbem*. *Reunir → reúno, reúnes, reúne, reunimos, reúnem*.',
    { h: 'Pôr należy do drugiej koniugacji' },
    '*Pôr* pochodzi od dawnego *poer*, łacińskiego *ponere*, dlatego gramatyki zaliczają go do *-er*. Odmiana jest w temacie „Ważne czasowniki nieregularne”.',
    { h: 'Czasowniki niepełne i jednoosobowe' },
    'Zjawiska pogody mają tylko trzecią osobę: *chove, neva, troveja*. *Doer* odmienia się z tym, co boli: *Dói-me a cabeça*, *Doem-me os pés*. Czasownik *falir* (zbankrutować) w teraźniejszym ma tradycyjnie tylko *falimos* i *falis*.',
    { h: 'Rekcja' },
    { table: { head: ['czasownik', 'po polsku'], pl: [1], rows: [
      ['aprender a + bezok.', 'uczyć się (robić)'], ['assistir a', 'oglądać, być na'], ['responder a', 'odpowiadać (komuś, na)'], ['obedecer a', 'słuchać (kogoś)'], ['pedir algo a alguém', 'prosić kogoś o coś'], ['depender de', 'zależeć od'], ['desistir de', 'rezygnować z'], ['sair de', 'wychodzić z'], ['conhecer (bez przyimka)', 'znać']] } }
  ],

  przyimki: [
    { h: 'Przyimek zamiast przypadka' },
    { table: { head: ['polski przypadek', 'typowy odpowiednik', 'przykład'], pl: [0], rows: [
      ['dopełniacz', 'de', 'a casa da Ana'], ['celownik', 'a', 'Dou o livro à Ana.'], ['biernik', 'bez przyimka', 'Vejo a Ana.'], ['narzędnik', 'com, de, por', 'Escrevo com lápis. Vou de carro.'], ['miejscownik', 'em, de, sobre', 'em Lisboa, falar de política']] } },
    { h: 'Pełne znaczenia: a' },
    { table: { head: ['znaczenie', 'przykład'], pl: [0], rows: [
      ['kierunek', 'Vou a Coimbra.'], ['odbiorca', 'Escrevo ao Rui.'], ['godzina', 'às cinco'], ['powtarzający się dzień', 'aos sábados'], ['data', 'a 5 de maio'], ['odległość', 'a dois quilómetros daqui'], ['sposób', 'a pé, a cavalo, à mão'], ['cena jednostkowa', 'a dois euros o quilo'], ['część dnia', 'à noite, à tarde']] } },
    'Dopełnienie bliższe osobowe jest bez *a*, inaczej niż w hiszpańskim. Wyjątki: akcentowane zaimki (*Vi-o a ele*) i zwroty typu *amar a Deus*.',
    { h: 'Pełne znaczenia: de' },
    { table: { head: ['znaczenie', 'przykład'], pl: [0], rows: [
      ['przynależność', 'o irmão do Rui'], ['pochodzenie, punkt wyjścia', 'Venho de casa.'], ['materiał', 'uma mesa de vidro'], ['zawartość, ilość', 'um copo de vinho, um quilo de arroz'], ['temat', 'um livro de história'], ['przeznaczenie', 'a sala de jantar'], ['pora', 'de manhã, de dia'], ['przyczyna', 'chorar de alegria'], ['środek transportu', 'de avião'], ['ubiór, wygląd', 'a mulher de vermelho']] } },
    { h: 'Pełne znaczenia: em' },
    { table: { head: ['znaczenie', 'przykład'], pl: [0], rows: [
      ['miejsce', 'na mesa, no quarto'], ['miesiąc, rok, pora roku', 'em maio, em 2025, no verão'], ['konkretny dzień', 'na segunda-feira'], ['czas wykonania', 'Leio isto em duas horas.'], ['język, forma', 'em português'], ['cel po entrar', 'Entro na sala.']] } },
    { h: 'Por i para' },
    'Najtrudniejsza para. *Para* patrzy na cel, a *por* na przyczynę, drogę lub wymianę.',
    { table: { head: ['*para*', '*por*'], rows: [
      ['Vou para o Porto. (cel)', 'Passo pelo Porto. (trasa)'], ['Trabalho para viver. (zamiar)', 'Faço isto por amor. (motyw)'], ['É para ti. (odbiorca)', 'Faço isto por ti. (ze względu na)'], ['para segunda (termin)', 'por dois dias (okres)'], ['Para mim, é caro. (opinia)', 'Compro por dez euros. (cena)'], ['dez para as duas (godzina)', 'duas vezes por dia (częstość)']] } },
    'W stronie biernej wykonawcę wprowadza *por*: *escrito por Saramago*.',
    { h: 'Czasowniki ruchu' },
    { table: { head: ['konstrukcja', 'uwaga'], pl: [1], rows: [
      ['ir a', 'z powrotem, krótko'], ['ir para', 'na dłużej, na stałe, albo kierunek'], ['ir até', 'aż do'], ['chegar a', 'nigdy z em w normie europejskiej'], ['entrar em', 'dosłownie „wchodzić w”'], ['sair de', 'wychodzić z'], ['voltar a / para', 'wracać do (różnica jak przy ir)'], ['passar por', 'przechodzić przez, obok']] } },
    { h: 'Czas: temu, za, od, do' },
    { table: { head: ['wyrażenie', 'po polsku'], pl: [1], rows: [
      ['há dois dias', 'dwa dni temu'], ['daqui a dois dias', 'za dwa dni'], ['dentro de uma hora', 'w ciągu godziny, za godzinę'], ['desde segunda', 'od poniedziałku'], ['das nove às cinco', 'od dziewiątej do piątej'], ['até sexta', 'do piątku'], ['durante a semana', 'w ciągu tygodnia'], ['por volta das dez', 'około dziesiątej'], ['antes de / depois de', 'przed / po']] } },
    'W Portugalii *até* łączy się z *a* przed rodzajnikiem: *até ao fim*, *até à praia*. W Brazylii mówi się *até o fim*.',
    { h: 'Pozostałe przyimki proste' },
    '*Contra* (przeciw), *entre* (między), *sobre* (na, o), *sob* (pod, książkowe), *perante* (wobec), *após* (po, książkowe), *segundo* i *conforme* (według), *exceto* i *salvo* (oprócz), *mediante* (za pomocą).',
    { h: 'Wyrażenia przyimkowe' },
    '*Por causa de* (z powodu), *em vez de* (zamiast), *além de* (oprócz), *apesar de* (mimo), *através de* (przez, za pośrednictwem), *a partir de* (począwszy od), *graças a* (dzięki), *de acordo com* (zgodnie z).',
    { h: 'Przymiotniki z przyimkiem' },
    { table: { head: ['wyrażenie', 'po polsku'], pl: [1], rows: [['contente com', 'zadowolony z'], ['cheio de', 'pełen'], ['diferente de', 'różny od'], ['igual a', 'taki sam jak'], ['bom para', 'dobry dla, na'], ['fácil de + bezok.', 'łatwy do'], ['interessado em', 'zainteresowany'], ['casado com', 'żonaty, zamężna z']] } },
    { h: 'Zasady składni' },
    'Po przyimku czasownik stoi w bezokoliczniku: *antes de sair, sem falar, para comer*. Przyimka nie wolno zostawić na końcu zdania: *a pessoa com quem falo*.'
  ],

  sciagniecia: [
    { h: 'Skąd się wzięły' },
    'Dawny rodzajnik brzmiał *lo, la*. *En + lo* dało *no*, a *per + lo* dało *pelo*. Dlatego *por* łączy się w formie *pel-*, choć samo tak nie brzmi.',
    { h: 'Akcent grawis i crase' },
    'Zlanie dwóch *a* (*crase*) zaznacza akcent grawis. W portugalskim występuje on tylko tutaj: *à, às, àquele, àquela, àqueles, àquelas, àquilo*. W Portugalii słychać różnicę: *a* [ɐ], ale *à* [a].',
    '*À* pojawia się też w stałych wyrażeniach żeńskich: *à noite, à direita, à esquerda, às vezes, à pressa, à vontade*. W nazwach potraw znaczy „na sposób”: *bacalhau à Brás*.',
    { h: 'Pełna tabela: wskazujące' },
    { table: { head: ['', '*este*', '*esse*', '*aquele*', '*isto / isso / aquilo*'], rows: [
      ['de', 'deste', 'desse', 'daquele', 'disto / disso / daquilo'], ['em', 'neste', 'nesse', 'naquele', 'nisto / nisso / naquilo'], ['a', 'a este', 'a esse', 'àquele', 'a isto / a isso / àquilo'], ['por', 'por este', 'por esse', 'por aquele', 'por isto / por isso / por aquilo']] } },
    { h: 'Pełna tabela: osobowe i nieokreślone' },
    { table: { head: ['', '*ele, ela*', '*um, uma*', '*outro*', '*algum*'], rows: [
      ['de', 'dele, dela', 'de um / dum', 'de outro / doutro', 'de algum / dalgum'], ['em', 'nele, nela', 'num / em um', 'noutro / em outro', 'nalgum / em algum'], ['a', 'a ele, a ela', 'a um', 'a outro', 'a algum'], ['por', 'por ele, por ela', 'por um', 'por outro', 'por algum']] } },
    'Z *ele* i wskazującymi ściągnięcie jest obowiązkowe. Z *um, outro, algum* jest fakultatywne. W Portugalii *num, numa, noutro* są normą także w piśmie, a *dum, duma* brzmią bardziej potocznie.',
    { h: 'Z przysłówkami' },
    '*De + aqui = daqui*, *de + aí = daí*, *de + ali = dali*, *de + onde = donde*. Do tego *aonde* (*a + onde*).',
    { h: 'Z com' },
    '*Comigo, contigo, consigo, connosco, convosco*. Zawierają podwójny przyimek: łacińskie *mecum* już znaczyło „ze mną”, a potem dodano jeszcze *com*. Przed *mesmo, próprio, todos* i liczebnikiem używa się form rozdzielnych: *com nós todos, com nós dois*.',
    { h: 'Kiedy nie wolno ściągać' },
    { table: { head: ['sytuacja', 'przykład'], pl: [0], rows: [
      ['rodzajnik lub zaimek należy do podmiotu bezokolicznika', 'antes de o Rui chegar'], ['j.w. z zaimkiem', 'apesar de ele estar doente'], ['tytuł z rodzajnikiem (zapis z apostrofem lub rozdzielny)', 'n’Os Lusíadas / em Os Lusíadas']] } },
    'W mowie ściągnięcie przed bezokolicznikiem jest powszechne, ale norma pisana go nie zaleca.',
    { h: 'Para w mowie' },
    '*Para* nie ma ściągnięć w piśmie, ale w wymowie potocznej skraca się do *pra*: *para o* brzmi jak *pró*, a *para a* jak *prá*.',
    { h: 'Kraje, regiony, miasta' },
    { table: { head: ['nazwa', '*em*', '*de*', '*a*'], rows: [
      ['Portugal', 'em Portugal', 'de Portugal', 'a Portugal'], ['a Polónia', 'na Polónia', 'da Polónia', 'à Polónia'], ['o Brasil', 'no Brasil', 'do Brasil', 'ao Brasil'], ['os Estados Unidos', 'nos Estados Unidos', 'dos Estados Unidos', 'aos Estados Unidos'],
      ['Lisboa', 'em Lisboa', 'de Lisboa', 'a Lisboa'], ['o Porto', 'no Porto', 'do Porto', 'ao Porto'], ['os Açores', 'nos Açores', 'dos Açores', 'aos Açores'], ['a Madeira', 'na Madeira', 'da Madeira', 'à Madeira']] } },
    { h: 'Casa: przypadek szczególny' },
    '*Casa* w znaczeniu „dom, w którym się mieszka” nie ma rodzajnika, więc nie ma też ściągnięcia: *em casa, de casa, para casa*, także z właścicielem: *em casa do Rui*. Z rodzajnikiem chodzi o budynek: *na casa amarela*.'
  ],

  ha: [
    { h: 'Haver jako czasownik bezosobowy' },
    '*Há* to trzecia osoba od *haver*. W znaczeniu istnienia nie ma podmiotu, bo rzecz, która istnieje, jest dopełnieniem. Dlatego czasownik zawsze stoi w liczbie pojedynczej, we wszystkich czasach.',
    { table: { head: ['czas', 'forma', 'przykład'], pl: [0], rows: [
      ['teraźniejszy', 'há', 'Há dois hotéis.'], ['przeszły dokonany', 'houve', 'Houve problemas.'], ['przeszły ciągły', 'havia', 'Havia muitas pessoas.'], ['przyszły', 'vai haver / haverá', 'Vai haver festas.'], ['łączący', 'haja', 'Talvez haja tempo.']] } },
    'Formy typu „houveram problemas” i „haviam pessoas” są bardzo częstym błędem samych Portugalczyków. Czasownik pomocniczy też zostaje w liczbie pojedynczej: *Deve haver lugares*.',
    'Dopełnienie zastępuje zaimek: *Há bilhetes? – Há, mas não os há para hoje.*',
    { h: 'Há, estar, ser, ficar, existir' },
    { table: { head: ['czasownik', 'kiedy', 'przykład'], pl: [1], rows: [
      ['há', 'coś nieokreślonego istnieje', 'Há um gato no jardim.'], ['estar', 'coś określonego jest w danym miejscu', 'O gato está no jardim.'], ['ser / ficar', 'stałe położenie', 'O jardim fica ali.'], ['existir', 'istnieje; zgadza się z podmiotem', 'Existem dois problemas.']] } },
    'Po *há* rzeczownik jest zwykle nieokreślony: *um*, liczba, *muito* albo brak rodzajnika.',
    { h: 'Há w określeniach czasu' },
    'Z czasem przeszłym znaczy „temu”, a z teraźniejszym „od”:',
    { ex: [['Cheguei há dois dias.', 'Przyjechałem dwa dni temu.'], ['Estou aqui há dois dias.', 'Jestem tu od dwóch dni.'], ['Há quanto tempo estudas português?', 'Od jak dawna uczysz się portugalskiego?'], ['Há muito que não te vejo.', 'Dawno cię nie widziałem.']] },
    'Połączenie *há dois anos atrás* jest częste w mowie, ale uchodzi za pleonazm. Nie myl *há* z *à* i *a*: przyszłość to *daqui a dois dias*.',
    { h: 'Haver de + bezokolicznik' },
    'To jedyne żywe użycie z odmianą przez osoby. Wyraża zamiar, obietnicę lub przekonanie.',
    window.GRAMMAR_CONJ({ 'haver (de)': 'hei hás há havemos haveis hão' }),
    { ex: [['Hei de voltar.', 'Jeszcze tu wrócę.'], ['Havemos de conseguir.', 'Uda nam się.']] },
    'Po reformie pisowni nie ma łącznika. W starszych tekstach zobaczysz *hei-de, hás-de, há-de, hão-de*.',
    { h: 'Przysłówki miejsca' },
    { table: { head: ['punktowe', 'przybliżone', 'gdzie'], pl: [2], rows: [['aqui', 'cá', 'blisko mówiącego'], ['aí', '–', 'blisko słuchacza'], ['ali', 'lá', 'daleko od obu'], ['acolá', '–', 'tam dalej, w kontraście do ali']] } },
    '*Cá* i *lá* oznaczają obszar, a nie punkt: *cá em Portugal* (tu, u nas w Portugalii). Mają też użycia ekspresywne: *Anda cá!* (Chodź no tu!), *Vá lá!* (No dalej, proszę!).',
    { h: 'Wyrażenia położenia: lista rozszerzona' },
    { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
      ['à frente de', 'przed, na przedzie'], ['em frente de / a', 'naprzeciwko'], ['por cima de / por baixo de', 'nad / pod (bez styku)'], ['sobre / sob', 'na / pod (książkowe)'], ['fora de', 'poza'], ['ao pé de, junto a', 'tuż przy'], ['à direita de / à esquerda de', 'na prawo / na lewo od'],
      ['no meio de', 'pośrodku'], ['à volta de', 'wokół'], ['ao fundo de', 'na końcu, w głębi'], ['ao longo de', 'wzdłuż'], ['do outro lado de', 'po drugiej stronie']] } },
    'Z zaimkiem część wyrażeń zmienia *de mim* na dzierżawczy: *ao meu lado, à minha frente, à minha volta*. Inne zachowują przyimek: *atrás de mim, perto de ti, em cima dele*.'
  ],

  dzierzawcze: [
    { h: 'Pełna tabela form' },
    { table: { head: ['właściciel', 'm. poj.', 'ż. poj.', 'm. mn.', 'ż. mn.'], rows: [
      ['eu', 'meu', 'minha', 'meus', 'minhas'], ['tu', 'teu', 'tua', 'teus', 'tuas'], ['você, o senhor', 'seu', 'sua', 'seus', 'suas'], ['nós', 'nosso', 'nossa', 'nossos', 'nossas'], ['vocês', 'vosso', 'vossa', 'vossos', 'vossas']] } },
    'Formy *seu, sua* są historycznie zaimkiem „jego, jej, ich”. W tekstach pisanych nadal mają to znaczenie: *A autora e o seu livro* (autorka i jej książka).',
    { h: 'Dele i dela' },
    'Zgadzają się z właścicielem, a nie z rzeczą: *a casa dele* (jego dom), *a casa dela* (jej dom), *a casa deles* (ich dom). Usuwają dwuznaczność *seu*. Rzeczownik ma przy nich rodzajnik.',
    { h: 'Rodzajnik: kiedy znika' },
    'W normie europejskiej rodzajnik przed zaimkiem jest regułą, także przy rodzinie: *o meu pai*. W Brazylii bywa pomijany. Wyjątki w Portugalii:',
    { table: { head: ['sytuacja', 'przykład'], pl: [0], rows: [
      ['zwrot do osoby', 'Meu amigo, como estás?'], ['po ser, gdy podajemy właściciela', 'O livro é meu.'], ['po zaimku wskazującym', 'este meu amigo'], ['nieokreśloność (zaimek po rzeczowniku)', 'um amigo meu, dois amigos meus'], ['stałe wyrażenia', 'em minha casa, a meu ver, por minha causa, em meu nome'], ['tytuły i religia', 'Sua Excelência, Nossa Senhora'], ['wykrzyknienia', 'Meu Deus!']] } },
    { h: 'É meu czy é o meu' },
    '*Este é meu* odpowiada na pytanie „czyj?”. *Este é o meu* odpowiada na pytanie „który?”: ten jest mój, a tamten nie. Z rodzajnikiem zaimek działa jak rzeczownik: *O meu é azul* (Mój jest niebieski).',
    '*Os meus* bez rzeczownika znaczy „moi bliscy”.',
    { h: 'Polskie „swój”' },
    'Portugalski nie ma jego odpowiednika. Zaimek wynika z osoby: *Eu amo o meu país*, *Tu amas o teu país*. Nacisk na własność daje *próprio*: *a minha própria casa*.',
    'W trzeciej osobie *o seu* bywa dwuznaczne, więc „Rui wziął swój samochód” to *O Rui levou o carro dele* albo *O Rui levou o seu carro*.',
    { h: 'Gdzie portugalski pomija zaimek' },
    'Przy częściach ciała, ubraniu i bliskiej rodzinie wystarcza rodzajnik, jeśli właściciel jest oczywisty: *Lavo as mãos*, *Vou visitar a avó*. Właściciela może też wskazać dopełnienie dalsze:',
    { ex: [['Dói-me a cabeça.', 'Boli mnie głowa.'], ['Roubaram-me a carteira.', 'Ukradli mi portfel.'], ['Vou cortar o cabelo.', 'Idę obciąć włosy.']] },
    { h: 'Zgoda z kilkoma rzeczownikami' },
    'Zaimek najlepiej powtórzyć: *o meu pai e a minha mãe*. Jeden zaimek zgadza się z najbliższym rzeczownikiem.',
    { h: 'Pochodzenie i wymowa' },
    '*Meu* [mew], *teu* [tew], *seu* [sew]. *Minha* [ˈmiɲɐ] pochodzi od łacińskiego *mea*, dawniej *mia*. W mowie *a minha mãe* często brzmi bardzo skrótowo, jak „a nha mãe”.'
  ],

  wskazujace: [
    { h: 'Pełna tabela form' },
    { table: { head: ['', 'm. poj.', 'ż. poj.', 'm. mn.', 'ż. mn.', 'nijaki'], pl: [0], rows: [
      ['mówiący', 'este', 'esta', 'estes', 'estas', 'isto'], ['słuchacz', 'esse', 'essa', 'esses', 'essas', 'isso'], ['poza obojgiem', 'aquele', 'aquela', 'aqueles', 'aquelas', 'aquilo']] } },
    'Trzem stopniom odpowiadają przysłówki, które można dodać dla wzmocnienia: *este aqui, esse aí, aquele ali*. Polski ma tylko dwa stopnie („ten” i „tamten”), więc *este* i *esse* tłumaczą się tak samo.',
    { h: 'Metafonia w wymowie' },
    { table: { head: ['męski [e]', 'żeński [ɛ]', 'nijaki [i]'], rows: [['este [ˈeʃtɨ]', 'esta [ˈɛʃtɐ]', 'isto [ˈiʃtu]'], ['esse [ˈesɨ]', 'essa [ˈɛsɐ]', 'isso [ˈisu]'], ['aquele [ɐˈkelɨ]', 'aquela [ɐˈkɛlɐ]', 'aquilo [ɐˈkilu]']] } },
    { h: 'Wskazywanie w czasie' },
    { table: { head: ['zaimek', 'czas', 'przykład'], pl: [1], rows: [['este', 'bieżący lub najbliższy', 'esta semana, esta noite'], ['esse', 'wspomniany przed chwilą', 'nesse dia'], ['aquele', 'odległa przeszłość', 'naquele tempo']] } },
    { h: 'Wskazywanie w tekście' },
    '*Isto* zapowiada to, co zaraz powiesz, a *isso* nawiązuje do tego, co już padło: *O problema é isto: não há tempo.*, ale *Isso não é verdade.*',
    'W parze *este … aquele* pierwszy zaimek odnosi się do elementu wymienionego ostatnio, a drugi do wcześniejszego: *O Rui e o Zé são irmãos: este é médico, aquele é ator* (*este* to Zé).',
    { h: 'Formy nijakie' },
    '*Isto, isso, aquilo* to pozostałość łacińskiego rodzaju nijakiego. Nigdy nie stoją przed rzeczownikiem. Przymiotnik przy nich jest męski: *Isto é bonito.* O osobach brzmią pogardliwie.',
    'Z *ser* i rzeczownikiem w liczbie mnogiej czasownik jest mnogi: *Isto são azeitonas.*',
    'Przedstawiając osobę lub rzecz, używa się jednak zaimka zgodnego: *Esta é a minha irmã*, *Este é o meu carro*.',
    { h: 'O, a, os, as jako zaimek wskazujący' },
    'Rodzajnik przed *de* i *que* znaczy „ten”: *o de azul* (ten na niebiesko), *os que chegam* (ci, którzy przychodzą), *o que dizes* (to, co mówisz). W mowie częściej *aquele que*.',
    { h: 'Miejsce w zdaniu' },
    'Zaimek stoi przed rzeczownikiem i wyklucza rodzajnik: *este livro*, nigdy „o este livro”. Po rzeczowniku pojawia się tylko z *de*: *um dia destes* (któregoś dnia), *uma coisa dessas* (coś takiego).',
    { h: 'Inne słowa wskazujące' },
    '*Mesmo* (ten sam: *o mesmo livro*), *próprio* (sam: *o próprio Rui*), *tal* (taki: *tal pessoa*), *outro* (inny), *semelhante* (podobny).',
    { h: 'Stałe wyrażenia' },
    '*Isto é* (to znaczy), *por isso* (dlatego), *além disso* (poza tym), *nem por isso* (niespecjalnie), *é isso* (właśnie).'
  ],

  nieregularne: [
    { h: 'Odmiana z formą vós' },
    window.GRAMMAR_CONJ({ ir: 'vou vais vai vamos ides vão', vir: 'venho vens vem vimos vindes vêm', ver: 'vejo vês vê vemos vedes veem' }),
    window.GRAMMAR_CONJ({ fazer: 'faço fazes faz fazemos fazeis fazem', dizer: 'digo dizes diz dizemos dizeis dizem', trazer: 'trago trazes traz trazemos trazeis trazem' }),
    window.GRAMMAR_CONJ({ dar: 'dou dás dá damos dais dão', 'pôr': 'ponho pões põe pomos pondes põem', sair: 'saio sais sai saímos saís saem' }),
    { h: 'Podobne formy, które łatwo pomylić' },
    { table: { head: ['forma', 'znaczenie'], pl: [1], rows: [
      ['vem / vêm', 'przychodzi / przychodzą (vir)'], ['vê / veem', 'widzi / widzą (ver)'], ['vimos', 'przychodzimy (vir) albo zobaczyliśmy (ver)'], ['viemos', 'przyszliśmy (vir)'], ['vemos', 'widzimy (ver)']] } },
    'Przed reformą pisowni z 1990 roku pisano *vêem, lêem, dêem*. Dziś *veem, leem, deem*. Daszek w *vêm* i *têm* pozostał.',
    { h: 'Czasowniki pochodne' },
    { table: { head: ['wzór', 'pochodne', 'uwaga'], pl: [2], rows: [
      ['ver', 'prever, rever', 'bez wyjątków w teraźniejszym'], ['vir', 'intervir, convir, provir', 'ele intervém, eles intervêm'], ['fazer', 'desfazer, refazer, satisfazer', 'jak fazer'], ['dizer', 'contradizer, desdizer, predizer', 'jak dizer'], ['pôr', 'compor, dispor, propor, supor, opor', 'bez daszka w bezokoliczniku']] } },
    { h: 'Ir i vir: punkt odniesienia' },
    '*Vir* oznacza ruch w stronę miejsca, gdzie jest mówiący, albo razem z nim (*Vens comigo?*), a *ir* każdy inny. Inaczej niż w polskim, na wołanie „Chodź!” odpowiada się *Já vou!* (Już idę!), bo mówiący oddala się od siebie.',
    { ex: [['Vens cá amanhã?', 'Przyjdziesz tu jutro?'], ['Vou aí amanhã.', 'Przyjdę tam do ciebie jutro.']] },
    { h: 'Trazer i levar' },
    'Ta sama zasada: *trazer* to przynieść tutaj, *levar* to zanieść, zabrać stąd. *Traz o vinho* (przynieś do mnie), *Leva o casaco* (weź ze sobą).',
    { h: 'Dizer, falar, contar, conversar' },
    { table: { head: ['czasownik', 'użycie', 'przykład'], pl: [1], rows: [
      ['dizer', 'powiedzieć coś (treść)', 'Diz a verdade.'], ['falar', 'mówić, posługiwać się językiem', 'Fala comigo.'], ['contar', 'opowiadać; liczyć', 'Conta uma história.'], ['conversar', 'rozmawiać', 'Conversamos muito.']] } },
    { h: 'Ver, olhar, assistir' },
    '*Ver* to widzieć i oglądać (*ver televisão*), *olhar para* to patrzeć na coś celowo, a *assistir a* to być na wydarzeniu lub oglądać je.',
    { h: 'Wyrażenia z fazer' },
    '*Fazer anos* (mieć urodziny), *fazer compras* (robić zakupy), *fazer a cama* (ścielić łóżko), *fazer férias* (brać urlop), *fazer falta* (brakować), *fazer de conta* (udawać), *não faz mal* (nic nie szkodzi).',
    { h: 'Wyrażenia z dar' },
    '*Dar um passeio* (przejść się), *dar aulas* (uczyć), *dar para* (wystarczać, wychodzić na), *dar-se bem com* (dobrze się dogadywać z), *dar por* (zauważyć), *dar certo* (udać się). Bezosobowe *dá* znaczy „da się”: *Não dá.*',
    { h: 'Wyrażenia z ir i vir' },
    '*Ir embora* lub *ir-se embora* (odejść), *ir ter com* (pójść spotkać się z), *ir buscar* (pójść po coś), *vir a ser* (zostać kimś). *Vai indo* to potoczna odpowiedź „jakoś leci”.',
    { h: 'Wyrażenia z pôr' },
    '*Pôr a mesa* (nakryć do stołu), *pôr-se a* (zacząć coś robić), *o pôr do sol* (zachód słońca). W mowie *pôr* wypiera czasem *meter*: *meter a chave no bolso*.'
  ]
});
