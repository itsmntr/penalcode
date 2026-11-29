// Sumber: Penal Code ucup-meletup.site (fine/sentence) + Penal Code Quick Reference pamanahrasa.github.io/lspdnote (ambang jumlah)
const SATUAN_SENTENCE = "bulan";

// cv: true = Court Verdict (tidak masuk total fine/sentence)
const PASAL = {
  "(3)10": { nama: "Possession of Stolen Goods", fine: 3500, sentence: 15 },
  "(3)11": { nama: "Possession of a Stolen Identification", fine: 7000, sentence: 5 },
  "(4)09": { nama: "First Degree Possession of Illegal Money", cv: true },
  "(4)32": { nama: "Second Degree Possession of Illegal Money", fine: 60000, sentence: 70 },
  "(4)33": { nama: "Third Degree Possession of Illegal Money", fine: 35000, sentence: 50 },
  "(4)34": { nama: "Unlawful Possession of State Insignia", fine: 32000, sentence: 12 },
  "(4)35": { nama: "Minor Possession of Illegal Money", fine: 15000, sentence: 10 },
  "(4)36": { nama: "Third Degree Possession of Illegal Laundry Card", fine: 30000, sentence: 20 },
  "(4)37": { nama: "Second Degree Possession of Illegal Laundry Card", fine: 60000, sentence: 30 },
  "(4)38": { nama: "First Degree Possession of Illegal Laundry Card", cv: true },
  "(6)00": { nama: "Misdemeanor Possession of Schedule I Controlled Substances", fine: 2000, sentence: 15 },
  "(6)01": { nama: "Felony Possession of Schedule I Controlled Substances", fine: 3000, sentence: 20 },
  "(6)02": { nama: "Misdemeanor Possession of a Schedule II Controlled Substances", fine: 5000, sentence: 35 },
  "(6)03": { nama: "Felony Possession of a Schedule II Controlled Substances", fine: 10000, sentence: 50 },
  "(6)04": { nama: "Drug Smuggling", fine: 50000, sentence: 130 },
  "(6)05": { nama: "Drug Trafficking", cv: true },
  "(6)07A": { nama: "Possession of Drug Paraphernalia", fine: 20000, sentence: 50 },
  "(6)07B": { nama: "Possession of Drug Paraphernalia (berat, 10 item atau lebih)", cv: true },
  "(6)08": { nama: "Distribution of a Controlled Substance", fine: 20000, sentence: 100, catatan: "Dasar: total narkotika di atas 800 gram" },
  "(6)10": { nama: "Unlawful Possession of Poppy", fine: 5000, sentence: 15 },
  "(6)11": { nama: "Felony Possession of Poppy", fine: 15000, sentence: 80 },
  "(6)12": { nama: "Aggravated Possession of Poppy", cv: true },
  "(7)03": { nama: "Criminal Possession of a Firearm [Class 1]", fine: 1200, sentence: 12 },
  "(7)04": { nama: "Criminal Possession of a Firearm [Class 2]", fine: 30600, sentence: 45 },
  "(7)05": { nama: "Criminal Possession of a Firearm [Class 3]", fine: 85000, sentence: 60 },
  "(7)06": { nama: "Criminal Possession of a Government-Issue Firearm", fine: 30000, sentence: 100 },
  "(7)07": { nama: "Criminal Possession of a Government Issued Baton", fine: 200, sentence: 5 },
  "(7)08": { nama: "Criminal Possession of a Government Issued Taser", fine: 1000, sentence: 15 },
  "(7)09": { nama: "Possession of Unauthorized Device (Hacking Device)", fine: 1000, sentence: 10 },
  "(7)10": { nama: "Possession of Destructive Devices", fine: 800, sentence: 10 },
  "(7)19": { nama: "Unlawful Possession of Ammunition", fine: 345, sentence: 5 },
  "(7)20": { nama: "Illegal Distribution of Ammunition", fine: 1460, sentence: 12 },
  "(7)36": { nama: "Weapon Smuggling", cv: true, catatan: "Dasar: lebih dari 8 pucuk senjata" },
  "(7)43": { nama: "Misdemeanor Possession of Bulletproof Vest", fine: 3280, sentence: 25 },
  "(7)44": { nama: "Felony Possession of Bulletproof Vest", cv: true },
  "(7)45": { nama: "Misdemeanor Unlawful Possession of Weapon Component", fine: 5000, sentence: 25 },
  "(7)46": { nama: "Felony Unlawful Possession of Weapon Component", fine: 7000, sentence: 30 },
  "(7)48": { nama: "Ammunition Smuggling", cv: true },
  "(7)49": { nama: "Usage of Suppressor", fine: 5000, sentence: 20 },
  "(8)31": { nama: "Possession of Nitrous Oxide", fine: 2500, sentence: 20 },
  "(8)33": { nama: "Unlawful Possession of an Illegal Racing Device", fine: 3570, sentence: 20 },
};

// pasal(q) mengembalikan [[idPasal, jumlahStack], ...] untuk jumlah q yang ditemukan
const pilih = (q, tingkat) => [[tingkat.find(([maks]) => q <= maks)[1], 1]];
const stack = id => q => [[id, q]];

const EVIDENCE = [
  { id: "sch1", kat: "Narkotika", nama: "Schedule I (Weed Bag, Opium Bag)", satuan: "gram",
    pasal: q => pilih(q, [[60, "(6)00"], [Infinity, "(6)01"]]) },
  { id: "sch2", kat: "Narkotika", nama: "Schedule II (Meth Bag, Cocaine)", satuan: "gram",
    pasal: q => pilih(q, [[100, "(6)02"], [Infinity, "(6)03"]]) },
  { id: "para", kat: "Narkotika", nama: "Alat produksi narkotika (Meth Oven/Table, Bagging Table, Baggy, Planting Pot, Seed, Weed, Phos, Pseudo, Acid, Liquid Meth, Meth)", satuan: "item",
    pasal: q => pilih(q, [[9, "(6)07A"], [Infinity, "(6)07B"]]) },
  { id: "poppy", kat: "Narkotika", nama: "Tanaman poppy", satuan: "kg",
    pasal: q => q <= 100 ? [] : pilih(q, [[199, "(6)10"], [300, "(6)11"], [Infinity, "(6)12"]]) },

  { id: "fw1", kat: "Senjata & Amunisi", nama: "Firearm Class 1 (Pistol .50, Ceramic Pistol, X17, Machine Pistol, dll.)", satuan: "pucuk", pasal: stack("(7)03") },
  { id: "fw2", kat: "Senjata & Amunisi", nama: "Firearm Class 2 (SMG, Micro SMG, Pump Shotgun, Sawn Off, Navy Revolver, dll.)", satuan: "pucuk", pasal: stack("(7)04") },
  { id: "fw3", kat: "Senjata & Amunisi", nama: "Firearm Class 3 (Assault Rifle, Carbine, AK47, dll.)", satuan: "pucuk", pasal: stack("(7)05") },
  { id: "govfw", kat: "Senjata & Amunisi", nama: "Senjata api milik pemerintah/LEO", satuan: "pucuk", pasal: stack("(7)06") },
  { id: "baton", kat: "Senjata & Amunisi", nama: "Baton milik pemerintah", satuan: "buah", pasal: stack("(7)07") },
  { id: "taser", kat: "Senjata & Amunisi", nama: "Taser milik pemerintah", satuan: "buah", pasal: stack("(7)08") },
  { id: "ammo", kat: "Senjata & Amunisi", nama: "Amunisi (total semua jenis)", satuan: "butir",
    pasal: q => pilih(q, [[300, "(7)19"], [2000, "(7)20"], [Infinity, "(7)48"]]) },
  { id: "vest", kat: "Senjata & Amunisi", nama: "Bulletproof vest", satuan: "buah",
    pasal: q => pilih(q, [[9, "(7)43"], [Infinity, "(7)44"]]) },
  { id: "comp", kat: "Senjata & Amunisi", nama: "Komponen senjata", satuan: "unit",
    pasal: q => pilih(q, [[19, "(7)45"], [Infinity, "(7)46"]]) },
  { id: "supp", kat: "Senjata & Amunisi", nama: "Suppressor (terpasang pada senjata)", satuan: "buah", pasal: stack("(7)49") },
  { id: "destr", kat: "Senjata & Amunisi", nama: "Destructive device (bom pipa, granat, dll.)", satuan: "unit", pasal: stack("(7)10") },

  { id: "money", kat: "Uang & Barang", nama: "Uang merah (illegal money)", satuan: "$",
    pasal: q => pilih(q, [[49999, "(4)35"], [149999, "(4)33"], [399999, "(4)32"], [Infinity, "(4)09"]]) },
  { id: "laundry", kat: "Uang & Barang", nama: "Kartu laundry ilegal", satuan: "kartu",
    pasal: q => pilih(q, [[10, "(4)36"], [39, "(4)37"], [Infinity, "(4)38"]]) },
  { id: "stolen", kat: "Uang & Barang", nama: "Barang curian / hasil rampokan (bukan uang merah)", satuan: "jenis", pasal: stack("(3)10") },
  { id: "stolenid", kat: "Uang & Barang", nama: "ID curian", satuan: "buah", pasal: stack("(3)11") },
  { id: "insignia", kat: "Uang & Barang", nama: "Lencana/seragam/ID aparat tanpa hak", satuan: "buah", pasal: stack("(4)34") },
  { id: "hack", kat: "Uang & Barang", nama: "Hacking device (Lockpick, Green Card, dll.)", satuan: "buah", pasal: () => [["(7)09", 1]] },

  { id: "nos", kat: "Kendaraan", nama: "Nitrous oxide", satuan: "tabung", pasal: stack("(8)31") },
  { id: "race", kat: "Kendaraan", nama: "Perangkat balap ilegal (pembatas kecepatan dilepas, dll.)", satuan: "buah", pasal: stack("(8)33") },
];

// Pasal tambahan dari total gabungan beberapa evidence
const TOTAL = q => {
  const narko = (q.sch1 || 0) + (q.sch2 || 0);
  const senjata = (q.fw1 || 0) + (q.fw2 || 0) + (q.fw3 || 0) + (q.govfw || 0);
  const hasil = [];
  if (narko >= 4000) hasil.push(["(6)05", 1]);
  else if (narko >= 2000) hasil.push(["(6)04", 1]);
  else if (narko > 800) hasil.push(["(6)08", 1]);
  if (senjata > 8) hasil.push(["(7)36", 1]);
  return hasil;
};

// Prosedur Release Vehicle (handbook LSPD)
const BIAYA_RELEASE = 5000;
const LANGKAH_RELEASE = [
  "Minta ID warga dan plate number kendaraan",
  "Cross-check riwayat dan catatan kriminal warga, riwayat dan catatan khusus kendaraan di MDT dan Website Putih (Impound Police)",
  "Baca NOTES di profile warga, profile kendaraan, MDT, dan arsip website",
  "Cek ulang Trunk dan Glove Box",
];
const BLOKIR_RELEASE = [
  { nama: "Notes melarang pengeluaran (mis. kasus narkotika, sampai tanggal tertentu)", aksi: "Tahan. Butuh persetujuan resmi dari Incident Commander yang menangani kasus." },
  { nama: "Kendaraan berstatus BOLO", aksi: "Tahan. Ikuti instruksi di Incident MDT yang berkaitan." },
  { nama: "Ada tanggungan hukum di MDT yang belum lunas (denda tertunggak / kasus belum selesai)", aksi: "Tahan sampai tanggungan diselesaikan." },
];

// Weapon class. pasal hanya untuk senjata kriminal (kepemilikan oleh suspect)
const WEAPON = [
  { jenis: "Police Weapons", kelas: 1, senjata: ["Combat Pistol", "AP Pistol", "PD 2011", "Heavy Pistol", "JR136 Timberstrike"] },
  { jenis: "Police Weapons", kelas: 2, senjata: ["Combat PDW", "Assault SMG", "SMG MK2", "Revolver MK2", "MI9", "Colt Revolver", "Pump Shotgun MK2", "Bullpup Shotgun", "Combat V7X", "Vector Sector"] },
  { jenis: "Police Weapons", kelas: 3, senjata: ["Carbine Rifle MK2", "Special Carbine MK2", "Assault Rifle MK2", "Bullpup Rifle MK2", "CQB Universal Bullpup Rifle", "Modern Universal Bullpup Rifle", "Universal Bullpup Rifle", "SA Tactical Rifle", "SA Tactical Rifle MK2", "XEN7 Warden PD", "RRC3 Achromic"] },
  { jenis: "Criminal Weapons", kelas: 1, pasal: "(7)03", senjata: ["Pistol .50", "Ceramic Pistol", "X17 Modular", "Machine Pistol", "ST84 Skulln Sword", "MX18 Classyblue"] },
  { jenis: "Criminal Weapons", kelas: 2, pasal: "(7)04", senjata: ["Mini SMG", "Micro SMG", "SMG", "Navy Revolver", "KVR", "Pump Shotgun", "Revolver Black Sawn", "Sawed-Off Shotgun", "SDR7", "VTN33 Graveshift"] },
  { jenis: "Criminal Weapons", kelas: 3, pasal: "(7)05", senjata: ["Double Action", "Assault Rifle", "Carbine Rifle", "MB47", "AGC", "BK12", "Dragon Scarl", "Godzilla", "AK47", "Purplefunk AKT", "Foolv2 RED", "M6A9 Diamond Soul", "Scarl Rusty", "M4 T Neon Integrale"] },
];

// Seluruh penal code (ucup-meletup.site). Format: kode|nama|fine|sentence, atau kode|nama|CV untuk Court Verdict
const JUDUL = {
  0: "Offenses Against the Authority of the State", 1: "Offenses Against the Person",
  2: "Sexual Offenses and Crimes Against Public Decency", 3: "Offenses Against Property",
  4: "Crimes Against Public Administration", 5: "Offenses Against Public Order",
  6: "Offenses Against Public Health", 7: "Crimes Against Public Safety and Security",
  8: "Crimes Against the Traffic Operation", 9: "Parks and Wildlife Code",
};
const DAFTAR = `
(0)01|Treason|CV
(0)02|Sedition|CV
(0)03|Rebellion and Insurrection|CV
(0)04|Sabotage of State Functions|CV
(0)05|Unlawful Impersonation of State Authority|CV
(0)06|Espionage|CV
(0)07|Terrorism|CV
(0)08|Domestic Terrorism|CV
(0)09|Complicity of State Enemies|350000|60
(1)01|Criminal Threats|6000|15
(1)02|Assault|6500|12
(1)03|Assault on a Government Employee|35000|30
(1)04|Assault with Deadly Weapon|28000|22
(1)05|Aggravated Assault on a Government Employee|43500|35
(1)06|Domestic Violence|32000|50
(1)07|Battery|35000|16
(1)08|Battery on a Government Employee|65000|20
(1)09|Aggravated Battery|50000|35
(1)10|Gang Related Shooting|30000|30
(1)11|Attempted Second Degree Murder|59000|45
(1)12|Attempted First Degree Murder|85000|60
(1)13|Attempted Murder of Government Employee|160000|80
(1)14|Third Degree Murder|180000|150
(1)15|Second Degree Murder|200000|470
(1)16|First Degree Murder|CV
(1)17|Murder of a Government Employee|CV
(1)18|Serial Homicide|CV
(1)19|Mayhem|60000|85
(1)20|Aggravated Mayhem|CV
(1)21|Torture|CV
(1)22|Unlawful Imprisonment|3500|10
(1)23|Unlawful Detention|20000|25
(1)24|Hostages|3000|20
(1)25|Aggravated Hostages|20000|35
(1)26|Hostage Taking of Government Employees Category 1|CV
(1)27|Hostage Taking of Government Employees Category 2|120000|100
(1)28|Hostage Taking of Government Employees Category 3|100000|80
(1)29|Aggravated Hostage Taking of Government Employees|CV
(1)30|Kidnapping|15000|14
(1)31|Kidnapping of a Government Employee|45000|25
(1)32|Aggravated Battery of a Government Employee|90000|45
(1)33|Aggravated Hostage Taking Resulting in Medical Endangerment|120000|90
(2)01|Stalking|2000|10
(2)02|Harassment|5000|15
(2)03|Sexual Assault|30000|30
(2)04|Sexual Battery|50000|50
(2)05|Indecent Exposure|2500|5
(2)06|Lewd or Dissolute Conduct|8000|10
(2)07|Prostitution|60000|65
(2)08|Pandering/Pimping|CV
(2)09|Rape|CV
(2)10|Rape Statutory|CV
(2)11|Human Trafficking|CV
(2)12|Forced Coercion|CV
(2)13|Minor Alcohol / Tobacco Violation|5000|10
(2)14|Minor Pornography Violation|20000|25
(2)15|Sale of Pornography to a Minor|15000|20
(2)16|Sale of Alcohol/Tobacco to a Minor|7000|12
(2)17|Child Neglect|CV
(2)18|Child Abuse|CV
(2)19|Desecration of a Human Corpse|CV
(2)20|Illegal Possession of Human Remains|CV
(2)21|Illegal Exhumation|CV
(3)01|Leaving Without Paying|300|10
(3)02|Petty Theft|5000|7
(3)03|Grand Theft|6000|15
(3)04|Joyriding|2500|7
(3)05|Grand Theft Auto|5000|12
(3)06|Grand Theft of Firearm|25000|20
(3)07|Tampering with Vehicle|3000|5
(3)08|Commercial Robbery|8000|20
(3)10|Possession of Stolen Goods|3500|15
(3)11|Possession of a Stolen Identification|7000|5
(3)12|Grand Larceny Federal Reserve Banks|50000|50
(3)13|Grand Larceny Public Reserve Banks|20000|20
(3)14|Grand Larceny Major Property Crime|20000|30
(3)15|Theft of a Commercial Aircraft|9000|40
(3)17|Burglary|8000|15
(3)18|Trespassing|1500|5
(3)19|Felony Trespassing|90000|45
(3)20|Trespassing of a Military Facility|100000|50
(3)21|Arson|50000|35
(3)22|Destruction of Government Property|156250|25
(3)23|Entertainment Property Taking|70000|60
(3)24|Cultural Museum Property Taking|70000|60
(3)25|Government Property Taking|5250|20
(3)26|Robbery of Vangelico Property|20000|25
(3)27|Accessory to Robbery|5000|10
(3)28|ATM Robbery|1700|15
(3)29|Vandalism|4500|8
(3)30|Vandalism on Government Property|9000|20
(3)31|Importation or Exportation of Stolen and Uncustomed Vehicles|50000|40
(4)01|Forgery|6500|10
(4)02|State Document Forgery|15250|20
(4)03|Vehicle Registration Fraud|10000|15
(4)04|Fraud|8000|12
(4)05|Voter Fraud|CV
(4)06|Racketeering|13000|60
(4)07|Extortion|10000|40
(4)08|Money Laundering|CV
(4)09|First Degree Possession of Illegal Money|CV
(4)10|Impersonation|2000|20
(4)11|Identity Theft|6000|15
(4)12|Impersonating a Government Employee|50000|35
(4)13|Embezzlement|10500|30
(4)14|Conspiracy|CV
(4)15|Bribery|100000|10
(4)16|Perjury|CV
(4)17A|Evidence Tampering|30000|20
(4)17B|Evidence Tampering|CV
(4)18|Witness Tampering|CV
(4)19|Intimidating a Witness or Victim|CV
(4)20|Obstruction of Public Duty|12000|20
(4)21|Obstruction of Justice|50000|70
(4)22|Misuse of an Emergency Hotline|500|10
(4)23|Making a False Report of an Emergency|800|15
(4)24|Failure to Pay a Fine|2500|15
(4)25|Failure to Identify to a Peace Officer|2000|10
(4)26|Misdemeanor Tax Evasion|CV
(4)27|Felony Tax Evasion|CV
(4)28|Gambling License Violation|0|20
(4)29|Criminal Business Operations|5000|150
(4)30|Legal Practice Violation|CV
(4)31|Medical Practice Violation|CV
(4)32|Second Degree Possession of Illegal Money|60000|70
(4)33|Third Degree Possession of Illegal Money|35000|50
(4)34|Unlawful Possession of State Insignia|32000|12
(4)35|Minor Possession of Illegal Money|15000|10
(4)36|Third Degree Possession of Illegal Laundry Card|30000|20
(4)37|Second Degree Possession of Illegal Laundry Card|60000|30
(4)38|First Degree Possession of Illegal Laundry Card|CV
(5)01|Loitering|50|0
(5)02|Unlawful Assembly|10000|10
(5)03|Incitement to Riot|17000|30
(5)04|Obstruction of a Government Employee|1500|10
(5)05|Disobeying a Peace Officer|2500|10
(5)06|Evading a Peace Officer|2500|6
(5)07|Resisting Arrest|1500|5
(5)08|Escaping Custody|8000|20
(5)09|Disturbing the Peace|8000|20
(5)10|Failure to Appear|CV
(5)11|Subpoena Violation|CV
(5)12|Violating a Court Order|CV
(5)13|Contempt of Court|CV
(5)14|Neglect of Public Duty|7500|15
(5)15|Corruption of Public Office|CV
(6)00|Misdemeanor Possession of Schedule I Controlled Substances|2000|15
(6)01|Felony Possession of Schedule I Controlled Substances|3000|20
(6)02|Misdemeanor Possession of a Schedule II Controlled Substances|5000|35
(6)03|Felony Possession of a Schedule II Controlled Substances|10000|50
(6)04|Drug Smuggling|50000|130
(6)05|Drug Trafficking|CV
(6)06|Drug Manufacturing|CV
(6)07A|Possession of Drug Paraphernalia|20000|50
(6)07B|Possession of Drug Paraphernalia|CV
(6)08|Distribution of a Controlled Substance|20000|100
(6)09|Drugs Selling|5000|15
(6)10|Unlawful Possession of Poppy|5000|15
(6)11|Felony Possession of Poppy|15000|80
(6)12|Aggravated Possession of Poppy|CV
(7)01|Possession of an Unlicensed Firearm [Class 1]|1000|20
(7)02|Possession of an Unlicensed Firearm [Class 2]|10000|50
(7)03|Criminal Possession of a Firearm [Class 1]|1200|12
(7)04|Criminal Possession of a Firearm [Class 2]|30600|45
(7)05|Criminal Possession of a Firearm [Class 3]|85000|60
(7)06|Criminal Possession of a Government-Issue Firearm|30000|100
(7)07|Criminal Possession of a Government Issued Baton|200|5
(7)08|Criminal Possession of a Government Issued Taser|1000|15
(7)09|Possession of Unauthorized Device (Hacking Device)|1000|10
(7)10|Possession of Destructive Devices|800|10
(7)11|Criminal Use of Explosives|20000|25
(7)12|Misdemeanor Possession of Thermite Charge|5500|10
(7)13|Felony Possession of Thermite Charge|12000|15
(7)14|Failure to Report a Stolen Firearm|3000|5
(7)15|Criminal Use of a Firearm|1500|8
(7)16|Brandishing of a Firearm|4500|7
(7)17|Brandishing Non Firearm|2000|5
(7)18|Weapon Discharge Violation|5000|10
(7)19|Unlawful Possession of Ammunition|345|5
(7)20|Illegal Distribution of Ammunition|1460|12
(7)21|First Degree Criminal Sale of a Legalized Firearm [Class 1]|12250|60
(7)22|Second Degree Criminal Sale of a Legalized Firearm [Class 1]|8250|40
(7)23|Third Degree Criminal Sale of Legalized Firearm [Class 1]|4750|20
(7)27|First Degree Criminal Sale of Government Issued Firearm|60000|150
(7)28|Second Degree Criminal Sale of Government Issued Firearm|40000|120
(7)29|Third Degree Criminal Sale of Government Issued Firearm|20000|80
(7)30|Criminal Sale of an Illegal Weapon nor Destructive Devices|50000|120
(7)31|Manufacture of a Destructive Device or Prohibited Weapon|CV
(7)32|Flying into Restricted Airspace|1000|10
(7)33|Piloting Without a Proper License|500|5
(7)34|Vigilantism|200|20
(7)35|Jaywalking|50|0
(7)36|Weapon Smuggling|CV
(7)37|Eavesdropping|875|8
(7)38|Attempted Prison Break|800|20
(7)39|Prison Break|5000|40
(7)40|Accessory to Prison Break|2000|35
(7)41|Harboring Fugitive|CV
(7)42|Drive-By Shooting|1250|15
(7)43|Misdemeanor Possession of Bulletproof Vest|3280|25
(7)44|Felony Possession of Bulletproof Vest|CV
(7)45|Misdemeanor Unlawful Possession of Weapon Component|5000|25
(7)46|Felony Unlawful Possession of Weapon Component|7000|30
(7)47|Manufacturing of Weapon Component|CV
(7)48|Ammunition Smuggling|CV
(7)49|Usage of Suppressor|5000|20
(8)01|Vehicle Registration Violation|200|0
(8)02|Hit and Run|1000|30
(8)04|Evading Peace Officer on Aircraft|1500|10
(8)05|Unsafe Usage of a Bicycle|250|0
(8)06|Reckless Driving|500|10
(8)07|Vehicular Endangerment|900|12
(8)08|Reckless Evading of a Peace Officer|1000|14
(8)09|Aerial Evasion|800|10
(8)10|Riding on a Sidewalk|100|0
(8)11|Illegal Passing|150|0
(8)12|Illegal Turn|150|0
(8)13|Driving on the Wrong Side of the Road|100|0
(8)14|Negligent Operation of a Vehicle|100|0
(8)15|Yield Violation|25|0
(8)16|Failure to Obey Traffic Control Devices|100|0
(8)17|Failure to Yield to Emergency Vehicle|100|0
(8)18|Unauthorized Parking|75|0
(8)19|Third Degree Speeding|300|0
(8)20|Second Degree Speeding|500|0
(8)21|First Degree Speeding|600|0
(8)23|Driving Without a Valid License|250|5
(8)24|Driving Under the Influence|700|12
(8)25|Driving Without Use of Headlights|150|0
(8)26|Operating an Unsafe Vehicle|200|5
(8)27|Tinted Windows|250|0
(8)28|Vehicular Noise Violation|500|0
(8)29|Unauthorized Speed Contests|10000|8
(8)30|Street Racing|15000|35
(8)31|Possession of Nitrous Oxide|2500|20
(8)32|Use of Nitrous Oxide|2700|22
(8)33|Unlawful Possession of an Illegal Racing Device|3570|20
(8)34|Failure to Use Required Safety Equipment|400|0
(8)35|Misdemeanor Instrumentality of a Crime|20000|25
(8)36|Felony Instrumentality of a Crime|35000|40
(9)01|Hunting in an Unregulated Area|600|10
(9)02|Poaching|10000|20
(9)03|Hunting/Fishing Without a License|5000|25
(9)04A|Animal Cruelty|1500|15
(9)04B|Animal Cruelty|3000|25
`.trim().split("\n");

// SEMUA = seluruh pasal; entri di PASAL (nama kustom, catatan) menimpa hasil parse
const SEMUA = {};
DAFTAR.forEach(b => {
  const [id, nama, fine, sentence] = b.split("|");
  SEMUA[id] = fine === "CV" ? { nama, cv: true } : { nama, fine: +fine, sentence: +sentence };
});
Object.keys(PASAL).forEach(id => (SEMUA[id] = { ...SEMUA[id], ...PASAL[id] }));
