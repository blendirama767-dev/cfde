/* ==========================================================================
   CFDE — interactions, translations and scroll animations
   ========================================================================== */
(function () {
"use strict";

/* ---------------------------------------------------------------- i18n -- */
const translations = {
  sq: {
    skip_link: "Kalo te përmbajtja", back_to_top: "Kthehu lart ↑", footer_rights: "Qendra për Edukim Digjital",
    nav_home: "Ballina", nav_about: "Rreth nesh", nav_areas: "Fushat e veprimit", nav_projects: "Projekte & Aktivitete", nav_engage: "Angazhohu", nav_contact: "Kontakt", nav_cta: "Na kontakto",
    hero_kicker: "Qendra për Edukim Digjital", hero_title: "Edukimi hap dyer.", hero_text: "Fuqizojmë njerëzit përmes edukimit digjital, teknologjisë dhe mundësive të reja.",
    hero_btn_work: "Eksploro punën tonë", hero_btn_mission: "Zbulo misionin tonë", hero_scroll: "Lëviz poshtë për ta hapur", portal_text: "Njohuria hap mundësi të reja.",
    manifesto_label: "Qëllimi ynë",
    statement_text: "CFDE bashkon mësimin joformal, teknologjinë praktike dhe mbështetjen njerëzore për ta bërë botën digjitale më të qasshme për të gjithë.",
    m_1: "Edukim joformal", m_2: "Trajnime profesionale në IT", m_3: "Kompetenca digjitale", m_4: "Përfshirje", m_5: "Teknologji e përgjegjshme", m_6: "Mundësi të reja", m_7: "Vetëbesim digjital", m_8: "Bashkëpunim",
    pathways_label: "Si krijojmë momentum", pathways_title: "Tri rrugë. Një drejtim.", path_cta: "Mëso më shumë",
    pathway_1_label: "Mëso", pathway_1_title: "Bëje botën digjitale të kuptueshme.", pathway_1_text: "Koncepte të qarta digjitale, të shpjeguara në mënyrë praktike dhe të qasshme për çdo nivel.",
    pathway_2_label: "Ndërto", pathway_2_title: "Ktheje njohurinë në aftësi praktike.", pathway_2_text: "Ushtrime, mjete dhe projekte që e kthejnë mësimin në aftësi të dobishme për punë dhe jetë.",
    pathway_3_label: "Lidhu", pathway_3_title: "Gjej njerëz dhe mundësi që të çojnë përpara.", pathway_3_text: "Bashkëpunim me njerëz dhe organizata, me mundësi që publikohen sapo të konfirmohen.",
    bento_label: "Fushat e veprimit", bento_title: "Gjithçka që bëjmë, në një vend.", view_areas: "Të gjitha fushat",
    bento_nonprofit_title: "Joprofitabile", bento_nonprofit_text: "Burimet e organizatës orientohen tërësisht drejt misionit.", bento_place_title: "Prishtinë, Kosovë",
    area_education_title: "Edukim dhe trajnim", area_education_text: "Edukim joformal dhe trajnime profesionale të dizajnuara për të forcuar aftësitë digjitale në mënyra praktike dhe të qasshme.",
    area_it_title: "Teknologji informative", area_it_text: "Aktivitete të lidhura me njohuri IT, kompetenca digjitale dhe përdorim të përgjegjshëm të teknologjisë.",
    area_funds_title: "Inovacion dhe qasje e barabartë", area_funds_text: "Promovim i inovacionit, ndërmarrësisë dhe qasjes së barabartë në teknologji e edukim digjital.",
    process_label: "Rruga e mësimit", process_heading: "Nga kureshtja te vetëbesimi.", process_end: "Hapi i radhës është i yti.",
    process_title_1: "Mëso", process_title_2: "Praktiko", process_title_3: "Zbato",
    process_1: "Koncepte të qarta digjitale", process_2: "Aftësi dhe mjete të dobishme", process_3: "Vetëbesim për mundësi reale",
    process_long_1: "Fillojmë me bazat dhe i bëjmë të qarta, hap pas hapi, pa marrë asgjë si të mirëqenë.",
    process_long_2: "Mësimi bëhet aftësi përmes ushtrimeve, mjeteve dhe punës praktike.",
    process_long_3: "Aftësitë e reja kthehen në vetëbesim për mësim, punë dhe pjesëmarrje.",
    latest_label: "Projekte & Aktivitete", latest_title: "Çfarë po hapet tani.", view_all: "Shiko të gjitha",
    faq_label: "Pyetje të shpeshta", faq_title: "Pyetjet që na bëhen më shpesh.",
    faq_q1: "Çfarë është CFDE?", faq_a1: "Qendra për Edukim Digjital është një organizatë joprofitabile që promovon edukimin joformal dhe trajnimet profesionale në teknologjinë e informacionit.",
    faq_q2: "Kush mund të bëhet anëtar?", faq_a2: "Anëtarësimi është i hapur për njerëzit që pranojnë statutin dhe mbështesin qëllimet e organizatës.",
    faq_q3: "Ku publikohen thirrjet dhe mundësitë?", faq_a3: "Thirrjet e hapura dhe mundësitë e pjesëmarrjes publikohen te faqja Projekte & Aktivitete, vetëm pasi të jenë konfirmuar.",
    faq_q4: "Si mund të bashkëpunojmë?", faq_a4: "Organizatat dhe profesionistët mund ta kontaktojnë CFDE-në rreth edukimit, teknologjisë dhe zhvillimit komunitar.",
    faq_q5: "Si qeveriset organizata?", faq_a5: "CFDE vepron përmes Kuvendit të Anëtarëve dhe Bordit Ekzekutiv, me burime joprofitabile të orientuara drejt misionit të organizatës.",
    closing_label: "Dera është e hapur", home_cta_title: "Gati për të hapur derën e radhës?", home_cta_btn: "Kontakto CFDE", closing_secondary: "Shiko projektet",
    about_label: "Rreth nesh", about_page_title: "Një qendër joprofitabile e ndërtuar rreth qasjes në njohuri digjitale.", about_page_text: "CFDE promovon edukim joformal dhe trajnime profesionale në teknologjinë e informacionit, duke ndihmuar njerëzit të forcojnë aftësitë për botën digjitale.",
    mission_label: "Misioni", mission_title: "I ndihmojmë njerëzit të ecin përpara me vetëbesim digjital.",
    vision_title: "Vizioni", vision_text: "Një komunitet ku aftësitë digjitale krijojnë qasje në mësim, punë dhe pjesëmarrje.",
    values_title: "Vlerat", values_text: "Qartësi, përfshirje, mësim praktik dhe përdorim i përgjegjshëm i teknologjisë.",
    governance_title: "Qeverisja", governance_text: "CFDE vepron përmes Kuvendit të Anëtarëve dhe Bordit Ekzekutiv, me burime joprofitabile të orientuara drejt misionit të organizatës.",
    logo_story_label: "Identiteti", logo_story_title: "Kuptimi pas logos sonë", logo_story_intro: "Logoja jonë frymëzohet nga një besim i thjeshtë: edukimi hap dyer.",
    logo_story_1: "Dera e hapur përfaqëson qasje në njohuri, aftësi të reja dhe mundësi në botën digjitale.",
    logo_story_2: "Korniza navy simbolizon një bazë të fortë për mësim, ndërsa dera blu përfaqëson kureshtjen, progresin dhe mundësinë.",
    logo_story_3: "Detaji i frymëzuar nga kursori e lidh derën me teknologjinë, duke shprehur se si aftësitë digjitale mund të hapin rrugë të reja në jetë.",
    logo_story_4: "Së bashku, këto elemente pasqyrojnë qëllimin e Digital Education: t’i ndihmojë njerëzit të zhvillojnë aftësitë dhe vetëbesimin për të ecur përpara.",
    logo_story_5: "Dera e hapur është një ftesë për të mësuar, për të marrë pjesë dhe për të zbuluar mundësi të reja.",
    about_cta_title: "Bëhu pjesë e rrugës sonë.",
    areas_label: "Fushat e veprimit", areas_page_title: "Programe të fokusuara për progres praktik digjital.", areas_page_text: "Puna e CFDE-së organizohet rreth edukimit, teknologjisë së informacionit dhe mundësive të shpallura me kujdes për zhvillim.",
    projects_label: "Projekte & Aktivitete", projects_page_title: "Një arkiv i gjallë i punës së CFDE-së.", projects_page_text: "Projektet, trajnimet, aktivitetet dhe fotot e CFDE-së, të gjitha në një vend dhe gjithmonë të përditësuara.",
    apply_now: "Apliko tani", watch_video: "Shiko videon", empty_posts_title: "Aktivitetet do të publikohen këtu", empty_posts_text: "Njoftimet dhe mundësitë e pjesëmarrjes do të shfaqen pasi të jenë konfirmuar.",
    filter_all: "Të gjitha", filter_project: "Projekte", filter_activity: "Aktivitete", filter_training: "Trajnime", filter_photo: "Foto",
    engage_label: "Angazhohu", engage_page_title: "Pjesëmarrja fillon me një bisedë të thjeshtë.", engage_page_text: "Nëse ndani qëllimin e CFDE-së, mund të kontaktoni organizatën për anëtarësim, bashkëpunim ose mundësi të ardhshme.",
    engage_membership_title: "Anëtarësimi", engage_membership_text: "Anëtarësimi është i hapur për njerëzit që pranojnë statutin dhe mbështesin qëllimet e organizatës.",
    engage_collab_title: "Bashkëpunimi", engage_collab_text: "Organizatat dhe profesionistët mund të lidhen me CFDE rreth edukimit, teknologjisë dhe zhvillimit komunitar.",
    engage_opps_title: "Mundësitë", engage_opps_text: "Thirrjet e hapura dhe mundësitë e pjesëmarrjes publikohen te Projektet & Aktivitetet kur konfirmohen.",
    engage_cta_title: "Na tregoni si dëshironi të merrni pjesë.", engage_cta_btn: "Na kontakto",
    contact_label: "Kontakt", contact_page_title: "Jemi këtu për pyetjet tuaja.", contact_page_text: "Na telefononi ose na vizitoni në Prishtinë. Do të jemi të lumtur t’ju përgjigjemi.",
    phone_lbl: "Telefon", address_lbl: "Adresë", email_lbl: "Email", contact_address: "Dervish Çollaku, No.76, 10000, Prishtinë, Kosovë", contact_email_pending: "Në pritje të konfirmimit",
    form_name: "Emri", form_email: "Email", form_subject: "Tema", form_message: "Mesazhi", form_send: "Dërgo mesazhin",
    form_unavailable: "Dërgimi nuk është konfiguruar", form_delivery_pending: "Dërgimi i mesazheve do të aktivizohet sapo organizata të konfigurojë adresën zyrtare të pranimit.",
    footer_text: "Qendra për Edukim Digjital është një organizatë joprofitabile që ndihmon njerëzit të zhvillojnë aftësi dhe besim në botën digjitale.",
    footer_nav: "Navigimi", footer_focus: "Fokusi", footer_focus_1: "Edukim joformal", footer_focus_2: "Trajnime profesionale në IT", footer_focus_3: "Kompetenca digjitale",
    footer_contact: "Kontakti", footer_address: "Dervish Çollaku, No.76, 10000, Prishtinë, Kosovë", footer_email: "Email: në pritje të konfirmimit", admin_link: "Admin",
    type_activity: "Aktivitet", type_training: "Trajnim", type_project: "Projekt", type_photo: "Foto",
    theme_to_dark: "Kalo në temën e errët", theme_to_light: "Kalo në temën e çelët", menu_open: "Hap menunë", menu_close: "Mbyll menunë"
  },
  en: {
    skip_link: "Skip to content", back_to_top: "Back to top ↑", footer_rights: "Digital Education Center",
    nav_home: "Home", nav_about: "About us", nav_areas: "Areas of work", nav_projects: "Projects & Activities", nav_engage: "Get involved", nav_contact: "Contact", nav_cta: "Contact us",
    hero_kicker: "Digital Education Center", hero_title: "Education opens doors.", hero_text: "Empowering people through digital education, technology and new opportunities.",
    hero_btn_work: "Explore our work", hero_btn_mission: "Discover our mission", hero_scroll: "Scroll to open", portal_text: "Knowledge opens new possibilities.",
    manifesto_label: "Our purpose",
    statement_text: "CFDE brings together non-formal learning, practical technology and human support to make the digital world more accessible for everyone.",
    m_1: "Non-formal education", m_2: "Professional IT training", m_3: "Digital competencies", m_4: "Inclusion", m_5: "Responsible technology", m_6: "New opportunities", m_7: "Digital confidence", m_8: "Collaboration",
    pathways_label: "How we create momentum", pathways_title: "Three paths. One direction.", path_cta: "Learn more",
    pathway_1_label: "Learn", pathway_1_title: "Make the digital world legible.", pathway_1_text: "Clear digital concepts, explained in a practical way that is accessible at every level.",
    pathway_2_label: "Build", pathway_2_title: "Turn knowledge into practical ability.", pathway_2_text: "Exercises, tools and projects that turn learning into skills that are useful for work and life.",
    pathway_3_label: "Connect", pathway_3_title: "Find people and opportunities that move you forward.", pathway_3_text: "Collaboration with people and organizations, with opportunities published as soon as they are confirmed.",
    bento_label: "Areas of work", bento_title: "Everything we do, in one place.", view_areas: "All areas",
    bento_nonprofit_title: "Nonprofit", bento_nonprofit_text: "The organization’s resources are directed entirely toward its mission.", bento_place_title: "Pristina, Kosovo",
    area_education_title: "Education and training", area_education_text: "Non-formal education and professional training designed to strengthen digital skills in practical, accessible ways.",
    area_it_title: "Information technology", area_it_text: "Activities connected to IT knowledge, digital competencies and responsible use of technology.",
    area_funds_title: "Innovation and equal access", area_funds_text: "Promoting innovation, entrepreneurship and equal access to technology and digital education.",
    process_label: "The learning path", process_heading: "From curiosity to confidence.", process_end: "The next step is yours.",
    process_title_1: "Learn", process_title_2: "Practice", process_title_3: "Apply",
    process_1: "Clear digital concepts", process_2: "Useful skills and tools", process_3: "Confidence for real opportunities",
    process_long_1: "We start with the basics and make them clear, step by step, taking nothing for granted.",
    process_long_2: "Learning becomes skill through exercises, tools and hands-on work.",
    process_long_3: "New skills become confidence for learning, work and participation.",
    latest_label: "Projects & Activities", latest_title: "What is opening now.", view_all: "View all",
    faq_label: "FAQ", faq_title: "The questions we hear most.",
    faq_q1: "What is CFDE?", faq_a1: "The Digital Education Center is a nonprofit organization that promotes non-formal education and professional training in information technology.",
    faq_q2: "Who can become a member?", faq_a2: "Membership is open to people who accept the statute and support the organization’s goals.",
    faq_q3: "Where are calls and opportunities published?", faq_a3: "Open calls and participation opportunities are published on the Projects & Activities page, only once they are confirmed.",
    faq_q4: "How can we collaborate?", faq_a4: "Organizations and professionals can contact CFDE about education, technology and community development.",
    faq_q5: "How is the organization governed?", faq_a5: "CFDE operates through its Assembly of Members and Executive Board, with nonprofit resources directed toward the organization’s mission.",
    closing_label: "The door is open", home_cta_title: "Ready to open the next door?", home_cta_btn: "Contact CFDE", closing_secondary: "See projects",
    about_label: "About us", about_page_title: "A nonprofit center built around access to digital knowledge.", about_page_text: "CFDE promotes non-formal education and professional training in information technology, helping people strengthen the skills needed for a digital world.",
    mission_label: "Mission", mission_title: "We help people move forward with digital confidence.",
    vision_title: "Vision", vision_text: "A community where digital skills create access to learning, work and participation.",
    values_title: "Values", values_text: "Clarity, inclusion, practical learning and responsible use of technology.",
    governance_title: "Governance", governance_text: "CFDE operates through its Assembly of Members and Executive Board, with nonprofit resources directed toward the organization’s mission.",
    logo_story_label: "Identity", logo_story_title: "The meaning behind our logo", logo_story_intro: "Our logo is inspired by a simple belief: education opens doors.",
    logo_story_1: "The open doorway represents access to knowledge, new skills and opportunities in the digital world.",
    logo_story_2: "The navy frame symbolises a strong foundation for learning, while the blue door represents curiosity, progress and possibility.",
    logo_story_3: "A subtle cursor-inspired detail connects the doorway to technology, expressing how digital skills can open new paths in life.",
    logo_story_4: "Together, these elements reflect Digital Education’s purpose: helping people develop the skills and confidence to move forward.",
    logo_story_5: "The open door is an invitation to learn, participate and discover new possibilities.",
    about_cta_title: "Become part of the journey.",
    areas_label: "Areas of work", areas_page_title: "Focused programs for practical digital progress.", areas_page_text: "CFDE’s work is organized around education, information technology and carefully announced opportunities for development.",
    projects_label: "Projects & Activities", projects_page_title: "A living archive of CFDE work.", projects_page_text: "CFDE projects, trainings, activities and photos, all in one place and always up to date.",
    apply_now: "Apply now", watch_video: "Watch video", empty_posts_title: "Activities will be published here", empty_posts_text: "Announcements and participation opportunities will appear once confirmed.",
    filter_all: "All", filter_project: "Projects", filter_activity: "Activities", filter_training: "Trainings", filter_photo: "Photos",
    engage_label: "Get involved", engage_page_title: "Participation begins with a simple conversation.", engage_page_text: "If you share CFDE’s purpose, you can contact the organization about membership, collaboration or future opportunities.",
    engage_membership_title: "Membership", engage_membership_text: "Membership is open to people who accept the statute and support the organization’s goals.",
    engage_collab_title: "Collaboration", engage_collab_text: "Organizations and professionals can connect with CFDE around education, technology and community development.",
    engage_opps_title: "Opportunities", engage_opps_text: "Open calls and participation opportunities are published on the Projects & Activities page when confirmed.",
    engage_cta_title: "Tell us how you would like to participate.", engage_cta_btn: "Contact us",
    contact_label: "Contact", contact_page_title: "We are here for your questions.", contact_page_text: "Give us a call or visit us in Pristina. We will be glad to help.",
    phone_lbl: "Phone", address_lbl: "Address", email_lbl: "Email", contact_address: "Dervish Çollaku, No.76, 10000, Pristina, Kosovo", contact_email_pending: "To be confirmed",
    form_name: "Name", form_email: "Email", form_subject: "Subject", form_message: "Message", form_send: "Send message",
    form_unavailable: "Sending is not configured", form_delivery_pending: "Message delivery will be enabled once the organization configures its official receiving address.",
    footer_text: "The Digital Education Center is a nonprofit organization that helps people develop skills and confidence in the digital world.",
    footer_nav: "Navigation", footer_focus: "Focus", footer_focus_1: "Non-formal education", footer_focus_2: "Professional IT training", footer_focus_3: "Digital competencies",
    footer_contact: "Contact", footer_address: "Dervish Çollaku, No.76, 10000, Pristina, Kosovo", footer_email: "Email: to be confirmed", admin_link: "Admin",
    type_activity: "Activity", type_training: "Training", type_project: "Project", type_photo: "Photo",
    theme_to_dark: "Switch to dark theme", theme_to_light: "Switch to light theme", menu_open: "Open menu", menu_close: "Close menu"
  },
  de: {
    skip_link: "Zum Inhalt springen", back_to_top: "Nach oben ↑", footer_rights: "Zentrum für digitale Bildung",
    nav_home: "Startseite", nav_about: "Über uns", nav_areas: "Arbeitsbereiche", nav_projects: "Projekte & Aktivitäten", nav_engage: "Mitmachen", nav_contact: "Kontakt", nav_cta: "Kontakt aufnehmen",
    hero_kicker: "Zentrum für digitale Bildung", hero_title: "Bildung öffnet Türen.", hero_text: "Wir stärken Menschen durch digitale Bildung, Technologie und neue Möglichkeiten.",
    hero_btn_work: "Unsere Arbeit entdecken", hero_btn_mission: "Unsere Mission", hero_scroll: "Scrollen zum Öffnen", portal_text: "Wissen eröffnet neue Möglichkeiten.",
    manifesto_label: "Unser Zweck",
    statement_text: "CFDE verbindet non-formales Lernen, praktische Technologie und menschliche Unterstützung, um die digitale Welt für alle zugänglicher zu machen.",
    m_1: "Non-formale Bildung", m_2: "Berufliche IT-Weiterbildung", m_3: "Digitale Kompetenzen", m_4: "Teilhabe", m_5: "Verantwortungsvolle Technologie", m_6: "Neue Möglichkeiten", m_7: "Digitales Selbstvertrauen", m_8: "Zusammenarbeit",
    pathways_label: "Wie wir Dynamik schaffen", pathways_title: "Drei Wege. Eine Richtung.", path_cta: "Mehr erfahren",
    pathway_1_label: "Lernen", pathway_1_title: "Die digitale Welt verständlich machen.", pathway_1_text: "Klare digitale Konzepte, praktisch erklärt und für jedes Niveau zugänglich.",
    pathway_2_label: "Gestalten", pathway_2_title: "Wissen in praktische Fähigkeiten verwandeln.", pathway_2_text: "Übungen, Werkzeuge und Projekte, die Lernen in nützliche Fähigkeiten für Arbeit und Leben verwandeln.",
    pathway_3_label: "Verbinden", pathway_3_title: "Menschen und Chancen finden, die weiterbringen.", pathway_3_text: "Zusammenarbeit mit Menschen und Organisationen – Chancen werden veröffentlicht, sobald sie bestätigt sind.",
    bento_label: "Arbeitsbereiche", bento_title: "Alles, was wir tun, an einem Ort.", view_areas: "Alle Bereiche",
    bento_nonprofit_title: "Gemeinnützig", bento_nonprofit_text: "Die Mittel der Organisation fließen vollständig in ihre Mission.", bento_place_title: "Pristina, Kosovo",
    area_education_title: "Bildung und Weiterbildung", area_education_text: "Non-formale Bildung und berufliche Weiterbildung für praktische, zugängliche digitale Fähigkeiten.",
    area_it_title: "Informationstechnologie", area_it_text: "Aktivitäten rund um IT-Wissen, digitale Kompetenzen und den verantwortungsvollen Einsatz von Technologie.",
    area_funds_title: "Innovation und gleicher Zugang", area_funds_text: "Förderung von Innovation, Unternehmergeist und gleichem Zugang zu Technologie und digitaler Bildung.",
    process_label: "Der Lernweg", process_heading: "Von Neugier zu Selbstvertrauen.", process_end: "Der nächste Schritt gehört dir.",
    process_title_1: "Lernen", process_title_2: "Üben", process_title_3: "Anwenden",
    process_1: "Klare digitale Konzepte", process_2: "Nützliche Fähigkeiten und Werkzeuge", process_3: "Selbstvertrauen für echte Chancen",
    process_long_1: "Wir beginnen mit den Grundlagen und machen sie Schritt für Schritt verständlich.",
    process_long_2: "Durch Übungen, Werkzeuge und praktische Arbeit wird Wissen zur Fähigkeit.",
    process_long_3: "Neue Fähigkeiten werden zu Selbstvertrauen für Lernen, Arbeit und Teilhabe.",
    latest_label: "Projekte & Aktivitäten", latest_title: "Was sich jetzt öffnet.", view_all: "Alle ansehen",
    faq_label: "Häufige Fragen", faq_title: "Die Fragen, die wir am häufigsten hören.",
    faq_q1: "Was ist CFDE?", faq_a1: "Das Zentrum für digitale Bildung ist eine gemeinnützige Organisation, die non-formale Bildung und berufliche Weiterbildung in der Informationstechnologie fördert.",
    faq_q2: "Wer kann Mitglied werden?", faq_a2: "Die Mitgliedschaft steht Menschen offen, die die Satzung akzeptieren und die Ziele der Organisation unterstützen.",
    faq_q3: "Wo werden Aufrufe und Chancen veröffentlicht?", faq_a3: "Offene Aufrufe und Teilnahmemöglichkeiten werden auf der Seite Projekte & Aktivitäten veröffentlicht – erst nachdem sie bestätigt sind.",
    faq_q4: "Wie können wir zusammenarbeiten?", faq_a4: "Organisationen und Fachleute können CFDE zu Bildung, Technologie und Gemeinschaftsentwicklung kontaktieren.",
    faq_q5: "Wie wird die Organisation geführt?", faq_a5: "CFDE arbeitet über seine Mitgliederversammlung und seinen Vorstand; die gemeinnützigen Mittel dienen der Mission der Organisation.",
    closing_label: "Die Tür ist offen", home_cta_title: "Bereit, die nächste Tür zu öffnen?", home_cta_btn: "CFDE kontaktieren", closing_secondary: "Projekte ansehen",
    about_label: "Über uns", about_page_title: "Ein gemeinnütziges Zentrum für den Zugang zu digitalem Wissen.", about_page_text: "CFDE fördert non-formale Bildung und berufliche Weiterbildung in der Informationstechnologie und hilft Menschen, die Fähigkeiten für eine digitale Welt zu stärken.",
    mission_label: "Mission", mission_title: "Wir helfen Menschen, mit digitalem Selbstvertrauen voranzugehen.",
    vision_title: "Vision", vision_text: "Eine Gemeinschaft, in der digitale Fähigkeiten Zugang zu Lernen, Arbeit und Teilhabe schaffen.",
    values_title: "Werte", values_text: "Klarheit, Teilhabe, praktisches Lernen und verantwortungsvoller Umgang mit Technologie.",
    governance_title: "Leitung", governance_text: "CFDE arbeitet über seine Mitgliederversammlung und seinen Vorstand; die gemeinnützigen Mittel dienen der Mission der Organisation.",
    logo_story_label: "Identität", logo_story_title: "Die Bedeutung unseres Logos", logo_story_intro: "Unser Logo basiert auf einer einfachen Überzeugung: Bildung öffnet Türen.",
    logo_story_1: "Die offene Tür steht für Zugang zu Wissen, neuen Fähigkeiten und Chancen in der digitalen Welt.",
    logo_story_2: "Der dunkelblaue Rahmen symbolisiert ein starkes Fundament für das Lernen, die blaue Tür steht für Neugier, Fortschritt und Möglichkeiten.",
    logo_story_3: "Ein dezentes, vom Mauszeiger inspiriertes Detail verbindet die Tür mit Technologie – digitale Fähigkeiten öffnen neue Wege im Leben.",
    logo_story_4: "Zusammen spiegeln diese Elemente den Zweck von Digital Education wider: Menschen dabei zu helfen, Fähigkeiten und Selbstvertrauen aufzubauen.",
    logo_story_5: "Die offene Tür ist eine Einladung, zu lernen, mitzumachen und neue Möglichkeiten zu entdecken.",
    about_cta_title: "Werde Teil des Weges.",
    areas_label: "Arbeitsbereiche", areas_page_title: "Fokussierte Programme für praktischen digitalen Fortschritt.", areas_page_text: "Die Arbeit von CFDE konzentriert sich auf Bildung, Informationstechnologie und sorgfältig angekündigte Entwicklungschancen.",
    projects_label: "Projekte & Aktivitäten", projects_page_title: "Ein lebendiges Archiv der Arbeit von CFDE.", projects_page_text: "Projekte, Weiterbildungen, Aktivitäten und Fotos von CFDE – an einem Ort und immer aktuell.",
    apply_now: "Jetzt bewerben", watch_video: "Video ansehen", empty_posts_title: "Aktivitäten werden hier veröffentlicht", empty_posts_text: "Ankündigungen und Teilnahmemöglichkeiten erscheinen nach ihrer Bestätigung.",
    filter_all: "Alle", filter_project: "Projekte", filter_activity: "Aktivitäten", filter_training: "Weiterbildungen", filter_photo: "Fotos",
    engage_label: "Mitmachen", engage_page_title: "Beteiligung beginnt mit einem einfachen Gespräch.", engage_page_text: "Wenn Sie den Zweck von CFDE teilen, können Sie die Organisation zu Mitgliedschaft, Zusammenarbeit oder künftigen Möglichkeiten kontaktieren.",
    engage_membership_title: "Mitgliedschaft", engage_membership_text: "Die Mitgliedschaft steht Menschen offen, die die Satzung akzeptieren und die Ziele der Organisation unterstützen.",
    engage_collab_title: "Zusammenarbeit", engage_collab_text: "Organisationen und Fachleute können sich mit CFDE zu Bildung, Technologie und Gemeinschaftsentwicklung austauschen.",
    engage_opps_title: "Chancen", engage_opps_text: "Offene Aufrufe und Teilnahmemöglichkeiten werden nach Bestätigung auf der Seite Projekte & Aktivitäten veröffentlicht.",
    engage_cta_title: "Sagen Sie uns, wie Sie sich beteiligen möchten.", engage_cta_btn: "Kontakt aufnehmen",
    contact_label: "Kontakt", contact_page_title: "Wir sind für Ihre Fragen da.", contact_page_text: "Rufen Sie uns an oder besuchen Sie uns in Pristina. Wir helfen Ihnen gerne weiter.",
    phone_lbl: "Telefon", address_lbl: "Adresse", email_lbl: "E-Mail", contact_address: "Dervish Çollaku, Nr. 76, 10000, Pristina, Kosovo", contact_email_pending: "Bestätigung ausstehend",
    form_name: "Name", form_email: "E-Mail", form_subject: "Betreff", form_message: "Nachricht", form_send: "Nachricht senden",
    form_unavailable: "Versand ist nicht konfiguriert", form_delivery_pending: "Der Nachrichtenversand wird aktiviert, sobald die Organisation ihre offizielle Empfangsadresse eingerichtet hat.",
    footer_text: "Das Zentrum für digitale Bildung ist eine gemeinnützige Organisation, die Menschen dabei unterstützt, Fähigkeiten und Selbstvertrauen in der digitalen Welt aufzubauen.",
    footer_nav: "Navigation", footer_focus: "Schwerpunkte", footer_focus_1: "Non-formale Bildung", footer_focus_2: "Berufliche IT-Weiterbildung", footer_focus_3: "Digitale Kompetenzen",
    footer_contact: "Kontakt", footer_address: "Dervish Çollaku, Nr. 76, 10000, Pristina, Kosovo", footer_email: "E-Mail: Bestätigung ausstehend", admin_link: "Administration",
    type_activity: "Aktivität", type_training: "Weiterbildung", type_project: "Projekt", type_photo: "Foto",
    theme_to_dark: "Zum dunklen Design wechseln", theme_to_light: "Zum hellen Design wechseln", menu_open: "Menü öffnen", menu_close: "Menü schließen"
  }
};


/* ---- Official texts from the CFDE website guide (statute-based) ---- */
Object.assign(translations.sq, {
  home_team_link: "Njihu me gjithë ekipin",
  team_read_profile: "Lexo profilin", team_view_cv: "Shiko CV", team_back: "← Kthehu te ekipi", team_back_short: "Kthehu te ekipi", team_profile: "Profili i anëtarit", team_about_member: "Rreth anëtarit", team_cv_title: "CV", team_cv_ready: "CV-ja është gati për t’u hapur ose shkarkuar.", team_cv_none: "CV-ja do të publikohet së shpejti.", team_open_cv: "Hape CV-në", team_download_cv: "Shkarko CV", team_no_bio: "Biografia do të shtohet së shpejti.", team_notfound: "Ky profil nuk ekziston.",
  team_board: "Bordi Ekzekutiv", team_board_text: "Propozon planet dhe programet e organizatës dhe përgatit raportet për Kuvendin.", team_staff: "Stafi", team_staff_text: "Njerëzit që e mbajnë CFDE-në në punë çdo ditë.",
  chat_title: "Asistenti i CFDE-së", chat_sub: "Përgjigje të menjëhershme", chat_fab: "Pyet CFDE", chat_close: "Mbyll chat-in", chat_send: "Dërgo",
  chat_placeholder: "Shkruaj pyetjen…", chat_call: "Telefono", chat_wa: "Shkruaj në WhatsApp",
  chat_greeting: "Përshëndetje! 👋 Jam asistenti i Qendrës për Edukim Digjital. Zgjidh një pyetje më poshtë ose shkruaj pyetjen tënde.",
  chat_fallback: "Për këtë pyetje nuk kam përgjigje të gatshme. Na kontakto direkt dhe të përgjigjemi me kënaqësi:",
  chat_wa_text: "Përshëndetje CFDE, kam një pyetje: ",
  way_whatsapp: "Na shkruani në WhatsApp", way_viber: "Na shkruani në Viber",
  hero_title: "Aftësi digjitale për të mësuar dhe për t’u zhvilluar",
  hero_text: "Qendra për Edukim Digjital është një organizatë joprofitabile që promovon dhe ofron edukim joformal dhe trajnime profesionale në teknologjinë e informacionit.",
  hero_btn_about: "Njihu me ne", hero_btn_contact: "Na kontakto", portal_text: "Edukimi hap dyer.", footer_tagline: "Edukimi hap dyer.",
  who_label: "Kush jemi",
  statement_text: "Hapim dyer drejt aftësive digjitale.",
  statement_sub: "Shoqatë joprofitabile për edukim joformal dhe trajnime profesionale në teknologjinë e informacionit.",
  fact_edu_title: "Edukim joformal dhe trajnime profesionale në IT", fact_edu_text: "Për individë që duan të zhvillojnë aftësi dhe kompetenca digjitale, në mënyrë praktike.",
  fact_comp_title: "Kompetenca digjitale", fact_comp_text: "Qëllimi ynë është ngritja e aftësive dhe kompetencave digjitale të individëve.",
  bento_nonprofit_text: "Burimet dhe të ardhurat përdoren për qëllimet jofitimprurëse të shoqatës.", fact_short_text: "Shkurtesa zyrtare e Qendrës për Edukim Digjital / Digital Education Center.",
  areas_label: "Fushat e veprimit", areas_home_title: "Tri fusha. Një qëllim.",
  area_education_label: "Trajnime", area_it_label: "Projekte", area_funds_label: "Inovacion",
  area_education_title: "Trajnime dhe kurse në IT", area_education_text: "Organizim i trajnimeve, kurseve dhe programeve edukative në IT, duke zhvilluar aftësi digjitale e profesionale përmes edukimit joformal dhe praktikës.",
  area_it_title: "Projekte edukative dhe inovative", area_it_text: "Hartim e zbatim i projekteve edukative, inovative dhe zhvillimore, në bashkëpunim me institucione publike, private dhe organizata vendore e ndërkombëtare.",
  area_funds_title: "Inovacion dhe qasje e barabartë", area_funds_text: "Promovim i inovacionit, ndërmarrësisë dhe qasjes së barabartë në teknologji e edukim digjital.",
  area_education_note: "Trajnimet konkrete publikohen te “Projekte & Aktivitete” pasi të miratohen.", area_it_note: "Jemi të hapur për partneritete. Na kontaktoni nëse doni të bashkëpunojmë në një projekt.", area_funds_note: "Teknologjia dhe edukimi digjital duhet të jenë të arritshme për të gjithë.",
  areas_page_title: "Tri fusha që ngrenë kompetencat digjitale.", areas_page_text: "Fushëveprimi i CFDE-së përfshin trajnimet në IT, projektet edukative e inovative dhe promovimin e qasjes së barabartë në teknologji.", areas_cta_title: "Shiko çfarë po hapet tani.",
  latest_label: "Aktivitetet e fundit", read_more: "Lexo më shumë", deadline_lbl: "Afati",
  empty_posts_title: "Së shpejti", empty_posts_text: "Njoftimet për aktivitetet dhe mundësitë e pjesëmarrjes do të publikohen këtu.",
  join_label: "Angazhohu", join_title: "Si të bëhesh pjesë e CFDE-së.",
  join_1_title: "Ndaj qëllimet tona", join_1_text: "Anëtarësimi është i hapur për çdo person që pranon statutin dhe angazhohet për qëllimet e organizatës, pa diskriminim.",
  join_2_title: "Na kontakto", join_2_text: "Na shkruaj ose na telefono për anëtarësim, bashkëpunim ose për t’u informuar për mundësitë.",
  join_3_title: "Vendimi i Kuvendit", join_3_text: "Dërgimi i një kërkese nuk përbën anëtarësim automatik. Pranimi i anëtarëve bëhet nga Kuvendi sipas statutit.",
  faq_q1: "Çfarë është CFDE?", faq_a1: "Qendra për Edukim Digjital / Digital Education Center (CFDE) është një shoqatë joprofitabile që promovon edukimin joformal dhe trajnimet profesionale në teknologjinë e informacionit.",
  faq_q2: "Kush mund të bëhet anëtar?", faq_a2: "Çdo person që pranon statutin dhe angazhohet për qëllimet e organizatës, pa diskriminim. Pranimi i anëtarëve bëhet nga Kuvendi sipas statutit.",
  faq_q3: "Me kë bashkëpunon CFDE?", faq_a3: "Me institucione publike e private dhe me organizata vendore e ndërkombëtare, në hartimin dhe zbatimin e projekteve edukative, inovative dhe zhvillimore.",
  faq_q4: "Ku publikohen aktivitetet dhe thirrjet?", faq_a4: "Te faqja Projekte & Aktivitete, vetëm pasi të jenë konfirmuar.",
  faq_q5: "Si qeveriset organizata?", faq_a5: "Strukturat udhëheqëse janë Kuvendi i Anëtarëve dhe Bordi Ekzekutiv. Kuvendi është organi më i lartë qeverisës; Bordi propozon planet dhe programet, mbikëqyr aktivitetet dhe përgatit raportet për Kuvendin.",
  closing_label: "Ftesë për bashkëpunim", home_cta_title: "Le të hapim dyer të reja së bashku.", closing_text: "Nëse ndani qëllimet tona dhe dëshironi të informoheni për anëtarësim ose bashkëpunim, na kontaktoni.",
  about_page_title: "Një shoqatë joprofitabile për edukim dhe teknologji.", about_page_text: "Qendra për Edukim Digjital / Digital Education Center, me shkurtesën zyrtare CFDE, është një shoqatë joprofitabile e orientuar drejt edukimit dhe teknologjisë së informacionit.",
  mission_label: "Misioni", mission_title: "Të kontribuojmë në ngritjen e aftësive dhe kompetencave digjitale.",
  vision_title: "Misioni", vision_text: "Misioni ynë është të kontribuojmë në ngritjen e aftësive dhe kompetencave digjitale përmes edukimit joformal dhe trajnimeve profesionale në IT.",
  values_title: "Parimet", values_text: "Burimet dhe të ardhurat e shoqatës përdoren për të mbështetur qëllimet e saj jofitimprurëse. Anëtarësimi është i hapur për çdo person që pranon statutin, pa diskriminim.",
  governance_title: "Qeverisja", governance_text: "Strukturat udhëheqëse janë Kuvendi i Anëtarëve dhe Bordi Ekzekutiv.",
  gov_label: "Struktura udhëheqëse", gov_title: "Si merren vendimet.",
  gov_assembly_title: "Kuvendi i Anëtarëve", gov_assembly_text: "Organi më i lartë qeverisës i shoqatës. Kuvendi miraton raportet dhe vendos për pranimin e anëtarëve sipas statutit.",
  gov_board_title: "Bordi Ekzekutiv", gov_board_text: "Propozon planet dhe programet, mbikëqyr zbatimin e aktiviteteve dhe përgatit raportet për miratim nga Kuvendi.",
  team_label: "Ekipi", team_title: "Njerëzit pas CFDE-së.", partners_label: "Partnerët", partners_title: "Bashkëpunojmë me",
  engage_page_title: "Dëshironi të angazhoheni?", engage_page_text: "Nëse ndani qëllimet tona dhe dëshironi të informoheni për anëtarësim ose bashkëpunim, na kontaktoni.",
  engage_membership_text: "Anëtarësimi është i hapur për çdo person që pranon statutin dhe angazhohet për përmbushjen e qëllimeve të organizatës, pa diskriminim.",
  engage_collab_text: "Organizatat dhe profesionistët mund të lidhen me CFDE rreth edukimit, teknologjisë dhe ngritjes së kompetencave digjitale.",
  engage_note: "Dërgimi i një kërkese nuk përbën anëtarësim automatik. Pranimi i anëtarëve bëhet nga Kuvendi sipas statutit.",
  projects_page_text: "Lajmet, eventet, trajnimet, aktivitetet dhe projektet e konfirmuara të CFDE-së, në një vend.",
  filter_news: "Lajme", filter_event: "Evente", type_news: "Lajm", type_event: "Event",
  contact_email_pending: "Emaili zyrtar do të publikohet së shpejti.", email_soon: "së shpejti", email_coming: "Së shpejti",
  way_call: "Na telefononi", way_visit: "Na vizitoni", way_write: "Na shkruani",
  form_privacy: "Duke dërguar mesazhin pranoni përpunimin e të dhënave sipas", form_privacy_link: "njoftimit të privatësisë",
  footer_info: "Informacione", nav_documents: "Dokumente dhe transparencë", nav_documents_short: "Dokumente", nav_privacy: "Privatësia",
  status_lbl: "Statusi", status_ongoing: "Në vazhdim", status_upcoming: "Së shpejti", status_finished: "Përfunduar", status_open: "Aplikimet të hapura", status_closed: "Mbyllur",
  period_lbl: "Periudha", date_lbl: "Data", location_lbl: "Vendi / formati", audience_lbl: "Për kë", cost_lbl: "Kosto",
  apply_closed: "Aplikimet për këtë publikim janë mbyllur.", ask_question: "Pyet për këtë", related_title: "Të tjera nga CFDE",
  notfound_label: "Nuk u gjet", notfound_title: "Ky publikim nuk ekziston më.", back_to_projects: "← Kthehu te Projekte & Aktivitete",
  docs_label: "Transparencë", docs_title: "Dokumente dhe transparencë.", docs_text: "Statuti dhe raportet e CFDE-së që janë miratuar për publikim.",
  docs_empty_title: "Dokumentet do të publikohen këtu", docs_empty_text: "Statuti dhe raportet publikohen pasi të miratohen për publikim nga organizata.",
  doc_cat_statute: "Statuti", doc_cat_report: "Raporte", doc_cat_policy: "Politika", doc_cat_other: "Të tjera",
  priv_label: "Privatësia", priv_title: "Njoftimi i privatësisë.", priv_text: "Si i përdorim të dhënat kur vizitoni website-in e CFDE-së.",
  priv_1_title: "Kush jemi", priv_1_text: "Ky website menaxhohet nga Qendra për Edukim Digjital / Digital Education Center (CFDE), Dervish Çollaku, No.76, 10000, Prishtinë, Kosovë.",
  priv_2_title: "Çfarë të dhënash mbledhim", priv_2_text: "Website-i nuk përdor mjete analitike apo reklama dhe nuk krijon profile të vizitorëve. Asistenti i chat-it punon brenda shfletuesit tuaj dhe nuk i ruan pyetjet. Nëse na kontaktoni, përdorim vetëm të dhënat që na dërgoni (p.sh. emrin, emailin dhe mesazhin) për t’ju përgjigjur.",
  priv_3_title: "Cookies dhe ruajtja në shfletues", priv_3_text: "Zgjedhja juaj e gjuhës dhe e temës (e çelët/e errët) ruhet vetëm në shfletuesin tuaj. Cookie e sesionit përdoret vetëm për stafin që kyçet në panelin e administrimit.",
  priv_4_title: "Shërbime të jashtme", priv_4_text: "Shkronjat e faqes ngarkohen nga Google Fonts; për këtë arsye shfletuesi juaj lidhet me serverët e Google. Lidhjet drejt hartave, videove, WhatsApp/Viber ose formularëve të aplikimit hapen në faqet e atyre shërbimeve, me rregullat e tyre të privatësisë.",
  priv_5_title: "Sa kohë i ruajmë", priv_5_text: "Mesazhet e kontaktit ruhen vetëm aq sa nevojitet për t’u përgjigjur dhe për ndjekjen e kërkesës.",
  priv_6_title: "Të drejtat tuaja", priv_6_text: "Mund të kërkoni informacion, korrigjim ose fshirje të të dhënave tuaja duke na kontaktuar me telefon ose në adresën tonë.",
  priv_updated: "Përditësuar më", priv_contact: "Kontakt:"
});

Object.assign(translations.en, {
  home_team_link: "Meet the whole team",
  team_read_profile: "Read profile", team_view_cv: "View CV", team_back: "← Back to the team", team_back_short: "Back to the team", team_profile: "Member profile", team_about_member: "About the member", team_cv_title: "CV", team_cv_ready: "The CV is ready to open or download.", team_cv_none: "The CV will be published soon.", team_open_cv: "Open CV", team_download_cv: "Download CV", team_no_bio: "The biography will be added soon.", team_notfound: "This profile does not exist.",
  team_board: "Executive Board", team_board_text: "Proposes the organization’s plans and programs and prepares reports for the Assembly.", team_staff: "Staff", team_staff_text: "The people who keep CFDE running every day.",
  chat_title: "CFDE assistant", chat_sub: "Instant answers", chat_fab: "Ask CFDE", chat_close: "Close chat", chat_send: "Send",
  chat_placeholder: "Type your question…", chat_call: "Call", chat_wa: "Message on WhatsApp",
  chat_greeting: "Hello! 👋 I’m the Digital Education Center assistant. Pick a question below or type your own.",
  chat_fallback: "I don’t have a ready answer for that. Contact us directly and we’ll be happy to help:",
  chat_wa_text: "Hello CFDE, I have a question: ",
  way_whatsapp: "Message us on WhatsApp", way_viber: "Message us on Viber",
  hero_title: "Digital skills to learn and to grow",
  hero_text: "The Digital Education Center is a nonprofit organization that promotes and provides non-formal education and professional training in information technology.",
  hero_btn_about: "Get to know us", hero_btn_contact: "Contact us", portal_text: "Education opens doors.", footer_tagline: "Education opens doors.",
  who_label: "Who we are",
  statement_text: "We open doors to digital skills.",
  statement_sub: "A nonprofit association for non-formal education and professional training in information technology.",
  fact_edu_title: "Non-formal education and professional IT training", fact_edu_text: "For individuals who want to develop digital skills and competencies in a practical way.",
  fact_comp_title: "Digital competencies", fact_comp_text: "Our purpose is to raise the digital skills and competencies of individuals.",
  bento_nonprofit_text: "Resources and income are used for the association’s nonprofit goals.", fact_short_text: "The official abbreviation of the Digital Education Center (Qendra për Edukim Digjital).",
  areas_label: "Areas of work", areas_home_title: "Three areas. One purpose.",
  area_education_label: "Training", area_it_label: "Projects", area_funds_label: "Innovation",
  area_education_title: "IT training and courses", area_education_text: "Organizing IT trainings, courses and educational programs, developing digital and professional skills through non-formal education and practice.",
  area_it_title: "Educational and innovative projects", area_it_text: "Designing and implementing educational, innovative and development projects in cooperation with public and private institutions and local and international organizations.",
  area_funds_title: "Innovation and equal access", area_funds_text: "Promoting innovation, entrepreneurship and equal access to technology and digital education.",
  area_education_note: "Specific trainings are published under “Projects & Activities” once approved.", area_it_note: "We are open to partnerships. Contact us if you would like to work together on a project.", area_funds_note: "Technology and digital education should be accessible to everyone.",
  areas_page_title: "Three areas that raise digital competencies.", areas_page_text: "CFDE’s scope covers IT training, educational and innovative projects, and promoting equal access to technology.", areas_cta_title: "See what is opening now.",
  latest_label: "Latest activities", read_more: "Read more", deadline_lbl: "Deadline",
  empty_posts_title: "Coming soon", empty_posts_text: "Announcements about activities and participation opportunities will be published here.",
  join_label: "Get involved", join_title: "How to become part of CFDE.",
  join_1_title: "Share our goals", join_1_text: "Membership is open to anyone who accepts the statute and commits to the organization’s goals, without discrimination.",
  join_2_title: "Contact us", join_2_text: "Write or call us about membership, collaboration or to learn about opportunities.",
  join_3_title: "The Assembly decides", join_3_text: "Sending a request is not automatic membership. Members are admitted by the Assembly according to the statute.",
  faq_q1: "What is CFDE?", faq_a1: "The Digital Education Center (CFDE) is a nonprofit association that promotes non-formal education and professional training in information technology.",
  faq_q2: "Who can become a member?", faq_a2: "Anyone who accepts the statute and commits to the organization’s goals, without discrimination. Members are admitted by the Assembly according to the statute.",
  faq_q3: "Who does CFDE work with?", faq_a3: "With public and private institutions and with local and international organizations, designing and implementing educational, innovative and development projects.",
  faq_q4: "Where are activities and calls published?", faq_a4: "On the Projects & Activities page, only once they are confirmed.",
  faq_q5: "How is the organization governed?", faq_a5: "The governing bodies are the Assembly of Members and the Executive Board. The Assembly is the highest governing body; the Board proposes plans and programs, oversees activities and prepares reports for the Assembly.",
  closing_label: "An invitation to collaborate", home_cta_title: "Let’s open new doors together.", closing_text: "If you share our goals and would like to learn about membership or collaboration, contact us.",
  about_page_title: "A nonprofit association for education and technology.", about_page_text: "The Digital Education Center (Qendra për Edukim Digjital), officially abbreviated CFDE, is a nonprofit association focused on education and information technology.",
  mission_label: "Mission", mission_title: "Contributing to stronger digital skills and competencies.",
  vision_title: "Mission", vision_text: "Our mission is to contribute to raising digital skills and competencies through non-formal education and professional IT training.",
  values_title: "Principles", values_text: "The association’s resources and income are used to support its nonprofit goals. Membership is open to anyone who accepts the statute, without discrimination.",
  governance_title: "Governance", governance_text: "The governing bodies are the Assembly of Members and the Executive Board.",
  gov_label: "Leadership structure", gov_title: "How decisions are made.",
  gov_assembly_title: "Assembly of Members", gov_assembly_text: "The highest governing body of the association. The Assembly approves reports and decides on admitting members according to the statute.",
  gov_board_title: "Executive Board", gov_board_text: "Proposes plans and programs, oversees the implementation of activities and prepares reports for approval by the Assembly.",
  team_label: "Team", team_title: "The people behind CFDE.", partners_label: "Partners", partners_title: "We work with",
  engage_page_title: "Would you like to get involved?", engage_page_text: "If you share our goals and would like to learn about membership or collaboration, contact us.",
  engage_membership_text: "Membership is open to anyone who accepts the statute and commits to fulfilling the organization’s goals, without discrimination.",
  engage_collab_text: "Organizations and professionals can connect with CFDE around education, technology and raising digital competencies.",
  engage_note: "Sending a request is not automatic membership. Members are admitted by the Assembly according to the statute.",
  projects_page_text: "CFDE’s confirmed news, events, trainings, activities and projects, in one place.",
  filter_news: "News", filter_event: "Events", type_news: "News", type_event: "Event",
  contact_email_pending: "The official email will be published soon.", email_soon: "coming soon", email_coming: "Coming soon",
  way_call: "Call us", way_visit: "Visit us", way_write: "Write to us",
  form_privacy: "By sending this message you agree to the processing of your data according to the", form_privacy_link: "privacy notice",
  footer_info: "Information", nav_documents: "Documents & transparency", nav_documents_short: "Documents", nav_privacy: "Privacy",
  status_lbl: "Status", status_ongoing: "Ongoing", status_upcoming: "Coming soon", status_finished: "Completed", status_open: "Applications open", status_closed: "Closed",
  period_lbl: "Period", date_lbl: "Date", location_lbl: "Place / format", audience_lbl: "For whom", cost_lbl: "Cost",
  apply_closed: "Applications for this post are closed.", ask_question: "Ask about this", related_title: "More from CFDE",
  notfound_label: "Not found", notfound_title: "This post no longer exists.", back_to_projects: "← Back to Projects & Activities",
  docs_label: "Transparency", docs_title: "Documents and transparency.", docs_text: "CFDE’s statute and reports approved for publication.",
  docs_empty_title: "Documents will be published here", docs_empty_text: "The statute and reports are published once approved for publication by the organization.",
  doc_cat_statute: "Statute", doc_cat_report: "Reports", doc_cat_policy: "Policies", doc_cat_other: "Other",
  priv_label: "Privacy", priv_title: "Privacy notice.", priv_text: "How we use data when you visit the CFDE website.",
  priv_1_title: "Who we are", priv_1_text: "This website is operated by the Digital Education Center (CFDE), Dervish Çollaku, No.76, 10000, Pristina, Kosovo.",
  priv_2_title: "What data we collect", priv_2_text: "The website does not use analytics or advertising and does not profile visitors. The chat assistant runs inside your browser and does not store your questions. If you contact us, we only use the data you send (e.g. name, email and message) to reply to you.",
  priv_3_title: "Cookies and browser storage", priv_3_text: "Your language and theme (light/dark) choice is stored only in your browser. A session cookie is used only for staff who sign in to the admin panel.",
  priv_4_title: "External services", priv_4_text: "The site’s fonts are loaded from Google Fonts, so your browser connects to Google’s servers. Links to maps, videos, WhatsApp/Viber or application forms open on those services, under their own privacy rules.",
  priv_5_title: "How long we keep data", priv_5_text: "Contact messages are kept only as long as needed to reply and follow up on the request.",
  priv_6_title: "Your rights", priv_6_text: "You can request information about, correction or deletion of your data by contacting us by phone or at our address.",
  priv_updated: "Updated on", priv_contact: "Contact:"
});

translations.de = Object.assign({}, translations.en, translations.de, {
  home_team_link: "Das ganze Team kennenlernen",
  team_read_profile: "Profil lesen", team_view_cv: "Lebenslauf", team_back: "← Zurück zum Team", team_back_short: "Zurück zum Team", team_profile: "Mitgliederprofil", team_about_member: "Über das Mitglied", team_cv_title: "Lebenslauf", team_cv_ready: "Der Lebenslauf kann geöffnet oder heruntergeladen werden.", team_cv_none: "Der Lebenslauf wird in Kürze veröffentlicht.", team_open_cv: "Lebenslauf öffnen", team_download_cv: "Herunterladen", team_no_bio: "Die Biografie wird in Kürze ergänzt.", team_notfound: "Dieses Profil existiert nicht.",
  team_board: "Vorstand", team_board_text: "Schlägt die Pläne und Programme der Organisation vor und erstellt Berichte für die Mitgliederversammlung.", team_staff: "Team", team_staff_text: "Die Menschen, die CFDE jeden Tag am Laufen halten.",
  chat_title: "CFDE-Assistent", chat_sub: "Sofortige Antworten", chat_fab: "CFDE fragen", chat_close: "Chat schließen", chat_send: "Senden",
  chat_placeholder: "Ihre Frage…", chat_call: "Anrufen", chat_wa: "Auf WhatsApp schreiben",
  chat_greeting: "Hallo! 👋 Ich bin der Assistent des Zentrums für digitale Bildung. Wählen Sie unten eine Frage oder schreiben Sie Ihre eigene.",
  chat_fallback: "Darauf habe ich keine fertige Antwort. Kontaktieren Sie uns direkt – wir helfen gerne:",
  chat_wa_text: "Hallo CFDE, ich habe eine Frage: ",
  way_whatsapp: "Schreiben Sie uns auf WhatsApp", way_viber: "Schreiben Sie uns auf Viber",
  hero_title: "Digitale Fähigkeiten zum Lernen und Wachsen",
  hero_text: "Das Zentrum für digitale Bildung ist eine gemeinnützige Organisation, die non-formale Bildung und berufliche Weiterbildung in der Informationstechnologie fördert und anbietet.",
  hero_btn_about: "Lernen Sie uns kennen", hero_btn_contact: "Kontakt", portal_text: "Bildung öffnet Türen.", footer_tagline: "Bildung öffnet Türen.",
  who_label: "Wer wir sind",
  statement_text: "Wir öffnen Türen zu digitalen Fähigkeiten.",
  statement_sub: "Ein gemeinnütziger Verein für non-formale Bildung und berufliche Weiterbildung in der Informationstechnologie.",
  fact_edu_title: "Non-formale Bildung und berufliche IT-Weiterbildung", fact_edu_text: "Für Menschen, die digitale Fähigkeiten und Kompetenzen praxisnah entwickeln möchten.",
  fact_comp_title: "Digitale Kompetenzen", fact_comp_text: "Unser Ziel ist es, die digitalen Fähigkeiten und Kompetenzen von Menschen zu stärken.",
  bento_nonprofit_title: "Gemeinnützig", bento_nonprofit_text: "Mittel und Einnahmen dienen den gemeinnützigen Zielen des Vereins.", fact_short_text: "Die offizielle Abkürzung des Zentrums für digitale Bildung (Qendra për Edukim Digjital).",
  areas_label: "Arbeitsbereiche", areas_home_title: "Drei Bereiche. Ein Ziel.",
  area_education_label: "Weiterbildung", area_it_label: "Projekte", area_funds_label: "Innovation",
  area_education_title: "IT-Kurse und Weiterbildungen", area_education_text: "Organisation von IT-Trainings, Kursen und Bildungsprogrammen zur Entwicklung digitaler und beruflicher Fähigkeiten durch non-formale Bildung und Praxis.",
  area_it_title: "Bildungs- und Innovationsprojekte", area_it_text: "Konzeption und Umsetzung von Bildungs-, Innovations- und Entwicklungsprojekten in Zusammenarbeit mit öffentlichen und privaten Institutionen sowie lokalen und internationalen Organisationen.",
  area_funds_title: "Innovation und gleicher Zugang", area_funds_text: "Förderung von Innovation, Unternehmergeist und gleichem Zugang zu Technologie und digitaler Bildung.",
  area_education_note: "Konkrete Weiterbildungen werden nach ihrer Genehmigung unter „Projekte & Aktivitäten“ veröffentlicht.", area_it_note: "Wir sind offen für Partnerschaften. Kontaktieren Sie uns für eine Zusammenarbeit.", area_funds_note: "Technologie und digitale Bildung sollten für alle zugänglich sein.",
  areas_page_title: "Drei Bereiche, die digitale Kompetenzen stärken.", areas_page_text: "Der Tätigkeitsbereich von CFDE umfasst IT-Weiterbildung, Bildungs- und Innovationsprojekte sowie gleichen Zugang zu Technologie.", areas_cta_title: "Sehen Sie, was sich jetzt öffnet.",
  latest_label: "Neueste Aktivitäten", read_more: "Weiterlesen", deadline_lbl: "Frist",
  empty_posts_title: "Demnächst", empty_posts_text: "Ankündigungen zu Aktivitäten und Teilnahmemöglichkeiten werden hier veröffentlicht.",
  join_label: "Mitmachen", join_title: "So werden Sie Teil von CFDE.",
  join_1_title: "Unsere Ziele teilen", join_1_text: "Die Mitgliedschaft steht allen offen, die die Satzung akzeptieren und sich für die Ziele der Organisation einsetzen – ohne Diskriminierung.",
  join_2_title: "Kontakt aufnehmen", join_2_text: "Schreiben oder rufen Sie uns an – zu Mitgliedschaft, Zusammenarbeit oder Möglichkeiten.",
  join_3_title: "Die Versammlung entscheidet", join_3_text: "Eine Anfrage bedeutet keine automatische Mitgliedschaft. Über die Aufnahme entscheidet die Mitgliederversammlung gemäß Satzung.",
  faq_label: "Häufige Fragen", faq_title: "Die Fragen, die wir am häufigsten hören.",
  faq_q1: "Was ist CFDE?", faq_a1: "Das Zentrum für digitale Bildung (CFDE) ist ein gemeinnütziger Verein, der non-formale Bildung und berufliche Weiterbildung in der Informationstechnologie fördert.",
  faq_q2: "Wer kann Mitglied werden?", faq_a2: "Alle, die die Satzung akzeptieren und sich für die Ziele der Organisation einsetzen – ohne Diskriminierung. Über die Aufnahme entscheidet die Mitgliederversammlung gemäß Satzung.",
  faq_q3: "Mit wem arbeitet CFDE zusammen?", faq_a3: "Mit öffentlichen und privaten Institutionen sowie lokalen und internationalen Organisationen bei der Konzeption und Umsetzung von Bildungs-, Innovations- und Entwicklungsprojekten.",
  faq_q4: "Wo werden Aktivitäten und Ausschreibungen veröffentlicht?", faq_a4: "Auf der Seite Projekte & Aktivitäten – erst nachdem sie bestätigt sind.",
  faq_q5: "Wie wird die Organisation geführt?", faq_a5: "Die Leitungsorgane sind die Mitgliederversammlung und der Vorstand. Die Versammlung ist das höchste Organ; der Vorstand schlägt Pläne und Programme vor, überwacht die Aktivitäten und erstellt Berichte für die Versammlung.",
  closing_label: "Einladung zur Zusammenarbeit", home_cta_title: "Öffnen wir gemeinsam neue Türen.", closing_text: "Wenn Sie unsere Ziele teilen und sich über Mitgliedschaft oder Zusammenarbeit informieren möchten, kontaktieren Sie uns.",
  about_label: "Über uns", about_page_title: "Ein gemeinnütziger Verein für Bildung und Technologie.", about_page_text: "Das Zentrum für digitale Bildung (Qendra për Edukim Digjital), offiziell abgekürzt CFDE, ist ein gemeinnütziger Verein mit Schwerpunkt auf Bildung und Informationstechnologie.",
  mission_label: "Mission", mission_title: "Ein Beitrag zu mehr digitalen Fähigkeiten und Kompetenzen.",
  vision_title: "Mission", vision_text: "Unsere Mission ist es, durch non-formale Bildung und berufliche IT-Weiterbildung zur Stärkung digitaler Fähigkeiten und Kompetenzen beizutragen.",
  values_title: "Grundsätze", values_text: "Mittel und Einnahmen des Vereins dienen seinen gemeinnützigen Zielen. Die Mitgliedschaft steht allen offen, die die Satzung akzeptieren – ohne Diskriminierung.",
  governance_title: "Leitung", governance_text: "Die Leitungsorgane sind die Mitgliederversammlung und der Vorstand.",
  gov_label: "Leitungsstruktur", gov_title: "Wie Entscheidungen getroffen werden.",
  gov_assembly_title: "Mitgliederversammlung", gov_assembly_text: "Das höchste Organ des Vereins. Die Versammlung genehmigt Berichte und entscheidet gemäß Satzung über die Aufnahme von Mitgliedern.",
  gov_board_title: "Vorstand", gov_board_text: "Schlägt Pläne und Programme vor, überwacht die Umsetzung der Aktivitäten und erstellt Berichte zur Genehmigung durch die Versammlung.",
  team_label: "Team", team_title: "Die Menschen hinter CFDE.", partners_label: "Partner", partners_title: "Wir arbeiten zusammen mit",
  engage_page_title: "Möchten Sie sich engagieren?", engage_page_text: "Wenn Sie unsere Ziele teilen und sich über Mitgliedschaft oder Zusammenarbeit informieren möchten, kontaktieren Sie uns.",
  engage_membership_text: "Die Mitgliedschaft steht allen offen, die die Satzung akzeptieren und sich für die Ziele der Organisation einsetzen – ohne Diskriminierung.",
  engage_collab_text: "Organisationen und Fachleute können sich mit CFDE zu Bildung, Technologie und digitalen Kompetenzen austauschen.",
  engage_note: "Eine Anfrage bedeutet keine automatische Mitgliedschaft. Über die Aufnahme entscheidet die Mitgliederversammlung gemäß Satzung.",
  projects_page_text: "Bestätigte Neuigkeiten, Veranstaltungen, Weiterbildungen, Aktivitäten und Projekte von CFDE – an einem Ort.",
  filter_news: "Neuigkeiten", filter_event: "Veranstaltungen", type_news: "Neuigkeit", type_event: "Veranstaltung",
  contact_email_pending: "Die offizielle E-Mail-Adresse wird in Kürze veröffentlicht.", email_soon: "in Kürze", email_coming: "In Kürze",
  way_call: "Rufen Sie uns an", way_visit: "Besuchen Sie uns", way_write: "Schreiben Sie uns",
  form_privacy: "Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten gemäß dem", form_privacy_link: "Datenschutzhinweis zu",
  footer_info: "Informationen", nav_documents: "Dokumente & Transparenz", nav_documents_short: "Dokumente", nav_privacy: "Datenschutz",
  status_lbl: "Status", status_ongoing: "Laufend", status_upcoming: "Demnächst", status_finished: "Abgeschlossen", status_open: "Bewerbung offen", status_closed: "Geschlossen",
  period_lbl: "Zeitraum", date_lbl: "Datum", location_lbl: "Ort / Format", audience_lbl: "Für wen", cost_lbl: "Kosten",
  apply_closed: "Die Bewerbung für diesen Beitrag ist geschlossen.", ask_question: "Frage dazu stellen", related_title: "Mehr von CFDE",
  notfound_label: "Nicht gefunden", notfound_title: "Dieser Beitrag existiert nicht mehr.", back_to_projects: "← Zurück zu Projekte & Aktivitäten",
  docs_label: "Transparenz", docs_title: "Dokumente und Transparenz.", docs_text: "Satzung und Berichte von CFDE, die zur Veröffentlichung genehmigt wurden.",
  docs_empty_title: "Dokumente werden hier veröffentlicht", docs_empty_text: "Satzung und Berichte werden veröffentlicht, sobald die Organisation sie freigegeben hat.",
  doc_cat_statute: "Satzung", doc_cat_report: "Berichte", doc_cat_policy: "Richtlinien", doc_cat_other: "Sonstiges",
  priv_label: "Datenschutz", priv_title: "Datenschutzhinweis.", priv_text: "Wie wir Daten verwenden, wenn Sie die CFDE-Website besuchen.",
  priv_1_title: "Wer wir sind", priv_1_text: "Diese Website wird vom Zentrum für digitale Bildung (CFDE), Dervish Çollaku, Nr. 76, 10000, Pristina, Kosovo, betrieben.",
  priv_2_title: "Welche Daten wir erheben", priv_2_text: "Die Website verwendet keine Analyse- oder Werbedienste und erstellt keine Besucherprofile. Der Chat-Assistent läuft in Ihrem Browser und speichert Ihre Fragen nicht. Wenn Sie uns kontaktieren, verwenden wir nur die übermittelten Daten (z. B. Name, E-Mail und Nachricht), um Ihnen zu antworten.",
  priv_3_title: "Cookies und Browserspeicher", priv_3_text: "Ihre Sprach- und Designauswahl (hell/dunkel) wird nur in Ihrem Browser gespeichert. Ein Sitzungs-Cookie wird nur für Mitarbeitende verwendet, die sich im Admin-Bereich anmelden.",
  priv_4_title: "Externe Dienste", priv_4_text: "Die Schriftarten werden von Google Fonts geladen; dabei verbindet sich Ihr Browser mit Servern von Google. Links zu Karten, Videos, WhatsApp/Viber oder Bewerbungsformularen öffnen sich bei diesen Diensten, gemäß deren Datenschutzregeln.",
  priv_5_title: "Speicherdauer", priv_5_text: "Kontaktnachrichten werden nur so lange gespeichert, wie es für Antwort und Nachverfolgung nötig ist.",
  priv_6_title: "Ihre Rechte", priv_6_text: "Sie können Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen, indem Sie uns telefonisch oder unter unserer Adresse kontaktieren.",
  priv_updated: "Aktualisiert am", priv_contact: "Kontakt:"
});

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const root = document.documentElement;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
};
let currentLang = "sq";
const t = (key) => (translations[currentLang] && translations[currentLang][key]) || translations.sq[key] || "";

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="w">${escapeHtml(w)}</span>`).join(" ");
}

/* Split a heading into masked words so they can rise one by one. */
function splitRevealWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="wm"><span class="wi">${escapeHtml(w)}</span></span>`).join(" ");
}
const SPLIT_TITLES = ".hero-title .line > span, .page-hero h1, [data-words]";

function setLanguage(lang) {
  if (!translations[lang]) lang = "sq";
  currentLang = lang;
  const dict = translations[lang];
  root.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value) el.textContent = value;
  });
  $$("[data-i18n-placeholder]").forEach((el) => { const v = dict[el.dataset.i18nPlaceholder]; if (v) el.placeholder = v; });
  $$("[data-i18n-aria]").forEach((el) => { const v = dict[el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v); });
  $$("[data-content-type]").forEach((el) => {
    const value = dict[`type_${el.dataset.contentType}`];
    if (value) el.textContent = value;
  });
  $$("[data-content-title], [data-content-description], [data-localized], [data-address]").forEach((el) => {
    el.textContent = el.dataset[lang] || el.dataset.en || el.dataset.sq || "";
  });
  $$("[data-split-words]").forEach(splitWords);
  $$(SPLIT_TITLES).forEach(splitRevealWords);
  $$(".lang").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  updateThemeLabel();
  store.set("cfde-lang", lang);
  document.dispatchEvent(new CustomEvent("cfde:lang"));
}

/* --------------------------------------------------------------- theme -- */
function updateThemeLabel() {
  const toggle = $("#themeToggle");
  if (!toggle) return;
  const dark = root.dataset.theme === "dark";
  toggle.setAttribute("aria-pressed", dark ? "true" : "false");
  toggle.setAttribute("aria-label", dark ? t("theme_to_light") : t("theme_to_dark"));
}
function applyTheme(theme) {
  root.dataset.theme = theme === "dark" ? "dark" : "light";
  store.set("cfde-theme", root.dataset.theme);
  updateThemeLabel();
}
const themeToggle = $("#themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
}

/* ---------------------------------------------------------------- menu -- */
const topbar = $("#topbar");
const menuBtn = $(".menu-toggle");
const navLinks = $("#navlinks");
function setMenu(open) {
  if (!menuBtn || !navLinks) return;
  navLinks.classList.toggle("open", open);
  menuBtn.classList.toggle("open", open);
  topbar.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.setAttribute("aria-label", open ? t("menu_close") : t("menu_open"));
  document.body.style.overflow = open ? "hidden" : "";
}
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  $$("#navlinks > a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1024) setMenu(false); });
}

$$(".lang").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
setLanguage(store.get("cfde-lang") || "sq");

/* ------------------------------------------------- scroll: nav + progress -- */
const progressBar = $(".scroll-progress");
const darkSections = $$("[data-nav-dark]");
let lastY = window.scrollY;
let ticking = false;
function onScrollFrame() {
  ticking = false;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);
  if (topbar) {
    topbar.classList.toggle("scrolled", y > 8);
    const menuOpen = topbar.classList.contains("menu-open");
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (!menuOpen && goingDown && y > 700) topbar.classList.add("nav-hidden");
    if (goingUp || y < 200 || menuOpen) topbar.classList.remove("nav-hidden");
    const probe = (topbar.offsetHeight || 60) / 2;
    const overDark = darkSections.some((s) => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
    topbar.classList.toggle("nav-dark", overDark);
  }
  lastY = y;
}
function requestScrollFrame() { if (!ticking) { ticking = true; requestAnimationFrame(onScrollFrame); } }
window.addEventListener("scroll", requestScrollFrame, { passive: true });
window.addEventListener("resize", requestScrollFrame);
onScrollFrame();

const toTop = $(".to-top");
if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ------------------------------------------------------------ FAQ (one open) -- */
$$(".faq-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) $$(".faq-item").forEach((other) => { if (other !== item) other.open = false; });
  });
});

/* -------------------------------------------------- pointer effects (desktop) -- */
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (finePointer) {
  $$(".spotlight").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
  if (!reducedMotion) {
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.32}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }
}

/* ------------------------------------------------------------- 3D tilt -- */
if (finePointer && !reducedMotion) {
  $$(".tile, .post-card, .value-card, .option-card, .gov-card, .team-card, .way, .doc-row").forEach((card) => {
    let frame = 0;
    card.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = "transform .15s ease-out";
        card.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-6px)`;
      });
    });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      card.style.transition = "transform .7s cubic-bezier(.22,1,.36,1)";
      card.style.transform = "";
    });
  });
}

/* ------------------------------------------------------- chat assistant -- */
(function initChat() {
  const box = $("#chat");
  const dataEl = $("#chatData");
  if (!box || !dataEl) return;
  let data;
  try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
  const panel = $("#chatPanel"), fab = $("#chatFab"), log = $("#chatLog"), chips = $("#chatChips"), form = $("#chatForm"), input = $("#chatInput");
  const L = () => (translations[currentLang] ? currentLang : "sq");
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const STOP = new Set(["si", "a", "ne", "te", "per", "me", "nje", "dhe", "the", "is", "are", "do", "you", "i", "can", "how", "what", "wie", "was", "ich", "sie", "der", "die", "das", "und", "ist", "kann", "une", "ju", "jeni", "mund", "eshte", "nese", "apo", "my", "your", "of", "to", "in", "on", "at", "for"]);
  const tokens = (s) => norm(s).split(" ").filter((w) => w.length > 1 && !STOP.has(w));
  const faq = (data.faq || []).map((f) => ({
    ...f,
    kw: String(f.k || "").split(",").map(norm).filter(Boolean),
    qt: new Set(tokens([f.q.sq, f.q.en, f.q.de].join(" "))),
  }));

  const kwHit = (w, k) => k === w || (w.length >= 4 && k.length >= 3 && (k.startsWith(w) || w.startsWith(k)));
  function match(text) {
    const words = tokens(text);
    if (!words.length) return null;
    // rarer keywords count more (a word that fits many answers says little)
    const spread = words.map((w) => Math.max(1, faq.filter((f) => f.kw.some((k) => kwHit(w, k))).length));
    let best = null, bestScore = 0;
    faq.forEach((f) => {
      let score = 0;
      words.forEach((w, i) => {
        if (f.kw.some((k) => kwHit(w, k))) score += 3 / spread[i];
        else if (f.qt.has(w)) score += 1.5;
        else if (w.length >= 5 && [...f.qt].some((q) => q.length >= 5 && q.slice(0, 5) === w.slice(0, 5))) score += 1;
      });
      if (score > bestScore) { bestScore = score; best = f; }
    });
    return bestScore >= 2.5 ? best : null;
  }

  function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function scroll() { log.scrollTop = log.scrollHeight; }

  function contactButtons(wrap) {
    const row = el("div", "chat-actions");
    if (data.wa) {
      const a = el("a", "chat-btn wa", t("chat_wa"));
      a.href = `https://wa.me/${data.wa}?text=${encodeURIComponent(t("chat_wa_text"))}`; a.target = "_blank"; a.rel = "noopener";
      row.append(a);
    }
    if (data.vb) { const a = el("a", "chat-btn vb", "Viber"); a.href = `viber://chat?number=%2B${data.vb}`; row.append(a); }
    if (data.tel) { const a = el("a", "chat-btn", t("chat_call")); a.href = `tel:+${data.tel}`; row.append(a); }
    const c = el("a", "chat-btn ghost", t("nav_contact")); c.href = "contact"; row.append(c);
    wrap.append(row);
  }

  function bot(build, delay = 650) {
    const typing = el("div", "msg bot typing"); typing.innerHTML = "<span></span><span></span><span></span>";
    log.append(typing); scroll();
    setTimeout(() => {
      typing.remove();
      const m = el("div", "msg bot"); build(m); log.append(m); scroll();
    }, reducedMotion ? 0 : delay);
  }
  function user(text) { log.append(el("div", "msg user", text)); scroll(); }

  function answer(f) {
    bot((m) => {
      m.append(el("p", null, f.a[L()] || f.a.sq));
      if (f.l) { const a = el("a", "msg-link", t("read_more") + " →"); a.href = f.l; m.append(a); }
    });
  }
  function ask(text) {
    if (!text.trim()) return;
    user(text);
    const f = match(text);
    if (f) answer(f);
    else bot((m) => { m.append(el("p", null, t("chat_fallback"))); contactButtons(m); }, 750);
  }

  function renderChips() {
    chips.innerHTML = "";
    faq.slice(0, 6).forEach((f) => {
      const b = el("button", "chip", f.q[L()] || f.q.sq); b.type = "button";
      b.addEventListener("click", () => { user(b.textContent); answer(f); });
      chips.append(b);
    });
  }
  function greet() {
    log.innerHTML = "";
    bot((m) => m.append(el("p", null, t("chat_greeting"))), 300);
  }

  let started = false;
  function setOpen(open) {
    panel.hidden = !open;
    box.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      if (!started) { started = true; renderChips(); greet(); }
      setTimeout(() => { if (finePointer) input.focus(); }, 50);
    } else { fab.focus(); }
  }
  fab.addEventListener("click", () => setOpen(panel.hidden));
  $$("[data-chat-close]").forEach((b) => b.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) setOpen(false); });
  form.addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; ask(v); });
  const waLink = $("[data-chat-wa]");
  const syncWa = () => { if (waLink && data.wa) waLink.href = `https://wa.me/${data.wa}?text=${encodeURIComponent(t("chat_wa_text"))}`; };
  syncWa();
  document.addEventListener("cfde:lang", () => { syncWa(); if (started) { renderChips(); greet(); } });
}());

/* ------------------------------------------------- smooth wheel scroll -- */
/* Desktop mouse/trackpad only: eases the wheel so scroll-driven animations glide instead of stepping. */
(function smoothWheel() {
  if (reducedMotion || !finePointer) return;
  let target = window.scrollY, current = target, raf = 0, last = 0;
  const maxY = () => document.documentElement.scrollHeight - window.innerHeight;
  const scrollableParent = (node) => {
    for (let n = node; n && n !== document.body && n.nodeType === 1; n = n.parentElement) {
      const oy = getComputedStyle(n).overflowY;
      if ((oy === "auto" || oy === "scroll") && n.scrollHeight > n.clientHeight + 1) return true;
    }
    return false;
  };
  function tick(now) {
    const dt = Math.min(64, now - (last || now - 16.7)); last = now;
    current += (target - current) * (1 - Math.pow(0.9, dt / 16.7));
    if (Math.abs(target - current) < 0.4) current = target;
    window.scrollTo({ top: current, behavior: "instant" });
    if (current !== target) raf = requestAnimationFrame(tick); else { raf = 0; last = 0; }
  }
  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (scrollableParent(e.target) || root.classList.contains("menu-open")) return;
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
    if (!raf) { current = window.scrollY; target = current; }
    target = Math.max(0, Math.min(maxY(), target + d));
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: false });
  /* keyboard, scrollbar, anchors: follow them */
  window.addEventListener("scroll", () => { if (!raf) { current = target = window.scrollY; } }, { passive: true });
  ["mousedown", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, () => { if (raf) { cancelAnimationFrame(raf); raf = 0; last = 0; current = target = window.scrollY; } }, { passive: true }));
}());

/* ---------------------------------------------------------------- loader -- */
const loader = $("#loader");
function runLoader(done) {
  if (!loader) { done(); return; }
  let seen = false;
  try { seen = sessionStorage.getItem("cfde-intro") === "1"; } catch (e) { seen = false; }
  if (seen || reducedMotion) { loader.classList.add("is-skipped"); done(); return; }
  try { sessionStorage.setItem("cfde-intro", "1"); } catch (e) { /* ignore */ }
  const started = performance.now();
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    const wait = Math.max(0, 1500 - (performance.now() - started));
    setTimeout(() => { loader.classList.add("is-done"); done(); }, wait);
  };
  if (document.readyState === "complete") finish(); else window.addEventListener("load", finish, { once: true });
  setTimeout(finish, 2600);
}

/* ======================================================= GSAP animations == */
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const canAnimate = Boolean(gsap && ScrollTrigger) && !reducedMotion;
const hero = $("#hero");

function staticFallback() {
  root.classList.remove("motion");
  if (hero) hero.classList.add("is-static");
  $$(".story-points p").forEach((p) => p.classList.add("active"));
  runLoader(() => {});
}

if (!canAnimate) {
  staticFallback();
  return;
}

try {
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add("motion-ok");
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* ---- Page hero intro (inner pages) ---- */
  const pageHeroItems = $$(".page-hero-inner > *");
  if (pageHeroItems.length) {
    gsap.to(pageHeroItems, { opacity: 1, y: 0, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.1 });
    gsap.from(".page-hero h1 .wi", { yPercent: 115, rotation: 3, duration: 1.25, ease: "expo.out", stagger: 0.05, delay: 0.2, clearProps: "transform" });
    gsap.to(".page-hero-inner", {
      yPercent: 18, opacity: 0.2, ease: "none",
      scrollTrigger: { trigger: ".page-hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ---- 00 Hero door ---- */
  if (hero) {
    const stage = $(".door-stage", hero);
    const leaf = $(".door-leaf-wrap", hero);
    const portal = $(".door-portal", hero);
    const copy = $(".hero-copy", hero);

    gsap.set(stage, { xPercent: -50, x: 0 });

    /* Keep the door just below the headline, whatever the language or screen size. */
    const placeDoor = () => {
      const copyBottom = copy.offsetTop + copy.offsetHeight;
      const stageH = stage.offsetHeight;
      const top = Math.max(copyBottom + 36, hero.offsetHeight - stageH * 0.94);
      stage.style.top = `${Math.round(top)}px`;
      stage.style.bottom = "auto";
    };
    placeDoor();
    ScrollTrigger.addEventListener("refreshInit", placeDoor);
    gsap.set($$(".hero-copy > *", hero), { opacity: 0, y: 30 });
    gsap.set($(".door3d", hero), { opacity: 0, y: 140, rotationX: 8 });
    gsap.set($(".door-glow", hero), { opacity: 0 });

    const intro = () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .to($$(".hero-copy > *", hero), { opacity: 1, y: 0, duration: 1.4, stagger: 0.12 }, 0.05)
        .from($$(".hero-title .wi", hero), { yPercent: 115, rotation: 4, duration: 1.3, stagger: 0.06, clearProps: "transform" }, 0.15)
        .to($(".door3d", hero), { opacity: 1, y: 0, rotationX: 0, duration: 1.8 }, 0.25)
        .to($(".door-glow", hero), { opacity: 0.55, duration: 2, ease: "power2.out" }, 0.4)
        .from($(".scroll-cue", hero), { opacity: 0, y: 10, duration: 1 }, 1);
    };
    runLoader(intro);
    setTimeout(() => {
      const first = $(".hero-copy > *", hero);
      if (first && window.scrollY < 40 && parseFloat(getComputedStyle(first).opacity) < 0.1) {
        gsap.to($$(".hero-copy > *", hero), { opacity: 1, y: 0, duration: 0.8 });
        gsap.to($(".door3d", hero), { opacity: 1, y: 0, rotationX: 0, duration: 1 });
        gsap.to($(".door-glow", hero), { opacity: 0.55, duration: 1 });
      }
    }, 5200);

    const centerY = () => window.innerHeight / 2 - (stage.offsetTop + stage.offsetHeight / 2);
    const zoom = () => Math.max(window.innerWidth / portal.offsetWidth, window.innerHeight / portal.offsetHeight) * 1.3;

    /* Phones/tablets: no pinning (iOS Safari can fail to paint a pinned 3D layer, leaving a black hero).
       The door still opens as you scroll, the page just keeps moving. */
    const touchHero = window.matchMedia("(hover: none), (pointer: coarse), (max-width: 900px)").matches;
    if (touchHero) {
      hero.classList.add("is-touch");
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true } })
        .to(copy, { y: () => -window.innerHeight * 0.12, opacity: 0.15, duration: 0.6 }, 0)
        .to($(".scroll-cue", hero), { opacity: 0, duration: 0.1 }, 0)
        .fromTo(leaf, { rotationY: 16 }, { rotationY: 88, duration: 0.8, ease: "power1.inOut" }, 0)
        .to($(".door-glow", hero), { opacity: 1, duration: 0.6 }, 0.1);
    } else gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: hero, start: "top top", end: "+=190%", pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true }
    })
      .to(copy, { y: () => -window.innerHeight * 0.18, opacity: 0, scale: 0.94, duration: 0.24, ease: "power1.in" }, 0)
      .to($(".scroll-cue", hero), { opacity: 0, duration: 0.06 }, 0)
      .to(stage, { y: centerY, duration: 0.32, ease: "power1.inOut" }, 0)
      .to($(".door-cursor", hero), { opacity: 0, scale: 0.6, duration: 0.1 }, 0.05)
      .fromTo(leaf, { rotationY: 16 }, { rotationY: 104, duration: 0.42, ease: "power1.inOut" }, 0.1)
      .to($(".door-glow", hero), { opacity: 1, scale: 1.5, duration: 0.4 }, 0.12)
      .to($(".portal-text", hero), { opacity: 1, duration: 0.12 }, 0.32)
      .to($(".hero-floor", hero), { opacity: 0, duration: 0.3 }, 0.4)
      .to(stage, { scale: zoom, duration: 0.46, ease: "power2.in" }, 0.48)
      .to($(".hero-flood", hero), { opacity: 1, duration: 0.12 }, 0.88);
  } else {
    runLoader(() => {});
  }

  /* ---- 01 Statement: words light up ---- */
  $$("[data-split-words]").forEach((el) => {
    ScrollTrigger.create({
      trigger: el, start: "top 82%", end: "bottom 42%", scrub: true,
      onUpdate(self) {
        const words = el.querySelectorAll(".w");
        const lit = Math.round(self.progress * words.length);
        words.forEach((w, i) => w.classList.toggle("lit", i < lit));
      }
    });
  });

  /* ---- Stacked sticky cards (home paths + areas page) ---- */
  [".stack-card", ".area-feature"].forEach((selector) => {
    const cards = $$(selector);
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      gsap.to(card, {
        scale: 0.92, "--dim": selector === ".area-feature" ? 0.22 : 0.45, ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 25%", scrub: true }
      });
    });
  });

  /* ---- 04 Horizontal process ---- */
  const processPin = $(".process-pin");
  const track = $(".process-track");
  if (processPin && track) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const section = processPin.closest(".process");
      section.classList.add("is-horizontal");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const bar = $(".process-progress span");
      const tween = gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: processPin, start: "top top", end: () => "+=" + distance(), pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate(self) { if (bar) bar.style.transform = `scaleX(${self.progress})`; }
        }
      });
      return () => { section.classList.remove("is-horizontal"); tween.kill(); gsap.set(track, { clearProps: "transform" }); };
    });
  }

  /* ---- Tile art parallax ---- */
  $$(".tile-art").forEach((art) => {
    gsap.fromTo(art, { y: 30 }, { y: -30, ease: "none", scrollTrigger: { trigger: art.closest(".tile"), start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---- 07 Closing door lights up ---- */
  const closing = $("#closing");
  if (closing) {
    gsap.timeline({ scrollTrigger: { trigger: closing, start: "top 85%", end: "center center", scrub: 1 } })
      .to(".closing-light", { scale: 1, opacity: 1, ease: "none" }, 0)
      .to(".cd-leaf", { rotationY: -72, ease: "none" }, 0)
      .to(".cd-light", { opacity: 1, ease: "none" }, 0);
  }

  /* ---- Footer wordmark ---- */
  const wordmark = $(".footer-wordmark");
  if (wordmark) {
    gsap.fromTo(wordmark, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".site-footer", start: "top bottom", end: "bottom bottom", scrub: true } });
  }

  /* ---- About: logo story ---- */
  $$(".story-points p").forEach((p) => {
    ScrollTrigger.create({ trigger: p, start: "top 62%", end: "bottom 38%", toggleClass: "active" });
  });
  const storyDoor = $(".story-door .dm-leaf");
  if (storyDoor) {
    gsap.fromTo(storyDoor, { scaleX: 1 }, { scaleX: 0.45, skewY: -6, ease: "none", scrollTrigger: { trigger: ".logo-story", start: "top center", end: "bottom center", scrub: true } });
  }

  /* ---- Areas: steps line ---- */
  const stepsLine = $(".steps-line span");
  if (stepsLine) {
    gsap.fromTo(stepsLine, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".steps", start: "top 75%", end: "bottom 60%", scrub: true } });
  }

  /* ---- Section titles: words rise into place ---- */
  $$("[data-words]").forEach((h) => {
    const words = $$(".wi", h);
    if (!words.length) return;
    gsap.set(words, { yPercent: 115, rotation: 3 });
    ScrollTrigger.create({
      trigger: h, start: "top 88%", once: true,
      onEnter: () => gsap.to($$(".wi", h), { yPercent: 0, rotation: 0, duration: 1.15, ease: "expo.out", stagger: 0.055, overwrite: true, clearProps: "transform" })
    });
  });

  /* ---- Marquee leans with scroll speed ---- */
  const marqueeText = $$(".marquee-group span");
  if (marqueeText.length) {
    const skewTo = gsap.quickTo(marqueeText, "skewX", { duration: 0.6, ease: "power3" });
    ScrollTrigger.create({
      trigger: ".marquee-band", start: "top bottom", end: "bottom top",
      onUpdate: (st) => skewTo(gsap.utils.clamp(-12, 12, st.getVelocity() / -260)),
      onLeave: () => skewTo(0), onLeaveBack: () => skewTo(0)
    });
  }

  /* ---- Statement: soft rise of the closing line ---- */
  const sFoot = $(".statement-foot");
  if (sFoot) gsap.fromTo(".statement-foot p", { y: 24 }, { y: 0, ease: "none", scrollTrigger: { trigger: sFoot, start: "top bottom", end: "top 60%", scrub: true } });

  /* ---- Reveal on scroll (created last so pin spacing is known) ---- */
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.to(batch, {
      opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, overwrite: true,
      onComplete() { batch.forEach((el) => { el.classList.add("revealed"); gsap.set(el, { clearProps: "transform,opacity" }); }); }
    })
  });

  /* ---- Keep everything in sync ---- */
  let refreshTimer;
  const softRefresh = () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120); };
  document.addEventListener("cfde:lang", softRefresh);
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(softRefresh);
} catch (error) {
  /* Never leave the page hidden if something goes wrong. */
  if (window.console) console.error("CFDE animation error:", error);
  root.classList.remove("motion", "motion-ok");
  $$("[data-reveal], .hero-copy > *, .page-hero-inner > *, .door3d").forEach((el) => el.removeAttribute("style"));
  if (hero) hero.classList.add("is-static");
  if (loader) loader.classList.add("is-skipped");
}
})();
