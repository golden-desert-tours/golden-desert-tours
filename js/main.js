
const API_URL = "https://casalivr.uber.space/goldendeserttours-api";
const CONTACT_URL = `${API_URL}/api/kontakt`;

const translations = {
  de: {
    topline: "Dein Abenteuer beginnt in Marokko",
    navHome: "Start", navTours: "Erlebnisse", navAbout: "Über uns",
    navGallery: "Galerie", navActivities: "Aktivitäten", navPrices: "Touren", navContact: "Kontakt", navCta: "Reiseanfrage senden",
    heroEyebrow: "AUTHENTISCHE ERLEBNISSE IN MAROKKO",
    heroTitle: "Wo die Wüste<br><em>deine Geschichte</em><br>schreibt.",
    heroCopy: "Erlebe die Magie der Sahara – auf vier Rädern, auf dem Rücken eines Kamels oder unter einem unvergesslichen Sternenhimmel.",
    heroButton: "Erlebnisse entdecken", heroMore: "Mehr über uns ↓",
    introLabel: "DAS ABENTEUER RUFT",
    introTitle: "Mehr als eine Reise.<br><em>Ein Gefühl, das bleibt.</em>",
    introCopy: "Von goldenen Dünen bis zu stillen Nächten im Wüstencamp: Entdecke Marokko mit Erlebnissen, die in Erinnerung bleiben.",
    experiencesLabel: "UNSERE ERLEBNISSE",
    experiencesTitle: "Finde dein <em>Abenteuer.</em>",
    experiencesSub: "Kleine und große Momente, die Marokko unvergesslich machen.",
    pricesLabel: "TOUREN & PREISE", pricesTitle: "Dein Wüstenabenteuer.<br><em>Dein Moment.</em>", pricesSub: "Klare Orientierung für deine Reise in die Sahara. Alle Angebote können individuell angefragt werden.", priceUnitVehicle: "PRO FAHRZEUG", priceUnitPerson: "PRO PERSON", price4x4ShortTitle: "Schnelle Entdeckungstour", price4x4ShortCopy: "Eine intensive einstündige Tour mitten durch die Sanddünen – wahlweise zum Sonnenaufgang oder zum Sonnenuntergang.", price4x4CultureTitle: "Kultur- und Naturerlebnis", price4x4CultureCopy: "Eine 3- bis 4-stündige Tour: Besuch einer Oase und eines traditionellen Brunnens, Begegnung mit einer Nomadenfamilie, Einblick in ihren Alltag und ihre Tiere sowie traditioneller Tee und ein kleiner Snack. Zum Abschluss genießen Sie den Sonnenuntergang auf einer hohen Düne.", priceOnRequest: "Preis auf Anfrage", priceUpTo4: "bis zu 4 Gäste", priceCamelTitle: "Kamelritt bei Sonnenuntergang", priceCamelCopy: "Ein besonderer Weg durch die goldenen Dünen der Sahara.", pricePerPerson: "pro Person", priceStandardTitle: "Standard Wüstencamp", priceStandardCopy: "Eine Nacht mitten in der Wüste – unter einem weiten Sternenhimmel.", pricePerNight: "pro Person / Nacht", priceLuxuryTitle: "Luxury Wüstencamp", priceLuxuryCopy: "Eine besondere Wüstennacht mit einem Hauch mehr Komfort.", pricePopular: "BESONDERES ERLEBNIS", priceTransferTitle: "Private Car Transfer", priceTransferCopy: "Privater Autotransfer zwischen Errachidia und Merzouga.", priceTaxiTitle: "Taxi-Transfer", priceTaxiCopy: "Taxi von Errachidia nach Merzouga.", priceOneWay: "einfache Fahrt", priceAsk: "Jetzt anfragen <span>↗</span>",
    tour1Title: "Sahara 4×4 Touren",
    tour1Copy: "Entdecke die Weite der Wüste und ihre faszinierenden Landschaften im Geländewagen.",
    tour2Title: "Kamelritte",
    tour2Copy: "Erlebe die Wüste auf traditionelle und entschleunigte Weise.",
    tour3Title: "Übernachtung im Wüstencamp",
    tour3Copy: "Genieße den Sonnenuntergang und einen beeindruckenden Sternenhimmel.",
    tour4Title: "Jeep- & Taxi-Transfers",
    tour4Copy: "Privater Jeep- oder Taxi-Transfer zwischen Errachidia und Merzouga.",
    quote: "Manche Orte besucht man. Andere trägt man für immer im Herzen.",
    aboutLabel: "ÜBER GOLDEN DESERT TOURS",
    aboutTitle: "Marokko erleben.<br><em>Mit offenen Augen.</em>",
    aboutCopy: "Golden Desert Tours möchte dir die besondere Schönheit Marokkos näherbringen.",
    aboutCopy2: "Du hast Fragen oder schon eine konkrete Vorstellung? Schreib uns.",
    aboutButton: "Lerne uns kennen",
    principlesEyebrow: "WORAN WIR GLAUBEN",
    principlesTitle: "Was jede Reise für uns <em>besonders macht.</em>",
    principlesIntro: "Vier Gedanken, die unsere Art zu reisen und Gäste willkommen zu heißen, prägen.",
    principleLocalTitle: "Aus der Region",
    principleLocalCopy: "Wir arbeiten mit Menschen aus Merzouga und der Umgebung, die ihre Heimat kennen und ihre Geschichten gerne mit dir teilen.",
    principleNatureTitle: "Mit Respekt für die Natur",
    principleNatureCopy: "Die Dünen sind ein kostbarer Lebensraum. Wir gehen achtsam mit der Wüste um und möchten sie auch für kommende Generationen bewahren.",
    principleSmallTitle: "Zeit statt Eile",
    principleSmallCopy: "Wir halten unsere Gruppen bewusst überschaubar. So bleibt Raum für persönliche Betreuung, spontane Pausen und die Ruhe der Sahara.",
    principleCultureTitle: "Begegnungen, die bleiben",
    principleCultureCopy: "Wir möchten dir die Kultur der Region auf natürliche Weise näherbringen – durch echte Gespräche, lokale Traditionen und gemeinsame Momente.",
    galleryLabel: "MOMENTE IN MAROKKO",
    galleryTitle: "Die Schönheit <em>entdecken.</em>",
    gallerySub: "Ein kleiner Vorgeschmack auf das, was dich erwartet.",
    contactLabel: "DEIN NÄCHSTES ABENTEUER",
    contactTitle: "Bereit für<br><em>Marokko?</em>",
    contactCopy: "Erzähl uns von deinen Plänen. Sende uns eine Anfrage und lass uns gemeinsam deine Reiseidee besprechen.",
    formName: "Dein Name", formEmail: "Deine E-Mail",
    formInterest: "Wofür interessierst du dich?",
    formChoose: "Bitte auswählen",
    formOptionSahara: "Sahara 4×4 Tour",
    formOptionCamel: "Kamelritt",
    formOptionCamp: "Wüstencamp",
    formOptionAirport: "Jeep- oder Taxi-Transfer",
    formOther: "Sonstiges",
    formDate: "Reisedatum (optional)", formMessage: "Deine Nachricht",
    formSend: "Anfrage senden",
    formHint: "Deine Anfrage wird direkt an Golden Desert Tours übermittelt.",
    formSuccess: "Vielen Dank! Deine Anfrage wurde erfolgreich übermittelt.",
    formSavedNoEmail: "Deine Anfrage wurde gespeichert, aber die Benachrichtigungs-E-Mail konnte nicht versendet werden. Bitte kontaktiere uns zusätzlich per WhatsApp.",
    formError: "Die Anfrage konnte nicht gespeichert werden. Bitte versuche es erneut oder kontaktiere uns per WhatsApp.",
    footerLine: "Unvergessliche Erlebnisse. Echte Erinnerungen.",
    imprint: "Impressum", privacy: "Datenschutz",
    formPlaceholder: "Deine Nachricht ...",
    namePlaceholder: "Name", emailPlaceholder: "name@example.com"
  },

  en: {
    topline: "Your adventure begins in Morocco",
    navHome: "Home", navTours: "Experiences", navAbout: "About us",
    navGallery: "Gallery", navActivities: "Activities", navPrices: "Tours", navContact: "Contact", navCta: "Plan your trip",
    heroEyebrow: "AUTHENTIC EXPERIENCES IN MOROCCO",
    heroTitle: "Where the desert<br><em>writes your story.</em>",
    heroCopy: "Experience the magic of the Sahara – by 4x4, on camelback or beneath an unforgettable starry sky.",
    heroButton: "Explore experiences", heroMore: "Discover our story ↓",
    introLabel: "THE ADVENTURE CALLS",
    introTitle: "More than a journey.<br><em>A feeling that stays.</em>",
    introCopy: "From golden dunes to quiet nights in a desert camp: discover Morocco through unforgettable experiences.",
    experiencesLabel: "OUR EXPERIENCES",
    experiencesTitle: "Find your <em>adventure.</em>",
    experiencesSub: "Moments big and small that make Morocco unforgettable.",
    pricesLabel: "TOURS & PRICES", pricesTitle: "Your desert adventure.<br><em>Your moment.</em>", pricesSub: "A clear guide for your Sahara trip. Every experience can be requested individually.", priceUnitVehicle: "PER VEHICLE", priceUnitPerson: "PER PERSON", price4x4ShortTitle: "Quick Discovery Tour", price4x4ShortCopy: "An intensive one-hour drive through the sand dunes – choose sunrise or sunset.", price4x4CultureTitle: "Culture & Nature Experience", price4x4CultureCopy: "A 3–4-hour tour: visit an oasis and a traditional well, meet a nomad family, discover their way of life and animals, and enjoy traditional tea and a small snack. Finish by watching the sunset from a high dune.", priceOnRequest: "Price on request", priceUpTo4: "up to 4 guests", priceCamelTitle: "Sunset Camel Ride", priceCamelCopy: "A special journey through the golden dunes of the Sahara.", pricePerPerson: "per person", priceStandardTitle: "Standard Desert Camp", priceStandardCopy: "A night in the heart of the desert beneath a vast starry sky.", pricePerNight: "per person / night", priceLuxuryTitle: "Luxury Desert Camp", priceLuxuryCopy: "A special night in the desert with an extra touch of comfort.", pricePopular: "SPECIAL EXPERIENCE", priceTransferTitle: "Private Car Transfer", priceTransferCopy: "Private car transfer between Errachidia and Merzouga.", priceTaxiTitle: "Taxi Transfer", priceTaxiCopy: "Taxi from Errachidia to Merzouga.", priceOneWay: "one way", priceAsk: "Enquire now <span>↗</span>",
    tour1Title: "Sahara 4×4 Tours",
    tour1Copy: "Explore the vast desert and its fascinating landscapes by 4x4.",
    tour2Title: "Camel Rides",
    tour2Copy: "Experience the desert in a traditional and relaxed way.",
    tour3Title: "Desert Camp Overnight Stay",
    tour3Copy: "Enjoy the sunset and an impressive star-filled sky.",
    tour4Title: "Jeep & Taxi Transfers",
    tour4Copy: "Private Jeep or taxi transfer between Errachidia and Merzouga.",
    quote: "Some places you visit. Others stay in your heart forever.",
    aboutLabel: "ABOUT GOLDEN DESERT TOURS",
    aboutTitle: "Experience Morocco.<br><em>With open eyes.</em>",
    aboutCopy: "Golden Desert Tours wants to introduce you to the special beauty of Morocco.",
    aboutCopy2: "Do you have questions or already have something specific in mind? Write to us.",
    aboutButton: "Get to know us",
    principlesEyebrow: "WHAT WE BELIEVE IN",
    principlesTitle: "What makes every journey <em>special to us.</em>",
    principlesIntro: "Four ideas shape the way we travel and welcome our guests.",
    principleLocalTitle: "Rooted in the region",
    principleLocalCopy: "We work with people from Merzouga and nearby communities who know this land and are happy to share its stories.",
    principleNatureTitle: "Respect for nature",
    principleNatureCopy: "The dunes are a precious environment. We explore the desert thoughtfully and want to help preserve it for generations to come.",
    principleSmallTitle: "Time, not crowds",
    principleSmallCopy: "We keep our groups small, leaving room for personal attention, unhurried stops and the quiet of the Sahara.",
    principleCultureTitle: "Meaningful encounters",
    principleCultureCopy: "We share the region’s culture naturally through genuine conversations, local traditions and moments experienced together.",
    galleryLabel: "MOMENTS IN MOROCCO",
    galleryTitle: "Discover the <em>beauty.</em>",
    gallerySub: "A little preview of what awaits you.",
    contactLabel: "YOUR NEXT ADVENTURE",
    contactTitle: "Ready for<br><em>Morocco?</em>",
    contactCopy: "Tell us about your plans. Send us an enquiry and let's discuss your travel idea together.",
    formName: "Your name", formEmail: "Your email",
    formInterest: "What are you interested in?",
    formChoose: "Please select",
    formOptionSahara: "Sahara 4×4 Tour",
    formOptionCamel: "Camel Ride",
    formOptionCamp: "Desert Camp",
    formOptionAirport: "Jeep or Taxi Transfer",
    formOther: "Other",
    formDate: "Travel date (optional)", formMessage: "Your message",
    formSend: "Send enquiry",
    formHint: "Your enquiry will be sent directly to Golden Desert Tours.",
    formSuccess: "Thank you! Your enquiry has been sent successfully.",
    formSavedNoEmail: "Your enquiry was saved, but the notification email could not be sent. Please also contact us via WhatsApp.",
    formError: "Your enquiry could not be saved. Please try again or contact us via WhatsApp.",
    footerLine: "Unforgettable experiences. Real memories.",
    imprint: "Legal notice", privacy: "Privacy policy",
    formPlaceholder: "Your message ...",
    namePlaceholder: "Name", emailPlaceholder: "name@example.com"
  },

  fr: {
    topline: "Votre aventure commence au Maroc",
    navHome: "Accueil", navTours: "Expériences", navAbout: "À propos",
    navGallery: "Galerie", navActivities: "Activités", navPrices: "Circuits", navContact: "Contact", navCta: "Demande de voyage",
    heroEyebrow: "EXPÉRIENCES AUTHENTIQUES AU MAROC",
    heroTitle: "Là où le désert<br><em>écrit votre histoire.</em>",
    heroCopy: "Découvrez la magie du Sahara en 4x4, à dos de chameau ou sous un ciel étoilé.",
    heroButton: "Découvrir les expériences", heroMore: "En savoir plus ↓",
    introLabel: "L'AVENTURE VOUS APPELLE",
    introTitle: "Plus qu'un voyage.<br><em>Une émotion qui reste.</em>",
    introCopy: "Des dunes dorées aux nuits paisibles dans un campement : découvrez le Maroc.",
    experiencesLabel: "NOS EXPÉRIENCES",
    experiencesTitle: "Trouvez votre <em>aventure.</em>",
    experiencesSub: "Des moments uniques qui rendent le Maroc inoubliable.",
    pricesLabel: "EXCURSIONS & TARIFS", pricesTitle: "Votre aventure dans le désert.<br><em>Votre moment.</em>", pricesSub: "Un aperçu clair pour votre voyage dans le Sahara. Chaque expérience peut être demandée individuellement.", priceUnitVehicle: "PAR VÉHICULE", priceUnitPerson: "PAR PERSONNE", price4x4ShortTitle: "Découverte express", price4x4ShortCopy: "Une excursion intense d’une heure au cœur des dunes – au choix au lever ou au coucher du soleil.", price4x4CultureTitle: "Expérience culturelle et naturelle", price4x4CultureCopy: "Une excursion de 3 à 4 heures : visite d’une oasis et d’un puits traditionnel, rencontre avec une famille nomade, découverte de son mode de vie et de ses animaux, avec thé traditionnel et petite collation. Pour finir, admirez le coucher du soleil depuis une haute dune.", priceOnRequest: "Prix sur demande", priceUpTo4: "jusqu'à 4 voyageurs", priceCamelTitle: "Balade à dos de chameau au coucher du soleil", priceCamelCopy: "Un moment unique à travers les dunes dorées du Sahara.", pricePerPerson: "par personne", priceStandardTitle: "Campement standard", priceStandardCopy: "Une nuit au cœur du désert sous un magnifique ciel étoilé.", pricePerNight: "par personne / nuit", priceLuxuryTitle: "Campement de luxe", priceLuxuryCopy: "Une nuit spéciale dans le désert avec un confort supplémentaire.", pricePopular: "EXPÉRIENCE SPÉCIALE", priceTransferTitle: "Transfert en voiture privée", priceTransferCopy: "Transfert privé en voiture entre Errachidia et Merzouga.", priceTaxiTitle: "Transfert en taxi", priceTaxiCopy: "Taxi d’Errachidia à Merzouga.", priceOneWay: "aller simple", priceAsk: "Demander maintenant <span>↗</span>",
    tour1Title: "Excursions Sahara en 4×4",
    tour1Copy: "Explorez le désert et ses paysages fascinants en 4x4.",
    tour2Title: "Balades à dos de chameau",
    tour2Copy: "Découvrez le désert de manière traditionnelle et paisible.",
    tour3Title: "Nuit dans un campement du désert",
    tour3Copy: "Profitez du coucher du soleil et d'un magnifique ciel étoilé.",
    tour4Title: "Transferts en jeep et taxi",
    tour4Copy: "Transfert privé en jeep ou en taxi entre Errachidia et Merzouga.",
    quote: "Certains lieux se visitent. D'autres restent à jamais dans le cœur.",
    aboutLabel: "À PROPOS DE GOLDEN DESERT TOURS",
    aboutTitle: "Vivre le Maroc.<br><em>Les yeux grands ouverts.</em>",
    aboutCopy: "Golden Desert Tours souhaite vous faire découvrir la beauté du Maroc.",
    aboutCopy2: "Une question ou une idée précise ? Écrivez-nous.",
    aboutButton: "Faites notre connaissance",
    principlesEyebrow: "NOS CONVICTIONS",
    principlesTitle: "Ce qui rend chaque voyage <em>unique à nos yeux.</em>",
    principlesIntro: "Quatre principes guident notre façon de voyager et d’accueillir nos visiteurs.",
    principleLocalTitle: "Ancrés dans la région",
    principleLocalCopy: "Nous travaillons avec des habitants de Merzouga et des environs, qui connaissent leur terre et aiment en partager les histoires.",
    principleNatureTitle: "Respecter la nature",
    principleNatureCopy: "Les dunes sont un environnement précieux. Nous découvrons le désert avec attention et souhaitons le préserver pour les générations futures.",
    principleSmallTitle: "Du temps, pas la foule",
    principleSmallCopy: "Nous privilégions les petits groupes pour offrir une attention personnelle, des pauses sans précipitation et le calme du Sahara.",
    principleCultureTitle: "De vraies rencontres",
    principleCultureCopy: "Nous faisons découvrir la culture locale avec simplicité, à travers des échanges sincères, des traditions et des moments partagés.",
    galleryLabel: "MOMENTS AU MAROC",
    galleryTitle: "Découvrez la <em>beauté.</em>",
    gallerySub: "Un petit aperçu de ce qui vous attend.",
    contactLabel: "VOTRE PROCHAINE AVENTURE",
    contactTitle: "Prêt pour<br><em>le Maroc ?</em>",
    contactCopy: "Parlez-nous de vos projets. Envoyez-nous une demande.",
    formName: "Votre nom", formEmail: "Votre e-mail",
    formInterest: "Qu'est-ce qui vous intéresse ?",
    formChoose: "Veuillez choisir",
    formOptionSahara: "Excursion Sahara en 4×4",
    formOptionCamel: "Balade à dos de chameau",
    formOptionCamp: "Campement dans le désert",
    formOptionAirport: "Transfert en jeep ou en taxi",
    formOther: "Autre",
    formDate: "Date du voyage (facultatif)", formMessage: "Votre message",
    formSend: "Envoyer la demande",
    formHint: "Votre demande sera envoyée directement à Golden Desert Tours.",
    formSuccess: "Merci ! Votre demande a bien été envoyée.",
    formSavedNoEmail: "Votre demande a été enregistrée, mais l’e-mail de notification n’a pas pu être envoyé. Contactez-nous également via WhatsApp.",
    formError: "Votre demande n’a pas pu être enregistrée. Veuillez réessayer ou nous contacter via WhatsApp.",
    footerLine: "Des expériences inoubliables. De vrais souvenirs.",
    imprint: "Mentions légales", privacy: "Confidentialité",
    formPlaceholder: "Votre message ...",
    namePlaceholder: "Nom", emailPlaceholder: "nom@exemple.com"
  },

  es: {
    topline: "Tu aventura comienza en Marruecos",
    navHome: "Inicio", navTours: "Experiencias", navAbout: "Sobre nosotros",
    navGallery: "Galería", navActivities: "Actividades", navPrices: "Tours", navContact: "Contacto", navCta: "Solicitar viaje",
    heroEyebrow: "EXPERIENCIAS AUTÉNTICAS EN MARRUECOS",
    heroTitle: "Donde el desierto<br><em>escribe tu historia.</em>",
    heroCopy: "Vive la magia del Sáhara en 4x4, a lomos de un camello o bajo un cielo estrellado.",
    heroButton: "Descubrir experiencias", heroMore: "Más sobre nosotros ↓",
    introLabel: "LA AVENTURA TE LLAMA",
    introTitle: "Mucho más que un viaje.<br><em>Una sensación que permanece.</em>",
    introCopy: "Desde las dunas doradas hasta las noches tranquilas en un campamento del desierto.",
    experiencesLabel: "NUESTRAS EXPERIENCIAS",
    experiencesTitle: "Encuentra tu <em>aventura.</em>",
    experiencesSub: "Momentos inolvidables en Marruecos.",
    pricesLabel: "EXCURSIONES Y PRECIOS", pricesTitle: "Tu aventura en el desierto.<br><em>Tu momento.</em>", pricesSub: "Una guía clara para tu viaje al Sáhara. Puedes consultar cada experiencia por separado.", priceUnitVehicle: "POR VEHÍCULO", priceUnitPerson: "POR PERSONA", price4x4ShortTitle: "Descubrimiento rápido", price4x4ShortCopy: "Una intensa excursión de una hora por las dunas: elige el amanecer o el atardecer.", price4x4CultureTitle: "Experiencia cultural y natural", price4x4CultureCopy: "Una excursión de 3 a 4 horas: visita a un oasis y a un pozo tradicional, encuentro con una familia nómada, conocimiento de su forma de vida y sus animales, además de té tradicional y un pequeño tentempié. Para terminar, contempla la puesta de sol desde una duna alta.", priceOnRequest: "Precio a consultar", priceUpTo4: "hasta 4 viajeros", priceCamelTitle: "Paseo en camello al atardecer", priceCamelCopy: "Un recorrido especial por las dunas doradas del Sáhara.", pricePerPerson: "por persona", priceStandardTitle: "Campamento estándar", priceStandardCopy: "Una noche en el corazón del desierto bajo un cielo lleno de estrellas.", pricePerNight: "por persona / noche", priceLuxuryTitle: "Campamento de lujo", priceLuxuryCopy: "Una noche especial en el desierto con un extra de comodidad.", pricePopular: "EXPERIENCIA ESPECIAL", priceTransferTitle: "Traslado en coche privado", priceTransferCopy: "Traslado privado en coche entre Errachidia y Merzouga.", priceTaxiTitle: "Traslado en taxi", priceTaxiCopy: "Taxi de Errachidia a Merzouga.", priceOneWay: "solo ida", priceAsk: "Solicitar ahora <span>↗</span>",
    tour1Title: "Excursiones 4×4 por el Sáhara",
    tour1Copy: "Descubre el desierto y sus paisajes en un vehículo todoterreno.",
    tour2Title: "Paseos en camello",
    tour2Copy: "Disfruta del desierto de una manera tradicional y tranquila.",
    tour3Title: "Noche en un campamento del desierto",
    tour3Copy: "Disfruta de la puesta de sol y de un cielo estrellado.",
    tour4Title: "Traslados en jeep y taxi",
    tour4Copy: "Traslado privado en jeep o taxi entre Errachidia y Merzouga.",
    quote: "Hay lugares que visitas y otros que llevas para siempre en el corazón.",
    aboutLabel: "SOBRE GOLDEN DESERT TOURS",
    aboutTitle: "Descubre Marruecos.<br><em>Con los ojos bien abiertos.</em>",
    aboutCopy: "Golden Desert Tours quiere acercarte a la belleza de Marruecos.",
    aboutCopy2: "¿Tienes preguntas? Escríbenos.",
    aboutButton: "Conócenos",
    principlesEyebrow: "NUESTRA FILOSOFÍA",
    principlesTitle: "Lo que hace especial <em>cada viaje.</em>",
    principlesIntro: "Cuatro ideas que definen nuestra forma de viajar y recibir a nuestros huéspedes.",
    principleLocalTitle: "De la región",
    principleLocalCopy: "Colaboramos con personas de Merzouga y sus alrededores que conocen esta tierra y disfrutan compartiendo sus historias.",
    principleNatureTitle: "Respeto por la naturaleza",
    principleNatureCopy: "Las dunas son un entorno valioso. Exploramos el desierto con cuidado y queremos ayudar a conservarlo para el futuro.",
    principleSmallTitle: "Tiempo, no multitudes",
    principleSmallCopy: "Mantenemos grupos reducidos para ofrecer atención personal, paradas tranquilas y disfrutar de la calma del Sáhara.",
    principleCultureTitle: "Encuentros auténticos",
    principleCultureCopy: "Acercamos la cultura local de forma natural, mediante conversaciones sinceras, tradiciones y momentos compartidos.",
    galleryLabel: "MOMENTOS EN MARRUECOS",
    galleryTitle: "Descubre la <em>belleza.</em>",
    gallerySub: "Un pequeño adelanto de lo que te espera.",
    contactLabel: "TU PRÓXIMA AVENTURA",
    contactTitle: "¿Listo para<br><em>Marruecos?</em>",
    contactCopy: "Cuéntanos tus planes. Envíanos una consulta.",
    formName: "Tu nombre", formEmail: "Tu correo electrónico",
    formInterest: "¿Qué te interesa?",
    formChoose: "Por favor, selecciona",
    formOptionSahara: "Excursión 4×4 por el Sáhara",
    formOptionCamel: "Paseo en camello",
    formOptionCamp: "Campamento en el desierto",
    formOptionAirport: "Traslado en jeep o taxi",
    formOther: "Otro",
    formDate: "Fecha del viaje (opcional)", formMessage: "Tu mensaje",
    formSend: "Enviar consulta",
    formHint: "Tu consulta se enviará directamente a Golden Desert Tours.",
    formSuccess: "¡Gracias! Tu consulta se ha enviado correctamente.",
    formSavedNoEmail: "Tu consulta se guardó, pero no se pudo enviar el correo de notificación. Contáctanos también por WhatsApp.",
    formError: "No se pudo guardar tu consulta. Inténtalo de nuevo o contáctanos por WhatsApp.",
    footerLine: "Experiencias inolvidables. Recuerdos auténticos.",
    imprint: "Aviso legal", privacy: "Privacidad",
    formPlaceholder: "Tu mensaje ...",
    namePlaceholder: "Nombre", emailPlaceholder: "nombre@ejemplo.com"
  },

  ar: {
    topline: "مغامرتك تبدأ في المغرب",
    navHome: "الرئيسية", navTours: "التجارب", navAbout: "من نحن",
    navGallery: "معرض الصور", navActivities: "الأنشطة", navPrices: "الجولات", navContact: "اتصل بنا", navCta: "إرسال طلب الرحلة",
    heroEyebrow: "تجارب أصيلة في المغرب",
    heroTitle: "حيث تكتب الصحراء<br><em>قصتك الخاصة.</em>",
    heroCopy: "اكتشف سحر الصحراء الكبرى بسيارة الدفع الرباعي أو على ظهر الجمل أو تحت سماء مرصعة بالنجوم.",
    heroButton: "اكتشف التجارب", heroMore: "المزيد عنا ↓",
    introLabel: "المغامرة تناديك",
    introTitle: "أكثر من مجرد رحلة.<br><em>إحساس يبقى معك.</em>",
    introCopy: "من الكثبان الذهبية إلى الليالي الهادئة في مخيم الصحراء.",
    experiencesLabel: "تجاربنا",
    experiencesTitle: "اختر <em>مغامرتك.</em>",
    experiencesSub: "لحظات لا تُنسى في المغرب.",
    pricesLabel: "الجولات والأسعار", pricesTitle: "مغامرتك في الصحراء.<br><em>لحظتك الخاصة.</em>", pricesSub: "دليل واضح لرحلتك إلى الصحراء الكبرى. يمكنك الاستفسار عن كل تجربة بشكل منفصل.", priceUnitVehicle: "لكل سيارة", priceUnitPerson: "للشخص الواحد", price4x4ShortTitle: "جولة استكشاف سريعة", price4x4ShortCopy: "جولة مكثفة لمدة ساعة وسط الكثبان الرملية، ويمكن اختيار وقت شروق الشمس أو غروبها.", price4x4CultureTitle: "تجربة ثقافية وطبيعية", price4x4CultureCopy: "جولة لمدة 3 إلى 4 ساعات تشمل زيارة واحة وبئر تقليدي، ولقاء عائلة بدوية والتعرف على أسلوب حياتها وحيواناتها، مع شاي تقليدي ووجبة خفيفة. وفي الختام، استمتع بمشاهدة غروب الشمس من فوق كثيب رملي مرتفع.", priceOnRequest: "السعر عند الطلب", priceUpTo4: "حتى 4 ضيوف", priceCamelTitle: "ركوب الجمال وقت الغروب", priceCamelCopy: "رحلة مميزة بين الكثبان الذهبية للصحراء الكبرى.", pricePerPerson: "للشخص الواحد", priceStandardTitle: "مخيم صحراوي عادي", priceStandardCopy: "ليلة في قلب الصحراء تحت سماء مرصعة بالنجوم.", pricePerNight: "للشخص / الليلة", priceLuxuryTitle: "مخيم صحراوي فاخر", priceLuxuryCopy: "ليلة مميزة في الصحراء مع مزيد من الراحة.", pricePopular: "تجربة مميزة", priceTransferTitle: "النقل بسيارة خاصة", priceTransferCopy: "نقل خاص بالسيارة بين الرشيدية ومرزوكة.", priceTaxiTitle: "النقل بسيارة أجرة", priceTaxiCopy: "سيارة أجرة من الرشيدية إلى مرزوكة.", priceOneWay: "اتجاه واحد", priceAsk: "استفسر الآن <span>↗</span>",
    tour1Title: "رحلات الصحراء بسيارات الدفع الرباعي",
    tour1Copy: "اكتشف الصحراء ومناظرها الطبيعية بسيارة دفع رباعي.",
    tour2Title: "رحلات على ظهور الجمال",
    tour2Copy: "استمتع بالصحراء بطريقة تقليدية وهادئة.",
    tour3Title: "المبيت في مخيم صحراوي",
    tour3Copy: "استمتع بغروب الشمس وسماء مليئة بالنجوم.",
    tour4Title: "النقل بسيارة جيب أو سيارة أجرة",
    tour4Copy: "نقل خاص بسيارة جيب أو سيارة أجرة بين الرشيدية ومرزوكة.",
    quote: "هناك أماكن نزورها وأماكن تبقى في قلوبنا إلى الأبد.",
    aboutLabel: "عن GOLDEN DESERT TOURS",
    aboutTitle: "اكتشف المغرب.<br><em>بعينين مفتوحتين.</em>",
    aboutCopy: "اكتشف جمال المغرب مع Golden Desert Tours.",
    aboutCopy2: "هل لديك أسئلة؟ اكتب لنا.",
    aboutButton: "تعرّف علينا",
    principlesEyebrow: "ما نؤمن به",
    principlesTitle: "ما يجعل كل رحلة <em>مميزة بالنسبة لنا.</em>",
    principlesIntro: "أربعة مبادئ ترشد طريقتنا في السفر والترحيب بضيوفنا.",
    principleLocalTitle: "من قلب المنطقة",
    principleLocalCopy: "نعمل مع أبناء مرزوكة والمناطق المجاورة الذين يعرفون أرضهم ويحبون مشاركة قصصها معكم.",
    principleNatureTitle: "احترام الطبيعة",
    principleNatureCopy: "الكثبان بيئة ثمينة. نستكشف الصحراء بعناية ونسعى إلى الحفاظ عليها للأجيال القادمة.",
    principleSmallTitle: "وقت هادئ ومجموعات صغيرة",
    principleSmallCopy: "نحرص على أن تكون مجموعاتنا صغيرة، لنمنح كل ضيف اهتماماً شخصياً ونستمتع بهدوء الصحراء.",
    principleCultureTitle: "لقاءات أصيلة",
    principleCultureCopy: "نعرّفكم على ثقافة المنطقة من خلال أحاديث صادقة وتقاليد محلية ولحظات جميلة نتشاركها.",
    galleryLabel: "لحظات في المغرب",
    galleryTitle: "اكتشف <em>الجمال.</em>",
    gallerySub: "لمحة صغيرة عمّا ينتظرك.",
    contactLabel: "مغامرتك القادمة",
    contactTitle: "هل أنت مستعد<br><em>للمغرب؟</em>",
    contactCopy: "أخبرنا عن خططك وأرسل استفسارك.",
    formName: "اسمك", formEmail: "بريدك الإلكتروني",
    formInterest: "ما التجربة التي تهمك؟",
    formChoose: "يرجى الاختيار",
    formOptionSahara: "جولة صحراوية بسيارة الدفع الرباعي",
    formOptionCamel: "ركوب الجمال",
    formOptionCamp: "مخيم في الصحراء",
    formOptionAirport: "النقل من وإلى المطار",
    formOther: "شيء آخر",
    formDate: "تاريخ السفر (اختياري)", formMessage: "رسالتك",
    formSend: "إرسال الاستفسار",
    formHint: "سيتم إرسال استفسارك مباشرة إلى Golden Desert Tours.",
    formSuccess: "شكراً لك! تم إرسال استفسارك بنجاح.",
    formSavedNoEmail: "تم حفظ استفسارك، لكن تعذّر إرسال إشعار البريد الإلكتروني. يُرجى التواصل معنا أيضاً عبر واتساب.",
    formError: "تعذّر حفظ استفسارك. يُرجى المحاولة مرة أخرى أو التواصل معنا عبر واتساب.",
    footerLine: "تجارب لا تُنسى. ذكريات حقيقية.",
    imprint: "بيانات قانونية", privacy: "سياسة الخصوصية",
    formPlaceholder: "اكتب رسالتك هنا ...",
    namePlaceholder: "الاسم", emailPlaceholder: "name@example.com"
  }
};


// Texte für die ausführliche Reiseanfrage in allen Website-Sprachen
const travelFormTranslations = {
  de: {travelChoose:"Auswählen...",travelOtherCity:"Andere",travelOpen:"Reiseanfrage starten",travelEyebrow:"DEINE PERSÖNLICHE REISEANFRAGE",travelTitle:"Plane deine <em>Reise.</em>",travelIntro:"Nur dein Name und deine E-Mail-Adresse sind erforderlich. Je mehr du uns erzählst, desto besser wird unser erster Vorschlag.",travelStepOne:"Deine Reise",travelArrival:"Ankunftsdatum",travelDeparture:"Abreisedatum",travelFlexible:"Meine Termine sind flexibel",travelAdults:"Erwachsene",travelChildren:"Kinder",travelStartCity:"Startstadt",travelEndCity:"Zielstadt",travelStyle:"Reisestil",travelPrivate:"Privat",travelPrivateSub:"Nur deine Gruppe",travelShared:"Geteilt",travelSharedSub:"Kleine Gruppe",travelUnsure:"Nicht sicher",travelAccommodation:"Unterkunft",travelStandard:"Standard",travelComfort:"Komfort",travelLuxury:"Luxus",travelInterests:"Interessen (wähle alle passenden aus)",interestSahara:"Sahara & Kamelwanderung",interestLuxuryCamp:"Luxus-Wüstencamp",interestKasbahs:"Kasbahs & Berge",interestCities:"Kaiserliche Städte",interestFood:"Essen & Kultur",interestPhotography:"Fotografie",interestHiking:"Wandern",interestFamily:"Familienfreundlich",travelNotes:"Sonst noch etwas? (optional)",travelNotesPlaceholder:"Besondere Anlässe, Ernährungsbedürfnisse, Orte, die du gerne sehen würdest, Flugzeiten...",travelStepTwo:"Deine Daten",travelFullName:"Vollständiger Name *",travelEmail:"E-Mail *",travelPhone:"Telefon / WhatsApp (optional)",travelReply:"Bevorzugte Art zu antworten",travelReplyEmail:"E-Mail",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Meine Reiseanfrage senden",travelPrivacy:"Kostenlos und ohne Verpflichtung. Wir teilen deine Daten niemals.",travelSending:"Wird gesendet ...",travelSuccess:"Vielen Dank! Deine Reiseanfrage wurde gesendet.",travelSavedNoEmail:"Deine Reiseanfrage wurde gespeichert, aber die Benachrichtigungs-E-Mail konnte nicht gesendet werden. Bitte kontaktiere uns zusätzlich per WhatsApp.",travelError:"Die Anfrage konnte nicht gesendet werden. Bitte versuche es erneut."},
  en: {travelChoose:"Choose...",travelOtherCity:"Other",travelOpen:"Start your travel enquiry",travelEyebrow:"YOUR PERSONAL TRAVEL ENQUIRY",travelTitle:"Plan your <em>journey.</em>",travelIntro:"Only your name and email address are required. The more you tell us, the better your first proposal will be.",travelStepOne:"Your trip",travelArrival:"Arrival date",travelDeparture:"Departure date",travelFlexible:"My dates are flexible",travelAdults:"Adults",travelChildren:"Children",travelStartCity:"Starting city",travelEndCity:"Destination city",travelStyle:"Travel style",travelPrivate:"Private",travelPrivateSub:"Your group only",travelShared:"Shared",travelSharedSub:"Small group",travelUnsure:"Not sure",travelAccommodation:"Accommodation",travelStandard:"Standard",travelComfort:"Comfort",travelLuxury:"Luxury",travelInterests:"Interests (select all that apply)",interestSahara:"Sahara & camel trekking",interestLuxuryCamp:"Luxury desert camp",interestKasbahs:"Kasbahs & mountains",interestCities:"Imperial cities",interestFood:"Food & culture",interestPhotography:"Photography",interestHiking:"Hiking",interestFamily:"Family-friendly",travelNotes:"Anything else? (optional)",travelNotesPlaceholder:"Special occasions, dietary needs, places you'd like to visit, flight times...",travelStepTwo:"Your details",travelFullName:"Full name *",travelEmail:"Email *",travelPhone:"Phone / WhatsApp (optional)",travelReply:"Preferred way to contact you",travelReplyEmail:"Email",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Send my travel enquiry",travelPrivacy:"Free and without obligation. We never share your data.",travelSending:"Sending ...",travelSuccess:"Thank you! Your travel enquiry has been sent.",travelSavedNoEmail:"Your enquiry was saved, but the notification email could not be sent. Please also contact us via WhatsApp.",travelError:"Your enquiry could not be sent. Please try again."},
  fr: {travelChoose:"Choisir...",travelOtherCity:"Autre",travelOpen:"Commencer ma demande de voyage",travelEyebrow:"VOTRE DEMANDE DE VOYAGE PERSONNALISÉE",travelTitle:"Préparez votre <em>voyage.</em>",travelIntro:"Seuls votre nom et votre adresse e-mail sont nécessaires. Plus vous nous en dites, meilleure sera notre première proposition.",travelStepOne:"Votre voyage",travelArrival:"Date d’arrivée",travelDeparture:"Date de départ",travelFlexible:"Mes dates sont flexibles",travelAdults:"Adultes",travelChildren:"Enfants",travelStartCity:"Ville de départ",travelEndCity:"Ville d’arrivée",travelStyle:"Style de voyage",travelPrivate:"Privé",travelPrivateSub:"Votre groupe uniquement",travelShared:"Partagé",travelSharedSub:"Petit groupe",travelUnsure:"Je ne sais pas encore",travelAccommodation:"Hébergement",travelStandard:"Standard",travelComfort:"Confort",travelLuxury:"Luxe",travelInterests:"Centres d’intérêt (plusieurs choix possibles)",interestSahara:"Sahara et randonnée à dos de chameau",interestLuxuryCamp:"Campement de luxe dans le désert",interestKasbahs:"Kasbahs et montagnes",interestCities:"Villes impériales",interestFood:"Cuisine et culture",interestPhotography:"Photographie",interestHiking:"Randonnée",interestFamily:"Adapté aux familles",travelNotes:"Autre chose ? (facultatif)",travelNotesPlaceholder:"Occasions spéciales, besoins alimentaires, lieux à visiter, horaires de vol...",travelStepTwo:"Vos coordonnées",travelFullName:"Nom complet *",travelEmail:"E-mail *",travelPhone:"Téléphone / WhatsApp (facultatif)",travelReply:"Moyen de réponse préféré",travelReplyEmail:"E-mail",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Envoyer ma demande de voyage",travelPrivacy:"Gratuit et sans engagement. Nous ne partageons jamais vos données.",travelSending:"Envoi en cours ...",travelSuccess:"Merci ! Votre demande de voyage a bien été envoyée.",travelSavedNoEmail:"Votre demande a été enregistrée, mais l’e-mail de notification n’a pas pu être envoyé. Contactez-nous également via WhatsApp.",travelError:"La demande n’a pas pu être envoyée. Veuillez réessayer."},
  es: {travelChoose:"Seleccionar...",travelOtherCity:"Otra",travelOpen:"Iniciar solicitud de viaje",travelEyebrow:"TU SOLICITUD DE VIAJE PERSONALIZADA",travelTitle:"Prepara tu <em>viaje.</em>",travelIntro:"Solo necesitamos tu nombre y correo electrónico. Cuantos más detalles nos cuentes, mejor será nuestra primera propuesta.",travelStepOne:"Tu viaje",travelArrival:"Fecha de llegada",travelDeparture:"Fecha de salida",travelFlexible:"Mis fechas son flexibles",travelAdults:"Adultos",travelChildren:"Niños",travelStartCity:"Ciudad de salida",travelEndCity:"Ciudad de destino",travelStyle:"Estilo de viaje",travelPrivate:"Privado",travelPrivateSub:"Solo tu grupo",travelShared:"Compartido",travelSharedSub:"Grupo pequeño",travelUnsure:"No estoy seguro",travelAccommodation:"Alojamiento",travelStandard:"Estándar",travelComfort:"Confort",travelLuxury:"Lujo",travelInterests:"Intereses (puedes elegir varios)",interestSahara:"Sáhara y paseo en camello",interestLuxuryCamp:"Campamento de lujo",interestKasbahs:"Kasbahs y montañas",interestCities:"Ciudades imperiales",interestFood:"Gastronomía y cultura",interestPhotography:"Fotografía",interestHiking:"Senderismo",interestFamily:"Ideal para familias",travelNotes:"¿Algo más? (opcional)",travelNotesPlaceholder:"Ocasiones especiales, necesidades alimentarias, lugares que deseas visitar, horarios de vuelos...",travelStepTwo:"Tus datos",travelFullName:"Nombre completo *",travelEmail:"Correo electrónico *",travelPhone:"Teléfono / WhatsApp (opcional)",travelReply:"Forma de respuesta preferida",travelReplyEmail:"Correo electrónico",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Enviar mi solicitud de viaje",travelPrivacy:"Gratis y sin compromiso. Nunca compartimos tus datos.",travelSending:"Enviando ...",travelSuccess:"¡Gracias! Tu solicitud de viaje se ha enviado.",travelSavedNoEmail:"Tu solicitud se guardó, pero no se pudo enviar el correo de notificación. Contáctanos también por WhatsApp.",travelError:"No se pudo enviar la solicitud. Inténtalo de nuevo."},
  ar: {travelChoose:"اختر...",travelOtherCity:"أخرى",travelOpen:"ابدأ طلب رحلتك",travelEyebrow:"طلب رحلتك الشخصي",travelTitle:"خطط <em>لرحلتك.</em>",travelIntro:"نحتاج فقط إلى اسمك وبريدك الإلكتروني. كلما أخبرتنا بالمزيد، كان اقتراحنا الأول أفضل.",travelStepOne:"رحلتك",travelArrival:"تاريخ الوصول",travelDeparture:"تاريخ المغادرة",travelFlexible:"مواعيدي مرنة",travelAdults:"البالغون",travelChildren:"الأطفال",travelStartCity:"مدينة الانطلاق",travelEndCity:"مدينة الوصول",travelStyle:"أسلوب السفر",travelPrivate:"خاص",travelPrivateSub:"مجموعتك فقط",travelShared:"مشترك",travelSharedSub:"مجموعة صغيرة",travelUnsure:"غير متأكد",travelAccommodation:"الإقامة",travelStandard:"عادي",travelComfort:"مريح",travelLuxury:"فاخر",travelInterests:"الاهتمامات (يمكن اختيار أكثر من خيار)",interestSahara:"الصحراء ورحلات الجمال",interestLuxuryCamp:"مخيم صحراوي فاخر",interestKasbahs:"القصبات والجبال",interestCities:"المدن الإمبراطورية",interestFood:"الطعام والثقافة",interestPhotography:"التصوير",interestHiking:"المشي الجبلي",interestFamily:"مناسب للعائلات",travelNotes:"هل هناك شيء آخر؟ (اختياري)",travelNotesPlaceholder:"مناسبات خاصة، احتياجات غذائية، أماكن ترغب بزيارتها، مواعيد الرحلات...",travelStepTwo:"بياناتك",travelFullName:"الاسم الكامل *",travelEmail:"البريد الإلكتروني *",travelPhone:"الهاتف / واتساب (اختياري)",travelReply:"طريقة الرد المفضلة",travelReplyEmail:"البريد الإلكتروني",travelReplyWhatsApp:"واتساب",travelSubmit:"إرسال طلب الرحلة",travelPrivacy:"مجاناً وبدون التزام. لن نشارك بياناتك أبداً.",travelSending:"جارٍ الإرسال ...",travelSuccess:"شكراً لك! تم إرسال طلب رحلتك بنجاح.",travelSavedNoEmail:"تم حفظ طلبك، لكن تعذّر إرسال إشعار البريد الإلكتروني. يُرجى التواصل معنا أيضاً عبر واتساب.",travelError:"تعذّر إرسال الطلب. يُرجى المحاولة مرة أخرى."}
};
Object.entries(travelFormTranslations).forEach(([lang, values]) => Object.assign(translations[lang], values));

// Sprache einstellen und Formularauswahl übersetzen
const languageSelect = document.getElementById("languageSelect");

function translateInterestOptions(texts) {
  const select = document.querySelector(
    '#contactForm select[name="interest"], #contactForm select'
  );

  if (!select) return;

  const optionTexts = [
    texts.formChoose,
    texts.formOptionSahara,
    texts.formOptionCamel,
    texts.formOptionCamp,
    texts.formOptionAirport,
    texts.formOther
  ];

  Array.from(select.options).forEach((option, index) => {
    if (optionTexts[index] !== undefined) {
      option.textContent = optionTexts[index];
    }
  });
}

function setLanguage(language) {
  const lang = translations[language] ? language : "de";
  const texts = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (texts[key] !== undefined) {
      element.innerHTML = texts[key];
    }
  });

  // Abschnitt „Über uns“ in derselben Sprachumschaltung aktualisieren
  document.querySelectorAll("#about [data-about-de]").forEach(element => {
    const translatedText = element.getAttribute("data-about-" + lang);
    element.textContent = translatedText || element.getAttribute("data-about-de");
  });
  const aboutSection = document.getElementById("about");
  if (aboutSection) {
    aboutSection.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    aboutSection.setAttribute("lang", lang);
  }

  const name = document.querySelector('[name="name"]');
  const email = document.querySelector('[name="email"]');
  const message = document.querySelector('[name="message"]');

  if (name) name.placeholder = texts.namePlaceholder;
  if (email) email.placeholder = texts.emailPlaceholder;
  if (message) message.placeholder = texts.formPlaceholder;
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.getAttribute("data-i18n-placeholder");
    const translated = texts[key] || travelFormTranslations[lang]?.[key];
    if (translated) element.placeholder = translated;
  });

  translateInterestOptions(texts);

  if (languageSelect) languageSelect.value = lang;

  try {
    localStorage.setItem("goldenDesertLanguage", lang);
  } catch (error) {
    console.warn("Sprache konnte nicht gespeichert werden.", error);
  }
}

if (languageSelect) {
  languageSelect.addEventListener("change", event => {
    setLanguage(event.target.value);

    // Sprachmenü nach der Auswahl auch auf dem Handy schließen
    const mobileNav = document.getElementById("mainNav");
    const mobileMenuToggle = document.getElementById("menuToggle");
    if (mobileNav) mobileNav.classList.remove("open");
    if (mobileMenuToggle) mobileMenuToggle.setAttribute("aria-expanded", "false");
  });

  ["es", "ar"].forEach(code => {
    if (!Array.from(languageSelect.options).some(option => option.value === code)) {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = code === "es" ? "Español" : "العربية";
      languageSelect.appendChild(option);
    }
  });
}

let savedLanguage = "de";

try {
  savedLanguage = localStorage.getItem("goldenDesertLanguage") || "de";
} catch (error) {}

setLanguage(savedLanguage);

// Mobiles Menü
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Aktiven Navigationspunkt erst nach dem Scrollen aktualisieren
(() => {
  const links = Array.from(document.querySelectorAll('#mainNav a[href^="#"]'))
    .filter(link => link.getAttribute("href").length > 1);
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActive(id) {
    links.forEach(link => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function updateFromScroll() {
    const marker = window.innerHeight * 0.35;
    let current = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });
    if (current) setActive(current.id);
  }

  let scrollTimer;
  window.addEventListener("scroll", () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateFromScroll, 180);
  }, { passive: true });

  links.forEach(link => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setActive(id);
    });
  });

  const initialId = window.location.hash.slice(1);
  if (initialId && sections.some(section => section.id === initialId)) {
    setActive(initialId);
  } else {
    updateFromScroll();
  }
})();

// Mobiles Social-Menü: Instagram und YouTube auf-/zuklappen
(() => {
  const toggle = document.getElementById("shareToggle");
  const links = document.getElementById("socialLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    links.hidden = isOpen;
  });
})();

// Jahreszahl im Footer
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Touren aus dem Backend laden
let apiTours = [];

async function loadTours() {
  try {
    const response = await fetch(`${API_URL}/api/touren`);

    if (!response.ok) {
      throw new Error("Touren konnten nicht geladen werden.");
    }

    apiTours = await response.json();

    if ((languageSelect?.value || "de") === "de") {
      const cards = document.querySelectorAll(".tour-card");

      cards.forEach((card, index) => {
        const tour = apiTours[index];
        if (!tour) return;

        const heading = card.querySelector("h3");
        const paragraph = card.querySelector("p");

        if (heading) heading.textContent = tour.name;
        if (paragraph) paragraph.textContent = tour.beschreibung;
      });
    }
  } catch (error) {
    console.warn("Touren-API nicht erreichbar:", error);
  }
}

// Touren-Button: passende Auswahl im Kontaktformular setzen
function selectTourFromCard(card, index) {
  const select = document.querySelector(
    '#contactForm select[name="interest"], #contactForm select'
  );

  if (!select) return;

  const optionIndex = index + 1;

  if (select.options[optionIndex]) {
    select.selectedIndex = optionIndex;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

document.querySelectorAll(".tour-card").forEach((card, index) => {
  const buttons = card.querySelectorAll("a, button");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      selectTourFromCard(card, index);
    });
  });
});

// Kontaktformular an das Backend senden
// Ausführliches Reiseanfrage-Formular
const travelModal = document.getElementById("travelRequestModal");
const openTravelRequest = document.getElementById("openTravelRequest");
const closeTravelRequest = document.getElementById("closeTravelRequest");
const travelRequestForm = document.getElementById("travelRequestForm");

function openTravelModal() {
  if (!travelModal) return;
  travelModal.hidden = false;
  document.body.classList.add("travel-modal-open");
  closeTravelRequest?.focus();
}
function closeTravelModal() {
  if (!travelModal) return;
  travelModal.hidden = true;
  document.body.classList.remove("travel-modal-open");
}
openTravelRequest?.addEventListener("click", openTravelModal);
document.querySelector(".nav-cta")?.addEventListener("click", event => {
  event.preventDefault();
  openTravelModal();
  document.getElementById("mainNav")?.classList.remove("open");
  document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
});
closeTravelRequest?.addEventListener("click", closeTravelModal);
travelModal?.querySelector("[data-close-travel]")?.addEventListener("click", closeTravelModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && travelModal && !travelModal.hidden) closeTravelModal();
});

if (travelRequestForm) {
  travelRequestForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!travelRequestForm.reportValidity()) return;
    const data = new FormData(travelRequestForm);
    const interests = data.getAll("interests");
    const details = [
      "REISEANFRAGE – GOLDEN DESERT TOURS",
      "Ankunft: " + (data.get("arrival") || "Nicht angegeben"),
      "Abreise: " + (data.get("departure") || "Nicht angegeben"),
      "Termine flexibel: " + (data.get("flexible") ? "Ja" : "Nein"),
      "Erwachsene: " + (data.get("adults") || "2"),
      "Kinder: " + (data.get("children") || "0"),
      "Startstadt: " + (data.get("startCity") || "Nicht angegeben"),
      "Zielstadt: " + (data.get("endCity") || "Nicht angegeben"),
      "Reisestil: " + (data.get("style") || "Nicht angegeben"),
      "Unterkunft: " + (data.get("accommodation") || "Nicht angegeben"),
      "Interessen: " + (interests.length ? interests.join(", ") : "Keine Auswahl"),
      "Weitere Wünsche: " + (data.get("notes") || "Keine"),
      "Telefon / WhatsApp: " + (data.get("phone") || "Nicht angegeben"),
      "Bevorzugte Antwort: " + (data.get("reply") || "E-Mail")
    ].join("\n");
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      interest: "Individuelle Reiseanfrage",
      date: String(data.get("arrival") || "").trim(),
      message: details,
      language: document.documentElement.lang || "de"
    };
    const button = travelRequestForm.querySelector('button[type="submit"]');
    const lang = languageSelect?.value || "de";
    const texts = travelFormTranslations[lang] || travelFormTranslations.de;
    if (button) { button.disabled = true; button.querySelector("span").textContent = texts.travelSending; }
    try {
      const response = await fetch(CONTACT_URL, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.detail || result.message || "Request failed");
      alert(result.email_sent === false ? texts.travelSavedNoEmail : texts.travelSuccess);
      travelRequestForm.reset();
      closeTravelModal();
    } catch (error) {
      console.error("Fehler beim Senden der Reiseanfrage:", error);
      alert(texts.travelError);
    } finally {
      if (button) {
        button.disabled = false;
        button.querySelector("span").textContent = texts.travelSubmit;
      }
    }
  });
}

// Website starten
loadTours();



// Kundenbewertungen: Originaltexte und Übersetzungen aus dem Backend
const reviewTranslations = {
  de: {nav:"Bewertungen",eyebrow:"GÄSTESTIMMEN",title:"Erlebnisse, die <em>in Erinnerung bleiben.</em>",subtitle:"Lies, was unsere Gäste über ihre Zeit in der Sahara berichten.",formTitle:"Teile deine Erfahrung",formIntro:"Deine Bewertung wird vor der Veröffentlichung geprüft.",name:"Dein Name",rating:"Deine Bewertung",comment:"Dein Kommentar",send:"Bewertung senden",empty:"Noch keine freigegebenen Bewertungen.",success:"Vielen Dank! Deine Bewertung wartet auf Freigabe.",error:"Die Bewertung konnte nicht gesendet werden. Bitte versuche es erneut.",more:"Mehr anzeigen",less:"Weniger anzeigen"},
  en: {nav:"Reviews",eyebrow:"GUEST REVIEWS",title:"Experiences that <em>stay with you.</em>",subtitle:"Read what our guests say about their time in the Sahara.",formTitle:"Share your experience",formIntro:"Your review will be checked before publication.",name:"Your name",rating:"Your rating",comment:"Your comment",send:"Submit review",empty:"There are no approved reviews yet.",success:"Thank you! Your review is awaiting approval.",error:"Your review could not be submitted. Please try again.",more:"Read more",less:"Show less"},
  fr: {nav:"Avis",eyebrow:"AVIS DES VOYAGEURS",title:"Des expériences <em>inoubliables.</em>",subtitle:"Découvrez les témoignages de nos voyageurs dans le Sahara.",formTitle:"Partagez votre expérience",formIntro:"Votre avis sera vérifié avant publication.",name:"Votre nom",rating:"Votre note",comment:"Votre commentaire",send:"Envoyer l’avis",empty:"Aucun avis approuvé pour le moment.",success:"Merci ! Votre avis attend sa validation.",error:"L’envoi de votre avis a échoué. Veuillez réessayer.",more:"Afficher plus",less:"Afficher moins"},
  es: {nav:"Opiniones",eyebrow:"OPINIONES DE VIAJEROS",title:"Experiencias que <em>permanecen.</em>",subtitle:"Lee lo que nuestros viajeros cuentan sobre su estancia en el Sáhara.",formTitle:"Comparte tu experiencia",formIntro:"Tu opinión será revisada antes de publicarse.",name:"Tu nombre",rating:"Tu valoración",comment:"Tu comentario",send:"Enviar opinión",empty:"Todavía no hay opiniones aprobadas.",success:"¡Gracias! Tu opinión está pendiente de aprobación.",error:"No se pudo enviar tu opinión. Inténtalo de nuevo.",more:"Mostrar más",less:"Mostrar menos"},
  ar: {nav:"التقييمات",eyebrow:"آراء الضيوف",title:"تجارب <em>تبقى في الذاكرة.</em>",subtitle:"اقرأ ما يقوله ضيوفنا عن رحلتهم في الصحراء الكبرى.",formTitle:"شارك تجربتك",formIntro:"ستتم مراجعة تقييمك قبل نشره.",name:"اسمك",rating:"تقييمك",comment:"تعليقك",send:"إرسال التقييم",empty:"لا توجد تقييمات منشورة بعد.",success:"شكراً لك! تقييمك بانتظار الموافقة.",error:"تعذر إرسال تقييمك. يرجى المحاولة مرة أخرى.",more:"عرض المزيد",less:"عرض أقل"}
};
function updateReviewLabels() {
  const lang = languageSelect?.value || "de";
  const texts = reviewTranslations[lang] || reviewTranslations.de;
  document.querySelectorAll("[data-review-i18n]").forEach(el => {
    const key = el.dataset.reviewI18n;
    if (texts[key]) el.innerHTML = texts[key];
  });
  const section = document.getElementById("reviews");
  if (section) { section.dir = lang === "ar" ? "rtl" : "ltr"; section.lang = lang; }
}
async function loadReviews() {
  const list = document.getElementById("reviewsList");
  if (!list) return;
  const lang = languageSelect?.value || "de";
  const texts = reviewTranslations[lang] || reviewTranslations.de;
  try {
    const response = await fetch(`${API_URL}/api/bewertungen?sprache=${lang}`);
    if (!response.ok) throw new Error("Reviews unavailable");
    const reviews = await response.json();
    list.replaceChildren();
    if (!reviews.length) {
      const empty = document.createElement("p"); empty.className = "reviews-empty";
      empty.textContent = texts.empty; list.appendChild(empty); return;
    }
    reviews.forEach(review => {
      const card = document.createElement("article"); card.className = "review-card";
      const stars = document.createElement("div"); stars.className = "review-stars";
      stars.textContent = "★".repeat(review.rating) + "☆".repeat(5-review.rating);
      stars.setAttribute("aria-label", `${review.rating} / 5`);

      const fullComment = String(review.comment || "").trim();
      const sentences = fullComment.match(/[^.!?؟۔…]+[.!?؟۔…]+(?:["'’”»)}\]]+)?|[^.!?؟۔…]+$/gu) || [fullComment];
      const hasMore = sentences.length > 2;
      const comment = document.createElement("p");
      comment.className = "review-text";
      comment.textContent = hasMore ? sentences.slice(0, 2).join(" ").trim() : fullComment;

      const author = document.createElement("strong"); author.textContent = review.name;
      card.append(stars, comment, author);

      if (hasMore) {
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "review-read-more";
        toggle.textContent = texts.more;
        toggle.setAttribute("aria-expanded", "false");
        toggle.addEventListener("click", () => {
          const expanded = toggle.getAttribute("aria-expanded") === "true";
          comment.textContent = expanded ? sentences.slice(0, 2).join(" ").trim() : fullComment;
          toggle.setAttribute("aria-expanded", String(!expanded));
          toggle.textContent = expanded ? texts.more : texts.less;
        });
        card.appendChild(toggle);
      }

      list.appendChild(card);
    });
  } catch (error) {
    console.warn("Bewertungen konnten nicht geladen werden:", error);
    list.replaceChildren();
  }
}
const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(reviewForm);
    const button = reviewForm.querySelector('button[type="submit"]');
    const message = document.getElementById("reviewMessage");
    const lang = languageSelect?.value || "de";
    const texts = reviewTranslations[lang] || reviewTranslations.de;
    button.disabled = true;
    try {
      const response = await fetch(`${API_URL}/api/bewertungen`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:String(data.get("name")||"").trim(),rating:Number(data.get("rating")),comment:String(data.get("comment")||"").trim(),language:lang})
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.detail || "Request failed");
      message.textContent = texts.success; message.className = "review-message success";
      reviewForm.reset();
    } catch (error) {
      message.textContent = texts.error; message.className = "review-message error";
    } finally { button.disabled = false; }
  });
}
languageSelect?.addEventListener("change", () => {
  updateReviewLabels();
  loadReviews().then(() => window.dispatchEvent(new Event("reviews-layout-updated")));
});
updateReviewLabels();
loadReviews().then(() => window.dispatchEvent(new Event("reviews-layout-updated")));


// Sanfte Einblendung der Preiskarten beim Scrollen
if ("IntersectionObserver" in window) {
  const priceCards = document.querySelectorAll(".price-card");
  const priceObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("price-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  priceCards.forEach(card => priceObserver.observe(card));
}


// Fotogalerie mit Großansicht und Vor-/Zurück-Navigation
(() => {
  const photos = ["Aérodrome Errachidia-Moulay Ali Chérif.webp","autocrossfahrer.jpg","autofahrerinmitkurzenhosen.jpg","autostrassemitwueste.jpg","einkamelinderwueste.jpg","einwegzumzelt.jpg","eurofraumitkopftuchundkamel.jpg","eurofrausitzaufeinempferd.jpg","eurojepfahrerinderwueste.jpg","eurokamelreiterinderwueste.jpg","fraureitetaufeinpferdinderwueste.jpg","fuenfkamelreiterinderwueste.jpg","kameleinderwueste.jpg","kamelfuehrerunddiereiter.jpg","kamelreiter.jpg","motorradfahrer2.jpg","motorradfahrerinderwueste.jpg","nachtstanzenumdasfeuer.jpg","nahaufnahmedervierkamelreiter.jpg","nurduenen.jpg","riesenkaravane.jpg","schoeneshausinderwueste.jpg","siebenkamelreiter.jpg","sonnenuntergangmit baueme.jpg","sonnenuntergangmitKamelreiter.jpg","sonnenuntergangundzelte.jpg","vierkamelreiter.jpg","wohnzimmerinderwueste.jpg","wuestenaraberspielmitsandimsonnenuntergang.jpg","zelteinderwuese.jpg","zweiarabermithandyinderwueste.jpg","zweieurofrauenreitenaufkamel.jpg","zweieuromaennerschauensichdenuntergangan.jpg","zweikamelreiter.jpg"];
  const grid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("galleryLightbox");
  const largeImage = document.getElementById("galleryLightboxImage");
  const counter = document.getElementById("galleryCounter");
  if (!grid || !lightbox || !largeImage || !counter) return;

  let currentPhoto = 0;

  photos.forEach((filename, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-tile";
    button.setAttribute("aria-label", `Foto ${index + 1} groß anzeigen`);

    const img = document.createElement("img");
    img.src = "images/" + encodeURIComponent(filename);
    img.alt = `Golden Desert Tours – Sahara-Foto ${index + 1}`;
    img.loading = index < 8 ? "eager" : "lazy";
    img.decoding = "async";
    button.appendChild(img);

    button.addEventListener("click", () => {
      currentPhoto = index;
      showPhoto();
      lightbox.showModal();
    });
    grid.appendChild(button);
  });

  function showPhoto() {
    largeImage.src = "images/" + encodeURIComponent(photos[currentPhoto]);
    largeImage.alt = `Sahara-Foto ${currentPhoto + 1} von ${photos.length}`;
    counter.textContent = `${currentPhoto + 1} / ${photos.length}`;
  }

  function movePhoto(direction) {
    currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
    showPhoto();
  }

  document.getElementById("galleryClose")?.addEventListener("click", () => lightbox.close());
  document.getElementById("galleryPrev")?.addEventListener("click", () => movePhoto(-1));
  document.getElementById("galleryNext")?.addEventListener("click", () => movePhoto(1));

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") movePhoto(-1);
    if (event.key === "ArrowRight") movePhoto(1);
  });
})();


// KONTAKT-LINK: Nach dem vollständigen Laden direkt zum Kontaktbereich scrollen.
// So bleibt das Bewertungsformular oberhalb des Kontaktbereichs nicht im Bild.
(function () {
  function showContactTarget() {
    if (window.location.hash !== "#contact") return;

    const contact = document.getElementById("contact");
    if (!contact) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const header = document.querySelector(".header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const top = window.scrollY + contact.getBoundingClientRect().top - headerHeight;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      });
    });
  }

  // Die Bewertungen werden asynchron geladen und verändern die Höhe des
  // Abschnitts oberhalb von Kontakt. Danach den Kontaktpunkt erneut ausrichten.
  window.addEventListener("reviews-layout-updated", showContactTarget);

  if (document.readyState === "complete") {
    showContactTarget();
  } else {
    window.addEventListener("load", showContactTarget, { once: true });
  }
})();
