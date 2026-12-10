(function () {
  'use strict';

  const guides = {
    pl: {
      contents: 'Spis treści',
      techniques: 'Techniki produkcji',
      "productsLabel": "Produkty i warianty",
      "intro": {
        "label": "Katalog oferty produktowej i możliwości personalizacji",
        "paragraphs": [
          "Kompleksowe rozwiązania dla firm, szkół, instytucji i organizatorów wydarzeń — od produktów reklamowych i odzieży, przez druk i opakowania, po zestawy prezentowe oraz projekty realizowane na indywidualne zamówienie.",
          "Zakres personalizacji zależy od wybranego produktu, materiału, techniki znakowania, nakładu i wymagań realizacyjnych. Poniższe zestawienie przedstawia przykładowe możliwości."
        ]
      },
      "areasLabel": "Możliwości personalizacji",
      "areasSubheading": "8 obszarów oferty",
      "areas": [
        {
          "label": "GADŻETY REKLAMOWE I UPOMINKI",
          "text": "Nadruk UV, sublimacja, sitodruk, grawer laserowy, haft, indywidualne kolory, dobór materiałów, tłoczenie i personalizowane opakowania. Zestawy można komponować z wybranych produktów, dodając dedykacje, karty, wkładki i wstążki.",
          "products": {
            "Kubki reklamowe": "Kubki ceramiczne i porcelanowe; termiczne; emaliowane; filiżanki; kubki z kolorowym wnętrzem; modele z nadrukiem na całej powierzchni.",
            "Notesy i kalendarze firmowe": "Notesy klejone i spiralowane; notesy w twardej oprawie; notatniki ekologiczne; planery i organizery; kalendarze książkowe, biurkowe i ścienne.",
            "Długopisy i artykuły piśmiennicze": "Długopisy plastikowe i metalowe; długopisy ekologiczne; pióra; ołówki; zakreślacze; markery; zestawy biurowe.",
            "Torby reklamowe": "Torby bawełniane, papierowe i non-woven; torby z materiałów ekologicznych; workoplecaki; torby zakupowe i premium.",
            "Bidony i butelki reklamowe": "Bidony sportowe; butelki stalowe, termiczne i szklane; shakery; kubki podróżne.",
            "Parasole z logo": "Parasole automatyczne i składane; golfowe; premium; plażowe.",
            "Elektronika reklamowa": "Powerbanki; ładowarki indukcyjne; pendrive’y; głośniki Bluetooth; słuchawki bezprzewodowe; akcesoria do telefonów; huby USB.",
            "Zestawy upominkowe": "Zestawy biurowe; kawowe i herbaciane; podróżne; ekologiczne; technologiczne; premium."
          }
        },
        {
          "label": "UNIFORMY SZKOLNE I ODZIEŻ DLA PLACÓWEK",
          "text": "Haft herbu lub logo szkoły, naszywki, nadruki, imiona, numery, nazwy klas i roczników, sublimacja na strojach sportowych. Możliwy dobór kolorystyki, fasonów, materiałów i indywidualnych projektów dla uczniów oraz personelu.",
          "products": {
            "Mundurki szkolne": "Koszulki polo; bluzy; kamizelki; swetry; spódnice i spodnie; marynarki; koszule.",
            "Bluzy i koszulki szkolne": "T-shirty; koszulki polo; bluzy z kapturem; bluzy rozpinane i bez kaptura; koszulki dla klas i roczników.",
            "Odzież sportowa": "Dresy szkolne; koszulki sportowe; spodenki; legginsy; bluzy sportowe; kurtki treningowe; stroje drużynowe.",
            "Odzież dla pracowników placówek": "Koszulki dla nauczycieli; bluzy dla personelu; polary; koszule; fartuchy; odzież dla obsługi technicznej.",
            "Plecaki i worki szkolne": "Plecaki szkolne; worki na obuwie; plecaki sportowe; torby na WF; saszetki i etui.",
            "Piórniki i akcesoria szkolne": "Piórniki jedno- i wielokomorowe; teczki; organizery; pokrowce na akcesoria.",
            "Długopisy i przybory szkolne": "Długopisy; ołówki; kredki; zestawy kreślarskie; linijki; zakreślacze; zestawy plastyczne.",
            "Stroje reprezentacyjne": "Stroje na uroczystości szkolne; koszulki reprezentacyjne; odzież dla pocztu sztandarowego; zespołów szkolnych i drużyn sportowych."
          }
        },
        {
          "label": "BHP I ODZIEŻ OCHRONNA",
          "text": "Nadruk logo, haft, naszywki, oznaczenia pracowników i działów, naklejki identyfikacyjne oraz oznaczenia opakowań. W przypadku produktów ochronnych najważniejszy jest dobór właściwych parametrów, norm i rozwiązań do specyfiki stanowiska pracy; personalizacja nie może naruszać funkcji ochronnej.",
          "products": {
            "Odzież robocza": "Spodnie robocze; ogrodniczki; bluzy; koszulki; kombinezony; fartuchy ochronne.",
            "Kurtki i kamizelki robocze": "Kurtki ocieplane i przeciwdeszczowe; softshelle; kamizelki robocze; bezrękawniki; odzież termiczna.",
            "Kaski ochronne": "Kaski przemysłowe; hełmy ochronne; modele z regulacją; kaski z osłonami; akcesoria.",
            "Kamizelki ostrzegawcze": "Kamizelki odblaskowe; robocze; wielofunkcyjne; z kieszeniami; dla służb technicznych.",
            "Obuwie ochronne": "Buty z podnoskiem; półbuty; trzewiki; obuwie antypoślizgowe i wodoodporne.",
            "Rękawice robocze": "Rękawice ochronne; antyprzecięciowe; ocieplane; chemiczne; montażowe.",
            "Okulary i osłony ochronne": "Okulary ochronne; gogle; przyłbice; osłony twarzy; ochronniki wzroku.",
            "Akcesoria BHP": "Ochronniki słuchu; maski i półmaski; nakolanniki; pasy i szelki bezpieczeństwa; apteczki; znaki bezpieczeństwa."
          }
        },
        {
          "label": "ODZIEŻ FIRMOWA I REKLAMOWA",
          "text": "Haft komputerowy, sitodruk, DTF, DTG, sublimacja, naszywki, metki żakardowe i wszywki. Możliwość doboru fasonów, tkanin, gramatury, kolorów, rozmiarów i wykończeń. W wybranych realizacjach także indywidualne projekty odzieży.",
          "products": {
            "Koszulki z logo firmy": "T-shirty; polo; koszulki premium; oversize; longsleeve; koszulki sportowe.",
            "Bluzy firmowe": "Bluzy z kapturem; bez kaptura; rozpinane; premium; oversize; sportowe.",
            "Polary i softshelle": "Polary klasyczne i premium; kurtki softshell; kamizelki softshell; odzież outdoorowa.",
            "Kurtki firmowe": "Kurtki przejściowe; zimowe; przeciwdeszczowe; pikowane; sportowe.",
            "Kamizelki firmowe": "Kamizelki pikowane; polarowe; softshell; outdoorowe; reprezentacyjne.",
            "Koszule i odzież reprezentacyjna": "Koszule damskie i męskie; polo premium; marynarki; spodnie materiałowe; sukienki firmowe.",
            "Czapki z logo": "Czapki z daszkiem; zimowe; trucker; sportowe; bucket hats.",
            "Odzież sportowa i casualowa": "Legginsy; spodenki; dresy; odzież treningowa; outdoorowa i lifestyle."
          }
        },
        {
          "label": "EVENTY I MATERIAŁY PROMOCYJNE",
          "text": "Logo wydarzenia i sponsorów, grafiki eventowe, daty, hasła, imiona i nazwiska, QR kody, nadruki, haft oraz druk sublimacyjny. Możliwość przygotowania spójnego zestawu materiałów, od odzieży i gadżetów po identyfikację uczestników i ekspozycję marki.",
          "products": {
            "Odzież eventowa": "Koszulki dla obsługi; bluzy; polary; kamizelki; kurtki; koszule dla hostess i obsługi.",
            "Koszulki dla uczestników": "Koszulki konferencyjne; festiwalowe; sportowe; dla wolontariuszy; pamiątkowe.",
            "Prezenty i upominki dla gości": "Zestawy powitalne; upominki VIP; gadżety pamiątkowe; zestawy konferencyjne; prezenty dla prelegentów.",
            "Gadżety i akcesoria eventowe": "Smycze; opaski identyfikacyjne; bidony; kubki; parasole; powerbanki; długopisy.",
            "Tekstylia reklamowe": "Flagi materiałowe; banery tekstylne; obrusy; pokrowce na stoły; ścianki tekstylne; poduszki reklamowe.",
            "Torby i plecaki promocyjne": "Torby konferencyjne i bawełniane; plecaki; workoplecaki; torby sportowe.",
            "Identyfikatory i smycze": "Identyfikatory konferencyjne; karty uczestnika; smycze; opaski; etui; zawieszki.",
            "Materiały promocyjne": "Ulotki; programy wydarzeń; katalogi; zaproszenia; vouchery; plakaty; materiały informacyjne."
          }
        },
        {
          "label": "WELCOME KITS I PREZENTY BIZNESOWE",
          "text": "Dobór produktów i zawartości do odbiorcy oraz okazji, logo firmy, imiona, dedykacje, grawer, nadruk, haft, personalizowane pudełka, wkładki, bibuły, wstążki, bileciki i kartki z życzeniami.",
          "products": {
            "Zestawy powitalne dla pracowników": "Welcome boxy; zestawy biurowe; zestawy z odzieżą firmową; technologiczne; lifestyle; ekologiczne.",
            "Welcome packi dla nowych pracowników": "Notesy; kubki; bluzy firmowe; torby; bidony; smycze; akcesoria biurowe.",
            "Prezenty świąteczne": "Zestawy słodyczy; kawowe i herbaciane; delikatesowe; relaksacyjne; premium; ekologiczne.",
            "Upominki jubileuszowe": "Statuetki; trofea; zestawy premium; akcesoria skórzane; zegary i dodatki; pamiątkowe zestawy.",
            "Prezenty dla klientów i partnerów": "Zestawy VIP; degustacyjne; akcesoria biurowe premium; gadżety technologiczne; podróżne; lifestyle.",
            "Zestawy okolicznościowe": "Zestawy świąteczne i wielkanocne; prezenty na Dzień Kobiet i Dzień Mężczyzn; jubileuszowe i na specjalne okazje.",
            "Personalizowane zestawy prezentowe": "Zestawy kosmetyczne; wellness; sportowe; kawowe; podróżne; premium.",
            "Zestawy firmowe z logo": "Zestawy dla pracowników; kontrahentów; zarządu; konferencyjne; promocyjne; VIP."
          }
        },
        {
          "label": "DRUK I OPAKOWANIA REKLAMOWE",
          "text": "Indywidualny projekt graficzny, format, papier, gramatura, rodzaj oprawy i konstrukcji. Uszlachetnienia: foliowanie matowe lub błyszczące, lakier UV, złocenie, srebrzenie, tłoczenie, bigowanie, wykrawanie oraz indywidualne wkładki i zamknięcia.",
          "products": {
            "Ulotki i foldery reklamowe": "Ulotki jednostronne i dwustronne; składane; foldery; broszury informacyjne; karty produktowe.",
            "Wizytówki i papiery firmowe": "Wizytówki klasyczne i premium; składane; papier firmowy; koperty; teczki ofertowe.",
            "Katalogi i broszury": "Katalogi produktowe i firmowe; broszury; magazyny; instrukcje; poradniki; publikacje okolicznościowe.",
            "Plakaty i materiały POS": "Plakaty; roll-upy; standy; displaye; woblery; potykacze; materiały ekspozycyjne.",
            "Torby papierowe z logo": "Torby reklamowe; luksusowe; kraftowe; z uchwytem papierowym lub sznurkiem; prezentowe.",
            "Pudełka i opakowania produktowe": "Pudełka fasonowe i klapowe; prezentowe; premium; wysyłkowe; opakowania produktowe.",
            "Etykiety i naklejki reklamowe": "Etykiety samoprzylepne i produktowe; naklejki reklamowe; plomby; naklejki zabezpieczające; etykiety specjalistyczne.",
            "Kalendarze i notesy firmowe": "Kalendarze ścienne, biurkowe i książkowe; planery; notesy; organizery."
          }
        },
        {
          "label": "PROJEKTY INDYWIDUALNE I REALIZACJE NA ZAMÓWIENIE",
          "text": "Możliwość rozpoczęcia od koncepcji i projektu, przez dobór materiałów, kolorów, wymiarów i producentów, po prototypowanie, produkcję, znakowanie, pakowanie i przygotowanie gotowej realizacji. Zakres personalizacji ustalany indywidualnie dla każdego projektu.",
          "products": {
            "Produkty personalizowane na zamówienie": "Produkty z indywidualnym nadrukiem; gadżety w niestandardowych kolorach; produkty o własnym kształcie, wymiarze lub wykończeniu.",
            "Indywidualne projekty gadżetów reklamowych": "Gadżety projektowane od podstaw; produkty do kampanii; rozwiązania dla konkretnych branż; limitowane serie; gadżety premium i ekologiczne.",
            "Dedykowane zestawy upominkowe": "Zestawy dla klientów VIP; zarządu; onboardingowe; jubileuszowe; świąteczne; promocyjne.",
            "Personalizowana odzież i tekstylia": "Odzież z własnym projektem; kolekcje firmowe; serie limitowane; tekstylia reklamowe; akcesoria materiałowe.",
            "Unikalne opakowania produktowe": "Pudełka premium; opakowania prezentowe i fasonowe; ekologiczne; opakowania z wkładkami; opakowania na zestawy.",
            "Zestawy promocyjne szyte na miarę": "Zestawy kampanijne; dla partnerów; sprzedażowe; targowe; produktowe; dla ambasadorów marki.",
            "Produkty z indywidualnym brandingiem": "Produkty z logo 3D; dedykowaną grafiką; indywidualną kolorystyką; personalizowanymi detalami; autorskimi metkami.",
            "Kompleksowe realizacje dla firm": "Projekty dla nowych marek; kolekcje produktów firmowych; wyposażenie pracowników; kampanie promocyjne; zestawy dla sieci sprzedaży i wydarzeń specjalnych."
          }
        }
      ],
      "personalization": {
        "label": "Techniki personalizacji",
        "rows": [
          {
            "label": "Haft komputerowy",
            "text": "Logo, napisy, imiona, naszywki i oznaczenia na odzieży oraz tekstyliach."
          },
          {
            "label": "Nadruki",
            "text": "Sitodruk, DTF, DTG, sublimacja i druk UV — dobór techniki do materiału, projektu i nakładu."
          },
          {
            "label": "Grawerowanie",
            "text": "Grawer laserowy na wybranych produktach metalowych, drewnianych, szklanych i innych odpowiednich powierzchniach."
          },
          {
            "label": "Tłoczenie i hot stamping",
            "text": "Tłoczenie, złocenie i srebrzenie m.in. na okładkach, papierach, opakowaniach i materiałach premium."
          },
          {
            "label": "Metki i naszywki",
            "text": "Metki tkane, żakardowe, wszywki, naszywki i etykiety identyfikujące markę."
          },
          {
            "label": "Personalizowane opakowania",
            "text": "Pudełka, wkładki, bibuły, wstążki, bileciki, karty i dedykowane zestawy."
          }
        ]
      },
      "presentation": {
        "label": "Proponowany sposób prezentacji oferty na stronie",
        "rows": [
          {
            "label": "Strona główna",
            "text": "osiem boxów z nazwami działów i krótką listą najważniejszych produktów."
          },
          {
            "label": "Podstrony działów",
            "text": "szczegółowe kategorie produktów, warianty i możliwości personalizacji."
          },
          {
            "label": "Galeria realizacji",
            "text": "zdjęcia gotowych produktów i przykładowych projektów."
          },
          {
            "label": "Zapytanie o wycenę",
            "text": "formularz obejmujący produkt, nakład, znakowanie i oczekiwany termin."
          }
        ],
        "quote": "„Od pomysłu i projektu, przez dobór produktów i personalizację, aż po gotowy produkt — kompleksowa obsługa w jednym miejscu.”"
      },
      methods: [
        {
          title: 'Znakowanie produktów',
          rows: [
            { label: 'Haft, metki i naszywki', text: 'Haft komputerowy odwzorowuje logo, herb lub imię nicią. Na odzieży można też wszyć metkę żakardową albo przyszyć naszywkę.' },
            { label: 'Nadruki na tekstyliach', text: 'W sitodruku farba przechodzi przez sito. DTF przenosi nadruk z folii, DTG drukuje wprost na tkaninie. Sublimację stosuje się m.in. na poliestrowych strojach sportowych.' },
            { label: 'Druk UV i grawer laserowy', text: 'W druku UV światło utrwala tusz na powierzchni. Laser znakuje m.in. metal, drewno i wybrane rodzaje szkła. Technikę dobieramy do materiału, projektu i nakładu.' },
            { label: 'Znakowanie odzieży i sprzętu BHP', text: 'Nazwisko, dział lub logo umieszczamy w miejscu i techniką, które pozwalają zachować funkcję ochronną wybranego modelu.' }
          ]
        },
        {
          title: 'Druk, opakowania i realizacja',
          rows: [
            { label: 'Tłoczenie i hot stamping', text: 'Matryca nadaje okładce lub pudełku wypukły albo wklęsły wzór. W hot stampingu rozgrzana matryca przenosi folię, np. złotą lub srebrną.' },
            { label: 'Uszlachetnianie i kształt', text: 'Foliowanie daje matowe lub błyszczące wykończenie, a lakier UV podkreśla wybrane detale. Bigowanie wyznacza linie zgięcia, wykrawanie nadaje opakowaniu kształt.' },
            { label: 'Kompletowanie zestawów', text: 'Do produktów dobieramy pudełko i wkładkę. Bibuła, wstążka, bilecik z imieniem lub karta z dedykacją dopełniają zestaw.' },
            { label: 'Produkcja na zamówienie', text: 'Po projekcie dobieramy materiał, kolor, wymiary i wykończenie. W razie potrzeby powstaje prototyp, a następnie seria, znakowanie i pakowanie.' }
          ]
        }
      ]
    },
    en: {
      contents: 'Contents',
      techniques: 'Production techniques',
      "productsLabel": "Products and variants",
      "intro": {
        "label": "Product range and customization options",
        "paragraphs": [
          "GARNAT GROUP offers solutions for companies, schools, institutions and event organizers, from promotional products and apparel to print, packaging, gift sets and made-to-order projects.",
          "Customization options depend on the product, material, branding technique, order size and production requirements. The following are examples of what is possible."
        ]
      },
      "areasLabel": "Customization options",
      "areasSubheading": "Eight areas of the offer",
      "areas": [
        {
          "label": "Promotional products and gifts",
          "text": "UV printing, sublimation, screen printing, laser engraving, embroidery, custom colors, a choice of materials, embossing and personalized packaging. Sets can be assembled from selected products and finished with dedications, cards, inserts and ribbons.",
          "products": {
            "Promotional mugs": "Ceramic and porcelain mugs, thermal mugs, enamel mugs, coffee cups, mugs with colored interiors and models with wraparound printing.",
            "Branded notebooks and calendars": "Glued and spiral-bound notebooks, hardcover and eco-friendly notebooks, planners and organizers, and book-style, desk and wall calendars.",
            "Pens and writing supplies": "Plastic, metal and eco-friendly pens, fountain pens, pencils, highlighters, markers and office sets.",
            "Promotional bags": "Cotton, paper and nonwoven bags, bags made from environmentally friendly materials, drawstring backpacks, shopping bags and premium bags.",
            "Branded sports and water bottles": "Sports bottles, steel, insulated and glass bottles, shakers and travel mugs.",
            "Branded umbrellas": "Automatic, folding, golf, premium and beach umbrellas.",
            "Promotional electronics": "Power banks, wireless chargers, USB flash drives, Bluetooth speakers, wireless headphones, phone accessories and USB hubs.",
            "Gift sets": "Office, coffee and tea, travel, eco-friendly, technology and premium gift sets."
          }
        },
        {
          "label": "School uniforms and apparel for educational institutions",
          "text": "Embroidered school crests or logos, patches, prints, names, numbers, class and year-group names, and sublimation on sports kits. Colors, cuts, materials and custom designs can be selected for students and staff.",
          "products": {
            "School uniforms": "Polo shirts, sweatshirts, vests, sweaters, skirts, trousers, blazers and shirts.",
            "School sweatshirts and T-shirts": "T-shirts, polo shirts, hoodies, zip-up and hoodless sweatshirts, and shirts for classes and year groups.",
            "Sportswear": "School tracksuits, sports jerseys, shorts, leggings, sports sweatshirts, training jackets and team kits.",
            "Apparel for school and institution staff": "T-shirts for teachers, staff sweatshirts, fleeces, shirts, aprons and clothing for technical staff.",
            "School backpacks and drawstring bags": "School backpacks, shoe bags, sports backpacks, gym bags, waist packs and cases.",
            "Pencil cases and school accessories": "Single- and multi-compartment pencil cases, folders, organizers and accessory cases.",
            "Pens and school supplies": "Pens, pencils, colored pencils, drawing instrument sets, rulers, highlighters and art sets.",
            "Formal uniforms": "School ceremony outfits, formal team shirts and clothing for school color guards, school ensembles and sports teams."
          }
        },
        {
          "label": "Workwear and protective equipment",
          "text": "Printed logos, embroidery, patches, employee and department identification, ID stickers and packaging marks. Protective equipment must meet the requirements, standards and working conditions of the job. Customization must preserve its protective function.",
          "products": {
            "Workwear": "Work trousers, bib overalls, sweatshirts, T-shirts, coveralls and protective aprons.",
            "Work jackets and vests": "Insulated and waterproof jackets, softshells, work vests, sleeveless outerwear and thermal clothing.",
            "Safety helmets": "Industrial safety helmets, protective helmets, adjustable models, helmets with visors and accessories.",
            "High-visibility vests": "Reflective, work and multipurpose vests, vests with pockets and models for technical services.",
            "Safety footwear": "Safety-toe shoes, low-cut shoes, work boots, and slip-resistant and waterproof footwear.",
            "Work gloves": "Protective, cut-resistant, insulated, chemical-resistant and assembly gloves.",
            "Safety glasses and face shields": "Safety glasses, goggles, visors, face shields and eye protectors.",
            "Safety accessories": "Ear defenders, masks and half masks, knee pads, safety belts and harnesses, first aid kits and safety signs."
          }
        },
        {
          "label": "Corporate and promotional apparel",
          "text": "Machine embroidery, screen printing, DTF, DTG, sublimation, patches, jacquard labels and sewn-in labels. Cuts, fabrics, fabric weights, colors, sizes and finishes can be selected. Custom garment design is available for selected projects.",
          "products": {
            "T-shirts with your company logo": "T-shirts, polos, premium and oversized shirts, long-sleeve tops and sports shirts.",
            "Branded sweatshirts": "Hoodies, hoodless and zip-up sweatshirts, and premium, oversized and sports styles.",
            "Fleeces and softshells": "Classic and premium fleeces, softshell jackets and vests, and outdoor apparel.",
            "Corporate jackets": "Mid-season, winter, rain, quilted and sports jackets.",
            "Corporate vests": "Quilted, fleece, softshell, outdoor and formal vests.",
            "Shirts and formal corporate apparel": "Women's and men's shirts, premium polos, blazers, tailored trousers and corporate dresses.",
            "Branded caps": "Baseball caps, winter hats, trucker caps, sports caps and bucket hats.",
            "Sportswear and casualwear": "Leggings, shorts, tracksuits, training apparel, outdoor wear and lifestyle clothing."
          }
        },
        {
          "label": "Events and promotional materials",
          "text": "Event and sponsor logos, event graphics, dates, slogans, first and last names, QR codes, prints, embroidery and sublimation printing. A coordinated range can cover clothing and merchandise, attendee identification and brand displays.",
          "products": {
            "Event apparel": "Staff T-shirts, sweatshirts, fleeces, vests, jackets and shirts for hosts and event staff.",
            "T-shirts for event participants": "Conference, festival, sports, volunteer and souvenir T-shirts.",
            "Gifts and giveaways for guests": "Welcome kits, VIP gifts, souvenirs, conference sets and gifts for speakers.",
            "Event giveaways and accessories": "Lanyards, identification wristbands, sports bottles, mugs, umbrellas, power banks and pens.",
            "Promotional textiles": "Fabric flags, textile banners, tablecloths, table covers, fabric display walls and promotional cushions.",
            "Promotional bags and backpacks": "Conference and cotton bags, backpacks, drawstring backpacks and sports bags.",
            "Name badges and lanyards": "Conference badges, attendee cards, lanyards, wristbands, badge holders and tags.",
            "Promotional materials": "Flyers, event programs, catalogs, invitations, vouchers, posters and information materials."
          }
        },
        {
          "label": "Welcome kits and corporate gifts",
          "text": "Choose products and contents for the recipient and occasion. Options include a company logo, names, dedications, engraving, printing, embroidery, and personalized boxes, inserts, tissue paper, ribbons, gift tags and greeting cards.",
          "products": {
            "Employee welcome kits": "Welcome boxes, office sets, sets with corporate apparel, and technology, lifestyle and eco-friendly sets.",
            "Welcome packs for new hires": "Notebooks, mugs, corporate sweatshirts, bags, sports bottles, lanyards and office accessories.",
            "Holiday gifts": "Confectionery, coffee and tea, gourmet food, relaxation, premium and eco-friendly gift sets.",
            "Anniversary gifts": "Statuettes, trophies, premium sets, leather accessories, clocks and small accessories, and commemorative sets.",
            "Gifts for clients and partners": "VIP sets, tasting sets, premium office accessories and technology, travel and lifestyle gifts.",
            "Special-occasion gift sets": "Christmas and Easter sets, Women's Day and Men's Day gifts, anniversary sets and gifts for special occasions.",
            "Personalized gift sets": "Beauty, wellness, sports, coffee, travel and premium sets.",
            "Gift sets with your company logo": "Sets for employees, business partners and management, as well as conference, promotional and VIP sets."
          }
        },
        {
          "label": "Print and branded packaging",
          "text": "Custom graphic design, format, paper, paper weight, binding and construction. Finishes include matte or gloss lamination, UV varnish, gold or silver foil, embossing, creasing and die-cutting, along with custom inserts and closures.",
          "products": {
            "Promotional flyers and leaflets": "Single- and double-sided flyers, folded flyers, folders, information brochures and product sheets.",
            "Business cards and letterhead": "Classic, premium and folded business cards, letterhead, envelopes and presentation folders.",
            "Catalogs and brochures": "Product and corporate catalogs, brochures, magazines, manuals, guides and special-occasion publications.",
            "Posters and point-of-sale materials": "Posters, roll-up banners, stands, displays, shelf wobblers, pavement signs and display materials.",
            "Branded paper bags": "Promotional, luxury and kraft paper bags, bags with paper or cord handles, and gift bags.",
            "Product boxes and packaging": "Die-cut and regular slotted boxes, gift boxes, premium and shipping boxes, and product packaging.",
            "Promotional labels and stickers": "Self-adhesive and product labels, promotional stickers, seals, security stickers and specialist labels.",
            "Branded calendars and notebooks": "Wall, desk and book-style calendars, planners, notebooks and organizers."
          }
        },
        {
          "label": "Custom projects and made-to-order products",
          "text": "Projects can start with the concept and design, followed by selecting materials, colors, dimensions and manufacturers. The process can include prototyping, production, branding, packing and preparing the finished order. The scope of customization is agreed for each project.",
          "products": {
            "Made-to-order personalized products": "Products with custom prints, promotional items in custom colors, and products with a bespoke shape, size or finish.",
            "Custom-designed promotional products": "Merchandise designed from scratch, campaign products, industry-specific solutions, limited editions, and premium and eco-friendly promotional items.",
            "Tailored gift sets": "Gift sets for VIP clients and management, plus onboarding, anniversary, holiday and promotional sets.",
            "Personalized apparel and textiles": "Custom-designed apparel, corporate collections, limited editions, promotional textiles and fabric accessories.",
            "Unique product packaging": "Premium, gift, die-cut and eco-friendly boxes, packaging with inserts and boxes for product sets.",
            "Bespoke promotional kits": "Campaign, partner, sales, trade show and product kits, and sets for brand ambassadors.",
            "Products with custom branding": "Products with 3D logos, bespoke graphics, custom colors, personalized details and custom-designed labels.",
            "End-to-end services for businesses": "Projects for new brands, corporate merchandise collections, employee equipment, promotional campaigns, and sets for sales networks and special events."
          }
        }
      ],
      "personalization": {
        "label": "Personalization techniques",
        "rows": [
          {
            "label": "Machine embroidery",
            "text": "Logos, lettering, names, patches and identification on garments and textiles."
          },
          {
            "label": "Printing",
            "text": "Screen printing, DTF, DTG, sublimation and UV printing. The method is selected to suit the material, artwork and order size."
          },
          {
            "label": "Engraving",
            "text": "Laser engraving on selected metal, wood and glass products and other suitable surfaces."
          },
          {
            "label": "Embossing and hot foil stamping",
            "text": "Embossing and gold or silver foil finishes on covers, paper, packaging and premium materials."
          },
          {
            "label": "Labels and patches",
            "text": "Woven and jacquard labels, sewn-in labels, patches and other brand identification labels."
          },
          {
            "label": "Personalized packaging",
            "text": "Boxes, inserts, tissue paper, ribbons, gift tags, cards and bespoke sets."
          }
        ]
      },
      "presentation": {
        "label": "Suggested ways to present the offer on the website",
        "rows": [
          {
            "label": "Home page",
            "text": "Eight cards with department names and a short list of key products."
          },
          {
            "label": "Department pages",
            "text": "Detailed product categories, variants and customization options."
          },
          {
            "label": "Project gallery",
            "text": "Photos of finished products and examples of completed work."
          },
          {
            "label": "Quote request",
            "text": "A form covering the product, order size, branding and expected delivery date."
          }
        ],
        "quote": "“From the idea and design through product selection and customization to the finished product, with the entire service in one place.”"
      },
      methods: [
        {
          title: 'Product branding',
          rows: [
            { label: 'Embroidery, labels and patches', text: 'Machine embroidery stitches a logo, crest or name into the fabric. Woven jacquard labels and sewn-on patches are other options for garments.' },
            { label: 'Textile printing', text: 'Screen printing pushes ink through a mesh. DTF transfers the design from film, while DTG prints directly onto the garment. Sublimation works well on polyester sportswear.' },
            { label: 'UV printing and laser engraving', text: 'UV light cures ink on the surface. A laser can mark metal, wood and suitable glass. The choice depends on the material, artwork and order size.' },
            { label: 'Branding protective equipment', text: 'For a name, department or logo, the marking method and position must preserve the protective function of the selected model.' }
          ]
        },
        {
          title: 'Print, packaging and production',
          rows: [
            { label: 'Embossing and foil stamping', text: 'A die raises or recesses a design on a cover or box. Hot foil stamping uses a heated die to transfer a finish such as gold or silver.' },
            { label: 'Finishing and shaping', text: 'Lamination adds a matte or glossy finish. Spot UV varnish highlights details. Creasing sets the fold lines and die-cutting shapes the packaging.' },
            { label: 'Assembling gift sets', text: 'The box and insert are chosen to fit the products. Tissue, ribbon, a name tag or a personal message card can complete the set.' },
            { label: 'Made-to-order production', text: 'After design, we select materials, colors, dimensions and finishes. A prototype can precede the production run, branding and packing.' }
          ]
        }
      ]
    }
  };

  function build(entries, lang) {
    const locale = lang === 'en' ? 'en' : 'pl';
    const guide = guides[locale];
    const compare = new Intl.Collator(locale).compare;
    const products = guide.areas.flatMap(area =>
      Object.entries(area.products).map(([label, text]) => ({label, text, area: area.label}))
    ).sort((a, b) => compare(a.label, b.label));
    const middle = Math.ceil(products.length / 2);
    const customization = {
      label: guide.areasLabel,
      paragraphs: [guide.areasSubheading],
      rows: guide.areas.map(({label, text}) => ({label, text}))
    };
    const sections = [[guide.intro, customization], [guide.personalization, guide.presentation]];
    const contents = [products.slice(0, middle), products.slice(middle)].map((rows, i) => ({
      kind: 'contents', title: guide.contents, productsLabel: guide.productsLabel, rows, sections: sections[i]
    }));
    return contents.concat(guide.methods.map(method => ({
      kind: 'techniques', title: method.title, kicker: guide.techniques, rows: method.rows
    })));
  }

  // The reader, standalone HTML and editor export share the same disclosures.
  function contentsHtml(page) {
    const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    function sectionHtml(section) {
      const paragraphs = (section.paragraphs || []).map(text => '<p>' + escape(text) + '</p>').join('');
      const definitions = (section.rows || []).map(row =>
        '<dt>' + escape(row.label) + '</dt><dd>' + escape(row.text) + '</dd>'
      ).join('');
      const quote = section.quote ? '<blockquote>' + escape(section.quote) + '</blockquote>' : '';
      return '<details class="offer-note"><summary>' + escape(section.label) + '</summary>' +
        paragraphs + (definitions ? '<dl>' + definitions + '</dl>' : '') + quote + '</details>';
    }
    function column(rows) {
      return '<ul class="offer-products">' + rows.map(row =>
        '<li><details><summary>' + escape(row.label) + '</summary>' +
        '<p class="offer-area">' + escape(row.area) + '</p><p>' + escape(row.text) + '</p></details></li>'
      ).join('') + '</ul>';
    }
    const split = Math.ceil(page.rows.length / 2);
    return '<div class="offer-index">' + page.sections.map(sectionHtml).join('') +
      '<h4>' + escape(page.productsLabel) + '</h4><div class="offer-columns">' +
      column(page.rows.slice(0, split)) + column(page.rows.slice(split)) + '</div></div>';
  }

  window.GarnatGuide = {build, contentsHtml};
})();
