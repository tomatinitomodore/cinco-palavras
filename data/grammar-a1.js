// Gramatyka A1 (portugalski europejski), w kolejności kursu.
// Blok tematu: tekst = akapit, { h } = śródtytuł, { table: { head, rows, pl } } = tabela
// (pl: numery kolumn po polsku, reszta jest po portugalsku), { ex: [[pt, pl], ...] } = przykłady,
// { tip } = uwaga. Portugalskie słowa w tekście są między gwiazdkami.
(() => {
  const PERSONS = ['eu', 'tu', 'ele / ela / você', 'nós', 'eles / elas / vocês'];
  // Każdy czasownik to 5 form w kolejności osób z PERSONS.
  const conj = verbs => ({
    table: {
      head: ['osoba', ...Object.keys(verbs).map(v => `*${v}*`)],
      rows: PERSONS.map((p, i) => [p, ...Object.values(verbs).map(forms => forms.split(' ')[i])])
    }
  });

  window.GRAMMAR_A1 = [
    {
      id: 'zaimki', title: 'Zaimki osobowe i formy grzecznościowe', hint: 'eu, tu, ele, ela, o senhor',
      body: [
        'Zaimki mówią, kto wykonuje czynność. Zwykle się je pomija, tak jak po polsku, bo osobę widać po końcówce czasownika.',
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['eu', 'ja'], ['tu', 'ty'], ['ele / ela', 'on / ona'], ['nós', 'my'], ['vocês', 'wy'], ['eles / elas', 'oni / one']] } },
        { h: 'Pan, pani, ty' },
        'Do rodziny, znajomych i dzieci mówi się *tu*. Oficjalnie używa się *o senhor* (pan) i *a senhora* (pani), z czasownikiem w tej samej formie co przy *ele / ela*.',
        { ex: [['Tu falas português?', 'Mówisz po portugalsku?'], ['O senhor fala português?', 'Czy mówi pan po portugalsku?'], ['A senhora é a dona Ana?', 'Czy to pani Ana?'], ['Vocês falam português?', 'Mówicie po portugalsku?']] },
        { tip: 'Słowo *você* w Portugalii bywa odbierane jako niegrzeczne. Bezpieczniej użyć samego czasownika: *Fala português?* W liczbie mnogiej *vocês* jest zupełnie neutralne.' }
      ]
    },
    {
      id: 'ser', title: 'Czasownik ser', hint: 'Sou a Ana. Sou da Polónia.',
      body: [
        '*Ser* znaczy „być”. Używasz go, żeby powiedzieć, kim lub jaki ktoś jest, skąd pochodzi i czym się zajmuje.',
        conj({ ser: 'sou és é somos são' }),
        { ex: [['Eu sou a Ana.', 'Jestem Ana.'], ['Ele é médico.', 'On jest lekarzem.'], ['Somos da Polónia.', 'Jesteśmy z Polski.'], ['A casa é grande.', 'Dom jest duży.'], ['Os meus pais são simpáticos.', 'Moi rodzice są mili.']] },
        { tip: 'Przed nazwą zawodu nie ma rodzajnika: *Sou professora.* Przed imieniem w Portugalii zwykle jest: *a Ana*, *o Pedro*.' }
      ]
    },
    {
      id: 'rodzajniki', title: 'Rodzaj rzeczownika i rodzajniki', hint: 'o livro, a casa, um café',
      body: [
        'Każdy rzeczownik jest męski albo żeński, nie ma rodzaju nijakiego. Przed rzeczownikiem zwykle stoi rodzajnik, który ten rodzaj pokazuje.',
        { table: { head: ['', 'męski', 'żeński'], pl: [0], rows: [
          ['określony, l. poj.', 'o livro', 'a casa'], ['określony, l. mn.', 'os livros', 'as casas'],
          ['nieokreślony, l. poj.', 'um livro', 'uma casa'], ['nieokreślony, l. mn.', 'uns livros', 'umas casas']] } },
        { h: 'Który wybrać' },
        '*O / a* stosujesz, gdy wiadomo, o którą rzecz chodzi. *Um / uma* znaczy „jakiś, jeden” i wprowadza coś nowego.',
        { ex: [['Tenho um gato.', 'Mam kota.'], ['O gato é preto.', 'Ten kot jest czarny.'], ['Quero uma água.', 'Chcę wodę.'], ['A água está fria.', 'Woda jest zimna.']] },
        { h: 'Jak poznać rodzaj' },
        'Słowa na *-o* są zwykle męskie, a na *-a* żeńskie. Żeńskie są też najczęściej słowa na *-ção* i *-dade*: *a estação*, *a cidade*.',
        { tip: 'Wyjątki warto zapamiętać z rodzajnikiem: *o dia* (dzień), *o problema* (problem), *o mapa* (mapa), *a mão* (ręka). Rodzaj często jest inny niż po polsku: *o leite* (mleko), *a viagem* (podróż).' }
      ]
    },
    {
      id: 'liczba-mnoga', title: 'Liczba mnoga', hint: 'os livros, as flores, os pães',
      body: [
        'Najczęściej wystarczy dodać *-s*. Rodzajnik też zmienia się na mnogi.',
        { table: { head: ['zakończenie', 'zmiana', 'przykład'], pl: [0, 1], rows: [
          ['samogłoska', 'dodaj -s', 'o livro → os livros'], ['-r, -z, -s', 'dodaj -es', 'a flor → as flores'],
          ['-m', '-ns', 'o homem → os homens'], ['-al, -el, -ol', '-ais, -éis, -óis', 'o hotel → os hotéis'],
          ['-ão (najczęściej)', '-ões', 'a estação → as estações'], ['-ão (czasem)', '-ães', 'o pão → os pães'],
          ['-ão (czasem)', '-ãos', 'a mão → as mãos']] } },
        { ex: [['As lojas estão abertas.', 'Sklepy są otwarte.'], ['Compro dois pães.', 'Kupuję dwa chleby.'], ['Os hotéis são caros.', 'Hotele są drogie.'], ['As mulheres falam.', 'Kobiety rozmawiają.']] },
        { tip: 'Słowa na *-s* z akcentem na wcześniejszej sylabie się nie zmieniają: *o lápis → os lápis* (ołówek, ołówki). Przy *-ão* najlepiej zapamiętywać liczbę mnogą razem ze słowem.' }
      ]
    },
    {
      id: 'przymiotniki', title: 'Przymiotniki', hint: 'um carro novo, uma casa nova',
      body: [
        'Przymiotnik ma ten sam rodzaj i liczbę co rzeczownik, tak jak po polsku. Zwykle stoi jednak za nim.',
        { table: { head: ['', 'męski', 'żeński'], pl: [0], rows: [
          ['l. poj.', 'o carro novo', 'a casa nova'], ['l. mn.', 'os carros novos', 'as casas novas']] } },
        'Przymiotniki na *-e* i większość zakończonych spółgłoską mają jedną formę dla obu rodzajów: *um homem inteligente*, *uma mulher inteligente*.',
        { ex: [['É um livro interessante.', 'To ciekawa książka.'], ['A sopa está quente.', 'Zupa jest gorąca.'], ['Tenho sapatos pretos.', 'Mam czarne buty.'], ['É uma boa ideia.', 'To dobry pomysł.']] },
        { tip: 'Formy nieregularne: *bom / boa* (dobry), *mau / má* (zły). Te przymiotniki często stoją przed rzeczownikiem: *um bom dia*.' }
      ]
    },
    {
      id: 'przeczenie-pytania', title: 'Przeczenie i pytania', hint: 'Não sei. Onde moras?',
      body: [
        { h: 'Przeczenie' },
        '*Não* stawiasz tuż przed czasownikiem. W odpowiedzi często pada dwa razy: raz jako „nie”, raz przed czasownikiem.',
        { ex: [['Não falo inglês.', 'Nie mówię po angielsku.'], ['Não, não sou português.', 'Nie, nie jestem Portugalczykiem.']] },
        { h: 'Pytania' },
        'W pytaniu „czy” szyk się nie zmienia, wystarczy intonacja: *Moras aqui?* W pozostałych pytaniach zaczynasz od słowa pytającego.',
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['quem', 'kto'], ['o que', 'co'], ['onde', 'gdzie'], ['de onde', 'skąd'], ['quando', 'kiedy'], ['como', 'jak'],
          ['porque', 'dlaczego'], ['qual / quais', 'który / które'], ['quanto / quanta', 'ile (niepoliczalne)'], ['quantos / quantas', 'ile (policzalne)']] } },
        { ex: [['Onde moras?', 'Gdzie mieszkasz?'], ['Quanto custa?', 'Ile to kosztuje?'], ['De onde és?', 'Skąd jesteś?'], ['Quantos irmãos tens?', 'Ile masz rodzeństwa?']] },
        { tip: 'W mowie bardzo często dodaje się *é que*, które nic nie zmienia w znaczeniu: *Onde é que moras?* Samo „Dlaczego?” to *Porquê?*' }
      ]
    },
    {
      id: 'estar', title: 'Estar oraz ser czy estar', hint: 'Sou polaco. Estou cansado.',
      body: [
        '*Estar* też znaczy „być”, ale opisuje stan w danej chwili albo miejsce, w którym ktoś lub coś się znajduje.',
        conj({ estar: 'estou estás está estamos estão' }),
        { table: { head: ['*ser*: cecha, tożsamość', '*estar*: stan, chwila, miejsce'], rows: [
          ['Sou polaco.', 'Estou cansado.'], ['A Ana é bonita.', 'A Ana está doente.'], ['O café é bom.', 'O café está frio.'], ['Ele é professor.', 'Ele está em casa.']] } },
        { ex: [['Como estás?', 'Jak się masz?'], ['Estou bem, obrigado.', 'Dobrze, dziękuję.'], ['As chaves estão na mesa.', 'Klucze są na stole.'], ['Hoje está frio.', 'Dziś jest zimno.']] },
        { tip: 'Budynki i miasta się nie ruszają, więc nie używa się przy nich *estar*, tylko *ser* albo *ficar*: *O hotel fica no centro.*' }
      ]
    },
    {
      id: 'ter', title: 'Czasownik ter', hint: 'Tenho dois irmãos. Tenho fome.',
      body: [
        '*Ter* znaczy „mieć”.',
        conj({ ter: 'tenho tens tem temos têm' }),
        { ex: [['Tenho dois irmãos.', 'Mam dwóch braci.'], ['Não temos tempo.', 'Nie mamy czasu.'], ['Tens um lápis?', 'Masz ołówek?']] },
        { h: 'Wiek i odczucia' },
        'Z *ter* mówi się też o wieku, głodzie, pragnieniu, zimnie i strachu, choć po polsku zwykle używamy wtedy „być” albo „jest mi”.',
        { ex: [['Quantos anos tens?', 'Ile masz lat?'], ['Tenho trinta anos.', 'Mam trzydzieści lat.'], ['Tenho fome.', 'Jestem głodny.'], ['Ela tem frio.', 'Jest jej zimno.']] },
        { tip: '*Tem* (on, ona ma) i *têm* (oni, one mają) różnią się w piśmie tylko daszkiem.' }
      ]
    },
    {
      id: 'ar', title: 'Czasowniki na -ar', hint: 'falar: falo, falas, fala',
      body: [
        'To największa grupa czasowników. Odcinasz *-ar* i dodajesz końcówkę: *-o, -as, -a, -amos, -am*.',
        conj({ falar: 'falo falas fala falamos falam', morar: 'moro moras mora moramos moram' }),
        'Czas teraźniejszy opisuje to, co robisz zwykle albo na stałe. Tak samo odmieniają się *trabalhar* (pracować), *estudar* (uczyć się), *comprar* (kupować), *gostar* (lubić).',
        { ex: [['Falo um pouco de português.', 'Mówię trochę po portugalsku.'], ['Onde trabalhas?', 'Gdzie pracujesz?'], ['Ela mora em Lisboa.', 'Ona mieszka w Lizbonie.'], ['Compramos fruta no mercado.', 'Kupujemy owoce na targu.']] },
        { tip: 'Zdanie *Falo português* może znaczyć „mówię” ogólnie. O tym, co dzieje się właśnie teraz, opowiada temat „Co się dzieje teraz”.' }
      ]
    },
    {
      id: 'er-ir', title: 'Czasowniki na -er i -ir', hint: 'comer: como; abrir: abro',
      body: [
        'Obie grupy mają prawie te same końcówki. Różnią się tylko w formie *nós*: *-emos* i *-imos*.',
        conj({ comer: 'como comes come comemos comem', abrir: 'abro abres abre abrimos abrem' }),
        'Tak samo odmieniają się *beber* (pić), *viver* (żyć, mieszkać), *aprender* (uczyć się) oraz *partir* (wyruszać).',
        { ex: [['Como pão ao pequeno-almoço.', 'Jem chleb na śniadanie.'], ['Bebes café?', 'Pijesz kawę?'], ['A loja abre às nove.', 'Sklep otwiera się o dziewiątej.'], ['Vivemos no Porto.', 'Mieszkamy w Porto.']] },
        { h: 'Zmiana w formie eu' },
        'W kilku częstych czasownikach na *-ir* w pierwszej osobie zmienia się samogłoska: *dormir → durmo* (spać), *preferir → prefiro* (woleć), *vestir → visto* (ubierać). Pozostałe formy są zwyczajne: *dormes, dorme*.',
        { ex: [['Durmo oito horas.', 'Śpię osiem godzin.'], ['Prefiro chá.', 'Wolę herbatę.']] }
      ]
    },
    {
      id: 'przyimki', title: 'Najważniejsze przyimki', hint: 'a, de, em, para, com, por',
      body: [
        'Po portugalsku rzeczowniki się nie odmieniają przez przypadki. To, co po polsku pokazuje końcówka, tutaj często pokazuje przyimek.',
        { table: { head: ['przyimek', 'znaczenie', 'przykład'], pl: [1], rows: [
          ['de', 'z, od; czyj, czego', 'um copo de água'], ['em', 'w, na', 'em casa'], ['a', 'do; o godzinie', 'ir a Lisboa'],
          ['para', 'dla; do', 'para ti'], ['com', 'z kimś, z czymś', 'com leite'], ['sem', 'bez', 'sem açúcar'], ['por', 'przez; za', 'por mês']] } },
        { ex: [['Um café com leite, por favor.', 'Kawę z mlekiem poproszę.'], ['Moro em Lisboa.', 'Mieszkam w Lizbonie.'], ['Este presente é para ti.', 'Ten prezent jest dla ciebie.'], ['Sou de Cracóvia.', 'Jestem z Krakowa.']] },
        { h: 'A czy para' },
        'Przy ruchu *a* sugeruje krótki pobyt, a *para* dłuższy albo na stałe: *Vou a Lisboa* (na chwilę), *Vou para casa* (i już tam zostanę).',
        { tip: 'Środki transportu łączą się z *de*: *de autocarro* (autobusem), *de comboio* (pociągiem). Ale *a pé* (pieszo).' }
      ]
    },
    {
      id: 'sciagniecia', title: 'Ściągnięcia przyimków', hint: 'no, da, ao, pelo',
      body: [
        'Przyimki *de, em, a, por* łączą się z rodzajnikiem w jedno słowo. To obowiązkowe, nie można powiedzieć *em o*.',
        { table: { head: ['', '*o*', '*a*', '*os*', '*as*'], rows: [
          ['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['a', 'ao', 'à', 'aos', 'às'], ['por', 'pelo', 'pela', 'pelos', 'pelas']] } },
        { ex: [['O carro do Pedro é novo.', 'Samochód Pedra jest nowy.'], ['Estou na praia.', 'Jestem na plaży.'], ['Vamos ao cinema.', 'Idziemy do kina.'], ['Passo pela farmácia.', 'Przechodzę obok apteki.']] },
        { h: 'Inne częste połączenia' },
        { table: { head: ['połączenie', 'wynik', 'po polsku'], pl: [2], rows: [
          ['em + um / uma', 'num / numa', 'w jakimś, w jakiejś'], ['de + ele / ela', 'dele / dela', 'jego / jej'], ['em + este', 'neste', 'w tym'], ['de + este', 'deste', 'z tego'],
          ['com + mim', 'comigo', 'ze mną'], ['com + ti', 'contigo', 'z tobą']] } },
        { tip: 'Większość miast nie ma rodzajnika, więc: *em Lisboa*. Porto go ma: *no Porto*. Kraje zwykle go mają: *na Polónia*, *no Brasil*, ale *em Portugal*.' }
      ]
    },
    {
      id: 'ha', title: 'Há i położenie', hint: 'Há um café ao lado do banco.',
      body: [
        '*Há* znaczy „jest, są, znajduje się”. Ma jedną formę dla liczby pojedynczej i mnogiej.',
        { ex: [['Há um café aqui?', 'Czy jest tu kawiarnia?'], ['Há muitas pessoas na rua.', 'Na ulicy jest dużo ludzi.'], ['Não há leite.', 'Nie ma mleka.']] },
        '*Há* mówi, że coś w ogóle istnieje. Gdy pytasz o konkretną rzecz, użyj *estar* lub *ficar*: *Onde está o leite?*, *Onde fica o banco?*',
        { h: 'Gdzie to jest' },
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['aqui / ali', 'tutaj / tam'], ['ao lado de', 'obok'], ['em frente de', 'przed, naprzeciwko'], ['atrás de', 'za'], ['em cima de', 'na (górze)'],
          ['debaixo de', 'pod'], ['dentro de', 'w środku'], ['perto de / longe de', 'blisko / daleko od'], ['entre', 'między']] } },
        { ex: [['O banco fica ao lado da farmácia.', 'Bank jest obok apteki.'], ['O gato está debaixo da mesa.', 'Kot jest pod stołem.'], ['Moro perto do mar.', 'Mieszkam blisko morza.']] },
        { tip: 'Końcowe *de* łączy się z rodzajnikiem: *ao lado do hotel*, *perto da praia*.' }
      ]
    },
    {
      id: 'dzierzawcze', title: 'Zaimki dzierżawcze', hint: 'o meu irmão, a minha irmã',
      body: [
        'Zaimek dopasowuje się do rzeczy posiadanej, a nie do właściciela. W Portugalii zwykle stoi przed nim rodzajnik.',
        { table: { head: ['', 'męski', 'żeński'], pl: [0], rows: [
          ['mój', 'o meu', 'a minha'], ['twój', 'o teu', 'a tua'], ['pana, pani', 'o seu', 'a sua'], ['nasz', 'o nosso', 'a nossa'], ['wasz', 'o vosso', 'a vossa']] } },
        'W liczbie mnogiej dodajesz *-s*: *os meus livros*, *as minhas amigas*.',
        { ex: [['O meu irmão mora no Porto.', 'Mój brat mieszka w Porto.'], ['A tua casa é bonita.', 'Twój dom jest ładny.'], ['Os nossos amigos são portugueses.', 'Nasi przyjaciele są Portugalczykami.']] },
        { h: 'Jego, jej, ich' },
        'Tu używa się *dele, dela, deles, delas*, i to po rzeczowniku. Forma *seu* w rozmowie zwykle znaczy „pana, pani”.',
        { ex: [['O carro dele é velho.', 'Jego samochód jest stary.'], ['A mãe dela é médica.', 'Jej mama jest lekarką.']] },
        { tip: 'Po *ser* rodzajnik często znika: *Este livro é meu.* (Ta książka jest moja.)' }
      ]
    },
    {
      id: 'wskazujace', title: 'Zaimki wskazujące', hint: 'este, esse, aquele, isto',
      body: [
        'Wybór zależy od tego, czyje otoczenie wskazujesz: moje, twoje czy żadne z nich.',
        { table: { head: ['', 'męski', 'żeński', 'bez rzeczownika'], pl: [0], rows: [
          ['blisko mnie', 'este', 'esta', 'isto'], ['blisko ciebie', 'esse', 'essa', 'isso'], ['daleko od nas', 'aquele', 'aquela', 'aquilo']] } },
        'Liczba mnoga ma *-s*: *estes, essas, aqueles*. Formy *isto, isso, aquilo* są niezmienne i zastępują „to”, gdy nie nazywasz rzeczy.',
        { ex: [['Este café é bom.', 'Ta kawa jest dobra.'], ['Essa camisola é nova?', 'Ten twój sweter jest nowy?'], ['Aquela casa é antiga.', 'Tamten dom jest stary.'], ['O que é isto?', 'Co to jest?'], ['Quanto custa isso?', 'Ile to kosztuje?']] },
        { tip: 'Łączą się z przyimkami: *neste, desta, naquele, disso*.' }
      ]
    },
    {
      id: 'nieregularne', title: 'Ważne czasowniki nieregularne', hint: 'ir, vir, fazer, dizer, ver, dar',
      body: [
        'Tych czasowników używa się codziennie, więc najlepiej nauczyć się ich na pamięć.',
        conj({ ir: 'vou vais vai vamos vão', vir: 'venho vens vem vimos vêm', ver: 'vejo vês vê vemos veem' }),
        conj({ fazer: 'faço fazes faz fazemos fazem', dizer: 'digo dizes diz dizemos dizem', dar: 'dou dás dá damos dão' }),
        'Znaczenia: *ir* iść, jechać; *vir* przychodzić, przyjeżdżać; *ver* widzieć, oglądać; *fazer* robić; *dizer* mówić, powiedzieć; *dar* dawać.',
        { ex: [['Vou ao supermercado.', 'Idę do supermarketu.'], ['De onde vens?', 'Skąd przychodzisz?'], ['O que fazes hoje?', 'Co dziś robisz?'], ['Vejo o mar da janela.', 'Widzę morze z okna.'], ['Ele diz sempre a verdade.', 'On zawsze mówi prawdę.']] },
        { tip: 'O pogodzie mówi się zwykle z *estar*: *Está calor* (jest gorąco), *Está sol* (świeci słońce).' }
      ]
    },
    {
      id: 'bezokolicznik', title: 'Chcę, mogę, muszę, lubię', hint: 'quero ir, posso entrar, gosto de ler',
      body: [
        'Po tych czasownikach drugi czasownik zostaje w bezokoliczniku, tak jak po polsku.',
        conj({ querer: 'quero queres quer queremos querem', poder: 'posso podes pode podemos podem', saber: 'sei sabes sabe sabemos sabem' }),
        { table: { head: ['konstrukcja', 'znaczenie'], pl: [1], rows: [
          ['querer + ler', 'chcieć czytać'], ['poder + ler', 'móc czytać'], ['saber + ler', 'umieć czytać'], ['ter de + ler', 'musieć czytać'], ['gostar de + ler', 'lubić czytać']] } },
        { ex: [['Quero aprender português.', 'Chcę się nauczyć portugalskiego.'], ['Posso entrar?', 'Mogę wejść?'], ['Sabes nadar?', 'Umiesz pływać?'], ['Tenho de trabalhar amanhã.', 'Muszę jutro pracować.'], ['Gostamos de viajar.', 'Lubimy podróżować.']] },
        { h: 'Gostar zawsze z de' },
        'Także przed rzeczownikiem, z którym *de* się łączy: *Gosto do verão*, *Gosto da praia*.',
        { tip: 'W sklepie i kawiarni uprzejmiej niż *quero* brzmi *queria*: *Queria um café, por favor.*' }
      ]
    },
    {
      id: 'teraz', title: 'Co się dzieje teraz', hint: 'Estou a ler.',
      body: [
        'O czynności, która trwa w tej chwili, mówisz: *estar* + *a* + bezokolicznik. Odmieniasz tylko *estar*.',
        { table: { head: ['osoba', '*ler* (czytać)'], rows: [
          ['eu', 'estou a ler'], ['tu', 'estás a ler'], ['ele / ela / você', 'está a ler'], ['nós', 'estamos a ler'], ['eles / elas / vocês', 'estão a ler']] } },
        { ex: [['Estou a cozinhar.', 'Właśnie gotuję.'], ['O que estás a fazer?', 'Co robisz?'], ['Está a chover.', 'Pada deszcz.'], ['Eles estão a dormir.', 'Oni śpią.']] },
        { h: 'Zwykle czy teraz' },
        { ex: [['Leio o jornal todos os dias.', 'Czytam gazetę codziennie.'], ['Estou a ler o jornal.', 'Czytam teraz gazetę.']] },
        { tip: 'W Brazylii usłyszysz *estou lendo*. W Portugalii standardem jest *estou a ler*.' }
      ]
    },
    {
      id: 'przyszlosc', title: 'Plany i przyszłość', hint: 'Vou comprar pão.',
      body: [
        'Najprostsza przyszłość to *ir* w czasie teraźniejszym + bezokolicznik, bez żadnego przyimka.',
        { table: { head: ['osoba', '*comprar* (kupować)'], rows: [
          ['eu', 'vou comprar'], ['tu', 'vais comprar'], ['ele / ela / você', 'vai comprar'], ['nós', 'vamos comprar'], ['eles / elas / vocês', 'vão comprar']] } },
        { ex: [['Vou comprar pão.', 'Kupię chleb.'], ['O que vais fazer amanhã?', 'Co będziesz jutro robić?'], ['Não vamos sair hoje.', 'Nie wyjdziemy dzisiaj.'], ['Vai chover.', 'Będzie padać.']] },
        'Przy określeniu czasu często wystarczy sam czas teraźniejszy: *Amanhã trabalho.*',
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['hoje à noite', 'dziś wieczorem'], ['amanhã', 'jutro'], ['depois de amanhã', 'pojutrze'], ['para a semana', 'w przyszłym tygodniu'], ['no próximo ano', 'w przyszłym roku']] } },
        { tip: 'Nie mówi się *vou ir*. Zamiast tego: *Amanhã vou a Lisboa.*' }
      ]
    },
    {
      id: 'zwrotne', title: 'Czasowniki zwrotne', hint: 'Chamo-me Ana. Não me chamo Ana.',
      body: [
        'Polskie „się” zmienia się po portugalsku z osobą: *me, te, se, nos, se*. W zwykłym zdaniu stoi za czasownikiem, po łączniku.',
        conj({ 'chamar-se': 'chamo-me chamas-te chama-se chamamo-nos chamam-se', 'levantar-se': 'levanto-me levantas-te levanta-se levantamo-nos levantam-se' }),
        'W formie *nós* czasownik traci końcowe *-s*: *levantamos* + *nos* = *levantamo-nos*.',
        { ex: [['Chamo-me Tiago.', 'Nazywam się Tiago.'], ['Levanto-me às sete.', 'Wstaję o siódmej.'], ['Eles deitam-se tarde.', 'Oni kładą się późno.']] },
        { h: 'Kiedy zaimek wychodzi przed czasownik' },
        'Między innymi po *não*, po słowach pytających oraz po *também, já, nunca, porque, que*. Wtedy nie ma łącznika.',
        { ex: [['Não me chamo Ana.', 'Nie nazywam się Ana.'], ['Como te chamas?', 'Jak się nazywasz?'], ['Também me levanto cedo.', 'Też wstaję wcześnie.']] },
        { tip: 'W Brazylii zaimek zwykle stoi z przodu (*me chamo Ana*). W Portugalii zdania od niego się nie zaczyna.' }
      ]
    },
    {
      id: 'liczebniki', title: 'Liczebniki', hint: 'vinte e três, duzentas casas',
      body: [
        { h: 'Od 0 do 20' },
        { table: { head: ['liczby', 'po portugalsku'], rows: [
          ['0–5', 'zero, um / uma, dois / duas, três, quatro, cinco'], ['6–10', 'seis, sete, oito, nove, dez'],
          ['11–15', 'onze, doze, treze, catorze, quinze'], ['16–20', 'dezasseis, dezassete, dezoito, dezanove, vinte']] } },
        'Liczby od 16 do 19 powstają z *dez* i jedności: *dez + seis = dezasseis*, *dez + oito = dezoito*.',
        { h: 'Dziesiątki' },
        { table: { head: ['liczby', 'po portugalsku'], rows: [
          ['20, 30, 40, 50', 'vinte, trinta, quarenta, cinquenta'], ['60, 70, 80, 90', 'sessenta, setenta, oitenta, noventa']] } },
        'Dziesiątki i jedności łączy *e*, a całość pisze się osobno: *vinte e três* (23), *oitenta e um* (81).',
        { h: 'Setki, tysiące, miliony' },
        { table: { head: ['liczba', 'po portugalsku'], rows: [
          ['100', 'cem'], ['101, 120', 'cento e um, cento e vinte'], ['200, 300, 400', 'duzentos, trezentos, quatrocentos'], ['500, 600, 700', 'quinhentos, seiscentos, setecentos'], ['800, 900', 'oitocentos, novecentos'],
          ['1000, 2000', 'mil, dois mil'], ['1 000 000', 'um milhão']] } },
        'Równo sto to *cem*, a od 101 do 199 *cento e…*. *Mil* się nie odmienia i nie stoi przed nim *um*. Po *milhão* dodajesz *de*: *um milhão de euros*.',
        { h: 'Rodzaj' },
        'Rodzaj mają „jeden”, „dwa” i setki od 200. Pozostałe liczby się nie zmieniają.',
        { ex: [['dois livros, duas casas', 'dwie książki, dwa domy'], ['vinte e uma canetas', 'dwadzieścia jeden długopisów'], ['duzentos euros, duzentas pessoas', 'dwieście euro, dwieście osób']] },
        'Po każdej liczbie większej niż jeden rzeczownik stoi w liczbie mnogiej, bez polskiej różnicy „dwa domy, pięć domów”: *duas casas, cinco casas*.',
        { h: 'Pierwszy, drugi, trzeci' },
        { table: { head: ['1.–5.', '6.–10.'], rows: [['primeiro', 'sexto'], ['segundo', 'sétimo'], ['terceiro', 'oitavo'], ['quarto', 'nono'], ['quinto', 'décimo']] } },
        'Odmieniają się jak przymiotniki i stoją przed rzeczownikiem: *o primeiro dia*, *a segunda rua*.',
        { tip: 'Zapamiętaj trzy pary, które łatwo pomylić: *três* (3) i *treze* (13), *seis* (6) i *sessenta* (60), *sete* (7) i *setenta* (70).' }
      ]
    },
    {
      id: 'liczby-czas', title: 'Godziny, dni i daty', hint: 'São duas e meia.',
      body: [
        { h: 'Godziny' },
        'Przy pierwszej, południu i północy używasz *é*, przy pozostałych *são*. „O której” to *a* z rodzajnikiem: *à uma*, *às duas*.',
        { ex: [['Que horas são?', 'Która godzina?'], ['É uma hora.', 'Jest pierwsza.'], ['São duas e meia.', 'Jest wpół do trzeciej.'], ['São três e um quarto.', 'Jest kwadrans po trzeciej.'], ['São dez para as cinco.', 'Jest za dziesięć piąta.'], ['O comboio parte às oito.', 'Pociąg odjeżdża o ósmej.']] },
        { h: 'Dni i daty' },
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['segunda-feira', 'poniedziałek'], ['terça-feira', 'wtorek'], ['quarta-feira', 'środa'], ['quinta-feira', 'czwartek'], ['sexta-feira', 'piątek'], ['sábado', 'sobota'], ['domingo', 'niedziela']] } },
        { ex: [['Hoje é dia cinco de maio.', 'Dziś jest piąty maja.'], ['Na segunda-feira vou ao médico.', 'W poniedziałek idę do lekarza.'], ['Aos domingos não trabalho.', 'W niedziele nie pracuję.']] },
        { tip: 'Nazwa *segunda-feira* znaczy dosłownie „drugi dzień”, bo tydzień liczy się od niedzieli. Dlatego wtorek jest „trzeci”, a nie drugi.' }
      ]
    },
    {
      id: 'drobne-slowa', title: 'Ile, jak często i spójniki', hint: 'muito, sempre, mas, porque',
      body: [
        { h: 'Muito i pouco' },
        'Przed rzeczownikiem *muito* i *pouco* dopasowują się do niego. Przy czasowniku i przymiotniku są niezmienne.',
        { ex: [['Tenho muitos amigos.', 'Mam wielu przyjaciół.'], ['Bebo pouca água.', 'Piję mało wody.'], ['A casa é muito bonita.', 'Dom jest bardzo ładny.'], ['Ela trabalha muito.', 'Ona dużo pracuje.']] },
        { h: 'Jak często' },
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['sempre', 'zawsze'], ['muitas vezes', 'często'], ['às vezes', 'czasami'], ['raramente', 'rzadko'], ['nunca', 'nigdy'], ['todos os dias', 'codziennie']] } },
        { ex: [['Às vezes como fora.', 'Czasami jem na mieście.'], ['Nunca bebo café.', 'Nigdy nie piję kawy.']] },
        { h: 'Spójniki' },
        { table: { head: ['po portugalsku', 'po polsku'], pl: [1], rows: [
          ['e', 'i'], ['ou', 'lub, albo'], ['mas', 'ale'], ['porque', 'ponieważ'], ['quando', 'kiedy, gdy'], ['também', 'też']] } },
        { ex: [['Falo inglês, mas não falo espanhol.', 'Mówię po angielsku, ale nie po hiszpańsku.'], ['Fico em casa porque está a chover.', 'Zostaję w domu, bo pada.']] },
        { tip: 'Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*. Gdy stoi po nim, *não* jest potrzebne: *Não bebo café nunca.*' }
      ]
    },
    {
      id: 'przeszlosc', title: 'Pierwszy czas przeszły', hint: 'Ontem comi peixe.',
      body: [
        'To temat z pogranicza A1 i A2. *Pretérito perfeito* mówi o czynnościach zakończonych: co zrobiłeś, gdzie byłeś, co się stało.',
        { h: 'Czasowniki regularne' },
        conj({ falar: 'falei falaste falou falámos falaram', comer: 'comi comeste comeu comemos comeram', abrir: 'abri abriste abriu abrimos abriram' }),
        { h: 'Najczęstsze nieregularne' },
        conj({ 'ser / ir': 'fui foste foi fomos foram', estar: 'estive estiveste esteve estivemos estiveram' }),
        conj({ ter: 'tive tiveste teve tivemos tiveram', fazer: 'fiz fizeste fez fizemos fizeram' }),
        '*Ser* i *ir* mają w tym czasie identyczne formy. Znaczenie wynika ze zdania.',
        { ex: [['Ontem comi peixe.', 'Wczoraj jadłem rybę.'], ['Falei com a Ana.', 'Rozmawiałem z Aną.'], ['Fomos à praia.', 'Poszliśmy na plażę.'], ['O filme foi bom.', 'Film był dobry.'], ['O que fizeste ontem?', 'Co wczoraj robiłeś?']] },
        { tip: 'Akcent w *falámos* odróżnia w Portugalii przeszłość („rozmawialiśmy”) od teraźniejszości: *falamos* („rozmawiamy”).' }
      ]
    }
  ];
})();
