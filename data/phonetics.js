// Fonetyka portugalskiego europejskiego (wymowa standardowa, Lizbona). Zapis jak w bazie słów.
// Dźwięk: { s: symbol IPA, name, how: jak wymówić, spell: jak się pisze, ex: [[słowo, IPA, po polsku], ...] }.
// Ostatnia grupa ma zamiast dźwięków bloki tekstu jak w grammar-a1.js.
window.PHONETICS = [
  {
    id: 'ustne', tab: 'Samogłoski', title: 'Samogłoski ustne',
    intro: 'Portugalski europejski ma dziewięć samogłosek ustnych, a polski sześć. Kluczowe są pary otwarta i zamknięta (*ɛ / e*, *ɔ / o*) oraz dwie samogłoski zredukowane, *ɐ* i *ɨ*.',
    sounds: [
      { s: 'a', name: 'otwarte a', how: 'Jak polskie „a”, z szeroko otwartymi ustami. Występuje głównie pod akcentem.', spell: 'a, á, à', ex: [['gato', 'ˈɡatu', 'kot'], ['casa', 'ˈkazɐ', 'dom'], ['mar', 'ˈmaɾ', 'morze'], ['já', 'ˈʒa', 'już']] },
      { s: 'ɐ', name: 'zredukowane a', how: 'Dźwięk między polskim „a” i „y”, krótszy i bardziej zamknięty. Tak brzmi większość nieakcentowanych „a”. Pod akcentem pojawia się przed m, n i nh, a w Lizbonie także zamiast „e” przed lh, nh, j, x i ch.', spell: 'a, â; czasem e', ex: [['cama', 'ˈkɐmɐ', 'łóżko'], ['batata', 'bɐˈtatɐ', 'ziemniak'], ['ano', 'ˈɐnu', 'rok'], ['orelha', 'ɔˈɾɐʎɐ', 'ucho']] },
      { s: 'ɛ', name: 'otwarte e', how: 'Jak polskie „e” w słowie „ten”, ale usta otwierają się jeszcze trochę szerzej.', spell: 'e, é', ex: [['café', 'kɐˈfɛ', 'kawa'], ['pé', 'ˈpɛ', 'stopa'], ['festa', 'ˈfɛʃtɐ', 'impreza'], ['neve', 'ˈnɛvɨ', 'śnieg']] },
      { s: 'e', name: 'zamknięte e', how: 'Język wyżej niż w polskim „e”, usta lekko rozciągnięte. Podobny dźwięk słychać w polskim „dzień”, między dwiema miękkimi spółgłoskami.', spell: 'e, ê', ex: [['mesa', 'ˈmezɐ', 'stół'], ['medo', 'ˈmedu', 'strach'], ['mês', 'ˈmeʃ', 'miesiąc'], ['ler', 'ˈleɾ', 'czytać']] },
      { s: 'i', name: 'i', how: 'Jak polskie „i”, ale nie zmiękcza poprzedniej spółgłoski: tio to „t-iu”, a nie „ciu”.', spell: 'i, í; e na początku niektórych słów', ex: [['livro', 'ˈlivɾu', 'książka'], ['dia', 'ˈdiɐ', 'dzień'], ['aqui', 'ɐˈki', 'tutaj'], ['exame', 'iˈzɐmɨ', 'egzamin']] },
      { s: 'ɨ', name: 'zredukowane e', how: 'Najbardziej charakterystyczny dźwięk Portugalii. Przypomina bardzo krótkie polskie „y”, wymówione z językiem cofniętym i bez napięcia. Na końcu słowa i między spółgłoskami często zanika zupełnie.', spell: 'e bez akcentu', ex: [['noite', 'ˈnojtɨ', 'noc'], ['grande', 'ˈɡɾɐ̃dɨ', 'duży'], ['pequeno', 'pɨˈkenu', 'mały'], ['telefone', 'tɨlɨˈfɔnɨ', 'telefon']] },
      { s: 'ɔ', name: 'otwarte o', how: 'Jak polskie „o” w „kot”, z ustami trochę szerzej otwartymi.', spell: 'o, ó', ex: [['porta', 'ˈpɔɾtɐ', 'drzwi'], ['sol', 'ˈsɔl', 'słońce'], ['loja', 'ˈlɔʒɐ', 'sklep'], ['avó', 'ɐˈvɔ', 'babcia']] },
      { s: 'o', name: 'zamknięte o', how: 'Usta mocno zaokrąglone, dźwięk przesunięty w stronę „u”. Tak samo wymawia się w standardzie pisane „ou”.', spell: 'o, ô, ou', ex: [['boca', 'ˈbokɐ', 'usta'], ['avô', 'ɐˈvo', 'dziadek'], ['pouco', 'ˈpoku', 'mało'], ['cor', 'ˈkoɾ', 'kolor']] },
      { s: 'u', name: 'u', how: 'Jak polskie „u”. Tak brzmi też prawie każde nieakcentowane „o”, zwłaszcza na końcu słowa.', spell: 'u, ú; o bez akcentu', ex: [['rua', 'ˈʁuɐ', 'ulica'], ['fruta', 'ˈfɾutɐ', 'owoce'], ['azul', 'ɐˈzul', 'niebieski'], ['bonito', 'buˈnitu', 'ładny']] }
    ]
  },
  {
    id: 'nosowe', tab: 'Nosowe', title: 'Samogłoski nosowe',
    intro: 'Jest ich pięć. Powietrze płynie jednocześnie przez usta i nos. Litery *m* i *n* po samogłosce tylko zaznaczają nosowość i osobno prawie ich nie słychać.',
    sounds: [
      { s: 'ɐ̃', name: 'nosowe a', how: 'Zacznij od zredukowanego [ɐ] i wypuść powietrze także nosem. Nie kończ polskim „n” ani „m”. To nie jest polskie „ą”, które brzmi jak nosowe „o”.', spell: 'ã, an, am, ân, âm', ex: [['maçã', 'mɐˈsɐ̃', 'jabłko'], ['irmã', 'iɾˈmɐ̃', 'siostra'], ['branco', 'ˈbɾɐ̃ku', 'biały'], ['laranja', 'lɐˈɾɐ̃ʒɐ', 'pomarańcza']] },
      { s: 'ẽ', name: 'nosowe e', how: 'Zamknięte [e] z nosowością. Bliskie polskiemu „ę” w „gęś”, ale bez wyraźnego „ł” na końcu.', spell: 'en, em, ên, êm (przed spółgłoską)', ex: [['dente', 'ˈdẽtɨ', 'ząb'], ['vento', 'ˈvẽtu', 'wiatr'], ['sempre', 'ˈsẽpɾɨ', 'zawsze'], ['quente', 'ˈkẽtɨ', 'gorący']] },
      { s: 'ĩ', name: 'nosowe i', how: 'Polskie „i” wymówione przez nos. W słowie sim usta się nie zamykają: to nie jest „sim” z polskim „m”.', spell: 'in, im, ín, ím', ex: [['sim', 'ˈsĩ', 'tak'], ['jardim', 'ʒɐɾˈdĩ', 'ogród'], ['limpo', 'ˈlĩpu', 'czysty'], ['cinco', 'ˈsĩku', 'pięć']] },
      { s: 'õ', name: 'nosowe o', how: 'Zamknięte [o] z nosowością, z zaokrąglonymi ustami. Bliskie polskiemu „ą” w „wąż”, ale bez „ł” na końcu.', spell: 'on, om, ôn, ôm, õ', ex: [['bom', 'ˈbõ', 'dobry'], ['ponte', 'ˈpõtɨ', 'most'], ['onde', 'ˈõdɨ', 'gdzie'], ['longe', 'ˈlõʒɨ', 'daleko']] },
      { s: 'ũ', name: 'nosowe u', how: 'Polskie „u” przez nos. Słowo um to sama samogłoska, bez „m”.', spell: 'un, um, ún, úm', ex: [['um', 'ˈũ', 'jeden'], ['nunca', 'ˈnũkɐ', 'nigdy'], ['mundo', 'ˈmũdu', 'świat'], ['pergunta', 'pɨɾˈɡũtɐ', 'pytanie']] }
    ]
  },
  {
    id: 'dwugloski', tab: 'Dwugłoski', title: 'Dwugłoski i półsamogłoski',
    intro: 'Dwugłoska to samogłoska, która w tej samej sylabie przechodzi w krótkie [j] (jak polskie „j”) albo [w] (jak polskie „ł”). Dwugłoski nosowe są nosowe w całości, od początku do końca.',
    sounds: [
      { s: 'aj', name: 'ustna', how: 'Jak polskie „aj”.', spell: 'ai', ex: [['pai', 'ˈpaj', 'ojciec'], ['praia', 'ˈpɾajɐ', 'plaża'], ['baixo', 'ˈbajʃu', 'niski']] },
      { s: 'ɐj', name: 'ustna', how: 'Zaczyna się od zredukowanego [ɐ], więc w Lizbonie leite brzmi prawie jak „lajty”. Na północy usłyszysz [ej], a na południu samo [e].', spell: 'ei', ex: [['leite', 'ˈlɐjtɨ', 'mleko'], ['cadeira', 'kɐˈdɐjɾɐ', 'krzesło'], ['dinheiro', 'diˈɲɐjɾu', 'pieniądze'], ['queijo', 'ˈkɐjʒu', 'ser']] },
      { s: 'ɛj', name: 'ustna', how: 'Otwarte „e” + „j”, jak w polskim „klej”. W Lizbonie często zlewa się z [ɐj].', spell: 'éi', ex: [['papéis', 'pɐˈpɛjʃ', 'papiery'], ['hotéis', 'ɔˈtɛjʃ', 'hotele'], ['anéis', 'ɐˈnɛjʃ', 'pierścionki']] },
      { s: 'oj', name: 'ustna', how: 'Zamknięte „o” + „j”.', spell: 'oi', ex: [['noite', 'ˈnojtɨ', 'noc'], ['oito', 'ˈojtu', 'osiem'], ['coisa', 'ˈkojzɐ', 'rzecz'], ['depois', 'dɨˈpojʃ', 'potem']] },
      { s: 'ɔj', name: 'ustna', how: 'Otwarte „o” + „j”, jak w polskim „mój” powiedzianym przez „o”.', spell: 'ói; oi w niektórych słowach', ex: [['dói', 'ˈdɔj', 'boli'], ['comboio', 'kõˈbɔju', 'pociąg'], ['lençóis', 'lẽˈsɔjʃ', 'prześcieradła']] },
      { s: 'uj', name: 'ustna', how: 'Jak polskie „uj”.', spell: 'ui', ex: [['azuis', 'ɐˈzujʃ', 'niebieskie'], ['fui', 'ˈfuj', 'byłem, poszedłem'], ['gratuito', 'ɡɾɐˈtujtu', 'bezpłatny']] },
      { s: 'aw', name: 'ustna', how: 'Jak polskie „ał”.', spell: 'au', ex: [['mau', 'ˈmaw', 'zły'], ['autocarro', 'awtɔˈkaʁu', 'autobus'], ['aumentar', 'awmẽˈtaɾ', 'zwiększać']] },
      { s: 'ew', name: 'ustna', how: 'Zamknięte „e” + „ł”.', spell: 'eu', ex: [['meu', 'ˈmew', 'mój'], ['adeus', 'ɐˈdewʃ', 'do widzenia'], ['museu', 'muˈzew', 'muzeum']] },
      { s: 'ɛw', name: 'ustna', how: 'Otwarte „e” + „ł”.', spell: 'éu', ex: [['céu', 'ˈsɛw', 'niebo'], ['chapéu', 'ʃɐˈpɛw', 'kapelusz']] },
      { s: 'iw', name: 'ustna', how: 'Jak polskie „ił”. Częsta w czasie przeszłym.', spell: 'iu', ex: [['viu', 'ˈviw', 'zobaczył'], ['partiu', 'pɐɾˈtiw', 'wyruszył'], ['abriu', 'ɐˈbɾiw', 'otworzył']] },
      { s: 'ɐ̃w̃', name: 'nosowa', how: 'Powiedz nosowe [ɐ̃] i zaokrąglij usta jak do „ł”, cały czas wypuszczając powietrze nosem. Nie „pao” i nie „pałn”.', spell: 'ão; -am bez akcentu', ex: [['pão', 'ˈpɐ̃w̃', 'chleb'], ['não', 'ˈnɐ̃w̃', 'nie'], ['coração', 'kuɾɐˈsɐ̃w̃', 'serce'], ['falam', 'ˈfalɐ̃w̃', 'mówią']] },
      { s: 'ɐ̃j̃', name: 'nosowa', how: 'Nosowe [ɐ̃] + nosowe „j”, trochę jak „ań” bez domknięcia. W Lizbonie tak samo brzmią mãe i końcówka w bem.', spell: 'ãe; -em, -ens na końcu słowa', ex: [['mãe', 'ˈmɐ̃j̃', 'matka'], ['bem', 'ˈbɐ̃j̃', 'dobrze'], ['homem', 'ˈɔmɐ̃j̃', 'mężczyzna'], ['viagem', 'viˈaʒɐ̃j̃', 'podróż']] },
      { s: 'õj̃', name: 'nosowa', how: 'Nosowe [õ] + nosowe „j”. Główna końcówka liczby mnogiej słów na -ão.', spell: 'õe', ex: [['põe', 'ˈpõj̃', 'kładzie'], ['lições', 'liˈsõj̃ʃ', 'lekcje'], ['aviões', 'ɐˈvjõj̃ʃ', 'samoloty']] },
      { s: 'ũj̃', name: 'nosowa', how: 'Występuje praktycznie tylko w słowie muito i jego formach. Pisownia nosowości nie pokazuje.', spell: 'ui w muito', ex: [['muito', 'ˈmũj̃tu', 'bardzo, dużo'], ['muita', 'ˈmũj̃tɐ', 'dużo (ż.)']] },
      { s: 'j', name: 'półsamogłoska przed samogłoską', how: 'Jak polskie „j”. Powstaje z nieakcentowanego „i” lub „e” przed samogłoską.', spell: 'i, e', ex: [['família', 'fɐˈmiljɐ', 'rodzina'], ['férias', 'ˈfɛɾjɐʃ', 'wakacje'], ['notícia', 'nuˈtisjɐ', 'wiadomość']] },
      { s: 'w', name: 'półsamogłoska przed samogłoską', how: 'Jak polskie „ł”, najczęściej po „k” i „g”.', spell: 'u po q i g; czasem u, o', ex: [['água', 'ˈaɡwɐ', 'woda'], ['quando', 'ˈkwɐ̃du', 'kiedy'], ['quarto', 'ˈkwaɾtu', 'pokój'], ['língua', 'ˈlĩɡwɐ', 'język']] }
    ]
  },
  {
    id: 'spolgloski', tab: 'Spółgłoski', title: 'Spółgłoski',
    intro: 'Jest ich dziewiętnaście. Większość brzmi jak po polsku. Uwagi wymagają *ʎ*, *ʁ*, ciemne *ɫ* oraz to, że spółgłoski przed „i” nie miękną.',
    sounds: [
      { s: 'p', name: 'bezdźwięczna', how: 'Jak polskie „p”, bez przydechu.', spell: 'p', ex: [['pai', 'ˈpaj', 'ojciec'], ['sopa', 'ˈsopɐ', 'zupa'], ['copo', 'ˈkɔpu', 'szklanka']] },
      { s: 'b', name: 'dźwięczna', how: 'Jak polskie „b”. Między samogłoskami wargi często się nie zwierają i powstaje miękkie [β]: obrigado, sabe.', spell: 'b', ex: [['boca', 'ˈbokɐ', 'usta'], ['bom', 'ˈbõ', 'dobry'], ['obrigado', 'ɔbɾiˈɡadu', 'dziękuję']] },
      { s: 't', name: 'bezdźwięczna', how: 'Jak polskie „t”, z językiem przy zębach. Przed „i” pozostaje twarde, nie zmienia się w „ć” ani „cz” (tak jest w Brazylii).', spell: 't', ex: [['tio', 'ˈtiu', 'wujek'], ['gato', 'ˈɡatu', 'kot'], ['triste', 'ˈtɾiʃtɨ', 'smutny']] },
      { s: 'd', name: 'dźwięczna', how: 'Jak polskie „d”, twarde także przed „i”. Między samogłoskami słabnie do [ð], jak w angielskim „this”.', spell: 'd', ex: [['dia', 'ˈdiɐ', 'dzień'], ['dente', 'ˈdẽtɨ', 'ząb'], ['medo', 'ˈmedu', 'strach']] },
      { s: 'k', name: 'bezdźwięczna', how: 'Jak polskie „k”.', spell: 'c przed a, o, u i spółgłoską; qu przed e, i', ex: [['casa', 'ˈkazɐ', 'dom'], ['quem', 'ˈkɐ̃j̃', 'kto'], ['aqui', 'ɐˈki', 'tutaj'], ['faca', 'ˈfakɐ', 'nóż']] },
      { s: 'ɡ', name: 'dźwięczna', how: 'Jak polskie „g”. Między samogłoskami słabnie do [ɣ], jak dźwięczne „h”.', spell: 'g przed a, o, u i spółgłoską; gu przed e, i', ex: [['gato', 'ˈɡatu', 'kot'], ['amigo', 'ɐˈmiɡu', 'przyjaciel'], ['guerra', 'ˈɡɛʁɐ', 'wojna']] },
      { s: 'f', name: 'bezdźwięczna', how: 'Jak polskie „f”.', spell: 'f', ex: [['faca', 'ˈfakɐ', 'nóż'], ['café', 'kɐˈfɛ', 'kawa'], ['flor', 'ˈfloɾ', 'kwiat']] },
      { s: 'v', name: 'dźwięczna', how: 'Jak polskie „w”. Na północy często zlewa się z „b”: vinho brzmi tam jak „binho”.', spell: 'v', ex: [['vinho', 'ˈviɲu', 'wino'], ['chave', 'ˈʃavɨ', 'klucz'], ['livro', 'ˈlivɾu', 'książka']] },
      { s: 's', name: 'bezdźwięczna', how: 'Jak polskie „s”. Przed „i” nie zmienia się w „ś”: cidade to „s-idad”.', spell: 's na początku i po spółgłosce, ss, ç, c przed e, i; czasem x', ex: [['sal', 'ˈsal', 'sól'], ['cidade', 'siˈdadɨ', 'miasto'], ['pessoa', 'pɨˈsoɐ', 'osoba'], ['cabeça', 'kɐˈbesɐ', 'głowa'], ['próximo', 'ˈpɾɔsimu', 'następny']] },
      { s: 'z', name: 'dźwięczna', how: 'Jak polskie „z”.', spell: 'z, s między samogłoskami, x w ex- przed samogłoską', ex: [['azul', 'ɐˈzul', 'niebieski'], ['mesa', 'ˈmezɐ', 'stół'], ['exemplo', 'iˈzẽplu', 'przykład']] },
      { s: 'ʃ', name: 'bezdźwięczna', how: 'Między polskim „sz” i „ś”, bliżej „sz”. Tak brzmi też „s” i „z” na końcu sylaby. To ono daje portugalskiemu charakterystyczny szum.', spell: 'ch, x; s i z na końcu sylaby', ex: [['chave', 'ˈʃavɨ', 'klucz'], ['peixe', 'ˈpɐjʃɨ', 'ryba'], ['festa', 'ˈfɛʃtɐ', 'impreza'], ['feliz', 'fɨˈliʃ', 'szczęśliwy']] },
      { s: 'ʒ', name: 'dźwięczna', how: 'Między polskim „ż” i „ź”, bliżej „ż”. Pojawia się też z „s” przed spółgłoską dźwięczną.', spell: 'j, g przed e, i; s przed dźwięczną', ex: [['janela', 'ʒɐˈnɛlɐ', 'okno'], ['hoje', 'ˈoʒɨ', 'dzisiaj'], ['viagem', 'viˈaʒɐ̃j̃', 'podróż'], ['mesmo', 'ˈmeʒmu', 'ten sam']] },
      { s: 'm', name: 'nosowa', how: 'Jak polskie „m”, ale tylko przed samogłoską. Po samogłosce oznacza nosowość.', spell: 'm', ex: [['mar', 'ˈmaɾ', 'morze'], ['cama', 'ˈkɐmɐ', 'łóżko'], ['nome', 'ˈnomɨ', 'imię']] },
      { s: 'n', name: 'nosowa', how: 'Jak polskie „n”, ale tylko przed samogłoską.', spell: 'n', ex: [['nariz', 'nɐˈɾiʃ', 'nos'], ['ano', 'ˈɐnu', 'rok'], ['novo', 'ˈnovu', 'nowy']] },
      { s: 'ɲ', name: 'nosowa miękka', how: 'Jak polskie „ń”: vinho brzmi jak „wińu”.', spell: 'nh', ex: [['vinho', 'ˈviɲu', 'wino'], ['amanhã', 'amɐˈɲɐ̃', 'jutro'], ['cozinha', 'kuˈziɲɐ', 'kuchnia']] },
      { s: 'l', name: 'jasne l', how: 'Na początku sylaby. Twardsze niż polskie „l”, także przed „i”.', spell: 'l przed samogłoską', ex: [['livro', 'ˈlivɾu', 'książka'], ['loja', 'ˈlɔʒɐ', 'sklep'], ['bola', 'ˈbɔlɐ', 'piłka']] },
      { s: 'ɫ', name: 'ciemne l (odmiana l)', how: 'Na końcu sylaby tył języka unosi się do góry, jak w angielskim „full” albo w dawnym scenicznym „ł”. Nie zmieniaj go w zwykłe „ł”, to wymowa brazylijska. W transkrypcjach w tej aplikacji zapisujemy je po prostu jako [l].', spell: 'l na końcu sylaby', ex: [['sal', 'ˈsal', 'sól'], ['alto', 'ˈaltu', 'wysoki'], ['difícil', 'diˈfisil', 'trudny']] },
      { s: 'ʎ', name: 'miękkie l', how: 'Środek języka przylega do podniebienia, jak przy „ń”, ale powietrze płynie bokami. To jeden dźwięk, a nie „l” + „j”.', spell: 'lh', ex: [['filho', 'ˈfiʎu', 'syn'], ['mulher', 'muˈʎɛɾ', 'kobieta'], ['trabalho', 'tɾɐˈbaʎu', 'praca'], ['olho', 'ˈoʎu', 'oko']] },
      { s: 'ɾ', name: 'krótkie r', how: 'Jedno lekkie uderzenie czubka języka, jak w szybkim polskim „para”.', spell: 'r między samogłoskami, po spółgłosce i na końcu sylaby', ex: [['caro', 'ˈkaɾu', 'drogi'], ['praia', 'ˈpɾajɐ', 'plaża'], ['porta', 'ˈpɔɾtɐ', 'drzwi'], ['falar', 'fɐˈlaɾ', 'mówić']] },
      { s: 'ʁ', name: 'mocne r', how: 'Powstaje w gardle, jak „r” francuskie, czasem bliskie polskiemu „ch”. W wielu regionach i u starszych osób usłyszysz też drżące „r” językowe, jak polskie „rr”. Obie wersje są poprawne.', spell: 'r na początku słowa, rr, r po l, n, s', ex: [['rua', 'ˈʁuɐ', 'ulica'], ['carro', 'ˈkaʁu', 'samochód'], ['rápido', 'ˈʁapidu', 'szybki'], ['arroz', 'ɐˈʁoʃ', 'ryż']] }
    ]
  },
  {
    id: 'zasady', tab: 'Zasady', title: 'Zasady wymowy',
    intro: 'Jak z pisowni odczytać wymowę i co dzieje się z dźwiękami w płynnej mowie.',
    body: [
      { h: 'Gdzie pada akcent' },
      'Bez znaku graficznego zasada jest prosta:',
      { table: { head: ['słowo kończy się na', 'akcent na', 'przykłady'], pl: [0, 1], rows: [
        ['-a, -e, -o (też + s), -am, -em, -ens', 'przedostatnią sylabę', 'casa, noite, livros, falam, homem'], ['inne: -i, -u, -l, -r, -z, -im, -om, -um, dwugłoskę', 'ostatnią sylabę', 'aqui, azul, falar, feliz, jardim'], ['-ã, -ão bez innego znaku', 'ostatnią sylabę', 'irmã, coração']] } },
      'Każdy wyjątek ma znak: *café, água, difícil, órgão*. Gdy słowo ma kreskę lub daszek, akcent pada właśnie tam. Akcent odróżnia znaczenia:',
      { ex: [['sábia', '[ˈsabjɐ] – mądra'], ['sabia', '[sɐˈbiɐ] – wiedział'], ['está', '[(i)ʃˈta] – jest'], ['esta', '[ˈɛʃtɐ] – ta']] },
      { h: 'Znaki diakrytyczne' },
      { table: { head: ['znak', 'nazwa', 'co oznacza'], pl: [2], rows: [
        ['´', 'acento agudo', 'akcent i samogłoska otwarta: á, é, ó (przy í, ú tylko akcent)'], ['^', 'acento circunflexo', 'akcent i samogłoska zamknięta: â, ê, ô'], ['`', 'acento grave', 'zlanie a + a: à, bez akcentu wyrazowego'], ['~', 'til', 'nosowość: ã, õ'], ['¸', 'cedilha', 'ç czytane jak [s]']] } },
      { h: 'Redukcja samogłosek' },
      'Najważniejsza cecha wymowy europejskiej. Samogłoska traci akcent i staje się zamknięta, krótka albo znika.',
      { table: { head: ['litera', 'pod akcentem', 'bez akcentu', 'przykład'], pl: [], rows: [['a', '[a]', '[ɐ]', 'casa → casinha'], ['e', '[ɛ], [e]', '[ɨ]', 'medo → medroso'], ['o', '[ɔ], [o]', '[u]', 'porta → porteiro']] } },
      'Nie redukują się na ogół: dwugłoski (*autocarro*), samogłoski nosowe (*cantar*), samogłoski przed *l* w sylabie (*alto, voltar*) i nagłosowe *o* (*olá, obrigado*). Osobno trzeba zapamiętać słowa takie jak *padeiro* [a], *aquecer* [ɛ], *esquecer* [ɛ].',
      { h: 'Znikające e' },
      'W szybkiej mowie [ɨ] wypada i powstają zbitki spółgłosek, które Polakom przychodzą łatwo: *pequeno* jak „pkenu”, *telefone* jak „tlfon”, *desporto* jak „dszportu”.',
      'Na początku słów *es-* i *ex-* przed spółgłoską samogłoski zwykle nie słychać: *escola* [ʃˈkɔlɐ], *estar* [ʃˈtaɾ].',
      { h: 'S i z na końcu słowa' },
      'Wymowa zależy od tego, co następuje dalej:',
      { table: { head: ['dalej jest', 'wymowa', 'przykład'], pl: [0], rows: [['pauza', '[ʃ]', 'os livros'], ['spółgłoska bezdźwięczna', '[ʃ]', 'os pais'], ['spółgłoska dźwięczna', '[ʒ]', 'os dias'], ['samogłoska', '[z]', 'os amigos']] } },
      { ex: [['os pais', '[uʃ ˈpajʃ] – rodzice'], ['os dias', '[uʒ ˈdiɐʃ] – dni'], ['os amigos', '[uz ɐˈmiɡuʃ] – przyjaciele']] },
      { h: 'Łączenie wyrazów' },
      'Portugalczycy nie robią przerw między słowami. Końcowe [ɨ] zwykle wypada przed samogłoską: *de água* brzmi jak „dagła”. Dwa [ɐ] zlewają się w jedno [a]: *uma amiga* [umaˈmiɡɐ].',
      { ex: [['um copo de água', 'szklanka wody (posłuchaj „dagła”)'], ['uma amiga', 'przyjaciółka (dwa „a” jako jedno)']] },
      { h: 'Jak czytać x' },
      'Litera *x* ma kilka wymów i często trzeba je po prostu zapamiętać.',
      { table: { head: ['wymowa', 'gdzie', 'przykłady'], pl: [1], rows: [['[ʃ]', 'na początku, po dwugłosce i en-', 'xadrez, peixe, enxame'], ['[z]', 'ex- przed samogłoską', 'exame, exemplo'], ['[s]', 'w kilku częstych słowach', 'próximo, máximo, trouxe'], ['[ks]', 'w słowach zapożyczonych', 'táxi, fixo, sexo'], ['[ʃ] po (i)', 'ex- przed spółgłoską', 'experiência, explicar']] } },
      { ex: [['táxi', '[ˈtaksi] – taksówka'], ['xadrez', '[ʃɐˈdɾeʃ] – szachy'], ['trouxe', '[ˈtɾosɨ] – przyniósł']] },
      { h: 'C, g i q' },
      { table: { head: ['pisownia', 'wymowa', 'przykład'], rows: [['ca, co, cu', '[k]', 'casa, copo'], ['ce, ci, ç', '[s]', 'cebola, cidade, maçã'], ['que, qui', '[k]', 'queijo, aqui'], ['qua', '[kw]', 'quando'], ['ga, go, gu', '[ɡ]', 'gato'], ['ge, gi', '[ʒ]', 'gelo, girafa'], ['gue, gui', '[ɡ]', 'guerra, guitarra'], ['gua', '[ɡw]', 'água']] } },
      'W kilku słowach *u* słychać mimo następnego *e* lub *i*: *tranquilo, frequente, linguiça, aguentar*. Przed reformą zaznaczano to w Brazylii znakiem *ü*.',
      { h: 'H i nieme litery' },
      '*H* na początku słowa jest nieme: *hora, homem, hoje*. Działa tylko w *ch, lh, nh*. Po reformie pisowni nie pisze się większości niemych *c* i *p*: *ação* (dawniej *acção*), *ótimo* (*óptimo*). Zostały tam, gdzie się je wymawia: *facto* [ˈfaktu].',
      { h: 'Otwarte czy zamknięte e i o' },
      'Bez znaku pisownia tego nie zdradza, ale są wskazówki.',
      { table: { head: ['raczej otwarte [ɛ], [ɔ]', 'raczej zamknięte [e], [o]'], pl: [], rows: [['-ela: janela', '-eza: beleza'], ['-ol: sol', '-oso: famoso'], ['-osa: famosa', '-or: professor'], ['l. mn. typu ovos', 'l. poj. typu ovo']] } },
      { h: 'Pary, które warto ćwiczyć' },
      'Jedna głoska zmienia znaczenie. Odsłuchaj każdą parę po kolei.',
      { ex: [['avô', '[ɐˈvo] – dziadek'], ['avó', '[ɐˈvɔ] – babcia'], ['caro', '[ˈkaɾu] – drogi'], ['carro', '[ˈkaʁu] – samochód'], ['vela', '[ˈvɛlɐ] – świeca'], ['velha', '[ˈvɛʎɐ] – stara'], ['pau', '[ˈpaw] – kij'], ['pão', '[ˈpɐ̃w̃] – chleb'], ['pode', '[ˈpɔdɨ] – może'], ['pôde', '[ˈpodɨ] – mógł'], ['mato', '[ˈmatu] – zarośla'], ['manto', '[ˈmɐ̃tu] – płaszcz, peleryna']] },
      { h: 'Rytm i melodia' },
      'Sylaby akcentowane są długie i wyraźne, a reszta ściśnięta. Dlatego Portugalczycy brzmią szybciej, niż mówią. W pytaniu „czy” głos wznosi się na końcu, a w pytaniu ze słowem pytającym zwykle opada.',
      { ex: [['Falas português.', 'Mówisz po portugalsku.'], ['Falas português?', 'Mówisz po portugalsku?'], ['Onde moras?', 'Gdzie mieszkasz?']] },
      { h: 'Portugalia i Brazylia' },
      { table: { head: ['cecha', 'Portugalia', 'Brazylia (typowo)'], pl: [0], rows: [['e na końcu: noite', '[ˈnojtɨ]', '[ˈnojtʃi]'], ['ti, di: tio, dia', '[ˈtiu], [ˈdiɐ]', '[ˈtʃiu], [ˈdʒiɐ]'], ['l na końcu: sal', '[ˈsaɫ]', '[ˈsaw]'], ['s na końcu: mês', '[ˈmeʃ]', '[ˈmes]'], ['a bez akcentu: batata', '[bɐˈtatɐ]', '[baˈtatɐ]']] } },
      { h: 'Najczęstsze błędy Polaków' },
      'Zmiękczanie przed „i”: *tio, dia, cinco* wymawiaj z twardym *t, d, s*. Wymawianie „m” i „n” po samogłosce nosowej: *bom* bez zamykania ust. Pełne „o” i „e” na końcu: *livro* to „liwru”.',
      'Stały akcent na przedostatniej sylabie: *falar, café, português* mają go na ostatniej. Ubezdźwięcznianie i zmiękczanie łatwo wyłapać, nagrywając się i porównując z odsłuchem.'
    ]
  }
];
