import { products, type Product } from "@/data/products";
import { productNotes } from "@/data/product-notes";
import { productReading, productCategoryLabels } from "@/data/product-reading";
import { contentLang, type Lang } from "@/lib/prefs";

const introductions: Record<number, string> = {
  43: "iPhone 15 Apple ekosistemində ünsiyyət, foto və gündəlik tətbiqlər üçün smartfondur. Mövcud Apple cihazları ilə istifadə və konkret yaddaş variantı seçim zamanı nəzərə alınmalıdır.",
  44: "Samsung Galaxy S24 Ultra Galaxy S ailəsinin böyük ekran və yaradıcı istifadə istiqamətinə yönəlmiş smartfonudur. Qeyd aparmaq, mobil iş və çəkiliş üçün seçərkən konkret versiyanın imkanlarını yoxlayın.",
  45: "Xiaomi Redmi Note 13 Pro gündəlik mobil ünsiyyət, sosial şəbəkə və multimedia üçün Redmi Note ailəsindən smartfondur. Müxtəlif regional və şəbəkə versiyalarını bir-birindən ayırmaq vacibdir.",
  46: "Nothing Phone 2a fərqli gövdə dizaynı və Android proqram mühiti ilə seçilən smartfondur. Gündəlik tətbiqlər, ünsiyyət və foto istifadəsi üçün nəzərdən keçirilə bilər.",
  47: "iPad mini Apple-ın daşınma rahatlığını önə çəkən kompakt planşet ailəsidir. Oxu, səyahət və qeydlər üçün seçərkən nəsli və stilus uyğunluğunu yoxlayın.",
  48: "Samsung Galaxy Tab S9 FE dərs, qeydlər və multimedia üçün Galaxy planşet ailəsinin modelidir. Aksesuar və tətbiq uyğunluğu konkret variant üzrə dəqiqləşdirilməlidir.",
  49: "Lenovo Tab M11 gündəlik oxu, dərs materialları və video izləmək üçün Android planşetidir. Yaddaş, bağlantı və qutunun tərkibi seçim zamanı yoxlanmalıdır.",
  50: "OnePlus Pad geniş ekranlı Android planşet ailəsidir. Paralel tətbiqlər, məzmun izləmə və mobil iş üçün seçərkən klaviatura və stilus uyğunluğunu nəzərə alın.",
  51: "HP Envy x360 çevrilən ekran quruluşuna yönəlmiş noutbuk ailəsidir. Sənədlər və yaradıcı işlər üçün seçərkən konkret konfiqurasiyanın proqramlarınıza uyğunluğunu yoxlayın.",
  52: "Dell Inspiron 15 gündəlik iş, təhsil və ev istifadəsi üçün noutbuk ailəsidir. Prosessor, yaddaş və ekran variantları modelin tam koduna görə fərqlənə bilər.",
  53: "Asus Zenbook 14 mobil iş və daşınma rahatlığına yönəlmiş noutbuk seriyasıdır. İş və dərs üçün seçərkən ekran, portlar və əməliyyat sistemi uyğunluğunu yoxlayın.",
  54: "MSI Katana 15 oyun və resurs tələb edən proqramlar üçün noutbuk ailəsidir. Oyunlarınızın tələblərini konkret prosessor və videokart variantı ilə müqayisə edin.",
  55: "Canon EOS R8 Canon RF obyektiv sisteminə aid güzgüsüz kameradır. Portret, səyahət və video layihələri üçün obyektiv və aksesuar dəsti ayrıca qiymətləndirilməlidir.",
  56: "Sony ZV-E10 məzmun hazırlamaq və gündəlik video çəkmək üçün nəzərdən keçirilən dəyişən obyektivli kameradır. Obyektiv, mikrofon və çəkiliş dəstinin tərkibini dəqiqləşdirin.",
  57: "Panasonic Lumix S5 II foto və video layihələri üçün Lumix güzgüsüz kamera ailəsinin modelidir. Çəkiliş planınıza görə obyektiv sistemi və əlavə avadanlıq seçimini nəzərə alın.",
  58: "Logitech G Pro X oyun yönümlü klaviatura ailəsidir. Eyni ad altında fərqli ölçü və bağlantı variantları olduğundan konkret modeli dəqiqləşdirin.",
  59: "Corsair K70 oyun və intensiv yazı üçün mexaniki klaviatura seriyasıdır. Açar növü, düymə düzülüşü və ölçü versiyaya görə dəyişə bilər.",
  60: "Razer Huntsman Mini kompakt oyun klaviaturasıdır. İş masasında az yer tutması ilə yanaşı bəzi düymələrin kombinasiya ilə istifadəsi seçim zamanı nəzərə alınmalıdır.",
  61: "Royal Kludge RK84 kompakt mexaniki klaviatura ailəsidir. Yazı hissi, açar variantı və kompüterinizlə bağlantı uyğunluğu yoxlanmalıdır.",
  62: "Samsung Galaxy Watch6 gündəlik bildiriş və fəaliyyət izləməsi üçün Galaxy ağıllı saatıdır. Telefonunuzla və istifadə etdiyiniz tətbiqlərlə uyğunluğunu dəqiqləşdirin.",
  63: "Garmin Venu 3 gündəlik həyat və idman fəaliyyətləri üçün Garmin saat ailəsinin modelidir. Biləyə uyğun ölçü və ehtiyac duyduğunuz fəaliyyət rejimlərini nəzərə alın.",
  64: "Amazfit Balance gündəlik bildirişlər və fəaliyyət izləməsi üçün ağıllı saatdır. Telefonla tətbiq uyğunluğu və istifadə edəcəyiniz rejimlər seçimə təsir edir.",
  65: "Xiaomi Watch S3 gündəlik istifadə və məşq izləməsi üçün ağıllı saat ailəsinin modelidir. Regional versiya, tətbiq uyğunluğu və qayış seçimi alışdan əvvəl yoxlanmalıdır.",
  1: "MacBook Pro 14 Apple ekosistemində peşəkar iş və yaradıcı layihələr üçün nəzərdə tutulan noutbuk ailəsidir. Foto emalı, proqramlaşdırma və video ilə işləyən istifadəçilər üçün bu modeldə əsas seçim meyarı prosessor və yaddaş konfiqurasiyasıdır.",
  2: "Dell XPS 15 böyük ekranlı, iş və şəxsi istifadəni bir araya gətirən noutbuk seriyasıdır. Sənədlər, yaradıcı layihələr və bir neçə proqramla paralel işləmək istəyənlər seçim zamanı ekran və qrafik konfiqurasiyasına diqqət yetirməlidirlər.",
  3: "HP Pavilion Desktop ev və ofisdə sabit iş masası qurmaq üçün masaüstü kompüter seçimidir. Ayrıca monitor, klaviatura və digər avadanlıqla iş mühitini ehtiyacınıza uyğun təşkil etmək mümkündür.",
  4: "Lenovo ThinkPad X1 işgüzar istifadə, yazı və mobil ofis ehtiyaclarına yönəlmiş noutbuk ailəsidir. Tez-tez səfər edən və uzun müddət sənədlərlə işləyən istifadəçilər üçün daşınma rahatlığı və klaviatura təcrübəsi ön plana çıxır.",
  5: "iPhone 16 Pro Apple-ın Pro seriyasına aid smartfondur. Kamera ilə yaradıcı işlər, gündəlik tətbiqlər və Apple cihazları arasında əlaqə bu modelin əsas istifadə istiqamətlərindəndir.",
  6: "Samsung Galaxy S25 Galaxy S seriyasının Android smartfonudur. Foto və video, gündəlik ünsiyyət və Samsung ekosistemində digər cihazlarla birlikdə istifadə üçün nəzərdən keçirilə bilər.",
  7: "Xiaomi 15 Xiaomi-nin yüksək səviyyəli smartfon ailəsinə daxildir. Foto çəkmək, mobil tətbiqlərlə işləmək və gündəlik multimedia istifadəsi üçün telefon axtaranlara yönəlmiş modeldir.",
  8: "Google Pixel 9 Google-ın Android smartfon ailəsinə aiddir. Google xidmətləri ilə sıx işləyən və telefon seçimində proqram təminatı ilə kamera təcrübəsini önə çəkən istifadəçilər üçün uyğun seçim istiqamətidir.",
  9: "iPad Air Apple ekosistemində oxu, dərs, yaradıcılıq və gündəlik iş üçün planşet ailəsidir. Qeyd aparmaq və məzmun hazırlamaq istəyənlər stilus və klaviatura uyğunluğunu konkret versiyaya görə yoxlamalıdırlar.",
  10: "Samsung Galaxy Tab S10 Galaxy Tab S planşet ailəsinə daxildir. Böyük ekranda məzmun izləmək, dərs materialları ilə işləmək və rəqəmsal qeydlər aparmaq bu seriyanın istifadə istiqamətlərindəndir.",
  11: "Lenovo Tab P12 oxu, multimedia və təhsil məqsədli istifadə üçün nəzərdən keçirilən planşetdir. Sənədləri geniş ekranda açmaq və işlə əyləncəni eyni cihazda birləşdirmək istəyənlər üçün seçimdir.",
  12: "Logitech MX Keys yazı və məhsuldarlığa yönəlmiş klaviatura seriyasıdır. Mətn, cədvəl və gündəlik ofis işi ilə məşğul olan istifadəçilər üçün düymələrin hissi və iş masasına uyğun ölçü vacib seçim meyarlarıdır.",
  13: "Razer BlackWidow V4 oyun və intensiv klaviatura istifadəsinə yönəlmiş mexaniki klaviatura ailəsidir. Seçim zamanı açar növü, düymələrin səsi və konkret versiyanın ölçüsü nəzərə alınmalıdır.",
  14: "Keychron K2 kompakt mexaniki klaviatura ailəsidir. İş masasında yerə qənaət etmək və yazı zamanı mexaniki düymə hissini seçmək istəyənlər üçün nəzərdən keçirilə bilər.",
  15: "Canon EOS R6 Canon-un güzgüsüz kamera ailəsinin modelidir. Foto və video layihələri üçün sistem seçən istifadəçilər obyektiv, çəkiliş istiqaməti və uyğun aksesuarları birlikdə dəyərləndirməlidirlər.",
  16: "Sony Alpha A7 IV Sony Alpha güzgüsüz kamera sisteminə daxildir. Fotoqrafiya ilə video işini birləşdirənlər üçün obyektiv seçimi və çəkiliş prosesinə uyğun avadanlıq əsas əhəmiyyət daşıyır.",
  17: "GoPro Hero 13 hərəkətdə və macəra çəkilişləri üçün action kamera ailəsinə aiddir. Səyahət, idman və gündəlik fəaliyyətləri qeydə almaq üçün quraşdırma aksesuarlarının uyğunluğu ayrıca yoxlanmalıdır.",
  18: "Apple Watch Series 10 iPhone ilə birlikdə istifadə üçün ağıllı saatdır. Bildirişlər, gündəlik fəaliyyət və şəxsi rutinləri izləmək bu modelin istifadə istiqamətlərindəndir.",
  19: "Samsung Galaxy Watch 7 Galaxy Watch ağıllı saat ailəsinə daxildir. Android və xüsusilə Samsung telefonları ilə istifadə imkanları konkret telefon və tətbiq uyğunluğuna görə yoxlanmalıdır.",
  20: "Garmin Fenix 8 idman və açıq hava fəaliyyətlərinə yönəlmiş saat ailəsidir. Məşq və səyahət üçün saat seçənlər modelin ölçüsünü, xəritə imkanlarını və istifadə edəcəkləri fəaliyyət rejimlərini nəzərə almalıdırlar.",
  21: "iPhone 16 Apple-ın gündəlik istifadə üçün smartfon modelidir. Ünsiyyət, foto, video və Apple ekosistemində tətbiqlərlə işləmək istəyənlər üçün seçimdir.",
  22: "Samsung Galaxy A55 Galaxy A seriyasına aid Android smartfondur. Gündəlik ünsiyyət, sosial şəbəkələr və multimedia istifadəsini bir cihazda toplamaq istəyənlər üçün nəzərdən keçirilə bilər.",
  23: "OnePlus 12 OnePlus smartfon ailəsinin yüksək səviyyəli modelidir. Mobil tətbiqlər, multimedia və foto istifadəsində cihazın yaddaş variantı ilə regional versiyası seçimə təsir edir.",
  24: "Honor Magic 6 Honor Magic smartfon ailəsinə daxildir. Şəxsi və iş ünsiyyəti, foto və mobil məzmun istifadəsi üçün telefon seçənlər konkret versiyanın xüsusiyyətlərini müqayisə etməlidirlər.",
  25: "iPad Pro 11 Apple-ın Pro planşet seriyasının 11 düymlük ailəsidir. Rəqəmsal yaradıcılıq və iş üçün seçilərkən nəsil, yaddaş və istifadə ediləcək aksesuarlarla uyğunluq dəqiqləşdirilməlidir.",
  26: "Xiaomi Pad 6 Android planşetidir. Dərs materialları, film, elektron kitab və gündəlik tətbiqlər üçün daha geniş ekran istəyən istifadəçilərə yönəlmiş seçimdir.",
  27: "Samsung Galaxy Tab A9 Galaxy Tab A planşet ailəsinə daxildir. Gündəlik oxu və multimedia istifadəsi üçün seçilərkən bağlantı və yaddaş versiyası nəzərə alınmalıdır.",
  28: "Huawei MatePad 11.5 Huawei planşet ailəsinin modelidir. Qeyd, oxu və yaradıcı işlər üçün seçərkən istifadə etdiyiniz tətbiqlərin cihazın proqram mühiti ilə uyğunluğunu yoxlamaq vacibdir.",
  29: "Asus ROG Strix G16 oyun və yüksək resurs tələb edən proqramlara yönəlmiş noutbuk ailəsidir. Konkret prosessor və videokart seçimi oynayacağınız oyunlara və iş proqramlarına uyğun edilməlidir.",
  30: "Apple MacBook Air 13 daşınma rahatlığını önə çəkən Apple noutbuk ailəsidir. Yazı, dərs və gündəlik iş üçün seçim zamanı çip nəsli və yaddaş tutumu nəzərə alınmalıdır.",
  31: "Apple iMac 24 ekran və kompüteri bir gövdədə birləşdirən masaüstü cihaz ailəsidir. Evdə və ofisdə səliqəli iş yeri qurmaq istəyənlər üçün ekranlı kompüter seçimidir.",
  32: "Acer Aspire 5 gündəlik iş və təhsil üçün noutbuk ailəsidir. Sənədlər, internet və dərs proqramları ilə işləyənlər konkret konfiqurasiyanı öz proqramlarının tələbləri ilə müqayisə etməlidirlər.",
  33: "Nikon Z6 III Nikon Z güzgüsüz kamera sisteminə daxildir. Foto və video layihələri üçün obyektiv parkı, çəkiliş üslubu və əlavə avadanlıq seçimi birlikdə dəyərləndirilməlidir.",
  34: "Fujifilm X-T5 Fujifilm X güzgüsüz kamera ailəsinin modelidir. Fotoqrafiya yönümlü istifadəçilər üçün idarəetmə təcrübəsi, obyektiv seçimi və çəkilən mövzular əsas seçim meyarlarıdır.",
  35: "DJI Osmo Pocket 3 əl ilə daşınan, sabitləşdirməyə yönəlmiş kamera ailəsinin modelidir. Gündəlik videolar və səyahət məzmunu hazırlayanlar mikrofon və aksesuar dəstinin tərkibini dəqiqləşdirməlidirlər.",
  36: "SteelSeries Apex Pro oyun üçün nəzərdə tutulan klaviatura ailəsidir. Oyun masasına uyğun versiya seçərkən ölçü, düymə düzülüşü və proqram vasitəsilə idarəetmə imkanları nəzərə alınmalıdır.",
  37: "Apple Magic Keyboard Apple cihazları üçün klaviatura ailəsidir. Bu ad altında fərqli versiyalar mövcud olduğundan konkret modelin Mac və ya iPad ilə uyğunluğu alışdan əvvəl dəqiqləşdirilməlidir.",
  38: "Keychron K6 kompakt mexaniki klaviatura ailəsinə daxildir. Az yer tutan iş masası və mexaniki yazı təcrübəsi istəyənlər düymə düzülüşü ilə açar variantını nəzərə almalıdırlar.",
  39: "Logitech Ergo K860 ergonomik yazı mövqeyinə yönəlmiş klaviaturadır. Uzun müddət yazan istifadəçilər üçün iş masasının hündürlüyü və rahat əl mövqeyi də klaviatura qədər əhəmiyyətlidir.",
  40: "Huawei Watch GT 4 gündəlik istifadə və fəaliyyət izləməsi üçün ağıllı saat ailəsidir. Korpus ölçüsü, qayış və telefonunuzla tətbiq uyğunluğu seçim zamanı nəzərə alınmalıdır.",
  41: "Apple Watch SE Apple-ın iPhone ilə istifadə üçün ağıllı saat ailəsidir. Gündəlik bildirişlər və fəaliyyət izləməsi istəyənlər saatın nəslini və telefonla uyğunluğunu dəqiqləşdirməlidirlər.",
  42: "Amazfit T-Rex 3 açıq hava və idman istifadəsinə yönəlmiş ağıllı saatdır. Fəaliyyət rejimləri, korpusun biləyə uyğunluğu və telefonla əlaqə imkanları seçim zamanı ön plana çıxır.",
};

const guides: Record<string, string[]> = {
  Telefon: [
    "Gündəlik istifadədə telefonu yalnız görünüşünə görə deyil, ünsiyyət, foto və tətbiq ehtiyaclarınıza görə seçmək daha məqsədəuyğundur. Tez-tez foto çəkirsinizsə kamera təcrübəsini, çoxlu fayl saxlayırsınızsa yaddaş tutumunu, iş üçün istifadə edirsinizsə tətbiqlərinizin uyğunluğunu müqayisə edin. Ekranın ölçüsü və cihazın əldə rahat tutulması da uzunmüddətli istifadə üçün əhəmiyyətlidir.",
    "Eyni modelin müxtəlif yaddaş, rəng və regional versiyaları ola bilər. Mobil şəbəkə, SIM və eSIM dəstəyi, qutunun tərkibi və uyğun şarj aksesuarı konkret variantdan asılı olaraq dəqiqləşdirilməlidir. Telefonu digər cihazlarınızla birlikdə istifadə edəcəksinizsə məlumat ötürülməsi və ekosistem uyğunluğunu da nəzərə alın.",
  ],
  Planşet: [
    "Planşet seçərkən istifadə məqsədini müəyyənləşdirmək vacibdir: elektron kitab oxumaq, film izləmək, dərs qeydləri aparmaq və ya yaradıcı iş görmək fərqli ehtiyaclar yaradır. Ekran ölçüsü daşınma rahatlığına, yaddaş tutumu isə saxlayacağınız materialların həcminə təsir edir. İş üçün seçirsinizsə istifadə etdiyiniz tətbiqlərin planşetdə işləməsini yoxlayın.",
    "Stilus, klaviatura və qoruyucu örtük hər versiya ilə eyni uyğunluğa malik olmaya bilər və ayrıca satıla bilər. Wi-Fi və mobil şəbəkəli variantlar arasında seçim istifadə edəcəyiniz məkandan asılıdır. Konkret cihazın nəsli, yaddaşı və aksesuar dəstini dəqiqləşdirmək planşeti ehtiyacınıza uyğun seçməyə kömək edir.",
  ],
  Kompüter: [
    "Kompüter seçimi işlədəcəyiniz proqramlardan başlamalıdır. Ofis sənədləri, proqramlaşdırma, qrafik işlər və oyunlar fərqli resurs tələb edir. Prosessor, operativ yaddaş, disk və qrafik sistem birlikdə qiymətləndirilməlidir. Hər model adı altında fərqli konfiqurasiyalar olduğundan yalnız seriyanın adına əsaslanaraq performans barədə qərar vermək düzgün deyil.",
    "Noutbukda daşınma rahatlığı, ekran və klaviatura, masaüstü kompüterdə isə monitor və əlavə avadanlıqla uyğunluq ön plana çıxır. İstifadə etdiyiniz proqramların əməliyyat sistemi tələblərini yoxlayın. Portlar, xarici ekran bağlantısı və gələcəkdə yaddaşın artırılması kimi imkanlar konkret variant üzrə dəqiqləşdirilməlidir.",
  ],
  Kamera: [
    "Kamera seçərkən nə çəkəcəyinizi müəyyənləşdirin: portret, səyahət, tədbir, idman və video çəkilişlərinin ehtiyacları fərqlidir. Dəyişən obyektivli sistemlərdə obyektiv seçimi görüntüyə kamera gövdəsi qədər təsir edə bilər. Action və kompakt videokameralarda isə daşınma rahatlığı və quraşdırma aksesuarları xüsusi əhəmiyyət daşıyır.",
    "Kamera gövdəsi və obyektivli dəst eyni məhsul adı ilə təqdim oluna bilər; buna görə dəstin tərkibini yoxlamaq vacibdir. Yaddaş kartı, əlavə batareya, mikrofon və ştativ ehtiyaclarını çəkiliş planınıza uyğun müəyyənləşdirin. Video formatları, əlaqə portları və aksesuar uyğunluğu konkret model və dəst üzrə dəqiqləşdirilməlidir.",
  ],
  Klaviatura: [
    "Klaviaturanın rahatlığı düymə düzülüşündən, ölçüsündən və yazı hissindən asılıdır. Uzun mətnlər yazanlar rahat əl mövqeyinə, oyun oynayanlar düymə reaksiyasına, cədvəllərlə işləyənlər isə rəqəm blokuna diqqət yetirə bilərlər. Kompakt modellər yerə qənaət edir, lakin bəzi düymələr əlavə kombinasiya ilə istifadə oluna bilər.",
    "Mexaniki açarların səsi və hissi variantlara görə dəyişir. Simli və simsiz bağlantı, əməliyyat sistemi ilə uyğunluq, düymələrin dili və əlavə proqram tələbləri konkret versiya üzrə yoxlanmalıdır. Alışdan əvvəl iş masanızın ölçüsünü və cihazı hansı kompüter və ya planşetlə istifadə edəcəyinizi nəzərə alın.",
  ],
  Saat: [
    "Ağıllı saat seçərkən telefonla uyğunluq ilk yoxlanmalı məqamdır. Bildirişlər, fəaliyyət izləməsi və tətbiq imkanları telefonun əməliyyat sistemi, saatın versiyası və regiona görə fərqlənə bilər. Saatın korpus ölçüsü və qayış rahatlığı gündəlik istifadə və məşq zamanı xüsusilə vacibdir.",
    "Batareyanın istifadə müddəti aktiv funksiyalardan və istifadə vərdişlərindən asılıdır. İdman və açıq hava üçün seçim edirsinizsə ehtiyacınız olan fəaliyyət rejimlərini və qorunma şərtlərini yoxlayın. Sağlamlıq göstəriciləri tibbi diaqnozu əvəz etmir; konkret ölçmə imkanları və məhdudiyyətlər istehsalçının təlimatına əsasən qiymətləndirilməlidir.",
  ],
};

export function findProduct(id: string) {
  return products.find((product) => String(product.id) === id);
}

export function productDescription(product: Product, uiLang: Lang = "az"): string[] {
  const lang = contentLang(uiLang);
  const index = ["Telefon", "Planşet", "Kompüter", "Kamera", "Klaviatura", "Saat"].indexOf(product.category);
  const label = productCategoryLabels[lang][index] ?? product.category;
  const localizedIntro = {
    az: product.description ?? (typeof product.id === "number" ? introductions[product.id] : undefined) ?? `${product.name} ${label} kateqoriyasında təqdim olunur.`,
    en: product.description ?? `${product.name} is a ${label} in our catalog. Consider this model in relation to your daily tasks, existing devices and intended projects. The exact generation, configuration and package should be confirmed before purchase.`,
    ru: product.description ?? `${product.name} — ${label} в нашем каталоге. Оценивайте эту модель с учётом повседневных задач, имеющихся устройств и будущих проектов. Точное поколение, конфигурацию и комплект следует уточнить до покупки.`,
    tr: product.description ?? `${product.name}, kataloğumuzdaki ${label} seçeneklerinden biridir. Bu modeli günlük işleriniz, mevcut cihazlarınız ve planladığınız projelerle birlikte değerlendirin. Satın almadan önce nesli, yapılandırmayı ve kutu içeriğini doğrulayın.`,
  }[lang];
  const modelNote = typeof product.id === "number" ? productNotes[product.id] : undefined;
  const modelReading = {
    az: modelNote ?? `${product.name} üçün bu təsvir satışdakı konkret məhsula əsasən əlavə olunub. İstifadə məqsədinizi, mövcud cihazlarınızla uyğunluğu və lazım olan aksesuarları bu model üzrə ayrıca qiymətləndirin.`,
    en: `${product.name} has its own model-specific guidance in this section. Assess your intended use, compatibility with your existing devices and any accessories you may need for this particular model.`,
    ru: `Для ${product.name} в этом разделе приведены отдельные рекомендации по модели. Оцените intended use, совместимость с имеющимися устройствами и необходимые аксессуары именно для этой модели.`,
    tr: `${product.name} için bu bölümde modele özel bilgiler sunulur. Kullanım amacınızı, mevcut cihazlarınızla uyumluluğu ve bu model için gerekebilecek aksesuarları ayrıca değerlendirin.`,
  }[lang];
  return [
    localizedIntro,
    modelReading,
    ...(lang === "az" ? guides[product.category] ?? [] : []),
    ...productReading[lang],
  ];
}
