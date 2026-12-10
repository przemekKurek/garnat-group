(function () {
  'use strict';

  const guides = {
    pl: {
      contents: 'Spis treści',
      offer: 'Oferta',
      techniques: 'Techniki produkcji',
      labels: [
        "Kubki reklamowe",
        "Notesy i kalendarze firmowe",
        "Długopisy i artykuły piśmiennicze",
        "Torby reklamowe",
        "Bidony i butelki reklamowe",
        "Parasole z logo",
        "Elektronika reklamowa",
        "Zestawy upominkowe",
        "Mundurki szkolne",
        "Bluzy i koszulki szkolne",
        "Odzież sportowa",
        "Odzież dla pracowników placówek",
        "Plecaki i worki szkolne",
        "Piórniki i akcesoria szkolne",
        "Długopisy i przybory szkolne",
        "Stroje reprezentacyjne",
        "Odzież robocza",
        "Kurtki i kamizelki robocze",
        "Kaski ochronne",
        "Kamizelki ostrzegawcze",
        "Obuwie ochronne",
        "Rękawice robocze",
        "Okulary i osłony ochronne",
        "Akcesoria BHP",
        "Koszulki z logo firmy",
        "Bluzy firmowe",
        "Polary i softshelle",
        "Kurtki firmowe",
        "Kamizelki firmowe",
        "Koszule i odzież reprezentacyjna",
        "Czapki z logo",
        "Odzież sportowa i casualowa",
        "Odzież eventowa",
        "Koszulki dla uczestników",
        "Prezenty i upominki dla gości",
        "Gadżety i akcesoria eventowe",
        "Tekstylia reklamowe",
        "Torby i plecaki promocyjne",
        "Identyfikatory i smycze",
        "Materiały promocyjne",
        "Zestawy powitalne dla pracowników",
        "Welcome packi dla nowych pracowników",
        "Prezenty świąteczne",
        "Upominki jubileuszowe",
        "Prezenty dla klientów i partnerów",
        "Zestawy okolicznościowe",
        "Personalizowane zestawy prezentowe",
        "Zestawy firmowe z logo",
        "Ulotki i foldery reklamowe",
        "Wizytówki i papiery firmowe",
        "Katalogi i broszury",
        "Plakaty i materiały POS",
        "Torby papierowe z logo",
        "Pudełka i opakowania produktowe",
        "Etykiety i naklejki reklamowe",
        "Kalendarze i notesy firmowe",
        "Produkty personalizowane na zamówienie",
        "Indywidualne projekty gadżetów reklamowych",
        "Dedykowane zestawy upominkowe",
        "Personalizowana odzież i tekstylia",
        "Unikalne opakowania produktowe",
        "Zestawy promocyjne szyte na miarę",
        "Produkty z indywidualnym brandingiem",
        "Kompleksowe realizacje dla firm"
      ],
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
      offer: 'Our offer',
      techniques: 'Production techniques',
      labels: [
        "Promotional mugs",
        "Branded notebooks and calendars",
        "Pens and writing supplies",
        "Promotional bags",
        "Branded sports and water bottles",
        "Branded umbrellas",
        "Promotional electronics",
        "Gift sets",
        "School uniforms",
        "School sweatshirts and T-shirts",
        "Sportswear",
        "Apparel for school and institution staff",
        "School backpacks and drawstring bags",
        "Pencil cases and school accessories",
        "Pens and school supplies",
        "Formal uniforms",
        "Workwear",
        "Work jackets and vests",
        "Safety helmets",
        "High-visibility vests",
        "Safety footwear",
        "Work gloves",
        "Safety glasses and face shields",
        "Safety accessories",
        "T-shirts with your company logo",
        "Branded sweatshirts",
        "Fleeces and softshells",
        "Corporate jackets",
        "Corporate vests",
        "Shirts and formal corporate apparel",
        "Branded caps",
        "Sportswear and casualwear",
        "Event apparel",
        "T-shirts for event participants",
        "Gifts and giveaways for guests",
        "Event giveaways and accessories",
        "Promotional textiles",
        "Promotional bags and backpacks",
        "Name badges and lanyards",
        "Promotional materials",
        "Employee welcome kits",
        "Welcome packs for new hires",
        "Holiday gifts",
        "Anniversary gifts",
        "Gifts for clients and partners",
        "Special-occasion gift sets",
        "Personalized gift sets",
        "Gift sets with your company logo",
        "Promotional flyers and leaflets",
        "Business cards and letterhead",
        "Catalogs and brochures",
        "Posters and point-of-sale materials",
        "Branded paper bags",
        "Product boxes and packaging",
        "Promotional labels and stickers",
        "Branded calendars and notebooks",
        "Made-to-order personalized products",
        "Custom-designed promotional products",
        "Tailored gift sets",
        "Personalized apparel and textiles",
        "Unique product packaging",
        "Bespoke promotional kits",
        "Products with custom branding",
        "End-to-end services for businesses"
      ],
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
    const labels = guide.labels.slice().sort(compare);
    const middle = Math.ceil(labels.length / 2);
    const contents = [labels.slice(0, middle), labels.slice(middle)].map(half => ({
      kind: 'contents',
      title: guide.contents,
      kicker: guide.offer + ' · ' + half[0][0] + '–' + half[half.length - 1][0],
      rows: half.map(label => ({label}))
    }));
    return contents.concat(guide.methods.map(method => ({
      kind: 'techniques', title: method.title, kicker: guide.techniques, rows: method.rows
    })));
  }

  window.GarnatGuide = {build};
})();
