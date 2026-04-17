Cronicar - Aplicatie Web de Educatie Istorica Interactiva
(Proiect realizat de Chiță Marius Cătălin - grupa C 113 A)

1. Descriere generala

Cronicar este o aplicatie web educationala care permite utilizatorilor sa exploreze lectii de istorie intr-un mod interactiv. 
Proiectul simuleaza o platforma educationala, oferind lectii structurate pe slide-uri, galerii de imagini, teste grila si un sistem simplu de progres si recenzii.

Tehnologii utilizate:
- React.js + Vite
- React Router pentru navigare
- CSS3 + design responsive
- Date simulate prin fisiere JSON (lessons.json, users.json) (necesare pentru o navigare cat mai corecta intre pagini)

2. Structura principalelor pagini / module implementate

• Homepage (Home.jsx)                  - Prezentare atractiva cu carusel de caracteristici
• Lessons List (LessonList.jsx)        - Listare + filtrare lectii dupa epoca si cautare
• Lesson Detail (LessonDetail.jsx)     - Vizualizare lectie pe slide-uri + galerie imagini
• Quiz / Test grila (Quiz.jsx)         - Test de evaluare cu notare si optiune de recenzie
• Login & Register                     - Autentificare si creare cont (simulat)
• Profile (Profile.jsx)                - Dashboard personalizat dupa rol (Student / Profesor)
• Professor Dashboard                  - Interfata pentru profesori (creare/editare lectii + teste)

Toate paginile sunt interconectate si permit navigare fluida.

3. Contributii personale (Originalitate)

- Sistem de parcurgere a unei lectii cu bara de progres (de fiecare data cand parcurgem un slide dintr-o lectie se actualizeaza procentul din bara de progres)
- Carusel cu text animat pe homepage (am ales sa alcatuiesc caruselul nu doar din imagini, ci din text care sa evidentieze functionalitatile aplicatiei.
	La nivel de cod, casetele text sunt reprezentate prin div-uri si continute intr-un array de obiecte. Intreaga caseta [obiectul din array] care se deruleaza automat la un interval 
	de 3 secunde contine o imagine, dar si text [titlu + descriere]).
- Portofel virtual cu monezi (simulat) (am adaugat si o functionalitate de a resustine un test, insa pentru a face acest lucru trebuie sa platesti un anumit numar de monezi.
	Pentru a face rost de monezi este nevoie sa faci o plata cu cardul)
- Insigne / achievements bazate pe punctaj ( studentul poate obtine insigne/medalii dupa ce aduna un anumit numar de puncte [hover pe medalie pentru a vedea numarul de punte necesar],
	puncte pe care le aduna prin sustinerea testelor, deci trebuie sa parcurga lectii si sa dea teste pentru a aduna puncte)
- Interfata de editare a lectiilor si testelor grila (profesorii [dar si adminii pentru lectiile care apartin platformei] pot crea lectii noi si pot modifica lectiile pe care le-au creat
	 deja. Pot face acelasi lucru si cu testele. Pentru aceasta functionalitate a trebuit sa creez o interfata care sa permita acest lucru. M-am gandit sa impart lectiile pe slide-uri, 
	iar fiecare slide sa poata contine text si imagini. Textul si imaginile de pe un slide formeaza doua sectiuni diferite. Avem, asadar, lectii formate din mai multe slide-uri.) 

4. Sistem de roluri si restrictii
	Platforma scaleaz dincolo de functionalitatile de baza prin implementarea a 4 niveluri de acces testabile direct din Frontend:

	1. Guest (vizitator nelogat): restrictionat. Din pagina de lectie poate vedea doar un scurt rezumat (descriere) si un mesaj de eroare care il indeamna sa se logheze pentru restul 
		articolului.
	2. Utilizator normal (logat): Are acces integral la textul tuturor lectiilor aprobate si poate sustine testul (Quiz) atasat.
	3. Profesor: Pe langa drepturile de acces obisnuite, dispune de "Cancelaria Profesorului". De aici, poate redacta si propune lectii noi si poate construi / atasa teste tip grila 
		propriilor lectii create. Orice material nou intra automat in starea "in asteptare" (pending status).
	4. Admin: Dispune de panouri de gestiune separate:
   		- administrare utilizatori: poate verifica utilizatorii inregistrati, le poate sterge contul sau ii poate promova de la normal (student) la profesor / admin.
   		- administrare lectii: valideaza lectiile venite de la profesori. Doar dupa ce un admin da click pe "aproba publicarea", acel curs trece din "Pending" in "Approved" 
		si devine, in sfarsit, vizibil publicului pe pagina principala de lectii.
		- poate administra, asemena unui profesor, lectiile care apartin platformei/site-ului. Site-ul va avea propriile lui lectii care vor fi gestionate de admin (acesta poate
		modifica continutul lectiilor si al testelor aferente acestor lectii)

5. Functionalitati implementate
- Navigare intre pagini folosind React Router
- Design fully responsive (adaptat pentru desktop si telefon)
- Filtrare si cautare avansata a lecțiilor (cautare dupa titlu, descriere si filtrare dupa epoca istorica)
- Sistem de autentificare si inregistrare simulat (folosind localStorage pentru autentificare si verificand existenta contului in fisierul json)
- Gestionarea starii utilizatorului (rol: student / profesor / admin)
- Dashboard personalizat in functie de rolul utilizatorului
- Vizualizarea lectiilor sub forma de slide-uri cu navigare „Pagina Anterioara" / "Pagina Urmatoare” (utilizatorii Guest nu pot vedea continutul unei lectii, li se va cere sa se 
	autentifice)
- Bara de progres care arata procentul parcurs din lectie
- Galerie de imagini per sectiune/slide (cu scroll orizontal)
- Teste grila interactive (cate o intrebare pe ecran la un momentdat; testele pot fi sustinute doar de studenti)
- Calcularea automata a scorului si afișarea rezultatului final
- Posibilitatea de a lasa recenzie + rating (stele) dupa finalizarea testului
- Sistem de insigne / achievements / medalii bazat pe punctajul acumulat (doar pentru studenti)
- Portofel virtual cu monezi (simulat, doar pentru studenti) – posibilitate de adaugare monezi (prin efectuarea unei plati cu cardul) prin formular

- Sistem de recenzii publice afisate la fiecare lectie
- Schimbarea avatarului / imagine profil (prin URL sau upload fisier – temporar)
- Editarea datelor de profil (nume si email – demonstrativ)
- Schimbarea parolei 
- Deconectare utilizator (clear localStorage)
- Animatii si tranzitii CSS subtile (fade, hover, carusel)
- Carusel text animat pe pagina principala (schimbare automata la 3 secunde + navigare manuala prin dots-urile de sub carusel)
- Mesaje de eroare si succes afisate contextual
- Incarcare date din fisiere JSON (lessons.json, users.json)
- Protectie simpla a rutelor (redirectionare daca utilizatorul nu este autentificat -> ex: daca accesam pagina http://localhost:5173/profile fara sa fim autentificati [la nivel de 
	localStorage] vom fi redirectionati catre pagina de autentificare)
- Design consistent cu tematica istorica

	Interfata dedicata pentru profesori:
- Creare / editare lectii (formular cu slide-uri dinamice)
- Gestionare teste grila (adaugare, editare, stergere intrebari)
- Vizualizare pe pagina de Profil a proprilor lectii, impreuna cu Media stelelor primite si recenziile, pentru fiecare lectie

	Interfata dedicata pentru administratori:
- Vizualizare conturi existente pe platforma (cu posibilitate de cautare dupa nume/email si filtrare dupa rol)
- Posibilitatea de a schimba rolul unui cont (ex: student -> profesor, profesor -> admin, etc.)
- Aceleasi functionalitati precum un profesor (necesare pentru a gestiona lectiile platformei, adica acele lectii care nu au fost adaugate de un utilizator cu rol de profesor)

6. Instructiuni de rulare

	1. Se deschide folderul proiectului in terminal
	2. Se ruleaza comanda (daca s-a transmis si folderul node-modules nu este nevoie sa rulati aceasta comanda, va rog sa continuati cu pasul 3):
  		 npm install
	3. Se porneste aplicatia cu:
  	 	npm run dev
	4. Se acceseaza aplicatia la adresa http://localhost:5173/
	5. Pentru procesul de Autentificare, va rog sa folositi conturile existente in fisierul /public/data/users.json

7. Observatii
- Aplicatia este in stadiu de template static/frontend (fara backend real).
- Datele (utilizatori, lectii, teste) sunt incarcate din fisiere JSON (pentru a simula cat mai fidel navigarea intre pagini).
- Modificarile facute in sesiune (schimbare nume cont, schimbare imagine fundal si adauge monezi prin efectuare plata) sunt temporare (se reseteaza la refresh).