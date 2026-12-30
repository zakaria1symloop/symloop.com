// Banks approved in Algeria (Journal officiel n° 09 of 29 January 2026, decision 26-01), in the official order.
// code = first three digits of the RIB: read on 29 December 2026 in the tables of two payment services (Ria, dLocal), which agree on all 19.
// swift = Ria table. No official table of codes was found. site null = we do not link it.
export const VERIFIED_ON = '2026-12-29';
export const BANKS = [
  {"code": "002", "short": "BEA", "fr": "Banque extérieure d’Algérie", "en": "Banque Extérieure d’Algérie", "ar": "بنك الجزائر الخارجي", "swift": "BEXADZAL", "site": "https://www.bea.dz/", "branch": false},
  {"code": "001", "short": "BNA", "fr": "Banque nationale d’Algérie", "en": "Banque Nationale d’Algérie", "ar": "البنك الوطني الجزائري", "swift": "BNALDZAL", "site": "https://www.bna.dz/", "branch": false},
  {"code": "004", "short": "CPA", "fr": "Crédit populaire d’Algérie", "en": "Crédit Populaire d’Algérie", "ar": "القرض الشعبي الجزائري", "swift": "CPALDZAL", "site": "https://www.cpa-bank.dz/", "branch": false},
  {"code": "005", "short": "BDL", "fr": "Banque de développement local", "en": "Banque de Développement Local", "ar": "بنك التنمية المحلية", "swift": "BDLODZAL", "site": "https://www.bdl.dz/", "branch": false},
  {"code": "003", "short": "BADR", "fr": "Banque de l’agriculture et du développement rural", "en": "Banque de l’Agriculture et du Développement Rural", "ar": "بنك الفلاحة والتنمية الريفية", "swift": "BADRDZAL", "site": "https://badrbank.dz/", "branch": false},
  {"code": "011", "short": "CNEP-Banque", "fr": "Caisse nationale d’épargne et de prévoyance (Banque)", "en": "Caisse Nationale d’Épargne et de Prévoyance (Banque)", "ar": "الصندوق الوطني للتوفير والاحتياط (بنك)", "swift": "EPPRDZAL", "site": "https://www.cnepbanque.dz/", "branch": false},
  {"code": "006", "short": "Al Baraka", "fr": "Banque Al Baraka d’Algérie", "en": "Banque Al Baraka d’Algérie", "ar": "بنك البركة الجزائري", "swift": "BRKADZAL", "site": "https://www.albaraka-bank.dz/", "branch": false},
  {"code": "012", "short": "Citibank", "fr": "Citibank N.A. Algeria", "en": "Citibank N.A. Algeria", "ar": "سيتي بنك – الجزائر", "swift": "CITIDZAL", "site": "https://www.citigroup.com/global/about-us/global-presence/algeria", "branch": true},
  {"code": "014", "short": "Bank ABC", "fr": "Arab Banking Corporation-Algeria", "en": "Arab Banking Corporation-Algeria", "ar": "المؤسسة العربية المصرفية – الجزائر", "swift": "ABCODZAL", "site": "https://www.bank-abc.com/En/CountrySites/Algeria", "branch": false},
  {"code": "020", "short": "Natixis", "fr": "Natixis-Algérie", "en": "Natixis-Algérie", "ar": "نتيكسيس – الجزائر", "swift": "NATXDZAL", "site": "https://www.natixis.dz/", "branch": false},
  {"code": "021", "short": "SGA", "fr": "Société Générale-Algérie", "en": "Société Générale-Algérie", "ar": "سوسيتي جينيرال – الجزائر", "swift": "SOGEDZAL", "site": "https://societegenerale.dz/fr/", "branch": false},
  {"code": "026", "short": "Arab Bank", "fr": "Arab Bank PLC-Algeria", "en": "Arab Bank PLC-Algeria", "ar": "البنك العربي – الجزائر", "swift": "ARABDZAL", "site": "https://www.arabbank.dz/", "branch": true},
  {"code": "027", "short": "BNP Paribas", "fr": "BNP Paribas Al-Djazair", "en": "BNP Paribas Al-Djazair", "ar": "بي.ن.بي باريباس – الجزائر", "swift": "BNPADZAL", "site": "https://www.bnpparibas.dz/", "branch": false},
  {"code": "029", "short": "Trust Bank", "fr": "Trust Bank-Algeria", "en": "Trust Bank-Algeria", "ar": "ترست بنك – الجزائر", "swift": "TBALDZAL", "site": null, "branch": false},
  {"code": "031", "short": "Housing Bank", "fr": "The Housing Bank For Trade And Finance-Algeria", "en": "The Housing Bank For Trade And Finance-Algeria", "ar": "بنك الإسكان للتجارة والتمويل – الجزائر", "swift": "HBHODZAL", "site": "https://www.housingbankdz.com/", "branch": false},
  {"code": "032", "short": "AGB", "fr": "Gulf Bank Algérie", "en": "Gulf Bank Algérie", "ar": "بنك الخليج – الجزائر", "swift": "AGUBDZAL", "site": "https://www.agb.dz/", "branch": false},
  {"code": "035", "short": "Fransabank", "fr": "Fransabank Al-Djazair", "en": "Fransabank Al-Djazair", "ar": "فرنسا بنك – الجزائر", "swift": "FSBKDZAL", "site": "https://www.fransabank.dz/", "branch": false},
  {"code": "037", "short": "HSBC", "fr": "H.S.B.C-Algeria", "en": "H.S.B.C-Algeria", "ar": "إتش.إس.بي.سي – الجزائر", "swift": "HSBCDZAL", "site": "https://www.business.algeria.hsbc.com/", "branch": true},
  {"code": "038", "short": "Al Salam", "fr": "Al Salam Bank-Algeria", "en": "Al Salam Bank-Algeria", "ar": "مصرف السلام – الجزائر", "swift": "SALGDZAL", "site": "https://www.alsalamalgeria.com/", "branch": false},
  {"code": null, "short": "BNH", "fr": "Banque nationale de l’habitat", "en": "Banque Nationale de l’Habitat", "ar": "البنك الوطني للإسكان", "swift": null, "site": "https://www.bnh.dz/", "branch": false},
  {"code": null, "short": "Ziraat", "fr": "T.C Ziraat Bankasi-Algeria", "en": "T.C Ziraat Bankasi-Algeria", "ar": "ت-ج زراعات بنكسي – الجزائر", "swift": null, "site": "https://ziraatbank.dz/", "branch": true},
];
export const OTHERS = [
  {"code": "007", "fr": "Algérie Poste (CCP)", "en": "Algérie Poste (postal accounts, CCP)", "ar": "بريد الجزائر (الحساب البريدي الجاري CCP)"},
  {"code": "008", "fr": "Trésor public", "en": "Public Treasury", "ar": "الخزينة العمومية"},
  {"code": "010", "fr": "Caisse nationale de mutualité agricole (CNMA)", "en": "Caisse Nationale de Mutualité Agricole (CNMA)", "ar": "الصندوق الوطني للتعاضدية الفلاحية (CNMA)"},
  {"code": "036", "fr": "Crédit Agricole CIB Algérie, ex-Calyon (absent de la liste officielle de 2026)", "en": "Crédit Agricole CIB Algérie, formerly Calyon (not in the official 2026 list)", "ar": "Crédit Agricole CIB الجزائر، Calyon سابقاً (غير واردة في القائمة الرسمية لسنة 2026)"},
  {"code": "111", "fr": "Banque d’Algérie", "en": "Bank of Algeria", "ar": "بنك الجزائر"},
];
export const INSTITUTIONS = [
  {"fr": "Société de refinancement hypothécaire", "ar": "شركة إعادة التمويل الرهني"},
  {"fr": "Société financière d’investissement, de participation et de placement (Sofinance-Spa)", "ar": "الشركة المالية للاستثمار والمساهمة والتوظيف"},
  {"fr": "Arab Leasing Corporation", "ar": "الشركة العربية للإيجار المالي"},
  {"fr": "Maghreb Leasing Algérie", "ar": "المغاربية للإيجار المالي – الجزائر"},
  {"fr": "Caisse nationale de mutualité agricole (établissement financier)", "ar": "الصندوق الوطني للتعاضدية الفلاحية (مؤسسة مالية)"},
  {"fr": "Société nationale de leasing-SPA", "ar": "الشركة الوطنية للإيجار المالي – شركة أسهم"},
  {"fr": "Ijar Leasing Algérie-SPA", "ar": "إيجار ليزينغ الجزائر – شركة أسهم"},
  {"fr": "El Djazair Ijar-SPA", "ar": "الجزائر إيجار – شركة أسهم"},
];
