const questions = [
  {
    question: "C++ dasturlash tilini kim ishlab chiqqan?",
    options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Bill Gates"],
    correct: 1
  },
  {
    question: "C++ dasturining asosiy funksiyasi qaysi?",
    options: ["start()", "main()", "run()", "begin()"],
    correct: 1
  },
  {
    question: "main() funksiyasi dasturda qanday vazifani bajaradi?",
    options: ["Dastur bajarilishini boshlaydi", "Faqat son chiqaradi", "Kutubxonani o‘chiradi", "O‘zgaruvchi yaratadi"],
    correct: 0
  },
  {
    question: "C++ tilida blok qaysi belgilar bilan belgilanadi?",
    options: ["( )", "[ ]", "{ }", "< >"],
    correct: 2
  },
  {
    question: "C++ tilida operator oxiriga odatda qaysi belgi qo‘yiladi?",
    options: [".", ",", ":", ";"],
    correct: 3
  },
  {
    question: "C++ da bir qatorli izoh qaysi belgi bilan boshlanadi?",
    options: ["//", "/*", "##", "!!"],
    correct: 0
  },
  {
    question: "Ko‘p qatorli izoh qaysi belgilar orasida yoziladi?",
    options: ["// va //", "/* va */", "{ va }", "( va )"],
    correct: 1
  },
  {
    question: "Dastur tuzish metodikasining birinchi bosqichi qaysi?",
    options: ["Dastur yozish", "Baholash", "Muammoni ta’riflash", "Natijani chiqarish"],
    correct: 2
  },
  {
    question: "Algoritm tuzishdan asosiy maqsad nima?",
    options: ["Masalani yechish ketma-ketligini aniqlash", "Kompyuterni o‘chirish", "Matn yozish", "Fayl yaratish"],
    correct: 0
  },
  {
    question: "Algoritmlar qanday ko‘rinishlarda ifodalanishi mumkin?",
    options: ["Faqat chiziqli", "Faqat takrorlanuvchi", "Chiziqli, tarmoqlanuvchi va takrorlanuvchi", "Faqat grafik"],
    correct: 2
  },

  {
    question: "O‘zgaruvchi nima?",
    options: ["O‘zgarmas qiymat", "Qiymat saqlaydigan xotira yacheykasi", "Dastur nomi", "Kutubxona"],
    correct: 1
  },
  {
    question: "Butun sonlar uchun qaysi ma’lumot turi ishlatiladi?",
    options: ["float", "char", "int", "double"],
    correct: 2
  },
  {
    question: "Haqiqiy sonlar uchun qaysi tur ishlatiladi?",
    options: ["float", "char", "void", "int"],
    correct: 0
  },
  {
    question: "Bitta belgini saqlash uchun qaysi tur ishlatiladi?",
    options: ["double", "char", "int", "float"],
    correct: 1
  },
  {
    question: "Katta aniqlikdagi haqiqiy sonlar uchun qaysi tur ishlatiladi?",
    options: ["char", "int", "double", "void"],
    correct: 2
  },
  {
    question: "O‘zgaruvchini e’lon qilishning to‘g‘ri ko‘rinishini toping.",
    options: ["a int;", "int a;", "a = int;", "integer a;"],
    correct: 1
  },
  {
    question: "Quyidagilardan qaysi biri o‘zgaruvchini boshlang‘ich qiymat bilan e’lon qiladi?",
    options: ["int a;", "int a == 5;", "int a = 5;", "a int 5;"],
    correct: 2
  },
  {
    question: "Initsializatsiya nima?",
    options: ["O‘zgaruvchiga boshlang‘ich qiymat berish", "O‘zgaruvchini o‘chirish", "Dasturni tugatish", "Funksiyani chaqirish"],
    correct: 0
  },
  {
    question: "O‘zgarmas qiymatni e’lon qilishda qaysi kalit so‘z ishlatiladi?",
    options: ["static", "const", "return", "break"],
    correct: 1
  },
  {
    question: "Quyidagi yozuvda 10 qiymati qaysi o‘zgaruvchiga berilgan? int son = 10;",
    options: ["son", "int", "10", "Hech biriga"],
    correct: 0
  },

  {
    question: "Identifikator nima?",
    options: ["Dastur natijasi", "Obyektga berilgan nom", "Matematik amal", "Xotira hajmi"],
    correct: 1
  },
  {
    question: "Identifikator qaysi belgidan boshlanishi mumkin?",
    options: ["Raqamdan", "Probel bilan", "Lotin harfi yoki ostki chiziqdan", "Nuqtadan"],
    correct: 2
  },
  {
    question: "Qaysi biri to‘g‘ri identifikator?",
    options: ["1son", "son_1", "son 1", "son-1"],
    correct: 1
  },
  {
    question: "C++ da katta va kichik harflar farqlanadimi?",options: ["Yo‘q", "Faqat sonlarda", "Ha", "Faqat funksiyalarda"],
    correct: 2
  },
  {
    question: "RUN va run identifikatorlari qanday hisoblanadi?",
    options: ["Bir xil", "Har xil", "Xato", "Faqat bittasi to‘g‘ri"],
    correct: 1
  },
  {
    question: "Quyidagilardan qaysi biri xizmatchi so‘z?",
    options: ["student", "myname", "while", "number1"],
    correct: 2
  },
  {
    question: "int kalit so‘zi nimani anglatadi?",
    options: ["Butun son turini", "Belgi turini", "Haqiqiy son turini", "Funksiyani"],
    correct: 0
  },
  {
    question: "char turi qanday ma’lumotni saqlaydi?",
    options: ["Faqat kasr son", "Belgini", "Faqat katta son", "Funksiyani"],
    correct: 1
  },
  {
    question: "bool turi qanday qiymatlarni qabul qiladi?",
    options: ["Faqat 1 va 2", "Faqat harflar", "true va false", "Faqat kasr sonlar"],
    correct: 2
  },
  {
    question: "void so‘zining ma’nosi qanday?",
    options: ["Butun", "Haqiqiy", "Bo‘sh", "Belgili"],
    correct: 2
  },

  {
    question: "C++ da butun sonlarni qo‘shish operatori qaysi?",
    options: ["+", "-", "*", "/"],
    correct: 0
  },
  {
    question: "Ko‘paytirish operatori qaysi belgi?",
    options: ["/", "*", "%", "+"],
    correct: 1
  },
  {
    question: "Bo‘lish operatori qaysi?",
    options: ["%", "/", "*", "-"],
    correct: 1
  },
  {
    question: "9 % 5 ifodasining natijasi qancha?",
    options: ["1", "2", "4", "5"],
    correct: 2
  },
  {
    question: "9 / 5 ifodasining butun sonlar bilan natijasi qancha?",
    options: ["1", "1.8", "2", "4"],
    correct: 0
  },
  {
    question: "a += b ifodasi qaysi yozuvga teng?",
    options: ["a = a - b", "a = a + b", "a = a * b", "a = b"],
    correct: 1
  },
  {
    question: "a *= b ifodasi nimani anglatadi?",
    options: ["a = a + b", "a = a / b", "a = a * b", "a = a - b"],
    correct: 2
  },
  {
    question: "a -= b ifodasi qaysi amalni bajaradi?",
    options: ["Ayirish", "Qo‘shish", "Bo‘lish", "Ko‘paytirish"],
    correct: 0
  },
  {
    question: "Tenglikni tekshirish uchun qaysi operator ishlatiladi?",
    options: ["=", "==", "!=", ">"],
    correct: 1
  },
  {
    question: "Teng emas operatori qaysi?",
    options: ["==", ">=", "!=", "<="],
    correct: 2
  },

  {
    question: "Mantiqiy VA operatori qaysi?",
    options: ["||", "!", "&&", "=="],
    correct: 2
  },
  {
    question: "Mantiqiy YOKI operatori qaysi?",
    options: ["&&", "||", "!=", "++"],
    correct: 1
  },
  {
    question: "Mantiqiy inkor operatori qaysi?",
    options: ["!", "&&", "||", "%"],
    correct: 0
  },
  {
    question: "Mantiqiy ifodaning rost qiymati odatda qanday ifodalanadi?",
    options: ["0", "1", "-1", "10"],
    correct: 1
  },
  {
    question: "Mantiqiy ifodaning yolg‘on qiymati qanday?",
    options: ["1", "2", "0", "10"],
    correct: 2
  },
  {
    question: "3 > 2 ifodasi qanday natija beradi?",
    options: ["false", "true", "0", "Xato"],
    correct: 1
  },
  {
    question: "5 == 4 ifodasi qanday natija beradi?",
    options: ["true", "false", "5", "4"],
    correct: 1
  },
  {
    question: "a < b ifodasi nimani tekshiradi?",
    options: ["a b ga tengligini", "a b dan kichikligini", "a b dan kattaligini", "a b ga teng emasligini"],
    correct: 1
  },
  {
    question: "a >= b ifodasi nimani anglatadi?",
    options: ["a kichik b", "a teng emas b", "a katta yoki teng b", "a faqat teng b"],
    correct: 2
  },
  {
    question: "Ternar operator qaysi ko‘rinishda yoziladi?",
    options: ["if : else", "?:", "&&", "++"],
    correct: 1
  },

  {
    question: "Inkrement operatori qaysi?",
    options: ["--", "++", "**", "//"],
    correct: 1
  },
  {
    question: "Dekrement operatori qanday vazifani bajaradi?",
    options: ["Qiymatni 1 ga oshiradi", "Qiymatni 1 ga kamaytiradi", "Qiymatni 2 ga oshiradi", "Qiymatni nol qiladi"],correct: 1
  },
  {
    question: "++i qanday ko‘rinish hisoblanadi?",
    options: ["Postfiks", "Prefiks", "Ternar", "Mantiqiy"],
    correct: 1
  },
  {
    question: "i++ qanday ko‘rinish hisoblanadi?",
    options: ["Prefiks", "Postfiks", "Arifmetik", "Shartli"],
    correct: 1
  },
  {
    question: "int i = 2; i++; bajarilgandan keyin i nechaga teng bo‘ladi?",
    options: ["1", "2", "3", "4"],
    correct: 2
  },
  {
    question: "int i = 5; --i; bajarilgandan keyin i nechaga teng?",
    options: ["6", "5", "4", "3"],
    correct: 2
  },
  {
    question: "3 + (++i) ifodasida i=2 bo‘lsa, natija qancha?",
    options: ["5", "6", "7", "4"],
    correct: 1
  },
  {
    question: "3 + i++ ifodasida i=2 bo‘lsa, ifoda qiymati qancha?",
    options: ["5", "6", "4", "3"],
    correct: 0
  },
  {
    question: "i-- operatori nima qiladi?",
    options: ["i ni 1 ga oshiradi", "i ni 1 ga kamaytiradi", "i ni 2 ga oshiradi", "i ni o‘zgartirmaydi"],
    correct: 1
  },
  {
    question: "Inkrement va dekrement operatorlari qaysi turdagi amallar?",
    options: ["Unar", "Binar", "Ternar", "Matematik kutubxona"],
    correct: 0
  },

  {
    question: "C++ da ekranga ma’lumot chiqarish uchun qaysi obyekt ishlatiladi?",
    options: ["cin", "cout", "main", "return"],
    correct: 1
  },
  {
    question: "Klaviaturadan ma’lumot kiritish uchun qaysi obyekt ishlatiladi?",
    options: ["cout", "printf", "cin", "endl"],
    correct: 2
  },
  {
    question: "cout bilan chiqarish operatori qaysi?",
    options: [">>", "<<", "==", "&&"],
    correct: 1
  },
  {
    question: "cin bilan kiritish operatori qaysi?",
    options: ["<<", ">>", "++", "--"],
    correct: 1
  },
  {
    question: "C++ da kiritish-chiqarish uchun qaysi kutubxona ishlatiladi?",
    options: ["iostream", "math", "time", "graphics"],
    correct: 0
  },
  {
    question: "Matematik funksiyalar uchun qaysi kutubxona ishlatiladi?",
    options: ["iostream", "math.h", "string.h", "time.h"],
    correct: 1
  },
  {
    question: "stdio.h kutubxonasi nimaga xizmat qiladi?",
    options: ["Grafik chizishga", "C tilida kiritish-chiqarishga", "Vaqtni aniqlashga", "Matematik funksiyalarga"],
    correct: 1
  },
  {
    question: "string.h kutubxonasi qanday vazifa uchun ko‘rsatilgan?",
    options: ["Satrlar bilan ishlash", "Matematik hisoblash", "Vaqtni olish", "Grafik chizish"],
    correct: 0
  },
  {
    question: "time.h kutubxonasi nima uchun ishlatiladi?",
    options: ["Matn chiqarish", "Kompyuter soatidan foydalanish", "Sonlarni ko‘paytirish", "Satrni o‘chirish"],
    correct: 1
  },
  {
    question: "stdlib.h kutubxonasi nimaga xizmat qiladi?",
    options: ["Standart kutubxona vositalariga", "Faqat grafikaga", "Faqat satrlarga", "Faqat vaqtga"],
    correct: 0
  },

  {
    question: "sqrt(x) funksiyasi qanday amal bajaradi?",
    options: ["x ning kvadratini hisoblaydi", "x ning kvadrat ildizini hisoblaydi", "x ni 2 ga bo‘ladi", "x ni yaxlitlaydi"],
    correct: 1
  },
  {
    question: "pow(x, a) funksiyasi nimani hisoblaydi?",
    options: ["x ning a-darajasini", "x ning ildizini", "x ning modulini", "x ning logarifmini"],
    correct: 0
  },
  {
    question: "sin(x) funksiyasi nimani hisoblaydi?",
    options: ["Kosinus", "Sinus", "Tangens", "Logarifm"],
    correct: 1
  },
  {
    question: "cos(x) funksiyasi nimani hisoblaydi?",
    options: ["Sinus", "Tangens", "Kosinus", "Eksponenta"],
    correct: 2
  },
  {
    question: "tan(x) funksiyasi qaysi matematik funksiyaga mos?",
    options: ["Tangens", "Kotangens", "Kosinus", "Logarifm"],
    correct: 0
  },
  {
    question: "exp(x) funksiyasi nimani hisoblaydi?",
    options: ["10 ning x-darajasini", "e ning x-darajasini", "x ning kvadratini", "x ning ildizini"],
    correct: 1
  },
  {
    question: "log(x) funksiyasi qaysi logarifmni hisoblaydi?",
    options: ["O‘nli logarifm", "Natural logarifm", "Ikkilik logarifm", "Modul"],
    correct: 1
  },
  {
    question: "log10(x) funksiyasi nimani hisoblaydi?",
    options: ["Natural logarifm", "O‘nli logarifm", "Sinus", "Eksponenta"],
    correct: 1
  },
  {
    question: "atan(x) funksiyasi nimani hisoblaydi?",
    options: ["Arktangens", "Arksinus", "Arkkosinus", "Tangens"],
    correct: 0
  },
  {
    question: "fabs(x) funksiyasi qanday vazifani bajaradi?",
    options: ["Sonning kvadratini topadi", "Haqiqiy sonning modulini topadi", "Sonni yaxlitlaydi", "Logarifmni hisoblaydi"],
    correct: 1
  },

  {
    question: "ceil(12.6) natijasi qancha?",
    options: ["12", "12.5", "13", "14"],
    correct: 2
  },
  {
    question: "floor(4.8) natijasi qancha?",
    options: ["4", "5", "4.8", "3"],
    correct: 0
  },
  {
    question: "ceil(-2.4) natijasi qancha?",
    options: ["-3", "-2", "-1", "2"],
    correct: 1
  },
  {
    question: "floor(-12.1) natijasi qancha?",
    options: ["-12", "-11", "-13", "12"],
    correct: 2
  },
  {
    question: "fmod(x, y) funksiyasi nima qaytaradi?",
    options: ["Butun bo‘linmani", "Haqiqiy sonli bo‘lish qoldig‘ini", "Kvadrat ildizni", "Darajani"],
    correct: 1
  },
  {
    question: "fmod(7.3, 1.7) qiymati ma’ruzada qanday berilgan?",
    options: ["0.3", "0.5", "1.7", "4.2"],
    correct: 1
  },
  {
    question: "asin(x) funksiyasi nimani hisoblaydi?",
    options: ["Arksinus", "Arkkosinus", "Arktangens", "Sinus"],
    correct: 0
  },
  {
    question: "acos(x) funksiyasi nimani hisoblaydi?",
    options: ["Arksinus", "Arkkosinus", "Arktangens", "Kosinus"],
    correct: 1
  },
  {
    question: "log(x) / log(2) ifodasi qaysi logarifmni hisoblashga mos?",
    options: ["O‘nli", "Natural", "Ikkilik", "Eksponensial"],
    correct: 2
  },
  {
    question: "abs(x) funksiyasi qanday vazifani bajaradi?",
    options: ["Butun sonning modulini hisoblaydi", "Sonni kvadratga oshiradi", "Sonni yaxlitlaydi", "Sonni bo‘ladi"],
    correct: 0
  },

  {
    question: "# include direktivasi qanday vazifani bajaradi?",
    options: ["Sarlavha faylini dasturga qo‘shadi", "Dasturni ishga tushiradi", "O‘zgaruvchini o‘chiradi", "Natijani chiqaradi"],
    correct: 0
  },
  {
    question: "Preprotsessor qachon ishlaydi?",
    options: ["Dastur bajarilgandan keyin", "Kompilyatsiyadan oldin", "Kompyuter o‘chganda", "Faqat natija chiqarishda"],
    correct: 1
  },
  {
    question: "#define direktivasi nima uchun ishlatiladi?",
    options: ["Makros aniqlash uchun", "O‘zgaruvchini kiritish uchun", "Dasturdan chiqish uchun", "Satrni chiqarish uchun"],
    correct: 0
  },
  {
    question: "Quyidagi yozuv nimani anglatadi? #define pi 3.1415",
    options: ["pi nomli makrosga 3.1415 qiymati beriladi", "pi nomli funksiya yaratiladi", "Dastur to‘xtaydi", "pi o‘zgaruvchisi o‘chiriladi"],
    correct: 0
  },
  {
    question: "Global o‘zgaruvchi qayerda e’lon qilinadi?",
    options: ["Funksiya ichida", "Funksiyadan tashqarida", "Faqat main oxirida", "Faqat sikl ichida"],
    correct: 1
  },
  {
    question: "Lokal o‘zgaruvchi qayerda e’lon qilinadi?",
    options: ["Funksiya ichida", "Barcha funksiyalardan tashqarida", "Faqat kutubxonada", "Faqat fayl nomida"],
    correct: 0
  },
  {
    question: "return 0; odatda nimani bildiradi?",
    options: ["Dastur normal yakunlanganini", "Dastur xato bilan tugaganini", "O‘zgaruvchi 0 ga tengligini", "Sikl boshlanishini"],
    correct: 0
  },
  {
    question: "Oshkor turga keltirishda qanday yozuv ishlatiladi?",
    options: ["(int) qiymat", "int = qiymat", "value int", "convert int"],
    correct: 0
  },
  {
    question: "Oshkormas turga keltirish qachon yuz berishi mumkin?",
    options: ["Har xil turdagi o‘zgaruvchilar qatnashgan ifodada", "Faqat izohda", "Faqat kutubxonada", "Faqat dastur tugaganda"],
    correct: 0
  },
  {
    question: "54.8 qiymatini int turiga keltirganda kasr qismi nima bo‘ladi?",
    options: ["Saqlanadi", "Tashlab yuboriladi", "2 ga ko‘payadi", "Manfiy bo‘ladi"],
    correct: 1
  }
];