// Ćwiczenia do gramatyki A1, po 150 na temat. „@ id” to temat z grammar-a1.js.
// Rodzaje: w = wybór, p = wpisywanie, u = układanie zdania. Cyfra to stopień trudności, bez cyfry: w1, p2, u3.
// w | zdanie z ___ | odpowiedź | błędne odpowiedzi po przecinku | po polsku | wyjaśnienie
// p | zdanie z ___ | odpowiedź (warianty po „ / ”) | podpowiedź | po polsku | wyjaśnienie
// u | zdanie (warianty po „ / ”) | po polsku | wyjaśnienie | zbędne słowo (może go nie być)
// Postępy są zapisane według numeru ćwiczenia w temacie: nowe dopisuj na końcu tematu, nie zmieniaj kolejności.
window.EXERCISES_A1 = `
@ zaimki
w | ___ sou a Marta. | Eu | Tu, Ela, Nós | Jestem Marta. | *Sou* to forma dla *eu*.
w | ___ falas português? | Tu | Ele, Eu, Vocês | Mówisz po portugalsku? | Końcówka *-as* wskazuje na *tu*.
w | O Rui e a Ana são amigos. ___ moram no Porto. | Eles | Elas, Ele, Nós | Rui i Ana są przyjaciółmi. Mieszkają w Porto. | W grupie mieszanej wystarczy jeden mężczyzna, żeby użyć *eles*.
w | A Rita e a Sara estudam. ___ são irmãs. | Elas | Eles, Ela, Vocês | Rita i Sara się uczą. Są siostrami. | O samych kobietach mówi się *elas*.
w | Bom dia, dona Ana. ___ quer um café? | A senhora | Tu, O senhor, Você | Dzień dobry, pani Ano. Napije się pani kawy? | Do kobiety zwracasz się oficjalnie *a senhora*. *Você* bywa w Portugalii odbierane jako niegrzeczne.
p | O Paulo é médico. ___ trabalha no hospital. | Ele | on | Paulo jest lekarzem. Pracuje w szpitalu. | Jeden mężczyzna to *ele*.
p | Eu e o Pedro somos amigos. ___ jogamos futebol. | Nós | my | Ja i Pedro jesteśmy przyjaciółmi. Gramy w piłkę. | *Eu e o Pedro* to razem *nós*, stąd końcówka *-amos*.
p | Ana e Rui, ___ querem jantar? | vocês | wy | Ano i Rui, chcecie zjeść kolację? | Do kilku osób mówi się *vocês*, a czasownik ma formę jak przy *eles*.
u | o senhor fala inglês? | Czy mówi pan po angielsku? | *O senhor* łączy się z tą samą formą czasownika co *ele*.
u | eu sou polaco e ela é portuguesa / ela é portuguesa e eu sou polaco | Ja jestem Polakiem, a ona jest Portugalką. | Zaimki *eu* i *ela* są tu potrzebne, bo podkreślają różnicę.
w1 | O Rui é alto. ___ joga futebol. | Ele | Ela, Eles, Eu | Rui jest wysoki. On gra w piłkę nożną. | Jeden mężczyzna to *ele*.
w1 | A Eva é médica. ___ trabalha muito. | Ela | Ele, Elas, Tu | Eva jest lekarką. Ona dużo pracuje. | Jedna kobieta to *ela*.
w1 | Eu e tu somos amigos. ___ falamos muito. | Nós | Eles, Vocês, Eu | Ja i ty jesteśmy przyjaciółmi. Dużo rozmawiamy. | Forma na *-mos* zawsze oznacza *nós*.
w1 | O João e o Pedro são irmãos. ___ vivem em Braga. | Eles | Elas, Ele, Nós | João i Pedro są braćmi. Oni mieszkają w Bradze. | O mężczyznach i o grupie mieszanej mówi się *eles*.
w1 | A Maria e a Inês são primas. ___ estudam música. | Elas | Eles, Ela, Nós | Maria i Inês są kuzynkami. One studiują muzykę. | O samych kobietach mówi się *elas*.
w1 | Bom dia, senhor Costa. ___ quer um chá? | O senhor | A senhora, Tu, Vocês | Dzień dobry, panie Costa. Napije się pan herbaty? | Do mężczyzny zwracasz się oficjalnie *o senhor*.
w1 | Boa tarde, dona Rosa. ___ está bem? | A senhora | O senhor, Tu, Vocês | Dzień dobry, pani Roso. Czy dobrze się pani czuje? | Do kobiety zwracasz się oficjalnie *a senhora*.
w1 | A minha mãe está em casa. ___ faz o jantar. | Ela | Ele, Elas, Tu | Mama jest w domu. Ona robi kolację. | Jedna kobieta to *ela*.
w1 | O meu avô é velho. ___ tem noventa anos. | Ele | Ela, Eles, Eu | Mój dziadek jest stary. On ma dziewięćdziesiąt lat. | Jeden mężczyzna to *ele*.
w1 | Tenho duas irmãs. ___ são simpáticas. | Elas | Eles, Ela, Nós | Mam dwie siostry. One są miłe. | O samych kobietach mówi się *elas*.
w1 | Tenho dois irmãos. ___ são altos. | Eles | Elas, Ele, Nós | Mam dwóch braci. Oni są wysocy. | O mężczyznach i o grupie mieszanej mówi się *eles*.
w1 | O senhor e a senhora Silva são de Lisboa. ___ têm um café. | Eles | Elas, Ele, Nós | Państwo Silva są z Lizbony. Oni mają kawiarnię. | O mężczyznach i o grupie mieszanej mówi się *eles*.
w1 | A Ana fala inglês e o Rui fala francês. ___ também fala polaco. | Ela | Ele, Elas, Tu | Ana mówi po angielsku, a Rui po francusku. Ona mówi też po polsku. | Jedna kobieta to *ela*.
w1 | Eu bebo chá e o Pedro bebe café. ___ não gosta de chá. | Ele | Ela, Eles, Eu | Ja piję herbatę, a Pedro kawę. On nie lubi herbaty. | Jeden mężczyzna to *ele*.
w1 | Olá, Sara. ___ tens irmãos? | Tu | Eu, Ela, Vocês | Cześć, Saro. Czy ty masz rodzeństwo? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | Desculpe, senhor. ___ é o médico? | O senhor | A senhora, Tu, Vocês | Przepraszam pana. Czy pan jest lekarzem? | Do mężczyzny zwracasz się oficjalnie *o senhor*.
w1 | As raparigas estão na praia. ___ nadam no mar. | Elas | Eles, Ela, Nós | Dziewczyny są na plaży. One pływają w morzu. | O samych kobietach mówi się *elas*.
w1 | Os meus pais estão de férias. ___ estão em Faro. | Eles | Elas, Ele, Nós | Moi rodzice są na wakacjach. Oni są w Faro. | O mężczyznach i o grupie mieszanej mówi się *eles*.
w1 | A professora chama-se Rita. ___ é de Coimbra. | Ela | Ele, Elas, Tu | Nauczycielka ma na imię Rita. Ona jest z Coimbry. | Jedna kobieta to *ela*.
w1 | O bolo é para mim e ___ tens o gelado. | tu | eu, ela, vocês | Ciasto jest dla mnie, a ty masz lody. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | Marta e Tiago, ___ têm fome? | vocês | tu, nós, ela | Marto i Tiago, jesteście głodni? | Do kilku osób mówi się *vocês*, z formą jak przy *eles*.
w1 | ___ tenho um gato preto. | Eu | Tu, Ele, Nós | Ja mam czarnego kota. | Forma czasownika wskazuje na *eu*.
w1 | ___ moras perto da escola? | Tu | Eu, Ela, Vocês | Czy ty mieszkasz blisko szkoły? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ somos de Varsóvia. | Nós | Eles, Vocês, Eu | My jesteśmy z Warszawy. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ estudo português à noite. | Eu | Tu, Ele, Nós | Ja uczę się portugalskiego wieczorem. | Forma czasownika wskazuje na *eu*.
w1 | ___ comes muito pão. | Tu | Eu, Ela, Vocês | Ty jesz dużo chleba. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ bebemos água ao almoço. | Nós | Eles, Vocês, Eu | My pijemy wodę do obiadu. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ gosto de música portuguesa. | Eu | Tu, Ele, Nós | Ja lubię portugalską muzykę. | Forma czasownika wskazuje na *eu*.
w1 | ___ és o irmão da Ana? | Tu | Eu, Ela, Vocês | Czy ty jesteś bratem Any? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ temos uma casa no campo. | Nós | Eles, Vocês, Eu | My mamy dom na wsi. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ vou para casa a pé. | Eu | Tu, Ele, Nós | Ja idę do domu pieszo. | Forma czasownika wskazuje na *eu*.
w1 | ___ trabalhas num restaurante? | Tu | Eu, Ela, Vocês | Czy ty pracujesz w restauracji? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ vamos ao cinema hoje. | Nós | Eles, Vocês, Eu | My idziemy dziś do kina. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ não como carne. | Eu | Tu, Ele, Nós | Ja nie jem mięsa. | Forma czasownika wskazuje na *eu*.
w1 | ___ não falas francês. | Tu | Eu, Ela, Vocês | Ty nie mówisz po francusku. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ não temos carro. | Nós | Eles, Vocês, Eu | My nie mamy samochodu. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ acordo cedo todos os dias. | Eu | Tu, Ele, Nós | Ja codziennie budzę się wcześnie. | Forma czasownika wskazuje na *eu*.
w1 | Hoje ___ faço o jantar. | eu | tu, ele, nós | Dziś ja robię kolację. | Forma czasownika wskazuje na *eu*.
w1 | Amanhã ___ fazes o almoço. | tu | eu, ela, vocês | Jutro ty robisz obiad. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ moramos nesta rua. | Nós | Eles, Vocês, Eu | My mieszkamy na tej ulicy. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ sei nadar bem. | Eu | Tu, Ele, Nós | Ja dobrze umiem pływać. | Forma czasownika wskazuje na *eu*.
w1 | ___ sabes o nome dela? | Tu | Eu, Ela, Vocês | Czy ty wiesz, jak ona ma na imię? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ queremos uma mesa grande. | Nós | Eles, Vocês, Eu | My chcemy duży stół. | Forma na *-mos* zawsze oznacza *nós*.
w1 | ___ sou mais velho do que ela. | Eu | Tu, Ele, Nós | Ja jestem starszy od niej. | Forma czasownika wskazuje na *eu*.
w1 | ___ és mais alto do que eu. | Tu | Eu, Ela, Vocês | Ty jesteś wyższy ode mnie. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
w1 | ___ compramos fruta no mercado. | Nós | Eles, Vocês, Eu | My kupujemy owoce na targu. | Forma na *-mos* zawsze oznacza *nós*.
p2 | O Rui é alto. ___ joga futebol. | Ele | on | Rui jest wysoki. On gra w piłkę nożną. | Jeden mężczyzna to *ele*.
p2 | A Eva é médica. ___ trabalha muito. | Ela | ona | Eva jest lekarką. Ona dużo pracuje. | Jedna kobieta to *ela*.
p2 | Eu e tu somos amigos. ___ falamos muito. | Nós | my | Ja i ty jesteśmy przyjaciółmi. Dużo rozmawiamy. | Forma na *-mos* zawsze oznacza *nós*.
p2 | O João e o Pedro são irmãos. ___ vivem em Braga. | Eles | oni | João i Pedro są braćmi. Oni mieszkają w Bradze. | O mężczyznach i o grupie mieszanej mówi się *eles*.
p2 | A Maria e a Inês são primas. ___ estudam música. | Elas | one | Maria i Inês są kuzynkami. One studiują muzykę. | O samych kobietach mówi się *elas*.
p2 | Bom dia, senhor Costa. ___ quer um chá? | O senhor | pan | Dzień dobry, panie Costa. Napije się pan herbaty? | Do mężczyzny zwracasz się oficjalnie *o senhor*.
p2 | Boa tarde, dona Rosa. ___ está bem? | A senhora | pani | Dzień dobry, pani Roso. Czy dobrze się pani czuje? | Do kobiety zwracasz się oficjalnie *a senhora*.
p2 | A minha mãe está em casa. ___ faz o jantar. | Ela | ona | Mama jest w domu. Ona robi kolację. | Jedna kobieta to *ela*.
p2 | O meu avô é velho. ___ tem noventa anos. | Ele | on | Mój dziadek jest stary. On ma dziewięćdziesiąt lat. | Jeden mężczyzna to *ele*.
p2 | Tenho duas irmãs. ___ são simpáticas. | Elas | one | Mam dwie siostry. One są miłe. | O samych kobietach mówi się *elas*.
p2 | Tenho dois irmãos. ___ são altos. | Eles | oni | Mam dwóch braci. Oni są wysocy. | O mężczyznach i o grupie mieszanej mówi się *eles*.
p2 | O senhor e a senhora Silva são de Lisboa. ___ têm um café. | Eles | oni | Państwo Silva są z Lizbony. Oni mają kawiarnię. | O mężczyznach i o grupie mieszanej mówi się *eles*.
p2 | A Ana fala inglês e o Rui fala francês. ___ também fala polaco. | Ela | ona | Ana mówi po angielsku, a Rui po francusku. Ona mówi też po polsku. | Jedna kobieta to *ela*.
p2 | Eu bebo chá e o Pedro bebe café. ___ não gosta de chá. | Ele | on | Ja piję herbatę, a Pedro kawę. On nie lubi herbaty. | Jeden mężczyzna to *ele*.
p2 | Olá, Sara. ___ tens irmãos? | Tu | ty | Cześć, Saro. Czy ty masz rodzeństwo? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | Desculpe, senhor. ___ é o médico? | O senhor | pan | Przepraszam pana. Czy pan jest lekarzem? | Do mężczyzny zwracasz się oficjalnie *o senhor*.
p2 | As raparigas estão na praia. ___ nadam no mar. | Elas | one | Dziewczyny są na plaży. One pływają w morzu. | O samych kobietach mówi się *elas*.
p2 | Os meus pais estão de férias. ___ estão em Faro. | Eles | oni | Moi rodzice są na wakacjach. Oni są w Faro. | O mężczyznach i o grupie mieszanej mówi się *eles*.
p2 | A professora chama-se Rita. ___ é de Coimbra. | Ela | ona | Nauczycielka ma na imię Rita. Ona jest z Coimbry. | Jedna kobieta to *ela*.
p2 | O bolo é para mim e ___ tens o gelado. | tu | ty | Ciasto jest dla mnie, a ty masz lody. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | Marta e Tiago, ___ têm fome? | vocês | wy | Marto i Tiago, jesteście głodni? | Do kilku osób mówi się *vocês*, z formą jak przy *eles*.
p2 | ___ tenho um gato preto. | Eu | ja | Ja mam czarnego kota. | Forma czasownika wskazuje na *eu*.
p2 | ___ e a Rita somos colegas. | Eu | ja | Ja i Rita jesteśmy koleżankami. | Forma czasownika wskazuje na *eu*.
p2 | ___ cantas muito bem. | Tu | ty | Ty bardzo dobrze śpiewasz. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ abrimos a loja às nove. | Nós | my | My otwieramy sklep o dziewiątej. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ escrevo uma carta à minha avó. | Eu | ja | Ja piszę list do babci. | Forma czasownika wskazuje na *eu*.
p2 | ___ lês o jornal de manhã? | Tu | ty | Czy ty czytasz rano gazetę? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ partimos amanhã de comboio. | Nós | my | My wyjeżdżamy jutro pociągiem. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ vejo televisão e *tu* lês. | Eu | ja | Ja oglądam telewizję, a ty czytasz. | Forma czasownika wskazuje na *eu*.
p2 | ___ dormes oito horas por noite. | Tu | ty | Ty śpisz osiem godzin na dobę. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ estamos cansados mas felizes. | Nós | my | My jesteśmy zmęczeni, ale szczęśliwi. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ conheço bem esta cidade. | Eu | ja | Ja dobrze znam to miasto. | Forma czasownika wskazuje na *eu*.
p2 | ___ chegas sempre tarde ao trabalho. | Tu | ty | Ty zawsze spóźniasz się do pracy. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ jantamos em casa hoje. | Nós | my | My jemy dziś kolację w domu. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ prefiro o vinho branco. | Eu | ja | Ja wolę białe wino. | Forma czasownika wskazuje na *eu*.
p2 | ___ queres mais uma cerveja? | Tu | ty | Czy ty chcesz jeszcze jedno piwo? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ esperamos por ti no café. | Nós | my | My czekamy na ciebie w kawiarni. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ estou à espera do autocarro. | Eu | ja | Ja czekam na autobus. | Forma czasownika wskazuje na *eu*.
p2 | ___ tens tempo para um café? | Tu | ty | Czy ty masz czas na kawę? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ gostamos muito de Portugal. | Nós | my | My bardzo lubimy Portugalię. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ ponho as chaves na mesa. | Eu | ja | Ja kładę klucze na stole. | Forma czasownika wskazuje na *eu*.
p2 | ___ estás em casa do Pedro? | Tu | ty | Czy ty jesteś u Pedra? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ vivemos aqui há dez anos. | Nós | my | My mieszkamy tu od dziesięciu lat. | Forma na *-mos* zawsze oznacza *nós*.
p2 | ___ tenho de ir ao banco. | Eu | ja | Ja muszę iść do banku. | Forma czasownika wskazuje na *eu*.
p2 | ___ podes abrir a janela? | Tu | ty | Czy ty możesz otworzyć okno? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*.
p2 | ___ voltamos para casa às seis. | Nós | my | My wracamy do domu o szóstej. | Forma na *-mos* zawsze oznacza *nós*.
u3 | tu moras perto da escola? | Czy ty mieszkasz blisko szkoły? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós somos de Varsóvia | My jesteśmy z Warszawy. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu estudo português à noite / à noite eu estudo português | Ja uczę się portugalskiego wieczorem. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu comes muito pão | Ty jesz dużo chleba. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós bebemos água ao almoço / ao almoço nós bebemos água | My pijemy wodę do obiadu. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu gosto de música portuguesa | Ja lubię portugalską muzykę. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu és o irmão da Ana? | Czy ty jesteś bratem Any? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós temos uma casa no campo / no campo nós temos uma casa | My mamy dom na wsi. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu vou para casa a pé | Ja idę do domu pieszo. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu trabalhas num restaurante? / num restaurante tu trabalhas? | Czy ty pracujesz w restauracji? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós vamos ao cinema hoje / hoje nós vamos ao cinema / ao cinema hoje nós vamos | My idziemy dziś do kina. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu não como carne | Ja nie jem mięsa. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu não falas francês | Ty nie mówisz po francusku. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós não temos carro | My nie mamy samochodu. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu acordo cedo todos os dias / todos os dias eu acordo cedo | Ja codziennie budzę się wcześnie. | Forma czasownika wskazuje na *eu*. | ele
u3 | hoje eu faço o jantar / eu faço o jantar hoje | Dziś ja robię kolację. | Forma czasownika wskazuje na *eu*. | ele
u3 | amanhã tu fazes o almoço / tu fazes o almoço amanhã | Jutro ty robisz obiad. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós moramos nesta rua / nesta rua nós moramos | My mieszkamy na tej ulicy. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu sei nadar bem | Ja dobrze umiem pływać. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu sabes o nome dela? | Czy ty wiesz, jak ona ma na imię? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós queremos uma mesa grande | My chcemy duży stół. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu sou mais velho do que ela | Ja jestem starszy od niej. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu és mais alto do que eu | Ty jesteś wyższy ode mnie. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós compramos fruta no mercado / no mercado nós compramos fruta | My kupujemy owoce na targu. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu e a Rita somos colegas | Ja i Rita jesteśmy koleżankami. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu cantas muito bem | Ty bardzo dobrze śpiewasz. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós abrimos a loja às nove / às nove nós abrimos a loja | My otwieramy sklep o dziewiątej. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu escrevo uma carta à minha avó / à minha avó eu escrevo uma carta | Ja piszę list do babci. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu lês o jornal de manhã? / de manhã tu lês o jornal? | Czy ty czytasz rano gazetę? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós partimos amanhã de comboio | My wyjeżdżamy jutro pociągiem. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu vejo televisão e tu lês | Ja oglądam telewizję, a ty czytasz. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu dormes oito horas por noite | Ty śpisz osiem godzin na dobę. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós estamos cansados mas felizes | My jesteśmy zmęczeni, ale szczęśliwi. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu conheço bem esta cidade | Ja dobrze znam to miasto. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu chegas sempre tarde ao trabalho / ao trabalho tu chegas sempre tarde | Ty zawsze spóźniasz się do pracy. | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós jantamos em casa hoje / hoje nós jantamos em casa / em casa hoje nós jantamos | My jemy dziś kolację w domu. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu prefiro o vinho branco | Ja wolę białe wino. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu queres mais uma cerveja? | Czy ty chcesz jeszcze jedno piwo? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós esperamos por ti no café / no café nós esperamos por ti | My czekamy na ciebie w kawiarni. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu estou à espera do autocarro / à espera do autocarro eu estou | Ja czekam na autobus. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu tens tempo para um café? | Czy ty masz czas na kawę? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós gostamos muito de Portugal | My bardzo lubimy Portugalię. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu ponho as chaves na mesa / na mesa eu ponho as chaves | Ja kładę klucze na stole. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu estás em casa do Pedro? / em casa do Pedro tu estás? | Czy ty jesteś u Pedra? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós vivemos aqui há dez anos | My mieszkamy tu od dziesięciu lat. | Forma na *-mos* zawsze oznacza *nós*. | eles
u3 | eu tenho de ir ao banco / ao banco eu tenho de ir | Ja muszę iść do banku. | Forma czasownika wskazuje na *eu*. | ele
u3 | tu podes abrir a janela? | Czy ty możesz otworzyć okno? | Do jednej bliskiej osoby mówi się *tu*, a czasownik kończy się na *-s*. | ela
u3 | nós voltamos para casa às seis / às seis nós voltamos para casa | My wracamy do domu o szóstej. | Forma na *-mos* zawsze oznacza *nós*. | eles
@ ser
w | Eu ___ polaco. | sou | é, és, estou | Jestem Polakiem. | Narodowość to cecha stała, więc *ser*. Dla *eu* forma to *sou*.
w | Tu ___ de Lisboa? | és | é, sou, são | Jesteś z Lizbony? | Forma dla *tu* to *és*.
w | A casa ___ grande. | é | és, são, sou | Dom jest duży. | *A casa* to „ona”, więc *é*.
w | Os meus pais ___ professores. | são | somos, é, és | Moi rodzice są nauczycielami. | *Os meus pais* to „oni”, więc *são*.
p | Nós ___ da Polónia. | somos | ser | Jesteśmy z Polski. | Forma dla *nós* to *somos*.
p | Vocês ___ irmãos? | são | ser | Jesteście rodzeństwem? | *Vocês* łączy się z formą *são*.
p | Eu e a Ana ___ colegas. | somos | ser | Ja i Ana jesteśmy koleżankami. | *Eu e a Ana* to „my”, więc *somos*.
p | O vinho ___ português. | é | ser | Wino jest portugalskie. | *É* ma akcent, bo samo *e* znaczy „i”.
u | a minha irmã é médica | Moja siostra jest lekarką. | Przed nazwą zawodu nie ma rodzajnika.
u | nós não somos de Lisboa | My nie jesteśmy z Lizbony. | *Não* stoi tuż przed czasownikiem.
w1 | ___ a Joana. | Sou | Somos, És, São | Jestem Joana. | *Ser* w formie *eu* to *sou*.
w1 | Ele ___ polaco. | é | são, somos, sou | On jest Polakiem. | *Ser* w formie *ele / ela* to *é*.
w1 | Nós ___ irmãos. | somos | são, sou, és | Jesteśmy rodzeństwem. | *Ser* w formie *nós* to *somos*.
w1 | Eles ___ portugueses. | são | somos, sou, és | Oni są Portugalczykami. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | Eu ___ estudante. | sou | és, é, são | Jestem studentem. | *Ser* w formie *eu* to *sou*.
w1 | Ela ___ alta. | é | são, somos, és | Ona jest wysoka. | *Ser* w formie *ele / ela* to *é*.
w1 | Vocês ___ amigos? | são | sou, é, és | Jesteście przyjaciółmi? | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | Tu ___ simpático. | és | sou, são, é | Jesteś miły. | *Ser* w formie *tu* to *és*.
w1 | Quem ___ tu? | és | sou, somos, é | Kim jesteś? | *Ser* w formie *tu* to *és*.
w1 | Quem ___ eles? | são | somos, sou, é | Kim oni są? | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | De onde ___? | és | somos, sou, é | Skąd jesteś? | *Ser* w formie *tu* to *és*.
w1 | ___ três. | Somos | São, És, Sou | Jest nas troje. | *Ser* w formie *nós* to *somos*.
w1 | Hoje ___ sábado. | é | somos, és, sou | Dziś jest sobota. | *Ser* w formie *ele / ela* to *é*.
w1 | Lisboa ___ bonita. | é | és, somos, sou | Lizbona jest piękna. | *Ser* w formie *ele / ela* to *é*.
w1 | Tu ___ o Miguel? | és | são, somos, é | Czy ty jesteś Miguel? | *Ser* w formie *tu* to *és*.
w1 | O livro ___ interessante. | é | são, sou, és | Książka jest interesująca. | *Ser* w formie *ele / ela* to *é*.
w1 | As casas ___ brancas. | são | é, somos, és | Domy są białe. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | Eu não ___ médico. | sou | são, somos, é | Nie jestem lekarzem. | *Ser* w formie *eu* to *sou*.
w1 | O que ___ isto? | é | somos, és, sou | Co to jest? | *Ser* w formie *ele / ela* to *é*.
w1 | De onde ___ vocês? | são | é, és, sou | Skąd jesteście? | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | A sopa ___ boa. | é | somos, sou, és | Zupa jest dobra. | *Ser* w formie *ele / ela* to *é*.
w1 | Os gatos ___ pretos. | são | é, és, sou | Koty są czarne. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | Eu ___ de uma cidade pequena. | sou | são, és, é | Jestem z małego miasta. | *Ser* w formie *eu* to *sou*.
w1 | Tu ___ o meu melhor amigo. | és | são, é, somos | Jesteś moim najlepszym przyjacielem. | *Ser* w formie *tu* to *és*.
w1 | O Rui ___ o irmão da Marta. | é | são, sou, és | Rui jest bratem Marty. | *Ser* w formie *ele / ela* to *é*.
w1 | Nós não ___ ricos. | somos | és, é, são | Nie jesteśmy bogaci. | *Ser* w formie *nós* to *somos*.
w1 | Os sapatos ___ muito caros. | são | sou, és, somos | Buty są bardzo drogie. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | A minha rua ___ muito calma. | é | sou, és, são | Moja ulica jest bardzo spokojna. | *Ser* w formie *ele / ela* to *é*.
w1 | Eu e a Eva ___ primas. | somos | são, és, sou | Ja i Eva jesteśmy kuzynkami. | *Ser* w formie *nós* to *somos*.
w1 | Tu e a Ana ___ colegas? | são | é, sou, és | Czy ty i Ana jesteście koleżankami? | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | O meu carro ___ azul e velho. | é | são, sou, somos | Mój samochód jest niebieski i stary. | *Ser* w formie *ele / ela* to *é*.
w1 | Eles não ___ meus vizinhos. | são | sou, somos, é | Oni nie są moimi sąsiadami. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | A senhora ___ a professora de inglês? | é | és, sou, são | Czy pani jest nauczycielką angielskiego? | *Ser* w formie *ele / ela* to *é*.
w1 | O jantar ___ às oito. | é | és, sou, somos | Kolacja jest o ósmej. | *Ser* w formie *ele / ela* to *é*.
w1 | Esta mala ___ da minha mãe. | é | são, és, sou | Ta walizka należy do mojej mamy. | *Ser* w formie *ele / ela* to *é*.
w1 | As laranjas ___ do Algarve. | são | és, sou, somos | Pomarańcze są z Algarve. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | Eu ___ o mais novo da família. | sou | é, somos, são | Jestem najmłodszy w rodzinie. | *Ser* w formie *eu* to *sou*.
w1 | Nós ___ cinco em casa. | somos | são, é, és | W domu jest nas pięcioro. | *Ser* w formie *nós* to *somos*.
w1 | O teu pai ___ engenheiro? | é | és, sou, somos | Czy twój tata jest inżynierem? | *Ser* w formie *ele / ela* to *é*.
w1 | Os meus avós ___ do Porto. | são | és, somos, é | Moi dziadkowie są z Porto. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | Amanhã ___ feriado em Portugal. | é | são, somos, és | Jutro jest w Portugalii święto. | *Ser* w formie *ele / ela* to *é*.
w1 | Tu não ___ de cá? | és | são, é, somos | Nie jesteś stąd? | *Ser* w formie *tu* to *és*.
w1 | Estas flores ___ para a avó. | são | somos, és, sou | Te kwiaty są dla babci. | *Ser* w formie *eles / elas / vocês* to *são*.
w1 | A mesa ___ de madeira. | é | somos, são, és | Stół jest z drewna. | *Ser* w formie *ele / ela* to *é*.
w1 | Eu já não ___ uma criança. | sou | és, é, somos | Nie jestem już dzieckiem. | *Ser* w formie *eu* to *sou*.
w1 | Vocês ___ muito simpáticos. | são | sou, és, somos | Jesteście bardzo mili. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | ___ a Joana. | Sou | ser | Jestem Joana. | *Ser* w formie *eu* to *sou*.
p2 | Ele ___ polaco. | é | ser | On jest Polakiem. | *Ser* w formie *ele / ela* to *é*.
p2 | Nós ___ irmãos. | somos | ser | Jesteśmy rodzeństwem. | *Ser* w formie *nós* to *somos*.
p2 | Eles ___ portugueses. | são | ser | Oni są Portugalczykami. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Eu ___ estudante. | sou | ser | Jestem studentem. | *Ser* w formie *eu* to *sou*.
p2 | Ela ___ alta. | é | ser | Ona jest wysoka. | *Ser* w formie *ele / ela* to *é*.
p2 | Vocês ___ amigos? | são | ser | Jesteście przyjaciółmi? | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Tu ___ simpático. | és | ser | Jesteś miły. | *Ser* w formie *tu* to *és*.
p2 | Quem ___ tu? | és | ser | Kim jesteś? | *Ser* w formie *tu* to *és*.
p2 | Quem ___ eles? | são | ser | Kim oni są? | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | De onde ___? | és | ser | Skąd jesteś? | *Ser* w formie *tu* to *és*.
p2 | ___ três. | Somos | ser | Jest nas troje. | *Ser* w formie *nós* to *somos*.
p2 | Hoje ___ sábado. | é | ser | Dziś jest sobota. | *Ser* w formie *ele / ela* to *é*.
p2 | Lisboa ___ bonita. | é | ser | Lizbona jest piękna. | *Ser* w formie *ele / ela* to *é*.
p2 | Tu ___ o Miguel? | és | ser | Czy ty jesteś Miguel? | *Ser* w formie *tu* to *és*.
p2 | O livro ___ interessante. | é | ser | Książka jest interesująca. | *Ser* w formie *ele / ela* to *é*.
p2 | As casas ___ brancas. | são | ser | Domy są białe. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Eu não ___ médico. | sou | ser | Nie jestem lekarzem. | *Ser* w formie *eu* to *sou*.
p2 | O que ___ isto? | é | ser | Co to jest? | *Ser* w formie *ele / ela* to *é*.
p2 | De onde ___ vocês? | são | ser | Skąd jesteście? | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | A sopa ___ boa. | é | ser | Zupa jest dobra. | *Ser* w formie *ele / ela* to *é*.
p2 | Os gatos ___ pretos. | são | ser | Koty są czarne. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | O filme ___ às nove e meia. | é | ser | Film jest o wpół do dziesiątej. | *Ser* w formie *ele / ela* to *é*.
p2 | Nós ___ os novos vizinhos. | somos | ser | Jesteśmy nowymi sąsiadami. | *Ser* w formie *nós* to *somos*.
p2 | As aulas ___ de manhã. | são | ser | Lekcje są rano. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Tu ___ mais alto do que o Pedro. | és | ser | Jesteś wyższy od Pedra. | *Ser* w formie *tu* to *és*.
p2 | O português não ___ difícil. | é | ser | Portugalski nie jest trudny. | *Ser* w formie *ele / ela* to *é*.
p2 | Eu ___ casado e tenho dois filhos. | sou | ser | Jestem żonaty i mam dwoje dzieci. | *Ser* w formie *eu* to *sou*.
p2 | Os olhos dela ___ verdes. | são | ser | Jej oczy są zielone. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Qual ___ o teu número de telefone? | é | ser | Jaki jest twój numer telefonu? | *Ser* w formie *ele / ela* to *é*.
p2 | Quais ___ os teus livros? | são | ser | Które książki są twoje? | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | A festa ___ em casa da Ana. | é | ser | Przyjęcie jest w domu Any. | *Ser* w formie *ele / ela* to *é*.
p2 | Nós ___ todos do mesmo país. | somos | ser | Wszyscy jesteśmy z tego samego kraju. | *Ser* w formie *nós* to *somos*.
p2 | As crianças ___ muito divertidas. | são | ser | Dzieci są bardzo zabawne. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Eu ___ cozinheiro num hotel. | sou | ser | Jestem kucharzem w hotelu. | *Ser* w formie *eu* to *sou*.
p2 | Tu ___ casada ou solteira? | és | ser | Jesteś zamężna czy niezamężna? | *Ser* w formie *tu* to *és*.
p2 | O café português ___ muito forte. | é | ser | Portugalska kawa jest bardzo mocna. | *Ser* w formie *ele / ela* to *é*.
p2 | Estes sapatos não ___ meus. | são | ser | Te buty nie są moje. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | A praia ___ perto do hotel. | é | ser | Plaża jest blisko hotelu. | *Ser* w formie *ele / ela* to *é*.
p2 | Eu e o meu marido ___ polacos. | somos | ser | Ja i mój mąż jesteśmy Polakami. | *Ser* w formie *nós* to *somos*.
p2 | Tu ___ sempre o primeiro. | és | ser | Zawsze jesteś pierwszy. | *Ser* w formie *tu* to *és*.
p2 | Os bilhetes ___ muito baratos. | são | ser | Bilety są bardzo tanie. | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | A primavera ___ a minha estação preferida. | é | ser | Wiosna to moja ulubiona pora roku. | *Ser* w formie *ele / ela* to *é*.
p2 | Eu não ___ rico mas sou feliz. | sou | ser | Nie jestem bogaty, ale jestem szczęśliwy. | *Ser* w formie *eu* to *sou*.
p2 | Vocês ___ irmãos ou primos? | são | ser | Jesteście rodzeństwem czy kuzynami? | *Ser* w formie *eles / elas / vocês* to *são*.
p2 | Nós ___ bons amigos há muitos anos. | somos | ser | Od wielu lat jesteśmy dobrymi przyjaciółmi. | *Ser* w formie *nós* to *somos*.
u3 | eu sou de uma cidade pequena | Jestem z małego miasta. | *Ser* w formie *eu* to *sou*. | são
u3 | tu és o meu melhor amigo | Jesteś moim najlepszym przyjacielem. | *Ser* w formie *tu* to *és*. | são
u3 | o Rui é o irmão da Marta | Rui jest bratem Marty. | *Ser* w formie *ele / ela* to *é*. | são
u3 | nós não somos ricos | Nie jesteśmy bogaci. | *Ser* w formie *nós* to *somos*. | são
u3 | os sapatos são muito caros | Buty są bardzo drogie. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | a minha rua é muito calma | Moja ulica jest bardzo spokojna. | *Ser* w formie *ele / ela* to *é*. | sou
u3 | eu e a Eva somos primas | Ja i Eva jesteśmy kuzynkami. | *Ser* w formie *nós* to *somos*. | são
u3 | tu e a Ana são colegas? | Czy ty i Ana jesteście koleżankami? | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | o meu carro é azul e velho | Mój samochód jest niebieski i stary. | *Ser* w formie *ele / ela* to *é*. | são
u3 | eles não são meus vizinhos | Oni nie są moimi sąsiadami. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | a senhora é a professora de inglês? | Czy pani jest nauczycielką angielskiego? | *Ser* w formie *ele / ela* to *é*. | sou
u3 | o jantar é às oito / às oito o jantar é | Kolacja jest o ósmej. | *Ser* w formie *ele / ela* to *é*. | sou
u3 | esta mala é da minha mãe | Ta walizka należy do mojej mamy. | *Ser* w formie *ele / ela* to *é*. | são
u3 | as laranjas são do Algarve | Pomarańcze są z Algarve. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | eu sou o mais novo da família | Jestem najmłodszy w rodzinie. | *Ser* w formie *eu* to *sou*. | somos
u3 | nós somos cinco em casa / em casa nós somos cinco / nós somos em casa cinco | W domu jest nas pięcioro. | *Ser* w formie *nós* to *somos*. | são
u3 | o teu pai é engenheiro? | Czy twój tata jest inżynierem? | *Ser* w formie *ele / ela* to *é*. | sou
u3 | os meus avós são do Porto | Moi dziadkowie są z Porto. | *Ser* w formie *eles / elas / vocês* to *são*. | somos
u3 | amanhã é feriado em Portugal / é feriado em Portugal amanhã / é amanhã feriado em Portugal / em Portugal amanhã é feriado | Jutro jest w Portugalii święto. | *Ser* w formie *ele / ela* to *é*. | são
u3 | tu não és de cá? | Nie jesteś stąd? | *Ser* w formie *tu* to *és*. | são
u3 | estas flores são para a avó | Te kwiaty są dla babci. | *Ser* w formie *eles / elas / vocês* to *são*. | somos
u3 | a mesa é de madeira | Stół jest z drewna. | *Ser* w formie *ele / ela* to *é*. | somos
u3 | eu já não sou uma criança | Nie jestem już dzieckiem. | *Ser* w formie *eu* to *sou*. | somos
u3 | vocês são muito simpáticos | Jesteście bardzo mili. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | o filme é às nove e meia / às nove e meia o filme é | Film jest o wpół do dziesiątej. | *Ser* w formie *ele / ela* to *é*. | são
u3 | nós somos os novos vizinhos | Jesteśmy nowymi sąsiadami. | *Ser* w formie *nós* to *somos*. | sou
u3 | as aulas são de manhã / de manhã as aulas são | Lekcje są rano. | *Ser* w formie *eles / elas / vocês* to *são*. | somos
u3 | tu és mais alto do que o Pedro | Jesteś wyższy od Pedra. | *Ser* w formie *tu* to *és*. | sou
u3 | o português não é difícil | Portugalski nie jest trudny. | *Ser* w formie *ele / ela* to *é*. | são
u3 | eu sou casado e tenho dois filhos | Jestem żonaty i mam dwoje dzieci. | *Ser* w formie *eu* to *sou*. | somos
u3 | os olhos dela são verdes | Jej oczy są zielone. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | qual é o teu número de telefone? | Jaki jest twój numer telefonu? | *Ser* w formie *ele / ela* to *é*. | somos
u3 | quais são os teus livros? | Które książki są twoje? | *Ser* w formie *eles / elas / vocês* to *são*. | somos
u3 | a festa é em casa da Ana / em casa da Ana a festa é | Przyjęcie jest w domu Any. | *Ser* w formie *ele / ela* to *é*. | somos
u3 | nós somos todos do mesmo país | Wszyscy jesteśmy z tego samego kraju. | *Ser* w formie *nós* to *somos*. | são
u3 | as crianças são muito divertidas | Dzieci są bardzo zabawne. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | eu sou cozinheiro num hotel / num hotel eu sou cozinheiro | Jestem kucharzem w hotelu. | *Ser* w formie *eu* to *sou*. | são
u3 | tu és casada ou solteira? | Jesteś zamężna czy niezamężna? | *Ser* w formie *tu* to *és*. | sou
u3 | o café português é muito forte | Portugalska kawa jest bardzo mocna. | *Ser* w formie *ele / ela* to *é*. | sou
u3 | estes sapatos não são meus | Te buty nie są moje. | *Ser* w formie *eles / elas / vocês* to *são*. | somos
u3 | a praia é perto do hotel | Plaża jest blisko hotelu. | *Ser* w formie *ele / ela* to *é*. | sou
u3 | eu e o meu marido somos polacos | Ja i mój mąż jesteśmy Polakami. | *Ser* w formie *nós* to *somos*. | sou
u3 | tu és sempre o primeiro | Zawsze jesteś pierwszy. | *Ser* w formie *tu* to *és*. | sou
u3 | os bilhetes são muito baratos | Bilety są bardzo tanie. | *Ser* w formie *eles / elas / vocês* to *são*. | sou
u3 | a primavera é a minha estação preferida | Wiosna to moja ulubiona pora roku. | *Ser* w formie *ele / ela* to *é*. | são
u3 | eu não sou rico mas sou feliz | Nie jestem bogaty, ale jestem szczęśliwy. | *Ser* w formie *eu* to *sou*. | somos
u3 | vocês são irmãos ou primos? | Jesteście rodzeństwem czy kuzynami? | *Ser* w formie *eles / elas / vocês* to *são*. | somos
u3 | nós somos bons amigos há muitos anos | Od wielu lat jesteśmy dobrymi przyjaciółmi. | *Ser* w formie *nós* to *somos*. | sou
@ rodzajniki
w | ___ livro é interessante. | O | A, Os, Uma | Książka jest ciekawa. | *Livro* jest męskie: *o livro*.
w | Moro numa cidade. ___ cidade é pequena. | A | O, As, Um | Mieszkam w mieście. Miasto jest małe. | Słowa na *-dade* są żeńskie, a o znanej już rzeczy mówisz z *a*.
w | Tenho ___ problema. | um | uma, a, uns | Mam problem. | *Problema* kończy się na *-a*, ale jest męskie.
w | ___ mão está fria. | A | O, Um, Os | Ręka jest zimna. | *Mão* kończy się na *-o*, ale jest żeńskie: *a mão*.
w | ___ leite está no frigorífico. | O | A, As, Uma | Mleko jest w lodówce. | Po portugalsku mleko jest męskie: *o leite*.
p | Queria ___ água, por favor. | uma | jedną, jakąś | Poproszę wodę. | *Água* jest żeńskie, więc *uma*.
p | ___ mapa está na mesa. | O | rodzajnik określony | Mapa jest na stole. | *Mapa* jest męskie, choć kończy się na *-a*.
p | ___ casas são brancas. | As | rodzajnik określony | Domy są białe. | Żeński rodzajnik w liczbie mnogiej to *as*.
u | tenho um gato e uma gata / tenho uma gata e um gato | Mam kota i kotkę. | *Um* dla męskiego, *uma* dla żeńskiego.
u | a estação fica longe | Dworzec jest daleko. | Słowa na *-ção* są żeńskie.
w1 | Tenho ___ cão. | um | uma, uns, a | Mam psa. | *Cão* jest męskie, więc *um*.
w1 | Quero ___ maçã. | uma | um, umas, o | Chcę jabłko. | *Maçã* jest żeńskie, więc *uma*.
w1 | ___ meninos brincam. | Os | As, O, A | Chłopcy się bawią. | *Meninos* jest męskie i stoi w liczbie mnogiej, więc *os*.
w1 | ___ meninas cantam. | As | Os, A, O | Dziewczynki śpiewają. | *Meninas* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
w1 | Compro ___ bolo. | um | uma, uns, a | Kupuję ciasto. | *Bolo* jest męskie, więc *um*.
w1 | ___ gato é preto. | O | A, Os, Uma | Kot jest czarny. | *Gato* jest męskie, więc *o*.
w1 | ___ porta está aberta. | A | O, As, Um | Drzwi są otwarte. | *Porta* jest żeńskie, więc *a*.
w1 | ___ livros são novos. | Os | As, O, A | Książki są nowe. | *Livros* jest męskie i stoi w liczbie mnogiej, więc *os*.
w1 | ___ cadeiras são velhas. | As | Os, A, O | Krzesła są stare. | *Cadeiras* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
w1 | ___ carro é azul. | O | A, Os, Uma | Samochód jest niebieski. | *Carro* jest męskie, więc *o*.
w1 | ___ sopa está quente. | A | O, As, Um | Zupa jest gorąca. | *Sopa* jest żeńskie, więc *a*.
w1 | ___ dia está bonito. | O | A, Os, Uma | Dzień jest ładny. | *Dia* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie.
w1 | ___ noite está fria. | A | O, As, Um | Noc jest zimna. | *Noite* jest żeńskie, więc *a*.
w1 | Ela tem ___ filha. | uma | um, umas, o | Ona ma córkę. | *Filha* jest żeńskie, więc *uma*.
w1 | ___ sol é amarelo. | O | A, Os, Uma | Słońce jest żółte. | *Sol* jest męskie, więc *o*.
w1 | ___ lua é branca. | A | O, As, Um | Księżyc jest biały. | *Lua* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ chá está frio. | O | A, Os, Uma | Herbata jest zimna. | *Chá* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ viagem é longa. | A | O, As, Um | Podróż jest długa. | *Viagem* jest żeńskie, więc *a*.
w1 | ___ peixe é fresco. | O | A, Os, Uma | Ryba jest świeża. | *Peixe* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ carne é cara. | A | O, As, Um | Mięso jest drogie. | *Carne* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ sal está aqui. | O | A, Os, Uma | Sól jest tutaj. | *Sal* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ chaves estão ali. | As | Os, A, O | Klucze są tam. | *Chaves* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
w1 | Há ___ café nesta rua. | um | uma, uns, a | Na tej ulicy jest kawiarnia. | *Café* jest męskie, więc *um*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | Queria ___ mesa para dois. | uma | um, umas, o | Poproszę stolik dla dwóch osób. | *Mesa* jest żeńskie, więc *uma*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ problema é o dinheiro. | O | A, Os, Uma | Problemem są pieniądze. | *Problema* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie.
w1 | ___ mão dele é grande. | A | O, As, Um | Jego dłoń jest duża. | *Mão* jest żeńskie, więc *a*. Mimo końcówki *-o* to słowo jest żeńskie.
w1 | ___ mapa de Lisboa é novo. | O | A, Os, Uma | Mapa Lizbony jest nowa. | *Mapa* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie.
w1 | Tenho ___ amigos em Braga. | uns | umas, um, as | Mam jakichś przyjaciół w Bradze. | *Amigos* jest męskie i stoi w liczbie mnogiej, więc *uns*.
w1 | Compro ___ flores para a mãe. | umas | uns, uma, os | Kupuję jakieś kwiaty dla mamy. | *Flores* jest żeńskie i stoi w liczbie mnogiej, więc *umas*.
w1 | ___ leite está na mesa. | O | A, Os, Uma | Mleko jest na stole. | *Leite* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ cidade tem um rio. | A | O, As, Um | Miasto ma rzekę. | *Cidade* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ lição é muito fácil. | A | O, As, Um | Lekcja jest bardzo łatwa. | *Lição* jest żeńskie, więc *a*.
w1 | ___ pais da Ana são polacos. | Os | As, O, A | Rodzice Any są Polakami. | *Pais* jest męskie i stoi w liczbie mnogiej, więc *os*.
w1 | ___ noites são frias no inverno. | As | Os, A, O | Zimą noce są zimne. | *Noites* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
w1 | Ele é ___ homem simpático. | um | uma, uns, a | On jest miłym mężczyzną. | *Homem* jest męskie, więc *um*.
w1 | Ela é ___ mulher inteligente. | uma | um, umas, o | Ona jest inteligentną kobietą. | *Mulher* jest żeńskie, więc *uma*.
w1 | Quero ___ apartamento perto do mar. | um | uma, uns, a | Chcę mieszkanie blisko morza. | *Apartamento* jest męskie, więc *um*.
w1 | ___ pão desta padaria é ótimo. | O | A, Os, Uma | Chleb z tej piekarni jest świetny. | *Pão* jest męskie, więc *o*.
w1 | ___ estação de comboios fica longe. | A | O, As, Um | Dworzec kolejowy jest daleko. | *Estação* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ coração do meu avô é forte. | O | A, Os, Uma | Serce mojego dziadka jest mocne. | *Coração* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ programa começa às nove. | O | A, Os, Uma | Program zaczyna się o dziewiątej. | *Programa* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie.
w1 | ___ chuva não para hoje. | A | O, As, Um | Deszcz dziś nie ustaje. | *Chuva* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
w1 | ___ telefone do Pedro é novo. | O | A, Os, Uma | Telefon Pedra jest nowy. | *Telefone* jest męskie, więc *o*.
w1 | ___ mãos do bebé são pequenas. | As | Os, A, O | Rączki dziecka są małe. | *Mãos* jest żeńskie i stoi w liczbie mnogiej, więc *as*. Mimo końcówki *-o* to słowo jest żeńskie.
w1 | Preciso de ___ guarda-chuva. | um | uma, uns, a | Potrzebuję parasola. | *Guarda-chuva* jest męskie, więc *um*.
w1 | Ela usa ___ óculos vermelhos. | uns | umas, um, as | Ona nosi czerwone okulary. | *Óculos* jest męskie i stoi w liczbie mnogiej, więc *uns*.
p2 | Tenho ___ cão. | um | rodzajnik nieokreślony | Mam psa. | *Cão* jest męskie, więc *um*.
p2 | Quero ___ maçã. | uma | rodzajnik nieokreślony | Chcę jabłko. | *Maçã* jest żeńskie, więc *uma*.
p2 | ___ meninos brincam. | Os | rodzajnik określony | Chłopcy się bawią. | *Meninos* jest męskie i stoi w liczbie mnogiej, więc *os*.
p2 | ___ meninas cantam. | As | rodzajnik określony | Dziewczynki śpiewają. | *Meninas* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
p2 | Compro ___ bolo. | um | rodzajnik nieokreślony | Kupuję ciasto. | *Bolo* jest męskie, więc *um*.
p2 | ___ gato é preto. | O | rodzajnik określony | Kot jest czarny. | *Gato* jest męskie, więc *o*.
p2 | ___ porta está aberta. | A | rodzajnik określony | Drzwi są otwarte. | *Porta* jest żeńskie, więc *a*.
p2 | ___ livros são novos. | Os | rodzajnik określony | Książki są nowe. | *Livros* jest męskie i stoi w liczbie mnogiej, więc *os*.
p2 | ___ cadeiras são velhas. | As | rodzajnik określony | Krzesła są stare. | *Cadeiras* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
p2 | ___ carro é azul. | O | rodzajnik określony | Samochód jest niebieski. | *Carro* jest męskie, więc *o*.
p2 | ___ sopa está quente. | A | rodzajnik określony | Zupa jest gorąca. | *Sopa* jest żeńskie, więc *a*.
p2 | ___ dia está bonito. | O | rodzajnik określony | Dzień jest ładny. | *Dia* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie.
p2 | ___ noite está fria. | A | rodzajnik określony | Noc jest zimna. | *Noite* jest żeńskie, więc *a*.
p2 | Ela tem ___ filha. | uma | rodzajnik nieokreślony | Ona ma córkę. | *Filha* jest żeńskie, więc *uma*.
p2 | ___ sol é amarelo. | O | rodzajnik określony | Słońce jest żółte. | *Sol* jest męskie, więc *o*.
p2 | ___ lua é branca. | A | rodzajnik określony | Księżyc jest biały. | *Lua* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ chá está frio. | O | rodzajnik określony | Herbata jest zimna. | *Chá* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ viagem é longa. | A | rodzajnik określony | Podróż jest długa. | *Viagem* jest żeńskie, więc *a*.
p2 | ___ peixe é fresco. | O | rodzajnik określony | Ryba jest świeża. | *Peixe* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ carne é cara. | A | rodzajnik określony | Mięso jest drogie. | *Carne* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ sal está aqui. | O | rodzajnik określony | Sól jest tutaj. | *Sal* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ chaves estão ali. | As | rodzajnik określony | Klucze są tam. | *Chaves* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
p2 | ___ sapatos pretos são da Rita. | Os | rodzajnik określony | Czarne buty należą do Rity. | *Sapatos* jest męskie i stoi w liczbie mnogiej, więc *os*.
p2 | ___ ponte sobre o rio é antiga. | A | rodzajnik określony | Most na rzece jest stary. | *Ponte* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ mar está calmo hoje. | O | rodzajnik określony | Morze jest dziś spokojne. | *Mar* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ árvore tem folhas verdes. | A | rodzajnik określony | Drzewo ma zielone liście. | *Árvore* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ jantar está quase pronto. | O | rodzajnik określony | Kolacja jest prawie gotowa. | *Jantar* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ problemas dele são muito grandes. | Os | rodzajnik określony | Jego problemy są bardzo duże. | *Problemas* jest męskie i stoi w liczbie mnogiej, więc *os*. Mimo końcówki *-a* to słowo jest męskie.
p2 | ___ idade dela é um segredo. | A | rodzajnik określony | Jej wiek jest tajemnicą. | *Idade* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ queijo e o vinho são portugueses. | O | rodzajnik określony | Ser i wino są portugalskie. | *Queijo* jest męskie, więc *o*.
p2 | ___ viagens de avião são rápidas. | As | rodzajnik określony | Podróże samolotem są szybkie. | *Viagens* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
p2 | Tens ___ caneta azul para mim? | uma | rodzajnik nieokreślony | Masz dla mnie niebieski długopis? | *Caneta* jest żeńskie, więc *uma*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ frigorífico novo é muito grande. | O | rodzajnik określony | Nowa lodówka jest bardzo duża. | *Frigorífico* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ gente aqui é muito simpática. | A | rodzajnik określony | Ludzie tutaj są bardzo mili. | *Gente* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ fim de semana foi ótimo. | O | rodzajnik określony | Weekend był świetny. | *Fim* jest męskie, więc *o*.
p2 | ___ canção dela é muito triste. | A | rodzajnik określony | Jej piosenka jest bardzo smutna. | *Canção* jest żeńskie, więc *a*.
p2 | ___ nariz do gato é cor-de-rosa. | O | rodzajnik określony | Nos kota jest różowy. | *Nariz* jest męskie, więc *o*.
p2 | ___ cor do carro é bonita. | A | rodzajnik określony | Kolor samochodu jest ładny. | *Cor* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ mapas estão em cima da mesa. | Os | rodzajnik określony | Mapy są na stole. | *Mapas* jest męskie i stoi w liczbie mnogiej, więc *os*. Mimo końcówki *-a* to słowo jest męskie.
p2 | ___ flor tem um cheiro bom. | A | rodzajnik określony | Kwiat ładnie pachnie. | *Flor* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | Comprei ___ calças pretas. | umas | rodzajnik nieokreślony | Kupiłem czarne spodnie. | *Calças* jest żeńskie i stoi w liczbie mnogiej, więc *umas*.
p2 | ___ clima de Portugal é bom. | O | rodzajnik określony | Klimat Portugalii jest dobry. | *Clima* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie.
p2 | ___ foto da família está na parede. | A | rodzajnik określony | Zdjęcie rodziny jest na ścianie. | *Foto* jest żeńskie, więc *a*. Mimo końcówki *-o* to słowo jest żeńskie.
p2 | ___ museu fecha à segunda-feira. | O | rodzajnik określony | Muzeum jest zamknięte w poniedziałki. | *Museu* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | Ele traz ___ prenda para a filha. | uma | rodzajnik nieokreślony | On przynosi prezent dla córki. | *Prenda* jest żeńskie, więc *uma*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem.
p2 | ___ férias começam em agosto. | As | rodzajnik określony | Wakacje zaczynają się w sierpniu. | *Férias* jest żeńskie i stoi w liczbie mnogiej, więc *as*.
u3 | há um café nesta rua / nesta rua há um café | Na tej ulicy jest kawiarnia. | *Café* jest męskie, więc *um*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | queria uma mesa para dois | Poproszę stolik dla dwóch osób. | *Mesa* jest żeńskie, więc *uma*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | umas
u3 | o problema é o dinheiro | Problemem są pieniądze. | *Problema* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie. | uma
u3 | a mão dele é grande | Jego dłoń jest duża. | *Mão* jest żeńskie, więc *a*. Mimo końcówki *-o* to słowo jest żeńskie. | o
u3 | o mapa de Lisboa é novo | Mapa Lizbony jest nowa. | *Mapa* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie. | uma
u3 | tenho uns amigos em Braga / em Braga tenho uns amigos | Mam jakichś przyjaciół w Bradze. | *Amigos* jest męskie i stoi w liczbie mnogiej, więc *uns*. | umas
u3 | compro umas flores para a mãe | Kupuję jakieś kwiaty dla mamy. | *Flores* jest żeńskie i stoi w liczbie mnogiej, więc *umas*. | uns
u3 | o leite está na mesa / na mesa o leite está | Mleko jest na stole. | *Leite* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | a cidade tem um rio | Miasto ma rzekę. | *Cidade* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | a lição é muito fácil | Lekcja jest bardzo łatwa. | *Lição* jest żeńskie, więc *a*. | o
u3 | os pais da Ana são polacos | Rodzice Any są Polakami. | *Pais* jest męskie i stoi w liczbie mnogiej, więc *os*. | as
u3 | as noites são frias no inverno / no inverno as noites são frias | Zimą noce są zimne. | *Noites* jest żeńskie i stoi w liczbie mnogiej, więc *as*. | os
u3 | ele é um homem simpático | On jest miłym mężczyzną. | *Homem* jest męskie, więc *um*. | uma
u3 | ela é uma mulher inteligente | Ona jest inteligentną kobietą. | *Mulher* jest żeńskie, więc *uma*. | umas
u3 | quero um apartamento perto do mar | Chcę mieszkanie blisko morza. | *Apartamento* jest męskie, więc *um*. | uma
u3 | o pão desta padaria é ótimo | Chleb z tej piekarni jest świetny. | *Pão* jest męskie, więc *o*. | uma
u3 | a estação de comboios fica longe | Dworzec kolejowy jest daleko. | *Estação* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | o coração do meu avô é forte | Serce mojego dziadka jest mocne. | *Coração* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | o programa começa às nove / às nove o programa começa | Program zaczyna się o dziewiątej. | *Programa* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie. | uma
u3 | a chuva não para hoje / hoje a chuva não para | Deszcz dziś nie ustaje. | *Chuva* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | o telefone do Pedro é novo | Telefon Pedra jest nowy. | *Telefone* jest męskie, więc *o*. | uma
u3 | as mãos do bebé são pequenas | Rączki dziecka są małe. | *Mãos* jest żeńskie i stoi w liczbie mnogiej, więc *as*. Mimo końcówki *-o* to słowo jest żeńskie. | os
u3 | preciso de um guarda-chuva | Potrzebuję parasola. | *Guarda-chuva* jest męskie, więc *um*. | uma
u3 | ela usa uns óculos vermelhos | Ona nosi czerwone okulary. | *Óculos* jest męskie i stoi w liczbie mnogiej, więc *uns*. | umas
u3 | os sapatos pretos são da Rita | Czarne buty należą do Rity. | *Sapatos* jest męskie i stoi w liczbie mnogiej, więc *os*. | as
u3 | a ponte sobre o rio é antiga | Most na rzece jest stary. | *Ponte* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | as
u3 | o mar está calmo hoje / hoje o mar está calmo | Morze jest dziś spokojne. | *Mar* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | a árvore tem folhas verdes | Drzewo ma zielone liście. | *Árvore* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | o jantar está quase pronto | Kolacja jest prawie gotowa. | *Jantar* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | os problemas dele são muito grandes | Jego problemy są bardzo duże. | *Problemas* jest męskie i stoi w liczbie mnogiej, więc *os*. Mimo końcówki *-a* to słowo jest męskie. | as
u3 | a idade dela é um segredo | Jej wiek jest tajemnicą. | *Idade* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | o queijo e o vinho são portugueses | Ser i wino są portugalskie. | *Queijo* jest męskie, więc *o*. | uma
u3 | as viagens de avião são rápidas | Podróże samolotem są szybkie. | *Viagens* jest żeńskie i stoi w liczbie mnogiej, więc *as*. | os
u3 | tens uma caneta azul para mim? | Masz dla mnie niebieski długopis? | *Caneta* jest żeńskie, więc *uma*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | umas
u3 | o frigorífico novo é muito grande | Nowa lodówka jest bardzo duża. | *Frigorífico* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | a gente aqui é muito simpática | Ludzie tutaj są bardzo mili. | *Gente* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | o fim de semana foi ótimo | Weekend był świetny. | *Fim* jest męskie, więc *o*. | uma
u3 | a canção dela é muito triste | Jej piosenka jest bardzo smutna. | *Canção* jest żeńskie, więc *a*. | o
u3 | o nariz do gato é cor-de-rosa | Nos kota jest różowy. | *Nariz* jest męskie, więc *o*. | uma
u3 | a cor do carro é bonita | Kolor samochodu jest ładny. | *Cor* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | os mapas estão em cima da mesa / em cima da mesa os mapas estão | Mapy są na stole. | *Mapas* jest męskie i stoi w liczbie mnogiej, więc *os*. Mimo końcówki *-a* to słowo jest męskie. | as
u3 | a flor tem um cheiro bom | Kwiat ładnie pachnie. | *Flor* jest żeńskie, więc *a*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | o
u3 | comprei umas calças pretas | Kupiłem czarne spodnie. | *Calças* jest żeńskie i stoi w liczbie mnogiej, więc *umas*. | uns
u3 | o clima de Portugal é bom | Klimat Portugalii jest dobry. | *Clima* jest męskie, więc *o*. Mimo końcówki *-a* to słowo jest męskie. | uma
u3 | a foto da família está na parede / na parede a foto da família está | Zdjęcie rodziny jest na ścianie. | *Foto* jest żeńskie, więc *a*. Mimo końcówki *-o* to słowo jest żeńskie. | o
u3 | o museu fecha à segunda-feira / à segunda-feira o museu fecha | Muzeum jest zamknięte w poniedziałki. | *Museu* jest męskie, więc *o*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | uma
u3 | ele traz uma prenda para a filha | On przynosi prezent dla córki. | *Prenda* jest żeńskie, więc *uma*. Rodzaj jest inny niż po polsku, więc warto zapamiętać słowo z rodzajnikiem. | umas
u3 | as férias começam em agosto / em agosto as férias começam | Wakacje zaczynają się w sierpniu. | *Férias* jest żeńskie i stoi w liczbie mnogiej, więc *as*. | os
@ liczba-mnoga
w | Compro dois ___. | pães | pãos, pões, pão | Kupuję dwa chleby. | *Pão* należy do słów, które mają *-ães*.
w | Os ___ são caros. | hotéis | hotels, hotéles, hotel | Hotele są drogie. | Końcówka *-el* zmienia się w *-éis*.
w | Lavo as ___. | mãos | mães, mões, mão | Myję ręce. | *Mão* po prostu dostaje *-s*: *mãos*. Uwaga, *mães* to matki.
w | Tenho dois ___. | lápis | lápises, lápeis, lápi | Mam dwa ołówki. | Słowo na *-s* z akcentem na wcześniejszej sylabie się nie zmienia.
p | As ___ são bonitas. | flores | flor | Kwiaty są ładne. | Po *-r* dodajesz *-es*.
p | Os ___ trabalham. | homens | homem | Mężczyźni pracują. | Końcówka *-m* zmienia się w *-ns*.
p | As ___ são grandes. | estações | estação | Dworce są duże. | Najczęściej *-ão* zmienia się w *-ões*.
p | Gosto de ___. | animais | animal | Lubię zwierzęta. | Końcówka *-al* zmienia się w *-ais*.
p | As ___ estão na escola. | raparigas | rapariga | Dziewczyny są w szkole. | Po samogłosce wystarczy *-s*.
u | os meus irmãos têm dois cães | Moi bracia mają dwa psy. | *Irmão* ma *-ãos*, a *cão* ma *-ães*.
w1 | Os ___ dormem. | gatos | gato, gatoes, gatois | Koty śpią. | Po samogłosce dodajesz *-s*.
w1 | Tenho três ___. | livros | livro, livroes, livrois | Mam trzy książki. | Po samogłosce dodajesz *-s*.
w1 | Compro dois ___. | bolos | bolo, boloes, bolois | Kupuję dwa ciastka. | Po samogłosce dodajesz *-s*.
w1 | Tenho quatro ___. | primas | prima, primaes, primais | Mam cztery kuzynki. | Po samogłosce dodajesz *-s*.
w1 | Os ___ falam. | professores | professor, professors, professois | Nauczyciele rozmawiają. | Po *-r* dodajesz *-es*.
w1 | As ___ trabalham. | mulheres | mulher, mulhers, mulheis | Kobiety pracują. | Po *-r* dodajesz *-es*.
w1 | Vejo dois ___. | rapazes | rapaz, rapazs, rapais | Widzę dwóch chłopaków. | Po *-z* dodajesz *-es*.
w1 | Tenho duas ___. | irmãs | irmã, irmães, irmãis | Mam dwie siostry. | Po samogłosce dodajesz *-s*.
w1 | Compro três ___. | limões | limão, limães, limãos | Kupuję trzy cytryny. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | As ___ são novas. | mesas | mesa, mesaes, mesais | Stoły są nowe. | Po samogłosce dodajesz *-s*.
w1 | As ___ estão fechadas. | portas | porta, portaes, portais | Drzwi są zamknięte. | Po samogłosce dodajesz *-s*.
w1 | Os ___ são caros. | carros | carro, carroes, carrois | Samochody są drogie. | Po samogłosce dodajesz *-s*.
w1 | As ___ são longas. | noites | noite, noitees, noiteis | Noce są długie. | Po samogłosce dodajesz *-s*.
w1 | Os ___ são bons. | cafés | café, cafées, caféis | Kawiarnie są dobre. | Po samogłosce dodajesz *-s*.
w1 | As ___ são verdes. | maçãs | maçã, maçães, maçãis | Jabłka są zielone. | Po samogłosce dodajesz *-s*.
w1 | As ___ são bonitas. | cores | cor, cors, cois | Kolory są ładne. | Po *-r* dodajesz *-es*.
w1 | As ___ são caras. | viagens | viagem, viagems, viagenes | Podróże są drogie. | Końcowe *-m* zmienia się w *-ns*.
w1 | Os ___ são verdes. | jardins | jardim, jardims, jardines | Ogrody są zielone. | Końcowe *-m* zmienia się w *-ns*.
w1 | As ___ são fáceis. | lições | lição, liçães, liçãos | Lekcje są łatwe. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | Os ___ são grandes. | aviões | avião, aviães, aviãos | Samoloty są duże. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | Os ___ são altos. | alemães | alemão, alemões, alemãos | Niemcy są wysocy. | To jedno z niewielu słów, w których *-ão* zmienia się w *-ães*.
w1 | Os ___ são grandes. | hospitais | hospital, hospitals, hospitales | Szpitale są duże. | Końcówka *-al* zmienia się w *-ais*.
w1 | Estes ___ são da avó. | anéis | anel, anels, aneles | Te pierścionki należą do babci. | Końcowe *-l* znika, a słowo kończy się na *-eis*.
w1 | Os ___ estão limpos. | lençóis | lençol, lençols, lençoles | Prześcieradła są czyste. | Końcówka *-ol* zmienia się w *-óis*.
w1 | Um ano tem doze ___. | meses | mês, mêss, mêis | Rok ma dwanaście miesięcy. | Po *-ês* dodajesz *-es*, a daszek znika.
w1 | Os ___ bebem muito chá. | ingleses | inglês, inglêss, inglêis | Anglicy piją dużo herbaty. | Po *-ês* dodajesz *-es*, a daszek znika.
w1 | Há dois ___ para o centro. | autocarros | autocarro, autocarroes, autocarrois | Do centrum jadą dwa autobusy. | Po samogłosce dodajesz *-s*.
w1 | As ___ dela são tristes. | canções | canção, cançães, cançãos | Jej piosenki są smutne. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | Os ___ estão na mesa. | jornais | jornal, jornals, jornales | Gazety są na stole. | Końcówka *-al* zmienia się w *-ais*.
w1 | Preciso de dois ___. | papéis | papel, papels, papeles | Potrzebuję dwóch papierów. | Końcowe *-l* znika, a słowo kończy się na *-eis*.
w1 | Os ___ jogam às cartas. | homens | homem, homems, homenes | Mężczyźni grają w karty. | Końcowe *-m* zmienia się w *-ns*.
w1 | Tenho boas ___ de Lisboa. | imagens | imagem, imagems, imagenes | Mam dobre obrazy Lizbony. | Końcowe *-m* zmienia się w *-ns*.
w1 | As ___ novas são caras. | televisões | televisão, televisães, televisãos | Nowe telewizory są drogie. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | Os ___ são vermelhos. | corações | coração, coraçães, coraçãos | Serca są czerwone. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | As ___ da rua estão acesas. | luzes | luz, luzs, luis | Światła na ulicy są zapalone. | Po *-z* dodajesz *-es*.
w1 | As ___ do jardim são amarelas. | flores | flor, flors, flois | Kwiaty w ogrodzie są żółte. | Po *-r* dodajesz *-es*.
w1 | Os ___ do Rui são pretos. | cães | cão, cões, cãos | Psy Ruiego są czarne. | To jedno z niewielu słów, w których *-ão* zmienia się w *-ães*.
w1 | Compro sempre três ___. | pães | pão, pões, pãos | Zawsze kupuję trzy chleby. | To jedno z niewielu słów, w których *-ão* zmienia się w *-ães*.
w1 | As ___ do bebé estão frias. | mãos | mão, mões, mães | Rączki dziecka są zimne. | W tym słowie do *-ão* dodajesz samo *-s*.
w1 | Tenho dois ___ mais novos. | irmãos | irmão, irmões, irmães | Mam dwóch młodszych braci. | W tym słowie do *-ão* dodajesz samo *-s*.
w1 | Os ___ do centro são caros. | hotéis | hotel, hotels, hoteles | Hotele w centrum są drogie. | Końcowe *-l* znika, a słowo kończy się na *-eis*.
w1 | Os ___ bebem água do rio. | animais | animal, animals, animales | Zwierzęta piją wodę z rzeki. | Końcówka *-al* zmienia się w *-ais*.
w1 | Os ___ estão na mochila. | lápis | lápi, lápises, lápisses | Ołówki są w plecaku. | To słowo ma w liczbie mnogiej tę samą formę.
w1 | Os ___ chegam sempre tarde. | comboios | comboio, comboioes, comboiois | Pociągi zawsze się spóźniają. | Po samogłosce dodajesz *-s*.
w1 | Faço duas ___ por dia. | refeições | refeição, refeiçães, refeiçãos | Jem dwa posiłki dziennie. | Końcówka *-ão* zmienia się tu w *-ões*.
w1 | As ___ do ano são quatro. | estações | estação, estaçães, estaçãos | Są cztery pory roku. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Os ___ dormem. | gatos | gato (liczba mnoga) | Koty śpią. | Po samogłosce dodajesz *-s*.
p2 | Tenho três ___. | livros | livro (liczba mnoga) | Mam trzy książki. | Po samogłosce dodajesz *-s*.
p2 | Compro dois ___. | bolos | bolo (liczba mnoga) | Kupuję dwa ciastka. | Po samogłosce dodajesz *-s*.
p2 | Tenho quatro ___. | primas | prima (liczba mnoga) | Mam cztery kuzynki. | Po samogłosce dodajesz *-s*.
p2 | Os ___ falam. | professores | professor (liczba mnoga) | Nauczyciele rozmawiają. | Po *-r* dodajesz *-es*.
p2 | As ___ trabalham. | mulheres | mulher (liczba mnoga) | Kobiety pracują. | Po *-r* dodajesz *-es*.
p2 | Vejo dois ___. | rapazes | rapaz (liczba mnoga) | Widzę dwóch chłopaków. | Po *-z* dodajesz *-es*.
p2 | Tenho duas ___. | irmãs | irmã (liczba mnoga) | Mam dwie siostry. | Po samogłosce dodajesz *-s*.
p2 | Compro três ___. | limões | limão (liczba mnoga) | Kupuję trzy cytryny. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | As ___ são novas. | mesas | mesa (liczba mnoga) | Stoły są nowe. | Po samogłosce dodajesz *-s*.
p2 | As ___ estão fechadas. | portas | porta (liczba mnoga) | Drzwi są zamknięte. | Po samogłosce dodajesz *-s*.
p2 | Os ___ são caros. | carros | carro (liczba mnoga) | Samochody są drogie. | Po samogłosce dodajesz *-s*.
p2 | As ___ são longas. | noites | noite (liczba mnoga) | Noce są długie. | Po samogłosce dodajesz *-s*.
p2 | Os ___ são bons. | cafés | café (liczba mnoga) | Kawiarnie są dobre. | Po samogłosce dodajesz *-s*.
p2 | As ___ são verdes. | maçãs | maçã (liczba mnoga) | Jabłka są zielone. | Po samogłosce dodajesz *-s*.
p2 | As ___ são bonitas. | cores | cor (liczba mnoga) | Kolory są ładne. | Po *-r* dodajesz *-es*.
p2 | As ___ são caras. | viagens | viagem (liczba mnoga) | Podróże są drogie. | Końcowe *-m* zmienia się w *-ns*.
p2 | Os ___ são verdes. | jardins | jardim (liczba mnoga) | Ogrody są zielone. | Końcowe *-m* zmienia się w *-ns*.
p2 | As ___ são fáceis. | lições | lição (liczba mnoga) | Lekcje są łatwe. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Os ___ são grandes. | aviões | avião (liczba mnoga) | Samoloty są duże. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Os ___ são altos. | alemães | alemão (liczba mnoga) | Niemcy są wysocy. | To jedno z niewielu słów, w których *-ão* zmienia się w *-ães*.
p2 | Os ___ são grandes. | hospitais | hospital (liczba mnoga) | Szpitale są duże. | Końcówka *-al* zmienia się w *-ais*.
p2 | Há muitos ___ na praia. | jovens | jovem (liczba mnoga) | Na plaży jest dużo młodych. | Końcowe *-m* zmienia się w *-ns*.
p2 | Os ___ dançam na festa. | casais | casal (liczba mnoga) | Pary tańczą na przyjęciu. | Końcówka *-al* zmienia się w *-ais*.
p2 | Os ___ jantam muito tarde. | espanhóis | espanhol (liczba mnoga) | Hiszpanie jedzą kolację bardzo późno. | Końcówka *-ol* zmienia się w *-óis*.
p2 | Ela tem os olhos ___. | azuis | azul (liczba mnoga) | Ona ma niebieskie oczy. | Końcówka *-ul* zmienia się w *-uis*.
p2 | Estes exercícios são ___. | fáceis | fácil (liczba mnoga) | Te ćwiczenia są łatwe. | Końcowe *-l* znika, a słowo kończy się na *-eis*.
p2 | Estas perguntas são ___. | difíceis | difícil (liczba mnoga) | Te pytania są trudne. | Końcowe *-l* znika, a słowo kończy się na *-eis*.
p2 | Os ___ da Ana são novos. | colares | colar (liczba mnoga) | Naszyjniki Any są nowe. | Po *-r* dodajesz *-es*.
p2 | Às ___ como fora. | vezes | vez (liczba mnoga) | Czasami jem na mieście. | Po *-z* dodajesz *-es*.
p2 | Os ___ estão na carteira. | cartões | cartão (liczba mnoga) | Karty są w portfelu. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Os ___ fecham à segunda-feira. | museus | museu (liczba mnoga) | Muzea są zamknięte w poniedziałki. | Po samogłosce dodajesz *-s*.
p2 | As ___ da árvore são grandes. | raízes | raiz (liczba mnoga) | Korzenie drzewa są duże. | Po *-z* dodajesz *-es*.
p2 | Os ___ deles estão vermelhos. | narizes | nariz (liczba mnoga) | Ich nosy są czerwone. | Po *-z* dodajesz *-es*.
p2 | As ___ estão no papel. | informações | informação (liczba mnoga) | Informacje są na papierze. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Há três ___ nesta praça. | restaurantes | restaurante (liczba mnoga) | Na tym placu są trzy restauracje. | Po samogłosce dodajesz *-s*.
p2 | Os ___ são para a festa. | balões | balão (liczba mnoga) | Balony są na przyjęcie. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Os ___ votam ao domingo. | cidadãos | cidadão (liczba mnoga) | Obywatele głosują w niedzielę. | W tym słowie do *-ão* dodajesz samo *-s*.
p2 | As ___ esperam à porta da escola. | mães | mãe (liczba mnoga) | Mamy czekają przed szkołą. | Po samogłosce dodajesz *-s*.
p2 | As ___ do Douro são lindas. | paisagens | paisagem (liczba mnoga) | Krajobrazy nad Douro są piękne. | Końcowe *-m* zmienia się w *-ns*.
p2 | Os ___ dos filmes são felizes. | finais | final (liczba mnoga) | Zakończenia filmów są szczęśliwe. | Końcówka *-al* zmienia się w *-ais*.
p2 | As ___ estão no telemóvel. | mensagens | mensagem (liczba mnoga) | Wiadomości są w komórce. | Końcowe *-m* zmienia się w *-ns*.
p2 | Os ___ de nata estão quentes. | pastéis | pastel (liczba mnoga) | Ciastka pastel de nata są ciepłe. | Końcowe *-l* znika, a słowo kończy się na *-eis*.
p2 | Os ___ chegam às oito. | cantores | cantor (liczba mnoga) | Piosenkarze przyjeżdżają o ósmej. | Po *-r* dodajesz *-es*.
p2 | As ___ dele são boas. | razões | razão (liczba mnoga) | Jego powody są dobre. | Końcówka *-ão* zmienia się tu w *-ões*.
p2 | Os ___ estão na cozinha. | aventais | avental (liczba mnoga) | Fartuchy są w kuchni. | Końcówka *-al* zmienia się w *-ais*.
u3 | estes anéis são da avó | Te pierścionki należą do babci. | Końcowe *-l* znika, a słowo kończy się na *-eis*. | anel
u3 | os lençóis estão limpos | Prześcieradła są czyste. | Końcówka *-ol* zmienia się w *-óis*. | lençol
u3 | um ano tem doze meses | Rok ma dwanaście miesięcy. | Po *-ês* dodajesz *-es*, a daszek znika. | mês
u3 | os ingleses bebem muito chá | Anglicy piją dużo herbaty. | Po *-ês* dodajesz *-es*, a daszek znika. | inglês
u3 | há dois autocarros para o centro | Do centrum jadą dwa autobusy. | Po samogłosce dodajesz *-s*. | autocarro
u3 | as canções dela são tristes | Jej piosenki są smutne. | Końcówka *-ão* zmienia się tu w *-ões*. | canção
u3 | os jornais estão na mesa / na mesa os jornais estão | Gazety są na stole. | Końcówka *-al* zmienia się w *-ais*. | jornal
u3 | preciso de dois papéis | Potrzebuję dwóch papierów. | Końcowe *-l* znika, a słowo kończy się na *-eis*. | papel
u3 | os homens jogam às cartas / às cartas os homens jogam | Mężczyźni grają w karty. | Końcowe *-m* zmienia się w *-ns*. | homem
u3 | tenho boas imagens de Lisboa | Mam dobre obrazy Lizbony. | Końcowe *-m* zmienia się w *-ns*. | imagem
u3 | as televisões novas são caras | Nowe telewizory są drogie. | Końcówka *-ão* zmienia się tu w *-ões*. | televisão
u3 | os corações são vermelhos | Serca są czerwone. | Końcówka *-ão* zmienia się tu w *-ões*. | coração
u3 | as luzes da rua estão acesas | Światła na ulicy są zapalone. | Po *-z* dodajesz *-es*. | luz
u3 | as flores do jardim são amarelas | Kwiaty w ogrodzie są żółte. | Po *-r* dodajesz *-es*. | flor
u3 | os cães do Rui são pretos | Psy Ruiego są czarne. | To jedno z niewielu słów, w których *-ão* zmienia się w *-ães*. | cão
u3 | compro sempre três pães | Zawsze kupuję trzy chleby. | To jedno z niewielu słów, w których *-ão* zmienia się w *-ães*. | pão
u3 | as mãos do bebé estão frias | Rączki dziecka są zimne. | W tym słowie do *-ão* dodajesz samo *-s*. | mão
u3 | tenho dois irmãos mais novos | Mam dwóch młodszych braci. | W tym słowie do *-ão* dodajesz samo *-s*. | irmão
u3 | os hotéis do centro são caros | Hotele w centrum są drogie. | Końcowe *-l* znika, a słowo kończy się na *-eis*. | hotel
u3 | os animais bebem água do rio | Zwierzęta piją wodę z rzeki. | Końcówka *-al* zmienia się w *-ais*. | animal
u3 | os lápis estão na mochila / na mochila os lápis estão | Ołówki są w plecaku. | To słowo ma w liczbie mnogiej tę samą formę. | lápi
u3 | os comboios chegam sempre tarde | Pociągi zawsze się spóźniają. | Po samogłosce dodajesz *-s*. | comboio
u3 | faço duas refeições por dia | Jem dwa posiłki dziennie. | Końcówka *-ão* zmienia się tu w *-ões*. | refeição
u3 | as estações do ano são quatro | Są cztery pory roku. | Końcówka *-ão* zmienia się tu w *-ões*. | estação
u3 | há muitos jovens na praia / na praia há muitos jovens | Na plaży jest dużo młodych. | Końcowe *-m* zmienia się w *-ns*. | jovem
u3 | os casais dançam na festa / na festa os casais dançam | Pary tańczą na przyjęciu. | Końcówka *-al* zmienia się w *-ais*. | casal
u3 | os espanhóis jantam muito tarde | Hiszpanie jedzą kolację bardzo późno. | Końcówka *-ol* zmienia się w *-óis*. | espanhol
u3 | ela tem os olhos azuis | Ona ma niebieskie oczy. | Końcówka *-ul* zmienia się w *-uis*. | azul
u3 | estes exercícios são fáceis | Te ćwiczenia są łatwe. | Końcowe *-l* znika, a słowo kończy się na *-eis*. | fácil
u3 | estas perguntas são difíceis | Te pytania są trudne. | Końcowe *-l* znika, a słowo kończy się na *-eis*. | difícil
u3 | os colares da Ana são novos | Naszyjniki Any są nowe. | Po *-r* dodajesz *-es*. | colar
u3 | às vezes como fora / como fora às vezes | Czasami jem na mieście. | Po *-z* dodajesz *-es*. | vez
u3 | os cartões estão na carteira / na carteira os cartões estão | Karty są w portfelu. | Końcówka *-ão* zmienia się tu w *-ões*. | cartão
u3 | os museus fecham à segunda-feira / à segunda-feira os museus fecham | Muzea są zamknięte w poniedziałki. | Po samogłosce dodajesz *-s*. | museu
u3 | as raízes da árvore são grandes | Korzenie drzewa są duże. | Po *-z* dodajesz *-es*. | raiz
u3 | os narizes deles estão vermelhos | Ich nosy są czerwone. | Po *-z* dodajesz *-es*. | nariz
u3 | as informações estão no papel / no papel as informações estão | Informacje są na papierze. | Końcówka *-ão* zmienia się tu w *-ões*. | informação
u3 | há três restaurantes nesta praça / nesta praça há três restaurantes | Na tym placu są trzy restauracje. | Po samogłosce dodajesz *-s*. | restaurante
u3 | os balões são para a festa | Balony są na przyjęcie. | Końcówka *-ão* zmienia się tu w *-ões*. | balão
u3 | os cidadãos votam ao domingo / ao domingo os cidadãos votam | Obywatele głosują w niedzielę. | W tym słowie do *-ão* dodajesz samo *-s*. | cidadão
u3 | as mães esperam à porta da escola / à porta da escola as mães esperam | Mamy czekają przed szkołą. | Po samogłosce dodajesz *-s*. | mãe
u3 | as paisagens do Douro são lindas | Krajobrazy nad Douro są piękne. | Końcowe *-m* zmienia się w *-ns*. | paisagem
u3 | os finais dos filmes são felizes | Zakończenia filmów są szczęśliwe. | Końcówka *-al* zmienia się w *-ais*. | final
u3 | as mensagens estão no telemóvel / no telemóvel as mensagens estão | Wiadomości są w komórce. | Końcowe *-m* zmienia się w *-ns*. | mensagem
u3 | os pastéis de nata estão quentes | Ciastka pastel de nata są ciepłe. | Końcowe *-l* znika, a słowo kończy się na *-eis*. | pastel
u3 | os cantores chegam às oito / às oito os cantores chegam | Piosenkarze przyjeżdżają o ósmej. | Po *-r* dodajesz *-es*. | cantor
u3 | as razões dele são boas | Jego powody są dobre. | Końcówka *-ão* zmienia się tu w *-ões*. | razão
u3 | os aventais estão na cozinha / na cozinha os aventais estão | Fartuchy są w kuchni. | Końcówka *-al* zmienia się w *-ais*. | avental
@ przymiotniki
w | Tenho uma casa ___. | nova | novo, novas, novos | Mam nowy dom. | *Casa* jest żeńskie, więc *nova*.
w | Os sapatos são ___. | pretos | preto, pretas, preta | Buty są czarne. | *Sapatos* to męska liczba mnoga.
w | A sopa está ___. | quente | quenta, quentes, quento | Zupa jest gorąca. | Przymiotniki na *-e* mają jedną formę dla obu rodzajów.
w | É uma ___ ideia. | boa | bom, bons, bem | To dobry pomysł. | Żeńska forma od *bom* to *boa*.
p | As laranjas são ___. | doces | doce | Pomarańcze są słodkie. | W liczbie mnogiej *-e* dostaje *-s*.
p | A minha amiga é ___. | portuguesa | português | Moja przyjaciółka jest Portugalką. | Narodowości na *-ês* mają w rodzaju żeńskim *-esa*, już bez daszka.
p | As janelas estão ___. | abertas | aberto | Okna są otwarte. | *Janelas* to żeńska liczba mnoga.
p | O tempo está ___. | mau | zły | Pogoda jest zła. | Przy rodzaju męskim *mau*, przy żeńskim *má*.
u | ela tem um carro vermelho | Ona ma czerwony samochód. | Przymiotnik stoi zwykle po rzeczowniku.
u | as mulheres são inteligentes | Kobiety są inteligentne. | Przymiotnik przyjmuje liczbę rzeczownika.
w1 | Estamos muito ___. | felizes | feliz, feliza, felizos | Jesteśmy bardzo szczęśliwi. | *Feliz* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | A casa é ___. | branca | branco, brancos, brancas | Dom jest biały. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *branca*.
w1 | O gato é ___. | preto | preta, pretos, pretas | Kot jest czarny. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *preto*.
w1 | Os livros são ___. | novos | novo, nova, novas | Książki są nowe. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *novos*.
w1 | As camisas são ___. | caras | caro, cara, caros | Koszule są drogie. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *caras*.
w1 | A maçã é ___. | vermelha | vermelho, vermelhos, vermelhas | Jabłko jest czerwone. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *vermelha*.
w1 | O café está ___. | frio | fria, frios, frias | Kawa jest zimna. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *frio*.
w1 | As ruas são ___. | estreitas | estreito, estreita, estreitos | Ulice są wąskie. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *estreitas*.
w1 | Os quartos são ___. | pequenos | pequeno, pequena, pequenas | Pokoje są małe. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *pequenos*.
w1 | A água está ___. | fria | frio, frios, frias | Woda jest zimna. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *fria*.
w1 | O filme é ___. | bom | boa, bons, boas | Film jest dobry. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *bom*.
w1 | A ideia é ___. | boa | bom, bons, boas | Pomysł jest dobry. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *boa*.
w1 | A Ana é ___. | alta | alto, altos, altas | Ana jest wysoka. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *alta*.
w1 | O rio é ___. | grande | grandes, granda, grando | Rzeka jest duża. | *Grande* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | As cidades são ___. | grandes | grande, granda, grando | Miasta są duże. | *Grande* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | As maçãs são ___. | verdes | verde, verda, verdo | Jabłka są zielone. | *Verde* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | A saia é ___. | azul | azuis, azula, azules | Spódnica jest niebieska. | *Azul* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | A lição é ___. | fácil | fáceis, fácila, fáciles | Lekcja jest łatwa. | *Fácil* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | A avó está ___. | cansada | cansado, cansados, cansadas | Babcia jest zmęczona. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *cansada*.
w1 | As lojas estão ___. | fechadas | fechado, fechada, fechados | Sklepy są zamknięte. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *fechadas*.
w1 | Os bolos são ___. | deliciosos | delicioso, deliciosa, deliciosas | Ciasta są pyszne. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *deliciosos*.
w1 | A Rita está ___. | contente | contentes, contenta, contento | Rita jest zadowolona. | *Contente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | Ela tem olhos ___. | castanhos | castanho, castanha, castanhas | Ona ma brązowe oczy. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *castanhos*.
w1 | Tenho uma mala ___. | preta | preto, pretos, pretas | Mam czarną walizkę. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *preta*.
w1 | Gosto de comida ___. | portuguesa | português, portugueses, portuguesas | Lubię portugalskie jedzenie. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *portuguesa*.
w1 | Os vinhos ___ são bons. | portugueses | português, portuguesa, portuguesas | Portugalskie wina są dobre. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *portugueses*.
w1 | Ele tem uma amiga ___. | inglesa | inglês, ingleses, inglesas | On ma angielską przyjaciółkę. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *inglesa*.
w1 | As minhas amigas são ___. | espanholas | espanhol, espanhola, espanhóis | Moje przyjaciółki są Hiszpankami. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *espanholas*.
w1 | A professora de francês é ___. | francesa | francês, franceses, francesas | Nauczycielka francuskiego jest Francuzką. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *francesa*.
w1 | Moro numa rua muito ___. | calma | calmo, calmos, calmas | Mieszkam na bardzo spokojnej ulicy. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *calma*.
w1 | As noites de verão são ___. | curtas | curto, curta, curtos | Letnie noce są krótkie. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *curtas*.
w1 | O tempo hoje está ___. | mau | má, maus, más | Pogoda jest dziś zła. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *mau*.
w1 | Esta fruta é muito ___. | má | mau, maus, más | Te owoce są bardzo złe. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *má*.
w1 | Temos umas cadeiras ___. | velhas | velho, velha, velhos | Mamy stare krzesła. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *velhas*.
w1 | A Marta tem o cabelo ___. | comprido | comprida, compridos, compridas | Marta ma długie włosy. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *comprido*.
w1 | As calças ___ são minhas. | azuis | azul, azula, azules | Niebieskie spodnie są moje. | *Azul* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | As perguntas são muito ___. | difíceis | difícil, difícila, difíciles | Pytania są bardzo trudne. | *Difícil* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | Ela é uma mulher muito ___. | inteligente | inteligentes, inteligenta, inteligento | Ona jest bardzo inteligentną kobietą. | *Inteligente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | Os filhos dela são muito ___. | inteligentes | inteligente, inteligenta, inteligento | Jej dzieci są bardzo inteligentne. | *Inteligente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
w1 | O meu irmão é muito ___. | magro | magra, magros, magras | Mój brat jest bardzo szczupły. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *magro*.
w1 | As sopas da avó são ___. | ótimas | ótimo, ótima, ótimos | Zupy babci są świetne. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *ótimas*.
w1 | Comprei uns sapatos ___. | vermelhos | vermelho, vermelha, vermelhas | Kupiłem czerwone buty. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *vermelhos*.
w1 | A cozinha nova é muito ___. | moderna | moderno, modernos, modernas | Nowa kuchnia jest bardzo nowoczesna. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *moderna*.
w1 | Lisboa é uma cidade muito ___. | antiga | antigo, antigos, antigas | Lizbona to bardzo stare miasto. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *antiga*.
w1 | Há umas praias ___ no Algarve. | bonitas | bonito, bonita, bonitos | W Algarve są piękne plaże. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *bonitas*.
w1 | O elevador está ___ outra vez. | ocupado | ocupada, ocupados, ocupadas | Winda znów jest zajęta. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *ocupado*.
p2 | Estamos muito ___. | felizes | feliz (zmień formę, jeśli trzeba) | Jesteśmy bardzo szczęśliwi. | *Feliz* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | A casa é ___. | branca | branco (zmień formę, jeśli trzeba) | Dom jest biały. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *branca*.
p2 | O gato é ___. | preto | preto (zmień formę, jeśli trzeba) | Kot jest czarny. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *preto*.
p2 | Os livros são ___. | novos | novo (zmień formę, jeśli trzeba) | Książki są nowe. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *novos*.
p2 | As camisas são ___. | caras | caro (zmień formę, jeśli trzeba) | Koszule są drogie. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *caras*.
p2 | A maçã é ___. | vermelha | vermelho (zmień formę, jeśli trzeba) | Jabłko jest czerwone. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *vermelha*.
p2 | O café está ___. | frio | frio (zmień formę, jeśli trzeba) | Kawa jest zimna. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *frio*.
p2 | As ruas são ___. | estreitas | estreito (zmień formę, jeśli trzeba) | Ulice są wąskie. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *estreitas*.
p2 | Os quartos são ___. | pequenos | pequeno (zmień formę, jeśli trzeba) | Pokoje są małe. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *pequenos*.
p2 | A água está ___. | fria | frio (zmień formę, jeśli trzeba) | Woda jest zimna. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *fria*.
p2 | O filme é ___. | bom | bom (zmień formę, jeśli trzeba) | Film jest dobry. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *bom*.
p2 | A ideia é ___. | boa | bom (zmień formę, jeśli trzeba) | Pomysł jest dobry. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *boa*.
p2 | A Ana é ___. | alta | alto (zmień formę, jeśli trzeba) | Ana jest wysoka. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *alta*.
p2 | O rio é ___. | grande | grande (zmień formę, jeśli trzeba) | Rzeka jest duża. | *Grande* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | As cidades são ___. | grandes | grande (zmień formę, jeśli trzeba) | Miasta są duże. | *Grande* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | As maçãs são ___. | verdes | verde (zmień formę, jeśli trzeba) | Jabłka są zielone. | *Verde* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | A saia é ___. | azul | azul (zmień formę, jeśli trzeba) | Spódnica jest niebieska. | *Azul* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | A lição é ___. | fácil | fácil (zmień formę, jeśli trzeba) | Lekcja jest łatwa. | *Fácil* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | A avó está ___. | cansada | cansado (zmień formę, jeśli trzeba) | Babcia jest zmęczona. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *cansada*.
p2 | As lojas estão ___. | fechadas | fechado (zmień formę, jeśli trzeba) | Sklepy są zamknięte. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *fechadas*.
p2 | Os bolos são ___. | deliciosos | delicioso (zmień formę, jeśli trzeba) | Ciasta są pyszne. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *deliciosos*.
p2 | A Rita está ___. | contente | contente (zmień formę, jeśli trzeba) | Rita jest zadowolona. | *Contente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | As minhas irmãs são ___. | solteiras | solteiro (zmień formę, jeśli trzeba) | Moje siostry są niezamężne. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *solteiras*.
p2 | A garrafa de vinho está ___. | vazia | vazio (zmień formę, jeśli trzeba) | Butelka wina jest pusta. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *vazia*.
p2 | Os copos já estão ___. | limpos | limpo (zmień formę, jeśli trzeba) | Szklanki są już czyste. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *limpos*.
p2 | As tuas mãos estão ___. | sujas | sujo (zmień formę, jeśli trzeba) | Twoje ręce są brudne. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *sujas*.
p2 | Ela usa sempre roupa ___. | simples | simples (zmień formę, jeśli trzeba) | Ona zawsze nosi proste ubrania. | *Simples* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | A minha avó já não é ___. | jovem | jovem (zmień formę, jeśli trzeba) | Moja babcia nie jest już młoda. | *Jovem* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | Os meus pais ainda são ___. | jovens | jovem (zmień formę, jeśli trzeba) | Moi rodzice są jeszcze młodzi. | *Jovem* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | É uma ___ notícia para todos. | boa | bom (zmień formę, jeśli trzeba) | To dobra wiadomość dla wszystkich. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *boa*.
p2 | Eles são ___ amigos do Pedro. | bons | bom (zmień formę, jeśli trzeba) | Oni są dobrymi przyjaciółmi Pedra. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *bons*.
p2 | As ___ ideias são simples. | boas | bom (zmień formę, jeśli trzeba) | Dobre pomysły są proste. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *boas*.
p2 | O carro ___ é muito caro. | alemão | alemão (zmień formę, jeśli trzeba) | Niemiecki samochód jest bardzo drogi. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *alemão*.
p2 | A cerveja ___ é famosa. | alemã | alemão (zmień formę, jeśli trzeba) | Niemieckie piwo jest słynne. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *alemã*.
p2 | Esta cadeira não é muito ___. | cómoda | cómodo (zmień formę, jeśli trzeba) | To krzesło nie jest zbyt wygodne. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *cómoda*.
p2 | O meu pai é um homem ___. | calmo | calmo (zmień formę, jeśli trzeba) | Mój tata to spokojny człowiek. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *calmo*.
p2 | As crianças estão muito ___ hoje. | nervosas | nervoso (zmień formę, jeśli trzeba) | Dzieci są dziś bardzo zdenerwowane. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *nervosas*.
p2 | A sopa está ___ e muito boa. | quente | quente (zmień formę, jeśli trzeba) | Zupa jest gorąca i bardzo dobra. | *Quente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | Os pratos ainda estão ___. | quentes | quente (zmień formę, jeśli trzeba) | Talerze są jeszcze gorące. | *Quente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej.
p2 | Os alunos novos são ___. | polacos | polaco (zmień formę, jeśli trzeba) | Nowi uczniowie są Polakami. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *polacos*.
p2 | A comida deste restaurante é ___. | cara | caro (zmień formę, jeśli trzeba) | Jedzenie w tej restauracji jest drogie. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *cara*.
p2 | As flores ___ são da Eva. | amarelas | amarelo (zmień formę, jeśli trzeba) | Żółte kwiaty należą do Evy. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *amarelas*.
p2 | Prefiro uma casa ___ no campo. | pequena | pequeno (zmień formę, jeśli trzeba) | Wolę mały dom na wsi. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *pequena*.
p2 | A tua resposta está ___. | errada | errado (zmień formę, jeśli trzeba) | Twoja odpowiedź jest błędna. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *errada*.
p2 | Os meus colegas são muito ___. | simpáticos | simpático (zmień formę, jeśli trzeba) | Moi koledzy są bardzo mili. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *simpáticos*.
p2 | Ele é um homem ___. | trabalhador | trabalhador (zmień formę, jeśli trzeba) | On jest pracowitym człowiekiem. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *trabalhador*.
u3 | ela tem olhos castanhos | Ona ma brązowe oczy. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *castanhos*. | castanho
u3 | tenho uma mala preta | Mam czarną walizkę. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *preta*. | preto
u3 | gosto de comida portuguesa | Lubię portugalskie jedzenie. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *portuguesa*. | português
u3 | os vinhos portugueses são bons | Portugalskie wina są dobre. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *portugueses*. | português
u3 | ele tem uma amiga inglesa | On ma angielską przyjaciółkę. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *inglesa*. | inglês
u3 | as minhas amigas são espanholas | Moje przyjaciółki są Hiszpankami. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *espanholas*. | espanhol
u3 | a professora de francês é francesa | Nauczycielka francuskiego jest Francuzką. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *francesa*. | franceses
u3 | moro numa rua muito calma | Mieszkam na bardzo spokojnej ulicy. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *calma*. | calmo
u3 | as noites de verão são curtas | Letnie noce są krótkie. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *curtas*. | curto
u3 | o tempo hoje está mau | Pogoda jest dziś zła. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *mau*. | maus
u3 | esta fruta é muito má | Te owoce są bardzo złe. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *má*. | mau
u3 | temos umas cadeiras velhas | Mamy stare krzesła. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *velhas*. | velho
u3 | a Marta tem o cabelo comprido | Marta ma długie włosy. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *comprido*. | comprida
u3 | as calças azuis são minhas | Niebieskie spodnie są moje. | *Azul* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | azul
u3 | as perguntas são muito difíceis | Pytania są bardzo trudne. | *Difícil* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | difícil
u3 | ela é uma mulher muito inteligente | Ona jest bardzo inteligentną kobietą. | *Inteligente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | inteligentes
u3 | os filhos dela são muito inteligentes | Jej dzieci są bardzo inteligentne. | *Inteligente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | inteligente
u3 | o meu irmão é muito magro | Mój brat jest bardzo szczupły. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *magro*. | magra
u3 | as sopas da avó são ótimas | Zupy babci są świetne. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *ótimas*. | ótimo
u3 | comprei uns sapatos vermelhos | Kupiłem czerwone buty. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *vermelhos*. | vermelho
u3 | a cozinha nova é muito moderna | Nowa kuchnia jest bardzo nowoczesna. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *moderna*. | moderno
u3 | Lisboa é uma cidade muito antiga | Lizbona to bardzo stare miasto. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *antiga*. | antigo
u3 | há umas praias bonitas no Algarve / no Algarve há umas praias bonitas | W Algarve są piękne plaże. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *bonitas*. | bonito
u3 | o elevador está ocupado outra vez | Winda znów jest zajęta. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *ocupado*. | ocupada
u3 | as minhas irmãs são solteiras | Moje siostry są niezamężne. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *solteiras*. | solteiro
u3 | a garrafa de vinho está vazia | Butelka wina jest pusta. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *vazia*. | vazio
u3 | os copos já estão limpos | Szklanki są już czyste. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *limpos*. | limpo
u3 | as tuas mãos estão sujas | Twoje ręce są brudne. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *sujas*. | sujo
u3 | ela usa sempre roupa simples | Ona zawsze nosi proste ubrania. | *Simples* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | simpla
u3 | a minha avó já não é jovem | Moja babcia nie jest już młoda. | *Jovem* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | jovens
u3 | os meus pais ainda são jovens | Moi rodzice są jeszcze młodzi. | *Jovem* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | jovem
u3 | é uma boa notícia para todos | To dobra wiadomość dla wszystkich. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *boa*. | bom
u3 | eles são bons amigos do Pedro | Oni są dobrymi przyjaciółmi Pedra. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *bons*. | bom
u3 | as boas ideias são simples | Dobre pomysły są proste. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *boas*. | bom
u3 | o carro alemão é muito caro | Niemiecki samochód jest bardzo drogi. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *alemão*. | alemã
u3 | a cerveja alemã é famosa | Niemieckie piwo jest słynne. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *alemã*. | alemão
u3 | esta cadeira não é muito cómoda | To krzesło nie jest zbyt wygodne. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *cómoda*. | cómodo
u3 | o meu pai é um homem calmo | Mój tata to spokojny człowiek. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *calmo*. | calma
u3 | as crianças estão muito nervosas hoje / hoje as crianças estão muito nervosas | Dzieci są dziś bardzo zdenerwowane. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *nervosas*. | nervoso
u3 | a sopa está quente e muito boa | Zupa jest gorąca i bardzo dobra. | *Quente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | quentes
u3 | os pratos ainda estão quentes | Talerze są jeszcze gorące. | *Quente* ma jedną formę dla obu rodzajów, zmienia się tylko w liczbie mnogiej. | quente
u3 | os alunos novos são polacos | Nowi uczniowie są Polakami. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *polacos*. | polaco
u3 | a comida deste restaurante é cara | Jedzenie w tej restauracji jest drogie. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *cara*. | caro
u3 | as flores amarelas são da Eva | Żółte kwiaty należą do Evy. | Rzeczownik jest żeński i stoi w liczbie mnogiej, więc *amarelas*. | amarelo
u3 | prefiro uma casa pequena no campo / no campo prefiro uma casa pequena | Wolę mały dom na wsi. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *pequena*. | pequeno
u3 | a tua resposta está errada | Twoja odpowiedź jest błędna. | Rzeczownik jest żeński i stoi w liczbie pojedynczej, więc *errada*. | errado
u3 | os meus colegas são muito simpáticos | Moi koledzy są bardzo mili. | Rzeczownik jest męski i stoi w liczbie mnogiej, więc *simpáticos*. | simpático
u3 | ele é um homem trabalhador | On jest pracowitym człowiekiem. | Rzeczownik jest męski i stoi w liczbie pojedynczej, więc *trabalhador*. | trabalhadora
@ przeczenie-pytania
w | ___ moras? No Porto. | Onde | Quando, Quem, Como | Gdzie mieszkasz? W Porto. | O miejsce pytasz *onde*.
w | ___ é aquele homem? É o Rui. | Quem | O que, Qual, Onde | Kim jest tamten mężczyzna? To Rui. | O osobę pytasz *quem*.
w | ___ irmãos tens? | Quantos | Quanto, Quantas, Quais | Ile masz rodzeństwa? | *Quantos* dopasowuje się do *irmãos*.
w | ___ custa o bilhete? | Quanto | Quantos, Quanta, Qual | Ile kosztuje bilet? | Przy cenie używasz niezmiennego *quanto*.
p | Eu ___ falo francês. | não | nie | Nie mówię po francusku. | *Não* stoi tuż przed czasownikiem.
p | De ___ és? Sou da Polónia. | onde | skąd | Skąd jesteś? Jestem z Polski. | „Skąd” to *de onde*.
p | ___ parte o comboio? Às dez. | Quando | kiedy | Kiedy odjeżdża pociąg? O dziesiątej. | O czas pytasz *quando*.
p | ___ estás? Estou bem. | Como | jak | Jak się masz? Dobrze. | „Jak” to *como*.
u | não, não tenho carro | Nie, nie mam samochodu. | *Não* pada dwa razy: jako odpowiedź i przed czasownikiem.
u | o que queres comer? | Co chcesz zjeść? | Pytanie zaczyna się od słowa pytającego.
w1 | ___ estás? | Onde | Quando, Quem, Como | Gdzie jesteś? | O miejsce pytasz *onde*.
w1 | ___ é ela? | Quem | O que, Onde, Qual | Kim ona jest? | O osobę pytasz *quem*.
w1 | ___ te chamas? | Como | Quando, Onde, Quem | Jak masz na imię? | O sposób pytasz *como*.
w1 | ___ custa? | Quanto | Quantos, Quantas, Qual | Ile to kosztuje? | Przy cenie i czasie używasz *quanto*.
w1 | ___ chegas? | Quando | Onde, Como, Quem | Kiedy przyjeżdżasz? | O czas pytasz *quando*.
w1 | ___ sei. | Não | Nunca de, Sem, Nada | Nie wiem. | *Não* stoi tuż przed czasownikiem.
w1 | ___ preferes? | Qual | Quais, Quem, Quanto | Który wolisz? | O jedną rzecz spośród wielu pytasz *qual*.
w1 | ___ quero café. | Não | Nunca de, Sem, Nada | Nie chcę kawy. | *Não* stoi tuż przed czasownikiem.
w1 | ___ trabalhas? | Onde | Quando, Quem, Como | Gdzie pracujesz? | O miejsce pytasz *onde*.
w1 | ___ comes? | O que | Quem, Qual, Quando | Co jesz? | O rzecz lub czynność pytasz *o que*.
w1 | ___ fala? | Quem | O que, Onde, Qual | Kto mówi? | O osobę pytasz *quem*.
w1 | ___ choras? | Porque | Quando, Quem, Qual | Dlaczego płaczesz? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?*
w1 | ___ tenho dinheiro. | Não | Nunca de, Sem, Nada | Nie mam pieniędzy. | *Não* stoi tuż przed czasownikiem.
w1 | ___ anos tens? | Quantos | Quantas, Quanto, Quais | Ile masz lat? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
w1 | ___ irmãs tens? | Quantas | Quantos, Quanta, Quais | Ile masz sióstr? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | ___ é tudo? | Quanto | Quantos, Quantas, Qual | Ile za wszystko? | Przy cenie i czasie używasz *quanto*.
w1 | ___ estudas português? | Porque | Quando, Quem, Qual | Dlaczego uczysz się portugalskiego? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?*
w1 | ___ é isto? | O que | Quem, Qual, Quando | Co to jest? | O rzecz lub czynność pytasz *o que*.
w1 | ___ está a sopa? | Como | Quando, Onde, Quem | Jaka jest zupa? | O sposób pytasz *como*.
w1 | ___ fica o hotel? | Onde | Quando, Quem, Como | Gdzie jest hotel? | O miejsce pytasz *onde*.
w1 | Ela ___ fala inglês. | não | nunca de, sem, nada | Ona nie mówi po angielsku. | *Não* stoi tuż przed czasownikiem.
w1 | ___ queres beber? | O que | Quem, Qual, Quando | Co chcesz pić? | O rzecz lub czynność pytasz *o que*.
w1 | ___ é o teu professor? | Quem | O que, Onde, Qual | Kto jest twoim nauczycielem? | O osobę pytasz *quem*.
w1 | ___ é o teu aniversário? | Quando | Onde, Como, Quem | Kiedy masz urodziny? | O czas pytasz *quando*.
w1 | ___ é a tua morada? | Qual | Quais, Quem, Quanto | Jaki jest twój adres? | O jedną rzecz spośród wielu pytasz *qual*.
w1 | ___ são os teus livros? | Quais | Qual, Quem, Quantos | Które książki są twoje? | Przy liczbie mnogiej *qual* zmienia się w *quais*.
w1 | Nós ___ temos tempo hoje. | não | nunca de, sem, nada | Nie mamy dziś czasu. | *Não* stoi tuż przed czasownikiem.
w1 | ___ está a minha mala? | Onde | Quando, Quem, Como | Gdzie jest moja walizka? | O miejsce pytasz *onde*.
w1 | ___ se diz isto em português? | Como | Quando, Onde, Quem | Jak to się mówi po portugalsku? | O sposób pytasz *como*.
w1 | ___ não vens connosco? | Porque | Quando, Quem, Qual | Dlaczego nie idziesz z nami? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?*
w1 | ___ livros tens em casa? | Quantos | Quantas, Quanto, Quais | Ile masz książek w domu? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
w1 | ___ pessoas vêm ao jantar? | Quantas | Quantos, Quanta, Quais | Ile osób przyjdzie na kolację? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | Eu ___ gosto de peixe. | não | nunca de, sem, nada | Nie lubię ryb. | *Não* stoi tuż przed czasownikiem.
w1 | ___ abre a loja? | Quando | Onde, Como, Quem | Kiedy otwiera się sklep? | O czas pytasz *quando*.
w1 | ___ fazes ao sábado? | O que | Quem, Qual, Quando | Co robisz w soboty? | O rzecz lub czynność pytasz *o que*.
w1 | ___ abre a porta? | Quem | O que, Onde, Qual | Kto otwiera drzwi? | O osobę pytasz *quem*.
w1 | ___ começa a aula de português? | Quando | Onde, Como, Quem | Kiedy zaczyna się lekcja portugalskiego? | O czas pytasz *quando*.
w1 | ___ é o teu número? | Qual | Quais, Quem, Quanto | Jaki jest twój numer? | O jedną rzecz spośród wielu pytasz *qual*.
w1 | ___ são as cores da bandeira? | Quais | Qual, Quem, Quantos | Jakie są kolory flagi? | Przy liczbie mnogiej *qual* zmienia się w *quais*.
w1 | O Rui ___ está em casa. | não | nunca de, sem, nada | Ruiego nie ma w domu. | *Não* stoi tuż przed czasownikiem.
w1 | ___ posso comprar um bilhete? | Onde | Quando, Quem, Como | Gdzie mogę kupić bilet? | O miejsce pytasz *onde*.
w1 | ___ vais para o trabalho? | Como | Quando, Onde, Quem | Jak jeździsz do pracy? | O sposób pytasz *como*.
w1 | ___ tempo dura o filme? | Quanto | Quantos, Quantas, Qual | Ile czasu trwa film? | Przy cenie i czasie używasz *quanto*.
w1 | ___ água bebes por dia? | Quanta | Quanto, Quantos, Quantas | Ile wody pijesz dziennie? | *Quanta* dopasowuje się do rzeczownika żeńskiego.
w1 | ___ está a loja fechada? | Porque | Quando, Quem, Qual | Dlaczego sklep jest zamknięty? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?*
w1 | Eles ___ querem ir à praia. | não | nunca de, sem, nada | Oni nie chcą iść na plażę. | *Não* stoi tuż przed czasownikiem.
p2 | ___ estás? | Onde | gdzie | Gdzie jesteś? | O miejsce pytasz *onde*.
p2 | ___ é ela? | Quem | kto | Kim ona jest? | O osobę pytasz *quem*.
p2 | ___ te chamas? | Como | jak | Jak masz na imię? | O sposób pytasz *como*.
p2 | ___ custa? | Quanto | ile | Ile to kosztuje? | Przy cenie i czasie używasz *quanto*.
p2 | ___ chegas? | Quando | kiedy | Kiedy przyjeżdżasz? | O czas pytasz *quando*.
p2 | ___ sei. | Não | nie | Nie wiem. | *Não* stoi tuż przed czasownikiem.
p2 | ___ preferes? | Qual | który, jaki | Który wolisz? | O jedną rzecz spośród wielu pytasz *qual*.
p2 | ___ quero café. | Não | nie | Nie chcę kawy. | *Não* stoi tuż przed czasownikiem.
p2 | ___ trabalhas? | Onde | gdzie | Gdzie pracujesz? | O miejsce pytasz *onde*.
p2 | ___ comes? | O que / Que | co | Co jesz? | O rzecz lub czynność pytasz *o que*.
p2 | ___ fala? | Quem | kto | Kto mówi? | O osobę pytasz *quem*.
p2 | ___ choras? | Porque / Por que | dlaczego | Dlaczego płaczesz? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?*
p2 | ___ tenho dinheiro. | Não | nie | Nie mam pieniędzy. | *Não* stoi tuż przed czasownikiem.
p2 | ___ anos tens? | Quantos | ile | Ile masz lat? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | ___ irmãs tens? | Quantas | ile | Ile masz sióstr? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | ___ é tudo? | Quanto | ile | Ile za wszystko? | Przy cenie i czasie używasz *quanto*.
p2 | ___ estudas português? | Porque / Por que | dlaczego | Dlaczego uczysz się portugalskiego? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?*
p2 | ___ é isto? | O que / Que | co | Co to jest? | O rzecz lub czynność pytasz *o que*.
p2 | ___ está a sopa? | Como | jak | Jaka jest zupa? | O sposób pytasz *como*.
p2 | ___ fica o hotel? | Onde | gdzie | Gdzie jest hotel? | O miejsce pytasz *onde*.
p2 | Ela ___ fala inglês. | não | nie | Ona nie mówi po angielsku. | *Não* stoi tuż przed czasownikiem.
p2 | ___ queres beber? | O que / Que | co | Co chcesz pić? | O rzecz lub czynność pytasz *o que*.
p2 | ___ línguas fala o teu pai? | Quantas | ile | Iloma językami mówi twój tata? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | ___ voltas para a Polónia? | Quando | kiedy | Kiedy wracasz do Polski? | O czas pytasz *quando*.
p2 | A minha avó ___ tem telemóvel. | não | nie | Moja babcia nie ma komórki. | *Não* stoi tuż przed czasownikiem.
p2 | ___ fica a casa de banho? | Onde | gdzie | Gdzie jest toaleta? | O miejsce pytasz *onde*.
p2 | ___ destes casacos é o teu? | Qual | który, jaki | Która z tych kurtek jest twoja? | O jedną rzecz spośród wielu pytasz *qual*.
p2 | ___ é a tua nova casa? | Como | jak | Jaki jest twój nowy dom? | O sposób pytasz *como*.
p2 | ___ cafés bebes por dia? | Quantos | ile | Ile kaw pijesz dziennie? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | Hoje ___ vou trabalhar. | não | nie | Dziś nie idę do pracy. | *Não* stoi tuż przed czasownikiem.
p2 | ___ está dentro da mala? | O que / Que | co | Co jest w walizce? | O rzecz lub czynność pytasz *o que*.
p2 | ___ são aqueles rapazes? | Quem | kto | Kim są tamci chłopcy? | O osobę pytasz *quem*.
p2 | ___ custam estes sapatos? | Quanto | ile | Ile kosztują te buty? | Przy cenie i czasie używasz *quanto*.
p2 | ___ partem os teus pais? | Quando | kiedy | Kiedy wyjeżdżają twoi rodzice? | O czas pytasz *quando*.
p2 | Tu ___ comes carne? | não | nie | Nie jesz mięsa? | *Não* stoi tuż przed czasownikiem.
p2 | ___ moram os teus avós? | Onde | gdzie | Gdzie mieszkają twoi dziadkowie? | O miejsce pytasz *onde*.
p2 | ___ são os teus filmes preferidos? | Quais | które, jakie | Jakie są twoje ulubione filmy? | Przy liczbie mnogiej *qual* zmienia się w *quais*.
p2 | ___ horas dormes por noite? | Quantas | ile | Ile godzin śpisz w nocy? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | Este autocarro ___ vai para o centro. | não | nie | Ten autobus nie jedzie do centrum. | *Não* stoi tuż przed czasownikiem.
p2 | ___ está o tempo em Lisboa? | Como | jak | Jaka jest pogoda w Lizbonie? | O sposób pytasz *como*.
p2 | ___ faz o almoço ao domingo? | Quem | kto | Kto robi obiad w niedziele? | O osobę pytasz *quem*.
p2 | ___ vais fazer no verão? | O que / Que | co | Co będziesz robić latem? | O rzecz lub czynność pytasz *o que*.
p2 | ___ é o melhor café da cidade? | Qual | który, jaki | Jaka jest najlepsza kawiarnia w mieście? | O jedną rzecz spośród wielu pytasz *qual*.
p2 | ___ dias tem o mês de maio? | Quantos | ile | Ile dni ma maj? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | Vocês ___ conhecem a minha irmã? | não | nie | Nie znacie mojej siostry? | *Não* stoi tuż przed czasownikiem.
p2 | ___ é que vocês jantam hoje? | Onde | gdzie | Gdzie jecie dziś kolację? | O miejsce pytasz *onde*.
u3 | quem é o teu professor? | Kto jest twoim nauczycielem? | O osobę pytasz *quem*. | onde
u3 | quando é o teu aniversário? | Kiedy masz urodziny? | O czas pytasz *quando*. | onde
u3 | qual é a tua morada? | Jaki jest twój adres? | O jedną rzecz spośród wielu pytasz *qual*. | quais
u3 | quais são os teus livros? | Które książki są twoje? | Przy liczbie mnogiej *qual* zmienia się w *quais*. | qual
u3 | nós não temos tempo hoje / hoje nós não temos tempo | Nie mamy dziś czasu. | *Não* stoi tuż przed czasownikiem. | sem
u3 | onde está a minha mala? | Gdzie jest moja walizka? | O miejsce pytasz *onde*. | quando
u3 | como se diz isto em português? / em português como se diz isto? | Jak to się mówi po portugalsku? | O sposób pytasz *como*. | quando
u3 | porque não vens connosco? | Dlaczego nie idziesz z nami? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?* | quando
u3 | quantos livros tens em casa? / em casa quantos livros tens? | Ile masz książek w domu? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | quantas
u3 | quantas pessoas vêm ao jantar? / ao jantar quantas pessoas vêm? | Ile osób przyjdzie na kolację? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | quantos
u3 | eu não gosto de peixe | Nie lubię ryb. | *Não* stoi tuż przed czasownikiem. | sem
u3 | quando abre a loja? | Kiedy otwiera się sklep? | O czas pytasz *quando*. | onde
u3 | o que fazes ao sábado? / ao sábado o que fazes? | Co robisz w soboty? | O rzecz lub czynność pytasz *o que*. | quem
u3 | quem abre a porta? | Kto otwiera drzwi? | O osobę pytasz *quem*. | onde
u3 | quando começa a aula de português? | Kiedy zaczyna się lekcja portugalskiego? | O czas pytasz *quando*. | onde
u3 | qual é o teu número? | Jaki jest twój numer? | O jedną rzecz spośród wielu pytasz *qual*. | quais
u3 | quais são as cores da bandeira? | Jakie są kolory flagi? | Przy liczbie mnogiej *qual* zmienia się w *quais*. | qual
u3 | o Rui não está em casa / em casa o Rui não está | Ruiego nie ma w domu. | *Não* stoi tuż przed czasownikiem. | sem
u3 | onde posso comprar um bilhete? | Gdzie mogę kupić bilet? | O miejsce pytasz *onde*. | quando
u3 | como vais para o trabalho? | Jak jeździsz do pracy? | O sposób pytasz *como*. | quando
u3 | quanto tempo dura o filme? | Ile czasu trwa film? | Przy cenie i czasie używasz *quanto*. | quantos
u3 | quanta água bebes por dia? | Ile wody pijesz dziennie? | *Quanta* dopasowuje się do rzeczownika żeńskiego. | quanto
u3 | porque está a loja fechada? | Dlaczego sklep jest zamknięty? | O przyczynę pytasz *porque*, a samo „Dlaczego?” to *Porquê?* | quando
u3 | eles não querem ir à praia / à praia eles não querem ir | Oni nie chcą iść na plażę. | *Não* stoi tuż przed czasownikiem. | sem
u3 | quantas línguas fala o teu pai? | Iloma językami mówi twój tata? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | quantos
u3 | quando voltas para a Polónia? | Kiedy wracasz do Polski? | O czas pytasz *quando*. | onde
u3 | a minha avó não tem telemóvel | Moja babcia nie ma komórki. | *Não* stoi tuż przed czasownikiem. | sem
u3 | onde fica a casa de banho? | Gdzie jest toaleta? | O miejsce pytasz *onde*. | quando
u3 | qual destes casacos é o teu? | Która z tych kurtek jest twoja? | O jedną rzecz spośród wielu pytasz *qual*. | quais
u3 | como é a tua nova casa? | Jaki jest twój nowy dom? | O sposób pytasz *como*. | quando
u3 | quantos cafés bebes por dia? | Ile kaw pijesz dziennie? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | quantas
u3 | hoje não vou trabalhar / não vou trabalhar hoje | Dziś nie idę do pracy. | *Não* stoi tuż przed czasownikiem. | sem
u3 | o que está dentro da mala? | Co jest w walizce? | O rzecz lub czynność pytasz *o que*. | quem
u3 | quem são aqueles rapazes? | Kim są tamci chłopcy? | O osobę pytasz *quem*. | onde
u3 | quanto custam estes sapatos? | Ile kosztują te buty? | Przy cenie i czasie używasz *quanto*. | quantos
u3 | quando partem os teus pais? | Kiedy wyjeżdżają twoi rodzice? | O czas pytasz *quando*. | onde
u3 | tu não comes carne? | Nie jesz mięsa? | *Não* stoi tuż przed czasownikiem. | sem
u3 | onde moram os teus avós? | Gdzie mieszkają twoi dziadkowie? | O miejsce pytasz *onde*. | quando
u3 | quais são os teus filmes preferidos? | Jakie są twoje ulubione filmy? | Przy liczbie mnogiej *qual* zmienia się w *quais*. | qual
u3 | quantas horas dormes por noite? | Ile godzin śpisz w nocy? | *Quantas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | quantos
u3 | este autocarro não vai para o centro | Ten autobus nie jedzie do centrum. | *Não* stoi tuż przed czasownikiem. | sem
u3 | como está o tempo em Lisboa? / em Lisboa como está o tempo? | Jaka jest pogoda w Lizbonie? | O sposób pytasz *como*. | quando
u3 | quem faz o almoço ao domingo? / ao domingo quem faz o almoço? | Kto robi obiad w niedziele? | O osobę pytasz *quem*. | onde
u3 | o que vais fazer no verão? / no verão o que vais fazer? | Co będziesz robić latem? | O rzecz lub czynność pytasz *o que*. | quem
u3 | qual é o melhor café da cidade? | Jaka jest najlepsza kawiarnia w mieście? | O jedną rzecz spośród wielu pytasz *qual*. | quais
u3 | quantos dias tem o mês de maio? | Ile dni ma maj? | *Quantos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | quantas
u3 | vocês não conhecem a minha irmã? | Nie znacie mojej siostry? | *Não* stoi tuż przed czasownikiem. | sem
u3 | onde é que vocês jantam hoje? / hoje onde é que vocês jantam? | Gdzie jecie dziś kolację? | O miejsce pytasz *onde*. | quando
@ estar
w | Hoje eu ___ cansado. | estou | sou, está, estás | Dziś jestem zmęczony. | Zmęczenie to stan w danej chwili, więc *estar*.
w | A minha mãe ___ professora. | é | está, és, estão | Moja mama jest nauczycielką. | Zawód to tożsamość, więc *ser*.
w | O café ___ frio. Não o quero. | está | é, são, estás | Kawa jest zimna. Nie chcę jej. | Temperatura tej kawy to stan chwilowy.
w | O hotel ___ no centro. | fica | tem, são, estão | Hotel jest w centrum. | O położeniu budynków mówi się z *ficar* lub *ser*.
w | As chaves ___ na mesa. | estão | são, está, é | Klucze są na stole. | Miejsce, w którym leży rzecz, wymaga *estar*.
p | Tu ___ em casa? | estás | estar | Jesteś w domu? | Forma dla *tu* to *estás*.
p | Nós ___ na praia. | estamos | estar | Jesteśmy na plaży. | Forma dla *nós* to *estamos*.
p | A Ana ___ doente. | está | estar | Ana jest chora. | Choroba to stan, więc *está*.
u | eles estão no restaurante | Oni są w restauracji. | Forma dla *eles* to *estão*.
u | sou português mas estou na Polónia / estou na Polónia mas sou português | Jestem Portugalczykiem, ale jestem w Polsce. | Pochodzenie to *ser*, a miejsce pobytu to *estar*.
w1 | Eu ___ bem. | estou | sou, estás, é | U mnie dobrze. | To stan w danej chwili, więc *estar*. Dla *eu* to *estou*.
w1 | Tu ___ cansado? | estás | és, está, somos | Jesteś zmęczony? | To stan w danej chwili, więc *estar*. Dla *tu* to *estás*.
w1 | Eles ___ doentes. | estão | são, estou, és | Oni są chorzy. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
w1 | Eu ___ polaco. | sou | estou, és, está | Jestem Polakiem. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eu* to *sou*.
w1 | Hoje ___ sol. | está | é, estamos, são | Dziś świeci słońce. | O pogodzie mówi się z *estar*. Dla *ele / ela* to *está*.
w1 | ___ muito calor. | Está | É, Estamos, São | Jest bardzo gorąco. | O pogodzie mówi się z *estar*. Dla *ele / ela* to *está*.
w1 | Nós ___ irmãos. | somos | estamos, são, estou | Jesteśmy rodzeństwem. | Tożsamość i zawód wyraża się przez *ser*. Dla *nós* to *somos*.
w1 | Onde ___? | estás | és, está, somos | Gdzie jesteś? | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *tu* to *estás*.
w1 | De onde ___? | és | estás, é, estamos | Skąd jesteś? | Pochodzenie i narodowość wyraża się przez *ser*. Dla *tu* to *és*.
w1 | Hoje ___ domingo. | é | está, somos, estão | Dziś jest niedziela. | Czas i datę podaje się z *ser*. Dla *ele / ela* to *é*.
w1 | ___ oito horas. | São | Estão, Sou, Estás | Jest ósma. | Czas i datę podaje się z *ser*. Dla *eles / elas / vocês* to *são*.
w1 | Ele ___ em casa. | está | é, estamos, são | On jest w domu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*.
w1 | Nós ___ no café. | estamos | somos, estão, sou | Jesteśmy w kawiarni. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *nós* to *estamos*.
w1 | A Ana ___ médica. | é | está, somos, estão | Ana jest lekarką. | Tożsamość i zawód wyraża się przez *ser*. Dla *ele / ela* to *é*.
w1 | A sopa ___ fria. | está | é, estamos, são | Zupa jest zimna. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | O gelo ___ frio. | é | está, somos, estão | Lód jest zimny. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
w1 | A porta ___ aberta. | está | é, estamos, são | Drzwi są otwarte. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | A casa ___ grande. | é | está, somos, estão | Dom jest duży. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
w1 | As lojas ___ fechadas. | estão | são, estou, és | Sklepy są zamknięte. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
w1 | Os livros ___ caros. | são | estão, sou, estás | Książki są drogie. | To cecha stała, więc *ser*. Dla *eles / elas / vocês* to *são*.
w1 | O café ___ quente. | está | é, estamos, são | Kawa jest gorąca. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | Eu ___ no autocarro. | estou | sou, estás, é | Jestem w autobusie. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eu* to *estou*.
w1 | O meu irmão ___ no hospital. | está | é, estamos, são | Mój brat jest w szpitalu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*.
w1 | A minha irmã ___ muito alta. | é | está, somos, estão | Moja siostra jest bardzo wysoka. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
w1 | Eu ___ contente com a casa. | estou | sou, estás, é | Jestem zadowolony z domu. | To stan w danej chwili, więc *estar*. Dla *eu* to *estou*.
w1 | Tu ___ uma pessoa simpática. | és | estás, é, estamos | Jesteś miłą osobą. | To cecha stała, więc *ser*. Dla *tu* to *és*.
w1 | O gato ___ debaixo da mesa. | está | é, estamos, são | Kot jest pod stołem. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*.
w1 | Este carro ___ do meu pai. | é | está, somos, estão | Ten samochód należy do mojego taty. | Własność wyraża się przez *ser de*. Dla *ele / ela* to *é*.
w1 | Nós ___ com muita fome. | estamos | somos, estão, sou | Jesteśmy bardzo głodni. | To stan w danej chwili, więc *estar*. Dla *nós* to *estamos*.
w1 | Os meus avós ___ de Coimbra. | são | estão, sou, estás | Moi dziadkowie są z Coimbry. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*.
w1 | As crianças ___ na escola. | estão | são, estou, és | Dzieci są w szkole. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*.
w1 | O exame ___ na sexta-feira. | é | está, somos, estão | Egzamin jest w piątek. | Czas i datę podaje się z *ser*. Dla *ele / ela* to *é*.
w1 | A Marta ___ triste hoje. | está | é, estamos, são | Marta jest dziś smutna. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | A Marta ___ uma mulher feliz. | é | está, somos, estão | Marta jest szczęśliwą kobietą. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
w1 | Os copos ___ no armário. | estão | são, estou, és | Szklanki są w szafce. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*.
w1 | O chá já ___ pronto. | está | é, estamos, são | Herbata jest już gotowa. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | Eu não ___ em Lisboa. | estou | sou, estás, é | Nie jestem w Lizbonie. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eu* to *estou*.
w1 | Tu ___ muito bonita hoje. | estás | és, está, somos | Bardzo ładnie dziś wyglądasz. | To stan w danej chwili, więc *estar*. Dla *tu* to *estás*.
w1 | O teu cão ___ muito inteligente. | é | está, somos, estão | Twój pies jest bardzo inteligentny. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
w1 | O Pedro ___ ao telefone. | está | é, estamos, são | Pedro rozmawia przez telefon. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | As chaves não ___ na mala. | estão | são, estou, és | Kluczy nie ma w walizce. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*.
w1 | Os vizinhos ___ franceses. | são | estão, sou, estás | Sąsiedzi są Francuzami. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*.
w1 | Vocês ___ prontos para sair? | estão | são, estou, és | Jesteście gotowi do wyjścia? | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
w1 | Vocês ___ professores nesta escola? | são | estão, sou, estás | Jesteście nauczycielami w tej szkole? | Tożsamość i zawód wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*.
w1 | A água do mar ___ fria hoje. | está | é, estamos, são | Woda w morzu jest dziś zimna. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
w1 | Lisboa ___ a capital de Portugal. | é | está, somos, estão | Lizbona jest stolicą Portugalii. | Tożsamość i zawód wyraża się przez *ser*. Dla *ele / ela* to *é*.
p2 | Eu ___ bem. | estou | ser lub estar | U mnie dobrze. | To stan w danej chwili, więc *estar*. Dla *eu* to *estou*.
p2 | Tu ___ cansado? | estás | ser lub estar | Jesteś zmęczony? | To stan w danej chwili, więc *estar*. Dla *tu* to *estás*.
p2 | Eles ___ doentes. | estão | ser lub estar | Oni są chorzy. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
p2 | Eu ___ polaco. | sou | ser lub estar | Jestem Polakiem. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eu* to *sou*.
p2 | Hoje ___ sol. | está | ser lub estar | Dziś świeci słońce. | O pogodzie mówi się z *estar*. Dla *ele / ela* to *está*.
p2 | ___ muito calor. | Está | ser lub estar | Jest bardzo gorąco. | O pogodzie mówi się z *estar*. Dla *ele / ela* to *está*.
p2 | Nós ___ irmãos. | somos | ser lub estar | Jesteśmy rodzeństwem. | Tożsamość i zawód wyraża się przez *ser*. Dla *nós* to *somos*.
p2 | Onde ___? | estás | ser lub estar | Gdzie jesteś? | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *tu* to *estás*.
p2 | De onde ___? | és | ser lub estar | Skąd jesteś? | Pochodzenie i narodowość wyraża się przez *ser*. Dla *tu* to *és*.
p2 | Hoje ___ domingo. | é | ser lub estar | Dziś jest niedziela. | Czas i datę podaje się z *ser*. Dla *ele / ela* to *é*.
p2 | ___ oito horas. | São | ser lub estar | Jest ósma. | Czas i datę podaje się z *ser*. Dla *eles / elas / vocês* to *são*.
p2 | Ele ___ em casa. | está | ser lub estar | On jest w domu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*.
p2 | Nós ___ no café. | estamos | ser lub estar | Jesteśmy w kawiarni. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *nós* to *estamos*.
p2 | A Ana ___ médica. | é | ser lub estar | Ana jest lekarką. | Tożsamość i zawód wyraża się przez *ser*. Dla *ele / ela* to *é*.
p2 | A sopa ___ fria. | está | ser lub estar | Zupa jest zimna. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | O gelo ___ frio. | é | ser lub estar | Lód jest zimny. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
p2 | A porta ___ aberta. | está | ser lub estar | Drzwi są otwarte. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | A casa ___ grande. | é | ser lub estar | Dom jest duży. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
p2 | As lojas ___ fechadas. | estão | ser lub estar | Sklepy są zamknięte. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
p2 | Os livros ___ caros. | são | ser lub estar | Książki są drogie. | To cecha stała, więc *ser*. Dla *eles / elas / vocês* to *são*.
p2 | O café ___ quente. | está | ser lub estar | Kawa jest gorąca. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | Eu ___ no autocarro. | estou | ser lub estar | Jestem w autobusie. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eu* to *estou*.
p2 | Eu e o Rui ___ bons amigos. | somos | ser lub estar | Ja i Rui jesteśmy dobrymi przyjaciółmi. | Tożsamość i zawód wyraża się przez *ser*. Dla *nós* to *somos*.
p2 | O elevador não ___ a funcionar. | está | ser lub estar | Winda nie działa. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | A mesa da cozinha ___ de madeira. | é | ser lub estar | Stół w kuchni jest z drewna. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
p2 | Tu ___ sentado no meu lugar. | estás | ser lub estar | Siedzisz na moim miejscu. | To stan w danej chwili, więc *estar*. Dla *tu* to *estás*.
p2 | Os meus sapatos ___ sujos. | estão | ser lub estar | Moje buty są brudne. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
p2 | O meu chefe ___ um homem calmo. | é | ser lub estar | Mój szef to spokojny człowiek. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
p2 | O bebé ___ muito calmo agora. | está | ser lub estar | Dzidziuś jest teraz bardzo spokojny. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | O médico não ___ no hospital hoje. | está | ser lub estar | Lekarza nie ma dziś w szpitalu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*.
p2 | A mala preta ___ da Ana. | é | ser lub estar | Czarna walizka należy do Any. | Własność wyraża się przez *ser de*. Dla *ele / ela* to *é*.
p2 | Eu ___ nervoso por causa do exame. | estou | ser lub estar | Denerwuję się egzaminem. | To stan w danej chwili, więc *estar*. Dla *eu* to *estou*.
p2 | As ruas ___ cheias de turistas. | estão | ser lub estar | Ulice są pełne turystów. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*.
p2 | Os turistas ___ quase todos alemães. | são | ser lub estar | Prawie wszyscy turyści są Niemcami. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*.
p2 | Nós não ___ em casa à noite. | estamos | ser lub estar | Wieczorem nie ma nas w domu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *nós* to *estamos*.
p2 | O jantar ___ na mesa. | está | ser lub estar | Kolacja jest na stole. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*.
p2 | Tu ___ mais velho do que eu? | és | ser lub estar | Jesteś starszy ode mnie? | To cecha stała, więc *ser*. Dla *tu* to *és*.
p2 | No inverno ___ sempre frio aqui. | está | ser lub estar | Zimą jest tu zawsze zimno. | O pogodzie mówi się z *estar*. Dla *ele / ela* to *está*.
p2 | O meu quarto ___ limpo. | está | ser lub estar | Mój pokój jest czysty. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | Eu ___ estudante e trabalho à noite. | sou | ser lub estar | Jestem studentem i pracuję w nocy. | Tożsamość i zawód wyraża się przez *ser*. Dla *eu* to *sou*.
p2 | Os livros ___ em cima da cama. | estão | ser lub estar | Książki są na łóżku. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*.
p2 | A fruta ___ muito cara esta semana. | está | ser lub estar | Owoce są w tym tygodniu bardzo drogie. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
p2 | O português ___ uma língua bonita. | é | ser lub estar | Portugalski to piękny język. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*.
p2 | Vocês ___ aqui há muito tempo? | estão | ser lub estar | Jesteście tu od dawna? | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*.
p2 | Estas flores ___ da minha mãe. | são | ser lub estar | Te kwiaty należą do mojej mamy. | Własność wyraża się przez *ser de*. Dla *eles / elas / vocês* to *são*.
p2 | O teu irmão ainda ___ doente? | está | ser lub estar | Czy twój brat jest jeszcze chory? | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*.
u3 | o meu irmão está no hospital / no hospital o meu irmão está | Mój brat jest w szpitalu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*. | estamos
u3 | a minha irmã é muito alta | Moja siostra jest bardzo wysoka. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*. | está
u3 | eu estou contente com a casa | Jestem zadowolony z domu. | To stan w danej chwili, więc *estar*. Dla *eu* to *estou*. | sou
u3 | tu és uma pessoa simpática | Jesteś miłą osobą. | To cecha stała, więc *ser*. Dla *tu* to *és*. | estás
u3 | o gato está debaixo da mesa | Kot jest pod stołem. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*. | estamos
u3 | este carro é do meu pai | Ten samochód należy do mojego taty. | Własność wyraża się przez *ser de*. Dla *ele / ela* to *é*. | está
u3 | nós estamos com muita fome | Jesteśmy bardzo głodni. | To stan w danej chwili, więc *estar*. Dla *nós* to *estamos*. | somos
u3 | os meus avós são de Coimbra | Moi dziadkowie są z Coimbry. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*. | estão
u3 | as crianças estão na escola / na escola as crianças estão | Dzieci są w szkole. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | o exame é na sexta-feira / na sexta-feira o exame é | Egzamin jest w piątek. | Czas i datę podaje się z *ser*. Dla *ele / ela* to *é*. | está
u3 | a Marta está triste hoje / hoje a Marta está triste | Marta jest dziś smutna. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | a Marta é uma mulher feliz | Marta jest szczęśliwą kobietą. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*. | está
u3 | os copos estão no armário / no armário os copos estão | Szklanki są w szafce. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | o chá já está pronto | Herbata jest już gotowa. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | eu não estou em Lisboa / em Lisboa eu não estou | Nie jestem w Lizbonie. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eu* to *estou*. | sou
u3 | tu estás muito bonita hoje / hoje tu estás muito bonita | Bardzo ładnie dziś wyglądasz. | To stan w danej chwili, więc *estar*. Dla *tu* to *estás*. | está
u3 | o teu cão é muito inteligente | Twój pies jest bardzo inteligentny. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*. | está
u3 | o Pedro está ao telefone / ao telefone o Pedro está | Pedro rozmawia przez telefon. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | as chaves não estão na mala / na mala as chaves não estão | Kluczy nie ma w walizce. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | os vizinhos são franceses | Sąsiedzi są Francuzami. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*. | estão
u3 | vocês estão prontos para sair? | Jesteście gotowi do wyjścia? | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | vocês são professores nesta escola? / nesta escola vocês são professores? | Jesteście nauczycielami w tej szkole? | Tożsamość i zawód wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*. | estão
u3 | a água do mar está fria hoje / hoje a água do mar está fria | Woda w morzu jest dziś zimna. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | Lisboa é a capital de Portugal | Lizbona jest stolicą Portugalii. | Tożsamość i zawód wyraża się przez *ser*. Dla *ele / ela* to *é*. | está
u3 | eu e o Rui somos bons amigos | Ja i Rui jesteśmy dobrymi przyjaciółmi. | Tożsamość i zawód wyraża się przez *ser*. Dla *nós* to *somos*. | estamos
u3 | o elevador não está a funcionar | Winda nie działa. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | a mesa da cozinha é de madeira | Stół w kuchni jest z drewna. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*. | está
u3 | tu estás sentado no meu lugar / no meu lugar tu estás sentado | Siedzisz na moim miejscu. | To stan w danej chwili, więc *estar*. Dla *tu* to *estás*. | está
u3 | os meus sapatos estão sujos | Moje buty są brudne. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | o meu chefe é um homem calmo | Mój szef to spokojny człowiek. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*. | está
u3 | o bebé está muito calmo agora / agora o bebé está muito calmo | Dzidziuś jest teraz bardzo spokojny. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | o médico não está no hospital hoje / hoje o médico não está no hospital / no hospital hoje o médico não está | Lekarza nie ma dziś w szpitalu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*. | estamos
u3 | a mala preta é da Ana | Czarna walizka należy do Any. | Własność wyraża się przez *ser de*. Dla *ele / ela* to *é*. | está
u3 | eu estou nervoso por causa do exame | Denerwuję się egzaminem. | To stan w danej chwili, więc *estar*. Dla *eu* to *estou*. | sou
u3 | as ruas estão cheias de turistas | Ulice są pełne turystów. | To stan w danej chwili, więc *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | os turistas são quase todos alemães | Prawie wszyscy turyści są Niemcami. | Pochodzenie i narodowość wyraża się przez *ser*. Dla *eles / elas / vocês* to *são*. | estão
u3 | nós não estamos em casa à noite / à noite nós não estamos em casa / em casa à noite nós não estamos | Wieczorem nie ma nas w domu. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *nós* to *estamos*. | somos
u3 | o jantar está na mesa / na mesa o jantar está | Kolacja jest na stole. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *ele / ela* to *está*. | estamos
u3 | tu és mais velho do que eu? | Jesteś starszy ode mnie? | To cecha stała, więc *ser*. Dla *tu* to *és*. | estás
u3 | no inverno está sempre frio aqui / está sempre frio aqui no inverno | Zimą jest tu zawsze zimno. | O pogodzie mówi się z *estar*. Dla *ele / ela* to *está*. | estamos
u3 | o meu quarto está limpo | Mój pokój jest czysty. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | eu sou estudante e trabalho à noite / à noite eu sou estudante e trabalho | Jestem studentem i pracuję w nocy. | Tożsamość i zawód wyraża się przez *ser*. Dla *eu* to *sou*. | estou
u3 | os livros estão em cima da cama / em cima da cama os livros estão | Książki są na łóżku. | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | a fruta está muito cara esta semana / esta semana a fruta está muito cara | Owoce są w tym tygodniu bardzo drogie. | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
u3 | o português é uma língua bonita | Portugalski to piękny język. | To cecha stała, więc *ser*. Dla *ele / ela* to *é*. | está
u3 | vocês estão aqui há muito tempo? | Jesteście tu od dawna? | Miejsce, w którym ktoś lub coś się teraz znajduje, wymaga *estar*. Dla *eles / elas / vocês* to *estão*. | são
u3 | estas flores são da minha mãe | Te kwiaty należą do mojej mamy. | Własność wyraża się przez *ser de*. Dla *eles / elas / vocês* to *são*. | estão
u3 | o teu irmão ainda está doente? | Czy twój brat jest jeszcze chory? | To stan w danej chwili, więc *estar*. Dla *ele / ela* to *está*. | estamos
@ ter
w | Eu ___ dois gatos. | tenho | tem, tens, sou | Mam dwa koty. | Forma dla *eu* to *tenho*.
w | Quantos anos ___? | tens | és, tem, estás | Ile masz lat? | O wieku mówi się z *ter*, tak jak po polsku „mam … lat”.
w | Eles ___ uma casa grande. | têm | tem, temos, tens | Oni mają duży dom. | W liczbie mnogiej *têm* ma daszek.
w | Ela ___ fome. | tem | está, é, têm | Ona jest głodna. | Głód wyraża się przez *ter fome*.
p | Nós não ___ tempo. | temos | ter | Nie mamy czasu. | Forma dla *nós* to *temos*.
p | O meu filho ___ cinco anos. | tem | ter | Mój syn ma pięć lat. | *Tem* bez daszka, bo mowa o jednej osobie.
p | Eu ___ frio. | tenho | ter | Jest mi zimno. | „Jest mi zimno” to dosłownie „mam zimno”.
p | Tu ___ medo do cão? | tens | ter | Boisz się psa? | Strach wyraża się przez *ter medo de*.
u | tenho sede, quero água | Chce mi się pić, chcę wody. | Pragnienie to *ter sede*.
u | a minha avó tem oitenta anos | Moja babcia ma osiemdziesiąt lat. | Wiek zawsze z *ter*.
w1 | Eu ___ fome. | tenho | têm, temos, tens | Jestem głodny. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Tu ___ sede? | tens | tenho, têm, temos | Chce ci się pić? | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Nós ___ calor. | temos | tenho, tens, têm | Jest nam gorąco. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Vocês ___ tempo? | têm | tem, tens, temos | Macie czas? | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
w1 | Não ___ dinheiro. | tenho | têm, temos, tem | Nie mam pieniędzy. | *Ter* w formie *eu* to *tenho*.
w1 | Não ___ leite. | temos | tem, têm, tenho | Nie mamy mleka. | *Ter* w formie *nós* to *temos*.
w1 | ___ irmãos? | Tens | Têm, Tem, Temos | Masz rodzeństwo? | *Ter* w formie *tu* to *tens*.
w1 | Eu ___ sono. | tenho | temos, tens, têm | Chce mi się spać. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Eles ___ medo. | têm | temos, tenho, tem | Oni się boją. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Tu ___ razão. | tens | têm, tenho, tem | Masz rację. | *Ter* w formie *tu* to *tens*.
w1 | Eu ___ um carro. | tenho | tens, temos, tem | Mam samochód. | *Ter* w formie *eu* to *tenho*.
w1 | Tu ___ um gato? | tens | têm, tenho, tem | Masz kota? | *Ter* w formie *tu* to *tens*.
w1 | Ela ___ uma filha. | tem | tenho, tens, temos | Ona ma córkę. | *Ter* w formie *ele / ela* to *tem*.
w1 | Nós ___ uma casa. | temos | tem, têm, tens | Mamy dom. | *Ter* w formie *nós* to *temos*.
w1 | Eles ___ dois cães. | têm | tem, tenho, tens | Oni mają dwa psy. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
w1 | O Rui ___ frio. | tem | tenho, tens, temos | Ruiemu jest zimno. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Eu ___ vinte anos. | tenho | temos, têm, tem | Mam dwadzieścia lat. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
w1 | Ela ___ dez anos. | tem | têm, tens, tenho | Ona ma dziesięć lat. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
w1 | A casa ___ jardim. | tem | têm, temos, tens | Dom ma ogród. | *Ter* w formie *ele / ela* to *tem*.
w1 | O bebé ___ sono. | tem | tenho, temos, tens | Dzidziusiowi chce się spać. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Quantos filhos ___ eles? | têm | tenho, tem, tens | Ile oni mają dzieci? | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
w1 | Quantos anos ___ a tua avó? | tem | tens, tenho, temos | Ile lat ma twoja babcia? | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
w1 | O apartamento ___ três quartos. | tem | têm, temos, tens | Mieszkanie ma trzy pokoje. | *Ter* w formie *ele / ela* to *tem*.
w1 | Eu ___ uma pergunta para ti. | tenho | tem, têm, temos | Mam do ciebie pytanie. | *Ter* w formie *eu* to *tenho*.
w1 | Tu ___ uma caneta azul? | tens | temos, tenho, têm | Masz niebieski długopis? | *Ter* w formie *tu* to *tens*.
w1 | Nós não ___ carro. | temos | tem, tenho, tens | Nie mamy samochodu. | *Ter* w formie *nós* to *temos*.
w1 | Os meus pais ___ cinquenta anos. | têm | tenho, tens, tem | Moi rodzice mają pięćdziesiąt lat. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
w1 | Hoje ___ muito trabalho. | tenho | tem, temos, têm | Dziś mam dużo pracy. | *Ter* w formie *eu* to *tenho*.
w1 | A Ana ___ os olhos verdes. | tem | temos, tens, têm | Ana ma zielone oczy. | *Ter* w formie *ele / ela* to *tem*.
w1 | O hotel não ___ piscina. | tem | têm, temos, tens | Hotel nie ma basenu. | *Ter* w formie *ele / ela* to *tem*.
w1 | Eu ___ medo de aranhas. | tenho | temos, tens, tem | Boję się pająków. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Vocês ___ mesa para quatro? | têm | tens, temos, tem | Czy macie stolik dla czterech osób? | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
w1 | Tu ___ o meu número de telefone? | tens | tenho, tem, têm | Masz mój numer telefonu? | *Ter* w formie *tu* to *tens*.
w1 | Nós ___ aula de português hoje. | temos | têm, tem, tens | Mamy dziś lekcję portugalskiego. | *Ter* w formie *nós* to *temos*.
w1 | Os meus vizinhos ___ um gato branco. | têm | tens, tenho, tem | Moi sąsiedzi mają białego kota. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
w1 | A semana ___ sete dias. | tem | temos, têm, tenho | Tydzień ma siedem dni. | *Ter* w formie *ele / ela* to *tem*.
w1 | Eu não ___ tempo para almoçar. | tenho | temos, tens, tem | Nie mam czasu na obiad. | *Ter* w formie *eu* to *tenho*.
w1 | O meu irmão ___ um trabalho novo. | tem | tenho, têm, temos | Mój brat ma nową pracę. | *Ter* w formie *ele / ela* to *tem*.
w1 | Nós ___ muitos amigos em Lisboa. | temos | tenho, tem, tens | Mamy wielu przyjaciół w Lizbonie. | *Ter* w formie *nós* to *temos*.
w1 | Tu ___ pressa hoje de manhã? | tens | têm, temos, tenho | Spieszysz się dziś rano? | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | As crianças ___ muita fome. | têm | tenho, tens, temos | Dzieci są bardzo głodne. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Eu ___ dores de cabeça. | tenho | tem, temos, têm | Boli mnie głowa. | *Ter* w formie *eu* to *tenho*.
w1 | A minha mãe ___ sempre razão. | tem | tenho, têm, temos | Moja mama ma zawsze rację. | *Ter* w formie *ele / ela* to *tem*.
w1 | Vocês não ___ frio? | têm | temos, tens, tem | Nie jest wam zimno? | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
w1 | Nós ___ de sair agora. | temos | tem, têm, tens | Musimy teraz wyjść. | *Ter* w formie *nós* to *temos*.
w1 | O teu pai ___ barba? | tem | temos, têm, tens | Czy twój tata ma brodę? | *Ter* w formie *ele / ela* to *tem*.
p2 | Eu ___ fome. | tenho | ter | Jestem głodny. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Tu ___ sede? | tens | ter | Chce ci się pić? | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Nós ___ calor. | temos | ter | Jest nam gorąco. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Vocês ___ tempo? | têm | ter | Macie czas? | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Não ___ dinheiro. | tenho | ter | Nie mam pieniędzy. | *Ter* w formie *eu* to *tenho*.
p2 | Não ___ leite. | temos | ter | Nie mamy mleka. | *Ter* w formie *nós* to *temos*.
p2 | ___ irmãos? | Tens | ter | Masz rodzeństwo? | *Ter* w formie *tu* to *tens*.
p2 | Eu ___ sono. | tenho | ter | Chce mi się spać. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Eles ___ medo. | têm | ter | Oni się boją. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Tu ___ razão. | tens | ter | Masz rację. | *Ter* w formie *tu* to *tens*.
p2 | Eu ___ um carro. | tenho | ter | Mam samochód. | *Ter* w formie *eu* to *tenho*.
p2 | Tu ___ um gato? | tens | ter | Masz kota? | *Ter* w formie *tu* to *tens*.
p2 | Ela ___ uma filha. | tem | ter | Ona ma córkę. | *Ter* w formie *ele / ela* to *tem*.
p2 | Nós ___ uma casa. | temos | ter | Mamy dom. | *Ter* w formie *nós* to *temos*.
p2 | Eles ___ dois cães. | têm | ter | Oni mają dwa psy. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | O Rui ___ frio. | tem | ter | Ruiemu jest zimno. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Eu ___ vinte anos. | tenho | ter | Mam dwadzieścia lat. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
p2 | Ela ___ dez anos. | tem | ter | Ona ma dziesięć lat. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
p2 | A casa ___ jardim. | tem | ter | Dom ma ogród. | *Ter* w formie *ele / ela* to *tem*.
p2 | O bebé ___ sono. | tem | ter | Dzidziusiowi chce się spać. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | Quantos filhos ___ eles? | têm | ter | Ile oni mają dzieci? | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Quantos anos ___ a tua avó? | tem | ter | Ile lat ma twoja babcia? | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
p2 | A Eva ___ o cabelo comprido. | tem | ter | Eva ma długie włosy. | *Ter* w formie *ele / ela* to *tem*.
p2 | Eu ___ dois bilhetes para o concerto. | tenho | ter | Mam dwa bilety na koncert. | *Ter* w formie *eu* to *tenho*.
p2 | Estas casas ___ janelas pequenas. | têm | ter | Te domy mają małe okna. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Tu ___ alguma coisa para comer? | tens | ter | Masz coś do jedzenia? | *Ter* w formie *tu* to *tens*.
p2 | O senhor ___ uma reserva? | tem | ter | Czy ma pan rezerwację? | *Ter* w formie *ele / ela* to *tem*.
p2 | Nós não ___ medo do escuro. | temos | ter | Nie boimy się ciemności. | Głód, zimno, strach i pośpiech wyraża się przez *ter*.
p2 | O meu avô ___ oitenta e dois anos. | tem | ter | Mój dziadek ma osiemdziesiąt dwa lata. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
p2 | Eles não ___ televisão em casa. | têm | ter | Oni nie mają w domu telewizora. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Eu ___ a mesma idade que tu. | tenho | ter | Jestem w tym samym wieku co ty. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”.
p2 | A loja ___ sapatos muito baratos. | tem | ter | W sklepie są bardzo tanie buty. | *Ter* w formie *ele / ela* to *tem*.
p2 | Tu nunca ___ tempo para mim. | tens | ter | Nigdy nie masz dla mnie czasu. | *Ter* w formie *tu* to *tens*.
p2 | Os alunos ___ exame na sexta-feira. | têm | ter | Uczniowie mają w piątek egzamin. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Nós ___ saudades da Polónia. | temos | ter | Tęsknimy za Polską. | *Ter* w formie *nós* to *temos*.
p2 | Este mês ___ trinta e um dias. | tem | ter | Ten miesiąc ma trzydzieści jeden dni. | *Ter* w formie *ele / ela* to *tem*.
p2 | A sopa ___ cenoura e batata. | tem | ter | W zupie są marchewka i ziemniaki. | *Ter* w formie *ele / ela* to *tem*.
p2 | Eu ___ de falar com o médico. | tenho | ter | Muszę porozmawiać z lekarzem. | *Ter* w formie *eu* to *tenho*.
p2 | O quarto ___ uma janela para o mar. | tem | ter | Pokój ma okno na morze. | *Ter* w formie *ele / ela* to *tem*.
p2 | As minhas filhas ___ olhos azuis. | têm | ter | Moje córki mają niebieskie oczy. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Nós ___ cinco minutos para o comboio. | temos | ter | Mamy pięć minut do pociągu. | *Ter* w formie *nós* to *temos*.
p2 | Tu ___ um irmão mais velho? | tens | ter | Masz starszego brata? | *Ter* w formie *tu* to *tens*.
p2 | O João não ___ carta de condução. | tem | ter | João nie ma prawa jazdy. | *Ter* w formie *ele / ela* to *tem*.
p2 | Vocês ___ sorte com o tempo. | têm | ter | Macie szczęście do pogody. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma.
p2 | Eu ainda ___ febre. | tenho | ter | Mam jeszcze gorączkę. | *Ter* w formie *eu* to *tenho*.
p2 | A minha rua ___ muitas árvores. | tem | ter | Na mojej ulicy jest dużo drzew. | *Ter* w formie *ele / ela* to *tem*.
u3 | o apartamento tem três quartos | Mieszkanie ma trzy pokoje. | *Ter* w formie *ele / ela* to *tem*. | têm
u3 | eu tenho uma pergunta para ti | Mam do ciebie pytanie. | *Ter* w formie *eu* to *tenho*. | tem
u3 | tu tens uma caneta azul? | Masz niebieski długopis? | *Ter* w formie *tu* to *tens*. | temos
u3 | nós não temos carro | Nie mamy samochodu. | *Ter* w formie *nós* to *temos*. | tem
u3 | os meus pais têm cinquenta anos | Moi rodzice mają pięćdziesiąt lat. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”. | tenho
u3 | hoje tenho muito trabalho / tenho muito trabalho hoje / tenho hoje muito trabalho | Dziś mam dużo pracy. | *Ter* w formie *eu* to *tenho*. | tem
u3 | a Ana tem os olhos verdes | Ana ma zielone oczy. | *Ter* w formie *ele / ela* to *tem*. | temos
u3 | o hotel não tem piscina | Hotel nie ma basenu. | *Ter* w formie *ele / ela* to *tem*. | têm
u3 | eu tenho medo de aranhas | Boję się pająków. | Głód, zimno, strach i pośpiech wyraża się przez *ter*. | temos
u3 | vocês têm mesa para quatro? | Czy macie stolik dla czterech osób? | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | tens
u3 | tu tens o meu número de telefone? | Masz mój numer telefonu? | *Ter* w formie *tu* to *tens*. | tenho
u3 | nós temos aula de português hoje / hoje nós temos aula de português / nós temos hoje aula de português | Mamy dziś lekcję portugalskiego. | *Ter* w formie *nós* to *temos*. | têm
u3 | os meus vizinhos têm um gato branco | Moi sąsiedzi mają białego kota. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | tens
u3 | a semana tem sete dias | Tydzień ma siedem dni. | *Ter* w formie *ele / ela* to *tem*. | temos
u3 | eu não tenho tempo para almoçar | Nie mam czasu na obiad. | *Ter* w formie *eu* to *tenho*. | temos
u3 | o meu irmão tem um trabalho novo | Mój brat ma nową pracę. | *Ter* w formie *ele / ela* to *tem*. | tenho
u3 | nós temos muitos amigos em Lisboa / em Lisboa nós temos muitos amigos | Mamy wielu przyjaciół w Lizbonie. | *Ter* w formie *nós* to *temos*. | tenho
u3 | tu tens pressa hoje de manhã? / de manhã tu tens pressa hoje? / tu tens de manhã pressa hoje? | Spieszysz się dziś rano? | Głód, zimno, strach i pośpiech wyraża się przez *ter*. | têm
u3 | as crianças têm muita fome | Dzieci są bardzo głodne. | Głód, zimno, strach i pośpiech wyraża się przez *ter*. | tenho
u3 | eu tenho dores de cabeça | Boli mnie głowa. | *Ter* w formie *eu* to *tenho*. | tem
u3 | a minha mãe tem sempre razão | Moja mama ma zawsze rację. | *Ter* w formie *ele / ela* to *tem*. | tenho
u3 | vocês não têm frio? | Nie jest wam zimno? | Głód, zimno, strach i pośpiech wyraża się przez *ter*. | temos
u3 | nós temos de sair agora / agora nós temos de sair / nós temos agora de sair | Musimy teraz wyjść. | *Ter* w formie *nós* to *temos*. | tem
u3 | o teu pai tem barba? | Czy twój tata ma brodę? | *Ter* w formie *ele / ela* to *tem*. | temos
u3 | a Eva tem o cabelo comprido | Eva ma długie włosy. | *Ter* w formie *ele / ela* to *tem*. | tenho
u3 | eu tenho dois bilhetes para o concerto | Mam dwa bilety na koncert. | *Ter* w formie *eu* to *tenho*. | têm
u3 | estas casas têm janelas pequenas | Te domy mają małe okna. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | tenho
u3 | tu tens alguma coisa para comer? | Masz coś do jedzenia? | *Ter* w formie *tu* to *tens*. | têm
u3 | o senhor tem uma reserva? | Czy ma pan rezerwację? | *Ter* w formie *ele / ela* to *tem*. | têm
u3 | nós não temos medo do escuro | Nie boimy się ciemności. | Głód, zimno, strach i pośpiech wyraża się przez *ter*. | têm
u3 | o meu avô tem oitenta e dois anos | Mój dziadek ma osiemdziesiąt dwa lata. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”. | tens
u3 | eles não têm televisão em casa / em casa eles não têm televisão / eles não têm em casa televisão | Oni nie mają w domu telewizora. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | tenho
u3 | eu tenho a mesma idade que tu | Jestem w tym samym wieku co ty. | O wieku mówi się po portugalsku z *ter*, tak jak po polsku „mam … lat”. | temos
u3 | a loja tem sapatos muito baratos | W sklepie są bardzo tanie buty. | *Ter* w formie *ele / ela* to *tem*. | tens
u3 | tu nunca tens tempo para mim | Nigdy nie masz dla mnie czasu. | *Ter* w formie *tu* to *tens*. | tem
u3 | os alunos têm exame na sexta-feira / na sexta-feira os alunos têm exame / os alunos têm na sexta-feira exame | Uczniowie mają w piątek egzamin. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | temos
u3 | nós temos saudades da Polónia | Tęsknimy za Polską. | *Ter* w formie *nós* to *temos*. | têm
u3 | este mês tem trinta e um dias | Ten miesiąc ma trzydzieści jeden dni. | *Ter* w formie *ele / ela* to *tem*. | têm
u3 | a sopa tem cenoura e batata | W zupie są marchewka i ziemniaki. | *Ter* w formie *ele / ela* to *tem*. | tens
u3 | eu tenho de falar com o médico | Muszę porozmawiać z lekarzem. | *Ter* w formie *eu* to *tenho*. | tens
u3 | o quarto tem uma janela para o mar | Pokój ma okno na morze. | *Ter* w formie *ele / ela* to *tem*. | têm
u3 | as minhas filhas têm olhos azuis | Moje córki mają niebieskie oczy. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | tenho
u3 | nós temos cinco minutos para o comboio | Mamy pięć minut do pociągu. | *Ter* w formie *nós* to *temos*. | tenho
u3 | tu tens um irmão mais velho? | Masz starszego brata? | *Ter* w formie *tu* to *tens*. | tenho
u3 | o João não tem carta de condução | João nie ma prawa jazdy. | *Ter* w formie *ele / ela* to *tem*. | temos
u3 | vocês têm sorte com o tempo | Macie szczęście do pogody. | W liczbie mnogiej *têm* ma daszek, a w pojedynczej *tem* go nie ma. | tenho
u3 | eu ainda tenho febre | Mam jeszcze gorączkę. | *Ter* w formie *eu* to *tenho*. | tens
u3 | a minha rua tem muitas árvores | Na mojej ulicy jest dużo drzew. | *Ter* w formie *ele / ela* to *tem*. | tenho
@ ar
w | Eu ___ português. | falo | fala, falas, falar | Mówię po portugalsku. | Forma dla *eu* kończy się na *-o*.
w | Onde ___ tu? | trabalhas | trabalha, trabalho, trabalham | Gdzie ty pracujesz? | Forma dla *tu* kończy się na *-as*.
w | Eles ___ em Braga. | moram | moramos, mora, moras | Oni mieszkają w Bradze. | Forma dla *eles* kończy się na *-am*.
w | A Ana ___ pão. | compra | compras, compram, compro | Ana kupuje chleb. | Forma dla *ela* kończy się na *-a*.
p | Nós ___ português. | estudamos | estudar | Uczymy się portugalskiego. | Forma dla *nós* kończy się na *-amos*.
p | Eu ___ às sete. | acordo | acordar | Budzę się o siódmej. | Odcinasz *-ar* i dodajesz *-o*.
p | Vocês ___ futebol? | jogam | jogar | Gracie w piłkę nożną? | *Vocês* ma końcówkę *-am*.
p | Tu ___ muito bem. | cantas | cantar | Bardzo dobrze śpiewasz. | Forma dla *tu* kończy się na *-as*.
u | ela trabalha num hospital | Ona pracuje w szpitalu. | *Trabalhar* odmienia się regularnie.
u | os meus pais não falam inglês | Moi rodzice nie mówią po angielsku. | *Os meus pais* to „oni”, więc *falam*.
w1 | Eu ___ aqui. | moro | moram, moras, mora | Mieszkam tutaj. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | Tu ___ polaco? | falas | falo, falam, falamos | Mówisz po polsku? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | Ela ___ bem. | canta | canto, cantamos, cantam | Ona dobrze śpiewa. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Nós ___ tarde. | jantamos | janto, jantas, jantam | Jemy kolację późno. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
w1 | Eles ___ muito. | trabalham | trabalhamos, trabalhas, trabalha | Oni dużo pracują. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Eu ___ pão. | compro | compramos, compram, compra | Kupuję chleb. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | Tu ___ música? | estudas | estudamos, estuda, estudam | Studiujesz muzykę? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | Ele ___ ténis. | joga | jogo, jogamos, jogam | On gra w tenisa. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Vocês ___ juntos? | moram | moramos, moro, moras | Mieszkacie razem? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Nós ___ bem. | nadamos | nadas, nada, nadam | Dobrze pływamy. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
w1 | Eu ___ hoje. | cozinho | cozinha, cozinham, cozinhamos | Dziś ja gotuję. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | As meninas ___. | dançam | dança, dançamos, danças | Dziewczynki tańczą. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Tu ___ cedo. | chegas | chega, chego, chegamos | Przychodzisz wcześnie. | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | Nós ___ aqui. | esperamos | esperas, esperam, espera | Czekamy tutaj. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
w1 | Eles ___ muito. | viajam | viaja, viajas, viajamos | Oni dużo podróżują. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Tu ___ óculos? | usas | usam, uso, usa | Nosisz okulary? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | Ela ___ piano. | toca | toco, tocas, tocam | Ona gra na pianinie. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | O filme ___ agora. | começa | começas, começo, começam | Film zaczyna się teraz. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Eu ___ o jantar. | pago | paga, pagam, pagamos | Płacę za kolację. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | Vocês ___ de chá? | gostam | gosta, gostas, gostamos | Lubicie herbatę? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | O bebé ___ cedo. | acorda | acordas, acordo, acordamos | Dzidziuś budzi się wcześnie. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Eu ___ a mãe. | ajudo | ajuda, ajudas, ajudamos | Pomagam mamie. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | O Rui ___ o carro ao sábado. | lava | lavo, lavas, lavam | Rui myje samochód w soboty. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | A minha irmã ___ em Coimbra. | mora | moro, moramos, moram | Moja siostra mieszka w Coimbrze. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Nós ___ à uma hora. | almoçamos | almoçam, almoça, almoço | Jemy obiad o pierwszej. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
w1 | Os meus filhos ___ no jardim. | brincam | brinca, brincamos, brincas | Moje dzieci bawią się w ogrodzie. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Eu ___ o pequeno-almoço às oito. | tomo | tomamos, tomam, tomas | Jem śniadanie o ósmej. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | Tu ___ ao domingo? | trabalhas | trabalho, trabalha, trabalhamos | Pracujesz w niedziele? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | A loja ___ às sete. | fecha | fechas, fecham, fecho | Sklep zamyka się o siódmej. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Vocês ___ na mesma escola? | estudam | estudamos, estuda, estudo | Uczycie się w tej samej szkole? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Eu ___ muito de peixe. | gosto | gostamos, gostas, gosta | Bardzo lubię ryby. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | Eles ___ um apartamento. | procuram | procuramos, procura, procuras | Oni szukają mieszkania. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Nós ___ os avós ao domingo. | visitamos | visita, visitas, visito | W niedziele odwiedzamy dziadków. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
w1 | O professor ___ muito depressa. | fala | falas, falamos, falam | Nauczyciel mówi bardzo szybko. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Tu ___ muito a pé? | andas | ando, andamos, andam | Dużo chodzisz pieszo? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | A Marta ___ a cozinha de manhã. | limpa | limpo, limpam, limpamos | Marta sprząta kuchnię rano. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Os turistas ___ no museu. | entram | entra, entras, entro | Turyści wchodzą do muzeum. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Eu ___ à minha avó todos os dias. | telefono | telefonamos, telefona, telefonas | Codziennie dzwonię do babci. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | Nós ___ para casa às seis. | voltamos | voltas, volto, volta | Wracamy do domu o szóstej. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
w1 | Tu ___ o guarda-chuva hoje? | levas | levam, levamos, levo | Bierzesz dziś parasol? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
w1 | O meu irmão ___ bem. | ganha | ganho, ganhas, ganhamos | Mój brat dobrze zarabia. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Eles ___ em casa à noite. | ficam | fica, ficas, ficamos | Oni wieczorem zostają w domu. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | Vocês ___ de ajuda? | precisam | precisas, precisa, preciso | Potrzebujecie pomocy? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
w1 | O autocarro ___ pela minha rua. | passa | passas, passamos, passo | Autobus przejeżdża moją ulicą. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
w1 | Eu ___ sempre as chaves. | encontro | encontras, encontram, encontra | Zawsze znajduję klucze. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
w1 | A Ana ___ muitas mensagens. | manda | mando, mandamos, mandas | Ana wysyła dużo wiadomości. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Eu ___ aqui. | moro | morar | Mieszkam tutaj. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | Tu ___ polaco? | falas | falar | Mówisz po polsku? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
p2 | Ela ___ bem. | canta | cantar | Ona dobrze śpiewa. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Nós ___ tarde. | jantamos | jantar | Jemy kolację późno. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Eles ___ muito. | trabalham | trabalhar | Oni dużo pracują. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Eu ___ pão. | compro | comprar | Kupuję chleb. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | Tu ___ música? | estudas | estudar | Studiujesz muzykę? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
p2 | Ele ___ ténis. | joga | jogar | On gra w tenisa. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Vocês ___ juntos? | moram | morar | Mieszkacie razem? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Nós ___ bem. | nadamos | nadar | Dobrze pływamy. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Eu ___ hoje. | cozinho | cozinhar | Dziś ja gotuję. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | As meninas ___. | dançam | dançar | Dziewczynki tańczą. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Tu ___ cedo. | chegas | chegar | Przychodzisz wcześnie. | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
p2 | Nós ___ aqui. | esperamos | esperar | Czekamy tutaj. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Eles ___ muito. | viajam | viajar | Oni dużo podróżują. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Tu ___ óculos? | usas | usar | Nosisz okulary? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
p2 | Ela ___ piano. | toca | tocar | Ona gra na pianinie. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | O filme ___ agora. | começa | começar | Film zaczyna się teraz. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Eu ___ o jantar. | pago | pagar | Płacę za kolację. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | Vocês ___ de chá? | gostam | gostar | Lubicie herbatę? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | O bebé ___ cedo. | acorda | acordar | Dzidziuś budzi się wcześnie. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Eu ___ a mãe. | ajudo | ajudar | Pomagam mamie. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | Eu e a Sara ___ francês. | estudamos | estudar | Ja i Sara uczymy się francuskiego. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Os meus vizinhos ___ guitarra. | tocam | tocar | Moi sąsiedzi grają na gitarze. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | A aula ___ às nove e meia. | começa | começar | Lekcja zaczyna się o wpół do dziesiątej. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Eu não ___ ao sábado. | trabalho | trabalhar | Nie pracuję w soboty. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | Nós não ___ espanhol. | falamos | falar | Nie mówimy po hiszpańsku. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Tu e o Rui ___ em casa? | jantam | jantar | Ty i Rui jecie kolację w domu? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | A minha mãe ___ muito bem. | cozinha | cozinhar | Moja mama bardzo dobrze gotuje. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Vocês ___ sempre tarde ao cinema. | chegam | chegar | Zawsze spóźniacie się do kina. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Eu ___ pelo autocarro há dez minutos. | espero | esperar | Czekam na autobus od dziesięciu minut. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | Os portugueses ___ café depois do almoço. | tomam | tomar | Portugalczycy piją kawę po obiedzie. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | O teu pai ___ muito de avião? | viaja | viajar | Czy twój tata dużo lata samolotem? | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | As crianças ___ cedo ao domingo. | acordam | acordar | Dzieci budzą się w niedziele wcześnie. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Nós ___ a renda no dia um. | pagamos | pagar | Płacimy czynsz pierwszego dnia miesiąca. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Tu ___ os bilhetes para o concerto? | compras | comprar | Kupujesz bilety na koncert? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
p2 | A nossa filha ___ na piscina à terça-feira. | nada | nadar | Nasza córka pływa na basenie we wtorki. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Eles ___ o mesmo computador no trabalho. | usam | usar | Oni używają w pracy tego samego komputera. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Eu ___ sempre de metro em Lisboa. | ando | andar | W Lizbonie zawsze jeżdżę metrem. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | O avô ___ às cartas com os amigos. | joga | jogar | Dziadek gra w karty z przyjaciółmi. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Tu ___ em casa ou vens connosco? | ficas | ficar | Zostajesz w domu czy idziesz z nami? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*.
p2 | Nós ___ os nossos pais no jardim. | ajudamos | ajudar | Pomagamy rodzicom w ogrodzie. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*.
p2 | Os meus colegas ___ num restaurante barato. | almoçam | almoçar | Moi koledzy jedzą obiad w taniej restauracji. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
p2 | Eu ___ um presente para a Eva. | procuro | procurar | Szukam prezentu dla Evy. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*.
p2 | A Inês ___ a tia no hospital. | visita | visitar | Inês odwiedza ciocię w szpitalu. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*.
p2 | Vocês ___ a Portugal no verão? | voltam | voltar | Wracacie latem do Portugalii? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*.
u3 | o Rui lava o carro ao sábado / ao sábado o Rui lava o carro / o Rui lava ao sábado o carro | Rui myje samochód w soboty. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | lavo
u3 | a minha irmã mora em Coimbra / em Coimbra a minha irmã mora | Moja siostra mieszka w Coimbrze. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | moro
u3 | nós almoçamos à uma hora / à uma hora nós almoçamos | Jemy obiad o pierwszej. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | almoçam
u3 | os meus filhos brincam no jardim / no jardim os meus filhos brincam | Moje dzieci bawią się w ogrodzie. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | brinca
u3 | eu tomo o pequeno-almoço às oito / às oito eu tomo o pequeno-almoço | Jem śniadanie o ósmej. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | tomamos
u3 | tu trabalhas ao domingo? / ao domingo tu trabalhas? | Pracujesz w niedziele? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*. | trabalho
u3 | a loja fecha às sete / às sete a loja fecha | Sklep zamyka się o siódmej. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | fechas
u3 | vocês estudam na mesma escola? / na mesma escola vocês estudam? | Uczycie się w tej samej szkole? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | estudamos
u3 | eu gosto muito de peixe | Bardzo lubię ryby. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | gostamos
u3 | eles procuram um apartamento | Oni szukają mieszkania. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | procuramos
u3 | nós visitamos os avós ao domingo / ao domingo nós visitamos os avós / nós visitamos ao domingo os avós | W niedziele odwiedzamy dziadków. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | visita
u3 | o professor fala muito depressa | Nauczyciel mówi bardzo szybko. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | falas
u3 | tu andas muito a pé? | Dużo chodzisz pieszo? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*. | ando
u3 | a Marta limpa a cozinha de manhã / de manhã a Marta limpa a cozinha / a Marta limpa de manhã a cozinha | Marta sprząta kuchnię rano. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | limpo
u3 | os turistas entram no museu / no museu os turistas entram | Turyści wchodzą do muzeum. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | entra
u3 | eu telefono à minha avó todos os dias / todos os dias eu telefono à minha avó / eu telefono todos os dias à minha avó / à minha avó todos os dias eu telefono | Codziennie dzwonię do babci. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | telefonamos
u3 | nós voltamos para casa às seis / às seis nós voltamos para casa | Wracamy do domu o szóstej. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | voltas
u3 | tu levas o guarda-chuva hoje? / hoje tu levas o guarda-chuva? / tu levas hoje o guarda-chuva? | Bierzesz dziś parasol? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*. | levam
u3 | o meu irmão ganha bem | Mój brat dobrze zarabia. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | ganho
u3 | eles ficam em casa à noite / à noite eles ficam em casa / eles ficam à noite em casa / em casa à noite eles ficam | Oni wieczorem zostają w domu. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | fica
u3 | vocês precisam de ajuda? | Potrzebujecie pomocy? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | precisas
u3 | o autocarro passa pela minha rua | Autobus przejeżdża moją ulicą. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | passas
u3 | eu encontro sempre as chaves | Zawsze znajduję klucze. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | encontras
u3 | a Ana manda muitas mensagens | Ana wysyła dużo wiadomości. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | mando
u3 | eu e a Sara estudamos francês | Ja i Sara uczymy się francuskiego. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | estudam
u3 | os meus vizinhos tocam guitarra | Moi sąsiedzi grają na gitarze. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | tocamos
u3 | a aula começa às nove e meia / às nove e meia a aula começa | Lekcja zaczyna się o wpół do dziesiątej. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | começo
u3 | eu não trabalho ao sábado / ao sábado eu não trabalho | Nie pracuję w soboty. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | trabalha
u3 | nós não falamos espanhol | Nie mówimy po hiszpańsku. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | falam
u3 | tu e o Rui jantam em casa? / em casa tu e o Rui jantam? | Ty i Rui jecie kolację w domu? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | jantas
u3 | a minha mãe cozinha muito bem | Moja mama bardzo dobrze gotuje. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | cozinhamos
u3 | vocês chegam sempre tarde ao cinema / ao cinema vocês chegam sempre tarde | Zawsze spóźniacie się do kina. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | chega
u3 | eu espero pelo autocarro há dez minutos | Czekam na autobus od dziesięciu minut. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | esperas
u3 | os portugueses tomam café depois do almoço / depois do almoço os portugueses tomam café | Portugalczycy piją kawę po obiedzie. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | toma
u3 | o teu pai viaja muito de avião? | Czy twój tata dużo lata samolotem? | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | viajam
u3 | as crianças acordam cedo ao domingo / ao domingo as crianças acordam cedo / as crianças acordam ao domingo cedo | Dzieci budzą się w niedziele wcześnie. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | acordas
u3 | nós pagamos a renda no dia um / no dia um nós pagamos a renda | Płacimy czynsz pierwszego dnia miesiąca. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | paga
u3 | tu compras os bilhetes para o concerto? | Kupujesz bilety na koncert? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*. | compra
u3 | a nossa filha nada na piscina à terça-feira / na piscina à terça-feira a nossa filha nada / à terça-feira a nossa filha nada na piscina | Nasza córka pływa na basenie we wtorki. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | nadas
u3 | eles usam o mesmo computador no trabalho / no trabalho eles usam o mesmo computador | Oni używają w pracy tego samego komputera. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | usas
u3 | eu ando sempre de metro em Lisboa / em Lisboa eu ando sempre de metro | W Lizbonie zawsze jeżdżę metrem. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | andas
u3 | o avô joga às cartas com os amigos / às cartas com os amigos o avô joga | Dziadek gra w karty z przyjaciółmi. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | jogo
u3 | tu ficas em casa ou vens connosco? / em casa ou vens connosco tu ficas? | Zostajesz w domu czy idziesz z nami? | Dla *tu* czasowniki na *-ar* mają końcówkę *-as*. | fica
u3 | nós ajudamos os nossos pais no jardim / no jardim nós ajudamos os nossos pais | Pomagamy rodzicom w ogrodzie. | Dla *nós* czasowniki na *-ar* mają końcówkę *-amos*. | ajudas
u3 | os meus colegas almoçam num restaurante barato / num restaurante barato os meus colegas almoçam | Moi koledzy jedzą obiad w taniej restauracji. | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | almoçamos
u3 | eu procuro um presente para a Eva | Szukam prezentu dla Evy. | Dla *eu* czasowniki na *-ar* mają końcówkę *-o*. | procuramos
u3 | a Inês visita a tia no hospital / no hospital a Inês visita a tia | Inês odwiedza ciocię w szpitalu. | Dla *ele / ela* czasowniki na *-ar* mają końcówkę *-a*. | visitamos
u3 | vocês voltam a Portugal no verão? / no verão vocês voltam a Portugal? / vocês voltam no verão a Portugal? | Wracacie latem do Portugalii? | Dla *eles / elas / vocês* czasowniki na *-ar* mają końcówkę *-am*. | volto
@ er-ir
w | Eu ___ pão ao pequeno-almoço. | como | come, comes, comer | Na śniadanie jem chleb. | *Comer* w formie *eu* to *como*, tak samo jak słowo „jak”.
w | A loja ___ às nove. | abre | abra, abres, abro | Sklep otwiera się o dziewiątej. | Czasowniki na *-ir* mają dla *ela* końcówkę *-e*.
w | Nós ___ no Porto. | vivemos | vivimos, vivem, vivamos | Mieszkamy w Porto. | *Viver* jest na *-er*, więc *-emos*.
w | Nós ___ a janela. | abrimos | abremos, abrem, abramos | Otwieramy okno. | *Abrir* jest na *-ir*, więc *-imos*.
p | Tu ___ café? | bebes | beber | Pijesz kawę? | Forma dla *tu* kończy się na *-es*.
p | Eles ___ português. | aprendem | aprender | Oni uczą się portugalskiego. | Forma dla *eles* kończy się na *-em*.
p | Eu ___ oito horas. | durmo | dormir | Śpię osiem godzin. | W formie *eu* samogłoska *o* zmienia się w *u*.
p | Eu ___ chá. | prefiro | preferir | Wolę herbatę. | W formie *eu* samogłoska *e* zmienia się w *i*.
u | o comboio parte às dez | Pociąg odjeżdża o dziesiątej. | *Partir* odmienia się regularnie.
u | ela dorme mas eu não durmo / eu não durmo mas ela dorme | Ona śpi, ale ja nie śpię. | Zmiana samogłoski dotyczy tylko formy *eu*.
w1 | Eu ___ água. | bebo | bebe, bebemos, bebem | Piję wodę. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
w1 | Tu ___ carne? | comes | comem, come, comemos | Jesz mięso? | Dla *tu* czasowniki na *-er* mają końcówkę *-es*.
w1 | Ela ___ sozinha. | vive | vives, vivemos, vivo | Ona mieszka sama. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
w1 | Nós ___ peixe. | comemos | como, comes, come | Jemy rybę. | Dla *nós* czasowniki na *-er* mają końcówkę *-emos*.
w1 | Eles ___ leite. | bebem | bebemos, bebes, bebe | Oni piją mleko. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
w1 | Tu ___ amanhã? | partes | parto, partem, parte | Wyjeżdżasz jutro? | Dla *tu* czasowniki na *-ir* mają końcówkę *-es*.
w1 | Nós ___ hoje. | partimos | partes, parte, parto | Dziś wyjeżdżamy. | Dla *nós* czasowniki na *-ir* mają końcówkę *-imos*.
w1 | Eles ___ flores. | vendem | vendes, vendo, vende | Oni sprzedają kwiaty. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
w1 | Eu ___ muito. | leio | lê, lês, leem | Dużo czytam. | *Ler* w formie *eu* to *leio*.
w1 | Tu ___ bem? | dormes | dormimos, dorme, dormem | Dobrze śpisz? | *Dormir* w formie *tu* to *dormes*.
w1 | Ela ___ bem. | escreve | escrevemos, escreves, escrevem | Ona dobrze pisze. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
w1 | Vocês ___? | compreendem | compreende, compreendo, compreendemos | Rozumiecie? | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
w1 | Tu ___ música? | ouves | ouvimos, ouve, ouvem | Słuchasz muzyki? | *Ouvir* w formie *tu* to *ouves*.
w1 | Eles ___ pouco. | dormem | durmo, dormimos, dorme | Oni mało śpią. | *Dormir* w formie *eles / elas / vocês* to *dormem*.
w1 | Tu ___ vinho? | preferes | prefere, preferem, preferimos | Wolisz wino? | *Preferir* w formie *tu* to *preferes*.
w1 | Eu ___ a porta. | abro | abrimos, abre, abres | Otwieram drzwi. | Dla *eu* czasowniki na *-ir* mają końcówkę *-o*.
w1 | O João ___ muito. | corre | corres, corro, corremos | João dużo biega. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
w1 | Eu ___ de manhã. | corro | corres, corremos, correm | Biegam rano. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
w1 | Nós ___ a pé. | subimos | sobe, sobes, sobem | Wchodzimy pieszo. | *Subir* w formie *nós* to *subimos*.
w1 | Eu ___ a conta. | peço | pedimos, pedes, pedem | Proszę o rachunek. | *Pedir* w formie *eu* to *peço*.
w1 | Ele ___ o casaco. | veste | vestes, vestimos, visto | On zakłada kurtkę. | *Vestir* w formie *ele / ela* to *veste*.
w1 | Eu ___ às oito. | saio | sais, saímos, saem | Wychodzę o ósmej. | *Sair* w formie *eu* to *saio*.
w1 | Nós ___ o jornal. | lemos | lê, leem, lês | Czytamy gazetę. | *Ler* w formie *nós* to *lemos*.
w1 | O gato ___ o leite todo. | bebe | bebem, bebes, bebemos | Kot wypija całe mleko. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
w1 | Eu ___ uma carta ao meu tio. | escrevo | escreves, escrevem, escreve | Piszę list do wujka. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
w1 | Os bancos ___ às oito e meia. | abrem | abrimos, abre, abres | Banki otwierają się o wpół do dziewiątej. | Dla *eles / elas / vocês* czasowniki na *-ir* mają końcówkę *-em*.
w1 | Tu ___ perto do mar? | vives | vivem, vivemos, vivo | Mieszkasz blisko morza? | Dla *tu* czasowniki na *-er* mają końcówkę *-es*.
w1 | Eu ___ rádio no carro. | ouço | ouve, ouvem, ouvimos | Słucham radia w samochodzie. | *Ouvir* w formie *eu* to *ouço*.
w1 | Nós ___ português na escola. | aprendemos | aprendes, aprendem, aprende | Uczymy się portugalskiego w szkole. | Dla *nós* czasowniki na *-er* mają końcówkę *-emos*.
w1 | A Marta ___ de casa às sete. | sai | saio, sais, saem | Marta wychodzi z domu o siódmej. | *Sair* w formie *ele / ela* to *sai*.
w1 | Eu ___ uma camisa branca. | visto | veste, vestes, vestem | Zakładam białą koszulę. | *Vestir* w formie *eu* to *visto*.
w1 | Eles ___ muitos livros. | leem | lês, leio, lemos | Oni czytają dużo książek. | *Ler* w formie *eles / elas / vocês* to *leem*.
w1 | Vocês ___ café ou chá? | bebem | bebe, bebo, bebes | Pijecie kawę czy herbatę? | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
w1 | O Pedro ___ sempre as chaves. | perde | perdes, perdem, perco | Pedro zawsze gubi klucze. | *Perder* w formie *ele / ela* to *perde*.
w1 | Eu ___ as escadas a correr. | subo | sobe, sobes, subimos | Wbiegam po schodach. | *Subir* w formie *eu* to *subo*.
w1 | Nós ___ a conta. | dividimos | divido, dividem, divide | Dzielimy rachunek. | Dla *nós* czasowniki na *-ir* mają końcówkę *-imos*.
w1 | Eu não ___ a tua irmã. | conheço | conhece, conhecemos, conhecem | Nie znam twojej siostry. | *Conhecer* w formie *eu* to *conheço*.
w1 | Tu ___ em português? | lês | lê, leem, leio | Czytasz po portugalsku? | *Ler* w formie *tu* to *lês*.
w1 | A minha avó ___ depois do almoço. | dorme | durmo, dormes, dormimos | Moja babcia śpi po obiedzie. | *Dormir* w formie *ele / ela* to *dorme*.
w1 | Eu ___ sempre em casa. | como | comes, comem, comemos | Zawsze jem w domu. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
w1 | Os meus pais ___ no campo. | vivem | vivo, vives, vive | Moi rodzice mieszkają na wsi. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
w1 | O avião ___ às seis da manhã. | parte | partem, partimos, partes | Samolot odlatuje o szóstej rano. | Dla *ele / ela* czasowniki na *-ir* mają końcówkę *-e*.
w1 | Eu ___ sempre o autocarro. | perco | perdes, perdemos, perdem | Zawsze spóźniam się na autobus. | *Perder* w formie *eu* to *perco*.
w1 | Nós ___ a praia à montanha. | preferimos | prefere, prefiro, preferes | Wolimy plażę od gór. | *Preferir* w formie *nós* to *preferimos*.
w1 | Tu ___ muito bem em português. | escreves | escrevem, escrevemos, escreve | Bardzo dobrze piszesz po portugalsku. | Dla *tu* czasowniki na *-er* mają końcówkę *-es*.
w1 | Vocês ___ todas as noites? | saem | saímos, sai, saio | Wychodzicie co wieczór? | *Sair* w formie *eles / elas / vocês* to *saem*.
p2 | Eu ___ água. | bebo | beber | Piję wodę. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
p2 | Tu ___ carne? | comes | comer | Jesz mięso? | Dla *tu* czasowniki na *-er* mają końcówkę *-es*.
p2 | Ela ___ sozinha. | vive | viver | Ona mieszka sama. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
p2 | Nós ___ peixe. | comemos | comer | Jemy rybę. | Dla *nós* czasowniki na *-er* mają końcówkę *-emos*.
p2 | Eles ___ leite. | bebem | beber | Oni piją mleko. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | Tu ___ amanhã? | partes | partir | Wyjeżdżasz jutro? | Dla *tu* czasowniki na *-ir* mają końcówkę *-es*.
p2 | Nós ___ hoje. | partimos | partir | Dziś wyjeżdżamy. | Dla *nós* czasowniki na *-ir* mają końcówkę *-imos*.
p2 | Eles ___ flores. | vendem | vender | Oni sprzedają kwiaty. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | Eu ___ muito. | leio | ler | Dużo czytam. | *Ler* w formie *eu* to *leio*.
p2 | Tu ___ bem? | dormes | dormir | Dobrze śpisz? | *Dormir* w formie *tu* to *dormes*.
p2 | Ela ___ bem. | escreve | escrever | Ona dobrze pisze. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
p2 | Vocês ___? | compreendem | compreender | Rozumiecie? | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | Tu ___ música? | ouves | ouvir | Słuchasz muzyki? | *Ouvir* w formie *tu* to *ouves*.
p2 | Eles ___ pouco. | dormem | dormir | Oni mało śpią. | *Dormir* w formie *eles / elas / vocês* to *dormem*.
p2 | Tu ___ vinho? | preferes | preferir | Wolisz wino? | *Preferir* w formie *tu* to *preferes*.
p2 | Eu ___ a porta. | abro | abrir | Otwieram drzwi. | Dla *eu* czasowniki na *-ir* mają końcówkę *-o*.
p2 | O João ___ muito. | corre | correr | João dużo biega. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
p2 | Eu ___ de manhã. | corro | correr | Biegam rano. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
p2 | Nós ___ a pé. | subimos | subir | Wchodzimy pieszo. | *Subir* w formie *nós* to *subimos*.
p2 | Eu ___ a conta. | peço | pedir | Proszę o rachunek. | *Pedir* w formie *eu* to *peço*.
p2 | Ele ___ o casaco. | veste | vestir | On zakłada kurtkę. | *Vestir* w formie *ele / ela* to *veste*.
p2 | Eu ___ às oito. | saio | sair | Wychodzę o ósmej. | *Sair* w formie *eu* to *saio*.
p2 | Nós ___ vinho tinto ao jantar. | bebemos | beber | Pijemy czerwone wino do kolacji. | Dla *nós* czasowniki na *-er* mają końcówkę *-emos*.
p2 | Este restaurante ___ peixe fresco. | serve | servir | Ta restauracja podaje świeże ryby. | *Servir* w formie *ele / ela* to *serve*.
p2 | Eu ___ na próxima paragem. | desço | descer | Wysiadam na następnym przystanku. | *Descer* w formie *eu* to *desço*.
p2 | Eles não ___ a pergunta. | compreendem | compreender | Oni nie rozumieją pytania. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | A Ana ___ muitas prendas no Natal. | recebe | receber | Ana dostaje na święta dużo prezentów. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
p2 | As crianças ___ fruta à tarde. | comem | comer | Dzieci jedzą po południu owoce. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | Tu ___ a loja aos sábados? | abres | abrir | Otwierasz sklep w soboty? | Dla *tu* czasowniki na *-ir* mają końcówkę *-es*.
p2 | Eu ___ muito frio no inverno. | sinto | sentir | Zimą jest mi bardzo zimno. | *Sentir* w formie *eu* to *sinto*.
p2 | Os alunos ___ às perguntas do professor. | respondem | responder | Uczniowie odpowiadają na pytania nauczyciela. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | Nós ___ oito horas por noite. | dormimos | dormir | Śpimy osiem godzin na dobę. | *Dormir* w formie *nós* to *dormimos*.
p2 | Eles ___ viajar de comboio. | preferem | preferir | Oni wolą podróżować pociągiem. | *Preferir* w formie *eles / elas / vocês* to *preferem*.
p2 | Eu ___ o café aos clientes. | sirvo | servir | Podaję klientom kawę. | *Servir* w formie *eu* to *sirvo*.
p2 | A minha tia ___ fruta no mercado. | vende | vender | Moja ciocia sprzedaje owoce na targu. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*.
p2 | Tu ___ um bom restaurante em Braga? | conheces | conhecer | Znasz dobrą restaurację w Bradze? | *Conhecer* w formie *tu* to *conheces*.
p2 | Nós ___ do trabalho às cinco. | saímos | sair | Wychodzimy z pracy o piątej. | *Sair* w formie *nós* to *saímos*.
p2 | O elevador não ___ até ao quinto andar. | sobe | subir | Winda nie wjeżdża na piąte piętro. | *Subir* w formie *ele / ela* to *sobe*.
p2 | Eu ___ dez palavras novas por dia. | aprendo | aprender | Uczę się dziesięciu nowych słów dziennie. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
p2 | Vocês ___ nesta rua há muito tempo? | vivem | viver | Od dawna mieszkacie na tej ulicy? | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*.
p2 | O Rui ___ sempre bacalhau com batatas. | pede | pedir | Rui zawsze zamawia dorsza z ziemniakami. | *Pedir* w formie *ele / ela* to *pede*.
p2 | Os meus amigos ___ para o Brasil em maio. | partem | partir | Moi przyjaciele wyjeżdżają w maju do Brazylii. | Dla *eles / elas / vocês* czasowniki na *-ir* mają końcówkę *-em*.
p2 | Nós ___ música portuguesa no carro. | ouvimos | ouvir | Słuchamy w samochodzie portugalskiej muzyki. | *Ouvir* w formie *nós* to *ouvimos*.
p2 | A Sara ___ tudo cá em casa. | decide | decidir | U nas w domu o wszystkim decyduje Sara. | Dla *ele / ela* czasowniki na *-ir* mają końcówkę *-e*.
p2 | Eu ___ muitas mensagens no trabalho. | recebo | receber | Dostaję w pracy dużo wiadomości. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*.
p2 | Vocês ___ o jornal ao pequeno-almoço? | leem | ler | Czytacie gazetę przy śniadaniu? | *Ler* w formie *eles / elas / vocês* to *leem*.
u3 | nós lemos o jornal | Czytamy gazetę. | *Ler* w formie *nós* to *lemos*. | leem
u3 | o gato bebe o leite todo | Kot wypija całe mleko. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*. | bebem
u3 | eu escrevo uma carta ao meu tio / ao meu tio eu escrevo uma carta | Piszę list do wujka. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*. | escreves
u3 | os bancos abrem às oito e meia / às oito e meia os bancos abrem | Banki otwierają się o wpół do dziewiątej. | Dla *eles / elas / vocês* czasowniki na *-ir* mają końcówkę *-em*. | abrimos
u3 | tu vives perto do mar? | Mieszkasz blisko morza? | Dla *tu* czasowniki na *-er* mają końcówkę *-es*. | vivem
u3 | eu ouço rádio no carro / no carro eu ouço rádio | Słucham radia w samochodzie. | *Ouvir* w formie *eu* to *ouço*. | ouve
u3 | nós aprendemos português na escola / na escola nós aprendemos português | Uczymy się portugalskiego w szkole. | Dla *nós* czasowniki na *-er* mają końcówkę *-emos*. | aprendes
u3 | a Marta sai de casa às sete / às sete a Marta sai de casa | Marta wychodzi z domu o siódmej. | *Sair* w formie *ele / ela* to *sai*. | saio
u3 | eu visto uma camisa branca | Zakładam białą koszulę. | *Vestir* w formie *eu* to *visto*. | veste
u3 | eles leem muitos livros | Oni czytają dużo książek. | *Ler* w formie *eles / elas / vocês* to *leem*. | lês
u3 | vocês bebem café ou chá? | Pijecie kawę czy herbatę? | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*. | bebe
u3 | o Pedro perde sempre as chaves | Pedro zawsze gubi klucze. | *Perder* w formie *ele / ela* to *perde*. | perdes
u3 | eu subo as escadas a correr | Wbiegam po schodach. | *Subir* w formie *eu* to *subo*. | sobe
u3 | nós dividimos a conta | Dzielimy rachunek. | Dla *nós* czasowniki na *-ir* mają końcówkę *-imos*. | divido
u3 | eu não conheço a tua irmã | Nie znam twojej siostry. | *Conhecer* w formie *eu* to *conheço*. | conhece
u3 | tu lês em português? / em português tu lês? | Czytasz po portugalsku? | *Ler* w formie *tu* to *lês*. | leem
u3 | a minha avó dorme depois do almoço / depois do almoço a minha avó dorme | Moja babcia śpi po obiedzie. | *Dormir* w formie *ele / ela* to *dorme*. | durmo
u3 | eu como sempre em casa / em casa eu como sempre / eu como em casa sempre | Zawsze jem w domu. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*. | comes
u3 | os meus pais vivem no campo / no campo os meus pais vivem | Moi rodzice mieszkają na wsi. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*. | vivo
u3 | o avião parte às seis da manhã / às seis da manhã o avião parte | Samolot odlatuje o szóstej rano. | Dla *ele / ela* czasowniki na *-ir* mają końcówkę *-e*. | partem
u3 | eu perco sempre o autocarro | Zawsze spóźniam się na autobus. | *Perder* w formie *eu* to *perco*. | perdes
u3 | nós preferimos a praia à montanha / à montanha nós preferimos a praia | Wolimy plażę od gór. | *Preferir* w formie *nós* to *preferimos*. | prefere
u3 | tu escreves muito bem em português / em português tu escreves muito bem | Bardzo dobrze piszesz po portugalsku. | Dla *tu* czasowniki na *-er* mają końcówkę *-es*. | escrevem
u3 | vocês saem todas as noites? | Wychodzicie co wieczór? | *Sair* w formie *eles / elas / vocês* to *saem*. | saímos
u3 | nós bebemos vinho tinto ao jantar / ao jantar nós bebemos vinho tinto | Pijemy czerwone wino do kolacji. | Dla *nós* czasowniki na *-er* mają końcówkę *-emos*. | bebe
u3 | este restaurante serve peixe fresco | Ta restauracja podaje świeże ryby. | *Servir* w formie *ele / ela* to *serve*. | sirvo
u3 | eu desço na próxima paragem / na próxima paragem eu desço | Wysiadam na następnym przystanku. | *Descer* w formie *eu* to *desço*. | descemos
u3 | eles não compreendem a pergunta | Oni nie rozumieją pytania. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*. | compreendo
u3 | a Ana recebe muitas prendas no Natal / no Natal a Ana recebe muitas prendas | Ana dostaje na święta dużo prezentów. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*. | recebo
u3 | as crianças comem fruta à tarde / à tarde as crianças comem fruta / as crianças comem à tarde fruta | Dzieci jedzą po południu owoce. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*. | come
u3 | tu abres a loja aos sábados? / aos sábados tu abres a loja? / tu abres aos sábados a loja? | Otwierasz sklep w soboty? | Dla *tu* czasowniki na *-ir* mają końcówkę *-es*. | abre
u3 | eu sinto muito frio no inverno / no inverno eu sinto muito frio / eu sinto no inverno muito frio | Zimą jest mi bardzo zimno. | *Sentir* w formie *eu* to *sinto*. | sentem
u3 | os alunos respondem às perguntas do professor / às perguntas do professor os alunos respondem | Uczniowie odpowiadają na pytania nauczyciela. | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*. | respondes
u3 | nós dormimos oito horas por noite | Śpimy osiem godzin na dobę. | *Dormir* w formie *nós* to *dormimos*. | durmo
u3 | eles preferem viajar de comboio | Oni wolą podróżować pociągiem. | *Preferir* w formie *eles / elas / vocês* to *preferem*. | prefiro
u3 | eu sirvo o café aos clientes / aos clientes eu sirvo o café | Podaję klientom kawę. | *Servir* w formie *eu* to *sirvo*. | servimos
u3 | a minha tia vende fruta no mercado / no mercado a minha tia vende fruta | Moja ciocia sprzedaje owoce na targu. | Dla *ele / ela* czasowniki na *-er* mają końcówkę *-e*. | vendem
u3 | tu conheces um bom restaurante em Braga? / em Braga tu conheces um bom restaurante? | Znasz dobrą restaurację w Bradze? | *Conhecer* w formie *tu* to *conheces*. | conhece
u3 | nós saímos do trabalho às cinco / às cinco nós saímos do trabalho | Wychodzimy z pracy o piątej. | *Sair* w formie *nós* to *saímos*. | saio
u3 | o elevador não sobe até ao quinto andar / ao quinto andar o elevador não sobe até | Winda nie wjeżdża na piąte piętro. | *Subir* w formie *ele / ela* to *sobe*. | sobem
u3 | eu aprendo dez palavras novas por dia | Uczę się dziesięciu nowych słów dziennie. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*. | aprendemos
u3 | vocês vivem nesta rua há muito tempo? / nesta rua há muito tempo vocês vivem? | Od dawna mieszkacie na tej ulicy? | Dla *eles / elas / vocês* czasowniki na *-er* mają końcówkę *-em*. | vivemos
u3 | o Rui pede sempre bacalhau com batatas | Rui zawsze zamawia dorsza z ziemniakami. | *Pedir* w formie *ele / ela* to *pede*. | peço
u3 | os meus amigos partem para o Brasil em maio / em maio os meus amigos partem para o Brasil | Moi przyjaciele wyjeżdżają w maju do Brazylii. | Dla *eles / elas / vocês* czasowniki na *-ir* mają końcówkę *-em*. | parte
u3 | nós ouvimos música portuguesa no carro / no carro nós ouvimos música portuguesa | Słuchamy w samochodzie portugalskiej muzyki. | *Ouvir* w formie *nós* to *ouvimos*. | ouço
u3 | a Sara decide tudo cá em casa / em casa a Sara decide tudo cá / a Sara decide em casa tudo cá | U nas w domu o wszystkim decyduje Sara. | Dla *ele / ela* czasowniki na *-ir* mają końcówkę *-e*. | decides
u3 | eu recebo muitas mensagens no trabalho / no trabalho eu recebo muitas mensagens | Dostaję w pracy dużo wiadomości. | Dla *eu* czasowniki na *-er* mają końcówkę *-o*. | recebemos
u3 | vocês leem o jornal ao pequeno-almoço? / ao pequeno-almoço vocês leem o jornal? | Czytacie gazetę przy śniadaniu? | *Ler* w formie *eles / elas / vocês* to *leem*. | lemos
@ przyimki
w | Quero um café ___ leite. | com | de, em, por | Chcę kawę z mlekiem. | „Z czymś” to *com*.
w | Este presente é ___ ti. | para | por, em, com | Ten prezent jest dla ciebie. | „Dla” to *para*.
w | Moro ___ Lisboa. | em | a, de, por | Mieszkam w Lizbonie. | Miejsce pobytu to *em*.
w | Vou ___ autocarro. | de | com, em, por | Jadę autobusem. | Środek transportu łączy się z *de*.
w | Vamos ___ pé. | a | de, em, com | Idziemy pieszo. | Wyjątek: *a pé*.
p | Bebo chá ___ açúcar. | sem | bez | Piję herbatę bez cukru. | „Bez” to *sem*.
p | Sou ___ Cracóvia. | de | z | Jestem z Krakowa. | Pochodzenie to *de*.
p | Queria um copo ___ água. | de | szklanka wody | Poproszę szklankę wody. | Polski dopełniacz („wody”) zastępuje *de*.
u | falo com a minha mãe | Rozmawiam z mamą. | „Z kimś” to *com*.
u | vou para casa de comboio / vou de comboio para casa | Jadę do domu pociągiem. | *Para casa* bez rodzajnika, a pociągiem to *de comboio*.
w1 | Sou ___ Faro. | de | em, com, por | Jestem z Faro. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Chá ___ limão. | com | de, em, sem | Herbata z cytryną. | „Z kimś” i „z czymś” to *com*.
w1 | Café ___ leite. | sem | com, de, por | Kawa bez mleka. | „Bez” to *sem*.
w1 | Vivo ___ Braga. | em | a, de, por | Mieszkam w Bradze. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
w1 | É ___ mim? | para | por, em, com | To dla mnie? | Odbiorcę, cel i termin wyraża *para*.
w1 | Vou ___ metro. | de | em, com, por | Jadę metrem. | Środek transportu łączy się z *de*, bez rodzajnika.
w1 | Venho ___ pé. | a | de, em, com | Przychodzę pieszo. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości.
w1 | Obrigado ___ tudo. | por | para, em, de | Dziękuję za wszystko. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
w1 | ___ amanhã! | Até | Sem, Com, Por | Do jutra! | Granicę w czasie i przestrzeni wyraża *até*.
w1 | Estamos ___ casa. | em | a, de, por | Jesteśmy w domu. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
w1 | Vamos ___ táxi. | de | em, com, por | Jedziemy taksówką. | Środek transportu łączy się z *de*, bez rodzajnika.
w1 | Férias ___ agosto. | em | a, de, por | Wakacje w sierpniu. | Przed miesiącem i rokiem stoi *em*.
w1 | Sopa ___ legumes. | de | em, com, por | Zupa warzywna. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Vou ___ casa. | para | por, em, com | Idę do domu. | Przy powrocie do domu i przeprowadzce używasz *para*.
w1 | Nasci ___ 1990. | em | a, de, por | Urodziłem się w 1990 roku. | Przed miesiącem i rokiem stoi *em*.
w1 | Um copo ___ leite. | de | em, com, por | Szklanka mleka. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Falo ___ o Rui. | com | de, em, sem | Rozmawiam z Ruim. | „Z kimś” i „z czymś” to *com*.
w1 | Uma mesa ___ dois. | para | por, em, com | Stolik dla dwojga. | Odbiorcę, cel i termin wyraża *para*.
w1 | Uma garrafa ___ vinho. | de | em, com, por | Butelka wina. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Um bolo ___ açúcar. | sem | com, de, por | Ciasto bez cukru. | „Bez” to *sem*.
w1 | Um livro ___ Portugal. | sobre | entre, até, desde | Książka o Portugalii. | Temat rozmowy lub książki wyraża *sobre*.
w1 | Duas vezes ___ dia. | por | para, em, de | Dwa razy na dzień. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
w1 | Não saio ___ ti. | sem | com, de, por | Nie wyjdę bez ciebie. | „Bez” to *sem*.
w1 | Uma sandes ___ queijo. | com | de, em, sem | Kanapka z serem. | „Z kimś” i „z czymś” to *com*.
w1 | A mesa é ___ madeira. | de | em, com, por | Stół jest z drewna. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | O Rui mora ___ os pais. | com | de, em, sem | Rui mieszka z rodzicami. | „Z kimś” i „z czymś” to *com*.
w1 | Eles estão ___ Portugal. | em | a, de, por | Oni są w Portugalii. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
w1 | Tenho uma prenda ___ a Ana. | para | por, em, com | Mam prezent dla Any. | Odbiorcę, cel i termin wyraża *para*.
w1 | Quero um quilo ___ laranjas. | de | em, com, por | Chcę kilogram pomarańczy. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Vamos ao Porto ___ comboio. | de | em, com, por | Jedziemy do Porto pociągiem. | Środek transportu łączy się z *de*, bez rodzajnika.
w1 | Vou ___ pé para a escola. | a | de, em, com | Chodzę do szkoły pieszo. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości.
w1 | Trabalho ___ às seis da tarde. | até | sem, com, por | Pracuję do szóstej po południu. | Granicę w czasie i przestrzeni wyraża *até*.
w1 | Moro aqui ___ maio. | desde | até, sem, com | Mieszkam tu od maja. | Początek trwającej czynności wyraża *desde*.
w1 | O Pedro está ___ a Ana e a Eva. | entre | sem, até, desde | Pedro jest między Aną a Evą. | „Między” to *entre*.
w1 | Este filme é ___ uma família polaca. | sobre | entre, até, desde | Ten film jest o polskiej rodzinie. | Temat rozmowy lub książki wyraża *sobre*.
w1 | O meu aniversário é ___ junho. | em | a, de, por | Mam urodziny w czerwcu. | Przed miesiącem i rokiem stoi *em*.
w1 | Bebo três cafés ___ dia. | por | para, em, de | Piję trzy kawy dziennie. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
w1 | Ela sai de casa ___ casaco. | sem | com, de, por | Ona wychodzi z domu bez kurtki. | „Bez” to *sem*.
w1 | Vivo ___ a minha avó. | com | de, em, sem | Mieszkam z babcią. | „Z kimś” i „z czymś” to *com*.
w1 | O comboio vai ___ Coimbra. | até | sem, com, por | Pociąg jedzie do samej Coimbry. | Granicę w czasie i przestrzeni wyraża *até*.
w1 | A minha amiga é ___ Varsóvia. | de | em, com, por | Moja przyjaciółka jest z Warszawy. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Gosto de café ___ açúcar. | com | de, em, sem | Lubię kawę z cukrem. | „Z kimś” i „z czymś” to *com*.
w1 | Compro flores ___ a minha mãe. | para | por, em, com | Kupuję kwiaty dla mamy. | Odbiorcę, cel i termin wyraża *para*.
w1 | A Rita estuda ___ Lisboa. | em | a, de, por | Rita studiuje w Lizbonie. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
w1 | Quero uma camisola ___ lã. | de | em, com, por | Chcę wełniany sweter. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
w1 | Vou ao médico uma vez ___ ano. | por | para, em, de | Chodzę do lekarza raz w roku. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
p2 | Sou ___ Faro. | de | z / polski dopełniacz | Jestem z Faro. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
p2 | Chá ___ limão. | com | z (kimś, czymś) | Herbata z cytryną. | „Z kimś” i „z czymś” to *com*.
p2 | Café ___ leite. | sem | bez | Kawa bez mleka. | „Bez” to *sem*.
p2 | Vivo ___ Braga. | em | w | Mieszkam w Bradze. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
p2 | É ___ mim? | para | dla / na | To dla mnie? | Odbiorcę, cel i termin wyraża *para*.
p2 | Vou ___ metro. | de | środek transportu | Jadę metrem. | Środek transportu łączy się z *de*, bez rodzajnika.
p2 | Venho ___ pé. | a | tu jedna litera | Przychodzę pieszo. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości.
p2 | Obrigado ___ tudo. | por | za / na (dzień, miesiąc), 3 litery | Dziękuję za wszystko. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
p2 | ___ amanhã! | Até | do (granica) | Do jutra! | Granicę w czasie i przestrzeni wyraża *até*.
p2 | Estamos ___ casa. | em | w | Jesteśmy w domu. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
p2 | Vamos ___ táxi. | de | środek transportu | Jedziemy taksówką. | Środek transportu łączy się z *de*, bez rodzajnika.
p2 | Férias ___ agosto. | em | w (miesiąc, rok) | Wakacje w sierpniu. | Przed miesiącem i rokiem stoi *em*.
p2 | Sopa ___ legumes. | de | z / polski dopełniacz | Zupa warzywna. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
p2 | Vou ___ casa. | para | do (na dłużej), 4 litery | Idę do domu. | Przy powrocie do domu i przeprowadzce używasz *para*.
p2 | Nasci ___ 1990. | em | w (miesiąc, rok) | Urodziłem się w 1990 roku. | Przed miesiącem i rokiem stoi *em*.
p2 | Um copo ___ leite. | de | z / polski dopełniacz | Szklanka mleka. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
p2 | Falo ___ o Rui. | com | z (kimś, czymś) | Rozmawiam z Ruim. | „Z kimś” i „z czymś” to *com*.
p2 | Uma mesa ___ dois. | para | dla / na | Stolik dla dwojga. | Odbiorcę, cel i termin wyraża *para*.
p2 | Uma garrafa ___ vinho. | de | z / polski dopełniacz | Butelka wina. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
p2 | Um bolo ___ açúcar. | sem | bez | Ciasto bez cukru. | „Bez” to *sem*.
p2 | Um livro ___ Portugal. | sobre | o (na temat), 5 liter | Książka o Portugalii. | Temat rozmowy lub książki wyraża *sobre*.
p2 | Duas vezes ___ dia. | por | za / na (dzień, miesiąc), 3 litery | Dwa razy na dzień. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
p2 | O exercício é ___ amanhã. | para | dla / na | Ćwiczenie jest na jutro. | Odbiorcę, cel i termin wyraża *para*.
p2 | A loja está aberta ___ às nove. | até | do (granica) | Sklep jest otwarty do dziewiątej. | Granicę w czasie i przestrzeni wyraża *até*.
p2 | Falamos muito ___ futebol. | sobre | o (na temat), 5 liter | Dużo rozmawiamy o piłce nożnej. | Temat rozmowy lub książki wyraża *sobre*.
p2 | Eu começo ___ trabalhar às oito. | a | tu jedna litera | Zaczynam pracować o ósmej. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości.
p2 | Vamos jantar ___ os nossos amigos. | com | z (kimś, czymś) | Idziemy na kolację z naszymi przyjaciółmi. | „Z kimś” i „z czymś” to *com*.
p2 | Este autocarro passa ___ Braga. | por | za / na (dzień, miesiąc), 3 litery | Ten autobus przejeżdża przez Bragę. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
p2 | Ela vai ___ casa às cinco. | para | do (na dłużej), 4 litery | Ona idzie do domu o piątej. | Przy powrocie do domu i przeprowadzce używasz *para*.
p2 | Este vinho é ___ Portugal. | de | z / polski dopełniacz | To wino jest z Portugalii. | Pochodzenie, materiał, zawartość i własność wyraża *de*.
p2 | Queria um bilhete ___ Coimbra. | para | dla / na | Poproszę bilet do Coimbry. | Odbiorcę, cel i termin wyraża *para*.
p2 | Tomo o pequeno-almoço ___ casa. | em | w | Jem śniadanie w domu. | Miejsce, w którym ktoś lub coś jest, wyraża *em*.
p2 | Quero um bife ___ batatas fritas. | com | z (kimś, czymś) | Chcę befsztyk z frytkami. | „Z kimś” i „z czymś” to *com*.
p2 | Não consigo ler ___ óculos. | sem | bez | Nie mogę czytać bez okularów. | „Bez” to *sem*.
p2 | A escola fica ___ o banco e o jardim. | entre | między | Szkoła jest między bankiem a parkiem. | „Między” to *entre*.
p2 | O meu irmão vai ___ bicicleta para o trabalho. | de | środek transportu | Mój brat jeździ do pracy rowerem. | Środek transportu łączy się z *de*, bez rodzajnika.
p2 | Ele paga dez euros ___ mês. | por | za / na (dzień, miesiąc), 3 litery | On płaci dziesięć euro na miesiąc. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
p2 | A minha filha aprende ___ nadar. | a | tu jedna litera | Moja córka uczy się pływać. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości.
p2 | Estudo português ___ janeiro. | desde | od (początek) | Uczę się portugalskiego od stycznia. | Początek trwającej czynności wyraża *desde*.
p2 | Volto a Lisboa ___ setembro. | em | w (miesiąc, rok) | Wracam do Lizbony we wrześniu. | Przed miesiącem i rokiem stoi *em*.
p2 | Esta sopa é boa ___ as crianças. | para | dla / na | Ta zupa jest dobra dla dzieci. | Odbiorcę, cel i termin wyraża *para*.
p2 | O João vai ao cinema ___ a irmã. | com | z (kimś, czymś) | João idzie do kina z siostrą. | „Z kimś” i „z czymś” to *com*.
p2 | Eu ajudo a minha mãe ___ cozinhar. | a | tu jedna litera | Pomagam mamie gotować. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości.
p2 | O professor fala ___ a história de Portugal. | sobre | o (na temat), 5 liter | Nauczyciel mówi o historii Portugalii. | Temat rozmowy lub książki wyraża *sobre*.
p2 | Não vou para a praia ___ chapéu. | sem | bez | Nie idę na plażę bez kapelusza. | „Bez” to *sem*.
p2 | Pago vinte euros ___ este livro. | por | za / na (dzień, miesiąc), 3 litery | Płacę za tę książkę dwadzieścia euro. | „Za coś”, „na dzień” i „przez miejsce” to *por*.
u3 | não saio sem ti | Nie wyjdę bez ciebie. | „Bez” to *sem*. | com
u3 | uma sandes com queijo | Kanapka z serem. | „Z kimś” i „z czymś” to *com*. | sem
u3 | a mesa é de madeira | Stół jest z drewna. | Pochodzenie, materiał, zawartość i własność wyraża *de*. | com
u3 | o Rui mora com os pais | Rui mieszka z rodzicami. | „Z kimś” i „z czymś” to *com*. | sem
u3 | eles estão em Portugal / em Portugal eles estão | Oni są w Portugalii. | Miejsce, w którym ktoś lub coś jest, wyraża *em*. | por
u3 | tenho uma prenda para a Ana | Mam prezent dla Any. | Odbiorcę, cel i termin wyraża *para*. | por
u3 | quero um quilo de laranjas | Chcę kilogram pomarańczy. | Pochodzenie, materiał, zawartość i własność wyraża *de*. | com
u3 | vamos ao Porto de comboio | Jedziemy do Porto pociągiem. | Środek transportu łączy się z *de*, bez rodzajnika. | com
u3 | vou a pé para a escola | Chodzę do szkoły pieszo. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości. | com
u3 | trabalho até às seis da tarde / às seis da tarde trabalho até | Pracuję do szóstej po południu. | Granicę w czasie i przestrzeni wyraża *até*. | sem
u3 | moro aqui desde maio | Mieszkam tu od maja. | Początek trwającej czynności wyraża *desde*. | até
u3 | o Pedro está entre a Ana e a Eva | Pedro jest między Aną a Evą. | „Między” to *entre*. | sem
u3 | este filme é sobre uma família polaca | Ten film jest o polskiej rodzinie. | Temat rozmowy lub książki wyraża *sobre*. | entre
u3 | o meu aniversário é em junho / em junho o meu aniversário é | Mam urodziny w czerwcu. | Przed miesiącem i rokiem stoi *em*. | por
u3 | bebo três cafés por dia | Piję trzy kawy dziennie. | „Za coś”, „na dzień” i „przez miejsce” to *por*. | para
u3 | ela sai de casa sem casaco | Ona wychodzi z domu bez kurtki. | „Bez” to *sem*. | com
u3 | vivo com a minha avó | Mieszkam z babcią. | „Z kimś” i „z czymś” to *com*. | sem
u3 | o comboio vai até Coimbra | Pociąg jedzie do samej Coimbry. | Granicę w czasie i przestrzeni wyraża *até*. | sem
u3 | a minha amiga é de Varsóvia | Moja przyjaciółka jest z Warszawy. | Pochodzenie, materiał, zawartość i własność wyraża *de*. | com
u3 | gosto de café com açúcar | Lubię kawę z cukrem. | „Z kimś” i „z czymś” to *com*. | sem
u3 | compro flores para a minha mãe | Kupuję kwiaty dla mamy. | Odbiorcę, cel i termin wyraża *para*. | por
u3 | a Rita estuda em Lisboa / em Lisboa a Rita estuda | Rita studiuje w Lizbonie. | Miejsce, w którym ktoś lub coś jest, wyraża *em*. | por
u3 | quero uma camisola de lã | Chcę wełniany sweter. | Pochodzenie, materiał, zawartość i własność wyraża *de*. | com
u3 | vou ao médico uma vez por ano | Chodzę do lekarza raz w roku. | „Za coś”, „na dzień” i „przez miejsce” to *por*. | para
u3 | o exercício é para amanhã / amanhã o exercício é para | Ćwiczenie jest na jutro. | Odbiorcę, cel i termin wyraża *para*. | por
u3 | a loja está aberta até às nove / às nove a loja está aberta até | Sklep jest otwarty do dziewiątej. | Granicę w czasie i przestrzeni wyraża *até*. | sem
u3 | falamos muito sobre futebol | Dużo rozmawiamy o piłce nożnej. | Temat rozmowy lub książki wyraża *sobre*. | entre
u3 | eu começo a trabalhar às oito / às oito eu começo a trabalhar | Zaczynam pracować o ósmej. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości. | com
u3 | vamos jantar com os nossos amigos | Idziemy na kolację z naszymi przyjaciółmi. | „Z kimś” i „z czymś” to *com*. | sem
u3 | este autocarro passa por Braga | Ten autobus przejeżdża przez Bragę. | „Za coś”, „na dzień” i „przez miejsce” to *por*. | para
u3 | ela vai para casa às cinco / às cinco ela vai para casa | Ona idzie do domu o piątej. | Przy powrocie do domu i przeprowadzce używasz *para*. | por
u3 | este vinho é de Portugal | To wino jest z Portugalii. | Pochodzenie, materiał, zawartość i własność wyraża *de*. | com
u3 | queria um bilhete para Coimbra | Poproszę bilet do Coimbry. | Odbiorcę, cel i termin wyraża *para*. | por
u3 | tomo o pequeno-almoço em casa / em casa tomo o pequeno-almoço | Jem śniadanie w domu. | Miejsce, w którym ktoś lub coś jest, wyraża *em*. | por
u3 | quero um bife com batatas fritas | Chcę befsztyk z frytkami. | „Z kimś” i „z czymś” to *com*. | sem
u3 | não consigo ler sem óculos | Nie mogę czytać bez okularów. | „Bez” to *sem*. | com
u3 | a escola fica entre o banco e o jardim | Szkoła jest między bankiem a parkiem. | „Między” to *entre*. | sem
u3 | o meu irmão vai de bicicleta para o trabalho | Mój brat jeździ do pracy rowerem. | Środek transportu łączy się z *de*, bez rodzajnika. | com
u3 | ele paga dez euros por mês | On płaci dziesięć euro na miesiąc. | „Za coś”, „na dzień” i „przez miejsce” to *por*. | para
u3 | a minha filha aprende a nadar | Moja córka uczy się pływać. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości. | com
u3 | estudo português desde janeiro | Uczę się portugalskiego od stycznia. | Początek trwającej czynności wyraża *desde*. | até
u3 | volto a Lisboa em setembro / em setembro volto a Lisboa | Wracam do Lizbony we wrześniu. | Przed miesiącem i rokiem stoi *em*. | por
u3 | esta sopa é boa para as crianças | Ta zupa jest dobra dla dzieci. | Odbiorcę, cel i termin wyraża *para*. | por
u3 | o João vai ao cinema com a irmã / ao cinema com a irmã o João vai | João idzie do kina z siostrą. | „Z kimś” i „z czymś” to *com*. | sem
u3 | eu ajudo a minha mãe a cozinhar | Pomagam mamie gotować. | *A pé* i *a* przed wieloma czasownikami trzeba zapamiętać w całości. | com
u3 | o professor fala sobre a história de Portugal | Nauczyciel mówi o historii Portugalii. | Temat rozmowy lub książki wyraża *sobre*. | entre
u3 | não vou para a praia sem chapéu | Nie idę na plażę bez kapelusza. | „Bez” to *sem*. | com
u3 | pago vinte euros por este livro | Płacę za tę książkę dwadzieścia euro. | „Za coś”, „na dzień” i „przez miejsce” to *por*. | para
@ sciagniecia
w | O livro está ___ mesa. | na | no, em a, da | Książka jest na stole. | *Em + a = na*.
w | Vamos ___ cinema. | ao | à, a o, no | Idziemy do kina. | *A + o = ao*.
w | O carro ___ Pedro é novo. | do | da, de o, no | Samochód Pedra jest nowy. | *De + o = do*, bo mówi się *o Pedro*.
w | Vou ___ praia. | à | ao, a, na | Idę na plażę. | *A + a = à*, z akcentem w lewo.
w | Vivo ___ Portugal. | em | no, na, ao | Mieszkam w Portugalii. | *Portugal* nie ma rodzajnika, więc nie ma ściągnięcia.
p | Moro ___ Porto. | no | em + o | Mieszkam w Porto. | Porto ma rodzajnik: *o Porto*, stąd *no*.
p | A porta ___ casa é verde. | da | de + a | Drzwi domu są zielone. | *De + a = da*.
p | Passo ___ farmácia. | pela | por + a | Przechodzę obok apteki. | *Por + a = pela*.
p | Moro ___ apartamento. | num | em + um | Mieszkam w mieszkaniu. | *Em + um = num*.
p | Queres jantar ___? | comigo | com + mim | Chcesz zjeść ze mną kolację? | *Com + mim* ma osobną formę *comigo*.
u | as chaves estão no carro / no carro estão as chaves | Klucze są w samochodzie. | *Em + o = no*.
u | gosto da casa dela | Podoba mi się jej dom. | *De + a = da*, *de + ela = dela*.
w1 | Estou ___ carro. | no | na, nos, em o | Jestem w samochodzie. | *Em + o = no*. Rodzajnik pasuje do słowa *carro*.
w1 | Vou ___ banco. | ao | à, aos, a o | Idę do banku. | *A + o = ao*. Rodzajnik pasuje do słowa *banco*.
w1 | Vamos ___ escola. | à | ao, às, a a | Idziemy do szkoły. | *A + a = à*. Rodzajnik pasuje do słowa *escola*.
w1 | Moro ___ cidade. | na | no, nas, em a | Mieszkam w mieście. | *Em + a = na*. Rodzajnik pasuje do słowa *cidade*.
w1 | Gosto ___ verão. | do | da, dos, de o | Lubię lato. | *De + o = do*. Rodzajnik pasuje do słowa *verão*.
w1 | Vivo ___ casa. | numa | num, na, em uma | Mieszkam w domu. | *Em + uma = numa*. Rodzajnik pasuje do słowa *casa*.
w1 | Vou ___ compras. | às | aos, à, a as | Idę na zakupy. | *A + as = às*. Rodzajnik pasuje do słowa *compras*.
w1 | Passo ___ parque. | pelo | pela, pelos, por o | Przechodzę przez park. | *Por + o = pelo*. Rodzajnik pasuje do słowa *parque*.
w1 | Falo ___ telefone. | ao | à, aos, a o | Rozmawiam przez telefon. | *A + o = ao*. Rodzajnik pasuje do słowa *telefone*.
w1 | Janto ___ oito. | às | aos, à, a as | Jem kolację o ósmej. | *A + as = às*. Rodzajnik pasuje do słowa *oito*.
w1 | Vens ___? | comigo | contigo, com mim, com eu | Idziesz ze mną? | *Com + mim* łączy się w jedno słowo *comigo*.
w1 | Quero ir ___. | contigo | comigo, com ti, com tu | Chcę iść z tobą. | *Com + ti* łączy się w jedno słowo *contigo*.
w1 | Obrigado ___ ajuda. | pela | pelo, pelas, por a | Dziękuję za pomoc. | *Por + a = pela*. Rodzajnik pasuje do słowa *ajuda*.
w1 | Trabalho ___ hotel. | num | numa, no, em um | Pracuję w hotelu. | *Em + um = num*. Rodzajnik pasuje do słowa *hotel*.
w1 | Obrigado ___ café. | pelo | pela, pelos, por o | Dziękuję za kawę. | *Por + o = pelo*. Rodzajnik pasuje do słowa *café*.
w1 | A porta ___ quarto. | do | da, dos, de o | Drzwi pokoju. | *De + o = do*. Rodzajnik pasuje do słowa *quarto*.
w1 | O livro ___ Ana. | da | do, das, de a | Książka Any. | *De + a = da*. Rodzajnik pasuje do słowa *Ana*.
w1 | Ela está ___ cozinha. | na | no, nas, em a | Ona jest w kuchni. | *Em + a = na*. Rodzajnik pasuje do słowa *cozinha*.
w1 | O gato ___ Rui. | do | da, dos, de o | Kot Ruiego. | *De + o = do*. Rodzajnik pasuje do słowa *Rui*.
w1 | Os livros ___ alunos. | dos | das, do, de os | Książki uczniów. | *De + os = dos*. Rodzajnik pasuje do słowa *alunos*.
w1 | A casa ___ é velha. | dele | dela, deles, de ele | Jego dom jest stary. | *De + ele* łączy się w jedno słowo *dele*.
w1 | O pai ___ é médico. | dela | dele, delas, de ela | Jej tata jest lekarzem. | *De + ela* łączy się w jedno słowo *dela*.
w1 | As ruas ___ cidade. | da | do, das, de a | Ulice miasta. | *De + a = da*. Rodzajnik pasuje do słowa *cidade*.
w1 | As luzes ___ casas. | das | dos, da, de as | Światła domów. | *De + as = das*. Rodzajnik pasuje do słowa *casas*.
w1 | As meninas estão ___ jardim. | no | na, nos, em o | Dziewczynki są w ogrodzie. | *Em + o = no*. Rodzajnik pasuje do słowa *jardim*.
w1 | Vamos ___ mercado de manhã. | ao | à, aos, a o | Idziemy rano na targ. | *A + o = ao*. Rodzajnik pasuje do słowa *mercado*.
w1 | O leite está ___ frigorífico. | no | na, nos, em o | Mleko jest w lodówce. | *Em + o = no*. Rodzajnik pasuje do słowa *frigorífico*.
w1 | A chave ___ porta está aqui. | da | do, das, de a | Klucz do drzwi jest tutaj. | *De + a = da*. Rodzajnik pasuje do słowa *porta*.
w1 | O meu pai está ___ trabalho. | no | na, nos, em o | Mój tata jest w pracy. | *Em + o = no*. Rodzajnik pasuje do słowa *trabalho*.
w1 | Ela gosta ___ praia. | da | do, das, de a | Ona lubi plażę. | *De + a = da*. Rodzajnik pasuje do słowa *praia*.
w1 | Vou ___ farmácia comprar aspirina. | à | ao, às, a a | Idę do apteki kupić aspirynę. | *A + a = à*. Rodzajnik pasuje do słowa *farmácia*.
w1 | O jornal está ___ cadeira. | na | no, nas, em a | Gazeta jest na krześle. | *Em + a = na*. Rodzajnik pasuje do słowa *cadeira*.
w1 | Os sapatos ___ crianças são novos. | das | dos, da, de as | Buty dzieci są nowe. | *De + as = das*. Rodzajnik pasuje do słowa *crianças*.
w1 | Comemos ___ restaurante pequeno. | num | numa, no, em um | Jemy w małej restauracji. | *Em + um = num*. Rodzajnik pasuje do słowa *restaurante*.
w1 | Eles moram ___ rua calma. | numa | num, na, em uma | Oni mieszkają na spokojnej ulicy. | *Em + uma = numa*. Rodzajnik pasuje do słowa *rua*.
w1 | Gosto muito ___ teus sapatos. | dos | das, do, de os | Bardzo podobają mi się twoje buty. | *De + os = dos*. Rodzajnik pasuje do słowa *teus*.
w1 | A Marta vai ___ médico amanhã. | ao | à, aos, a o | Marta idzie jutro do lekarza. | *A + o = ao*. Rodzajnik pasuje do słowa *médico*.
w1 | O comboio passa ___ ponte. | pela | pelo, pelas, por a | Pociąg przejeżdża przez most. | *Por + a = pela*. Rodzajnik pasuje do słowa *ponte*.
w1 | Há flores ___ janelas. | nas | nos, na, em as | W oknach są kwiaty. | *Em + as = nas*. Rodzajnik pasuje do słowa *janelas*.
w1 | A cor ___ carro é bonita. | do | da, dos, de o | Kolor samochodu jest ładny. | *De + o = do*. Rodzajnik pasuje do słowa *carro*.
w1 | Estudamos ___ biblioteca à tarde. | na | no, nas, em a | Uczymy się w bibliotece po południu. | *Em + a = na*. Rodzajnik pasuje do słowa *biblioteca*.
w1 | Vocês querem ir ___ ao cinema? | connosco | contigo, com nós, comigo | Chcecie iść z nami do kina? | *Com + nós* łączy się w jedno słowo *connosco*.
w1 | Dou água ___ gatos. | aos | às, ao, a os | Daję kotom wodę. | *A + os = aos*. Rodzajnik pasuje do słowa *gatos*.
w1 | O meu irmão trabalha ___ banco. | num | numa, no, em um | Mój brat pracuje w banku. | *Em + um = num*. Rodzajnik pasuje do słowa *banco*.
w1 | A aula começa ___ nove horas. | às | aos, à, a as | Lekcja zaczyna się o dziewiątej. | *A + as = às*. Rodzajnik pasuje do słowa *nove*.
w1 | Os filhos ___ são pequenos. | deles | delas, dele, de eles | Ich dzieci są małe. | *De + eles* łączy się w jedno słowo *deles*.
p2 | Vamos ___ escola. | à | a + a | Idziemy do szkoły. | *A + a = à*. Rodzajnik pasuje do słowa *escola*.
p2 | Moro ___ cidade. | na | em + a | Mieszkam w mieście. | *Em + a = na*. Rodzajnik pasuje do słowa *cidade*.
p2 | Gosto ___ verão. | do | de + o | Lubię lato. | *De + o = do*. Rodzajnik pasuje do słowa *verão*.
p2 | Vivo ___ casa. | numa | em + uma | Mieszkam w domu. | *Em + uma = numa*. Rodzajnik pasuje do słowa *casa*.
p2 | Vou ___ compras. | às | a + as | Idę na zakupy. | *A + as = às*. Rodzajnik pasuje do słowa *compras*.
p2 | Passo ___ parque. | pelo | por + o | Przechodzę przez park. | *Por + o = pelo*. Rodzajnik pasuje do słowa *parque*.
p2 | Falo ___ telefone. | ao | a + o | Rozmawiam przez telefon. | *A + o = ao*. Rodzajnik pasuje do słowa *telefone*.
p2 | Janto ___ oito. | às | a + as | Jem kolację o ósmej. | *A + as = às*. Rodzajnik pasuje do słowa *oito*.
p2 | Vens ___? | comigo | com + mim | Idziesz ze mną? | *Com + mim* łączy się w jedno słowo *comigo*.
p2 | Quero ir ___. | contigo | com + ti | Chcę iść z tobą. | *Com + ti* łączy się w jedno słowo *contigo*.
p2 | Obrigado ___ ajuda. | pela | por + a | Dziękuję za pomoc. | *Por + a = pela*. Rodzajnik pasuje do słowa *ajuda*.
p2 | Trabalho ___ hotel. | num | em + um | Pracuję w hotelu. | *Em + um = num*. Rodzajnik pasuje do słowa *hotel*.
p2 | Obrigado ___ café. | pelo | por + o | Dziękuję za kawę. | *Por + o = pelo*. Rodzajnik pasuje do słowa *café*.
p2 | A porta ___ quarto. | do | de + o | Drzwi pokoju. | *De + o = do*. Rodzajnik pasuje do słowa *quarto*.
p2 | O livro ___ Ana. | da | de + a | Książka Any. | *De + a = da*. Rodzajnik pasuje do słowa *Ana*.
p2 | Ela está ___ cozinha. | na | em + a | Ona jest w kuchni. | *Em + a = na*. Rodzajnik pasuje do słowa *cozinha*.
p2 | O gato ___ Rui. | do | de + o | Kot Ruiego. | *De + o = do*. Rodzajnik pasuje do słowa *Rui*.
p2 | Os livros ___ alunos. | dos | de + os | Książki uczniów. | *De + os = dos*. Rodzajnik pasuje do słowa *alunos*.
p2 | A casa ___ é velha. | dele | de + ele | Jego dom jest stary. | *De + ele* łączy się w jedno słowo *dele*.
p2 | O pai ___ é médico. | dela | de + ela | Jej tata jest lekarzem. | *De + ela* łączy się w jedno słowo *dela*.
p2 | Há muitos turistas ___ museus. | nos | em + os | W muzeach jest dużo turystów. | *Em + os = nos*. Rodzajnik pasuje do słowa *museus*.
p2 | As janelas ___ apartamento são grandes. | do | de + o | Okna mieszkania są duże. | *De + o = do*. Rodzajnik pasuje do słowa *apartamento*.
p2 | Escrevo uma carta ___ meus avós. | aos | a + os | Piszę list do moich dziadków. | *A + os = aos*. Rodzajnik pasuje do słowa *meus*.
p2 | O casaco está ___ armário. | no | em + o | Kurtka jest w szafie. | *Em + o = no*. Rodzajnik pasuje do słowa *armário*.
p2 | Ela vive ___ cidade pequena. | numa | em + uma | Ona mieszka w małym mieście. | *Em + uma = numa*. Rodzajnik pasuje do słowa *cidade*.
p2 | Dou um presente ___ minha irmã. | à | a + a | Daję prezent mojej siostrze. | *A + a = à*. Rodzajnik pasuje do słowa *minha*.
p2 | Quero falar ___ depois do jantar. | contigo | com + ti | Chcę z tobą porozmawiać po kolacji. | *Com + ti* łączy się w jedno słowo *contigo*.
p2 | A Eva janta ___ ao domingo. | connosco | com + nós | Eva je z nami kolację w niedziele. | *Com + nós* łączy się w jedno słowo *connosco*.
p2 | O carro ___ está na garagem. | dela | de + ela | Jej samochód jest w garażu. | *De + ela* łączy się w jedno słowo *dela*.
p2 | Os quartos ___ hotéis são caros. | dos | de + os | Pokoje w hotelach są drogie. | *De + os = dos*. Rodzajnik pasuje do słowa *hotéis*.
p2 | Vamos ___ teatro no sábado. | ao | a + o | W sobotę idziemy do teatru. | *A + o = ao*. Rodzajnik pasuje do słowa *teatro*.
p2 | O cão dorme ___ cama do Tiago. | na | em + a | Pies śpi w łóżku Tiago. | *Em + a = na*. Rodzajnik pasuje do słowa *cama*.
p2 | Não gosto ___ frio de janeiro. | do | de + o | Nie lubię styczniowego zimna. | *De + o = do*. Rodzajnik pasuje do słowa *frio*.
p2 | A minha mala está ___ comboio. | no | em + o | Moja walizka jest w pociągu. | *Em + o = no*. Rodzajnik pasuje do słowa *comboio*.
p2 | Caminhamos ___ ruas de Lisboa. | pelas | por + as | Spacerujemy ulicami Lizbony. | *Por + as = pelas*. Rodzajnik pasuje do słowa *ruas*.
p2 | O avô conta histórias ___ crianças. | às | a + as | Dziadek opowiada dzieciom historie. | *A + as = às*. Rodzajnik pasuje do słowa *crianças*.
p2 | Pago vinte euros ___ bilhetes. | pelos | por + os | Płacę za bilety dwadzieścia euro. | *Por + os = pelos*. Rodzajnik pasuje do słowa *bilhetes*.
p2 | A casa ___ meus avós tem jardim. | dos | de + os | Dom moich dziadków ma ogród. | *De + os = dos*. Rodzajnik pasuje do słowa *meus*.
p2 | Eles chegam ___ estação às dez. | à | a + a | Oni przyjeżdżają na dworzec o dziesiątej. | *A + a = à*. Rodzajnik pasuje do słowa *estação*.
p2 | A mãe ___ é professora de francês. | dele | de + ele | Jego mama jest nauczycielką francuskiego. | *De + ele* łączy się w jedno słowo *dele*.
p2 | Vivemos ___ país bonito. | num | em + um | Mieszkamy w pięknym kraju. | *Em + um = num*. Rodzajnik pasuje do słowa *país*.
p2 | O preço ___ laranjas está alto. | das | de + as | Cena pomarańczy jest wysoka. | *De + as = das*. Rodzajnik pasuje do słowa *laranjas*.
p2 | O telemóvel está ___ mochila da Sara. | na | em + a | Komórka jest w plecaku Sary. | *Em + a = na*. Rodzajnik pasuje do słowa *mochila*.
p2 | Vou ___ supermercado depois do trabalho. | ao | a + o | Po pracy idę do supermarketu. | *A + o = ao*. Rodzajnik pasuje do słowa *supermercado*.
u3 | as ruas da cidade | Ulice miasta. | *De + a = da*. Rodzajnik pasuje do słowa *cidade*. | das
u3 | as luzes das casas | Światła domów. | *De + as = das*. Rodzajnik pasuje do słowa *casas*. | dos
u3 | as meninas estão no jardim / no jardim as meninas estão | Dziewczynki są w ogrodzie. | *Em + o = no*. Rodzajnik pasuje do słowa *jardim*. | nos
u3 | vamos ao mercado de manhã / de manhã vamos ao mercado | Idziemy rano na targ. | *A + o = ao*. Rodzajnik pasuje do słowa *mercado*. | aos
u3 | o leite está no frigorífico / no frigorífico o leite está | Mleko jest w lodówce. | *Em + o = no*. Rodzajnik pasuje do słowa *frigorífico*. | nos
u3 | a chave da porta está aqui / aqui a chave da porta está | Klucz do drzwi jest tutaj. | *De + a = da*. Rodzajnik pasuje do słowa *porta*. | das
u3 | o meu pai está no trabalho / no trabalho o meu pai está | Mój tata jest w pracy. | *Em + o = no*. Rodzajnik pasuje do słowa *trabalho*. | nos
u3 | ela gosta da praia | Ona lubi plażę. | *De + a = da*. Rodzajnik pasuje do słowa *praia*. | das
u3 | vou à farmácia comprar aspirina | Idę do apteki kupić aspirynę. | *A + a = à*. Rodzajnik pasuje do słowa *farmácia*. | ao
u3 | o jornal está na cadeira / na cadeira o jornal está | Gazeta jest na krześle. | *Em + a = na*. Rodzajnik pasuje do słowa *cadeira*. | nas
u3 | os sapatos das crianças são novos | Buty dzieci są nowe. | *De + as = das*. Rodzajnik pasuje do słowa *crianças*. | dos
u3 | comemos num restaurante pequeno | Jemy w małej restauracji. | *Em + um = num*. Rodzajnik pasuje do słowa *restaurante*. | numa
u3 | eles moram numa rua calma / numa rua calma eles moram | Oni mieszkają na spokojnej ulicy. | *Em + uma = numa*. Rodzajnik pasuje do słowa *rua*. | num
u3 | gosto muito dos teus sapatos | Bardzo podobają mi się twoje buty. | *De + os = dos*. Rodzajnik pasuje do słowa *teus*. | das
u3 | a Marta vai ao médico amanhã / amanhã a Marta vai ao médico / ao médico amanhã a Marta vai | Marta idzie jutro do lekarza. | *A + o = ao*. Rodzajnik pasuje do słowa *médico*. | aos
u3 | o comboio passa pela ponte | Pociąg przejeżdża przez most. | *Por + a = pela*. Rodzajnik pasuje do słowa *ponte*. | pelo
u3 | há flores nas janelas / nas janelas há flores | W oknach są kwiaty. | *Em + as = nas*. Rodzajnik pasuje do słowa *janelas*. | nos
u3 | a cor do carro é bonita | Kolor samochodu jest ładny. | *De + o = do*. Rodzajnik pasuje do słowa *carro*. | dos
u3 | estudamos na biblioteca à tarde / à tarde estudamos na biblioteca | Uczymy się w bibliotece po południu. | *Em + a = na*. Rodzajnik pasuje do słowa *biblioteca*. | nas
u3 | vocês querem ir connosco ao cinema? / ao cinema vocês querem ir connosco? | Chcecie iść z nami do kina? | *Com + nós* łączy się w jedno słowo *connosco*. | contigo
u3 | dou água aos gatos / aos gatos dou água | Daję kotom wodę. | *A + os = aos*. Rodzajnik pasuje do słowa *gatos*. | às
u3 | o meu irmão trabalha num banco / num banco o meu irmão trabalha | Mój brat pracuje w banku. | *Em + um = num*. Rodzajnik pasuje do słowa *banco*. | numa
u3 | a aula começa às nove horas / às nove horas a aula começa | Lekcja zaczyna się o dziewiątej. | *A + as = às*. Rodzajnik pasuje do słowa *nove*. | aos
u3 | os filhos deles são pequenos | Ich dzieci są małe. | *De + eles* łączy się w jedno słowo *deles*. | delas
u3 | há muitos turistas nos museus / nos museus há muitos turistas | W muzeach jest dużo turystów. | *Em + os = nos*. Rodzajnik pasuje do słowa *museus*. | nas
u3 | as janelas do apartamento são grandes | Okna mieszkania są duże. | *De + o = do*. Rodzajnik pasuje do słowa *apartamento*. | dos
u3 | escrevo uma carta aos meus avós / aos meus avós escrevo uma carta | Piszę list do moich dziadków. | *A + os = aos*. Rodzajnik pasuje do słowa *meus*. | às
u3 | o casaco está no armário / no armário o casaco está | Kurtka jest w szafie. | *Em + o = no*. Rodzajnik pasuje do słowa *armário*. | nos
u3 | ela vive numa cidade pequena / numa cidade pequena ela vive | Ona mieszka w małym mieście. | *Em + uma = numa*. Rodzajnik pasuje do słowa *cidade*. | num
u3 | dou um presente à minha irmã / à minha irmã dou um presente | Daję prezent mojej siostrze. | *A + a = à*. Rodzajnik pasuje do słowa *minha*. | ao
u3 | quero falar contigo depois do jantar / depois do jantar quero falar contigo | Chcę z tobą porozmawiać po kolacji. | *Com + ti* łączy się w jedno słowo *contigo*. | comigo
u3 | a Eva janta connosco ao domingo / ao domingo a Eva janta connosco | Eva je z nami kolację w niedziele. | *Com + nós* łączy się w jedno słowo *connosco*. | contigo
u3 | o carro dela está na garagem / na garagem o carro dela está | Jej samochód jest w garażu. | *De + ela* łączy się w jedno słowo *dela*. | dele
u3 | os quartos dos hotéis são caros | Pokoje w hotelach są drogie. | *De + os = dos*. Rodzajnik pasuje do słowa *hotéis*. | das
u3 | vamos ao teatro no sábado / no sábado vamos ao teatro | W sobotę idziemy do teatru. | *A + o = ao*. Rodzajnik pasuje do słowa *teatro*. | aos
u3 | o cão dorme na cama do Tiago / na cama do Tiago o cão dorme | Pies śpi w łóżku Tiago. | *Em + a = na*. Rodzajnik pasuje do słowa *cama*. | nas
u3 | não gosto do frio de janeiro | Nie lubię styczniowego zimna. | *De + o = do*. Rodzajnik pasuje do słowa *frio*. | dos
u3 | a minha mala está no comboio / no comboio a minha mala está | Moja walizka jest w pociągu. | *Em + o = no*. Rodzajnik pasuje do słowa *comboio*. | nos
u3 | caminhamos pelas ruas de Lisboa | Spacerujemy ulicami Lizbony. | *Por + as = pelas*. Rodzajnik pasuje do słowa *ruas*. | pelos
u3 | o avô conta histórias às crianças / às crianças o avô conta histórias | Dziadek opowiada dzieciom historie. | *A + as = às*. Rodzajnik pasuje do słowa *crianças*. | aos
u3 | pago vinte euros pelos bilhetes | Płacę za bilety dwadzieścia euro. | *Por + os = pelos*. Rodzajnik pasuje do słowa *bilhetes*. | pelas
u3 | a casa dos meus avós tem jardim | Dom moich dziadków ma ogród. | *De + os = dos*. Rodzajnik pasuje do słowa *meus*. | das
u3 | eles chegam à estação às dez / à estação às dez eles chegam / às dez eles chegam à estação | Oni przyjeżdżają na dworzec o dziesiątej. | *A + a = à*. Rodzajnik pasuje do słowa *estação*. | ao
u3 | a mãe dele é professora de francês | Jego mama jest nauczycielką francuskiego. | *De + ele* łączy się w jedno słowo *dele*. | dela
u3 | vivemos num país bonito | Mieszkamy w pięknym kraju. | *Em + um = num*. Rodzajnik pasuje do słowa *país*. | numa
u3 | o preço das laranjas está alto | Cena pomarańczy jest wysoka. | *De + as = das*. Rodzajnik pasuje do słowa *laranjas*. | dos
u3 | o telemóvel está na mochila da Sara / na mochila da Sara o telemóvel está | Komórka jest w plecaku Sary. | *Em + a = na*. Rodzajnik pasuje do słowa *mochila*. | nas
u3 | vou ao supermercado depois do trabalho / depois do trabalho vou ao supermercado | Po pracy idę do supermarketu. | *A + o = ao*. Rodzajnik pasuje do słowa *supermercado*. | aos
@ ha
w | ___ um café aqui? | Há | Está, É, Fica | Czy jest tu kawiarnia? | Pytasz, czy coś w ogóle istnieje, więc *há*.
w | Na rua ___ muitas pessoas. | há | hão, estão, são | Na ulicy jest dużo ludzi. | *Há* ma jedną formę także przy liczbie mnogiej.
w | Onde ___ o banco? | fica | há, tem, estão | Gdzie jest bank? | O konkretny budynek pytasz z *ficar*.
w | O gato está ___ da mesa. | debaixo | dentro, entre, em cima | Kot jest pod stołem. | „Pod” to *debaixo de*.
w | O banco fica ___ o café e a loja. | entre | perto, ao lado, atrás | Bank jest między kawiarnią a sklepem. | „Między” to *entre*, bez *de*.
p | Não ___ leite. | há | nie ma | Nie ma mleka. | „Nie ma” to *não há*.
p | Moro ___ da praia. | perto | blisko | Mieszkam blisko plaży. | „Blisko” to *perto de*.
p | O livro está em ___ da mesa. | cima | na | Książka jest na stole. | „Na” to *em cima de*.
u | a farmácia fica ao lado do hotel / ao lado do hotel fica a farmácia | Apteka jest obok hotelu. | *De* łączy się z rodzajnikiem: *do hotel*.
u | há dois quartos na casa / na casa há dois quartos | W domu są dwa pokoje. | *Há* nie zmienia się w liczbie mnogiej.
w1 | ___ pão? | Há | Está, São, Fica | Jest chleb? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | Não ___ vinho. | há | está, são, fica | Nie ma wina. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | ___ sopa hoje? | Há | Está, São, Fica | Jest dziś zupa? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | ___ muita gente. | Há | Está, São, Fica | Jest dużo ludzi. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | Não ___ tempo. | há | está, são, fica | Nie ma czasu. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | Moro muito ___. | longe | perto, dentro, debaixo | Mieszkam bardzo daleko. | „Daleko od” to *longe de*.
w1 | ___ um problema. | Há | Está, São, Fica | Jest problem. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | ___ aulas amanhã? | Há | Está, São, Fica | Są jutro lekcje? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | Onde ___ o gato? | está | há, estão, tem | Gdzie jest kot? | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
w1 | Onde ___ as chaves? | estão | há, está, têm | Gdzie są klucze? | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
w1 | ___ dois cafés aqui. | Há | Está, São, Fica | Są tu dwie kawiarnie. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | O Rui ___ aqui. | está | há, estão, tem | Rui jest tutaj. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
w1 | O museu ___ longe. | fica | há, ficam, tem | Muzeum jest daleko. | O stałym położeniu miejsca mówi się z *ficar*.
w1 | As crianças ___ ali. | estão | há, está, têm | Dzieci są tam. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
w1 | Onde ___ a estação? | fica | há, ficam, tem | Gdzie jest dworzec? | O stałym położeniu miejsca mówi się z *ficar*.
w1 | O hotel é ___. | perto | longe, dentro, debaixo | Hotel jest blisko. | „Blisko” to *perto de*.
w1 | O livro ___ aqui. | está | há, estão, tem | Książka jest tutaj. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
w1 | O gato está ___ da porta. | atrás | dentro, debaixo, longe | Kot jest za drzwiami. | „Za” to *atrás de*.
w1 | O banco é à ___. | direita | esquerda, frente, volta | Bank jest po prawej. | „Po prawej stronie” to *à direita de*.
w1 | A escola é à ___. | esquerda | direita, frente, volta | Szkoła jest po lewej. | „Po lewej stronie” to *à esquerda de*.
w1 | ___ uma carta para ti. | Há | Está, São, Fica | Jest do ciebie list. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | O Porto ___ no norte. | fica | há, ficam, tem | Porto leży na północy. | O stałym położeniu miejsca mówi się z *ficar*.
w1 | O leite está ___ do frigorífico. | dentro | debaixo, atrás, longe | Mleko jest w lodówce. | „Wewnątrz” to *dentro de*.
w1 | ___ um gato no jardim. | Há | Está, São, Fica | W ogrodzie jest kot. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | Não ___ autocarros ao domingo. | há | está, são, fica | W niedziele nie ma autobusów. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | O cão está ___ da cama. | debaixo | dentro, atrás, longe | Pies jest pod łóżkiem. | „Pod” to *debaixo de*.
w1 | As chaves estão em ___ da cadeira. | cima | frente, vez, lado | Klucze są na krześle. | „Na” to *em cima de*.
w1 | A padaria fica ao ___ do banco. | lado | cima, fundo, frente | Piekarnia jest obok banku. | „Obok” to *ao lado de*.
w1 | O hotel fica em ___ da estação. | frente | cima, vez, lado | Hotel jest naprzeciwko dworca. | „Naprzeciwko” to *em frente de*.
w1 | Os meus pais ___ em casa. | estão | há, está, têm | Moi rodzice są w domu. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
w1 | ___ muitos livros na biblioteca. | Há | Está, São, Fica | W bibliotece jest dużo książek. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | A farmácia fica ___ da escola. | perto | longe, dentro, debaixo | Apteka jest blisko szkoły. | „Blisko” to *perto de*.
w1 | O meu carro ___ na garagem. | está | há, estão, tem | Mój samochód jest w garażu. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
w1 | A Ana está ___ o Rui e o Pedro. | entre | perto, dentro, atrás | Ana jest między Ruim a Pedrem. | „Między” to *entre*, bez *de*.
w1 | A praia não ___ longe daqui. | fica | há, ficam, tem | Plaża nie jest daleko stąd. | O stałym położeniu miejsca mówi się z *ficar*.
w1 | ___ três quartos no apartamento. | Há | Está, São, Fica | W mieszkaniu są trzy pokoje. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | O jardim fica ___ da casa. | atrás | dentro, debaixo, longe | Ogród jest za domem. | „Za” to *atrás de*.
w1 | Os copos ___ na mesa. | estão | há, está, têm | Szklanki są na stole. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
w1 | O dinheiro está ___ da carteira. | dentro | debaixo, atrás, longe | Pieniądze są w portfelu. | „Wewnątrz” to *dentro de*.
w1 | Não ___ ninguém em casa. | há | está, são, fica | Nikogo nie ma w domu. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | As lojas ___ no centro da cidade. | ficam | há, fica, têm | Sklepy są w centrum miasta. | O stałym położeniu kilku miejsc mówi się *ficam*.
w1 | O hospital fica ___ da minha casa. | longe | perto, dentro, debaixo | Szpital jest daleko od mojego domu. | „Daleko od” to *longe de*.
w1 | ___ um restaurante novo nesta rua. | Há | Está, São, Fica | Na tej ulicy jest nowa restauracja. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
w1 | A casa de banho é à ___ da sala. | direita | esquerda, frente, volta | Łazienka jest po prawej stronie salonu. | „Po prawej stronie” to *à direita de*.
w1 | O teu telemóvel ___ na cozinha. | está | há, estão, tem | Twoja komórka jest w kuchni. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
w1 | Os sapatos estão ___ da mesa. | debaixo | dentro, atrás, longe | Buty są pod stołem. | „Pod” to *debaixo de*.
p2 | ___ pão? | Há | jest, są (coś istnieje) | Jest chleb? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | Não ___ vinho. | há | jest, są (coś istnieje) | Nie ma wina. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | ___ sopa hoje? | Há | jest, są (coś istnieje) | Jest dziś zupa? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | ___ muita gente. | Há | jest, są (coś istnieje) | Jest dużo ludzi. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | Não ___ tempo. | há | jest, są (coś istnieje) | Nie ma czasu. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | Moro muito ___. | longe | daleko | Mieszkam bardzo daleko. | „Daleko od” to *longe de*.
p2 | ___ um problema. | Há | jest, są (coś istnieje) | Jest problem. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | ___ aulas amanhã? | Há | jest, są (coś istnieje) | Są jutro lekcje? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | Onde ___ o gato? | está | estar | Gdzie jest kot? | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
p2 | Onde ___ as chaves? | estão | estar | Gdzie są klucze? | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
p2 | ___ dois cafés aqui. | Há | jest, są (coś istnieje) | Są tu dwie kawiarnie. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | O Rui ___ aqui. | está | estar | Rui jest tutaj. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
p2 | O museu ___ longe. | fica | ficar | Muzeum jest daleko. | O stałym położeniu miejsca mówi się z *ficar*.
p2 | As crianças ___ ali. | estão | estar | Dzieci są tam. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
p2 | Onde ___ a estação? | fica | ficar | Gdzie jest dworzec? | O stałym położeniu miejsca mówi się z *ficar*.
p2 | O hotel é ___. | perto | blisko | Hotel jest blisko. | „Blisko” to *perto de*.
p2 | O livro ___ aqui. | está | estar | Książka jest tutaj. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
p2 | O gato está ___ da porta. | atrás | za | Kot jest za drzwiami. | „Za” to *atrás de*.
p2 | O banco é à ___. | direita | po prawej | Bank jest po prawej. | „Po prawej stronie” to *à direita de*.
p2 | A escola é à ___. | esquerda | po lewej | Szkoła jest po lewej. | „Po lewej stronie” to *à esquerda de*.
p2 | ___ uma carta para ti. | Há | jest, są (coś istnieje) | Jest do ciebie list. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | O Porto ___ no norte. | fica | ficar | Porto leży na północy. | O stałym położeniu miejsca mówi się z *ficar*.
p2 | O supermercado fica ao ___ da farmácia. | lado | obok | Supermarket jest obok apteki. | „Obok” to *ao lado de*.
p2 | Hoje não ___ peixe no mercado. | há | jest, są (coś istnieje) | Dziś na targu nie ma ryb. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | As minhas irmãs ___ na praia. | estão | estar | Moje siostry są na plaży. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
p2 | O chapéu está em ___ da cama. | cima | na (powierzchni) | Kapelusz jest na łóżku. | „Na” to *em cima de*.
p2 | A minha rua ___ perto do rio. | fica | ficar | Moja ulica jest blisko rzeki. | O stałym położeniu miejsca mówi się z *ficar*.
p2 | ___ sete dias numa semana. | Há | jest, są (coś istnieje) | W tygodniu jest siedem dni. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | O gato dorme ___ do carro. | debaixo | pod | Kot śpi pod samochodem. | „Pod” to *debaixo de*.
p2 | A mesa está ___ a janela e a porta. | entre | między | Stół jest między oknem a drzwiami. | „Między” to *entre*, bez *de*.
p2 | Os hotéis ___ perto da praia. | ficam | ficar | Hotele są blisko plaży. | O stałym położeniu kilku miejsc mówi się *ficam*.
p2 | A cozinha fica à ___ da entrada. | esquerda | po lewej | Kuchnia jest po lewej stronie wejścia. | „Po lewej stronie” to *à esquerda de*.
p2 | A bicicleta está ___ da casa. | atrás | za | Rower jest za domem. | „Za” to *atrás de*.
p2 | O passaporte está ___ da mala preta. | dentro | wewnątrz, w | Paszport jest w czarnej walizce. | „Wewnątrz” to *dentro de*.
p2 | Não ___ elevador neste prédio. | há | jest, są (coś istnieje) | W tym budynku nie ma windy. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | O Pedro ___ em frente do cinema. | está | estar | Pedro jest przed kinem. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
p2 | ___ sempre muito trânsito de manhã. | Há | jest, są (coś istnieje) | Rano zawsze jest duży ruch. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | Moramos ___ do centro da cidade. | longe | daleko | Mieszkamy daleko od centrum miasta. | „Daleko od” to *longe de*.
p2 | Os bilhetes ___ dentro do livro. | estão | estar | Bilety są w książce. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*.
p2 | A paragem fica em ___ da escola. | frente | naprzeciwko, przed | Przystanek jest naprzeciwko szkoły. | „Naprzeciwko” to *em frente de*.
p2 | Há um banco ___ do mercado. | perto | blisko | Blisko targu jest bank. | „Blisko” to *perto de*.
p2 | O computador está em ___ da mesa. | cima | na (powierzchni) | Komputer jest na stole. | „Na” to *em cima de*.
p2 | A minha avó ___ sentada no jardim. | está | estar | Moja babcia siedzi w ogrodzie. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*.
p2 | ___ alguma farmácia aberta à noite? | Há | jest, są (coś istnieje) | Czy jest jakaś apteka otwarta w nocy? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*.
p2 | O correio fica ao ___ da igreja. | lado | obok | Poczta jest obok kościoła. | „Obok” to *ao lado de*.
p2 | Coimbra ___ entre Lisboa e o Porto. | fica | ficar | Coimbra leży między Lizboną a Porto. | O stałym położeniu miejsca mówi się z *ficar*.
u3 | o leite está dentro do frigorífico | Mleko jest w lodówce. | „Wewnątrz” to *dentro de*. | debaixo
u3 | há um gato no jardim / no jardim há um gato | W ogrodzie jest kot. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | não há autocarros ao domingo / ao domingo não há autocarros | W niedziele nie ma autobusów. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | o cão está debaixo da cama | Pies jest pod łóżkiem. | „Pod” to *debaixo de*. | dentro
u3 | as chaves estão em cima da cadeira / em cima da cadeira as chaves estão | Klucze są na krześle. | „Na” to *em cima de*. | frente
u3 | a padaria fica ao lado do banco / ao lado do banco a padaria fica | Piekarnia jest obok banku. | „Obok” to *ao lado de*. | cima
u3 | o hotel fica em frente da estação / em frente da estação o hotel fica | Hotel jest naprzeciwko dworca. | „Naprzeciwko” to *em frente de*. | cima
u3 | os meus pais estão em casa / em casa os meus pais estão | Moi rodzice są w domu. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*. | está
u3 | há muitos livros na biblioteca / na biblioteca há muitos livros | W bibliotece jest dużo książek. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | a farmácia fica perto da escola | Apteka jest blisko szkoły. | „Blisko” to *perto de*. | longe
u3 | o meu carro está na garagem / na garagem o meu carro está | Mój samochód jest w garażu. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*. | estão
u3 | a Ana está entre o Rui e o Pedro | Ana jest między Ruim a Pedrem. | „Między” to *entre*, bez *de*. | perto
u3 | a praia não fica longe daqui | Plaża nie jest daleko stąd. | O stałym położeniu miejsca mówi się z *ficar*. | ficam
u3 | há três quartos no apartamento / no apartamento há três quartos | W mieszkaniu są trzy pokoje. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | o jardim fica atrás da casa | Ogród jest za domem. | „Za” to *atrás de*. | dentro
u3 | os copos estão na mesa / na mesa os copos estão | Szklanki są na stole. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*. | está
u3 | o dinheiro está dentro da carteira | Pieniądze są w portfelu. | „Wewnątrz” to *dentro de*. | debaixo
u3 | não há ninguém em casa / em casa não há ninguém | Nikogo nie ma w domu. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | as lojas ficam no centro da cidade / no centro da cidade as lojas ficam | Sklepy są w centrum miasta. | O stałym położeniu kilku miejsc mówi się *ficam*. | fica
u3 | o hospital fica longe da minha casa | Szpital jest daleko od mojego domu. | „Daleko od” to *longe de*. | perto
u3 | há um restaurante novo nesta rua / nesta rua há um restaurante novo | Na tej ulicy jest nowa restauracja. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | a casa de banho é à direita da sala / à direita da sala a casa de banho é | Łazienka jest po prawej stronie salonu. | „Po prawej stronie” to *à direita de*. | esquerda
u3 | o teu telemóvel está na cozinha / na cozinha o teu telemóvel está | Twoja komórka jest w kuchni. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*. | estão
u3 | os sapatos estão debaixo da mesa | Buty są pod stołem. | „Pod” to *debaixo de*. | dentro
u3 | o supermercado fica ao lado da farmácia / ao lado da farmácia o supermercado fica | Supermarket jest obok apteki. | „Obok” to *ao lado de*. | cima
u3 | hoje não há peixe no mercado / não há peixe no mercado hoje / no mercado hoje não há peixe | Dziś na targu nie ma ryb. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | as minhas irmãs estão na praia / na praia as minhas irmãs estão | Moje siostry są na plaży. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*. | está
u3 | o chapéu está em cima da cama / em cima da cama o chapéu está | Kapelusz jest na łóżku. | „Na” to *em cima de*. | frente
u3 | a minha rua fica perto do rio | Moja ulica jest blisko rzeki. | O stałym położeniu miejsca mówi się z *ficar*. | ficam
u3 | há sete dias numa semana / numa semana há sete dias | W tygodniu jest siedem dni. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | o gato dorme debaixo do carro | Kot śpi pod samochodem. | „Pod” to *debaixo de*. | dentro
u3 | a mesa está entre a janela e a porta | Stół jest między oknem a drzwiami. | „Między” to *entre*, bez *de*. | perto
u3 | os hotéis ficam perto da praia | Hotele są blisko plaży. | O stałym położeniu kilku miejsc mówi się *ficam*. | fica
u3 | a cozinha fica à esquerda da entrada / à esquerda da entrada a cozinha fica | Kuchnia jest po lewej stronie wejścia. | „Po lewej stronie” to *à esquerda de*. | direita
u3 | a bicicleta está atrás da casa | Rower jest za domem. | „Za” to *atrás de*. | dentro
u3 | o passaporte está dentro da mala preta | Paszport jest w czarnej walizce. | „Wewnątrz” to *dentro de*. | debaixo
u3 | não há elevador neste prédio / neste prédio não há elevador | W tym budynku nie ma windy. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | o Pedro está em frente do cinema / em frente do cinema o Pedro está | Pedro jest przed kinem. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*. | estão
u3 | há sempre muito trânsito de manhã / de manhã há sempre muito trânsito | Rano zawsze jest duży ruch. | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | moramos longe do centro da cidade | Mieszkamy daleko od centrum miasta. | „Daleko od” to *longe de*. | perto
u3 | os bilhetes estão dentro do livro | Bilety są w książce. | Mowa o znanych rzeczach lub osobach w liczbie mnogiej, więc *estão*. | está
u3 | a paragem fica em frente da escola / em frente da escola a paragem fica | Przystanek jest naprzeciwko szkoły. | „Naprzeciwko” to *em frente de*. | cima
u3 | há um banco perto do mercado | Blisko targu jest bank. | „Blisko” to *perto de*. | longe
u3 | o computador está em cima da mesa / em cima da mesa o computador está | Komputer jest na stole. | „Na” to *em cima de*. | frente
u3 | a minha avó está sentada no jardim / no jardim a minha avó está sentada | Moja babcia siedzi w ogrodzie. | Wiadomo, o kogo lub o co chodzi, więc *estar*, a nie *há*. | estão
u3 | há alguma farmácia aberta à noite? / à noite há alguma farmácia aberta? | Czy jest jakaś apteka otwarta w nocy? | Mówisz, że coś w ogóle istnieje, więc niezmienne *há*. | está
u3 | o correio fica ao lado da igreja / ao lado da igreja o correio fica | Poczta jest obok kościoła. | „Obok” to *ao lado de*. | cima
u3 | coimbra fica entre Lisboa e o Porto | Coimbra leży między Lizboną a Porto. | O stałym położeniu miejsca mówi się z *ficar*. | ficam
@ dzierzawcze
w | ___ irmã mora em Lisboa. | A minha | O meu, A meu, Minhas | Moja siostra mieszka w Lizbonie. | Zaimek ma rodzaj rzeczy lub osoby posiadanej: *irmã* jest żeńskie.
w | Onde está ___ carro, Ana? | o teu | a tua, o tua, teus | Gdzie jest twój samochód, Ano? | *Carro* jest męskie, płeć właściciela nie ma znaczenia.
w | ___ filhos são pequenos. | Os nossos | As nossas, O nosso, Nós | Nasze dzieci są małe. | *Filhos* to męska liczba mnoga.
w | O Rui tem um cão. O cão ___ é preto. | dele | seu, dela, do | Rui ma psa. Jego pies jest czarny. | „Jego” to *dele*, po rzeczowniku.
w | Senhor Costa, esta é ___ mala? | a sua | a tua, o seu, a dele | Panie Costa, czy to pana walizka? | Do osoby, z którą jesteś na „pan”, mówisz *o seu / a sua*.
p | O ___ gato é branco. | meu | mój | Mój kot jest biały. | *Gato* jest męskie, więc *meu*.
p | As ___ amigas são simpáticas. | tuas | twoje | Twoje przyjaciółki są miłe. | Żeńska liczba mnoga: *tuas*.
p | A Ana tem um irmão. O irmão ___ é médico. | dela | jej | Ana ma brata. Jej brat jest lekarzem. | „Jej” to *dela*, po rzeczowniku.
u | a nossa casa é pequena | Nasz dom jest mały. | *Casa* jest żeńskie, więc *a nossa*.
u | este livro é meu | Ta książka jest moja. | Po *ser* rodzajnik często znika.
w1 | ___ chaves? | As minhas | Os meus, A minha, As tuas | Moje klucze? | *Chaves*: rodzaj żeński, liczba mnoga, więc *as minhas*.
w1 | ___ gato é preto. | O meu | A minha, Os meus, O teu | Mój kot jest czarny. | *Gato*: rodzaj męski, liczba pojedyncza, więc *o meu*.
w1 | ___ casa é azul. | A minha | O meu, As minhas, A tua | Mój dom jest niebieski. | *Casa*: rodzaj żeński, liczba pojedyncza, więc *a minha*.
w1 | ___ pais estão bem. | Os meus | As minhas, O meu, Os teus | Moi rodzice mają się dobrze. | *Pais*: rodzaj męski, liczba mnoga, więc *os meus*.
w1 | Onde está ___ pai? | o teu | a tua, os teus, o meu | Gdzie jest twój tata? | *Pai*: rodzaj męski, liczba pojedyncza, więc *o teu*.
w1 | ___ mãe é médica? | A tua | O teu, As tuas, A minha | Twoja mama jest lekarką? | *Mãe*: rodzaj żeński, liczba pojedyncza, więc *a tua*.
w1 | ___ carro é velho. | O nosso | A nossa, Os nossos, O vosso | Nasz samochód jest stary. | *Carro*: rodzaj męski, liczba pojedyncza, więc *o nosso*.
w1 | ___ rua é calma. | A nossa | O nosso, As nossas, A vossa | Nasza ulica jest spokojna. | *Rua*: rodzaj żeński, liczba pojedyncza, więc *a nossa*.
w1 | O livro é ___. | meu | minha, meus, teu | Książka jest moja. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba pojedyncza.
w1 | A mala é ___. | minha | meu, minhas, tua | Walizka jest moja. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba pojedyncza.
w1 | Este café é ___? | teu | tua, teus, meu | Ta kawa jest twoja? | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba pojedyncza.
w1 | ___ filhos são altos. | Os teus | As tuas, O teu, Os meus | Twoje dzieci są wysokie. | *Filhos*: rodzaj męski, liczba mnoga, więc *os teus*.
w1 | O pai ___ é alto. | dele | dela, deles, delas | Jego tata jest wysoki. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego.
w1 | A mãe ___ é alta. | dela | dele, deles, delas | Jej mama jest wysoka. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej.
w1 | A casa ___ é nova. | deles | dele, delas, dela | Ich dom jest nowy. | *Deles* stoi po rzeczowniku i wskazuje właściciela: ich (męski lub mieszany).
w1 | ___ filho é simpático. | O vosso | A vossa, Os vossos, O nosso | Wasz syn jest miły. | *Filho*: rodzaj męski, liczba pojedyncza, więc *o vosso*.
w1 | ___ casa é linda. | A vossa | O vosso, As vossas, A nossa | Wasz dom jest śliczny. | *Casa*: rodzaj żeński, liczba pojedyncza, więc *a vossa*.
w1 | As chaves são ___. | minhas | meus, minha, tuas | Klucze są moje. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba mnoga.
w1 | Os sapatos são ___? | teus | tuas, teu, meus | Buty są twoje? | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba mnoga.
w1 | Senhor Silva, é ___ carro? | o seu | a sua, os seus, o teu | Panie Silva, to pana samochód? | *Carro*: rodzaj męski, liczba pojedyncza, więc *o seu*.
w1 | Dona Eva, é ___ mala? | a sua | o seu, as suas, a tua | Pani Evo, to pani walizka? | *Mala*: rodzaj żeński, liczba pojedyncza, więc *a sua*.
w1 | ___ mãos estão frias. | As tuas | Os teus, A tua, As minhas | Twoje ręce są zimne. | *Mãos*: rodzaj żeński, liczba mnoga, więc *as tuas*.
w1 | ___ avós vivem em Braga. | Os nossos | As nossas, O nosso, Os vossos | Nasi dziadkowie mieszkają w Bradze. | *Avós*: rodzaj męski, liczba mnoga, więc *os nossos*.
w1 | ___ irmão estuda em Lisboa. | O meu | A minha, Os meus, O teu | Mój brat studiuje w Lizbonie. | *Irmão*: rodzaj męski, liczba pojedyncza, więc *o meu*.
w1 | ___ professora é portuguesa. | A minha | O meu, As minhas, A tua | Moja nauczycielka jest Portugalką. | *Professora*: rodzaj żeński, liczba pojedyncza, więc *a minha*.
w1 | Onde estão ___ óculos? | os meus | as minhas, o meu, os teus | Gdzie są moje okulary? | *Óculos*: rodzaj męski, liczba mnoga, więc *os meus*.
w1 | Gosto muito da camisa ___. | dele | dela, deles, delas | Bardzo podoba mi się jego koszula. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego.
w1 | ___ filha tem dois anos. | A nossa | O nosso, As nossas, A vossa | Nasza córka ma dwa lata. | *Filha*: rodzaj żeński, liczba pojedyncza, więc *a nossa*.
w1 | O irmão ___ mora no Porto. | dela | dele, deles, delas | Jej brat mieszka w Porto. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej.
w1 | ___ irmãs são mais velhas. | As minhas | Os meus, A minha, As tuas | Moje siostry są starsze. | *Irmãs*: rodzaj żeński, liczba mnoga, więc *as minhas*.
w1 | Qual é ___ número de telefone? | o teu | a tua, os teus, o meu | Jaki jest twój numer telefonu? | *Número*: rodzaj męski, liczba pojedyncza, więc *o teu*.
w1 | ___ hotel fica perto da praia. | O nosso | A nossa, Os nossos, O vosso | Nasz hotel jest blisko plaży. | *Hotel*: rodzaj męski, liczba pojedyncza, więc *o nosso*.
w1 | Estes livros são ___. | meus | minhas, meu, teus | Te książki są moje. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba mnoga.
w1 | Os filhos ___ estudam em Coimbra. | deles | dele, delas, dela | Ich dzieci studiują w Coimbrze. | *Deles* stoi po rzeczowniku i wskazuje właściciela: ich (męski lub mieszany).
w1 | ___ sopa está na mesa. | A tua | O teu, As tuas, A minha | Twoja zupa jest na stole. | *Sopa*: rodzaj żeński, liczba pojedyncza, więc *a tua*.
w1 | Como se chama ___ irmã? | a tua | o teu, as tuas, a minha | Jak ma na imię twoja siostra? | *Irmã*: rodzaj żeński, liczba pojedyncza, więc *a tua*.
w1 | ___ vizinhos são muito simpáticos. | Os nossos | As nossas, O nosso, Os vossos | Nasi sąsiedzi są bardzo mili. | *Vizinhos*: rodzaj męski, liczba mnoga, więc *os nossos*.
w1 | ___ quarto é pequeno mas bonito. | O meu | A minha, Os meus, O teu | Mój pokój jest mały, ale ładny. | *Quarto*: rodzaj męski, liczba pojedyncza, więc *o meu*.
w1 | O carro ___ é vermelho. | delas | deles, dela, dele | Ich samochód jest czerwony. | *Delas* stoi po rzeczowniku i wskazuje właściciela: ich (same kobiety).
w1 | ___ férias começam em julho. | As nossas | Os nossos, A nossa, As vossas | Nasze wakacje zaczynają się w lipcu. | *Férias*: rodzaj żeński, liczba mnoga, więc *as nossas*.
w1 | Onde fica ___ escola? | a vossa | o vosso, as vossas, a nossa | Gdzie jest wasza szkoła? | *Escola*: rodzaj żeński, liczba pojedyncza, więc *a vossa*.
w1 | ___ bilhetes estão aqui. | Os vossos | As vossas, O vosso, Os nossos | Wasze bilety są tutaj. | *Bilhetes*: rodzaj męski, liczba mnoga, więc *os vossos*.
w1 | A senhora tem ___ passaporte? | o seu | a sua, os seus, o teu | Czy ma pani swój paszport? | *Passaporte*: rodzaj męski, liczba pojedyncza, więc *o seu*.
w1 | ___ avó faz bolos ótimos. | A minha | O meu, As minhas, A tua | Moja babcia robi świetne ciasta. | *Avó*: rodzaj żeński, liczba pojedyncza, więc *a minha*.
w1 | ___ amigos falam português? | Os teus | As tuas, O teu, Os meus | Czy twoi przyjaciele mówią po portugalsku? | *Amigos*: rodzaj męski, liczba mnoga, więc *os teus*.
w1 | O aniversário ___ é em maio. | dele | dela, deles, delas | On ma urodziny w maju. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego.
p2 | ___ chaves? | As minhas | mój, moja, moje (z rodzajnikiem) | Moje klucze? | *Chaves*: rodzaj żeński, liczba mnoga, więc *as minhas*.
p2 | ___ gato é preto. | O meu | mój, moja, moje (z rodzajnikiem) | Mój kot jest czarny. | *Gato*: rodzaj męski, liczba pojedyncza, więc *o meu*.
p2 | ___ casa é azul. | A minha | mój, moja, moje (z rodzajnikiem) | Mój dom jest niebieski. | *Casa*: rodzaj żeński, liczba pojedyncza, więc *a minha*.
p2 | ___ pais estão bem. | Os meus | mój, moja, moje (z rodzajnikiem) | Moi rodzice mają się dobrze. | *Pais*: rodzaj męski, liczba mnoga, więc *os meus*.
p2 | Onde está ___ pai? | o teu | twój, twoja, twoje (z rodzajnikiem) | Gdzie jest twój tata? | *Pai*: rodzaj męski, liczba pojedyncza, więc *o teu*.
p2 | ___ mãe é médica? | A tua | twój, twoja, twoje (z rodzajnikiem) | Twoja mama jest lekarką? | *Mãe*: rodzaj żeński, liczba pojedyncza, więc *a tua*.
p2 | ___ carro é velho. | O nosso | nasz, nasza, nasze (z rodzajnikiem) | Nasz samochód jest stary. | *Carro*: rodzaj męski, liczba pojedyncza, więc *o nosso*.
p2 | ___ rua é calma. | A nossa | nasz, nasza, nasze (z rodzajnikiem) | Nasza ulica jest spokojna. | *Rua*: rodzaj żeński, liczba pojedyncza, więc *a nossa*.
p2 | O livro é ___. | meu | mój, moja, moje | Książka jest moja. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba pojedyncza.
p2 | A mala é ___. | minha | mój, moja, moje | Walizka jest moja. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba pojedyncza.
p2 | Este café é ___? | teu | twój, twoja, twoje | Ta kawa jest twoja? | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba pojedyncza.
p2 | ___ filhos são altos. | Os teus | twój, twoja, twoje (z rodzajnikiem) | Twoje dzieci są wysokie. | *Filhos*: rodzaj męski, liczba mnoga, więc *os teus*.
p2 | O pai ___ é alto. | dele | jego | Jego tata jest wysoki. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego.
p2 | A mãe ___ é alta. | dela | jej | Jej mama jest wysoka. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej.
p2 | A casa ___ é nova. | deles | ich (męski lub mieszany) | Ich dom jest nowy. | *Deles* stoi po rzeczowniku i wskazuje właściciela: ich (męski lub mieszany).
p2 | ___ filho é simpático. | O vosso | wasz, wasza, wasze (z rodzajnikiem) | Wasz syn jest miły. | *Filho*: rodzaj męski, liczba pojedyncza, więc *o vosso*.
p2 | ___ casa é linda. | A vossa | wasz, wasza, wasze (z rodzajnikiem) | Wasz dom jest śliczny. | *Casa*: rodzaj żeński, liczba pojedyncza, więc *a vossa*.
p2 | As chaves são ___. | minhas | mój, moja, moje | Klucze są moje. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba mnoga.
p2 | Os sapatos são ___? | teus | twój, twoja, twoje | Buty są twoje? | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba mnoga.
p2 | Senhor Silva, é ___ carro? | o seu | pana, pani (z rodzajnikiem) | Panie Silva, to pana samochód? | *Carro*: rodzaj męski, liczba pojedyncza, więc *o seu*.
p2 | Dona Eva, é ___ mala? | a sua | pana, pani (z rodzajnikiem) | Pani Evo, to pani walizka? | *Mala*: rodzaj żeński, liczba pojedyncza, więc *a sua*.
p2 | ___ mãos estão frias. | As tuas | twój, twoja, twoje (z rodzajnikiem) | Twoje ręce są zimne. | *Mãos*: rodzaj żeński, liczba mnoga, więc *as tuas*.
p2 | Não conheço ___ primos. | os teus | twój, twoja, twoje (z rodzajnikiem) | Nie znam twoich kuzynów. | *Primos*: rodzaj męski, liczba mnoga, więc *os teus*.
p2 | ___ cozinha é muito pequena. | A nossa | nasz, nasza, nasze (z rodzajnikiem) | Nasza kuchnia jest bardzo mała. | *Cozinha*: rodzaj żeński, liczba pojedyncza, więc *a nossa*.
p2 | ___ cão está no jardim. | O teu | twój, twoja, twoje (z rodzajnikiem) | Twój pies jest w ogrodzie. | *Cão*: rodzaj męski, liczba pojedyncza, więc *o teu*.
p2 | A avó ___ tem noventa anos. | deles | ich (męski lub mieszany) | Ich babcia ma dziewięćdziesiąt lat. | *Deles* stoi po rzeczowniku i wskazuje właściciela: ich (męski lub mieszany).
p2 | ___ sapatos estão debaixo da cama. | Os meus | mój, moja, moje (z rodzajnikiem) | Moje buty są pod łóżkiem. | *Sapatos*: rodzaj męski, liczba mnoga, więc *os meus*.
p2 | Hoje é ___ primeiro dia de trabalho. | o meu | mój, moja, moje (z rodzajnikiem) | Dziś jest mój pierwszy dzień pracy. | *Primeiro*: rodzaj męski, liczba pojedyncza, więc *o meu*.
p2 | Vocês vendem ___ casa? | a vossa | wasz, wasza, wasze (z rodzajnikiem) | Sprzedajecie swój dom? | *Casa*: rodzaj żeński, liczba pojedyncza, więc *a vossa*.
p2 | ___ plantas precisam de água. | As minhas | mój, moja, moje (z rodzajnikiem) | Moje rośliny potrzebują wody. | *Plantas*: rodzaj żeński, liczba mnoga, więc *as minhas*.
p2 | O marido ___ trabalha num banco. | dela | jej | Jej mąż pracuje w banku. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej.
p2 | ___ resposta está certa. | A tua | twój, twoja, twoje (z rodzajnikiem) | Twoja odpowiedź jest poprawna. | *Resposta*: rodzaj żeński, liczba pojedyncza, więc *a tua*.
p2 | ___ filhos gostam de nadar. | Os nossos | nasz, nasza, nasze (z rodzajnikiem) | Nasze dzieci lubią pływać. | *Filhos*: rodzaj męski, liczba mnoga, więc *os nossos*.
p2 | Vamos à praia com ___ amigos. | os nossos | nasz, nasza, nasze (z rodzajnikiem) | Idziemy na plażę z naszymi przyjaciółmi. | *Amigos*: rodzaj męski, liczba mnoga, więc *os nossos*.
p2 | ___ cão é muito grande. | O vosso | wasz, wasza, wasze (z rodzajnikiem) | Wasz pies jest bardzo duży. | *Cão*: rodzaj męski, liczba pojedyncza, więc *o vosso*.
p2 | Preciso de falar com ___ mãe. | a tua | twój, twoja, twoje (z rodzajnikiem) | Muszę porozmawiać z twoją mamą. | *Mãe*: rodzaj żeński, liczba pojedyncza, więc *a tua*.
p2 | O quarto ___ está sempre sujo. | dele | jego | Jego pokój jest zawsze brudny. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego.
p2 | ___ malas estão no carro. | As vossas | wasz, wasza, wasze (z rodzajnikiem) | Wasze walizki są w samochodzie. | *Malas*: rodzaj żeński, liczba mnoga, więc *as vossas*.
p2 | Estas canetas azuis são ___. | minhas | mój, moja, moje | Te niebieskie długopisy są moje. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba mnoga.
p2 | ___ chefe fala três línguas. | O meu | mój, moja, moje (z rodzajnikiem) | Mój szef mówi trzema językami. | *Chefe*: rodzaj męski, liczba pojedyncza, więc *o meu*.
p2 | Eu gosto muito da ___ camisola. | tua | twój, twoja, twoje | Bardzo podoba mi się twój sweter. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba pojedyncza.
p2 | O telemóvel ___ não funciona. | dela | jej | Jej komórka nie działa. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej.
p2 | ___ família é muito grande. | A minha | mój, moja, moje (z rodzajnikiem) | Moja rodzina jest bardzo duża. | *Família*: rodzaj żeński, liczba pojedyncza, więc *a minha*.
p2 | Eu janto sempre com ___ irmã. | a minha | mój, moja, moje (z rodzajnikiem) | Zawsze jem kolację z siostrą. | *Irmã*: rodzaj żeński, liczba pojedyncza, więc *a minha*.
p2 | ___ colegas de trabalho são polacos. | Os meus | mój, moja, moje (z rodzajnikiem) | Moi koledzy z pracy są Polakami. | *Colegas*: rodzaj męski, liczba mnoga, więc *os meus*.
p2 | As amigas ___ são espanholas. | delas | ich (same kobiety) | Ich przyjaciółki są Hiszpankami. | *Delas* stoi po rzeczowniku i wskazuje właściciela: ich (same kobiety).
u3 | os nossos avós vivem em Braga / em Braga os nossos avós vivem | Nasi dziadkowie mieszkają w Bradze. | *Avós*: rodzaj męski, liczba mnoga, więc *os nossos*. | nossas
u3 | o meu irmão estuda em Lisboa / em Lisboa o meu irmão estuda | Mój brat studiuje w Lizbonie. | *Irmão*: rodzaj męski, liczba pojedyncza, więc *o meu*. | minha
u3 | a minha professora é portuguesa | Moja nauczycielka jest Portugalką. | *Professora*: rodzaj żeński, liczba pojedyncza, więc *a minha*. | meu
u3 | onde estão os meus óculos? | Gdzie są moje okulary? | *Óculos*: rodzaj męski, liczba mnoga, więc *os meus*. | minhas
u3 | gosto muito da camisa dele | Bardzo podoba mi się jego koszula. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego. | dela
u3 | a nossa filha tem dois anos | Nasza córka ma dwa lata. | *Filha*: rodzaj żeński, liczba pojedyncza, więc *a nossa*. | nosso
u3 | o irmão dela mora no Porto / no Porto o irmão dela mora | Jej brat mieszka w Porto. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej. | dele
u3 | as minhas irmãs são mais velhas | Moje siostry są starsze. | *Irmãs*: rodzaj żeński, liczba mnoga, więc *as minhas*. | meus
u3 | qual é o teu número de telefone? | Jaki jest twój numer telefonu? | *Número*: rodzaj męski, liczba pojedyncza, więc *o teu*. | tua
u3 | o nosso hotel fica perto da praia | Nasz hotel jest blisko plaży. | *Hotel*: rodzaj męski, liczba pojedyncza, więc *o nosso*. | nossa
u3 | estes livros são meus | Te książki są moje. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: męski, liczba mnoga. | minhas
u3 | os filhos deles estudam em Coimbra / em Coimbra os filhos deles estudam | Ich dzieci studiują w Coimbrze. | *Deles* stoi po rzeczowniku i wskazuje właściciela: ich (męski lub mieszany). | dele
u3 | a tua sopa está na mesa / na mesa a tua sopa está | Twoja zupa jest na stole. | *Sopa*: rodzaj żeński, liczba pojedyncza, więc *a tua*. | teu
u3 | como se chama a tua irmã? | Jak ma na imię twoja siostra? | *Irmã*: rodzaj żeński, liczba pojedyncza, więc *a tua*. | teu
u3 | os nossos vizinhos são muito simpáticos | Nasi sąsiedzi są bardzo mili. | *Vizinhos*: rodzaj męski, liczba mnoga, więc *os nossos*. | nossas
u3 | o meu quarto é pequeno mas bonito | Mój pokój jest mały, ale ładny. | *Quarto*: rodzaj męski, liczba pojedyncza, więc *o meu*. | minha
u3 | o carro delas é vermelho | Ich samochód jest czerwony. | *Delas* stoi po rzeczowniku i wskazuje właściciela: ich (same kobiety). | deles
u3 | as nossas férias começam em julho / em julho as nossas férias começam | Nasze wakacje zaczynają się w lipcu. | *Férias*: rodzaj żeński, liczba mnoga, więc *as nossas*. | nossos
u3 | onde fica a vossa escola? | Gdzie jest wasza szkoła? | *Escola*: rodzaj żeński, liczba pojedyncza, więc *a vossa*. | vosso
u3 | os vossos bilhetes estão aqui / aqui os vossos bilhetes estão | Wasze bilety są tutaj. | *Bilhetes*: rodzaj męski, liczba mnoga, więc *os vossos*. | vossas
u3 | a senhora tem o seu passaporte? | Czy ma pani swój paszport? | *Passaporte*: rodzaj męski, liczba pojedyncza, więc *o seu*. | sua
u3 | a minha avó faz bolos ótimos | Moja babcia robi świetne ciasta. | *Avó*: rodzaj żeński, liczba pojedyncza, więc *a minha*. | meu
u3 | os teus amigos falam português? | Czy twoi przyjaciele mówią po portugalsku? | *Amigos*: rodzaj męski, liczba mnoga, więc *os teus*. | tuas
u3 | o aniversário dele é em maio / em maio o aniversário dele é | On ma urodziny w maju. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego. | dela
u3 | não conheço os teus primos | Nie znam twoich kuzynów. | *Primos*: rodzaj męski, liczba mnoga, więc *os teus*. | tuas
u3 | a nossa cozinha é muito pequena | Nasza kuchnia jest bardzo mała. | *Cozinha*: rodzaj żeński, liczba pojedyncza, więc *a nossa*. | nosso
u3 | o teu cão está no jardim / no jardim o teu cão está | Twój pies jest w ogrodzie. | *Cão*: rodzaj męski, liczba pojedyncza, więc *o teu*. | tua
u3 | a avó deles tem noventa anos | Ich babcia ma dziewięćdziesiąt lat. | *Deles* stoi po rzeczowniku i wskazuje właściciela: ich (męski lub mieszany). | dele
u3 | os meus sapatos estão debaixo da cama | Moje buty są pod łóżkiem. | *Sapatos*: rodzaj męski, liczba mnoga, więc *os meus*. | minhas
u3 | hoje é o meu primeiro dia de trabalho / é o meu primeiro dia de trabalho hoje | Dziś jest mój pierwszy dzień pracy. | *Primeiro*: rodzaj męski, liczba pojedyncza, więc *o meu*. | minha
u3 | vocês vendem a vossa casa? | Sprzedajecie swój dom? | *Casa*: rodzaj żeński, liczba pojedyncza, więc *a vossa*. | vosso
u3 | as minhas plantas precisam de água | Moje rośliny potrzebują wody. | *Plantas*: rodzaj żeński, liczba mnoga, więc *as minhas*. | meus
u3 | o marido dela trabalha num banco / num banco o marido dela trabalha | Jej mąż pracuje w banku. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej. | dele
u3 | a tua resposta está certa | Twoja odpowiedź jest poprawna. | *Resposta*: rodzaj żeński, liczba pojedyncza, więc *a tua*. | teu
u3 | os nossos filhos gostam de nadar | Nasze dzieci lubią pływać. | *Filhos*: rodzaj męski, liczba mnoga, więc *os nossos*. | nossas
u3 | vamos à praia com os nossos amigos | Idziemy na plażę z naszymi przyjaciółmi. | *Amigos*: rodzaj męski, liczba mnoga, więc *os nossos*. | nossas
u3 | o vosso cão é muito grande | Wasz pies jest bardzo duży. | *Cão*: rodzaj męski, liczba pojedyncza, więc *o vosso*. | vossa
u3 | preciso de falar com a tua mãe | Muszę porozmawiać z twoją mamą. | *Mãe*: rodzaj żeński, liczba pojedyncza, więc *a tua*. | teu
u3 | o quarto dele está sempre sujo | Jego pokój jest zawsze brudny. | *Dele* stoi po rzeczowniku i wskazuje właściciela: jego. | dela
u3 | as vossas malas estão no carro / no carro as vossas malas estão | Wasze walizki są w samochodzie. | *Malas*: rodzaj żeński, liczba mnoga, więc *as vossas*. | vossos
u3 | estas canetas azuis são minhas | Te niebieskie długopisy są moje. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba mnoga. | meus
u3 | o meu chefe fala três línguas | Mój szef mówi trzema językami. | *Chefe*: rodzaj męski, liczba pojedyncza, więc *o meu*. | minha
u3 | eu gosto muito da tua camisola | Bardzo podoba mi się twój sweter. | Zaimek ma rodzaj i liczbę posiadanej rzeczy: żeński, liczba pojedyncza. | teu
u3 | o telemóvel dela não funciona | Jej komórka nie działa. | *Dela* stoi po rzeczowniku i wskazuje właściciela: jej. | dele
u3 | a minha família é muito grande | Moja rodzina jest bardzo duża. | *Família*: rodzaj żeński, liczba pojedyncza, więc *a minha*. | meu
u3 | eu janto sempre com a minha irmã | Zawsze jem kolację z siostrą. | *Irmã*: rodzaj żeński, liczba pojedyncza, więc *a minha*. | meu
u3 | os meus colegas de trabalho são polacos | Moi koledzy z pracy są Polakami. | *Colegas*: rodzaj męski, liczba mnoga, więc *os meus*. | minhas
u3 | as amigas delas são espanholas | Ich przyjaciółki są Hiszpankami. | *Delas* stoi po rzeczowniku i wskazuje właściciela: ich (same kobiety). | deles
@ wskazujace
w | ___ livro aqui é meu. | Este | Esse, Aquele, Isto | Ta książka tutaj jest moja. | *Aqui* znaczy, że rzecz jest blisko mnie, więc *este*.
w | ___ casa ali é antiga. | Aquela | Esta, Aquele, Aquilo | Tamten dom jest stary. | Daleko od nas obu: *aquele / aquela*.
w | O que é ___? | isto | este, esta, estes | Co to jest? | Gdy nie nazywasz rzeczy, używasz formy niezmiennej.
w | ___ camisola que tens é nova? | Essa | Esta, Isso, Aquele | Ten twój sweter jest nowy? | Rzecz jest blisko rozmówcy, więc *esse / essa*.
p | ___ flores aqui são bonitas. | Estas | te (blisko mnie) | Te kwiaty tutaj są ładne. | Żeńska liczba mnoga od *esta*.
p | ___ rapazes ali são meus primos. | Aqueles | tamci | Tamci chłopcy to moi kuzyni. | Męska liczba mnoga od *aquele*.
p | Moro ___ rua. | nesta | em + esta | Mieszkam na tej ulicy. | *Em + esta = nesta*.
p | Quanto custa ___ que tens na mão? | isso | to (blisko ciebie) | Ile kosztuje to, co trzymasz w ręce? | Blisko rozmówcy i bez nazwy: *isso*.
u | este café é muito bom | Ta kawa jest bardzo dobra. | *Café* jest męskie, więc *este*.
u | aquela senhora é a minha tia | Tamta pani to moja ciocia. | *Senhora* jest żeńskie, więc *aquela*.
w1 | Quanto custa ___? | isto | este, esta, estes | Ile to kosztuje? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isto*.
w1 | ___ é verdade? | Isso | esse, essa, esses | To, co mówisz, to prawda? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isso*.
w1 | Moro ___ prédio. | neste | nesta, nestes, nestas | Mieszkam w tym budynku. | *Em + este = neste*. Rzecz jest blisko mnie, a *prédio* wymaga formy męskiej w liczbie pojedynczej.
w1 | Gosto ___ música. | desta | deste, destas, destes | Podoba mi się ta muzyka. | *De + esta = desta*. Rzecz jest blisko mnie, a *música* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | Não gosto ___. | disto | deste, de isto, desta | Nie podoba mi się to. | Nie nazywasz rzeczy, więc używasz formy niezmiennej *disto*.
w1 | ___ carro é meu. | Este | Esta, Estes, Estas | Ten samochód jest mój. | Rzecz jest blisko mnie, a *carro* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ casa é velha. | Esta | Este, Estas, Estes | Ten dom jest stary. | Rzecz jest blisko mnie, a *casa* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ sapatos são caros. | Estes | Estas, Este, Esta | Te buty są drogie. | Rzecz jest blisko mnie, a *sapatos* wymaga formy męskiej w liczbie mnogiej.
w1 | ___ maçãs são boas. | Estas | Estes, Esta, Este | Te jabłka są dobre. | Rzecz jest blisko mnie, a *maçãs* wymaga formy żeńskiej w liczbie mnogiej.
w1 | ___ casaco aí é teu? | Esse | Essa, Esses, Este | Ta kurtka przy tobie jest twoja? | Rzecz jest blisko ciebie, a *casaco* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ mala aí é tua? | Essa | Esse, Essas, Esta | Ta walizka przy tobie jest twoja? | Rzecz jest blisko ciebie, a *mala* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ homem ali é alto. | Aquele | Aquela, Aqueles, Este | Tamten mężczyzna jest wysoki. | Rzecz jest daleko od nas, a *homem* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ mulher ali é médica. | Aquela | Aquele, Aquelas, Esta | Tamta kobieta jest lekarką. | Rzecz jest daleko od nas, a *mulher* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | O que é ___? | aquilo | aquele, aquela, aqueles | Co to jest, tam daleko? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *aquilo*.
w1 | ___ é um presente. | Isto | este, esta, estes | To jest prezent. | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isto*.
w1 | O que é ___ aí? | isso | esse, essa, esses | Co to jest, to przy tobie? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isso*.
w1 | ___ meninos ali são irmãos. | Aqueles | Aquelas, Aquele, Estes | Tamci chłopcy są braćmi. | Rzecz jest daleko od nas, a *meninos* wymaga formy męskiej w liczbie mnogiej.
w1 | ___ flores ali são lindas. | Aquelas | Aqueles, Aquela, Estas | Tamte kwiaty są śliczne. | Rzecz jest daleko od nas, a *flores* wymaga formy żeńskiej w liczbie mnogiej.
w1 | ___ vinho é ótimo. | Este | Esta, Estes, Estas | To wino jest świetne. | Rzecz jest blisko mnie, a *vinho* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ sopa está fria. | Esta | Este, Estas, Estes | Ta zupa jest zimna. | Rzecz jest blisko mnie, a *sopa* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ óculos são novos? | Esses | Essas, Esse, Essa | Te twoje okulary są nowe? | Rzecz jest blisko ciebie, a *óculos* wymaga formy męskiej w liczbie mnogiej.
w1 | ___ livros são da Ana. | Estes | Estas, Este, Esta | Te książki należą do Any. | Rzecz jest blisko mnie, a *livros* wymaga formy męskiej w liczbie mnogiej.
w1 | ___ rua é muito longa. | Esta | Este, Estas, Estes | Ta ulica jest bardzo długa. | Rzecz jest blisko mnie, a *rua* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ café é caro. | Aquele | Aquela, Aqueles, Aquelas | Tamta kawiarnia jest droga. | Rzecz jest daleko od nas, a *café* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ cadeiras são novas. | Estas | Estes, Esta, Este | Te krzesła są nowe. | Rzecz jest blisko mnie, a *cadeiras* wymaga formy żeńskiej w liczbie mnogiej.
w1 | ___ calças são giras. | Essas | Esses, Essa, Esse | Te twoje spodnie są fajne. | Rzecz jest blisko ciebie, a *calças* wymaga formy żeńskiej w liczbie mnogiej.
w1 | Quem é ___ rapariga ali? | aquela | aquele, aquelas, esta | Kim jest tamta dziewczyna? | Rzecz jest daleko od nas, a *rapariga* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ autocarro vai para o centro. | Este | Esta, Estes, Estas | Ten autobus jedzie do centrum. | Rzecz jest blisko mnie, a *autocarro* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ chave não abre a porta. | Esta | Este, Estas, Estes | Ten klucz nie otwiera drzwi. | Rzecz jest blisko mnie, a *chave* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ gato preto é da vizinha. | Aquele | Aquela, Aqueles, Aquelas | Tamten czarny kot należy do sąsiadki. | Rzecz jest daleko od nas, a *gato* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ bolos são para as crianças. | Estes | Estas, Este, Esta | Te ciastka są dla dzieci. | Rzecz jest blisko mnie, a *bolos* wymaga formy męskiej w liczbie mnogiej.
w1 | Gosto muito ___ restaurante. | deste | desta, destes, destas | Bardzo lubię tę restaurację. | *De + este = deste*. Rzecz jest blisko mnie, a *restaurante* wymaga formy męskiej w liczbie pojedynczej.
w1 | Trabalho ___ hotel ali. | naquele | naquela, naqueles, neste | Pracuję w tamtym hotelu. | *Em + aquele = naquele*. Rzecz jest daleko od nas, a *hotel* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ casas ao longe são brancas. | Aquelas | Aqueles, Aquela, Estas | Tamte domy w oddali są białe. | Rzecz jest daleko od nas, a *casas* wymaga formy żeńskiej w liczbie mnogiej.
w1 | ___ livro que tens é bom? | Esse | Essa, Esses, Este | Ta książka, którą masz, jest dobra? | Rzecz jest blisko ciebie, a *livro* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ semana trabalho muito. | Esta | Este, Estas, Estes | W tym tygodniu dużo pracuję. | Rzecz jest blisko mnie, a *semana* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ ano vamos a Portugal. | Este | Esta, Estes, Estas | W tym roku jedziemy do Portugalii. | Rzecz jest blisko mnie, a *ano* wymaga formy męskiej w liczbie pojedynczej.
w1 | ___ noite há um concerto. | Esta | Este, Estas, Estes | Dziś wieczorem jest koncert. | Rzecz jest blisko mnie, a *noite* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ laranjas são do Algarve. | Estas | Estes, Esta, Este | Te pomarańcze są z Algarve. | Rzecz jest blisko mnie, a *laranjas* wymaga formy żeńskiej w liczbie mnogiej.
w1 | ___ senhores ali são franceses. | Aqueles | Aquelas, Aquele, Estes | Tamci panowie są Francuzami. | Rzecz jest daleko od nas, a *senhores* wymaga formy męskiej w liczbie mnogiej.
w1 | Vivemos ___ cidade há dois anos. | nesta | neste, nestas, nestes | Mieszkamy w tym mieście od dwóch lat. | *Em + esta = nesta*. Rzecz jest blisko mnie, a *cidade* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ comboio não para em Coimbra. | Este | Esta, Estes, Estas | Ten pociąg nie zatrzymuje się w Coimbrze. | Rzecz jest blisko mnie, a *comboio* wymaga formy męskiej w liczbie pojedynczej.
w1 | Quanto custam ___ sapatos pretos? | estes | estas, este, esta | Ile kosztują te czarne buty? | Rzecz jest blisko mnie, a *sapatos* wymaga formy męskiej w liczbie mnogiej.
w1 | A cor ___ parede é horrível. | desta | deste, destas, destes | Kolor tej ściany jest okropny. | *De + esta = desta*. Rzecz jest blisko mnie, a *parede* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ praia ali é muito calma. | Aquela | Aquele, Aquelas, Esta | Tamta plaża jest bardzo spokojna. | Rzecz jest daleko od nas, a *praia* wymaga formy żeńskiej w liczbie pojedynczej.
w1 | ___ sapatos que tens são novos? | Esses | Essas, Esse, Estes | Te buty, które masz, są nowe? | Rzecz jest blisko ciebie, a *sapatos* wymaga formy męskiej w liczbie mnogiej.
p2 | Quanto custa ___? | isto | to, blisko mnie | Ile to kosztuje? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isto*.
p2 | ___ é verdade? | Isso | to, blisko ciebie | To, co mówisz, to prawda? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isso*.
p2 | Moro ___ prédio. | neste | em + este | Mieszkam w tym budynku. | *Em + este = neste*. Rzecz jest blisko mnie, a *prédio* wymaga formy męskiej w liczbie pojedynczej.
p2 | Gosto ___ música. | desta | de + esta | Podoba mi się ta muzyka. | *De + esta = desta*. Rzecz jest blisko mnie, a *música* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | Não gosto ___. | disto | de + isto | Nie podoba mi się to. | Nie nazywasz rzeczy, więc używasz formy niezmiennej *disto*.
p2 | ___ carro é meu. | Este | ten (blisko mnie), dopasuj formę | Ten samochód jest mój. | Rzecz jest blisko mnie, a *carro* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ casa é velha. | Esta | ten (blisko mnie), dopasuj formę | Ten dom jest stary. | Rzecz jest blisko mnie, a *casa* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ sapatos são caros. | Estes | ten (blisko mnie), dopasuj formę | Te buty są drogie. | Rzecz jest blisko mnie, a *sapatos* wymaga formy męskiej w liczbie mnogiej.
p2 | ___ maçãs são boas. | Estas | ten (blisko mnie), dopasuj formę | Te jabłka są dobre. | Rzecz jest blisko mnie, a *maçãs* wymaga formy żeńskiej w liczbie mnogiej.
p2 | ___ casaco aí é teu? | Esse | ten (blisko ciebie), dopasuj formę | Ta kurtka przy tobie jest twoja? | Rzecz jest blisko ciebie, a *casaco* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ mala aí é tua? | Essa | ten (blisko ciebie), dopasuj formę | Ta walizka przy tobie jest twoja? | Rzecz jest blisko ciebie, a *mala* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ homem ali é alto. | Aquele | tamten (daleko od nas), dopasuj formę | Tamten mężczyzna jest wysoki. | Rzecz jest daleko od nas, a *homem* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ mulher ali é médica. | Aquela | tamten (daleko od nas), dopasuj formę | Tamta kobieta jest lekarką. | Rzecz jest daleko od nas, a *mulher* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | O que é ___? | aquilo | tamto, daleko | Co to jest, tam daleko? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *aquilo*.
p2 | ___ é um presente. | Isto | to, blisko mnie | To jest prezent. | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isto*.
p2 | O que é ___ aí? | isso | to, blisko ciebie | Co to jest, to przy tobie? | Nie nazywasz rzeczy, więc używasz formy niezmiennej *isso*.
p2 | ___ meninos ali são irmãos. | Aqueles | tamten (daleko od nas), dopasuj formę | Tamci chłopcy są braćmi. | Rzecz jest daleko od nas, a *meninos* wymaga formy męskiej w liczbie mnogiej.
p2 | ___ flores ali são lindas. | Aquelas | tamten (daleko od nas), dopasuj formę | Tamte kwiaty są śliczne. | Rzecz jest daleko od nas, a *flores* wymaga formy żeńskiej w liczbie mnogiej.
p2 | ___ vinho é ótimo. | Este | ten (blisko mnie), dopasuj formę | To wino jest świetne. | Rzecz jest blisko mnie, a *vinho* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ sopa está fria. | Esta | ten (blisko mnie), dopasuj formę | Ta zupa jest zimna. | Rzecz jest blisko mnie, a *sopa* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ óculos são novos? | Esses | ten (blisko ciebie), dopasuj formę | Te twoje okulary są nowe? | Rzecz jest blisko ciebie, a *óculos* wymaga formy męskiej w liczbie mnogiej.
p2 | ___ livros são da Ana. | Estes | ten (blisko mnie), dopasuj formę | Te książki należą do Any. | Rzecz jest blisko mnie, a *livros* wymaga formy męskiej w liczbie mnogiej.
p2 | ___ exercícios não são difíceis. | Estes | ten (blisko mnie), dopasuj formę | Te ćwiczenia nie są trudne. | Rzecz jest blisko mnie, a *exercícios* wymaga formy męskiej w liczbie mnogiej.
p2 | Queres ___ maçã ou uma laranja? | esta | ten (blisko mnie), dopasuj formę | Chcesz to jabłko czy pomarańczę? | Rzecz jest blisko mnie, a *maçã* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ chuva não para. | Esta | ten (blisko mnie), dopasuj formę | Ten deszcz nie ustaje. | Rzecz jest blisko mnie, a *chuva* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | Há muitos turistas ___ rua. | nesta | em + esta | Na tej ulicy jest dużo turystów. | *Em + esta = nesta*. Rzecz jest blisko mnie, a *rua* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ prédio ali é um hospital. | Aquele | tamten (daleko od nas), dopasuj formę | Tamten budynek to szpital. | Rzecz jest daleko od nas, a *prédio* wymaga formy męskiej w liczbie pojedynczej.
p2 | O dono ___ café é polaco. | deste | de + este | Właściciel tej kawiarni jest Polakiem. | *De + este = deste*. Rzecz jest blisko mnie, a *café* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ flores que tens são lindas. | Essas | ten (blisko ciebie), dopasuj formę | Te kwiaty, które masz, są śliczne. | Rzecz jest blisko ciebie, a *flores* wymaga formy żeńskiej w liczbie mnogiej.
p2 | ___ chaves são do meu carro. | Estas | ten (blisko mnie), dopasuj formę | Te klucze są do mojego samochodu. | Rzecz jest blisko mnie, a *chaves* wymaga formy żeńskiej w liczbie mnogiej.
p2 | ___ mês não tenho férias. | Este | ten (blisko mnie), dopasuj formę | W tym miesiącu nie mam urlopu. | Rzecz jest blisko mnie, a *mês* wymaga formy męskiej w liczbie pojedynczej.
p2 | Os meus avós vivem ___ casa ali. | naquela | em + aquela | Moi dziadkowie mieszkają w tamtym domu. | *Em + aquela = naquela*. Rzecz jest daleko od nas, a *casa* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ livros ali são da biblioteca. | Aqueles | tamten (daleko od nas), dopasuj formę | Tamte książki są z biblioteki. | Rzecz jest daleko od nas, a *livros* wymaga formy męskiej w liczbie mnogiej.
p2 | ___ pratos são muito bonitos. | Estes | ten (blisko mnie), dopasuj formę | Te talerze są bardzo ładne. | Rzecz jest blisko mnie, a *pratos* wymaga formy męskiej w liczbie mnogiej.
p2 | Eu estudo ___ escola desde setembro. | nesta | em + esta | Uczę się w tej szkole od września. | *Em + esta = nesta*. Rzecz jest blisko mnie, a *escola* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ igreja ali é muito antiga. | Aquela | tamten (daleko od nas), dopasuj formę | Tamten kościół jest bardzo stary. | Rzecz jest daleko od nas, a *igreja* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | Quem mora ___ apartamento ali? | naquele | em + aquele | Kto mieszka w tamtym mieszkaniu? | *Em + aquele = naquele*. Rzecz jest daleko od nas, a *apartamento* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ mesa é para quatro pessoas. | Esta | ten (blisko mnie), dopasuj formę | Ten stolik jest dla czterech osób. | Rzecz jest blisko mnie, a *mesa* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | ___ calças são muito pequenas. | Estas | ten (blisko mnie), dopasuj formę | Te spodnie są bardzo małe. | Rzecz jest blisko mnie, a *calças* wymaga formy żeńskiej w liczbie mnogiej.
p2 | O preço ___ bilhetes é muito alto. | destes | de + estes | Cena tych biletów jest bardzo wysoka. | *De + estes = destes*. Rzecz jest blisko mnie, a *bilhetes* wymaga formy męskiej w liczbie mnogiej.
p2 | ___ quarto tem duas janelas. | Este | ten (blisko mnie), dopasuj formę | Ten pokój ma dwa okna. | Rzecz jest blisko mnie, a *quarto* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ montanhas ali ficam em Espanha. | Aquelas | tamten (daleko od nas), dopasuj formę | Tamte góry są w Hiszpanii. | Rzecz jest daleko od nas, a *montanhas* wymaga formy żeńskiej w liczbie mnogiej.
p2 | Não quero falar ___ agora. | disso | de + isso | Nie chcę teraz o tym mówić. | Nie nazywasz rzeczy, więc używasz formy niezmiennej *disso*.
p2 | ___ chá não tem açúcar. | Este | ten (blisko mnie), dopasuj formę | Ta herbata jest bez cukru. | Rzecz jest blisko mnie, a *chá* wymaga formy męskiej w liczbie pojedynczej.
p2 | ___ lição é muito fácil. | Esta | ten (blisko mnie), dopasuj formę | Ta lekcja jest bardzo łatwa. | Rzecz jest blisko mnie, a *lição* wymaga formy żeńskiej w liczbie pojedynczej.
p2 | As janelas ___ casa são azuis. | desta | de + esta | Okna tego domu są niebieskie. | *De + esta = desta*. Rzecz jest blisko mnie, a *casa* wymaga formy żeńskiej w liczbie pojedynczej.
u3 | esta rua é muito longa | Ta ulica jest bardzo długa. | Rzecz jest blisko mnie, a *rua* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | aquele café é caro | Tamta kawiarnia jest droga. | Rzecz jest daleko od nas, a *café* wymaga formy męskiej w liczbie pojedynczej. | aquela
u3 | estas cadeiras são novas | Te krzesła są nowe. | Rzecz jest blisko mnie, a *cadeiras* wymaga formy żeńskiej w liczbie mnogiej. | estes
u3 | essas calças são giras | Te twoje spodnie są fajne. | Rzecz jest blisko ciebie, a *calças* wymaga formy żeńskiej w liczbie mnogiej. | esses
u3 | quem é aquela rapariga ali? / ali quem é aquela rapariga? | Kim jest tamta dziewczyna? | Rzecz jest daleko od nas, a *rapariga* wymaga formy żeńskiej w liczbie pojedynczej. | aquele
u3 | este autocarro vai para o centro | Ten autobus jedzie do centrum. | Rzecz jest blisko mnie, a *autocarro* wymaga formy męskiej w liczbie pojedynczej. | esta
u3 | esta chave não abre a porta | Ten klucz nie otwiera drzwi. | Rzecz jest blisko mnie, a *chave* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | aquele gato preto é da vizinha | Tamten czarny kot należy do sąsiadki. | Rzecz jest daleko od nas, a *gato* wymaga formy męskiej w liczbie pojedynczej. | aquela
u3 | estes bolos são para as crianças | Te ciastka są dla dzieci. | Rzecz jest blisko mnie, a *bolos* wymaga formy męskiej w liczbie mnogiej. | estas
u3 | gosto muito deste restaurante | Bardzo lubię tę restaurację. | *De + este = deste*. Rzecz jest blisko mnie, a *restaurante* wymaga formy męskiej w liczbie pojedynczej. | desta
u3 | trabalho naquele hotel ali / ali trabalho naquele hotel | Pracuję w tamtym hotelu. | *Em + aquele = naquele*. Rzecz jest daleko od nas, a *hotel* wymaga formy męskiej w liczbie pojedynczej. | naquela
u3 | aquelas casas ao longe são brancas / ao longe são brancas aquelas casas | Tamte domy w oddali są białe. | Rzecz jest daleko od nas, a *casas* wymaga formy żeńskiej w liczbie mnogiej. | aqueles
u3 | esse livro que tens é bom? | Ta książka, którą masz, jest dobra? | Rzecz jest blisko ciebie, a *livro* wymaga formy męskiej w liczbie pojedynczej. | essa
u3 | esta semana trabalho muito / trabalho muito esta semana | W tym tygodniu dużo pracuję. | Rzecz jest blisko mnie, a *semana* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | este ano vamos a Portugal / vamos a Portugal este ano | W tym roku jedziemy do Portugalii. | Rzecz jest blisko mnie, a *ano* wymaga formy męskiej w liczbie pojedynczej. | esta
u3 | esta noite há um concerto | Dziś wieczorem jest koncert. | Rzecz jest blisko mnie, a *noite* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | estas laranjas são do Algarve | Te pomarańcze są z Algarve. | Rzecz jest blisko mnie, a *laranjas* wymaga formy żeńskiej w liczbie mnogiej. | estes
u3 | aqueles senhores ali são franceses | Tamci panowie są Francuzami. | Rzecz jest daleko od nas, a *senhores* wymaga formy męskiej w liczbie mnogiej. | aquelas
u3 | vivemos nesta cidade há dois anos | Mieszkamy w tym mieście od dwóch lat. | *Em + esta = nesta*. Rzecz jest blisko mnie, a *cidade* wymaga formy żeńskiej w liczbie pojedynczej. | neste
u3 | este comboio não para em Coimbra / em Coimbra este comboio não para | Ten pociąg nie zatrzymuje się w Coimbrze. | Rzecz jest blisko mnie, a *comboio* wymaga formy męskiej w liczbie pojedynczej. | esta
u3 | quanto custam estes sapatos pretos? | Ile kosztują te czarne buty? | Rzecz jest blisko mnie, a *sapatos* wymaga formy męskiej w liczbie mnogiej. | estas
u3 | a cor desta parede é horrível | Kolor tej ściany jest okropny. | *De + esta = desta*. Rzecz jest blisko mnie, a *parede* wymaga formy żeńskiej w liczbie pojedynczej. | deste
u3 | aquela praia ali é muito calma | Tamta plaża jest bardzo spokojna. | Rzecz jest daleko od nas, a *praia* wymaga formy żeńskiej w liczbie pojedynczej. | aquele
u3 | esses sapatos que tens são novos? | Te buty, które masz, są nowe? | Rzecz jest blisko ciebie, a *sapatos* wymaga formy męskiej w liczbie mnogiej. | essas
u3 | estes exercícios não são difíceis | Te ćwiczenia nie są trudne. | Rzecz jest blisko mnie, a *exercícios* wymaga formy męskiej w liczbie mnogiej. | estas
u3 | queres esta maçã ou uma laranja? | Chcesz to jabłko czy pomarańczę? | Rzecz jest blisko mnie, a *maçã* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | esta chuva não para | Ten deszcz nie ustaje. | Rzecz jest blisko mnie, a *chuva* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | há muitos turistas nesta rua / nesta rua há muitos turistas | Na tej ulicy jest dużo turystów. | *Em + esta = nesta*. Rzecz jest blisko mnie, a *rua* wymaga formy żeńskiej w liczbie pojedynczej. | neste
u3 | aquele prédio ali é um hospital | Tamten budynek to szpital. | Rzecz jest daleko od nas, a *prédio* wymaga formy męskiej w liczbie pojedynczej. | aquela
u3 | o dono deste café é polaco | Właściciel tej kawiarni jest Polakiem. | *De + este = deste*. Rzecz jest blisko mnie, a *café* wymaga formy męskiej w liczbie pojedynczej. | desta
u3 | essas flores que tens são lindas | Te kwiaty, które masz, są śliczne. | Rzecz jest blisko ciebie, a *flores* wymaga formy żeńskiej w liczbie mnogiej. | esses
u3 | estas chaves são do meu carro | Te klucze są do mojego samochodu. | Rzecz jest blisko mnie, a *chaves* wymaga formy żeńskiej w liczbie mnogiej. | estes
u3 | este mês não tenho férias | W tym miesiącu nie mam urlopu. | Rzecz jest blisko mnie, a *mês* wymaga formy męskiej w liczbie pojedynczej. | esta
u3 | os meus avós vivem naquela casa ali / ali os meus avós vivem naquela casa | Moi dziadkowie mieszkają w tamtym domu. | *Em + aquela = naquela*. Rzecz jest daleko od nas, a *casa* wymaga formy żeńskiej w liczbie pojedynczej. | naquele
u3 | aqueles livros ali são da biblioteca | Tamte książki są z biblioteki. | Rzecz jest daleko od nas, a *livros* wymaga formy męskiej w liczbie mnogiej. | aquelas
u3 | estes pratos são muito bonitos | Te talerze są bardzo ładne. | Rzecz jest blisko mnie, a *pratos* wymaga formy męskiej w liczbie mnogiej. | estas
u3 | eu estudo nesta escola desde setembro / nesta escola desde setembro eu estudo | Uczę się w tej szkole od września. | *Em + esta = nesta*. Rzecz jest blisko mnie, a *escola* wymaga formy żeńskiej w liczbie pojedynczej. | neste
u3 | aquela igreja ali é muito antiga | Tamten kościół jest bardzo stary. | Rzecz jest daleko od nas, a *igreja* wymaga formy żeńskiej w liczbie pojedynczej. | aquele
u3 | quem mora naquele apartamento ali? / ali quem mora naquele apartamento? | Kto mieszka w tamtym mieszkaniu? | *Em + aquele = naquele*. Rzecz jest daleko od nas, a *apartamento* wymaga formy męskiej w liczbie pojedynczej. | naquela
u3 | esta mesa é para quatro pessoas | Ten stolik jest dla czterech osób. | Rzecz jest blisko mnie, a *mesa* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | estas calças são muito pequenas | Te spodnie są bardzo małe. | Rzecz jest blisko mnie, a *calças* wymaga formy żeńskiej w liczbie mnogiej. | estes
u3 | o preço destes bilhetes é muito alto | Cena tych biletów jest bardzo wysoka. | *De + estes = destes*. Rzecz jest blisko mnie, a *bilhetes* wymaga formy męskiej w liczbie mnogiej. | destas
u3 | este quarto tem duas janelas | Ten pokój ma dwa okna. | Rzecz jest blisko mnie, a *quarto* wymaga formy męskiej w liczbie pojedynczej. | esta
u3 | aquelas montanhas ali ficam em Espanha / em Espanha aquelas montanhas ali ficam | Tamte góry są w Hiszpanii. | Rzecz jest daleko od nas, a *montanhas* wymaga formy żeńskiej w liczbie mnogiej. | aqueles
u3 | não quero falar disso agora / agora não quero falar disso | Nie chcę teraz o tym mówić. | Nie nazywasz rzeczy, więc używasz formy niezmiennej *disso*. | desse
u3 | este chá não tem açúcar | Ta herbata jest bez cukru. | Rzecz jest blisko mnie, a *chá* wymaga formy męskiej w liczbie pojedynczej. | esta
u3 | esta lição é muito fácil | Ta lekcja jest bardzo łatwa. | Rzecz jest blisko mnie, a *lição* wymaga formy żeńskiej w liczbie pojedynczej. | este
u3 | as janelas desta casa são azuis | Okna tego domu są niebieskie. | *De + esta = desta*. Rzecz jest blisko mnie, a *casa* wymaga formy żeńskiej w liczbie pojedynczej. | deste
@ nieregularne
w | Eu ___ ao supermercado. | vou | vai, vais, ir | Idę do supermarketu. | *Ir* w formie *eu* to *vou*.
w | O que ___ tu hoje? | fazes | faz, faço, fazem | Co dziś robisz? | *Fazer* w formie *tu* to *fazes*.
w | Eu ___ o mar da janela. | vejo | vê, vês, vemos | Widzę morze z okna. | *Ver* w formie *eu* to *vejo*.
w | Ele ___ sempre a verdade. | diz | dize, digo, dizes | On zawsze mówi prawdę. | *Dizer* i *fazer* tracą końcówkę: *diz*, *faz*.
p | Nós ___ à praia. | vamos | ir | Idziemy na plażę. | *Ir* w formie *nós* to *vamos*.
p | Eu ___ um bolo. | faço | fazer | Robię ciasto. | W formie *eu* pojawia się *ç*: *faço*.
p | De onde ___ tu? | vens | vir | Skąd przychodzisz? | *Vir* w formie *tu* to *vens*.
p | Eu ___ água ao gato. | dou | dar | Daję kotu wodę. | *Dar* w formie *eu* to *dou*.
p | Eles ___ para o Porto de comboio. | vão | ir | Oni jadą do Porto pociągiem. | *Ir* w formie *eles* to *vão*.
u | ela vem de autocarro | Ona przyjeżdża autobusem. | *Vem* to *ela*, a *vêm* z daszkiem to *elas*.
u | eles veem um filme em casa / em casa eles veem um filme | Oni oglądają film w domu. | *Ver* w formie *eles* to *veem*, bez daszka.
w1 | Tu ___ hoje? | vais | vai, vão, vamos | Jedziesz dzisiaj? | *Ir* w formie *tu* to *vais*.
w1 | Ele ___ tarde. | vem | venho, vêm, vimos | On przychodzi późno. | *Vir* w formie *ele / ela* to *vem*.
w1 | Eu ___ sim. | digo | dizem, dizes, dizemos | Mówię „tak”. | *Dizer* w formie *eu* to *digo*.
w1 | Tu ___ bem? | vês | vemos, veem, vejo | Dobrze widzisz? | *Ver* w formie *tu* to *vês*.
w1 | Nós ___ água. | damos | dão, dou, dás | Dajemy wodę. | *Dar* w formie *nós* to *damos*.
w1 | Vocês ___ hoje? | vêm | vimos, vem, venho | Przychodzicie dzisiaj? | *Vir* w formie *eles / elas / vocês* to *vêm*.
w1 | Eles ___ pão. | fazem | fazes, faz, faço | Oni robią chleb. | *Fazer* w formie *eles / elas / vocês* to *fazem*.
w1 | Ela ___ aulas. | dá | dás, dão, damos | Ona daje lekcje. | *Dar* w formie *ele / ela* to *dá*.
w1 | Eles ___ flores. | dão | dás, damos, dá | Oni dają kwiaty. | *Dar* w formie *eles / elas / vocês* to *dão*.
w1 | Tu ___ comigo? | vens | venho, vimos, vem | Idziesz ze mną? | *Vir* w formie *tu* to *vens*.
w1 | Onde ___ vocês? | vão | vais, vai, vamos | Dokąd idziecie? | *Ir* w formie *eles / elas / vocês* to *vão*.
w1 | Nós ___ tudo. | fazemos | fazes, faz, fazem | Wszystko robimy. | *Fazer* w formie *nós* to *fazemos*.
w1 | Eu ___ a Braga. | vou | vai, vais, vão | Jadę do Bragi. | *Ir* w formie *eu* to *vou*.
w1 | Nós ___ o mar. | vemos | vê, vês, vejo | Widzimy morze. | *Ver* w formie *nós* to *vemos*.
w1 | Eles ___ que não. | dizem | diz, dizemos, digo | Oni mówią, że nie. | *Dizer* w formie *eles / elas / vocês* to *dizem*.
w1 | Ela ___ o jantar. | faz | fazes, faço, fazemos | Ona robi kolację. | *Fazer* w formie *ele / ela* to *faz*.
w1 | Eu ___ de casa. | venho | vem, vimos, vêm | Idę z domu. | *Vir* w formie *eu* to *venho*.
w1 | Tu ___ a verdade? | dizes | dizem, digo, dizemos | Mówisz prawdę? | *Dizer* w formie *tu* to *dizes*.
w1 | O João ___ sozinho. | vai | vais, vou, vão | João idzie sam. | *Ir* w formie *ele / ela* to *vai*.
w1 | Eu não ___ nada. | vejo | vê, vemos, vês | Nic nie widzę. | *Ver* w formie *eu* to *vejo*.
w1 | Nós ___ bom dia. | dizemos | diz, dizes, digo | Mówimy „dzień dobry”. | *Dizer* w formie *nós* to *dizemos*.
w1 | A Ana ___ um filme. | vê | vejo, vês, veem | Ana ogląda film. | *Ver* w formie *ele / ela* to *vê*.
w1 | Tu ___ o livro à Rita? | dás | dão, dou, dá | Dajesz książkę Ricie? | *Dar* w formie *tu* to *dás*.
w1 | Eu ___ ao médico às dez. | vou | vai, vão, vamos | Idę do lekarza o dziesiątej. | *Ir* w formie *eu* to *vou*.
w1 | O que ___ no domingo? | fazes | fazemos, faz, faço | Co robisz w niedzielę? | *Fazer* w formie *tu* to *fazes*.
w1 | A minha irmã ___ de comboio. | vem | venho, vens, vimos | Moja siostra przyjeżdża pociągiem. | *Vir* w formie *ele / ela* to *vem*.
w1 | Nós ___ ao cinema à sexta-feira. | vamos | vais, vai, vou | Chodzimy do kina w piątki. | *Ir* w formie *nós* to *vamos*.
w1 | Eu ___ o pequeno-almoço para todos. | faço | fazes, faz, fazemos | Robię śniadanie dla wszystkich. | *Fazer* w formie *eu* to *faço*.
w1 | Os meus pais ___ cá no Natal. | vêm | vimos, venho, vem | Moi rodzice przyjeżdżają tu na święta. | *Vir* w formie *eles / elas / vocês* to *vêm*.
w1 | O professor ___ o meu nome. | diz | digo, dizemos, dizes | Nauczyciel wymawia moje imię. | *Dizer* w formie *ele / ela* to *diz*.
w1 | Tu ___ para o trabalho a pé? | vais | vou, vai, vão | Chodzisz do pracy pieszo? | *Ir* w formie *tu* to *vais*.
w1 | Eu ___ uma prenda à minha mãe. | dou | dão, dá, dás | Daję mamie prezent. | *Dar* w formie *eu* to *dou*.
w1 | Eles não ___ o autocarro. | veem | vê, vês, vemos | Oni nie widzą autobusu. | *Ver* w formie *eles / elas / vocês* to *veem*.
w1 | A Marta ___ anos em abril. | faz | fazem, fazes, faço | Marta ma urodziny w kwietniu. | *Fazer* w formie *ele / ela* to *faz*.
w1 | Vocês ___ à festa da Eva? | vão | vai, vamos, vais | Idziecie na przyjęcie Evy? | *Ir* w formie *eles / elas / vocês* to *vão*.
w1 | Nós ___ sempre de metro. | vimos | venho, vem, vêm | Zawsze przyjeżdżamy metrem. | *Vir* w formie *nós* to *vimos*.
w1 | Eu nunca ___ mentiras. | digo | dizem, dizemos, diz | Nigdy nie kłamię. | *Dizer* w formie *eu* to *digo*.
w1 | Hoje ___ muito calor em Lisboa. | faz | fazes, fazem, fazemos | Dziś w Lizbonie jest bardzo gorąco. | *Fazer* w formie *ele / ela* to *faz*.
w1 | As crianças ___ à escola de autocarro. | vão | vai, vamos, vais | Dzieci jeżdżą do szkoły autobusem. | *Ir* w formie *eles / elas / vocês* to *vão*.
w1 | Tu ___ a cama de manhã? | fazes | fazem, faço, faz | Ścielisz rano łóżko? | *Fazer* w formie *tu* to *fazes*.
w1 | O avô ___ pão aos pássaros. | dá | dou, damos, dão | Dziadek daje ptakom chleb. | *Dar* w formie *ele / ela* to *dá*.
w1 | Eu ___ televisão depois do jantar. | vejo | vemos, veem, vê | Oglądam telewizję po kolacji. | *Ver* w formie *eu* to *vejo*.
w1 | Vocês ___ aquela casa branca? | veem | vês, vê, vejo | Widzicie tamten biały dom? | *Ver* w formie *eles / elas / vocês* to *veem*.
w1 | O Rui ___ ao mercado ao sábado. | vai | vão, vais, vamos | Rui chodzi na targ w soboty. | *Ir* w formie *ele / ela* to *vai*.
w1 | Nós ___ compras no centro. | fazemos | faz, faço, fazem | Robimy zakupy w centrum. | *Fazer* w formie *nós* to *fazemos*.
w1 | O que ___ os teus pais? | dizem | dizes, dizemos, digo | Co mówią twoi rodzice? | *Dizer* w formie *eles / elas / vocês* to *dizem*.
p2 | Ele ___ tarde. | vem | vir | On przychodzi późno. | *Vir* w formie *ele / ela* to *vem*.
p2 | Eu ___ sim. | digo | dizer | Mówię „tak”. | *Dizer* w formie *eu* to *digo*.
p2 | Tu ___ bem? | vês | ver | Dobrze widzisz? | *Ver* w formie *tu* to *vês*.
p2 | Nós ___ água. | damos | dar | Dajemy wodę. | *Dar* w formie *nós* to *damos*.
p2 | Vocês ___ hoje? | vêm | vir | Przychodzicie dzisiaj? | *Vir* w formie *eles / elas / vocês* to *vêm*.
p2 | Eles ___ pão. | fazem | fazer | Oni robią chleb. | *Fazer* w formie *eles / elas / vocês* to *fazem*.
p2 | Ela ___ aulas. | dá | dar | Ona daje lekcje. | *Dar* w formie *ele / ela* to *dá*.
p2 | Eles ___ flores. | dão | dar | Oni dają kwiaty. | *Dar* w formie *eles / elas / vocês* to *dão*.
p2 | Tu ___ comigo? | vens | vir | Idziesz ze mną? | *Vir* w formie *tu* to *vens*.
p2 | Onde ___ vocês? | vão | ir | Dokąd idziecie? | *Ir* w formie *eles / elas / vocês* to *vão*.
p2 | Nós ___ tudo. | fazemos | fazer | Wszystko robimy. | *Fazer* w formie *nós* to *fazemos*.
p2 | Eu ___ a Braga. | vou | ir | Jadę do Bragi. | *Ir* w formie *eu* to *vou*.
p2 | Nós ___ o mar. | vemos | ver | Widzimy morze. | *Ver* w formie *nós* to *vemos*.
p2 | Eles ___ que não. | dizem | dizer | Oni mówią, że nie. | *Dizer* w formie *eles / elas / vocês* to *dizem*.
p2 | Ela ___ o jantar. | faz | fazer | Ona robi kolację. | *Fazer* w formie *ele / ela* to *faz*.
p2 | Eu ___ de casa. | venho | vir | Idę z domu. | *Vir* w formie *eu* to *venho*.
p2 | Tu ___ a verdade? | dizes | dizer | Mówisz prawdę? | *Dizer* w formie *tu* to *dizes*.
p2 | O João ___ sozinho. | vai | ir | João idzie sam. | *Ir* w formie *ele / ela* to *vai*.
p2 | Eu não ___ nada. | vejo | ver | Nic nie widzę. | *Ver* w formie *eu* to *vejo*.
p2 | Nós ___ bom dia. | dizemos | dizer | Mówimy „dzień dobry”. | *Dizer* w formie *nós* to *dizemos*.
p2 | A Ana ___ um filme. | vê | ver | Ana ogląda film. | *Ver* w formie *ele / ela* to *vê*.
p2 | Tu ___ jantar connosco amanhã? | vens | vir | Przyjdziesz jutro do nas na kolację? | *Vir* w formie *tu* to *vens*.
p2 | Eu ___ sempre os bons dias ao vizinho. | dou | dar | Zawsze mówię sąsiadowi „dzień dobry”. | *Dar* w formie *eu* to *dou*.
p2 | Nós ___ de férias em agosto. | vamos | ir | Jedziemy na wakacje w sierpniu. | *Ir* w formie *nós* to *vamos*.
p2 | Os alunos ___ bom dia à professora. | dizem | dizer | Uczniowie mówią nauczycielce „dzień dobry”. | *Dizer* w formie *eles / elas / vocês* to *dizem*.
p2 | O Pedro ___ cá ao domingo. | vem | vir | Pedro przychodzi tu w niedziele. | *Vir* w formie *ele / ela* to *vem*.
p2 | Eu ___ muitas perguntas ao professor. | faço | fazer | Zadaję nauczycielowi dużo pytań. | *Fazer* w formie *eu* to *faço*.
p2 | Tu ___ os teus avós no verão? | vês | ver | Widujesz latem dziadków? | *Ver* w formie *tu* to *vês*.
p2 | O meu pai ___ sopa aos sábados. | faz | fazer | Mój tata robi w soboty zupę. | *Fazer* w formie *ele / ela* to *faz*.
p2 | Vocês ___ comida ao gato? | dão | dar | Dajecie kotu jeść? | *Dar* w formie *eles / elas / vocês* to *dão*.
p2 | Eu e a Ana ___ à biblioteca. | vamos | ir | Ja i Ana idziemy do biblioteki. | *Ir* w formie *nós* to *vamos*.
p2 | As tuas primas ___ ao jantar? | vêm | vir | Czy twoje kuzynki przyjdą na kolację? | *Vir* w formie *eles / elas / vocês* to *vêm*.
p2 | O que ___ a senhora na fotografia? | vê | ver | Co widzi pani na zdjęciu? | *Ver* w formie *ele / ela* to *vê*.
p2 | Eles ___ para casa depois das aulas. | vão | ir | Oni idą do domu po lekcjach. | *Ir* w formie *eles / elas / vocês* to *vão*.
p2 | Tu ___ sempre a mesma coisa. | dizes | dizer | Zawsze mówisz to samo. | *Dizer* w formie *tu* to *dizes*.
p2 | Nós ___ um passeio à tarde. | damos | dar | Po południu idziemy na spacer. | *Dar* w formie *nós* to *damos*.
p2 | O autocarro ___ cheio de manhã. | vai | ir | Rano autobus jedzie pełny. | *Ir* w formie *ele / ela* to *vai*.
p2 | Eu ___ às compras com a Rita. | vou | ir | Idę z Ritą na zakupy. | *Ir* w formie *eu* to *vou*.
p2 | Nós ___ o jogo em casa. | vemos | ver | Oglądamy mecz w domu. | *Ver* w formie *nós* to *vemos*.
p2 | O que ___ vocês à noite? | fazem | fazer | Co robicie wieczorem? | *Fazer* w formie *eles / elas / vocês* to *fazem*.
p2 | A janela ___ para o jardim. | dá | dar | Okno wychodzi na ogród. | *Dar* w formie *ele / ela* to *dá*.
p2 | Tu nunca ___ à minha casa. | vens | vir | Nigdy nie przychodzisz do mojego domu. | *Vir* w formie *tu* to *vens*.
p2 | Eu ___ os barcos no rio. | vejo | ver | Widzę łodzie na rzece. | *Ver* w formie *eu* to *vejo*.
p2 | Vocês ___ um bolo para a festa? | fazem | fazer | Robicie ciasto na przyjęcie? | *Fazer* w formie *eles / elas / vocês* to *fazem*.
p2 | O teu irmão ___ connosco à praia? | vem | vir | Czy twój brat idzie z nami na plażę? | *Vir* w formie *ele / ela* to *vem*.
u3 | tu dás o livro à Rita? / à Rita tu dás o livro? | Dajesz książkę Ricie? | *Dar* w formie *tu* to *dás*. | dão
u3 | eu vou ao médico às dez / ao médico às dez eu vou / às dez eu vou ao médico | Idę do lekarza o dziesiątej. | *Ir* w formie *eu* to *vou*. | vai
u3 | o que fazes no domingo? / no domingo o que fazes? | Co robisz w niedzielę? | *Fazer* w formie *tu* to *fazes*. | fazemos
u3 | a minha irmã vem de comboio | Moja siostra przyjeżdża pociągiem. | *Vir* w formie *ele / ela* to *vem*. | venho
u3 | nós vamos ao cinema à sexta-feira / ao cinema à sexta-feira nós vamos / à sexta-feira nós vamos ao cinema | Chodzimy do kina w piątki. | *Ir* w formie *nós* to *vamos*. | vais
u3 | eu faço o pequeno-almoço para todos | Robię śniadanie dla wszystkich. | *Fazer* w formie *eu* to *faço*. | fazes
u3 | os meus pais vêm cá no Natal / no Natal os meus pais vêm cá | Moi rodzice przyjeżdżają tu na święta. | *Vir* w formie *eles / elas / vocês* to *vêm*. | vimos
u3 | o professor diz o meu nome | Nauczyciel wymawia moje imię. | *Dizer* w formie *ele / ela* to *diz*. | digo
u3 | tu vais para o trabalho a pé? | Chodzisz do pracy pieszo? | *Ir* w formie *tu* to *vais*. | vou
u3 | eu dou uma prenda à minha mãe / à minha mãe eu dou uma prenda | Daję mamie prezent. | *Dar* w formie *eu* to *dou*. | dão
u3 | eles não veem o autocarro | Oni nie widzą autobusu. | *Ver* w formie *eles / elas / vocês* to *veem*. | vês
u3 | a Marta faz anos em abril / em abril a Marta faz anos | Marta ma urodziny w kwietniu. | *Fazer* w formie *ele / ela* to *faz*. | fazem
u3 | vocês vão à festa da Eva? / à festa da Eva vocês vão? | Idziecie na przyjęcie Evy? | *Ir* w formie *eles / elas / vocês* to *vão*. | vai
u3 | nós vimos sempre de metro | Zawsze przyjeżdżamy metrem. | *Vir* w formie *nós* to *vimos*. | venho
u3 | eu nunca digo mentiras | Nigdy nie kłamię. | *Dizer* w formie *eu* to *digo*. | dizem
u3 | hoje faz muito calor em Lisboa / faz muito calor em Lisboa hoje / faz hoje muito calor em Lisboa / em Lisboa hoje faz muito calor | Dziś w Lizbonie jest bardzo gorąco. | *Fazer* w formie *ele / ela* to *faz*. | fazes
u3 | as crianças vão à escola de autocarro / à escola de autocarro as crianças vão | Dzieci jeżdżą do szkoły autobusem. | *Ir* w formie *eles / elas / vocês* to *vão*. | vai
u3 | tu fazes a cama de manhã? / de manhã tu fazes a cama? / tu fazes de manhã a cama? | Ścielisz rano łóżko? | *Fazer* w formie *tu* to *fazes*. | fazem
u3 | o avô dá pão aos pássaros / aos pássaros o avô dá pão | Dziadek daje ptakom chleb. | *Dar* w formie *ele / ela* to *dá*. | dou
u3 | eu vejo televisão depois do jantar / depois do jantar eu vejo televisão / eu vejo depois do jantar televisão | Oglądam telewizję po kolacji. | *Ver* w formie *eu* to *vejo*. | vemos
u3 | vocês veem aquela casa branca? | Widzicie tamten biały dom? | *Ver* w formie *eles / elas / vocês* to *veem*. | vês
u3 | o Rui vai ao mercado ao sábado / ao sábado o Rui vai ao mercado / o Rui vai ao sábado ao mercado / ao mercado ao sábado o Rui vai | Rui chodzi na targ w soboty. | *Ir* w formie *ele / ela* to *vai*. | vão
u3 | nós fazemos compras no centro / no centro nós fazemos compras | Robimy zakupy w centrum. | *Fazer* w formie *nós* to *fazemos*. | faz
u3 | o que dizem os teus pais? | Co mówią twoi rodzice? | *Dizer* w formie *eles / elas / vocês* to *dizem*. | dizes
u3 | tu vens jantar connosco amanhã? / amanhã tu vens jantar connosco? / tu vens amanhã jantar connosco? | Przyjdziesz jutro do nas na kolację? | *Vir* w formie *tu* to *vens*. | venho
u3 | eu dou sempre os bons dias ao vizinho / ao vizinho eu dou sempre os bons dias | Zawsze mówię sąsiadowi „dzień dobry”. | *Dar* w formie *eu* to *dou*. | dão
u3 | nós vamos de férias em agosto / em agosto nós vamos de férias / nós vamos em agosto de férias | Jedziemy na wakacje w sierpniu. | *Ir* w formie *nós* to *vamos*. | vai
u3 | os alunos dizem bom dia à professora / à professora os alunos dizem bom dia | Uczniowie mówią nauczycielce „dzień dobry”. | *Dizer* w formie *eles / elas / vocês* to *dizem*. | dizemos
u3 | o Pedro vem cá ao domingo / ao domingo o Pedro vem cá / o Pedro vem ao domingo cá | Pedro przychodzi tu w niedziele. | *Vir* w formie *ele / ela* to *vem*. | venho
u3 | eu faço muitas perguntas ao professor / ao professor eu faço muitas perguntas | Zadaję nauczycielowi dużo pytań. | *Fazer* w formie *eu* to *faço*. | fazemos
u3 | tu vês os teus avós no verão? / no verão tu vês os teus avós? / tu vês no verão os teus avós? | Widujesz latem dziadków? | *Ver* w formie *tu* to *vês*. | vemos
u3 | o meu pai faz sopa aos sábados / aos sábados o meu pai faz sopa / o meu pai faz aos sábados sopa | Mój tata robi w soboty zupę. | *Fazer* w formie *ele / ela* to *faz*. | fazemos
u3 | vocês dão comida ao gato? / ao gato vocês dão comida? | Dajecie kotu jeść? | *Dar* w formie *eles / elas / vocês* to *dão*. | damos
u3 | eu e a Ana vamos à biblioteca / à biblioteca eu e a Ana vamos | Ja i Ana idziemy do biblioteki. | *Ir* w formie *nós* to *vamos*. | vou
u3 | as tuas primas vêm ao jantar? / ao jantar as tuas primas vêm? | Czy twoje kuzynki przyjdą na kolację? | *Vir* w formie *eles / elas / vocês* to *vêm*. | vens
u3 | o que vê a senhora na fotografia? / na fotografia o que vê a senhora? | Co widzi pani na zdjęciu? | *Ver* w formie *ele / ela* to *vê*. | vês
u3 | eles vão para casa depois das aulas / depois das aulas eles vão para casa | Oni idą do domu po lekcjach. | *Ir* w formie *eles / elas / vocês* to *vão*. | vamos
u3 | tu dizes sempre a mesma coisa | Zawsze mówisz to samo. | *Dizer* w formie *tu* to *dizes*. | digo
u3 | nós damos um passeio à tarde / à tarde nós damos um passeio / nós damos à tarde um passeio | Po południu idziemy na spacer. | *Dar* w formie *nós* to *damos*. | dou
u3 | o autocarro vai cheio de manhã / de manhã o autocarro vai cheio / o autocarro vai de manhã cheio | Rano autobus jedzie pełny. | *Ir* w formie *ele / ela* to *vai*. | vamos
u3 | eu vou às compras com a Rita / às compras com a Rita eu vou | Idę z Ritą na zakupy. | *Ir* w formie *eu* to *vou*. | vamos
u3 | nós vemos o jogo em casa / em casa nós vemos o jogo / nós vemos em casa o jogo | Oglądamy mecz w domu. | *Ver* w formie *nós* to *vemos*. | vês
u3 | o que fazem vocês à noite? / à noite o que fazem vocês? / o que fazem à noite vocês? | Co robicie wieczorem? | *Fazer* w formie *eles / elas / vocês* to *fazem*. | faz
u3 | a janela dá para o jardim | Okno wychodzi na ogród. | *Dar* w formie *ele / ela* to *dá*. | damos
u3 | tu nunca vens à minha casa / à minha casa tu nunca vens | Nigdy nie przychodzisz do mojego domu. | *Vir* w formie *tu* to *vens*. | vem
u3 | eu vejo os barcos no rio / no rio eu vejo os barcos | Widzę łodzie na rzece. | *Ver* w formie *eu* to *vejo*. | vês
u3 | vocês fazem um bolo para a festa? | Robicie ciasto na przyjęcie? | *Fazer* w formie *eles / elas / vocês* to *fazem*. | faz
u3 | o teu irmão vem connosco à praia? / à praia o teu irmão vem connosco? | Czy twój brat idzie z nami na plażę? | *Vir* w formie *ele / ela* to *vem*. | venho
@ bezokolicznik
w | Quero ___ português. | aprender | aprendo, de aprender, aprende | Chcę się nauczyć portugalskiego. | Po *querer* stoi sam bezokolicznik.
w | Gosto ___ ler. | de | a, em, para | Lubię czytać. | Po *gostar* zawsze stoi *de*.
w | ___ nadar? | Sabes | Conheces, És, Tens | Umiesz pływać? | Umiejętność to *saber*.
w | Gosto ___ verão. | do | o, de, no | Lubię lato. | *Gostar de + o = gosto do*.
w | Tenho ___ trabalhar amanhã. | de | a, em, por | Muszę jutro pracować. | „Musieć” to *ter de*.
p | ___ entrar? | Posso | poder, ja | Mogę wejść? | *Poder* w formie *eu* to *posso*.
p | Ela ___ um gelado. | quer | querer | Ona chce loda. | *Querer* w formie *ela* to *quer*.
p | Eu não ___ dançar. | sei | saber | Nie umiem tańczyć. | *Saber* w formie *eu* to *sei*.
u | queria um café, por favor | Poproszę kawę. | *Queria* brzmi uprzejmiej niż *quero*.
u | gostamos de viajar de comboio | Lubimy podróżować pociągiem. | Pierwsze *de* należy do *gostar*, drugie do środka transportu.
w1 | Eu ___ água. | quero | queremos, queres, quer | Chcę wody. | *Querer* w formie *eu* to *quero*.
w1 | Tu ___ pão? | queres | quero, querem, quer | Chcesz chleba? | *Querer* w formie *tu* to *queres*.
w1 | Ela ___ nadar. | sabe | sei, sabes, sabem | Ona umie pływać. | *Saber* w formie *ele / ela* to *sabe*.
w1 | ___ fumar aqui? | Posso | Pode, Podemos, Podes | Mogę tu palić? | *Poder* w formie *eu* to *posso*.
w1 | Quero ___. | comer | como, come, a comer | Chcę jeść. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Gosto ___ cantar. | de | a, em, para | Lubię śpiewać. | Po *gostar* zawsze stoi *de*.
w1 | Nós ___ esperar. | podemos | podem, pode, posso | Możemy poczekać. | *Poder* w formie *nós* to *podemos*.
w1 | Eles ___ dormir. | querem | queres, queremos, quer | Oni chcą spać. | *Querer* w formie *eles / elas / vocês* to *querem*.
w1 | Tenho ___ sair. | de | a, em, por | Muszę wyjść. | „Musieć” to *ter de* + bezokolicznik.
w1 | Eu ___ cozinhar. | sei | sabe, sabes, sabemos | Umiem gotować. | *Saber* w formie *eu* to *sei*.
w1 | Tu ___ entrar. | podes | podemos, pode, podem | Możesz wejść. | *Poder* w formie *tu* to *podes*.
w1 | Queres ___? | dançar | danço, dança, a dançar | Chcesz zatańczyć? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Vocês ___ ler? | sabem | sei, sabemos, sabes | Umiecie czytać? | *Saber* w formie *eles / elas / vocês* to *sabem*.
w1 | Gosto ___ mar. | do | da, de, o | Lubię morze. | *Gostar de + o = gosto do*.
w1 | Gosto ___ noite. | da | do, de, a | Lubię noc. | *Gostar de + a = gosto da*.
w1 | Preciso ___ dormir. | de | a, em, para | Potrzebuję się wyspać. | Po *precisar* stoi *de*.
w1 | ___ o Pedro. | Conheço | Sei, Sabe, Posso | Znam Pedra. | Osoby i miejsca znasz przez *conhecer*, a nie *saber*.
w1 | Nós ___ pagar. | queremos | quer, queres, quero | Chcemy zapłacić. | *Querer* w formie *nós* to *queremos*.
w1 | ___ Lisboa? | Conheces | Sabes, Sei, Podes | Znasz Lizbonę? | Osoby i miejsca znasz przez *conhecer*, a nie *saber*.
w1 | Temos ___ esperar. | de | a, em, por | Musimy czekać. | „Musieć” to *ter de* + bezokolicznik.
w1 | Gostas ___ viajar? | de | a, em, para | Lubisz podróżować? | Po *gostar* zawsze stoi *de*.
w1 | Não posso ___ agora. | falar | falo, fala, a falar | Nie mogę teraz rozmawiać. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Ele não ___ vir. | pode | posso, podem, podemos | On nie może przyjść. | *Poder* w formie *ele / ela* to *pode*.
w1 | Eu não ___ a resposta. | sei | sabemos, sabes, sabe | Nie znam odpowiedzi. | *Saber* w formie *eu* to *sei*.
w1 | Quero ___ um sumo. | beber | bebo, bebe, a beber | Chcę wypić sok. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Ele ___ comprar uma casa. | quer | queres, quero, querem | On chce kupić dom. | *Querer* w formie *ele / ela* to *quer*.
w1 | Vocês ___ falar mais devagar? | podem | podes, pode, podemos | Możecie mówić wolniej? | *Poder* w formie *eles / elas / vocês* to *podem*.
w1 | Eu não ___ comer queijo. | posso | pode, podem, podemos | Nie mogę jeść sera. | *Poder* w formie *eu* to *posso*.
w1 | Tu ___ andar de bicicleta? | sabes | sei, sabe, sabemos | Umiesz jeździć na rowerze? | *Saber* w formie *tu* to *sabes*.
w1 | A Ana tem ___ estudar hoje. | de | a, em, por | Ana musi się dziś uczyć. | „Musieć” to *ter de* + bezokolicznik.
w1 | Quero ___ a tocar piano. | aprender | aprendo, aprende, a aprender | Chcę się nauczyć grać na pianinie. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Nós não ___ o caminho. | sabemos | sei, sabe, sabes | Nie znamy drogi. | *Saber* w formie *nós* to *sabemos*.
w1 | Gostamos muito ___ tua casa. | da | do, de, a | Bardzo podoba nam się twój dom. | *Gostar de + a = gosto da*.
w1 | Podes ___ a janela, por favor? | abrir | abro, abre, a abrir | Możesz otworzyć okno? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Os meus filhos ___ um gato. | querem | quero, queres, quer | Moje dzieci chcą kota. | *Querer* w formie *eles / elas / vocês* to *querem*.
w1 | Eu preciso ___ comprar leite. | de | a, em, para | Muszę kupić mleko. | Po *precisar* stoi *de*.
w1 | Eles não ___ ficar aqui. | podem | posso, podemos, pode | Oni nie mogą tu zostać. | *Poder* w formie *eles / elas / vocês* to *podem*.
w1 | Não gosto ___ acordar cedo. | de | a, em, para | Nie lubię wcześnie wstawać. | Po *gostar* zawsze stoi *de*.
w1 | O Rui ___ falar alemão. | sabe | sabes, sei, sabemos | Rui umie mówić po niemiecku. | *Saber* w formie *ele / ela* to *sabe*.
w1 | Tens ___ tomar este remédio. | de | a, em, por | Musisz brać to lekarstwo. | „Musieć” to *ter de* + bezokolicznik.
w1 | Nós ___ ir à praia. | queremos | quer, queres, quero | Chcemy iść na plażę. | *Querer* w formie *nós* to *queremos*.
w1 | Podemos ___ com cartão? | pagar | pago, paga, a pagar | Czy możemy zapłacić kartą? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
w1 | Eu ___ bem esta cidade. | conheço | sei, sabe, posso | Dobrze znam to miasto. | Osoby i miejsca znasz przez *conhecer*, a nie *saber*.
w1 | Tu não ___ vir comigo? | queres | quer, quero, querem | Nie chcesz iść ze mną? | *Querer* w formie *tu* to *queres*.
w1 | Ela gosta ___ ler à noite. | de | a, em, para | Ona lubi czytać wieczorem. | Po *gostar* zawsze stoi *de*.
w1 | O senhor ___ repetir, por favor? | pode | podemos, posso, podem | Czy może pan powtórzyć? | *Poder* w formie *ele / ela* to *pode*.
p2 | Eu ___ água. | quero | querer | Chcę wody. | *Querer* w formie *eu* to *quero*.
p2 | Tu ___ pão? | queres | querer | Chcesz chleba? | *Querer* w formie *tu* to *queres*.
p2 | Ela ___ nadar. | sabe | saber | Ona umie pływać. | *Saber* w formie *ele / ela* to *sabe*.
p2 | ___ fumar aqui? | Posso | poder | Mogę tu palić? | *Poder* w formie *eu* to *posso*.
p2 | Quero ___. | comer | bezokolicznik od „como” | Chcę jeść. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
p2 | Gosto ___ cantar. | de | gostar… | Lubię śpiewać. | Po *gostar* zawsze stoi *de*.
p2 | Nós ___ esperar. | podemos | poder | Możemy poczekać. | *Poder* w formie *nós* to *podemos*.
p2 | Eles ___ dormir. | querem | querer | Oni chcą spać. | *Querer* w formie *eles / elas / vocês* to *querem*.
p2 | Tenho ___ sair. | de | ter… | Muszę wyjść. | „Musieć” to *ter de* + bezokolicznik.
p2 | Eu ___ cozinhar. | sei | saber | Umiem gotować. | *Saber* w formie *eu* to *sei*.
p2 | Tu ___ entrar. | podes | poder | Możesz wejść. | *Poder* w formie *tu* to *podes*.
p2 | Queres ___? | dançar | bezokolicznik od „danço” | Chcesz zatańczyć? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
p2 | Vocês ___ ler? | sabem | saber | Umiecie czytać? | *Saber* w formie *eles / elas / vocês* to *sabem*.
p2 | Gosto ___ mar. | do | de + o | Lubię morze. | *Gostar de + o = gosto do*.
p2 | Gosto ___ noite. | da | de + a | Lubię noc. | *Gostar de + a = gosto da*.
p2 | Preciso ___ dormir. | de | precisar… | Potrzebuję się wyspać. | Po *precisar* stoi *de*.
p2 | ___ o Pedro. | Conheço | znać kogoś, forma eu | Znam Pedra. | Osoby i miejsca znasz przez *conhecer*, a nie *saber*.
p2 | Nós ___ pagar. | queremos | querer | Chcemy zapłacić. | *Querer* w formie *nós* to *queremos*.
p2 | ___ Lisboa? | Conheces | znać kogoś, forma tu | Znasz Lizbonę? | Osoby i miejsca znasz przez *conhecer*, a nie *saber*.
p2 | Temos ___ esperar. | de | ter… | Musimy czekać. | „Musieć” to *ter de* + bezokolicznik.
p2 | Gostas ___ viajar? | de | gostar… | Lubisz podróżować? | Po *gostar* zawsze stoi *de*.
p2 | Não posso ___ agora. | falar | bezokolicznik od „falo” | Nie mogę teraz rozmawiać. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
p2 | O Pedro não ___ cozinhar peixe. | sabe | saber | Pedro nie umie przyrządzać ryb. | *Saber* w formie *ele / ela* to *sabe*.
p2 | Eu tenho ___ limpar a casa. | de | ter… | Muszę posprzątać dom. | „Musieć” to *ter de* + bezokolicznik.
p2 | Tu ___ ajudar a tua irmã? | podes | poder | Możesz pomóc siostrze? | *Poder* w formie *tu* to *podes*.
p2 | Não ___ a minha mulher? | conheces | znać kogoś, forma tu | Nie znasz mojej żony? | Osoby i miejsca znasz przez *conhecer*, a nie *saber*.
p2 | Eles gostam ___ jogar futebol. | de | gostar… | Oni lubią grać w piłkę nożną. | Po *gostar* zawsze stoi *de*.
p2 | Nós temos ___ apanhar o comboio. | de | ter… | Musimy zdążyć na pociąg. | „Musieć” to *ter de* + bezokolicznik.
p2 | Ela quer ___ os avós. | visitar | bezokolicznik od „visito” | Ona chce odwiedzić dziadków. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
p2 | Eu não ___ trabalhar ao domingo. | quero | querer | Nie chcę pracować w niedziele. | *Querer* w formie *eu* to *quero*.
p2 | Os alunos precisam ___ estudar mais. | de | precisar… | Uczniowie muszą więcej się uczyć. | Po *precisar* stoi *de*.
p2 | A minha avó não ___ comer sal. | pode | poder | Moja babcia nie może jeść soli. | *Poder* w formie *ele / ela* to *pode*.
p2 | Vocês ___ onde fica o museu? | sabem | saber | Wiecie, gdzie jest muzeum? | *Saber* w formie *eles / elas / vocês* to *sabem*.
p2 | Eu gosto muito ___ teu irmão. | do | de + o | Bardzo lubię twojego brata. | *Gostar de + o = gosto do*.
p2 | Queremos ___ dois bilhetes para o Porto. | comprar | bezokolicznik od „compro” | Chcemy kupić dwa bilety do Porto. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
p2 | Tu ___ a que horas começa? | sabes | saber | Wiesz, o której się zaczyna? | *Saber* w formie *tu* to *sabes*.
p2 | O meu filho não ___ ir à escola. | quer | querer | Mój syn nie chce iść do szkoły. | *Querer* w formie *ele / ela* to *quer*.
p2 | Nós ___ almoçar neste restaurante. | podemos | poder | Możemy zjeść obiad w tej restauracji. | *Poder* w formie *nós* to *podemos*.
p2 | Não gosto ___ comida deste restaurante. | da | de + a | Nie smakuje mi jedzenie w tej restauracji. | *Gostar de + a = gosto da*.
p2 | Eles têm ___ trabalhar até tarde. | de | ter… | Oni muszą pracować do późna. | „Musieć” to *ter de* + bezokolicznik.
p2 | Posso ___ o teu telefone? | usar | bezokolicznik od „uso” | Czy mogę skorzystać z twojego telefonu? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku.
p2 | A Marta ___ estudar em Portugal. | quer | querer | Marta chce studiować w Portugalii. | *Querer* w formie *ele / ela* to *quer*.
p2 | Eu ___ o nome desta rua. | sei | saber | Znam nazwę tej ulicy. | *Saber* w formie *eu* to *sei*.
p2 | Precisas ___ descansar um pouco. | de | precisar… | Musisz trochę odpocząć. | Po *precisar* stoi *de*.
p2 | Vocês gostam ___ comer fora? | de | gostar… | Lubicie jeść na mieście? | Po *gostar* zawsze stoi *de*.
p2 | Eu não ___ esperar mais tempo. | posso | poder | Nie mogę dłużej czekać. | *Poder* w formie *eu* to *posso*.
u3 | ele não pode vir | On nie może przyjść. | *Poder* w formie *ele / ela* to *pode*. | posso
u3 | eu não sei a resposta | Nie znam odpowiedzi. | *Saber* w formie *eu* to *sei*. | sabemos
u3 | quero beber um sumo | Chcę wypić sok. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | bebo
u3 | ele quer comprar uma casa | On chce kupić dom. | *Querer* w formie *ele / ela* to *quer*. | queres
u3 | vocês podem falar mais devagar? | Możecie mówić wolniej? | *Poder* w formie *eles / elas / vocês* to *podem*. | podes
u3 | eu não posso comer queijo | Nie mogę jeść sera. | *Poder* w formie *eu* to *posso*. | pode
u3 | tu sabes andar de bicicleta? | Umiesz jeździć na rowerze? | *Saber* w formie *tu* to *sabes*. | sei
u3 | a Ana tem de estudar hoje / hoje a Ana tem de estudar | Ana musi się dziś uczyć. | „Musieć” to *ter de* + bezokolicznik. | por
u3 | quero aprender a tocar piano | Chcę się nauczyć grać na pianinie. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | aprendo
u3 | nós não sabemos o caminho | Nie znamy drogi. | *Saber* w formie *nós* to *sabemos*. | sei
u3 | gostamos muito da tua casa | Bardzo podoba nam się twój dom. | *Gostar de + a = gosto da*. | do
u3 | podes abrir a janela, por favor? | Możesz otworzyć okno? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | abro
u3 | os meus filhos querem um gato | Moje dzieci chcą kota. | *Querer* w formie *eles / elas / vocês* to *querem*. | quero
u3 | eu preciso de comprar leite | Muszę kupić mleko. | Po *precisar* stoi *de*. | para
u3 | eles não podem ficar aqui / aqui eles não podem ficar / eles não podem aqui ficar | Oni nie mogą tu zostać. | *Poder* w formie *eles / elas / vocês* to *podem*. | posso
u3 | não gosto de acordar cedo | Nie lubię wcześnie wstawać. | Po *gostar* zawsze stoi *de*. | para
u3 | o Rui sabe falar alemão | Rui umie mówić po niemiecku. | *Saber* w formie *ele / ela* to *sabe*. | sabes
u3 | tens de tomar este remédio | Musisz brać to lekarstwo. | „Musieć” to *ter de* + bezokolicznik. | por
u3 | nós queremos ir à praia / à praia nós queremos ir | Chcemy iść na plażę. | *Querer* w formie *nós* to *queremos*. | quer
u3 | podemos pagar com cartão? | Czy możemy zapłacić kartą? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | pago
u3 | eu conheço bem esta cidade | Dobrze znam to miasto. | Osoby i miejsca znasz przez *conhecer*, a nie *saber*. | sei
u3 | tu não queres vir comigo? | Nie chcesz iść ze mną? | *Querer* w formie *tu* to *queres*. | quer
u3 | ela gosta de ler à noite / à noite ela gosta de ler | Ona lubi czytać wieczorem. | Po *gostar* zawsze stoi *de*. | para
u3 | o senhor pode repetir, por favor? | Czy może pan powtórzyć? | *Poder* w formie *ele / ela* to *pode*. | podemos
u3 | o Pedro não sabe cozinhar peixe | Pedro nie umie przyrządzać ryb. | *Saber* w formie *ele / ela* to *sabe*. | sabes
u3 | eu tenho de limpar a casa | Muszę posprzątać dom. | „Musieć” to *ter de* + bezokolicznik. | por
u3 | tu podes ajudar a tua irmã? | Możesz pomóc siostrze? | *Poder* w formie *tu* to *podes*. | posso
u3 | não conheces a minha mulher? | Nie znasz mojej żony? | Osoby i miejsca znasz przez *conhecer*, a nie *saber*. | sabes
u3 | eles gostam de jogar futebol | Oni lubią grać w piłkę nożną. | Po *gostar* zawsze stoi *de*. | para
u3 | nós temos de apanhar o comboio | Musimy zdążyć na pociąg. | „Musieć” to *ter de* + bezokolicznik. | por
u3 | ela quer visitar os avós | Ona chce odwiedzić dziadków. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | visito
u3 | eu não quero trabalhar ao domingo / ao domingo eu não quero trabalhar / eu não quero ao domingo trabalhar | Nie chcę pracować w niedziele. | *Querer* w formie *eu* to *quero*. | quer
u3 | os alunos precisam de estudar mais | Uczniowie muszą więcej się uczyć. | Po *precisar* stoi *de*. | para
u3 | a minha avó não pode comer sal | Moja babcia nie może jeść soli. | *Poder* w formie *ele / ela* to *pode*. | posso
u3 | vocês sabem onde fica o museu? | Wiecie, gdzie jest muzeum? | *Saber* w formie *eles / elas / vocês* to *sabem*. | sabemos
u3 | eu gosto muito do teu irmão | Bardzo lubię twojego brata. | *Gostar de + o = gosto do*. | da
u3 | queremos comprar dois bilhetes para o Porto | Chcemy kupić dwa bilety do Porto. | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | compro
u3 | tu sabes a que horas começa? | Wiesz, o której się zaczyna? | *Saber* w formie *tu* to *sabes*. | sabe
u3 | o meu filho não quer ir à escola / à escola o meu filho não quer ir | Mój syn nie chce iść do szkoły. | *Querer* w formie *ele / ela* to *quer*. | queremos
u3 | nós podemos almoçar neste restaurante / neste restaurante nós podemos almoçar | Możemy zjeść obiad w tej restauracji. | *Poder* w formie *nós* to *podemos*. | podem
u3 | não gosto da comida deste restaurante | Nie smakuje mi jedzenie w tej restauracji. | *Gostar de + a = gosto da*. | do
u3 | eles têm de trabalhar até tarde | Oni muszą pracować do późna. | „Musieć” to *ter de* + bezokolicznik. | por
u3 | posso usar o teu telefone? | Czy mogę skorzystać z twojego telefonu? | Po *querer*, *poder*, *saber*, *ter de* i *gostar de* drugi czasownik stoi w bezokoliczniku. | uso
u3 | a Marta quer estudar em Portugal / em Portugal a Marta quer estudar | Marta chce studiować w Portugalii. | *Querer* w formie *ele / ela* to *quer*. | queres
u3 | eu sei o nome desta rua | Znam nazwę tej ulicy. | *Saber* w formie *eu* to *sei*. | sabemos
u3 | precisas de descansar um pouco | Musisz trochę odpocząć. | Po *precisar* stoi *de*. | para
u3 | vocês gostam de comer fora? | Lubicie jeść na mieście? | Po *gostar* zawsze stoi *de*. | para
u3 | eu não posso esperar mais tempo | Nie mogę dłużej czekać. | *Poder* w formie *eu* to *posso*. | pode
@ teraz
w | Agora estou ___ ler. | a | de, para, em | Teraz czytam. | W Portugalii: *estar a* + bezokolicznik.
w | O que ___ a fazer? | estás | és, está a, fazes | Co robisz? | Odmieniasz tylko *estar*.
w | ___ a chover. | Está | É, Há, Estão | Pada deszcz. | O pogodzie mówi się w trzeciej osobie.
w | ___ o jornal todos os dias. | Leio | Estou a ler, Ler, Está a ler | Codziennie czytam gazetę. | Zwyczaj wyraża zwykły czas teraźniejszy.
w | Eles estão a ___. | dormir | dormem, dormindo, durmo | Oni śpią. | Po *estar a* stoi bezokolicznik. *Dormindo* to wersja brazylijska.
p | Nós ___ a jantar. | estamos | estar | Jemy właśnie kolację. | *Estar* w formie *nós* to *estamos*.
p | A Ana está a ___ uma carta. | escrever | pisać | Ana pisze list. | Drugi czasownik zostaje w bezokoliczniku.
p | Eu ___ a cozinhar. | estou | estar | Właśnie gotuję. | *Estar* w formie *eu* to *estou*.
u | as crianças estão a brincar no jardim | Dzieci bawią się w ogrodzie. | *Estão a* + bezokolicznik.
u | não estou a trabalhar hoje / hoje não estou a trabalhar | Nie pracuję dzisiaj. | *Não* stoi przed *estar*.
w1 | Estou ___ estudar. | a | de, para, em | Właśnie się uczę. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Está ___ nevar. | a | de, para, em | Pada śnieg. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Estás a ___? | ouvir | ouvindo, ouço, ouve | Słyszysz mnie? | Po *estar a* stoi bezokolicznik. *Ouvindo* w tym miejscu to wersja brazylijska.
w1 | Estou a ___. | falar | falando, falo, fala | Właśnie mówię. | Po *estar a* stoi bezokolicznik. *Falando* w tym miejscu to wersja brazylijska.
w1 | Estamos ___ chegar. | a | de, para, em | Właśnie dojeżdżamy. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Estás ___ brincar? | a | de, para, em | Żartujesz? | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Estou a ___. | cozinhar | cozinhando, cozinho, cozinha | Właśnie gotuję. | Po *estar a* stoi bezokolicznik. *Cozinhando* w tym miejscu to wersja brazylijska.
w1 | Tu ___ a comer a minha sopa! | estás | está, estou, estamos | Jesz moją zupę! | *Estar* w formie *tu* to *estás*.
w1 | Eu ___ a comer. | estou | estão, estás, estamos | Właśnie jem. | *Estar* w formie *eu* to *estou*.
w1 | Tu ___ a dormir? | estás | estão, estamos, estou | Śpisz? | *Estar* w formie *tu* to *estás*.
w1 | Ela ___ a ler. | está | estão, estás, estamos | Ona czyta. | *Estar* w formie *ele / ela* to *está*.
w1 | Nós ___ a trabalhar. | estamos | estás, estão, estou | Właśnie pracujemy. | *Estar* w formie *nós* to *estamos*.
w1 | Eles ___ a cantar. | estão | está, estou, estamos | Oni śpiewają. | *Estar* w formie *eles / elas / vocês* to *estão*.
w1 | O bebé está a ___. | chorar | chorando, choro, chora | Dzidziuś płacze. | Po *estar a* stoi bezokolicznik. *Chorando* w tym miejscu to wersja brazylijska.
w1 | Vocês ___ a jantar? | estão | está, estou, estamos | Jecie właśnie kolację? | *Estar* w formie *eles / elas / vocês* to *estão*.
w1 | O gato está ___ beber. | a | de, para, em | Kot pije. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | O Rui ___ a correr. | está | estão, estamos, estás | Rui biegnie. | *Estar* w formie *ele / ela* to *está*.
w1 | Eu não ___ a chorar. | estou | estão, estás, está | Nie płaczę. | *Estar* w formie *eu* to *estou*.
w1 | A água está a ___. | ferver | fervendo, fervo, ferve | Woda się gotuje. | Po *estar a* stoi bezokolicznik. *Fervendo* w tym miejscu to wersja brazylijska.
w1 | Eles estão a ___. | nadar | nadando, nado, nada | Oni pływają. | Po *estar a* stoi bezokolicznik. *Nadando* w tym miejscu to wersja brazylijska.
w1 | Quem ___ a cantar? | está | estão, estamos, estou | Kto śpiewa? | *Estar* w formie *ele / ela* to *está*.
w1 | Quem está ___ falar? | a | de, para, em | Kto mówi? | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Onde ___ a trabalhar? | estás | está, estão, estamos | Gdzie teraz pracujesz? | *Estar* w formie *tu* to *estás*.
w1 | O que estás a ___? | ler | lendo, leio, lê | Co czytasz? | Po *estar a* stoi bezokolicznik. *Lendo* w tym miejscu to wersja brazylijska.
w1 | O que estão ___ fazer? | a | de, para, em | Co oni robią? | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | A minha mãe ___ a cozinhar. | está | estamos, estás, estou | Moja mama gotuje. | *Estar* w formie *ele / ela* to *está*.
w1 | Nós estamos a ___ um filme. | ver | vendo, vejo, vê | Oglądamy film. | Po *estar a* stoi bezokolicznik. *Vendo* w tym miejscu to wersja brazylijska.
w1 | O Pedro está a ___ o carro. | lavar | lavando, lavo, lava | Pedro myje samochód. | Po *estar a* stoi bezokolicznik. *Lavando* w tym miejscu to wersja brazylijska.
w1 | Eu estou ___ aprender português. | a | de, para, em | Uczę się portugalskiego. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | As meninas ___ a dançar na sala. | estão | está, estás, estou | Dziewczynki tańczą w salonie. | *Estar* w formie *eles / elas / vocês* to *estão*.
w1 | Tu ___ a usar o meu computador? | estás | estou, estão, estamos | Używasz mojego komputera? | *Estar* w formie *tu* to *estás*.
w1 | O avô está ___ dormir no sofá. | a | de, para, em | Dziadek śpi na kanapie. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Estamos a ___ pelo autocarro. | esperar | esperando, espero, espera | Czekamy na autobus. | Po *estar a* stoi bezokolicznik. *Esperando* w tym miejscu to wersja brazylijska.
w1 | A Ana ___ a falar ao telefone. | está | estás, estamos, estou | Ana rozmawia przez telefon. | *Estar* w formie *ele / ela* to *está*.
w1 | Eles não ___ a ouvir o professor. | estão | estamos, está, estou | Oni nie słuchają nauczyciela. | *Estar* w formie *eles / elas / vocês* to *estão*.
w1 | Eu estou a ___ uma mensagem. | escrever | escrevendo, escrevo, escreve | Piszę wiadomość. | Po *estar a* stoi bezokolicznik. *Escrevendo* w tym miejscu to wersja brazylijska.
w1 | O comboio está ___ partir agora. | a | de, para, em | Pociąg właśnie odjeżdża. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Vocês ___ a gostar do filme? | estão | estamos, estás, está | Podoba wam się film? | *Estar* w formie *eles / elas / vocês* to *estão*.
w1 | A Rita está a ___ o casaco. | vestir | vestindo, visto, veste | Rita zakłada kurtkę. | Po *estar a* stoi bezokolicznik. *Vestindo* w tym miejscu to wersja brazylijska.
w1 | Nós ___ a almoçar num restaurante. | estamos | estás, estou, está | Jemy właśnie obiad w restauracji. | *Estar* w formie *nós* to *estamos*.
w1 | O meu irmão está ___ estudar medicina. | a | de, para, em | Mój brat studiuje medycynę. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Porque ___ a rir? | estás | estão, estamos, está | Dlaczego się śmiejesz? | *Estar* w formie *tu* to *estás*.
w1 | As crianças estão a ___ gelado. | comer | comendo, como, come | Dzieci jedzą lody. | Po *estar a* stoi bezokolicznik. *Comendo* w tym miejscu to wersja brazylijska.
w1 | O João ___ a tocar guitarra. | está | estás, estou, estamos | João gra na gitarze. | *Estar* w formie *ele / ela* to *está*.
w1 | Estou ___ procurar as minhas chaves. | a | de, para, em | Szukam moich kluczy. | W Portugalii mówi się *estar a* + bezokolicznik.
w1 | Tu estás a ___ o meu café. | beber | bebendo, bebo, bebe | Pijesz moją kawę. | Po *estar a* stoi bezokolicznik. *Bebendo* w tym miejscu to wersja brazylijska.
p2 | Estou ___ estudar. | a | tu jedna litera | Właśnie się uczę. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Está ___ nevar. | a | tu jedna litera | Pada śnieg. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Estás a ___? | ouvir | bezokolicznik od „ouço” | Słyszysz mnie? | Po *estar a* stoi bezokolicznik. *Ouvindo* w tym miejscu to wersja brazylijska.
p2 | Estou a ___. | falar | bezokolicznik od „falo” | Właśnie mówię. | Po *estar a* stoi bezokolicznik. *Falando* w tym miejscu to wersja brazylijska.
p2 | Estamos ___ chegar. | a | tu jedna litera | Właśnie dojeżdżamy. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Estás ___ brincar? | a | tu jedna litera | Żartujesz? | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Estou a ___. | cozinhar | bezokolicznik od „cozinho” | Właśnie gotuję. | Po *estar a* stoi bezokolicznik. *Cozinhando* w tym miejscu to wersja brazylijska.
p2 | Tu ___ a comer a minha sopa! | estás | estar | Jesz moją zupę! | *Estar* w formie *tu* to *estás*.
p2 | Eu ___ a comer. | estou | estar | Właśnie jem. | *Estar* w formie *eu* to *estou*.
p2 | Tu ___ a dormir? | estás | estar | Śpisz? | *Estar* w formie *tu* to *estás*.
p2 | Ela ___ a ler. | está | estar | Ona czyta. | *Estar* w formie *ele / ela* to *está*.
p2 | Nós ___ a trabalhar. | estamos | estar | Właśnie pracujemy. | *Estar* w formie *nós* to *estamos*.
p2 | Eles ___ a cantar. | estão | estar | Oni śpiewają. | *Estar* w formie *eles / elas / vocês* to *estão*.
p2 | O bebé está a ___. | chorar | bezokolicznik od „choro” | Dzidziuś płacze. | Po *estar a* stoi bezokolicznik. *Chorando* w tym miejscu to wersja brazylijska.
p2 | Vocês ___ a jantar? | estão | estar | Jecie właśnie kolację? | *Estar* w formie *eles / elas / vocês* to *estão*.
p2 | O gato está ___ beber. | a | tu jedna litera | Kot pije. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | O Rui ___ a correr. | está | estar | Rui biegnie. | *Estar* w formie *ele / ela* to *está*.
p2 | Eu não ___ a chorar. | estou | estar | Nie płaczę. | *Estar* w formie *eu* to *estou*.
p2 | A água está a ___. | ferver | bezokolicznik od „fervo” | Woda się gotuje. | Po *estar a* stoi bezokolicznik. *Fervendo* w tym miejscu to wersja brazylijska.
p2 | Eles estão a ___. | nadar | bezokolicznik od „nado” | Oni pływają. | Po *estar a* stoi bezokolicznik. *Nadando* w tym miejscu to wersja brazylijska.
p2 | Quem ___ a cantar? | está | estar | Kto śpiewa? | *Estar* w formie *ele / ela* to *está*.
p2 | Quem está ___ falar? | a | tu jedna litera | Kto mówi? | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | O professor está ___ explicar a lição. | a | tu jedna litera | Nauczyciel objaśnia lekcję. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Os meus pais ___ a jantar fora. | estão | estar | Moi rodzice jedzą kolację na mieście. | *Estar* w formie *eles / elas / vocês* to *estão*.
p2 | O que é que ___ a cozinhar? | estás | estar | Co gotujesz? | *Estar* w formie *tu* to *estás*.
p2 | A Marta está a ___ um bolo. | fazer | bezokolicznik od „faço” | Marta robi ciasto. | Po *estar a* stoi bezokolicznik. *Fazendo* w tym miejscu to wersja brazylijska.
p2 | Hoje não ___ a chover em Lisboa. | está | estar | Dziś w Lizbonie nie pada. | *Estar* w formie *ele / ela* to *está*.
p2 | Vocês estão ___ falar muito alto. | a | tu jedna litera | Mówicie bardzo głośno. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | O cão está a ___ no parque. | correr | bezokolicznik od „corro” | Pies biega w parku. | Po *estar a* stoi bezokolicznik. *Correndo* w tym miejscu to wersja brazylijska.
p2 | Nós ___ a pensar em ti. | estamos | estar | Myślimy o tobie. | *Estar* w formie *nós* to *estamos*.
p2 | O elevador está ___ subir. | a | tu jedna litera | Winda jedzie do góry. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Eu ___ a ouvir música portuguesa. | estou | estar | Słucham portugalskiej muzyki. | *Estar* w formie *eu* to *estou*.
p2 | Eles estão a ___ às cartas. | jogar | bezokolicznik od „jogo” | Oni grają w karty. | Po *estar a* stoi bezokolicznik. *Jogando* w tym miejscu to wersja brazylijska.
p2 | O Tiago ___ a pagar a conta. | está | estar | Tiago płaci rachunek. | *Estar* w formie *ele / ela* to *está*.
p2 | A minha filha está a ___ a ler. | aprender | bezokolicznik od „aprendo” | Moja córka uczy się czytać. | Po *estar a* stoi bezokolicznik. *Aprendendo* w tym miejscu to wersja brazylijska.
p2 | Os vizinhos estão ___ vender a casa. | a | tu jedna litera | Sąsiedzi sprzedają dom. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | Nós estamos ___ preparar a festa. | a | tu jedna litera | Przygotowujemy przyjęcie. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | A loja ___ a fechar. | está | estar | Sklep się zamyka. | *Estar* w formie *ele / ela* to *está*.
p2 | Estou a ___ o meu pai. | ajudar | bezokolicznik od „ajudo” | Pomagam tacie. | Po *estar a* stoi bezokolicznik. *Ajudando* w tym miejscu to wersja brazylijska.
p2 | Os alunos ___ a fazer um exame. | estão | estar | Uczniowie piszą egzamin. | *Estar* w formie *eles / elas / vocês* to *estão*.
p2 | O sol está ___ brilhar hoje. | a | tu jedna litera | Dziś świeci słońce. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | A Sara está a ___ fruta no mercado. | comprar | bezokolicznik od „compro” | Sara kupuje owoce na targu. | Po *estar a* stoi bezokolicznik. *Comprando* w tym miejscu to wersja brazylijska.
p2 | Eu ___ a tomar o pequeno-almoço. | estou | estar | Jem śniadanie. | *Estar* w formie *eu* to *estou*.
p2 | O médico está ___ falar com o Rui. | a | tu jedna litera | Lekarz rozmawia z Ruim. | W Portugalii mówi się *estar a* + bezokolicznik.
p2 | O que é que vocês ___ a beber? | estão | estar | Co pijecie? | *Estar* w formie *eles / elas / vocês* to *estão*.
p2 | Nós estamos a ___ as janelas. | abrir | bezokolicznik od „abro” | Otwieramy okna. | Po *estar a* stoi bezokolicznik. *Abrindo* w tym miejscu to wersja brazylijska.
u3 | onde estás a trabalhar? | Gdzie teraz pracujesz? | *Estar* w formie *tu* to *estás*. | está
u3 | o que estás a ler? | Co czytasz? | Po *estar a* stoi bezokolicznik. *Lendo* w tym miejscu to wersja brazylijska. | lendo
u3 | o que estão a fazer? | Co oni robią? | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | a minha mãe está a cozinhar | Moja mama gotuje. | *Estar* w formie *ele / ela* to *está*. | estamos
u3 | nós estamos a ver um filme | Oglądamy film. | Po *estar a* stoi bezokolicznik. *Vendo* w tym miejscu to wersja brazylijska. | vendo
u3 | o Pedro está a lavar o carro | Pedro myje samochód. | Po *estar a* stoi bezokolicznik. *Lavando* w tym miejscu to wersja brazylijska. | lavando
u3 | eu estou a aprender português | Uczę się portugalskiego. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | as meninas estão a dançar na sala / na sala as meninas estão a dançar | Dziewczynki tańczą w salonie. | *Estar* w formie *eles / elas / vocês* to *estão*. | está
u3 | tu estás a usar o meu computador? | Używasz mojego komputera? | *Estar* w formie *tu* to *estás*. | estou
u3 | o avô está a dormir no sofá / no sofá o avô está a dormir | Dziadek śpi na kanapie. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | estamos a esperar pelo autocarro | Czekamy na autobus. | Po *estar a* stoi bezokolicznik. *Esperando* w tym miejscu to wersja brazylijska. | esperando
u3 | a Ana está a falar ao telefone / ao telefone a Ana está a falar | Ana rozmawia przez telefon. | *Estar* w formie *ele / ela* to *está*. | estás
u3 | eles não estão a ouvir o professor | Oni nie słuchają nauczyciela. | *Estar* w formie *eles / elas / vocês* to *estão*. | estamos
u3 | eu estou a escrever uma mensagem | Piszę wiadomość. | Po *estar a* stoi bezokolicznik. *Escrevendo* w tym miejscu to wersja brazylijska. | escrevendo
u3 | o comboio está a partir agora / agora o comboio está a partir | Pociąg właśnie odjeżdża. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | vocês estão a gostar do filme? | Podoba wam się film? | *Estar* w formie *eles / elas / vocês* to *estão*. | estamos
u3 | a Rita está a vestir o casaco | Rita zakłada kurtkę. | Po *estar a* stoi bezokolicznik. *Vestindo* w tym miejscu to wersja brazylijska. | vestindo
u3 | nós estamos a almoçar num restaurante / num restaurante nós estamos a almoçar | Jemy właśnie obiad w restauracji. | *Estar* w formie *nós* to *estamos*. | estás
u3 | o meu irmão está a estudar medicina | Mój brat studiuje medycynę. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | porque estás a rir? | Dlaczego się śmiejesz? | *Estar* w formie *tu* to *estás*. | estão
u3 | as crianças estão a comer gelado | Dzieci jedzą lody. | Po *estar a* stoi bezokolicznik. *Comendo* w tym miejscu to wersja brazylijska. | comendo
u3 | o João está a tocar guitarra | João gra na gitarze. | *Estar* w formie *ele / ela* to *está*. | estás
u3 | estou a procurar as minhas chaves | Szukam moich kluczy. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | tu estás a beber o meu café | Pijesz moją kawę. | Po *estar a* stoi bezokolicznik. *Bebendo* w tym miejscu to wersja brazylijska. | bebendo
u3 | o professor está a explicar a lição | Nauczyciel objaśnia lekcję. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | os meus pais estão a jantar fora | Moi rodzice jedzą kolację na mieście. | *Estar* w formie *eles / elas / vocês* to *estão*. | estás
u3 | o que é que estás a cozinhar? | Co gotujesz? | *Estar* w formie *tu* to *estás*. | estamos
u3 | a Marta está a fazer um bolo | Marta robi ciasto. | Po *estar a* stoi bezokolicznik. *Fazendo* w tym miejscu to wersja brazylijska. | fazendo
u3 | hoje não está a chover em Lisboa / não está a chover em Lisboa hoje / não está hoje a chover em Lisboa / em Lisboa hoje não está a chover | Dziś w Lizbonie nie pada. | *Estar* w formie *ele / ela* to *está*. | estou
u3 | vocês estão a falar muito alto | Mówicie bardzo głośno. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | o cão está a correr no parque / no parque o cão está a correr | Pies biega w parku. | Po *estar a* stoi bezokolicznik. *Correndo* w tym miejscu to wersja brazylijska. | correndo
u3 | nós estamos a pensar em ti / em ti nós estamos a pensar | Myślimy o tobie. | *Estar* w formie *nós* to *estamos*. | estou
u3 | o elevador está a subir | Winda jedzie do góry. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | eu estou a ouvir música portuguesa | Słucham portugalskiej muzyki. | *Estar* w formie *eu* to *estou*. | está
u3 | eles estão a jogar às cartas / às cartas eles estão a jogar | Oni grają w karty. | Po *estar a* stoi bezokolicznik. *Jogando* w tym miejscu to wersja brazylijska. | jogando
u3 | o Tiago está a pagar a conta | Tiago płaci rachunek. | *Estar* w formie *ele / ela* to *está*. | estamos
u3 | a minha filha está a aprender a ler | Moja córka uczy się czytać. | Po *estar a* stoi bezokolicznik. *Aprendendo* w tym miejscu to wersja brazylijska. | aprendendo
u3 | os vizinhos estão a vender a casa | Sąsiedzi sprzedają dom. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | nós estamos a preparar a festa | Przygotowujemy przyjęcie. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | a loja está a fechar | Sklep się zamyka. | *Estar* w formie *ele / ela* to *está*. | estão
u3 | estou a ajudar o meu pai | Pomagam tacie. | Po *estar a* stoi bezokolicznik. *Ajudando* w tym miejscu to wersja brazylijska. | ajudando
u3 | os alunos estão a fazer um exame | Uczniowie piszą egzamin. | *Estar* w formie *eles / elas / vocês* to *estão*. | estou
u3 | o sol está a brilhar hoje / hoje o sol está a brilhar | Dziś świeci słońce. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | a Sara está a comprar fruta no mercado / no mercado a Sara está a comprar fruta | Sara kupuje owoce na targu. | Po *estar a* stoi bezokolicznik. *Comprando* w tym miejscu to wersja brazylijska. | comprando
u3 | eu estou a tomar o pequeno-almoço | Jem śniadanie. | *Estar* w formie *eu* to *estou*. | estão
u3 | o médico está a falar com o Rui | Lekarz rozmawia z Ruim. | W Portugalii mówi się *estar a* + bezokolicznik. | para
u3 | o que é que vocês estão a beber? | Co pijecie? | *Estar* w formie *eles / elas / vocês* to *estão*. | estamos
u3 | nós estamos a abrir as janelas | Otwieramy okna. | Po *estar a* stoi bezokolicznik. *Abrindo* w tym miejscu to wersja brazylijska. | abrindo
@ przyszlosc
w | Eu ___ comprar pão. | vou | vou a, vai, ir | Kupię chleb. | *Ir* + bezokolicznik, bez przyimka.
w | O que ___ fazer amanhã? | vais | vais a, és, fazes | Co będziesz jutro robić? | *Ir* w formie *tu* to *vais*.
w | Amanhã ___ a Lisboa. | vou | vou ir, ir, vai ir | Jutro pojadę do Lizbony. | Nie mówi się *vou ir*, wystarczy *vou*.
w | Vai ___. | chover | chove, a chover, choveu | Będzie padać. | Po *ir* stoi bezokolicznik.
p | Nós não ___ sair hoje. | vamos | ir | Nie wyjdziemy dzisiaj. | *Ir* w formie *nós* to *vamos*.
p | Eles ___ visitar o castelo. | vão | ir | Oni zwiedzą zamek. | *Ir* w formie *eles* to *vão*.
p | Depois de ___ vou ao médico. | amanhã | jutro | Pojutrze idę do lekarza. | „Pojutrze” to *depois de amanhã*.
p | A Ana vai ___ um bolo. | fazer | zrobić | Ana zrobi ciasto. | Drugi czasownik zostaje w bezokoliczniku.
u | vou estudar português hoje à noite / hoje à noite vou estudar português | Dziś wieczorem będę się uczyć portugalskiego. | *Hoje à noite* może stać na końcu albo na początku.
u | no próximo ano vamos viajar / vamos viajar no próximo ano | W przyszłym roku będziemy podróżować. | *Vamos* + bezokolicznik.
w1 | Eu ___ comer. | vou | vamos, vais, vai | Będę jeść. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | Tu ___ dormir? | vais | vão, vou, vai | Idziesz spać? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
w1 | Ela ___ cantar. | vai | vais, vamos, vão | Ona zaśpiewa. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Nós ___ jantar. | vamos | vai, vão, vou | Zjemy kolację. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
w1 | Eles ___ ganhar. | vão | vais, vou, vamos | Oni wygrają. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
w1 | Vai ___. | nevar | nevo, neva, a nevar | Będzie padać śnieg. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Vocês ___ esperar? | vão | vai, vou, vamos | Poczekacie? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
w1 | Vamos ___? | dançar | danço, dança, a dançar | Zatańczymy? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Tu ___ gostar. | vais | vai, vamos, vou | Spodoba ci się. | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
w1 | Vamos ___ fruta. | comprar | compro, compra, a comprar | Kupimy owoce. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Amanhã ___ chover. | vai | vão, vou, vamos | Jutro będzie padać. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Quem ___ cozinhar? | vai | vou, vão, vamos | Kto będzie gotował? | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Vou ___ um livro. | ler | leio, lê, a ler | Przeczytam książkę. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Eu não ___ chorar. | vou | vamos, vão, vais | Nie będę płakać. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | Vais ___ a conta? | pagar | pago, paga, a pagar | Zapłacisz rachunek? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | O Rui ___ chegar tarde. | vai | vais, vão, vamos | Rui przyjdzie późno. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Eu ___ ficar em casa. | vou | vais, vai, vão | Zostanę w domu. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | Vão ___ uma loja. | abrir | abro, abre, a abrir | Oni otworzą sklep. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | O bebé ___ dormir. | vai | vamos, vou, vais | Dzidziuś będzie spał. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Vou ___ à Ana. | telefonar | telefono, telefona, a telefonar | Zadzwonię do Any. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Nós ___ esperar aqui. | vamos | vão, vais, vou | Poczekamy tutaj. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
w1 | O que vais ___? | beber | bebo, bebe, a beber | Co będziesz pić? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Tu ___ trabalhar amanhã? | vais | vão, vamos, vou | Będziesz jutro pracować? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
w1 | Hoje ___ cozinhar peixe. | vou | vais, vão, vamos | Dziś ugotuję rybę. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | A Marta ___ estudar medicina. | vai | vamos, vão, vais | Marta będzie studiować medycynę. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Vou ___ a minha avó no domingo. | visitar | visito, visita, a visitar | W niedzielę odwiedzę babcię. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Os meus pais ___ vender o carro. | vão | vamos, vai, vais | Moi rodzice sprzedadzą samochód. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
w1 | Nós vamos ___ a nadar. | aprender | aprendo, aprende, a aprender | Nauczymy się pływać. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Amanhã ___ acordar cedo. | vamos | vão, vai, vais | Jutro wstaniemy wcześnie. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
w1 | O filme ___ começar agora. | vai | vão, vais, vamos | Film zaraz się zacznie. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | Vocês vão ___ de avião? | viajar | viajo, viaja, a viajar | Polecicie samolotem? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Eu ___ fazer uma sopa. | vou | vai, vão, vais | Zrobię zupę. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | Tu não ___ acreditar. | vais | vão, vai, vou | Nie uwierzysz. | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
w1 | O Pedro vai ___ a bicicleta. | vender | vendo, vende, a vender | Pedro sprzeda rower. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Eles ___ morar em Coimbra. | vão | vais, vou, vamos | Oni zamieszkają w Coimbrze. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
w1 | Vou ___ uma carta ao João. | escrever | escrevo, escreve, a escrever | Napiszę list do João. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | A loja ___ fechar às sete. | vai | vais, vou, vão | Sklep zamknie się o siódmej. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
w1 | O que é que ___ fazer hoje? | vamos | vou, vais, vai | Co będziemy dziś robić? | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
w1 | Para a semana ___ ter férias. | vou | vamos, vai, vão | W przyszłym tygodniu będę mieć urlop. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | As crianças vão ___ no jardim. | brincar | brinco, brinca, a brincar | Dzieci będą się bawić w ogrodzie. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Eu não ___ comprar este casaco. | vou | vão, vamos, vai | Nie kupię tej kurtki. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
w1 | Tu ___ precisar de um guarda-chuva. | vais | vai, vou, vão | Będziesz potrzebować parasola. | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
w1 | A Ana vai ___ depois de amanhã. | partir | parto, parte, a partir | Ana wyjedzie pojutrze. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
w1 | Nós ___ visitar Lisboa em maio. | vamos | vou, vão, vai | Zwiedzimy w maju Lizbonę. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
w1 | Vocês ___ ver o jogo hoje? | vão | vamos, vais, vai | Obejrzycie dziś mecz? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
w1 | O comboio ___ chegar às onze. | vai | vou, vão, vamos | Pociąg przyjedzie o jedenastej. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Eu ___ comer. | vou | ir | Będę jeść. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
p2 | Tu ___ dormir? | vais | ir | Idziesz spać? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
p2 | Ela ___ cantar. | vai | ir | Ona zaśpiewa. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Nós ___ jantar. | vamos | ir | Zjemy kolację. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
p2 | Eles ___ ganhar. | vão | ir | Oni wygrają. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Vai ___. | nevar | bezokolicznik od „nevo” | Będzie padać śnieg. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Vocês ___ esperar? | vão | ir | Poczekacie? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Vamos ___? | dançar | bezokolicznik od „danço” | Zatańczymy? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Tu ___ gostar. | vais | ir | Spodoba ci się. | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
p2 | Vamos ___ fruta. | comprar | bezokolicznik od „compro” | Kupimy owoce. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Amanhã ___ chover. | vai | ir | Jutro będzie padać. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Quem ___ cozinhar? | vai | ir | Kto będzie gotował? | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Vou ___ um livro. | ler | bezokolicznik od „leio” | Przeczytam książkę. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Eu não ___ chorar. | vou | ir | Nie będę płakać. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
p2 | Vais ___ a conta? | pagar | bezokolicznik od „pago” | Zapłacisz rachunek? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | O Rui ___ chegar tarde. | vai | ir | Rui przyjdzie późno. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Eu ___ ficar em casa. | vou | ir | Zostanę w domu. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
p2 | Vão ___ uma loja. | abrir | bezokolicznik od „abro” | Oni otworzą sklep. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | O bebé ___ dormir. | vai | ir | Dzidziuś będzie spał. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Vou ___ à Ana. | telefonar | bezokolicznik od „telefono” | Zadzwonię do Any. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Nós ___ esperar aqui. | vamos | ir | Poczekamy tutaj. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
p2 | O que vais ___? | beber | bezokolicznik od „bebo” | Co będziesz pić? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Vamos ___ um café depois do almoço. | tomar | bezokolicznik od „tomo” | Wypijemy kawę po obiedzie. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Os vizinhos ___ mudar de casa. | vão | ir | Sąsiedzi się przeprowadzą. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Tu ___ ajudar a tua mãe? | vais | ir | Pomożesz mamie? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
p2 | O meu irmão vai ___ em Portugal. | trabalhar | bezokolicznik od „trabalho” | Mój brat będzie pracował w Portugalii. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | No verão nós ___ nadar no mar. | vamos | ir | Latem będziemy pływać w morzu. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
p2 | Eu ___ aprender português este ano. | vou | ir | W tym roku nauczę się portugalskiego. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
p2 | Vocês ___ gostar muito do Porto. | vão | ir | Bardzo wam się spodoba Porto. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | O tempo ___ ficar melhor. | vai | ir | Pogoda się poprawi. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | A que horas ___ almoçar? | vais | ir | O której będziesz jeść obiad? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
p2 | Eles vão ___ a casa no sábado. | limpar | bezokolicznik od „limpo” | Oni posprzątają dom w sobotę. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Nós não ___ pagar em dinheiro. | vamos | ir | Nie zapłacimy gotówką. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
p2 | A Eva ___ cantar na festa. | vai | ir | Eva zaśpiewa na przyjęciu. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Eu vou ___ o carro à tarde. | lavar | bezokolicznik od „lavo” | Po południu umyję samochód. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | Os alunos ___ ter exame na sexta-feira. | vão | ir | Uczniowie będą mieli w piątek egzamin. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Quando ___ voltar para a Polónia? | vais | ir | Kiedy wrócisz do Polski? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik.
p2 | O avô ___ fazer oitenta anos. | vai | ir | Dziadek skończy osiemdziesiąt lat. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Tu e o Rui ___ jogar ténis? | vão | ir | Ty i Rui zagracie w tenisa? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Eu ___ dar uma prenda à Sara. | vou | ir | Dam Sarze prezent. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik.
p2 | Nós vamos ___ com os teus pais. | jantar | bezokolicznik od „janto” | Zjemy kolację z twoimi rodzicami. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka.
p2 | As lojas ___ estar fechadas amanhã. | vão | ir | Sklepy będą jutro zamknięte. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Eu e a Inês ___ procurar um apartamento. | vamos | ir | Ja i Inês poszukamy mieszkania. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik.
p2 | O médico ___ falar contigo depois. | vai | ir | Lekarz porozmawia z tobą później. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik.
p2 | Vocês ___ convidar os vizinhos? | vão | ir | Zaprosicie sąsiadów? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
p2 | Eles ___ passar o Natal em Braga. | vão | ir | Oni spędzą święta w Bradze. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik.
u3 | tu vais trabalhar amanhã? / amanhã tu vais trabalhar? / tu vais amanhã trabalhar? | Będziesz jutro pracować? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik. | vão
u3 | hoje vou cozinhar peixe / vou cozinhar peixe hoje / vou hoje cozinhar peixe | Dziś ugotuję rybę. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik. | vais
u3 | a Marta vai estudar medicina | Marta będzie studiować medycynę. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vamos
u3 | vou visitar a minha avó no domingo / no domingo vou visitar a minha avó | W niedzielę odwiedzę babcię. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | visito
u3 | os meus pais vão vender o carro | Moi rodzice sprzedadzą samochód. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vamos
u3 | nós vamos aprender a nadar | Nauczymy się pływać. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | aprendo
u3 | amanhã vamos acordar cedo / vamos acordar cedo amanhã / vamos amanhã acordar cedo | Jutro wstaniemy wcześnie. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik. | vão
u3 | o filme vai começar agora / agora o filme vai começar / o filme vai agora começar | Film zaraz się zacznie. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vão
u3 | vocês vão viajar de avião? | Polecicie samolotem? | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | viajo
u3 | eu vou fazer uma sopa | Zrobię zupę. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik. | vai
u3 | tu não vais acreditar | Nie uwierzysz. | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik. | vão
u3 | o Pedro vai vender a bicicleta | Pedro sprzeda rower. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | vendo
u3 | eles vão morar em Coimbra / em Coimbra eles vão morar | Oni zamieszkają w Coimbrze. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vais
u3 | vou escrever uma carta ao João / ao João vou escrever uma carta | Napiszę list do João. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | escrevo
u3 | a loja vai fechar às sete / às sete a loja vai fechar | Sklep zamknie się o siódmej. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vais
u3 | o que é que vamos fazer hoje? / hoje o que é que vamos fazer? / o que é que vamos hoje fazer? | Co będziemy dziś robić? | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik. | vou
u3 | para a semana vou ter férias / vou ter férias para a semana / vou para a semana ter férias | W przyszłym tygodniu będę mieć urlop. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik. | vamos
u3 | as crianças vão brincar no jardim / no jardim as crianças vão brincar | Dzieci będą się bawić w ogrodzie. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | brinco
u3 | eu não vou comprar este casaco | Nie kupię tej kurtki. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik. | vão
u3 | tu vais precisar de um guarda-chuva | Będziesz potrzebować parasola. | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik. | vai
u3 | a Ana vai partir depois de amanhã / depois de amanhã a Ana vai partir | Ana wyjedzie pojutrze. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | parto
u3 | nós vamos visitar Lisboa em maio / em maio nós vamos visitar Lisboa | Zwiedzimy w maju Lizbonę. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik. | vou
u3 | vocês vão ver o jogo hoje? / hoje vocês vão ver o jogo? / vocês vão hoje ver o jogo? | Obejrzycie dziś mecz? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vamos
u3 | o comboio vai chegar às onze / às onze o comboio vai chegar | Pociąg przyjedzie o jedenastej. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vou
u3 | vamos tomar um café depois do almoço / depois do almoço vamos tomar um café | Wypijemy kawę po obiedzie. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | tomo
u3 | os vizinhos vão mudar de casa | Sąsiedzi się przeprowadzą. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vou
u3 | tu vais ajudar a tua mãe? | Pomożesz mamie? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik. | vai
u3 | o meu irmão vai trabalhar em Portugal / em Portugal o meu irmão vai trabalhar | Mój brat będzie pracował w Portugalii. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | trabalho
u3 | no verão nós vamos nadar no mar / nós vamos nadar no mar no verão / nós vamos no verão nadar no mar / no mar no verão nós vamos nadar | Latem będziemy pływać w morzu. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik. | vais
u3 | eu vou aprender português este ano / este ano eu vou aprender português / eu vou este ano aprender português | W tym roku nauczę się portugalskiego. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik. | vão
u3 | vocês vão gostar muito do Porto | Bardzo wam się spodoba Porto. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vamos
u3 | o tempo vai ficar melhor | Pogoda się poprawi. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vamos
u3 | a que horas vais almoçar? | O której będziesz jeść obiad? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik. | vamos
u3 | eles vão limpar a casa no sábado / no sábado eles vão limpar a casa | Oni posprzątają dom w sobotę. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | limpo
u3 | nós não vamos pagar em dinheiro / em dinheiro nós não vamos pagar | Nie zapłacimy gotówką. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik. | vou
u3 | a Eva vai cantar na festa / na festa a Eva vai cantar | Eva zaśpiewa na przyjęciu. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vamos
u3 | eu vou lavar o carro à tarde / à tarde eu vou lavar o carro | Po południu umyję samochód. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | lavo
u3 | os alunos vão ter exame na sexta-feira / na sexta-feira os alunos vão ter exame / os alunos vão na sexta-feira ter exame | Uczniowie będą mieli w piątek egzamin. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vais
u3 | quando vais voltar para a Polónia? | Kiedy wrócisz do Polski? | *Ir* w formie *tu* to *vais*. Dalej stoi bezokolicznik. | vou
u3 | o avô vai fazer oitenta anos | Dziadek skończy osiemdziesiąt lat. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vamos
u3 | tu e o Rui vão jogar ténis? | Ty i Rui zagracie w tenisa? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vamos
u3 | eu vou dar uma prenda à Sara / à Sara eu vou dar uma prenda | Dam Sarze prezent. | *Ir* w formie *eu* to *vou*. Dalej stoi bezokolicznik. | vai
u3 | nós vamos jantar com os teus pais | Zjemy kolację z twoimi rodzicami. | Po odmienionym *ir* drugi czasownik stoi w bezokoliczniku, bez przyimka. | janto
u3 | as lojas vão estar fechadas amanhã / amanhã as lojas vão estar fechadas / as lojas vão amanhã estar fechadas | Sklepy będą jutro zamknięte. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vou
u3 | eu e a Inês vamos procurar um apartamento | Ja i Inês poszukamy mieszkania. | *Ir* w formie *nós* to *vamos*. Dalej stoi bezokolicznik. | vai
u3 | o médico vai falar contigo depois / depois o médico vai falar contigo | Lekarz porozmawia z tobą później. | *Ir* w formie *ele / ela* to *vai*. Dalej stoi bezokolicznik. | vou
u3 | vocês vão convidar os vizinhos? | Zaprosicie sąsiadów? | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vais
u3 | eles vão passar o Natal em Braga / em Braga eles vão passar o Natal | Oni spędzą święta w Bradze. | *Ir* w formie *eles / elas / vocês* to *vão*. Dalej stoi bezokolicznik. | vai
@ zwrotne
w | ___ Tiago. | Chamo-me | Me chamo, Chamo, Chamo-se | Nazywam się Tiago. | W Portugalii zdania nie zaczyna się od zaimka.
w | Como ___? | te chamas | chamas-te, se chamas, te chama | Jak się nazywasz? | Po słowie pytającym zaimek stoi przed czasownikiem.
w | Ela ___ às sete. | levanta-se | se levanta, levanta-te, levanta | Ona wstaje o siódmej. | W zwykłym zdaniu zaimek stoi za czasownikiem, po łączniku.
w | Não ___ Ana. | me chamo | chamo-me, chamo, se chamo | Nie nazywam się Ana. | *Não* przyciąga zaimek przed czasownik.
w | Nós ___ cedo. | levantamo-nos | levantamos-nos, nos levantamos, levantam-se | Wstajemy wcześnie. | Przed *-nos* czasownik traci końcowe *-s*.
p | Eu deito-___ tarde. | me | się | Kładę się późno. | Dla *eu* zaimek to *me*.
p | Eles sentam-___ no sofá. | se | się | Oni siadają na kanapie. | Dla *eles* zaimek to *se*.
p | Também ___ levanto cedo. | me | się | Też wstaję wcześnie. | Po *também* zaimek stoi przed czasownikiem.
u | o meu cão chama-se Max | Mój pies wabi się Max. | Zdanie twierdzące, więc zaimek po łączniku.
u | a que horas te levantas? | O której wstajesz? | Po wyrażeniu pytającym *te* stoi z przodu.
w1 | ___ Rita. | Chamo-me | Chamo-se, Me chamo, Chamo | Mam na imię Rita. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Ele ___ Pedro. | chama-se | chama-te, se chama, chama | On ma na imię Pedro. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | Ela ___ Eva. | chama-se | chama-te, se chama, chama | Ona ma na imię Eva. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | ___ às seis. | Levanto-me | Levanto-se, Me levanto, Levanto | Wstaję o szóstej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Tu ___ cedo. | levantas-te | levantas-se, te levantas, levantas | Wstajesz wcześnie. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
w1 | Eles ___ tarde. | deitam-se | deitam-te, se deitam, deitam | Oni kładą się późno. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
w1 | ___ aqui. | Sento-me | Sento-se, Me sento, Sento | Siadam tutaj. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Não ___. | me lembro | lembro-me, se lembro, lembro | Nie pamiętam. | *Não* przyciąga zaimek przed czasownik.
w1 | ___ às onze. | Deito-me | Deito-se, Me deito, Deito | Kładę się o jedenastej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | ___ bem. | Sinto-me | Sinto-se, Me sinto, Sinto | Dobrze się czuję. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Não ___? | te lembras | lembras-te, se lembras, lembras | Nie pamiętasz? | *Não* przyciąga zaimek przed czasownik.
w1 | Ela ___ depressa. | veste-se | veste-te, se veste, veste | Ona szybko się ubiera. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | ___ de manhã. | Lavo-me | Lavo-se, Me lavo, Lavo | Myję się rano. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Nós ___ cedo. | deitamo-nos | deitamo-se, nos deitamos, deitamos | Kładziemy się wcześnie. | Przed *-nos* czasownik traci końcowe *-s*.
w1 | Como ___? | te sentes | sentes-te, se sentes, sentes | Jak się czujesz? | Po słowie pytającym zaimek stoi przed czasownikiem.
w1 | Tu ___ Ana? | chamas-te | chamas-se, te chamas, chamas | Masz na imię Ana? | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
w1 | Não ___? | se sentam | sentam-se, te sentam, sentam | Nie siadacie? | *Não* przyciąga zaimek przed czasownik.
w1 | Nunca ___. | me esqueço | esqueço-me, se esqueço, esqueço | Nigdy nie zapominam. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik.
w1 | Como ___ ela? | se chama | chama-se, te chama, chama | Jak ona ma na imię? | Po słowie pytającym zaimek stoi przed czasownikiem.
w1 | O bebé ___ bem. | senta-se | senta-te, se senta, senta | Dzidziuś dobrze siada. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | Onde ___ eles? | se sentam | sentam-se, te sentam, sentam | Gdzie oni siadają? | Po słowie pytającym zaimek stoi przed czasownikiem.
w1 | Já ___ melhor. | me sinto | sinto-me, se sinto, sinto | Już czuję się lepiej. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
w1 | O gato ___ na cama. | deita-se | deita-te, se deita, deita | Kot kładzie się na łóżku. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | A minha gata ___ Lua. | chama-se | chama-te, se chama, chama | Moja kotka wabi się Lua. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | Nós ___ à mesa. | sentamo-nos | sentamo-se, nos sentamos, sentamos | Siadamy do stołu. | Przed *-nos* czasownik traci końcowe *-s*.
w1 | As crianças ___ muito. | divertem-se | divertem-te, se divertem, divertem | Dzieci świetnie się bawią. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
w1 | Eu ___ no quarto. | visto-me | visto-se, me visto, visto | Ubieram się w pokoju. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Os meus pais ___ às sete. | levantam-se | levantam-te, se levantam, levantam | Moi rodzice wstają o siódmej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
w1 | A que horas ___ o Rui? | se levanta | levanta-se, te levanta, levanta | O której wstaje Rui? | Po słowie pytającym zaimek stoi przed czasownikiem.
w1 | Eu não ___ bem hoje. | me sinto | sinto-me, se sinto, sinto | Nie czuję się dziś dobrze. | *Não* przyciąga zaimek przed czasownik.
w1 | O professor ___ na cadeira. | senta-se | senta-te, se senta, senta | Nauczyciel siada na krześle. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | Nós também ___ cedo. | nos levantamos | levantamo-nos, se levantamos, levantamos | My też wstajemy wcześnie. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
w1 | Tu ___ sempre tarde. | deitas-te | deitas-se, te deitas, deitas | Zawsze kładziesz się późno. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
w1 | Ela não ___ Marta. | se chama | chama-se, te chama, chama | Ona nie ma na imię Marta. | *Não* przyciąga zaimek przed czasownik.
w1 | O meu filho já ___ sozinho. | se veste | veste-se, te veste, veste | Mój syn już sam się ubiera. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
w1 | As minhas irmãs ___ Inês e Sara. | chamam-se | chamam-te, se chamam, chamam | Moje siostry mają na imię Inês i Sara. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
w1 | Eu ___ do teu avô. | lembro-me | lembro-se, me lembro, lembro | Pamiętam twojego dziadka. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
w1 | Vocês ___ cedo ao domingo? | levantam-se | levantam-te, se levantam, levantam | Wstajecie w niedziele wcześnie? | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
w1 | Eu nunca ___ depois da meia-noite. | me deito | deito-me, se deito, deito | Nigdy nie kładę się po północy. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik.
w1 | O Tiago ___ sempre das chaves. | esquece-se | esquece-te, se esquece, esquece | Tiago zawsze zapomina kluczy. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | Porque não ___ aqui? | te sentas | sentas-te, se sentas, sentas | Dlaczego tu nie usiądziesz? | *Não* przyciąga zaimek przed czasownik.
w1 | Nós não ___ do nome. | nos lembramos | lembramo-nos, se lembramos, lembramos | Nie pamiętamy nazwiska. | *Não* przyciąga zaimek przed czasownik.
w1 | Como ___ esta rua? | se chama | chama-se, te chama, chama | Jak się nazywa ta ulica? | Po słowie pytającym zaimek stoi przed czasownikiem.
w1 | O avô ___ depois do almoço. | deita-se | deita-te, se deita, deita | Dziadek kładzie się po obiedzie. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
w1 | A Ana também ___ às seis. | se levanta | levanta-se, te levanta, levanta | Ana też wstaje o szóstej. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
w1 | Eles ___ no café à noite. | encontram-se | encontram-te, se encontram, encontram | Oni spotykają się wieczorem w kawiarni. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
p2 | ___ Rita. | Chamo-me | chamar-se | Mam na imię Rita. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | Ele ___ Pedro. | chama-se | chamar-se | On ma na imię Pedro. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | Ela ___ Eva. | chama-se | chamar-se | Ona ma na imię Eva. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | ___ às seis. | Levanto-me | levantar-se | Wstaję o szóstej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | Tu ___ cedo. | levantas-te | levantar-se | Wstajesz wcześnie. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
p2 | Eles ___ tarde. | deitam-se | deitar-se | Oni kładą się późno. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
p2 | ___ aqui. | Sento-me | sentar-se | Siadam tutaj. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | Não ___. | me lembro | lembrar-se | Nie pamiętam. | *Não* przyciąga zaimek przed czasownik.
p2 | ___ às onze. | Deito-me | deitar-se | Kładę się o jedenastej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | ___ bem. | Sinto-me | sentir-se | Dobrze się czuję. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | Não ___? | te lembras | lembrar-se | Nie pamiętasz? | *Não* przyciąga zaimek przed czasownik.
p2 | Ela ___ depressa. | veste-se | vestir-se | Ona szybko się ubiera. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | ___ de manhã. | Lavo-me | lavar-se | Myję się rano. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | Nós ___ cedo. | deitamo-nos | deitar-se | Kładziemy się wcześnie. | Przed *-nos* czasownik traci końcowe *-s*.
p2 | Como ___? | te sentes | sentir-se | Jak się czujesz? | Po słowie pytającym zaimek stoi przed czasownikiem.
p2 | Tu ___ Ana? | chamas-te | chamar-se | Masz na imię Ana? | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
p2 | Não ___? | se sentam | sentar-se | Nie siadacie? | *Não* przyciąga zaimek przed czasownik.
p2 | Nunca ___. | me esqueço | esquecer-se | Nigdy nie zapominam. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik.
p2 | Como ___ ela? | se chama | chamar-se | Jak ona ma na imię? | Po słowie pytającym zaimek stoi przed czasownikiem.
p2 | O bebé ___ bem. | senta-se | sentar-se | Dzidziuś dobrze siada. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | Onde ___ eles? | se sentam | sentar-se | Gdzie oni siadają? | Po słowie pytającym zaimek stoi przed czasownikiem.
p2 | Já ___ melhor. | me sinto | sentir-se | Już czuję się lepiej. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
p2 | Nós ___ à porta do cinema. | encontramo-nos | encontrar-se | Spotykamy się przed kinem. | Przed *-nos* czasownik traci końcowe *-s*.
p2 | O senhor ___ bem? | sente-se | sentir-se | Dobrze się pan czuje? | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | A minha avó ___ às cinco. | levanta-se | levantar-se | Moja babcia wstaje o piątej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | Os vizinhos não ___ cedo. | se deitam | deitar-se | Sąsiedzi nie kładą się wcześnie. | *Não* przyciąga zaimek przed czasownik.
p2 | Eu ainda ___ da nossa escola. | me lembro | lembrar-se | Jeszcze pamiętam naszą szkołę. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
p2 | Onde ___ vocês amanhã? | se encontram | encontrar-se | Gdzie się jutro spotykacie? | Po słowie pytającym zaimek stoi przed czasownikiem.
p2 | Tu ___ sempre muito bem. | vestes-te | vestir-se | Zawsze bardzo dobrze się ubierasz. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
p2 | A Rita ___ ao lado do Pedro. | senta-se | sentar-se | Rita siada obok Pedra. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | Nós nunca ___ de ti. | nos esquecemos | esquecer-se | Nigdy o tobie nie zapominamy. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik.
p2 | Os alunos ___ perto da janela. | sentam-se | sentar-se | Uczniowie siadają blisko okna. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
p2 | A que horas ___ as crianças? | se deitam | deitar-se | O której kładą się dzieci? | Po słowie pytającym zaimek stoi przed czasownikiem.
p2 | O meu irmão não ___ de nada. | se lembra | lembrar-se | Mój brat nic nie pamięta. | *Não* przyciąga zaimek przed czasownik.
p2 | Eu ___ muito cansada hoje. | sinto-me | sentir-se | Czuję się dziś bardzo zmęczona. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*.
p2 | Vocês já ___ em casa? | se sentem | sentir-se | Czujecie się już jak w domu? | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek.
p2 | O nosso hotel ___ Bela Vista. | chama-se | chamar-se | Nasz hotel nazywa się Bela Vista. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | Ninguém ___ cedo ao sábado. | se levanta | levantar-se | Nikt nie wstaje wcześnie w sobotę. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik.
p2 | A Marta ___ antes de jantar. | lava-se | lavar-se | Marta myje się przed kolacją. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | Tu ___ sempre do meu aniversário. | esqueces-te | esquecer-se | Zawsze zapominasz o moich urodzinach. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*.
p2 | Nós ___ muito em Portugal. | divertimo-nos | divertir-se | Świetnie się bawimy w Portugalii. | Przed *-nos* czasownik traci końcowe *-s*.
p2 | Como ___ os teus filhos? | se chamam | chamar-se | Jak mają na imię twoje dzieci? | Po słowie pytającym zaimek stoi przed czasownikiem.
p2 | Eu fico em casa porque ___ mal. | me sinto | sentir-se | Zostaję w domu, bo źle się czuję. | Po *porque*, *que* i *quando* zaimek stoi przed czasownikiem.
p2 | A Eva não ___ no chão. | se senta | sentar-se | Eva nie siada na podłodze. | *Não* przyciąga zaimek przed czasownik.
p2 | O João ___ antes dos filhos. | levanta-se | levantar-se | João wstaje przed dziećmi. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*.
p2 | As minhas amigas ___ aos sábados. | encontram-se | encontrar-se | Moje przyjaciółki spotykają się w soboty. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*.
u3 | o gato deita-se na cama / na cama o gato deita-se | Kot kładzie się na łóżku. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | deita-te
u3 | a minha gata chama-se Lua | Moja kotka wabi się Lua. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | chama-te
u3 | nós sentamo-nos à mesa / à mesa nós sentamo-nos | Siadamy do stołu. | Przed *-nos* czasownik traci końcowe *-s*. | sentamo-se
u3 | as crianças divertem-se muito | Dzieci świetnie się bawią. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | divertem-te
u3 | eu visto-me no quarto / no quarto eu visto-me | Ubieram się w pokoju. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*. | visto-se
u3 | os meus pais levantam-se às sete / às sete os meus pais levantam-se | Moi rodzice wstają o siódmej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | levantam-te
u3 | a que horas se levanta o Rui? | O której wstaje Rui? | Po słowie pytającym zaimek stoi przed czasownikiem. | levanta-se
u3 | eu não me sinto bem hoje / hoje eu não me sinto bem | Nie czuję się dziś dobrze. | *Não* przyciąga zaimek przed czasownik. | sinto-me
u3 | o professor senta-se na cadeira / na cadeira o professor senta-se | Nauczyciel siada na krześle. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | senta-te
u3 | nós também nos levantamos cedo / nos levantamos cedo nós também | My też wstajemy wcześnie. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek. | levantamo-nos
u3 | tu deitas-te sempre tarde | Zawsze kładziesz się późno. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*. | deitas-se
u3 | ela não se chama Marta | Ona nie ma na imię Marta. | *Não* przyciąga zaimek przed czasownik. | chama-se
u3 | o meu filho já se veste sozinho | Mój syn już sam się ubiera. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek. | veste-se
u3 | as minhas irmãs chamam-se Inês e Sara | Moje siostry mają na imię Inês i Sara. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | chamam-te
u3 | eu lembro-me do teu avô | Pamiętam twojego dziadka. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*. | lembro-se
u3 | vocês levantam-se cedo ao domingo? / ao domingo vocês levantam-se cedo? | Wstajecie w niedziele wcześnie? | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | levantam-te
u3 | eu nunca me deito depois da meia-noite / depois da meia-noite eu nunca me deito | Nigdy nie kładę się po północy. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik. | deito-me
u3 | o Tiago esquece-se sempre das chaves | Tiago zawsze zapomina kluczy. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | esquece-te
u3 | porque não te sentas aqui? / aqui porque não te sentas? | Dlaczego tu nie usiądziesz? | *Não* przyciąga zaimek przed czasownik. | sentas-te
u3 | nós não nos lembramos do nome / nos lembramos do nome nós não | Nie pamiętamy nazwiska. | *Não* przyciąga zaimek przed czasownik. | lembramo-nos
u3 | como se chama esta rua? | Jak się nazywa ta ulica? | Po słowie pytającym zaimek stoi przed czasownikiem. | chama-se
u3 | o avô deita-se depois do almoço / depois do almoço o avô deita-se | Dziadek kładzie się po obiedzie. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | deita-te
u3 | a Ana também se levanta às seis / às seis a Ana também se levanta | Ana też wstaje o szóstej. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek. | levanta-se
u3 | eles encontram-se no café à noite / à noite eles encontram-se no café / no café à noite eles encontram-se | Oni spotykają się wieczorem w kawiarni. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | encontram-te
u3 | nós encontramo-nos à porta do cinema / à porta do cinema nós encontramo-nos | Spotykamy się przed kinem. | Przed *-nos* czasownik traci końcowe *-s*. | encontramo-se
u3 | o senhor sente-se bem? | Dobrze się pan czuje? | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | sente-te
u3 | a minha avó levanta-se às cinco / às cinco a minha avó levanta-se | Moja babcia wstaje o piątej. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | levanta-te
u3 | os vizinhos não se deitam cedo | Sąsiedzi nie kładą się wcześnie. | *Não* przyciąga zaimek przed czasownik. | deitam-se
u3 | eu ainda me lembro da nossa escola | Jeszcze pamiętam naszą szkołę. | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek. | lembro-me
u3 | onde se encontram vocês amanhã? / amanhã onde se encontram vocês? | Gdzie się jutro spotykacie? | Po słowie pytającym zaimek stoi przed czasownikiem. | encontram-se
u3 | tu vestes-te sempre muito bem | Zawsze bardzo dobrze się ubierasz. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*. | vestes-se
u3 | a Rita senta-se ao lado do Pedro / ao lado do Pedro a Rita senta-se | Rita siada obok Pedra. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | senta-te
u3 | nós nunca nos esquecemos de ti / nos esquecemos de ti nós nunca | Nigdy o tobie nie zapominamy. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik. | esquecemo-nos
u3 | os alunos sentam-se perto da janela | Uczniowie siadają blisko okna. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | sentam-te
u3 | a que horas se deitam as crianças? | O której kładą się dzieci? | Po słowie pytającym zaimek stoi przed czasownikiem. | deitam-se
u3 | o meu irmão não se lembra de nada | Mój brat nic nie pamięta. | *Não* przyciąga zaimek przed czasownik. | lembra-se
u3 | eu sinto-me muito cansada hoje / hoje eu sinto-me muito cansada | Czuję się dziś bardzo zmęczona. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eu* to *me*. | sinto-se
u3 | vocês já se sentem em casa? / em casa vocês já se sentem? | Czujecie się już jak w domu? | *Também*, *já*, *ainda* i *sempre*, gdy stoją przed czasownikiem, przyciągają do siebie zaimek. | sentem-se
u3 | o nosso hotel chama-se Bela Vista | Nasz hotel nazywa się Bela Vista. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | chama-te
u3 | ninguém se levanta cedo ao sábado / ao sábado ninguém se levanta cedo | Nikt nie wstaje wcześnie w sobotę. | *Nunca*, *todos* i *ninguém* przyciągają zaimek przed czasownik. | levanta-se
u3 | a Marta lava-se antes de jantar / antes de jantar a Marta lava-se | Marta myje się przed kolacją. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | lava-te
u3 | tu esqueces-te sempre do meu aniversário | Zawsze zapominasz o moich urodzinach. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *tu* to *te*. | esqueces-se
u3 | nós divertimo-nos muito em Portugal / em Portugal nós divertimo-nos muito | Świetnie się bawimy w Portugalii. | Przed *-nos* czasownik traci końcowe *-s*. | divertimo-se
u3 | como se chamam os teus filhos? | Jak mają na imię twoje dzieci? | Po słowie pytającym zaimek stoi przed czasownikiem. | chamam-se
u3 | eu fico em casa porque me sinto mal / em casa porque me sinto mal eu fico | Zostaję w domu, bo źle się czuję. | Po *porque*, *que* i *quando* zaimek stoi przed czasownikiem. | sinto-me
u3 | a Eva não se senta no chão / no chão a Eva não se senta | Eva nie siada na podłodze. | *Não* przyciąga zaimek przed czasownik. | senta-se
u3 | o João levanta-se antes dos filhos / antes dos filhos o João levanta-se | João wstaje przed dziećmi. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *ele / ela* to *se*. | levanta-te
u3 | as minhas amigas encontram-se aos sábados / aos sábados as minhas amigas encontram-se | Moje przyjaciółki spotykają się w soboty. | W zwykłym zdaniu twierdzącym zaimek stoi po czasowniku, po łączniku. Dla *eles / elas / vocês* to *se*. | encontram-te
@ liczby-czas
w | ___ uma hora. | É | São, Está, Há | Jest pierwsza. | Przy pierwszej, południu i północy używasz *é*.
w | ___ três e meia. | São | É, Estão, Há | Jest wpół do czwartej. | Od drugiej wzwyż *são*. *Três e meia* to trzecia trzydzieści.
w | O comboio parte ___ oito. | às | a, as, nas | Pociąg odjeżdża o ósmej. | „O” to *a* z rodzajnikiem: *às oito*.
w | São cinco ___ um quarto. | e | mais, para, com | Jest kwadrans po piątej. | „Po” wyraża się przez *e*.
p | Depois de segunda-feira é ___-feira. | terça | wtorek | Po poniedziałku jest wtorek. | Tydzień liczy się od niedzieli, dlatego wtorek jest „trzeci”.
p | Almoço ___ uma hora. | à | o pierwszej | Jem obiad o pierwszej. | *A + a = à*, bo *uma hora* jest w liczbie pojedynczej.
u | são dez para as cinco | Jest za dziesięć piąta. | Najpierw minuty, potem *para as* i godzina.
u | hoje é dia cinco de maio | Dziś jest piąty maja. | W datach używa się zwykłych liczb, a miesiąc łączy *de*.
w1 | Hoje é ___. | domingo | quinta-feira, sexta-feira, terça-feira | Dziś jest niedziela. | *Domingo* to niedziela, bez *feira*.
w1 | ___ duas horas. | São | É, Estão, Há | Jest druga. | Od drugiej wzwyż godziny są w liczbie mnogiej, więc *são*.
w1 | ___ meio-dia. | É | São, Está, Há | Jest południe. | Przy pierwszej, południu i północy używasz *é*.
w1 | Janto ___ sete. | às | à, ao, a | Jem kolację o siódmej. | Godziny od drugiej wzwyż: *a + as = às*.
w1 | Amanhã é ___. | segunda-feira | sexta-feira, sábado, quinta-feira | Jutro jest poniedziałek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | Estamos em ___. | maio | fevereiro, julho, outubro | Jest maj. | *Maio* to maj. W Portugalii miesiące pisze się małą literą.
w1 | ___ meia-noite. | É | São, Está, Há | Jest północ. | Przy pierwszej, południu i północy używasz *é*.
w1 | Hoje é ___. | quarta-feira | sexta-feira, quinta-feira, sábado | Dziś jest środa. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | Almoço ___ meio-dia. | ao | à, às, no | Jem obiad w południe. | *Meio-dia* jest męskie: *a + o = ao*.
w1 | ___ onze horas. | São | É, Estão, Há | Jest jedenasta. | Od drugiej wzwyż godziny są w liczbie mnogiej, więc *são*.
w1 | Deito-me ___ meia-noite. | à | às, ao, na | Kładę się o północy. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*.
w1 | Chego em ___. | abril | fevereiro, junho, outubro | Przyjeżdżam w kwietniu. | *Abril* to kwiecień. W Portugalii miesiące pisze się małą literą.
w1 | São dez e ___. | meia | meio, metade, trinta e | Jest wpół do jedenastej. | *E meia* to trzydzieści minut po godzinie, a nie przed.
w1 | São três e um ___. | quarto | quatro, quinto, meia | Jest kwadrans po trzeciej. | Kwadrans to *um quarto*. Nie myl z *quatro* (cztery).
w1 | São vinte ___ as nove. | para | por, até, em | Jest za dwadzieścia dziewiąta. | Minuty przed pełną godziną podaje się z *para*.
w1 | Faço anos em ___. | março | maio, julho, agosto | Mam urodziny w marcu. | *Março* to marzec. W Portugalii miesiące pisze się małą literą.
w1 | A aula é na ___. | quinta-feira | quarta-feira, segunda-feira, domingo | Lekcja jest w czwartek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | O autocarro chega ___ nove e dez. | às | à, ao, a | Autobus przyjeżdża dziesięć po dziewiątej. | Godziny od drugiej wzwyż: *a + as = às*.
w1 | A festa é no ___ à noite. | sábado | segunda-feira, domingo, quinta-feira | Przyjęcie jest w sobotę wieczorem. | *Sábado* to sobota, bez *feira*.
w1 | O Natal é em ___. | dezembro | outubro, março, maio | Boże Narodzenie jest w grudniu. | *Dezembro* to grudzień. W Portugalii miesiące pisze się małą literą.
w1 | Um dia tem vinte ___ quatro horas. | e | mais, com, para | Doba ma dwadzieścia cztery godziny. | Minuty po godzinie oraz dziesiątki i jedności łączy *e*.
w1 | As férias começam em ___. | julho | junho, dezembro, outubro | Wakacje zaczynają się w lipcu. | *Julho* to lipiec. W Portugalii miesiące pisze się małą literą.
w1 | O filme dura ___ minutos. | noventa | mil, cinquenta, oitenta | Film trwa dziewięćdziesiąt minut. | 90 to *noventa*.
w1 | O mês de abril tem ___ dias. | trinta | cinquenta, quarenta, sessenta | Kwiecień ma trzydzieści dni. | 30 to *trinta*.
w1 | O museu fecha à ___. | segunda-feira | domingo, sexta-feira, quinta-feira | Muzeum jest w poniedziałki zamknięte. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | O concerto é na ___ às nove. | sexta-feira | quinta-feira, quarta-feira, terça-feira | Koncert jest w piątek o dziewiątej. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | A minha filha nasceu em ___. | janeiro | fevereiro, maio, dezembro | Moja córka urodziła się w styczniu. | *Janeiro* to styczeń. W Portugalii miesiące pisze się małą literą.
w1 | Uma hora tem ___ minutos. | sessenta | noventa, trinta, quarenta | Godzina ma sześćdziesiąt minut. | 60 to *sessenta*.
w1 | O comboio parte ___ uma e meia. | à | às, ao, na | Pociąg odjeżdża o wpół do drugiej. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*.
w1 | A escola começa em ___. | setembro | abril, agosto, outubro | Szkoła zaczyna się we wrześniu. | *Setembro* to wrzesień. W Portugalii miesiące pisze się małą literą.
w1 | Hoje é dia oito ___ março. | de | em, no, a | Dziś jest ósmy marca. | Dzień, miesiąc i rok łączy *de*.
w1 | O médico só pode na ___. | terça-feira | segunda-feira, quarta-feira, domingo | Lekarz może tylko we wtorek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | ___ cinco para as quatro. | São | É, Estão, Há | Jest za pięć czwarta. | Od drugiej wzwyż godziny są w liczbie mnogiej, więc *são*.
w1 | A loja abre ___ dez da manhã. | às | à, ao, a | Sklep otwiera się o dziesiątej rano. | Godziny od drugiej wzwyż: *a + as = às*.
w1 | Vamos a Portugal em ___. | agosto | novembro, março, julho | Jedziemy do Portugalii w sierpniu. | *Agosto* to sierpień. W Portugalii miesiące pisze się małą literą.
w1 | O meu aniversário é em ___. | novembro | dezembro, julho, abril | Mam urodziny w listopadzie. | *Novembro* to listopad. W Portugalii miesiące pisze się małą literą.
w1 | O avião chega ___ sete e um quarto. | às | à, ao, a | Samolot przylatuje kwadrans po siódmej. | Godziny od drugiej wzwyż: *a + as = às*.
w1 | O exame é no dia ___ de junho. | catorze | dezassete, dez, doze | Egzamin jest czternastego czerwca. | 14 to *catorze*.
w1 | Em ___ faz muito frio aqui. | fevereiro | agosto, janeiro, junho | W lutym jest tu bardzo zimno. | *Fevereiro* to luty. W Portugalii miesiące pisze się małą literą.
w1 | A reunião começa ___ meio-dia. | ao | à, às, no | Zebranie zaczyna się w południe. | *Meio-dia* jest męskie: *a + o = ao*.
w1 | A Ana faz anos em ___. | outubro | março, dezembro, junho | Ana ma urodziny w październiku. | *Outubro* to październik. W Portugalii miesiące pisze się małą literą.
w1 | O João trabalha até ___ onze da noite. | às | à, ao, a | João pracuje do jedenastej w nocy. | Godziny od drugiej wzwyż: *a + as = às*.
w1 | Tenho uma consulta na ___ de manhã. | quarta-feira | sábado, domingo, sexta-feira | Mam wizytę u lekarza w środę rano. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
w1 | A viagem dura ___ horas de avião. | onze | quinze, doze, dez | Podróż samolotem trwa jedenaście godzin. | 11 to *onze*.
w1 | Em ___ há muitas festas em Lisboa. | junho | janeiro, fevereiro, setembro | W czerwcu w Lizbonie jest dużo zabaw. | *Junho* to czerwiec. W Portugalii miesiące pisze się małą literą.
w1 | Ela nasceu no dia três ___ abril. | de | em, no, a | Ona urodziła się trzeciego kwietnia. | Dzień, miesiąc i rok łączy *de*.
p2 | Hoje é ___. | domingo | niedziela | Dziś jest niedziela. | *Domingo* to niedziela, bez *feira*.
p2 | ___ duas horas. | São | forma ser | Jest druga. | Od drugiej wzwyż godziny są w liczbie mnogiej, więc *são*.
p2 | ___ meio-dia. | É | forma ser | Jest południe. | Przy pierwszej, południu i północy używasz *é*.
p2 | Janto ___ sete. | às | o (godzinie) | Jem kolację o siódmej. | Godziny od drugiej wzwyż: *a + as = às*.
p2 | Amanhã é ___. | segunda-feira | poniedziałek | Jutro jest poniedziałek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | Estamos em ___. | maio | maj | Jest maj. | *Maio* to maj. W Portugalii miesiące pisze się małą literą.
p2 | ___ meia-noite. | É | forma ser | Jest północ. | Przy pierwszej, południu i północy używasz *é*.
p2 | Hoje é ___. | quarta-feira | środa | Dziś jest środa. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | Almoço ___ meio-dia. | ao | o (południu) | Jem obiad w południe. | *Meio-dia* jest męskie: *a + o = ao*.
p2 | ___ onze horas. | São | forma ser | Jest jedenasta. | Od drugiej wzwyż godziny są w liczbie mnogiej, więc *são*.
p2 | Deito-me ___ meia-noite. | à | o (pierwszej, północy) | Kładę się o północy. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*.
p2 | Chego em ___. | abril | kwiecień | Przyjeżdżam w kwietniu. | *Abril* to kwiecień. W Portugalii miesiące pisze się małą literą.
p2 | São dez e ___. | meia | wpół, trzydzieści minut | Jest wpół do jedenastej. | *E meia* to trzydzieści minut po godzinie, a nie przed.
p2 | São três e um ___. | quarto | kwadrans | Jest kwadrans po trzeciej. | Kwadrans to *um quarto*. Nie myl z *quatro* (cztery).
p2 | São vinte ___ as nove. | para | „za” przy godzinie | Jest za dwadzieścia dziewiąta. | Minuty przed pełną godziną podaje się z *para*.
p2 | Faço anos em ___. | março | marzec | Mam urodziny w marcu. | *Março* to marzec. W Portugalii miesiące pisze się małą literą.
p2 | A aula é na ___. | quinta-feira | czwartek | Lekcja jest w czwartek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | O autocarro chega ___ nove e dez. | às | o (godzinie) | Autobus przyjeżdża dziesięć po dziewiątej. | Godziny od drugiej wzwyż: *a + as = às*.
p2 | A festa é no ___ à noite. | sábado | sobota | Przyjęcie jest w sobotę wieczorem. | *Sábado* to sobota, bez *feira*.
p2 | O Natal é em ___. | dezembro | grudzień | Boże Narodzenie jest w grudniu. | *Dezembro* to grudzień. W Portugalii miesiące pisze się małą literą.
p2 | Um dia tem vinte ___ quatro horas. | e | spójnik | Doba ma dwadzieścia cztery godziny. | Minuty po godzinie oraz dziesiątki i jedności łączy *e*.
p2 | As férias começam em ___. | julho | lipiec | Wakacje zaczynają się w lipcu. | *Julho* to lipiec. W Portugalii miesiące pisze się małą literą.
p2 | São seis e ___. | meia | wpół, trzydzieści minut | Jest wpół do siódmej. | *E meia* to trzydzieści minut po godzinie, a nie przed.
p2 | A biblioteca fecha ___ cinco da tarde. | às | o (godzinie) | Biblioteka zamyka się o piątej po południu. | Godziny od drugiej wzwyż: *a + as = às*.
p2 | Na ___ tenho aula de português. | terça-feira | wtorek | We wtorek mam lekcję portugalskiego. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | O jogo começa ___ nove menos dez. | às | o (godzinie) | Mecz zaczyna się za dziesięć dziewiąta. | Godziny od drugiej wzwyż: *a + as = às*.
p2 | Vou ao mercado no ___ de manhã. | sábado | sobota | W sobotę rano idę na targ. | *Sábado* to sobota, bez *feira*.
p2 | O meu primo faz anos em ___. | fevereiro | luty | Mój kuzyn ma urodziny w lutym. | *Fevereiro* to luty. W Portugalii miesiące pisze się małą literą.
p2 | O autocarro passa ___ meio-dia. | ao | o (południu) | Autobus przejeżdża w południe. | *Meio-dia* jest męskie: *a + o = ao*.
p2 | Ela sai do trabalho ___ uma. | à | o (pierwszej, północy) | Ona wychodzi z pracy o pierwszej. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*.
p2 | O curso acaba em ___. | junho | czerwiec | Kurs kończy się w czerwcu. | *Junho* to czerwiec. W Portugalii miesiące pisze się małą literą.
p2 | Na ___ janto com a Rita. | quinta-feira | czwartek | W czwartek jem kolację z Ritą. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | O verão começa em ___ e acaba em setembro. | junho | czerwiec | Lato zaczyna się w czerwcu i kończy we wrześniu. | *Junho* to czerwiec. W Portugalii miesiące pisze się małą literą.
p2 | Hoje é dia vinte ___ outubro. | de | łącznik w dacie | Dziś jest dwudziesty października. | Dzień, miesiąc i rok łączy *de*.
p2 | O filme acaba ___ meia-noite. | à | o (pierwszej, północy) | Film kończy się o północy. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*.
p2 | Os meus tios chegam na ___. | sexta-feira | piątek | Wujostwo przyjeżdża w piątek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | A loja fecha ___ meio-dia no sábado. | ao | o (południu) | W sobotę sklep zamyka się w południe. | *Meio-dia* jest męskie: *a + o = ao*.
p2 | São dez ___ vinte da manhã. | e | spójnik | Jest dziesiąta dwadzieścia rano. | Minuty po godzinie oraz dziesiątki i jedności łączy *e*.
p2 | Em ___ faz frio em Portugal. | janeiro | styczeń | W styczniu jest w Portugalii zimno. | *Janeiro* to styczeń. W Portugalii miesiące pisze się małą literą.
p2 | Eu nasci no dia dois ___ maio. | de | łącznik w dacie | Urodziłem się drugiego maja. | Dzień, miesiąc i rok łączy *de*.
p2 | O comboio chega ___ três e um quarto. | às | o (godzinie) | Pociąg przyjeżdża kwadrans po trzeciej. | Godziny od drugiej wzwyż: *a + as = às*.
p2 | Em ___ chove muito no Porto. | novembro | listopad | W listopadzie w Porto dużo pada. | *Novembro* to listopad. W Portugalii miesiące pisze się małą literą.
p2 | O dentista só trabalha à ___. | quarta-feira | środa | Dentysta pracuje tylko w środy. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*.
p2 | A aula acaba às dez e ___. | meia | wpół, trzydzieści minut | Lekcja kończy się o wpół do jedenastej. | *E meia* to trzydzieści minut po godzinie, a nie przed.
p2 | Em ___ começa o curso de português. | outubro | październik | W październiku zaczyna się kurs portugalskiego. | *Outubro* to październik. W Portugalii miesiące pisze się małą literą.
p2 | O museu abre ___ dez aos domingos. | às | o (godzinie) | W niedziele muzeum otwiera się o dziesiątej. | Godziny od drugiej wzwyż: *a + as = às*.
u3 | o filme dura noventa minutos | Film trwa dziewięćdziesiąt minut. | 90 to *noventa*. | mil
u3 | o mês de abril tem trinta dias | Kwiecień ma trzydzieści dni. | 30 to *trinta*. | cinquenta
u3 | o museu fecha à segunda-feira / à segunda-feira o museu fecha | Muzeum jest w poniedziałki zamknięte. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | domingo
u3 | o concerto é na sexta-feira às nove / na sexta-feira às nove o concerto é / às nove o concerto é na sexta-feira | Koncert jest w piątek o dziewiątej. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | quinta-feira
u3 | a minha filha nasceu em janeiro / em janeiro a minha filha nasceu | Moja córka urodziła się w styczniu. | *Janeiro* to styczeń. W Portugalii miesiące pisze się małą literą. | fevereiro
u3 | uma hora tem sessenta minutos | Godzina ma sześćdziesiąt minut. | 60 to *sessenta*. | noventa
u3 | o comboio parte à uma e meia / à uma e meia o comboio parte | Pociąg odjeżdża o wpół do drugiej. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*. | às
u3 | a escola começa em setembro / em setembro a escola começa | Szkoła zaczyna się we wrześniu. | *Setembro* to wrzesień. W Portugalii miesiące pisze się małą literą. | abril
u3 | hoje é dia oito de março / é dia oito de março hoje | Dziś jest ósmy marca. | Dzień, miesiąc i rok łączy *de*. | em
u3 | o médico só pode na terça-feira / na terça-feira o médico só pode | Lekarz może tylko we wtorek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | segunda-feira
u3 | são cinco para as quatro | Jest za pięć czwarta. | Od drugiej wzwyż godziny są w liczbie mnogiej, więc *são*. | estão
u3 | a loja abre às dez da manhã / às dez da manhã a loja abre | Sklep otwiera się o dziesiątej rano. | Godziny od drugiej wzwyż: *a + as = às*. | à
u3 | vamos a Portugal em agosto / em agosto vamos a Portugal | Jedziemy do Portugalii w sierpniu. | *Agosto* to sierpień. W Portugalii miesiące pisze się małą literą. | novembro
u3 | o meu aniversário é em novembro / em novembro o meu aniversário é | Mam urodziny w listopadzie. | *Novembro* to listopad. W Portugalii miesiące pisze się małą literą. | dezembro
u3 | o avião chega às sete e um quarto / às sete e um quarto o avião chega | Samolot przylatuje kwadrans po siódmej. | Godziny od drugiej wzwyż: *a + as = às*. | à
u3 | o exame é no dia catorze de junho / no dia catorze de junho o exame é | Egzamin jest czternastego czerwca. | 14 to *catorze*. | dezassete
u3 | em fevereiro faz muito frio aqui / aqui em fevereiro faz muito frio / faz muito frio aqui em fevereiro | W lutym jest tu bardzo zimno. | *Fevereiro* to luty. W Portugalii miesiące pisze się małą literą. | agosto
u3 | a reunião começa ao meio-dia / ao meio-dia a reunião começa | Zebranie zaczyna się w południe. | *Meio-dia* jest męskie: *a + o = ao*. | à
u3 | a Ana faz anos em outubro / em outubro a Ana faz anos | Ana ma urodziny w październiku. | *Outubro* to październik. W Portugalii miesiące pisze się małą literą. | março
u3 | o João trabalha até às onze da noite / às onze da noite o João trabalha até | João pracuje do jedenastej w nocy. | Godziny od drugiej wzwyż: *a + as = às*. | à
u3 | tenho uma consulta na quarta-feira de manhã / de manhã tenho uma consulta na quarta-feira / na quarta-feira de manhã tenho uma consulta | Mam wizytę u lekarza w środę rano. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | sábado
u3 | a viagem dura onze horas de avião | Podróż samolotem trwa jedenaście godzin. | 11 to *onze*. | quinze
u3 | em junho há muitas festas em Lisboa / em Lisboa em junho há muitas festas / há muitas festas em Lisboa em junho | W czerwcu w Lizbonie jest dużo zabaw. | *Junho* to czerwiec. W Portugalii miesiące pisze się małą literą. | janeiro
u3 | ela nasceu no dia três de abril / no dia três de abril ela nasceu | Ona urodziła się trzeciego kwietnia. | Dzień, miesiąc i rok łączy *de*. | em
u3 | são seis e meia | Jest wpół do siódmej. | *E meia* to trzydzieści minut po godzinie, a nie przed. | meio
u3 | a biblioteca fecha às cinco da tarde / às cinco da tarde a biblioteca fecha | Biblioteka zamyka się o piątej po południu. | Godziny od drugiej wzwyż: *a + as = às*. | à
u3 | na terça-feira tenho aula de português / tenho aula de português na terça-feira | We wtorek mam lekcję portugalskiego. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | sábado
u3 | o jogo começa às nove menos dez / às nove menos dez o jogo começa | Mecz zaczyna się za dziesięć dziewiąta. | Godziny od drugiej wzwyż: *a + as = às*. | à
u3 | vou ao mercado no sábado de manhã / de manhã vou ao mercado no sábado / no sábado de manhã vou ao mercado | W sobotę rano idę na targ. | *Sábado* to sobota, bez *feira*. | quinta-feira
u3 | o meu primo faz anos em fevereiro / em fevereiro o meu primo faz anos | Mój kuzyn ma urodziny w lutym. | *Fevereiro* to luty. W Portugalii miesiące pisze się małą literą. | dezembro
u3 | o autocarro passa ao meio-dia / ao meio-dia o autocarro passa | Autobus przejeżdża w południe. | *Meio-dia* jest męskie: *a + o = ao*. | à
u3 | ela sai do trabalho à uma / à uma ela sai do trabalho | Ona wychodzi z pracy o pierwszej. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*. | às
u3 | o curso acaba em junho / em junho o curso acaba | Kurs kończy się w czerwcu. | *Junho* to czerwiec. W Portugalii miesiące pisze się małą literą. | fevereiro
u3 | na quinta-feira janto com a Rita / janto com a Rita na quinta-feira | W czwartek jem kolację z Ritą. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | segunda-feira
u3 | o verão começa em junho e acaba em setembro / em junho e acaba em setembro o verão começa / em setembro o verão começa em junho e acaba | Lato zaczyna się w czerwcu i kończy we wrześniu. | *Junho* to czerwiec. W Portugalii miesiące pisze się małą literą. | fevereiro
u3 | hoje é dia vinte de outubro / é dia vinte de outubro hoje | Dziś jest dwudziesty października. | Dzień, miesiąc i rok łączy *de*. | em
u3 | o filme acaba à meia-noite / à meia-noite o filme acaba | Film kończy się o północy. | Pierwsza i północ są żeńskie i pojedyncze: *a + a = à*. | às
u3 | os meus tios chegam na sexta-feira / na sexta-feira os meus tios chegam | Wujostwo przyjeżdża w piątek. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | domingo
u3 | a loja fecha ao meio-dia no sábado / no sábado a loja fecha ao meio-dia / ao meio-dia no sábado a loja fecha | W sobotę sklep zamyka się w południe. | *Meio-dia* jest męskie: *a + o = ao*. | à
u3 | são dez e vinte da manhã | Jest dziesiąta dwadzieścia rano. | Minuty po godzinie oraz dziesiątki i jedności łączy *e*. | mais
u3 | em janeiro faz frio em Portugal / em Portugal em janeiro faz frio / faz frio em Portugal em janeiro | W styczniu jest w Portugalii zimno. | *Janeiro* to styczeń. W Portugalii miesiące pisze się małą literą. | outubro
u3 | eu nasci no dia dois de maio / no dia dois de maio eu nasci | Urodziłem się drugiego maja. | Dzień, miesiąc i rok łączy *de*. | em
u3 | o comboio chega às três e um quarto / às três e um quarto o comboio chega | Pociąg przyjeżdża kwadrans po trzeciej. | Godziny od drugiej wzwyż: *a + as = às*. | à
u3 | em novembro chove muito no Porto / no Porto em novembro chove muito / chove muito no Porto em novembro | W listopadzie w Porto dużo pada. | *Novembro* to listopad. W Portugalii miesiące pisze się małą literą. | junho
u3 | o dentista só trabalha à quarta-feira / à quarta-feira o dentista só trabalha | Dentysta pracuje tylko w środy. | Dni liczy się od niedzieli, więc poniedziałek jest „drugi”: *segunda-feira*. | domingo
u3 | a aula acaba às dez e meia / às dez e meia a aula acaba | Lekcja kończy się o wpół do jedenastej. | *E meia* to trzydzieści minut po godzinie, a nie przed. | meio
u3 | em outubro começa o curso de português / começa o curso de português em outubro | W październiku zaczyna się kurs portugalskiego. | *Outubro* to październik. W Portugalii miesiące pisze się małą literą. | novembro
u3 | o museu abre às dez aos domingos / aos domingos o museu abre às dez / às dez aos domingos o museu abre | W niedziele muzeum otwiera się o dziesiątej. | Godziny od drugiej wzwyż: *a + as = às*. | à
w1 | São seis e ___. | meia | meio, metade, trinta e | Jest wpół do siódmej. | *E meia* to trzydzieści minut po godzinie, a nie przed.
w1 | A biblioteca fecha ___ cinco da tarde. | às | à, ao, a | Biblioteka zamyka się o piątej po południu. | Godziny od drugiej wzwyż: *a + as = às*.
@ drobne-slowa
w | Tenho ___ amigos. | muitos | muito, muitas, muita | Mam wielu przyjaciół. | Przed rzeczownikiem *muito* się dopasowuje.
w | A casa é ___ bonita. | muito | muita, muitas, muitos | Dom jest bardzo ładny. | Przed przymiotnikiem *muito* jest niezmienne.
w | Bebo ___ água. | pouca | pouco, poucos, poucas | Piję mało wody. | *Água* jest żeńskie, więc *pouca*.
w | Fico em casa ___ está a chover. | porque | mas, ou, também | Zostaję w domu, bo pada. | Przyczynę wprowadza *porque*.
w | Queres chá ___ café? | ou | mas, e que, porque | Chcesz herbatę czy kawę? | Wybór to *ou*.
p | ___ bebo café. Bebo só chá. | Nunca | nigdy | Nigdy nie piję kawy. Piję tylko herbatę. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*.
p | A casa é pequena, ___ bonita. | mas | ale | Dom jest mały, ale ładny. | „Ale” to *mas*. Nie myl z *mais* (więcej).
p | Às ___ como fora. | vezes | czasami | Czasami jem na mieście. | „Czasami” to *às vezes*.
p | Ela trabalha ___. | muito | dużo | Ona dużo pracuje. | Przy czasowniku *muito* jest niezmienne.
u | estudo português todos os dias / todos os dias estudo português | Codziennie uczę się portugalskiego. | *Todos os dias* może stać na końcu albo na początku.
u | eu também gosto de gatos | Ja też lubię koty. | *Também* stoi zwykle przed czasownikiem.
w1 | Como ___. | muito | muita, muitos, muitas | Dużo jem. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*.
w1 | Falo ___. | bem | bom, boa, bons | Mówię dobrze. | Czasownik określa *bem* (dobrze), a rzeczownik *bom* (dobry).
w1 | Quero ___ pão. | mais | mas, mal, menos | Chcę więcej chleba. | „Więcej” to *mais*. Nie myl z *mas* (ale).
w1 | Chá ___ leite? | ou | e, mas, nem | Herbata czy mleko? | Wybór między dwiema rzeczami to *ou*.
w1 | ___ sei. | Já | Ainda, Nunca, Sempre | Już wiem. | „Już” to *já*.
w1 | Eu ___ vou. | também | sempre, nunca, ainda | Ja też idę. | „Też” to *também*, a w zdaniu przeczącym *também não*.
w1 | Quero ___ água. | só | já, também, nunca | Chcę tylko wody. | „Tylko” to *só*.
w1 | Ela canta ___. | mal | mau, má, maus | Ona źle śpiewa. | Czasownik określa *mal* (źle), a rzeczownik *mau* (zły).
w1 | Não quero ___. | nada | ninguém, nunca, tudo | Nic nie chcę. | „Nic” to *nada*, a przed czasownikiem zostaje *não*.
w1 | Está ___ bem. | tudo | nada, todos, toda | Wszystko w porządku. | „Wszystko” to niezmienne *tudo*.
w1 | Tenho ___ fome. | muita | muito, muitos, muitas | Jestem bardzo głodny. | *Muita* dopasowuje się do rzeczownika żeńskiego.
w1 | Há ___ carros. | muitos | muito, muita, muitas | Jest dużo samochodów. | *Muitos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
w1 | Tens ___ amigas? | muitas | muito, muita, muitos | Masz dużo przyjaciółek? | *Muitas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | Durmo ___. | pouco | pouca, poucos, poucas | Mało śpię. | Przy czasowniku i męskim rzeczowniku w liczbie pojedynczej: *pouco*.
w1 | Tenho ___ sorte. | pouca | pouco, poucos, poucas | Mam mało szczęścia. | *Pouca* dopasowuje się do rzeczownika żeńskiego.
w1 | Ela ___ chora. | nunca | sempre, também, já | Ona nigdy nie płacze. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*.
w1 | ___ tenho tempo. | Ainda | Já, Sempre, Também | Mam jeszcze czas. | „Jeszcze” to *ainda*.
w1 | Há ___ turistas. | poucos | pouco, pouca, poucas | Jest mało turystów. | *Poucos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
w1 | Tenho ___ flores. | poucas | pouco, pouca, poucos | Mam mało kwiatów. | *Poucas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | O Rui ___ a Ana. | e | ou, mas, é | Rui i Ana. | „I” to *e* bez akcentu, bo *é* znaczy „jest”.
w1 | Ele chega ___ tarde. | sempre | nunca, ainda, também | On zawsze przychodzi późno. | „Zawsze” to *sempre*.
w1 | É caro ___ bom. | mas | mais, porque, ou | To drogie, ale dobre. | „Ale” to *mas*. Nie myl z *mais* (więcej).
w1 | A sopa é ___ boa. | muito | muita, muitos, muitas | Zupa jest bardzo dobra. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*.
w1 | Fala ___ devagar, por favor. | mais | mas, mal, menos | Mów wolniej, proszę. | „Więcej” to *mais*. Nie myl z *mas* (ale).
w1 | Trabalho ___ os dias. | todos | todo, toda, todas | Pracuję codziennie. | *Todos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
w1 | Ela sai ___ as noites. | todas | todo, toda, todos | Ona wychodzi co wieczór. | *Todas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | Como fruta ___ legumes. | e | ou, mas, é | Jem owoce i warzywa. | „I” to *e* bez akcentu, bo *é* znaczy „jest”.
w1 | Ela lê ___ tem tempo. | quando | onde, porque, mas | Ona czyta, kiedy ma czas. | „Kiedy” to *quando*.
w1 | Estou cansado ___ feliz. | mas | mais, porque, ou | Jestem zmęczony, ale szczęśliwy. | „Ale” to *mas*. Nie myl z *mais* (więcej).
w1 | Ele ___ não mora aqui. | já | ainda, nunca, sempre | On już tu nie mieszka. | „Już” to *já*.
w1 | A minha irmã ___ fala inglês. | também | sempre, nunca, ainda | Moja siostra też mówi po angielsku. | „Też” to *também*, a w zdaniu przeczącym *também não*.
w1 | O Pedro dorme ___ ao domingo. | muito | muita, muitos, muitas | Pedro dużo śpi w niedziele. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*.
w1 | Bebes café ___ chá de manhã? | ou | e, mas, nem | Pijesz rano kawę czy herbatę? | Wybór między dwiema rzeczami to *ou*.
w1 | Não saio ___ está frio. | porque | mas, ou, quando | Nie wychodzę, bo jest zimno. | Przyczynę wprowadza *porque*.
w1 | ___ as lojas estão fechadas. | Todas | Todo, Toda, Todos | Wszystkie sklepy są zamknięte. | *Todas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | ___ os meus amigos falam inglês. | Todos | Todo, Toda, Todas | Wszyscy moi przyjaciele mówią po angielsku. | *Todos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
w1 | A Rita ___ está no trabalho. | ainda | já, sempre, também | Rita jest jeszcze w pracy. | „Jeszcze” to *ainda*.
w1 | Tenho ___ trabalho esta semana. | muito | muita, muitos, muitas | Mam w tym tygodniu dużo pracy. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*.
w1 | Nós ___ comemos carne. | nunca | sempre, também, já | Nigdy nie jemy mięsa. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*.
w1 | O teu irmão cozinha muito ___. | bem | bom, boa, bons | Twój brat bardzo dobrze gotuje. | Czasownik określa *bem* (dobrze), a rzeczownik *bom* (dobry).
w1 | Há ___ pessoas na praia. | muitas | muito, muita, muitos | Na plaży jest dużo ludzi. | *Muitas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
w1 | Eu gosto ___ de peixe. | mais | mas, mal, menos | Ja bardziej lubię ryby. | „Więcej” to *mais*. Nie myl z *mas* (ale).
w1 | Esta loja é ___ cara. | menos | mais, mas, pouco | Ten sklep jest mniej drogi. | „Mniej” to *menos*.
w1 | O comboio ___ está na estação. | já | ainda, nunca, sempre | Pociąg jest już na dworcu. | „Już” to *já*.
w1 | Vou a pé ___ não tenho carro. | porque | mas, ou, quando | Idę pieszo, bo nie mam samochodu. | Przyczynę wprowadza *porque*.
w1 | O apartamento é pequeno ___ muito bonito. | mas | mais, porque, ou | Mieszkanie jest małe, ale bardzo ładne. | „Ale” to *mas*. Nie myl z *mais* (więcej).
p2 | Falo ___. | bem | dobrze | Mówię dobrze. | Czasownik określa *bem* (dobrze), a rzeczownik *bom* (dobry).
p2 | Quero ___ pão. | mais | więcej, bardziej | Chcę więcej chleba. | „Więcej” to *mais*. Nie myl z *mas* (ale).
p2 | Chá ___ leite? | ou | lub, czy | Herbata czy mleko? | Wybór między dwiema rzeczami to *ou*.
p2 | ___ sei. | Já | już | Już wiem. | „Już” to *já*.
p2 | Eu ___ vou. | também | też | Ja też idę. | „Też” to *também*, a w zdaniu przeczącym *também não*.
p2 | Quero ___ água. | só / apenas | tylko | Chcę tylko wody. | „Tylko” to *só*.
p2 | Ela canta ___. | mal | źle | Ona źle śpiewa. | Czasownik określa *mal* (źle), a rzeczownik *mau* (zły).
p2 | Não quero ___. | nada | nic | Nic nie chcę. | „Nic” to *nada*, a przed czasownikiem zostaje *não*.
p2 | Está ___ bem. | tudo | wszystko | Wszystko w porządku. | „Wszystko” to niezmienne *tudo*.
p2 | Tenho ___ fome. | muita | dużo | Jestem bardzo głodny. | *Muita* dopasowuje się do rzeczownika żeńskiego.
p2 | Há ___ carros. | muitos | dużo, wielu | Jest dużo samochodów. | *Muitos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | Tens ___ amigas? | muitas | dużo, wiele | Masz dużo przyjaciółek? | *Muitas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | Durmo ___. | pouco | mało | Mało śpię. | Przy czasowniku i męskim rzeczowniku w liczbie pojedynczej: *pouco*.
p2 | Tenho ___ sorte. | pouca | mało | Mam mało szczęścia. | *Pouca* dopasowuje się do rzeczownika żeńskiego.
p2 | Ela ___ chora. | nunca | nigdy | Ona nigdy nie płacze. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*.
p2 | ___ tenho tempo. | Ainda | jeszcze, wciąż | Mam jeszcze czas. | „Jeszcze” to *ainda*.
p2 | Há ___ turistas. | poucos | mało, niewielu | Jest mało turystów. | *Poucos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | Tenho ___ flores. | poucas | mało, niewiele | Mam mało kwiatów. | *Poucas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | O Rui ___ a Ana. | e | i | Rui i Ana. | „I” to *e* bez akcentu, bo *é* znaczy „jest”.
p2 | Ele chega ___ tarde. | sempre | zawsze | On zawsze przychodzi późno. | „Zawsze” to *sempre*.
p2 | É caro ___ bom. | mas | ale | To drogie, ale dobre. | „Ale” to *mas*. Nie myl z *mais* (więcej).
p2 | Bebo ___ café à tarde. | pouco | mało | Po południu piję mało kawy. | Przy czasowniku i męskim rzeczowniku w liczbie pojedynczej: *pouco*.
p2 | A água do mar está ___ fria. | muito | dużo, bardzo | Woda w morzu jest bardzo zimna. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*.
p2 | Tomo ___ o pequeno-almoço em casa. | sempre | zawsze | Zawsze jem śniadanie w domu. | „Zawsze” to *sempre*.
p2 | Queres jantar em casa ___ fora? | ou | lub, czy | Chcesz zjeść kolację w domu czy na mieście? | Wybór między dwiema rzeczami to *ou*.
p2 | Ela ___ bebe vinho ao almoço. | nunca | nigdy | Ona nigdy nie pije wina do obiadu. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*.
p2 | Os meus filhos comem ___. | tudo | wszystko | Moje dzieci jedzą wszystko. | „Wszystko” to niezmienne *tudo*.
p2 | Eu estudo ___ as crianças dormem. | quando | kiedy, gdy | Uczę się, kiedy dzieci śpią. | „Kiedy” to *quando*.
p2 | Há ___ árvores nesta rua. | poucas | mało, niewiele | Na tej ulicy jest mało drzew. | *Poucas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | O bebé ___ não fala. | ainda | jeszcze, wciąż | Dzidziuś jeszcze nie mówi. | „Jeszcze” to *ainda*.
p2 | Nós ___ não temos carro. | também | też | My też nie mamy samochodu. | „Też” to *também*, a w zdaniu przeczącym *também não*.
p2 | Eu leio ___ livros no verão. | muitos | dużo, wielu | Latem czytam dużo książek. | *Muitos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | A Eva está feliz ___ tem férias. | porque / por que | bo, ponieważ | Eva jest szczęśliwa, bo ma urlop. | Przyczynę wprowadza *porque*.
p2 | Vou ao ginásio ___ as semanas. | todas | wszystkie, każda | Chodzę co tydzień na siłownię. | *Todas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej.
p2 | Ele fala português ___ bem. | muito | dużo, bardzo | On bardzo dobrze mówi po portugalsku. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*.
p2 | Hoje há ___ gente no mercado. | pouca | mało | Dziś na targu jest mało ludzi. | *Pouca* dopasowuje się do rzeczownika żeńskiego.
p2 | Compro pão ___ leite todos os dias. | e | i | Codziennie kupuję chleb i mleko. | „I” to *e* bez akcentu, bo *é* znaczy „jest”.
p2 | A Sara fala ___ mas trabalha muito. | pouco | mało | Sara mało mówi, ale dużo pracuje. | Przy czasowniku i męskim rzeczowniku w liczbie pojedynczej: *pouco*.
p2 | Tenho ___ amigos nesta cidade. | poucos | mało, niewielu | Mam w tym mieście niewielu przyjaciół. | *Poucos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej.
p2 | Este hotel é ___ barato. | mais | więcej, bardziej | Ten hotel jest tańszy. | „Więcej” to *mais*. Nie myl z *mas* (ale).
p2 | O João chega ___ cedo ao trabalho. | sempre | zawsze | João zawsze przychodzi do pracy wcześnie. | „Zawsze” to *sempre*.
p2 | Eu ___ conheço esta cidade. | já | już | Już znam to miasto. | „Już” to *já*.
p2 | Temos ___ dois quartos em casa. | só / apenas | tylko | Mamy w domu tylko dwa pokoje. | „Tylko” to *só*.
p2 | Hoje durmo ___ por causa do calor. | mal | źle | Dziś źle śpię z powodu upału. | Czasownik określa *mal* (źle), a rzeczownik *mau* (zły).
p2 | Telefono sempre à mãe ___ chego. | quando | kiedy, gdy | Zawsze dzwonię do mamy, kiedy przychodzę. | „Kiedy” to *quando*.
u3 | a sopa é muito boa | Zupa jest bardzo dobra. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*. | muita
u3 | fala mais devagar, por favor | Mów wolniej, proszę. | „Więcej” to *mais*. Nie myl z *mas* (ale). | mas
u3 | trabalho todos os dias / todos os dias trabalho | Pracuję codziennie. | *Todos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | todo
u3 | ela sai todas as noites | Ona wychodzi co wieczór. | *Todas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | todo
u3 | como fruta e legumes | Jem owoce i warzywa. | „I” to *e* bez akcentu, bo *é* znaczy „jest”. | mas
u3 | ela lê quando tem tempo | Ona czyta, kiedy ma czas. | „Kiedy” to *quando*. | onde
u3 | estou cansado mas feliz | Jestem zmęczony, ale szczęśliwy. | „Ale” to *mas*. Nie myl z *mais* (więcej). | mais
u3 | ele já não mora aqui / aqui ele já não mora | On już tu nie mieszka. | „Już” to *já*. | ainda
u3 | a minha irmã também fala inglês | Moja siostra też mówi po angielsku. | „Też” to *também*, a w zdaniu przeczącym *também não*. | sempre
u3 | o Pedro dorme muito ao domingo / ao domingo o Pedro dorme muito | Pedro dużo śpi w niedziele. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*. | muita
u3 | bebes café ou chá de manhã? / de manhã bebes café ou chá? | Pijesz rano kawę czy herbatę? | Wybór między dwiema rzeczami to *ou*. | mas
u3 | não saio porque está frio | Nie wychodzę, bo jest zimno. | Przyczynę wprowadza *porque*. | mas
u3 | todas as lojas estão fechadas | Wszystkie sklepy są zamknięte. | *Todas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | todo
u3 | todos os meus amigos falam inglês | Wszyscy moi przyjaciele mówią po angielsku. | *Todos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | todo
u3 | a Rita ainda está no trabalho / no trabalho a Rita ainda está | Rita jest jeszcze w pracy. | „Jeszcze” to *ainda*. | sempre
u3 | tenho muito trabalho esta semana / esta semana tenho muito trabalho | Mam w tym tygodniu dużo pracy. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*. | muita
u3 | nós nunca comemos carne | Nigdy nie jemy mięsa. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*. | sempre
u3 | o teu irmão cozinha muito bem | Twój brat bardzo dobrze gotuje. | Czasownik określa *bem* (dobrze), a rzeczownik *bom* (dobry). | bom
u3 | há muitas pessoas na praia / na praia há muitas pessoas | Na plaży jest dużo ludzi. | *Muitas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | muito
u3 | eu gosto mais de peixe | Ja bardziej lubię ryby. | „Więcej” to *mais*. Nie myl z *mas* (ale). | mas
u3 | esta loja é menos cara | Ten sklep jest mniej drogi. | „Mniej” to *menos*. | mais
u3 | o comboio já está na estação / na estação o comboio já está | Pociąg jest już na dworcu. | „Już” to *já*. | ainda
u3 | vou a pé porque não tenho carro | Idę pieszo, bo nie mam samochodu. | Przyczynę wprowadza *porque*. | mas
u3 | o apartamento é pequeno mas muito bonito | Mieszkanie jest małe, ale bardzo ładne. | „Ale” to *mas*. Nie myl z *mais* (więcej). | mais
u3 | bebo pouco café à tarde / à tarde bebo pouco café | Po południu piję mało kawy. | Przy czasowniku i męskim rzeczowniku w liczbie pojedynczej: *pouco*. | pouca
u3 | a água do mar está muito fria | Woda w morzu jest bardzo zimna. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*. | muita
u3 | tomo sempre o pequeno-almoço em casa / em casa tomo sempre o pequeno-almoço | Zawsze jem śniadanie w domu. | „Zawsze” to *sempre*. | nunca
u3 | queres jantar em casa ou fora? / em casa ou fora queres jantar? | Chcesz zjeść kolację w domu czy na mieście? | Wybór między dwiema rzeczami to *ou*. | mas
u3 | ela nunca bebe vinho ao almoço / ao almoço ela nunca bebe vinho | Ona nigdy nie pije wina do obiadu. | Gdy *nunca* stoi przed czasownikiem, nie dodajesz *não*. | sempre
u3 | os meus filhos comem tudo | Moje dzieci jedzą wszystko. | „Wszystko” to niezmienne *tudo*. | nada
u3 | eu estudo quando as crianças dormem | Uczę się, kiedy dzieci śpią. | „Kiedy” to *quando*. | onde
u3 | há poucas árvores nesta rua / nesta rua há poucas árvores | Na tej ulicy jest mało drzew. | *Poucas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | pouco
u3 | o bebé ainda não fala | Dzidziuś jeszcze nie mówi. | „Jeszcze” to *ainda*. | sempre
u3 | nós também não temos carro | My też nie mamy samochodu. | „Też” to *também*, a w zdaniu przeczącym *também não*. | sempre
u3 | eu leio muitos livros no verão / no verão eu leio muitos livros | Latem czytam dużo książek. | *Muitos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | muito
u3 | a Eva está feliz porque tem férias | Eva jest szczęśliwa, bo ma urlop. | Przyczynę wprowadza *porque*. | mas
u3 | vou ao ginásio todas as semanas | Chodzę co tydzień na siłownię. | *Todas* dopasowuje się do rzeczownika żeńskiego w liczbie mnogiej. | todo
u3 | ele fala português muito bem | On bardzo dobrze mówi po portugalsku. | Przy czasowniku, przymiotniku i męskim rzeczowniku w liczbie pojedynczej: *muito*. | muita
u3 | hoje há pouca gente no mercado / há pouca gente no mercado hoje / no mercado hoje há pouca gente | Dziś na targu jest mało ludzi. | *Pouca* dopasowuje się do rzeczownika żeńskiego. | pouco
u3 | compro pão e leite todos os dias / todos os dias compro pão e leite | Codziennie kupuję chleb i mleko. | „I” to *e* bez akcentu, bo *é* znaczy „jest”. | mas
u3 | a Sara fala pouco mas trabalha muito | Sara mało mówi, ale dużo pracuje. | Przy czasowniku i męskim rzeczowniku w liczbie pojedynczej: *pouco*. | pouca
u3 | tenho poucos amigos nesta cidade / nesta cidade tenho poucos amigos | Mam w tym mieście niewielu przyjaciół. | *Poucos* dopasowuje się do rzeczownika męskiego w liczbie mnogiej. | pouco
u3 | este hotel é mais barato | Ten hotel jest tańszy. | „Więcej” to *mais*. Nie myl z *mas* (ale). | mas
u3 | o João chega sempre cedo ao trabalho / ao trabalho o João chega sempre cedo | João zawsze przychodzi do pracy wcześnie. | „Zawsze” to *sempre*. | nunca
u3 | eu já conheço esta cidade | Już znam to miasto. | „Już” to *já*. | ainda
u3 | temos só dois quartos em casa / em casa temos só dois quartos | Mamy w domu tylko dwa pokoje. | „Tylko” to *só*. | também
u3 | hoje durmo mal por causa do calor / durmo mal por causa do calor hoje | Dziś źle śpię z powodu upału. | Czasownik określa *mal* (źle), a rzeczownik *mau* (zły). | mau
u3 | telefono sempre à mãe quando chego / à mãe quando chego telefono sempre | Zawsze dzwonię do mamy, kiedy przychodzę. | „Kiedy” to *quando*. | onde
@ przeszlosc
w | Ontem eu ___ peixe. | comi | como, comeu, comia | Wczoraj jadłem rybę. | Czynność zakończona. Czasowniki na *-er* mają dla *eu* końcówkę *-i*.
w | Ela ___ com a Ana ontem. | falou | falei, fala, falaste | Ona rozmawiała wczoraj z Aną. | Końcówka *-ou* to *ele / ela*.
w | Nós ___ à praia no sábado. | fomos | fui, vamos, foram | W sobotę poszliśmy na plażę. | *Ir* w przeszłości dla *nós* to *fomos*.
w | O filme ___ muito bom. | foi | foste, fomos, fui | Film był bardzo dobry. | *Ser* i *ir* mają te same formy, tutaj to *ser*.
w | O que ___ ontem? | fizeste | fazes, fiz, fez | Co wczoraj robiłeś? | *Fazer* w przeszłości dla *tu* to *fizeste*.
p | Eu ___ em casa ontem. | estive | estar | Byłem wczoraj w domu. | *Estar* w przeszłości dla *eu* to *estive*.
p | Eles ___ um carro novo. | compraram | comprar, przeszłość | Oni kupili nowy samochód. | Końcówka przeszła dla *eles* to *-aram*.
p | Tu ___ a janela? | abriste | abrir, przeszłość | Otworzyłeś okno? | Czasowniki na *-ir* mają dla *tu* końcówkę *-iste*.
p | Ontem nós ___ com o professor. | falámos | falar, przeszłość | Wczoraj rozmawialiśmy z nauczycielem. | W Portugalii akcent odróżnia przeszłe *falámos* od teraźniejszego *falamos*.
u | ontem fui ao cinema com ela / fui ao cinema com ela ontem / ontem fui com ela ao cinema / fui ontem ao cinema com ela | Wczoraj poszedłem z nią do kina. | *Fui* to przeszłość od *ir*.
u | ele fez um bolo de chocolate | On zrobił ciasto czekoladowe. | *Fez* z *z* i *e* to *ele*, a *fiz* to *eu*.
w1 | Tu ___ bem? | comeste | comeram, comemos, comi | Dobrze zjadłeś? | Dla *tu* czasowniki na *-er* mają w przeszłości końcówkę *-este*.
w1 | Ela ___ pão. | comprou | comprámos, compraram, compraste | Ona kupiła chleb. | Dla *ele / ela* czasowniki na *-ar* mają w przeszłości końcówkę *-ou*.
w1 | Nós ___ água. | bebemos | bebeste, beberam, bebeu | Wypiliśmy wodę. | Dla *nós* czasowniki na *-er* mają w przeszłości końcówkę *-emos*.
w1 | Eles ___ ontem. | partiram | partimos, partiste, parti | Oni wyjechali wczoraj. | Dla *eles / elas / vocês* czasowniki na *-ir* mają w przeszłości końcówkę *-iram*.
w1 | Eu ___ muito. | trabalhei | trabalhaste, trabalhámos, trabalhou | Dużo pracowałem. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
w1 | Vocês ___? | gostaram | gostei, gostámos, gostou | Podobało wam się? | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*.
w1 | Ela ___ sorte. | teve | tiveram, tivemos, tive | Ona miała szczęście. | *Ter* w czasie przeszłym w formie *ele / ela* to *teve*.
w1 | Nós ___ tarde. | jantámos | jantou, jantei, jantaram | Zjedliśmy kolację późno. | Dla *nós* czasowniki na *-ar* mają w przeszłości końcówkę *-ámos*.
w1 | Eles ___ bem. | cantaram | cantou, cantámos, cantei | Oni dobrze zaśpiewali. | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*.
w1 | Ele ___ muito. | dormiu | dormi, dormiste, dormimos | On długo spał. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*.
w1 | Eu ___ flores. | comprei | comprou, compraste, compraram | Kupiłem kwiaty. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
w1 | Ela ___ doente. | esteve | estive, estiveste, estiveram | Ona była chora. | *Estar* w czasie przeszłym w formie *ele / ela* to *esteve*.
w1 | Eu ___ com ela. | falei | falámos, falaste, falou | Rozmawiałem z nią. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
w1 | Eu ___ ao banco. | fui | foi, foram, foste | Poszedłem do banku. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
w1 | Tu ___ à festa? | foste | foi, fomos, foram | Byłeś na przyjęciu? | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
w1 | Ele ___ a porta. | abriu | abriste, abri, abrimos | On otworzył drzwi. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*.
w1 | Eu ___ um bolo. | fiz | fez, fizeram, fizeste | Zrobiłem ciasto. | *Fazer* w czasie przeszłym w formie *eu* to *fiz*.
w1 | Tu ___ o filme? | viste | vi, viu, vimos | Widziałeś film? | *Ver* w czasie przeszłym w formie *tu* to *viste*.
w1 | O jogo ___ bom. | foi | fui, foste, fomos | Mecz był dobry. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ser*.
w1 | Eu ___ as chaves. | perdi | perdeste, perdemos, perdeu | Zgubiłem klucze. | Dla *eu* czasowniki na *-er* mają w przeszłości końcówkę *-i*.
w1 | Tu ___ com o Rui? | falaste | falámos, falou, falei | Rozmawiałeś z Ruim? | Dla *tu* czasowniki na *-ar* mają w przeszłości końcówkę *-aste*.
w1 | Nós ___ o mar. | vimos | viu, viste, vi | Widzieliśmy morze. | *Ver* w czasie przeszłym w formie *nós* to *vimos*.
w1 | Eles ___ a casa. | venderam | vendeste, vendemos, vendi | Oni sprzedali dom. | Dla *eles / elas / vocês* czasowniki na *-er* mają w przeszłości końcówkę *-eram*.
w1 | Eu ___ dois cafés hoje. | bebi | bebeste, bebemos, beberam | Wypiłem dziś dwie kawy. | Dla *eu* czasowniki na *-er* mają w przeszłości końcówkę *-i*.
w1 | Ontem ___ às cinco. | acordei | acordaram, acordou, acordaste | Wczoraj obudziłem się o piątej. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
w1 | A Ana ___ uma carta. | escreveu | escrevemos, escrevi, escreveram | Ana napisała list. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*.
w1 | Nós ___ o castelo ontem. | visitámos | visitou, visitaram, visitei | Wczoraj zwiedziliśmy zamek. | Dla *nós* czasowniki na *-ar* mają w przeszłości końcówkę *-ámos*.
w1 | Vocês ___ a Lisboa de comboio? | foram | fomos, foi, fui | Pojechaliście do Lizbony pociągiem? | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
w1 | Eu ___ a conta. | paguei | pagámos, pagaste, pagou | Zapłaciłem rachunek. | *Pagar* w czasie przeszłym w formie *eu* to *paguei*.
w1 | O comboio ___ às oito. | chegou | chegaste, chegaram, cheguei | Pociąg przyjechał o ósmej. | *Chegar* w czasie przeszłym w formie *ele / ela* to *chegou*.
w1 | Eles ___ aula ontem. | tiveram | teve, tiveste, tivemos | Oni mieli wczoraj lekcję. | *Ter* w czasie przeszłym w formie *eles / elas / vocês* to *tiveram*.
w1 | Tu ___ o jornal hoje? | compraste | comprou, comprámos, compraram | Kupiłeś dziś gazetę? | Dla *tu* czasowniki na *-ar* mają w przeszłości końcówkę *-aste*.
w1 | Eu ___ ténis no sábado. | joguei | jogou, jogaste, jogaram | W sobotę grałem w tenisa. | *Jogar* w czasie przeszłym w formie *eu* to *joguei*.
w1 | O Pedro ___ o telemóvel na praia. | perdeu | perdeste, perdemos, perderam | Pedro zgubił komórkę na plaży. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*.
w1 | Nós ___ bacalhau ontem à noite. | comemos | comeram, comeste, comeu | Wczoraj wieczorem jedliśmy dorsza. | Dla *nós* czasowniki na *-er* mają w przeszłości końcówkę *-emos*.
w1 | A minha avó ___ uma sopa ótima. | fez | fiz, fizeram, fizeste | Moja babcia zrobiła świetną zupę. | *Fazer* w czasie przeszłym w formie *ele / ela* to *fez*.
w1 | Eles ___ num hotel perto do mar. | ficaram | ficámos, ficou, fiquei | Oni zatrzymali się w hotelu blisko morza. | *Ficar* w czasie przeszłym w formie *eles / elas / vocês* to *ficaram*.
w1 | Eu ___ tarde ao trabalho. | cheguei | chegou, chegaram, chegámos | Spóźniłem się do pracy. | *Chegar* w czasie przeszłym w formie *eu* to *cheguei*.
w1 | Vocês ___ a minha mala? | viram | viste, viu, vimos | Widzieliście moją walizkę? | *Ver* w czasie przeszłym w formie *eles / elas / vocês* to *viram*.
w1 | A Marta ___ em Coimbra. | estudou | estudaste, estudámos, estudaram | Marta studiowała w Coimbrze. | Dla *ele / ela* czasowniki na *-ar* mają w przeszłości końcówkę *-ou*.
w1 | Tu ___ bem esta noite? | dormiste | dormiram, dormimos, dormiu | Dobrze spałeś tej nocy? | Dla *tu* czasowniki na *-ir* mają w przeszłości końcówkę *-iste*.
w1 | Os meus pais ___ para o Brasil. | viajaram | viajou, viajei, viajaste | Moi rodzice pojechali do Brazylii. | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*.
w1 | Eu ___ com os meus colegas. | almocei | almoçaste, almoçámos, almoçaram | Zjadłem obiad z kolegami. | *Almoçar* w czasie przeszłym w formie *eu* to *almocei*.
w1 | Nós ___ em Portugal no verão. | estivemos | estiveste, estive, estiveram | Latem byliśmy w Portugalii. | *Estar* w czasie przeszłym w formie *nós* to *estivemos*.
w1 | O Rui ___ ao médico na segunda-feira. | foi | fomos, fui, foram | Rui poszedł w poniedziałek do lekarza. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
w1 | As férias ___ muito curtas. | foram | fomos, foi, fui | Wakacje były bardzo krótkie. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ser*.
p2 | Ela ___ pão. | comprou | comprar, przeszłość | Ona kupiła chleb. | Dla *ele / ela* czasowniki na *-ar* mają w przeszłości końcówkę *-ou*.
p2 | Nós ___ água. | bebemos | beber, przeszłość | Wypiliśmy wodę. | Dla *nós* czasowniki na *-er* mają w przeszłości końcówkę *-emos*.
p2 | Eles ___ ontem. | partiram | partir, przeszłość | Oni wyjechali wczoraj. | Dla *eles / elas / vocês* czasowniki na *-ir* mają w przeszłości końcówkę *-iram*.
p2 | Eu ___ muito. | trabalhei | trabalhar, przeszłość | Dużo pracowałem. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
p2 | Vocês ___? | gostaram | gostar, przeszłość | Podobało wam się? | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*.
p2 | Ela ___ sorte. | teve | ter, przeszłość | Ona miała szczęście. | *Ter* w czasie przeszłym w formie *ele / ela* to *teve*.
p2 | Nós ___ tarde. | jantámos | jantar, przeszłość | Zjedliśmy kolację późno. | Dla *nós* czasowniki na *-ar* mają w przeszłości końcówkę *-ámos*.
p2 | Eles ___ bem. | cantaram | cantar, przeszłość | Oni dobrze zaśpiewali. | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*.
p2 | Ele ___ muito. | dormiu | dormir, przeszłość | On długo spał. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*.
p2 | Eu ___ flores. | comprei | comprar, przeszłość | Kupiłem kwiaty. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
p2 | Ela ___ doente. | esteve | estar, przeszłość | Ona była chora. | *Estar* w czasie przeszłym w formie *ele / ela* to *esteve*.
p2 | Eu ___ com ela. | falei | falar, przeszłość | Rozmawiałem z nią. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*.
p2 | Eu ___ ao banco. | fui | ir, przeszłość | Poszedłem do banku. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
p2 | Tu ___ à festa? | foste | ir, przeszłość | Byłeś na przyjęciu? | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
p2 | Ele ___ a porta. | abriu | abrir, przeszłość | On otworzył drzwi. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*.
p2 | Eu ___ um bolo. | fiz | fazer, przeszłość | Zrobiłem ciasto. | *Fazer* w czasie przeszłym w formie *eu* to *fiz*.
p2 | Tu ___ o filme? | viste | ver, przeszłość | Widziałeś film? | *Ver* w czasie przeszłym w formie *tu* to *viste*.
p2 | O jogo ___ bom. | foi | ser, przeszłość | Mecz był dobry. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ser*.
p2 | Eu ___ as chaves. | perdi | perder, przeszłość | Zgubiłem klucze. | Dla *eu* czasowniki na *-er* mają w przeszłości końcówkę *-i*.
p2 | Tu ___ com o Rui? | falaste | falar, przeszłość | Rozmawiałeś z Ruim? | Dla *tu* czasowniki na *-ar* mają w przeszłości końcówkę *-aste*.
p2 | Nós ___ o mar. | vimos | ver, przeszłość | Widzieliśmy morze. | *Ver* w czasie przeszłym w formie *nós* to *vimos*.
p2 | A Eva ___ uma prenda bonita. | recebeu | receber, przeszłość | Eva dostała ładny prezent. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*.
p2 | Nós ___ compras no centro. | fizemos | fazer, przeszłość | Zrobiliśmy zakupy w centrum. | *Fazer* w czasie przeszłym w formie *nós* to *fizemos*.
p2 | O João ___ guitarra na festa. | tocou | tocar, przeszłość | João grał na przyjęciu na gitarze. | *Tocar* w czasie przeszłym w formie *ele / ela* to *tocou*.
p2 | Eles ___ em minha casa ontem. | estiveram | estar, przeszłość | Oni byli wczoraj u mnie w domu. | *Estar* w czasie przeszłym w formie *eles / elas / vocês* to *estiveram*.
p2 | Eu ___ o teu irmão no mercado. | vi | ver, przeszłość | Widziałem twojego brata na targu. | *Ver* w czasie przeszłym w formie *eu* to *vi*.
p2 | Vocês ___ até tarde ontem? | trabalharam | trabalhar, przeszłość | Pracowaliście wczoraj do późna? | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*.
p2 | A loja ___ às nove da manhã. | abriu | abrir, przeszłość | Sklep otworzył się o dziewiątej rano. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*.
p2 | Tu ___ na praia no domingo? | estiveste | estar, przeszłość | Byłeś w niedzielę na plaży? | *Estar* w czasie przeszłym w formie *tu* to *estiveste*.
p2 | Os alunos ___ vinte palavras novas. | aprenderam | aprender, przeszłość | Uczniowie nauczyli się dwudziestu nowych słów. | Dla *eles / elas / vocês* czasowniki na *-er* mają w przeszłości końcówkę *-eram*.
p2 | Nós ___ as chaves no carro. | encontrámos | encontrar, przeszłość | Znaleźliśmy klucze w samochodzie. | Dla *nós* czasowniki na *-ar* mają w przeszłości końcówkę *-ámos*.
p2 | Eu ___ um exame na sexta-feira. | tive | ter, przeszłość | Miałem w piątek egzamin. | *Ter* w czasie przeszłym w formie *eu* to *tive*.
p2 | O avião ___ com uma hora de atraso. | partiu | partir, przeszłość | Samolot odleciał z godzinnym opóźnieniem. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*.
p2 | Eles ___ muitas perguntas ao professor. | fizeram | fazer, przeszłość | Oni zadali nauczycielowi dużo pytań. | *Fazer* w czasie przeszłym w formie *eles / elas / vocês* to *fizeram*.
p2 | Tu ___ o que ela disse? | ouviste | ouvir, przeszłość | Słyszałeś, co ona powiedziała? | Dla *tu* czasowniki na *-ir* mają w przeszłości końcówkę *-iste*.
p2 | Eu e a Rita ___ ao teatro. | fomos | ir, przeszłość | Ja i Rita poszłyśmy do teatru. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*.
p2 | O meu tio ___ o carro velho. | vendeu | vender, przeszłość | Mój wujek sprzedał stary samochód. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*.
p2 | Nós ___ muito frio à noite. | tivemos | ter, przeszłość | W nocy było nam bardzo zimno. | *Ter* w czasie przeszłym w formie *nós* to *tivemos*.
p2 | A Sara ___ um filme português. | viu | ver, przeszłość | Sara obejrzała portugalski film. | *Ver* w czasie przeszłym w formie *ele / ela* to *viu*.
p2 | Vocês ___ a garrafa toda? | beberam | beber, przeszłość | Wypiliście całą butelkę? | Dla *eles / elas / vocês* czasowniki na *-er* mają w przeszłości końcówkę *-eram*.
p2 | Eu ___ uma mensagem ao Tiago. | escrevi | escrever, przeszłość | Napisałem wiadomość do Tiago. | Dla *eu* czasowniki na *-er* mają w przeszłości końcówkę *-i*.
p2 | O jantar de ontem ___ muito caro. | foi | ser, przeszłość | Wczorajsza kolacja była bardzo droga. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ser*.
p2 | Os meus amigos ___ de Varsóvia ontem. | chegaram | chegar, przeszłość | Moi przyjaciele przyjechali wczoraj z Warszawy. | *Chegar* w czasie przeszłym w formie *eles / elas / vocês* to *chegaram*.
p2 | Eu ___ em casa no fim de semana. | fiquei | ficar, przeszłość | W weekend zostałem w domu. | *Ficar* w czasie przeszłym w formie *eu* to *fiquei*.
p2 | Tu ___ os bilhetes do museu? | pagaste | pagar, przeszłość | Zapłaciłeś za bilety do muzeum? | *Pagar* w czasie przeszłym w formie *tu* to *pagaste*.
u3 | eles venderam a casa | Oni sprzedali dom. | Dla *eles / elas / vocês* czasowniki na *-er* mają w przeszłości końcówkę *-eram*. | vendeste
u3 | eu bebi dois cafés hoje / hoje eu bebi dois cafés / eu bebi hoje dois cafés | Wypiłem dziś dwie kawy. | Dla *eu* czasowniki na *-er* mają w przeszłości końcówkę *-i*. | bebeste
u3 | ontem acordei às cinco / acordei às cinco ontem / acordei ontem às cinco / às cinco ontem acordei | Wczoraj obudziłem się o piątej. | Dla *eu* czasowniki na *-ar* mają w przeszłości końcówkę *-ei*. | acordaram
u3 | a Ana escreveu uma carta | Ana napisała list. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*. | escrevemos
u3 | nós visitámos o castelo ontem / ontem nós visitámos o castelo / nós visitámos ontem o castelo | Wczoraj zwiedziliśmy zamek. | Dla *nós* czasowniki na *-ar* mają w przeszłości końcówkę *-ámos*. | visitou
u3 | vocês foram a Lisboa de comboio? | Pojechaliście do Lizbony pociągiem? | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*. | fomos
u3 | eu paguei a conta | Zapłaciłem rachunek. | *Pagar* w czasie przeszłym w formie *eu* to *paguei*. | pagámos
u3 | o comboio chegou às oito / às oito o comboio chegou | Pociąg przyjechał o ósmej. | *Chegar* w czasie przeszłym w formie *ele / ela* to *chegou*. | chegaste
u3 | eles tiveram aula ontem / ontem eles tiveram aula / eles tiveram ontem aula | Oni mieli wczoraj lekcję. | *Ter* w czasie przeszłym w formie *eles / elas / vocês* to *tiveram*. | teve
u3 | tu compraste o jornal hoje? / hoje tu compraste o jornal? / tu compraste hoje o jornal? | Kupiłeś dziś gazetę? | Dla *tu* czasowniki na *-ar* mają w przeszłości końcówkę *-aste*. | comprou
u3 | eu joguei ténis no sábado / no sábado eu joguei ténis / eu joguei no sábado ténis | W sobotę grałem w tenisa. | *Jogar* w czasie przeszłym w formie *eu* to *joguei*. | jogou
u3 | o Pedro perdeu o telemóvel na praia / na praia o Pedro perdeu o telemóvel | Pedro zgubił komórkę na plaży. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*. | perdeste
u3 | nós comemos bacalhau ontem à noite / ontem à noite nós comemos bacalhau / nós comemos ontem à noite bacalhau / à noite nós comemos bacalhau ontem | Wczoraj wieczorem jedliśmy dorsza. | Dla *nós* czasowniki na *-er* mają w przeszłości końcówkę *-emos*. | comeram
u3 | a minha avó fez uma sopa ótima | Moja babcia zrobiła świetną zupę. | *Fazer* w czasie przeszłym w formie *ele / ela* to *fez*. | fiz
u3 | eles ficaram num hotel perto do mar / num hotel perto do mar eles ficaram | Oni zatrzymali się w hotelu blisko morza. | *Ficar* w czasie przeszłym w formie *eles / elas / vocês* to *ficaram*. | ficámos
u3 | eu cheguei tarde ao trabalho / ao trabalho eu cheguei tarde | Spóźniłem się do pracy. | *Chegar* w czasie przeszłym w formie *eu* to *cheguei*. | chegou
u3 | vocês viram a minha mala? | Widzieliście moją walizkę? | *Ver* w czasie przeszłym w formie *eles / elas / vocês* to *viram*. | viste
u3 | a Marta estudou em Coimbra / em Coimbra a Marta estudou | Marta studiowała w Coimbrze. | Dla *ele / ela* czasowniki na *-ar* mają w przeszłości końcówkę *-ou*. | estudaste
u3 | tu dormiste bem esta noite? | Dobrze spałeś tej nocy? | Dla *tu* czasowniki na *-ir* mają w przeszłości końcówkę *-iste*. | dormiram
u3 | os meus pais viajaram para o Brasil | Moi rodzice pojechali do Brazylii. | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*. | viajou
u3 | eu almocei com os meus colegas | Zjadłem obiad z kolegami. | *Almoçar* w czasie przeszłym w formie *eu* to *almocei*. | almoçaste
u3 | nós estivemos em Portugal no verão / no verão nós estivemos em Portugal / nós estivemos no verão em Portugal / em Portugal no verão nós estivemos | Latem byliśmy w Portugalii. | *Estar* w czasie przeszłym w formie *nós* to *estivemos*. | estiveste
u3 | o Rui foi ao médico na segunda-feira / na segunda-feira o Rui foi ao médico / o Rui foi na segunda-feira ao médico / ao médico na segunda-feira o Rui foi | Rui poszedł w poniedziałek do lekarza. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*. | fomos
u3 | as férias foram muito curtas | Wakacje były bardzo krótkie. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ser*. | fomos
u3 | a Eva recebeu uma prenda bonita | Eva dostała ładny prezent. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*. | receberam
u3 | nós fizemos compras no centro / no centro nós fizemos compras | Zrobiliśmy zakupy w centrum. | *Fazer* w czasie przeszłym w formie *nós* to *fizemos*. | fizeram
u3 | o João tocou guitarra na festa / na festa o João tocou guitarra | João grał na przyjęciu na gitarze. | *Tocar* w czasie przeszłym w formie *ele / ela* to *tocou*. | toquei
u3 | eles estiveram em minha casa ontem / ontem eles estiveram em minha casa / eles estiveram ontem em minha casa / em minha casa ontem eles estiveram | Oni byli wczoraj u mnie w domu. | *Estar* w czasie przeszłym w formie *eles / elas / vocês* to *estiveram*. | estiveste
u3 | eu vi o teu irmão no mercado / no mercado eu vi o teu irmão | Widziałem twojego brata na targu. | *Ver* w czasie przeszłym w formie *eu* to *vi*. | viste
u3 | vocês trabalharam até tarde ontem? / ontem vocês trabalharam até tarde? / vocês trabalharam ontem até tarde? | Pracowaliście wczoraj do późna? | Dla *eles / elas / vocês* czasowniki na *-ar* mają w przeszłości końcówkę *-aram*. | trabalhou
u3 | a loja abriu às nove da manhã / às nove da manhã a loja abriu | Sklep otworzył się o dziewiątej rano. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*. | abriste
u3 | tu estiveste na praia no domingo? / no domingo tu estiveste na praia? / tu estiveste no domingo na praia? / na praia no domingo tu estiveste? | Byłeś w niedzielę na plaży? | *Estar* w czasie przeszłym w formie *tu* to *estiveste*. | estiveram
u3 | os alunos aprenderam vinte palavras novas | Uczniowie nauczyli się dwudziestu nowych słów. | Dla *eles / elas / vocês* czasowniki na *-er* mają w przeszłości końcówkę *-eram*. | aprendeste
u3 | nós encontrámos as chaves no carro / no carro nós encontrámos as chaves | Znaleźliśmy klucze w samochodzie. | Dla *nós* czasowniki na *-ar* mają w przeszłości końcówkę *-ámos*. | encontrou
u3 | eu tive um exame na sexta-feira / na sexta-feira eu tive um exame / eu tive na sexta-feira um exame | Miałem w piątek egzamin. | *Ter* w czasie przeszłym w formie *eu* to *tive*. | teve
u3 | o avião partiu com uma hora de atraso | Samolot odleciał z godzinnym opóźnieniem. | Dla *ele / ela* czasowniki na *-ir* mają w przeszłości końcówkę *-iu*. | parti
u3 | eles fizeram muitas perguntas ao professor / ao professor eles fizeram muitas perguntas | Oni zadali nauczycielowi dużo pytań. | *Fazer* w czasie przeszłym w formie *eles / elas / vocês* to *fizeram*. | fez
u3 | tu ouviste o que ela disse? | Słyszałeś, co ona powiedziała? | Dla *tu* czasowniki na *-ir* mają w przeszłości końcówkę *-iste*. | ouviu
u3 | eu e a Rita fomos ao teatro / ao teatro eu e a Rita fomos | Ja i Rita poszłyśmy do teatru. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ir*. | foi
u3 | o meu tio vendeu o carro velho | Mój wujek sprzedał stary samochód. | Dla *ele / ela* czasowniki na *-er* mają w przeszłości końcówkę *-eu*. | vendeste
u3 | nós tivemos muito frio à noite / à noite nós tivemos muito frio / nós tivemos à noite muito frio | W nocy było nam bardzo zimno. | *Ter* w czasie przeszłym w formie *nós* to *tivemos*. | tive
u3 | a Sara viu um filme português | Sara obejrzała portugalski film. | *Ver* w czasie przeszłym w formie *ele / ela* to *viu*. | viste
u3 | vocês beberam a garrafa toda? | Wypiliście całą butelkę? | Dla *eles / elas / vocês* czasowniki na *-er* mają w przeszłości końcówkę *-eram*. | bebi
u3 | eu escrevi uma mensagem ao Tiago / ao Tiago eu escrevi uma mensagem | Napisałem wiadomość do Tiago. | Dla *eu* czasowniki na *-er* mają w przeszłości końcówkę *-i*. | escrevemos
u3 | o jantar de ontem foi muito caro | Wczorajsza kolacja była bardzo droga. | *Ser* i *ir* mają w tym czasie te same formy, tutaj chodzi o *ser*. | foram
u3 | os meus amigos chegaram de Varsóvia ontem / ontem os meus amigos chegaram de Varsóvia / os meus amigos chegaram ontem de Varsóvia | Moi przyjaciele przyjechali wczoraj z Warszawy. | *Chegar* w czasie przeszłym w formie *eles / elas / vocês* to *chegaram*. | chegou
u3 | eu fiquei em casa no fim de semana / no fim de semana eu fiquei em casa / eu fiquei no fim de semana em casa / em casa no fim de semana eu fiquei | W weekend zostałem w domu. | *Ficar* w czasie przeszłym w formie *eu* to *fiquei*. | ficaste
u3 | tu pagaste os bilhetes do museu? | Zapłaciłeś za bilety do muzeum? | *Pagar* w czasie przeszłym w formie *tu* to *pagaste*. | pagou
@ liczebniki
w | Tenho ___ irmãs. | duas | dois, dos, doas | Mam dwie siostry. | „Dwa” ma rodzaj: *dois / duas*.
p | 23: vinte e ___ | três | słownie | dwadzieścia trzy | Dziesiątki i jedności łączy *e*.
p | 16: ___ | dezasseis | słownie | szesnaście | W Portugalii *dezasseis*, w Brazylii *dezesseis*.
w1 | Tenho ___ gatos. | três | quatro, cinco, zero | Mam trzy koty. | 3 to *três*.
w1 | São ___ euros. | cinco | um, dois, seis | To będzie pięć euro. | 5 to *cinco*.
w1 | Tenho ___ irmãos. | dois | duas, dos, doas | Mam dwóch braci. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
w1 | Quero ___ maçãs. | duas | dois, dos, doas | Chcę dwa jabłka. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
w1 | Há ___ cadeiras. | sete | três, dez, onze | Jest siedem krzeseł. | 7 to *sete*.
w1 | São ___ euros. | quarenta | trinta, dezanove, oitenta | To będzie czterdzieści euro. | 40 to *quarenta*.
w1 | Estão ___ graus. | zero | um, quatro, dois | Jest zero stopni. | 0 to *zero*.
w1 | Quero ___ café. | um | uma, uns, umas | Poproszę jedną kawę. | „Jeden” ma rodzaj: *um* przy męskim, *uma* przy żeńskim.
w1 | Somos ___. | quatro | três, um, seis | Jest nas czworo. | 4 to *quatro*.
w1 | Vinte ___ um. | e | mais, de, com | Dwadzieścia jeden. | Setki, dziesiątki i jedności łączy *e*.
w1 | Trinta e ___. | seis | cinco, quatro, nove | Trzydzieści sześć. | 6 to *seis*.
w1 | Quarenta e ___. | oito | dez, onze, sete | Czterdzieści osiem. | 8 to *oito*.
w1 | Cinquenta ___ dois. | e | mais, de, com | Pięćdziesiąt dwa. | Setki, dziesiątki i jedności łączy *e*.
w1 | Sessenta e ___. | nove | sete, oito, cinco | Sześćdziesiąt dziewięć. | 9 to *nove*.
w1 | ___ e um. | Cento | Cem, Centos, Cento de | Sto jeden. | Od 101 do 199 mówi się *cento e…*.
w1 | ___ e dez. | Duzentos | Novecentos, Quinhentos, Seiscentos | Dwieście dziesięć. | 200 to *duzentos*. Przy rzeczowniku żeńskim: *duzentas*.
w1 | Trezentos ___ cinco. | e | mais, de, com | Trzysta pięć. | Setki, dziesiątki i jedności łączy *e*.
w1 | ___ e vinte. | Quinhentos | Setecentos, Quatrocentos, Novecentos | Pięćset dwadzieścia. | 500 to *quinhentos*. Przy rzeczowniku żeńskim: *quinhentas*.
w1 | ___ e cem. | Mil | Um mil, Mils, Milhão | Tysiąc sto. | *Mil* się nie odmienia i nie ma przed sobą *um*.
w1 | A ___ rua. | primeira | primeiro, oitava, décima | Pierwsza ulica. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *primeira*.
w1 | O ___ andar. | segundo | segunda, décimo, quinto | Drugie piętro. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *segundo*.
w1 | O ___ dia. | terceiro | terceira, oitavo, sexto | Trzeci dzień. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *terceiro*.
w1 | O livro custa ___ euros. | doze | catorze, dez, dezasseis | Książka kosztuje dwanaście euro. | 12 to *doze*.
w1 | Ela tem ___ anos. | quinze | dezanove, dezassete, dezoito | Ona ma piętnaście lat. | 15 to *quinze*.
w1 | Ele tem ___ anos. | vinte | quarenta, sessenta, dezasseis | On ma dwadzieścia lat. | 20 to *vinte*.
w1 | O meu pai tem ___ anos. | cinquenta | setenta, oitenta, quarenta | Mój tata ma pięćdziesiąt lat. | 50 to *cinquenta*.
w1 | A minha avó tem ___ anos. | setenta | sessenta, cem, oitenta | Moja babcia ma siedemdziesiąt lat. | 70 to *setenta*.
w1 | O hotel tem ___ quartos. | cem | cento, centos, um cem | Hotel ma sto pokoi. | Równo sto to *cem*. *Cento* stoi tylko przed mniejszą liczbą.
w1 | Queria ___ cerveja e dois cafés. | uma | um, umas, uns | Poproszę jedno piwo i dwie kawy. | „Jeden” ma rodzaj: *um* przy męskim, *uma* przy żeńskim.
w1 | Compro ___ garrafas de água. | duas | dois, dos, doas | Kupuję dwie butelki wody. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
w1 | O bilhete custa ___ euros. | dezoito | dezassete, vinte, dezanove | Bilet kosztuje osiemnaście euro. | 18 to *dezoito*. To pisownia używana w Portugalii.
w1 | Moro no número ___ desta rua. | dezassete | quinze, vinte, dezanove | Mieszkam pod numerem siedemnastym na tej ulicy. | 17 to *dezassete*. To pisownia używana w Portugalii.
w1 | O meu irmão tem ___ anos. | dezanove | trinta, dezasseis, vinte | Mój brat ma dziewiętnaście lat. | 19 to *dezanove*. To pisownia używana w Portugalii.
w1 | Eles têm ___ filhos e uma filha. | dois | duas, dos, doas | Oni mają dwóch synów i córkę. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
w1 | O jantar custa ___ e cinco euros. | trinta | quarenta, sessenta, dezanove | Kolacja kosztuje trzydzieści pięć euro. | 30 to *trinta*.
w1 | A minha tia tem ___ e um anos. | oitenta | quarenta, setenta, sessenta | Moja ciocia ma osiemdziesiąt jeden lat. | 80 to *oitenta*.
w1 | Há ___ alunos na sala. | treze | doze, dezasseis, catorze | W klasie jest trzynastu uczniów. | 13 to *treze*.
w1 | O apartamento tem ___ casas de banho. | duas | dois, dos, doas | Mieszkanie ma dwie łazienki. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
w1 | Este carro custa dez ___ euros. | mil | um mil, mils, milhão | Ten samochód kosztuje dziesięć tysięcy euro. | *Mil* się nie odmienia i nie ma przed sobą *um*.
w1 | Compro ___ ovos e um pão. | dez | doze, seis, oito | Kupuję dziesięć jajek i chleb. | 10 to *dez*.
w1 | Há ___ pessoas na sala. | dezasseis | quinze, dezanove, dezoito | W pokoju jest szesnaście osób. | 16 to *dezasseis*. To pisownia używana w Portugalii.
w1 | O avô tem ___ anos. | noventa | cem, cinquenta, sessenta | Dziadek ma dziewięćdziesiąt lat. | 90 to *noventa*.
w1 | A mala custa ___ euros. | sessenta | vinte, setenta, quarenta | Walizka kosztuje sześćdziesiąt euro. | 60 to *sessenta*.
w1 | Tenho vinte e ___ canetas. | uma | um, umas, uns | Mam dwadzieścia jeden długopisów. | „Jeden” ma rodzaj: *um* przy męskim, *uma* przy żeńskim.
w1 | O livro tem ___ páginas. | duzentas | duzentos, trezentas, quinhentas | Książka ma dwieście stron. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *duzentas*.
w1 | A renda custa ___ euros. | seiscentos | quinhentos, duzentos, oitocentos | Czynsz wynosi sześćset euro. | 600 to *seiscentos*. Przy rzeczowniku żeńskim: *seiscentas*.
p2 | Tenho ___ gatos. | três | 3 | Mam trzy koty. | 3 to *três*.
p2 | São ___ euros. | cinco | 5 | To będzie pięć euro. | 5 to *cinco*.
p2 | Tenho ___ irmãos. | dois | 2, rodzaj męski | Mam dwóch braci. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
p2 | Quero ___ maçãs. | duas | 2, rodzaj żeński | Chcę dwa jabłka. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim.
p2 | Há ___ cadeiras. | sete | 7 | Jest siedem krzeseł. | 7 to *sete*.
p2 | São ___ euros. | quarenta | 40 | To będzie czterdzieści euro. | 40 to *quarenta*.
p2 | Estão ___ graus. | zero | 0 | Jest zero stopni. | 0 to *zero*.
p2 | Quero ___ café. | um | 1, rodzaj męski | Poproszę jedną kawę. | „Jeden” ma rodzaj: *um* przy męskim, *uma* przy żeńskim.
p2 | Somos ___. | quatro | 4 | Jest nas czworo. | 4 to *quatro*.
p2 | Vinte ___ um. | e | spójnik | Dwadzieścia jeden. | Setki, dziesiątki i jedności łączy *e*.
p2 | Trinta e ___. | seis | 6 | Trzydzieści sześć. | 6 to *seis*.
p2 | Quarenta e ___. | oito | 8 | Czterdzieści osiem. | 8 to *oito*.
p2 | Cinquenta ___ dois. | e | spójnik | Pięćdziesiąt dwa. | Setki, dziesiątki i jedności łączy *e*.
p2 | Sessenta e ___. | nove | 9 | Sześćdziesiąt dziewięć. | 9 to *nove*.
p2 | ___ e um. | Cento | 100 w większej liczbie | Sto jeden. | Od 101 do 199 mówi się *cento e…*.
p2 | ___ e dez. | Duzentos | 200 | Dwieście dziesięć. | 200 to *duzentos*. Przy rzeczowniku żeńskim: *duzentas*.
p2 | Trezentos ___ cinco. | e | spójnik | Trzysta pięć. | Setki, dziesiątki i jedności łączy *e*.
p2 | ___ e vinte. | Quinhentos | 500 | Pięćset dwadzieścia. | 500 to *quinhentos*. Przy rzeczowniku żeńskim: *quinhentas*.
p2 | ___ e cem. | Mil | 1000 | Tysiąc sto. | *Mil* się nie odmienia i nie ma przed sobą *um*.
p2 | A ___ rua. | primeira | 1.ª | Pierwsza ulica. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *primeira*.
p2 | O ___ andar. | segundo | 2.º | Drugie piętro. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *segundo*.
p2 | O ___ dia. | terceiro | 3.º | Trzeci dzień. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *terceiro*.
p2 | Um quilo tem ___ gramas. | mil | 1000 | Kilogram ma tysiąc gramów. | *Mil* się nie odmienia i nie ma przed sobą *um*.
p2 | A cidade tem um ___ de pessoas. | milhão | 1 000 000 | Miasto ma milion mieszkańców. | Jeden milion to *um milhão*.
p2 | O país tem dez ___ de pessoas. | milhões | miliony | Kraj ma dziesięć milionów ludzi. | Od dwóch w górę *milhão* zmienia się w *milhões*.
p2 | A casa custa um milhão ___ euros. | de | po słowie „milion” | Dom kosztuje milion euro. | *Milhão* jest rzeczownikiem i łączy się przez *de*.
p2 | O bilhete de avião custa ___ euros. | cem | 100 | Bilet lotniczy kosztuje sto euro. | Równo sto to *cem*. *Cento* stoi tylko przed mniejszą liczbą.
p2 | Este é o meu ___ filho. | segundo | 2.º | To jest moje drugie dziecko. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *segundo*.
p2 | A farmácia fica na ___ rua. | terceira | 3.ª | Apteka jest na trzeciej ulicy. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *terceira*.
p2 | O elevador vai até ao ___ andar. | décimo | 10.º | Winda jedzie do dziesiątego piętra. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *décimo*.
p2 | Hoje é a nossa ___ aula. | quinta | 5.ª | Dziś jest nasza piąta lekcja. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *quinta*.
p2 | O escritório fica no ___ andar. | sexto | 6.º | Biuro jest na szóstym piętrze. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *sexto*.
p2 | Ela é a ___ filha do Rui. | segunda | 2.ª | Ona jest drugą córką Ruiego. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *segunda*.
p2 | A biblioteca tem ___ livros. | novecentos | 900 | Biblioteka ma dziewięćset książek. | 900 to *novecentos*. Przy rzeczowniku żeńskim: *novecentas*.
p2 | O dicionário tem ___ páginas. | setecentas | 700, rodzaj żeński | Słownik ma siedemset stron. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *setecentas*.
p2 | Na festa há ___ pessoas. | duzentas | 200, rodzaj żeński | Na przyjęciu jest dwieście osób. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *duzentas*.
p2 | O sofá custa ___ euros. | setecentos | 700 | Kanapa kosztuje siedemset euro. | 700 to *setecentos*. Przy rzeczowniku żeńskim: *setecentas*.
p2 | Tenho duzentos ___ trinta euros. | e | spójnik | Mam dwieście trzydzieści euro. | Setki, dziesiątki i jedności łączy *e*.
p2 | A aldeia tem ___ casas. | trezentas | 300, rodzaj żeński | Wieś ma trzysta domów. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *trezentas*.
p2 | O ___ dia da semana é sábado. | sétimo | 7.º | Siódmy dzień tygodnia to sobota. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *sétimo*.
p2 | O teu lugar é na ___ cadeira. | oitava | 8.ª | Twoje miejsce jest na ósmym krześle. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *oitava*.
p2 | A nossa casa é a ___ da rua. | nona | 9.ª | Nasz dom jest dziewiąty na tej ulicy. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *nona*.
p2 | Pago ___ euros por mês. | quatrocentos | 400 | Płacę czterysta euro na miesiąc. | 400 to *quatrocentos*. Przy rzeczowniku żeńskim: *quatrocentas*.
p2 | O carro velho custa dois ___ euros. | mil | 1000 | Stary samochód kosztuje dwa tysiące euro. | *Mil* się nie odmienia i nie ma przed sobą *um*.
p2 | A minha rua tem ___ e duas casas. | quarenta | 40 | Na mojej ulicy są czterdzieści dwa domy. | 40 to *quarenta*.
p2 | O teatro tem ___ cadeiras. | oitocentas | 800, rodzaj żeński | Teatr ma osiemset krzeseł. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *oitocentas*.
u3 | o livro custa doze euros | Książka kosztuje dwanaście euro. | 12 to *doze*. | catorze
u3 | ela tem quinze anos | Ona ma piętnaście lat. | 15 to *quinze*. | dezanove
u3 | ele tem vinte anos | On ma dwadzieścia lat. | 20 to *vinte*. | quarenta
u3 | o meu pai tem cinquenta anos | Mój tata ma pięćdziesiąt lat. | 50 to *cinquenta*. | setenta
u3 | a minha avó tem setenta anos | Moja babcia ma siedemdziesiąt lat. | 70 to *setenta*. | sessenta
u3 | o hotel tem cem quartos | Hotel ma sto pokoi. | Równo sto to *cem*. *Cento* stoi tylko przed mniejszą liczbą. | cento
u3 | queria uma cerveja e dois cafés | Poproszę jedno piwo i dwie kawy. | „Jeden” ma rodzaj: *um* przy męskim, *uma* przy żeńskim. | umas
u3 | compro duas garrafas de água | Kupuję dwie butelki wody. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim. | dois
u3 | o bilhete custa dezoito euros | Bilet kosztuje osiemnaście euro. | 18 to *dezoito*. To pisownia używana w Portugalii. | dezassete
u3 | moro no número dezassete desta rua | Mieszkam pod numerem siedemnastym na tej ulicy. | 17 to *dezassete*. To pisownia używana w Portugalii. | quinze
u3 | o meu irmão tem dezanove anos | Mój brat ma dziewiętnaście lat. | 19 to *dezanove*. To pisownia używana w Portugalii. | trinta
u3 | eles têm dois filhos e uma filha | Oni mają dwóch synów i córkę. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim. | duas
u3 | o jantar custa trinta e cinco euros | Kolacja kosztuje trzydzieści pięć euro. | 30 to *trinta*. | quarenta
u3 | a minha tia tem oitenta e um anos | Moja ciocia ma osiemdziesiąt jeden lat. | 80 to *oitenta*. | quarenta
u3 | há treze alunos na sala / na sala há treze alunos | W klasie jest trzynastu uczniów. | 13 to *treze*. | doze
u3 | o apartamento tem duas casas de banho | Mieszkanie ma dwie łazienki. | „Dwa” ma rodzaj: *dois* przy męskim, *duas* przy żeńskim. | dois
u3 | este carro custa dez mil euros | Ten samochód kosztuje dziesięć tysięcy euro. | *Mil* się nie odmienia i nie ma przed sobą *um*. | mils
u3 | compro dez ovos e um pão | Kupuję dziesięć jajek i chleb. | 10 to *dez*. | doze
u3 | há dezasseis pessoas na sala / na sala há dezasseis pessoas | W pokoju jest szesnaście osób. | 16 to *dezasseis*. To pisownia używana w Portugalii. | quinze
u3 | o avô tem noventa anos | Dziadek ma dziewięćdziesiąt lat. | 90 to *noventa*. | cem
u3 | a mala custa sessenta euros | Walizka kosztuje sześćdziesiąt euro. | 60 to *sessenta*. | vinte
u3 | tenho vinte e uma canetas | Mam dwadzieścia jeden długopisów. | „Jeden” ma rodzaj: *um* przy męskim, *uma* przy żeńskim. | umas
u3 | o livro tem duzentas páginas | Książka ma dwieście stron. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *duzentas*. | duzentos
u3 | a renda custa seiscentos euros | Czynsz wynosi sześćset euro. | 600 to *seiscentos*. Przy rzeczowniku żeńskim: *seiscentas*. | quinhentos
u3 | um quilo tem mil gramas | Kilogram ma tysiąc gramów. | *Mil* się nie odmienia i nie ma przed sobą *um*. | mils
u3 | a cidade tem um milhão de pessoas | Miasto ma milion mieszkańców. | Jeden milion to *um milhão*. | milhões
u3 | o país tem dez milhões de pessoas | Kraj ma dziesięć milionów ludzi. | Od dwóch w górę *milhão* zmienia się w *milhões*. | milhão
u3 | a casa custa um milhão de euros | Dom kosztuje milion euro. | *Milhão* jest rzeczownikiem i łączy się przez *de*. | com
u3 | o bilhete de avião custa cem euros | Bilet lotniczy kosztuje sto euro. | Równo sto to *cem*. *Cento* stoi tylko przed mniejszą liczbą. | cento
u3 | este é o meu segundo filho | To jest moje drugie dziecko. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *segundo*. | segunda
u3 | a farmácia fica na terceira rua / na terceira rua a farmácia fica | Apteka jest na trzeciej ulicy. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *terceira*. | terceiro
u3 | o elevador vai até ao décimo andar / ao décimo andar o elevador vai até | Winda jedzie do dziesiątego piętra. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *décimo*. | décima
u3 | hoje é a nossa quinta aula / é a nossa quinta aula hoje | Dziś jest nasza piąta lekcja. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *quinta*. | quinto
u3 | o escritório fica no sexto andar / no sexto andar o escritório fica | Biuro jest na szóstym piętrze. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *sexto*. | sexta
u3 | ela é a segunda filha do Rui | Ona jest drugą córką Ruiego. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *segunda*. | segundo
u3 | a biblioteca tem novecentos livros | Biblioteka ma dziewięćset książek. | 900 to *novecentos*. Przy rzeczowniku żeńskim: *novecentas*. | setecentos
u3 | o dicionário tem setecentas páginas | Słownik ma siedemset stron. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *setecentas*. | setecentos
u3 | na festa há duzentas pessoas / há duzentas pessoas na festa | Na przyjęciu jest dwieście osób. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *duzentas*. | duzentos
u3 | o sofá custa setecentos euros | Kanapa kosztuje siedemset euro. | 700 to *setecentos*. Przy rzeczowniku żeńskim: *setecentas*. | novecentos
u3 | tenho duzentos e trinta euros | Mam dwieście trzydzieści euro. | Setki, dziesiątki i jedności łączy *e*. | mais
u3 | a aldeia tem trezentas casas | Wieś ma trzysta domów. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *trezentas*. | trezentos
u3 | o sétimo dia da semana é sábado | Siódmy dzień tygodnia to sobota. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *sétimo*. | sétima
u3 | o teu lugar é na oitava cadeira / na oitava cadeira o teu lugar é | Twoje miejsce jest na ósmym krześle. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *oitava*. | oitavo
u3 | a nossa casa é a nona da rua | Nasz dom jest dziewiąty na tej ulicy. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *nona*. | nono
u3 | pago quatrocentos euros por mês | Płacę czterysta euro na miesiąc. | 400 to *quatrocentos*. Przy rzeczowniku żeńskim: *quatrocentas*. | quinhentos
u3 | o carro velho custa dois mil euros | Stary samochód kosztuje dwa tysiące euro. | *Mil* się nie odmienia i nie ma przed sobą *um*. | mils
u3 | a minha rua tem quarenta e duas casas | Na mojej ulicy są czterdzieści dwa domy. | 40 to *quarenta*. | sessenta
u3 | o teatro tem oitocentas cadeiras | Teatr ma osiemset krzeseł. | Setki od 200 mają rodzaj. Rzeczownik jest żeński, więc *oitocentas*. | oitocentos
w1 | Um quilo tem ___ gramas. | mil | um mil, mils, milhão | Kilogram ma tysiąc gramów. | *Mil* się nie odmienia i nie ma przed sobą *um*.
w1 | A cidade tem um ___ de pessoas. | milhão | milhões, mil, milhar | Miasto ma milion mieszkańców. | Jeden milion to *um milhão*.
w1 | O país tem dez ___ de pessoas. | milhões | milhão, mil, milhãos | Kraj ma dziesięć milionów ludzi. | Od dwóch w górę *milhão* zmienia się w *milhões*.
w1 | A casa custa um milhão ___ euros. | de | e, em, com | Dom kosztuje milion euro. | *Milhão* jest rzeczownikiem i łączy się przez *de*.
w1 | O bilhete de avião custa ___ euros. | cem | cento, centos, um cem | Bilet lotniczy kosztuje sto euro. | Równo sto to *cem*. *Cento* stoi tylko przed mniejszą liczbą.
w1 | Este é o meu ___ filho. | segundo | segunda, sétimo, quarto | To jest moje drugie dziecko. | Liczebnik porządkowy ma rodzaj rzeczownika: męski, więc *segundo*.
w1 | A farmácia fica na ___ rua. | terceira | terceiro, oitava, décima | Apteka jest na trzeciej ulicy. | Liczebnik porządkowy ma rodzaj rzeczownika: żeński, więc *terceira*.
`;
