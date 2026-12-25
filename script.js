// 1. İÇERİK HAVUZU (10 ruh hali, 40 film, 40 müzik YouTube ID'li, 40 kitap görselli, 30 motto)
const veriler = {
    mutlu: {
        film: [
            { ad: "Neşeli Günler", sure: "1 saat 35 dk", resim: "gorseller/neseli-gunler.jpg", aciklama: "Sıcacık aile ortamı ve tatlı çekişmeleriyle yüzünü güldürecek bir Yeşilçam klasiği." },
            { ad: "Düğün Dernek", sure: "1 saat 46 dk", resim: "gorseller/dugun-dernek.jpg", aciklama: "Bir köy düğünü etrafında gelişen olaylarla kahkaha garantili keyifli bir komedi." },
            { ad: "The Secret Life of Walter Mitty", sure: "1 saat 54 dk", resim: "gorseller/the-secret-life-of-walter-mitty.jpg", aciklama: "Hayallerinin peşinden giden bir adamın neşeli ve ilham verici yolculuğu." },
            { ad: "Amélie", sure: "2 saat 2 dk", resim: "gorseller/amelie.jpg", aciklama: "Paris'te küçük iyiliklerle çevresindekileri mutlu etmeye çalışan genç bir kadının sıcacık hikâyesi." }
        ],
        muzik: [
            { ad: "Where Have You Been", sanatci: "Rihanna", youtubeId: "HBxt_v0WF6Y", aciklama: "Enerjini anında yükseltecek hareketli ve coşkulu bir pop şarkısı." },
            { ad: "We Are The People", sanatci: "Empire of the Sun", youtubeId: "hN5X4kGhAtU", aciklama: "Keyfini katlayacak, ferah ve umut dolu bir melodi." },
            { ad: "Tastamam", sanatci: "Can Bonomo", youtubeId: "ajrHPRLzLJ4", aciklama: "Keyifli sözleri ve sıcak ritmiyle modunu yükseltecek bir parça." },
            { ad: "Adımı Kalbine Yaz", sanatci: "Tarkan", youtubeId: "bdoqdoLSZCM", aciklama: "Neşeli ve ritmik havasıyla yüzünü güldürecek bir parça." }
        ],
        kitap: [
            { ad: "Şimdiki Çocuklar Harika - Aziz Nesin", sayfa: "176 sayfa", resim: "gorseller/simdiki-cocuklar-harika.jpg", aciklama: "Çocukların gözünden yetişkin dünyasına eğlenceli ve neşeli bir bakış." },
            { ad: "Gülüşün Yeter - İpek Ongun", sayfa: "240 sayfa", resim: "gorseller/gulusun-yeter.jpg", aciklama: "Keyfini katlayacak, akıcı ve pozitif enerjili bir gençlik romanı." },
            { ad: "Simyacı - Paulo Coelho", sayfa: "184 sayfa", resim: "gorseller/simyaci.jpg", aciklama: "Kendi kişisel efsanesinin peşine düşen Santiago'nun umut dolu öyküsü." },
            { ad: "Küçük Kadınlar - Louisa May Alcott", sayfa: "448 sayfa", resim: "gorseller/kucuk-kadinlar.jpg", aciklama: "Sıcak kardeşlik bağları ve neşeli günlük anlarla içini ısıtan bir klasik." }
        ],
        mottolar: [
            "Mutluluk bir varış noktası değil, yürürken keyif almayı bilmektir.",
            "Bugün yüzündeki gülümseme, etrafındaki en güzel ışık.",
            "Güzel anları biriktir; neşen çoğaldıkça dünya da güzelleşir."
        ]
    },
    uzgun: {
        film: [
            { ad: "Babam ve Oğlum", sure: "1 saat 52 dk", resim: "gorseller/babam-ve-oglum.jpg", aciklama: "Aile bağlarını ve özlemi derinden hissettiren unutulmaz bir Türk dramı." },
            { ad: "Selvi Boylum Al Yazmalım", sure: "1 saat 30 dk", resim: "gorseller/selvi-boylum-al-yazmalim.jpg", aciklama: "Sevginin ve emeğin anlamını sorgulatan zamansız bir klasik." },
            { ad: "Inside Out (Ters Yüz)", sure: "1 saat 35 dk", resim: "gorseller/inside-out.jpg", aciklama: "Üzüntünün de hayatımızda neden gerekli ve iyileştirici olduğunu anlatan harika bir animasyon." },
            { ad: "Forrest Gump", sure: "2 saat 22 dk", resim: "gorseller/forrest-gump.jpg", aciklama: "Duygusal ama aynı zamanda umut dolu unutulmaz bir hayat hikâyesi." }
        ],
        muzik: [
            { ad: "Shape of My Heart", sanatci: "Sting", youtubeId: "NlwIDxCjL-8", aciklama: "Duygusal melodisiyle düşüncelere daldıran klasik bir parça." },
            { ad: "Another Love", sanatci: "Tom Odell", youtubeId: "MwpMEbgC7DA", aciklama: "İçini dökmene ve duygularını serbest bırakmana eşlik edecek dokunaklı bir şarkı." },
            { ad: "Düşünürüm", sanatci: "Kalben", youtubeId: "oDMVwiJZ5U4", aciklama: "Sakin ve hüzünlü sözleriyle eşlik eden içten bir parça." },
            { ad: "Sen Ağlama", sanatci: "Badem", youtubeId: "YyFIKj6yH5Q", aciklama: "Kalbine dokunup duygularına tercüman olacak zamansız bir eser." }
        ],
        kitap: [
            { ad: "Kürk Mantolu Madonna - Sabahattin Ali", sayfa: "160 sayfa", resim: "gorseller/kurk-mantolu-madonna.jpg", aciklama: "Hüzünlü ve derinlikli anlatımıyla duygularına eşlik edecek bir başyapıt." },
            { ad: "Huzur - Ahmet Hamdi Tanpınar", sayfa: "448 sayfa", resim: "gorseller/huzur.jpg", aciklama: "İçsel arayışları ve melankoliyi zarif bir dille anlatan klasik bir roman." },
            { ad: "Küçük Prens - Antoine de Saint-Exupéry", sayfa: "112 sayfa", resim: "gorseller/kucuk-prens.jpg", aciklama: "Kalbine dokunacak ve hayata farklı bakmanı sağlayacak zamansız bir eser." },
            { ad: "Şeker Portakalı - José Mauro de Vasconcelos", sayfa: "184 sayfa", resim: "gorseller/seker-portakali.jpg", aciklama: "Duygularını derinden hissedeceğin, içten bir çocukluk öyküsü." }
        ],
        mottolar: [
            "En karanlık bulutların arkasında bile güneş hep oradadır; bugün geçecek.",
            "Hissettiğin hüzün zayıflık değil, kalbinin derinliğinin işaretidir.",
            "Bazen iyileşmenin ilk adımı, duygularına sadece izin vermektir."
        ]
    },
    stresli: {
        film: [
            { ad: "Aile Arasında", sure: "2 saat 4 dk", resim: "gorseller/aile-arasinda.jpg", aciklama: "Komik olayları ve sıcak atmosferiyle tüm gerginliğini unutturacak bir komedi." },
            { ad: "Hababam Sınıfı", sure: "1 saat 27 dk", resim: "gorseller/hababam-sinifi.jpg", aciklama: "Kafanı dağıtmak istediğinde her zaman yüzünü güldürecek efsanevi bir klasik." },
            { ad: "Chef (Şef)", sure: "1 saat 54 dk", resim: "gorseller/chef.jpg", aciklama: "Kafa dağıtmalık, bol lezzetli ve hiç gerilim içermeyen keyifli bir yol filmi." },
            { ad: "Paddington 2", sure: "1 saat 44 dk", resim: "gorseller/paddington-2.jpg", aciklama: "Sıcacık atmosferiyle tüm gerginliğini unutturacak bir yapım." }
        ],
        muzik: [
            { ad: "Diamonds", sanatci: "Rihanna", youtubeId: "0-p5EbAsxUM", aciklama: "Güçlü vokali ve ritmiyle kafanı dağıtıp nefes aldıracak bir şarkı." },
            { ad: "Now And Then", sanatci: "The Beatles", youtubeId: "AW55J2zE3N4", aciklama: "Yumuşak ve dingin akışıyla gerginliğini hafifleten bir melodi." },
            { ad: "Dibine Kadar", sanatci: "Duman", youtubeId: "4ZPuGxdDf_4", aciklama: "Stresini dışarı atıp biraz olsun rahatlamana yardımcı olacak enerjik bir parça." },
            { ad: "Kupa Kızı ve Sinek Valesi", sanatci: "Teoman", youtubeId: "yOfrJ_Jnqyw", aciklama: "Ritmi ve sözleriyle kafanı bambaşka bir yere taşıyacak klasik bir şarkı." }
        ],
        kitap: [
            { ad: "Saatleri Ayarlama Enstitüsü - Ahmet Hamdi Tanpınar", sayfa: "382 sayfa", resim: "gorseller/saatleri-ayarlama-enstitusu.jpg", aciklama: "Zekice mizahıyla günlük stresin dışına çıkmanı sağlayacak eşsiz bir roman." },
            { ad: "Aşk-ı Memnu - Halit Ziya Uşaklıgil", sayfa: "432 sayfa", resim: "gorseller/ask-i-memnu.jpg", aciklama: "Sürükleyici atmosferiyle kafanı kendi sorunlarından uzaklaştıracak bir klasik." },
            { ad: "Siddhartha - Hermann Hesse", sayfa: "152 sayfa", resim: "gorseller/siddhartha.jpg", aciklama: "Zihnini dinginleştirecek, sade ve akıcı bir arayış hikâyesi." },
            { ad: "Otostopçunun Galaksi Rehberi - Douglas Adams", sayfa: "224 sayfa", resim: "gorseller/otostopcunun-galaksi-rehberi.jpg", aciklama: "Absürt ve eğlenceli diliyle gerginliği anında dağıtan bir bilimkurgu komedisi." }
        ],
        mottolar: [
            "Her şeyi aynı anda çözmek zorunda değilsin; derin bir nefes al ve sadece bir sonraki adıma odaklan.",
            "Zihnindeki gürültüyü bir kenara bırak, bugün sadece elinden gelen kadarını yap.",
            "Bir dakikalık derin bir nefes, saatlerce süren gerginlikten daha güçlüdür."
        ]
    },
    yorgun: {
        film: [
            { ad: "Tosun Paşa", sure: "1 saat 30 dk", resim: "gorseller/tosun-pasa.jpg", aciklama: "Zihnini hiç yormayan, rahatlatıcı ve nostaljik bir komedi klasiği." },
            { ad: "Eyvah Eyvah", sure: "1 saat 44 dk", resim: "gorseller/eyvah-eyvah.jpg", aciklama: "Sıcak Ege atmosferi ve hafif hikâyesiyle dinlendirici bir film." },
            { ad: "My Neighbor Totoro (Komşum Totoro)", sure: "1 saat 26 dk", resim: "gorseller/my-neighbor-totoro.jpg", aciklama: "Zihnini hiç yormayan, doğanın içinde geçen huzurlu bir anime." },
            { ad: "The Terminal", sure: "2 saat 8 dk", resim: "gorseller/the-terminal.jpg", aciklama: "Sıcacık ve yormayan, keyifle izleyeceğin tatlı bir hikâye." }
        ],
        muzik: [
            { ad: "Beanie", sanatci: "Chezile", youtubeId: "YgF8wutC5PI", aciklama: "Yumuşak ve yormayan tınısıyla dinlenmene eşlik edecek sakin bir şarkı." },
            { ad: "And I Love Her", sanatci: "The Beatles", youtubeId: "C2VnxwDnBhQ", aciklama: "Hafif gitar melodisiyle zihnini yavaşlatan zamansız bir klasik." },
            { ad: "Yan Benimle", sanatci: "Sıla", youtubeId: "kXBunIe_PSw", aciklama: "Gözlerini kapatıp dinlenirken iyi gelecek içten bir parça." },
            { ad: "Sigara", sanatci: "Müslüm Gürses", youtubeId: "TXtgqM73nYA", aciklama: "Yorgun anlarda arka planda akıp giden dingin ve duygusal bir şarkı." }
        ],
        kitap: [
            { ad: "Kuyucaklı Yusuf - Sabahattin Ali", sayfa: "222 sayfa", resim: "gorseller/kuyucakli-yusuf.jpg", aciklama: "Sade, akıcı ve doğayla iç içe anlatımıyla yormadan okunan bir roman." },
            { ad: "Çalıkuşu - Reşat Nuri Güntekin", sayfa: "408 sayfa", resim: "gorseller/calikusu.jpg", aciklama: "Sıcak ve samimi üslubuyla dinlenirken eşlik edecek klasik bir eser." },
            { ad: "Martı Jonathan Livingston - Richard Bach", sayfa: "128 sayfa", resim: "gorseller/marti-jonathan-livingston.jpg", aciklama: "Kısa, akıcı ve zihnini yormadan okuyabileceğin ince bir kitap." },
            { ad: "Yaşlı Adam ve Deniz - Ernest Hemingway", sayfa: "128 sayfa", resim: "gorseller/yasli-adam-ve-deniz.jpg", aciklama: "Az ve öz cümleleriyle yorgun zihni yormayan güçlü bir hikâye." }
        ],
        mottolar: [
            "Dinlenmek tembellik değildir; devam edebilmek için durup nefes almalısın.",
            "Bugün yavaşlamak kendine verebileceğin en güzel hediyedir.",
            "Yorgun omuzlarına yüklediklerini biraz indir, yarın yeniden bakarsın."
        ]
    },
    ofkeli: {
        film: [
            { ad: "Eşkıya", sure: "2 saat 8 dk", resim: "gorseller/eskiya.jpg", aciklama: "Güçlü oyunculukları ve yüksek gerilimiyle dikkatini tamamen içine çekecek bir film." },
            { ad: "Kabadayı", sure: "2 saat 20 dk", resim: "gorseller/kabadayi.jpg", aciklama: "Adalet duygusu ve temposuyla içindeki enerjiyi boşaltmanı sağlayacak bir yapım." },
            { ad: "Whiplash", sure: "1 saat 46 dk", resim: "gorseller/whiplash.jpg", aciklama: "Yüksek temposuyla içindeki enerjiyi dışarı atmanı sağlayacak sürükleyici bir film." },
            { ad: "Rocky", sure: "2 saat", resim: "gorseller/rocky.jpg", aciklama: "Öfkeni azme ve kararlılığa dönüştüren efsanevi bir spor dramı." }
        ],
        muzik: [
            { ad: "Lose Yourself", sanatci: "Eminem", youtubeId: "xFYQQPAOz7Y", aciklama: "İçindeki öfkeyi odağa ve kararlılığa çevirecek güçlü bir parça." },
            { ad: "Still D.R.E.", sanatci: "Dr. Dre", youtubeId: "mY--4-vzY6E", aciklama: "Sert ritmiyle biriken gerilimi boşaltmanı sağlayacak efsanevi bir klasik." },
            { ad: "Oyunbozan", sanatci: "Mor ve Ötesi", youtubeId: "uQziTZhkmDI", aciklama: "Öfkeni dışarı atıp biraz olsun ferahlamana yardımcı olacak rock parçası." },
            { ad: "Dum Taka Dum", sanatci: "Sansar Salvo", youtubeId: "T_VB_HjibHA", aciklama: "Yüksek enerjisi ve ritmiyle kafanı dağıtacak tempolu bir şarkı." }
        ],
        kitap: [
            { ad: "İnce Memed - Yaşar Kemal", sayfa: "436 sayfa", resim: "gorseller/ince-memed.jpg", aciklama: "Haksızlığa karşı direnişin anlatıldığı soluksuz okunan bir destan." },
            { ad: "Tutunamayanlar - Oğuz Atay", sayfa: "724 sayfa", resim: "gorseller/tutunamayanlar.jpg", aciklama: "Topluma ve kalıplara karşı keskin bir eleştiri sunan derinlikli bir roman." },
            { ad: "Dönüşüm - Franz Kafka", sayfa: "88 sayfa", resim: "gorseller/donusum.jpg", aciklama: "Kısa ama çarpıcı anlatımıyla dikkatini tamamen çekecek bir klasik." },
            { ad: "Monte Cristo Kontu - Alexandre Dumas", sayfa: "688 sayfa", resim: "gorseller/monte-cristo-kontu.jpg", aciklama: "Sabır ve adalet duygusuyla sürükleyen efsanevi bir intikam hikâyesi." }
        ],
        mottolar: [
            "Öfken geçici bir fırtınadır; geçmesini beklemeden karar verme.",
            "Sakin kalabilmek, içindeki en büyük güçtür.",
            "Kızgınlığını sözlere değil, seni geliştirecek bir enerjiye dönüştür."
        ]
    },
    karisik: {
        film: [
            { ad: "Kış Uykusu", sure: "3 saat 16 dk", resim: "gorseller/kis-uykusu.jpg", aciklama: "İnsan ilişkileri ve içsel çelişkiler üzerine düşündüren güçlü bir yapım." },
            { ad: "Anlat İstanbul", sure: "1 saat 36 dk", resim: "gorseller/anlat-istanbul.jpg", aciklama: "Farklı hayatların kesiştiği, düşündürücü ve sürükleyici bir film." },
            { ad: "Soul (Ruh)", sure: "1 saat 40 dk", resim: "gorseller/soul.jpg", aciklama: "Hayatın anlamı ve tutkular üzerine düşündüren sıcacık bir animasyon." },
            { ad: "Before Sunrise", sure: "1 saat 41 dk", resim: "gorseller/before-sunrise.jpg", aciklama: "İki insanın sohbetleri eşliğinde kendini ve hayatı sorgulatan bir film." }
        ],
        muzik: [
            { ad: "Sweater Weather", sanatci: "The Neighbourhood", youtubeId: "GCdwKhTtNNw", aciklama: "Kafandaki dağınıklığa eşlik eden, atmosferik ve rahatlatıcı bir şarkı." },
            { ad: "Impossible", sanatci: "James Arthur", youtubeId: "mzAwKKRGXSk", aciklama: "Karmaşık duygular içinde güç bulmanı sağlayacak dokunaklı bir parça." },
            { ad: "Acısa da Öldürmez", sanatci: "Sıla", youtubeId: "ibh5KJXtRgg", aciklama: "Zor ve kararsız anlarda sana eşlik edecek güçlü bir şarkı." },
            { ad: "Son Arzum", sanatci: "Nilüfer", youtubeId: "gwtiHjOixDQ", aciklama: "Duygusal derinliğiyle düşüncelerini toparlamana yardımcı olacak bir klasik." }
        ],
        kitap: [
            { ad: "Tehlikeli Oyunlar - Oğuz Atay", sayfa: "479 sayfa", resim: "gorseller/tehlikeli-oyunlar.jpg", aciklama: "Kafanın içindeki sorulara ve çelişkilere ayna tutan etkileyici bir roman." },
            { ad: "Aylak Adam - Yusuf Atılgan", sayfa: "192 sayfa", resim: "gorseller/aylak-adam.jpg", aciklama: "Modern insanın kararsızlıklarını ve arayışını sade bir dille anlatır." },
            { ad: "Gece Yarısı Kütüphanesi - Matt Haig", sayfa: "296 sayfa", resim: "gorseller/gece-yarisi-kutuphanesi.jpg", aciklama: "Farklı seçimlerin hayatı nasıl değiştireceğini anlatan sürükleyici bir roman." },
            { ad: "Satranç - Stefan Zweig", sayfa: "88 sayfa", resim: "gorseller/satranc.jpg", aciklama: "Zihni toparlayıp tek bir noktaya odaklanmanı sağlayacak kısa bir klasik." }
        ],
        mottolar: [
            "Bazen yolunu bulmak için önce biraz kaybolmak gerekir; zamanla her şey netleşir.",
            "Cevapları hemen bulmak zorunda değilsin; soruları biraz demlenmeye bırak.",
            "Düğümler aceleyle değil, sabırla çözülür."
        ]
    },
    sakin: {
        film: [
            { ad: "Süt Kardeşler", sure: "1 saat 20 dk", resim: "gorseller/sut-kardesler.jpg", aciklama: "Hafif ve nostaljik havasıyla sakin bir akşam için ideal bir klasik." },
            { ad: "Kelebeğin Rüyası", sure: "2 saat 18 dk", resim: "gorseller/kelebegin-ruyasi.jpg", aciklama: "Şiirsel anlatımı ve görsel dinginliğiyle huzur veren bir film." },
            { ad: "Kiki's Delivery Service", sure: "1 saat 43 dk", resim: "gorseller/kikis-delivery-service.jpg", aciklama: "Huzurlu atmosferi ve tatlı çizimleriyle keyfini bozmayacak bir film." },
            { ad: "Little Women (Küçük Kadınlar)", sure: "2 saat 15 dk", resim: "gorseller/little-women.jpg", aciklama: "Sıcak aile bağları ve sakin akışıyla huzur veren bir dönem filmi." }
        ],
        muzik: [
            { ad: "Until I Found You", sanatci: "Stephen Sanchez", youtubeId: "GxldQ9eX2wo", aciklama: "Sıcak ve nostaljik melodisiyle dingin anlarına çok yakışacak bir parça." },
            { ad: "Here Comes The Sun", sanatci: "The Beatles", youtubeId: "xUNqsfFUwhY", aciklama: "Güneşli ve ferah havasıyla içini ısıtan zamansız bir klasik." },
            { ad: "Sakinleştim", sanatci: "Pinhani", youtubeId: "yeUQ9mjVp4k", aciklama: "Adı gibi zihnini ve kalbini yumuşatacak huzurlu bir şarkı." },
            { ad: "Seni Her Gördüğümde", sanatci: "Erkin Koray", youtubeId: "Kpmw63lsbSg", aciklama: "Keyifli ve hafif ritmiyle gününü güzelleştirecek bir parça." }
        ],
        kitap: [
            { ad: "Semaver - Sait Faik Abasıyanık", sayfa: "128 sayfa", resim: "gorseller/semaver.jpg", aciklama: "İstanbul'un sakin köşelerini ve sıradan insanları huzurla anlatan öyküler." },
            { ad: "Eylül - Mehmet Rauf", sayfa: "288 sayfa", resim: "gorseller/eylul.jpg", aciklama: "Yavaş ve duygusal akışıyla dingin bir okuma deneyimi sunan klasik." },
            { ad: "Bilinmeyen Bir Kadının Mektubu - Stefan Zweig", sayfa: "68 sayfa", resim: "gorseller/bilinmeyen-bir-kadinin-mektubu.jpg", aciklama: "Bir oturuşta keyifle okunan, etkileyici bir klasik." },
            { ad: "Büyük Umutlar - Charles Dickens", sayfa: "544 sayfa", resim: "gorseller/buyuk-umutlar.jpg", aciklama: "Sıcak ve akıcı anlatımıyla sakin akşamların keyifli eşlikçisi." }
        ],
        mottolar: [
            "Bu dingin anın tadını çıkar; huzur her zaman içindedir.",
            "Sadelik ve sessizlik, zihnin en güzel limanıdır.",
            "Anın içinde kalmak, hayatın en keyifli ritmidir."
        ]
    },
    tukenmis: {
        film: [
            { ad: "Mucize", sure: "2 saat 16 dk", resim: "gorseller/mucize.jpg", aciklama: "Umut ve dayanışmayı hatırlatarak içini yeniden ısıtacak bir hikâye." },
            { ad: "Uçurtmayı Vurmasınlar", sure: "1 saat 25 dk", resim: "gorseller/ucurtmayi-vurmasinlar.jpg", aciklama: "Zor koşullarda bile sevginin ve umudun canlı kaldığını gösteren dokunaklı bir klasik." },
            { ad: "The Pursuit of Happyness (Umudunu Kaybetme)", sure: "1 saat 57 dk", resim: "gorseller/the-pursuit-of-happyness.jpg", aciklama: "En zor anlarda bile vazgeçmemenin gücünü gösteren gerçek bir hikâye." },
            { ad: "Eat Pray Love", sure: "2 saat 20 dk", resim: "gorseller/eat-pray-love.jpg", aciklama: "Her şeyden uzaklaşıp kendini yeniden keşfetme yolculuğu." }
        ],
        muzik: [
            { ad: "Stan", sanatci: "Eminem ft. Dido", youtubeId: "7u1Jj6aRIec", aciklama: "Derin ve hikâyeli yapısıyla duygularına eşlik eden güçlü bir parça." },
            { ad: "505", sanatci: "Arctic Monkeys", youtubeId: "MrmPDUvKyLs", aciklama: "Tükenmiş hissettiğin anlarda kendini bırakabileceğin etkileyici bir melodi." },
            { ad: "Yalancı Bahar", sanatci: "Aşkın Nur Yengi", youtubeId: "1Hxma3hy51A", aciklama: "İçindeki yorgunluğa ve kırgınlığa tercüman olacak içten bir şarkı." },
            { ad: "Bak", sanatci: "Pilli Bebek", youtubeId: "4MrAEYKepug", aciklama: "Sade ve duygusal havasıyla dinlenirken eşlik edecek bir parça." }
        ],
        kitap: [
            { ad: "Sinekli Bakkal - Halide Edib Adıvar", sayfa: "416 sayfa", resim: "gorseller/sinekli-bakkal.jpg", aciklama: "Zorluklara rağmen ayakta duran güçlü karakterlerle ilham veren bir roman." },
            { ad: "Dokuzuncu Hariciye Koğuşu - Peyami Safa", sayfa: "112 sayfa", resim: "gorseller/dokuzuncu-hariciye-kogusu.jpg", aciklama: "İnsan direncini ve içsel mücadeleyi derinlemesine hissettiren bir klasik." },
            { ad: "İnsanın Anlam Arayışı - Viktor Frankl", sayfa: "168 sayfa", resim: "gorseller/insanin-anlam-arayisi.jpg", aciklama: "Zorluklara rağmen tutunacak bir anlam bulmanın gücünü anlatan eser." },
            { ad: "Fareler ve İnsanlar - John Steinbeck", sayfa: "128 sayfa", resim: "gorseller/fareler-ve-insanlar.jpg", aciklama: "Yorgun hayatların içindeki saf dostluğu ve umudu anlatan unutulmaz bir kitap." }
        ],
        mottolar: [
            "Bugün sadece elinden geleni yaptın ve bu fazlasıyla yeterli.",
            "Şarjın azaldığında kendine kızma; sadece biraz dinlenmeye ihtiyacın var.",
            "Bazen durup hiçbir şey yapmamak da ileriye atılmış bir adımdır."
        ]
    },
    motivasyonsuz: {
        film: [
            { ad: "Naim: Cep Herkülü", sure: "2 saat 21 dk", resim: "gorseller/naim-cep-herkulu.jpg", aciklama: "Azim ve çalışmanın neler başarabileceğini gösteren ilham verici bir gerçek hikâye." },
            { ad: "Ayla", sure: "2 saat 5 dk", resim: "gorseller/ayla.jpg", aciklama: "İnanç ve kararlılığın insanı nasıl ayakta tuttuğunu hatırlatan güçlü bir yapım." },
            { ad: "Good Will Hunting (Can Dostum)", sure: "2 saat 6 dk", resim: "gorseller/good-will-hunting.jpg", aciklama: "Kendi potansiyelini keşfetmek isteyenler için ilham verici bir başyapıt." },
            { ad: "The Social Network", sure: "2 saat", resim: "gorseller/the-social-network.jpg", aciklama: "Üretme ve çalışma isteğini hemen ateşleyecek tempolu bir hikâye." }
        ],
        muzik: [
            { ad: "Sing for the Moment", sanatci: "Eminem", youtubeId: "D4hAVemuQXY", aciklama: "İçindeki ateşi yeniden yakacak güçlü ve ilham verici bir şarkı." },
            { ad: "Unstoppable", sanatci: "Sia", youtubeId: "jJvDnYdD8JQ", aciklama: "Kendine olan inancını tazeleyip seni harekete geçirecek enerjik bir parça." },
            { ad: "Cambaz", sanatci: "Mor ve Ötesi", youtubeId: "Lw4unI3tVNQ", aciklama: "Tempolu ritmiyle üzerinden ataleti atmanı sağlayacak bir klasik." },
            { ad: "Dönence", sanatci: "Barış Manço", youtubeId: "aRsi3SHma6c", aciklama: "Derin ve etkileyici atmosferiyle yeniden odaklanmana yardımcı olacak bir eser." }
        ],
        kitap: [
            { ad: "Yaban - Yakup Kadri Karaosmanoğlu", sayfa: "216 sayfa", resim: "gorseller/yaban.jpg", aciklama: "Güçlü gözlemleri ve çarpıcı anlatımıyla seni hemen içine çekecek bir roman." },
            { ad: "Ateşten Gömlek - Halide Edib Adıvar", sayfa: "240 sayfa", resim: "gorseller/atesten-gomlek.jpg", aciklama: "Mücadele ruhunu ve kararlılığı canlandıran güçlü bir Türk edebiyatı klasiği." },
            { ad: "Martin Eden - Jack London", sayfa: "520 sayfa", resim: "gorseller/martin-eden.jpg", aciklama: "Kendi kendini yetiştirme ve başarma tutkusunu anlatan sürükleyici bir başyapıt." },
            { ad: "Suç ve Ceza - Fyodor Dostoyevski", sayfa: "688 sayfa", resim: "gorseller/suc-ve-ceza.jpg", aciklama: "Yüksek temposu ve psikolojik derinliğiyle odaklanmanı yeniden sağlayacak bir klasik." }
        ],
        mottolar: [
            "Başlamak için motivasyonu bekleme; sen başladığında motivasyon arkandan gelir.",
            "Sadece 5 dakika ayırarak başla; gerisi kendiliğinden akacaktır.",
            "Küçük ama düzenli adımlar, en büyük hayallerin tek sırrıdır."
        ]
    },
    endiseli: {
        film: [
            { ad: "Güle Güle", sure: "1 saat 45 dk", resim: "gorseller/gule-gule.jpg", aciklama: "Hayata ve dostluğa umutla bakmanı sağlayacak sıcak bir film." },
            { ad: "Bizim Aile", sure: "1 saat 32 dk", resim: "gorseller/bizim-aile.jpg", aciklama: "Birlikte olunca her zorluğun aşılabileceğini hatırlatan huzurlu bir Yeşilçam klasiği." },
            { ad: "Up (Yukarı Bak)", sure: "1 saat 36 dk", resim: "gorseller/up.jpg", aciklama: "Bilinmeyene adım atmanın düşündüğün kadar korkutucu olmadığını hatırlatan sıcak bir film." },
            { ad: "The Intern (Stajyer)", sure: "2 saat 1 dk", resim: "gorseller/the-intern.jpg", aciklama: "Her şeyin yoluna gireceği hissini veren pozitif ve rahatlatıcı bir yapım." }
        ],
        muzik: [
            { ad: "Lost on You", sanatci: "LP", youtubeId: "hn3wJ1_1Zsg", aciklama: "İçindeki karmaşık düşüncelere eşlik edip seni rahatlatacak güçlü bir şarkı." },
            { ad: "No One Noticed", sanatci: "The Marías", youtubeId: "cSlTR0ZVjGI", aciklama: "Yumuşak ve sakin atmosferiyle kaygını hafifleten bir melodi." },
            { ad: "Yara", sanatci: "Kalben", youtubeId: "-Tj828PqZE0", aciklama: "Hissettiklerini anlamlandırıp nefes almana yardımcı olacak duygusal bir parça." },
            { ad: "Tutamıyorum Zamanı", sanatci: "Müslüm Gürses", youtubeId: "FLR7Fs4Sw0M", aciklama: "Sakinleşip anın içinde kalmana eşlik edecek zamansız bir şarkı." }
        ],
        kitap: [
            { ad: "Vurun Kahpeye - Halide Edib Adıvar", sayfa: "240 sayfa", resim: "gorseller/vurun-kahpeye.jpg", aciklama: "İdealizmi ve inancı hatırlatan sürükleyici bir roman." },
            { ad: "İçimizdeki Şeytan - Sabahattin Ali", sayfa: "268 sayfa", resim: "gorseller/icimizdeki-seytan.jpg", aciklama: "İnsanın kendi korkularını ve kararsızlıklarını tanıyıp anlamasına yardımcı olur." },
            { ad: "Gurur ve Önyargı - Jane Austen", sayfa: "424 sayfa", resim: "gorseller/gurur-ve-onyargi.jpg", aciklama: "Zekice diyalogları ve mutlu sonuyla kaygılarını hafifleten keyifli bir klasik." },
            { ad: "Dorian Gray'in Portresi - Oscar Wilde", sayfa: "256 sayfa", resim: "gorseller/dorian-grayin-portresi.jpg", aciklama: "Sürükleyici diliyle dikkatini geleceğe dair endişelerden uzaklaştıracak bir eser." }
        ],
        mottolar: [
            "Korktuğun şeylerin çoğu hiç gerçekleşmez; şu ana dön ve derin bir nefes al.",
            "Şu an güvendesin ve bu anı yönetebilecek güce sahipsin.",
            "Geleceği bugünden sırtlanmaya çalışma; her şey zamanı gelince çözülür."
        ]
    }
};

// 2. SEÇİLEN RUH HALİ, SIRALI İNDEKSLER VE HER RUH HALİ İÇİN AYRI MOTTO SAYACI
let seciliRuh = null;
let sira = { film: 0, muzik: 0, kitap: 0 };
let mottoSayaci = {};

const ruhButonlari = document.querySelectorAll(".ruh-butonu");
const onerButonu = document.getElementById("onerButonu");
const uyariMesaji = document.getElementById("uyariMesaji");
const sonuclarAlani = document.getElementById("sonuclar");

// Ruh hali butonlarına tıklama olayı
ruhButonlari.forEach(buton => {
    buton.addEventListener("click", () => {
        ruhButonlari.forEach(b => b.classList.remove("secili"));
        buton.classList.add("secili");
        seciliRuh = buton.getAttribute("data-ruh");
        uyariMesaji.textContent = "";
    });
});

// İlgili kategoriyi ekrana yazdıran fonksiyon
function kategoriGoster(kategori) {
    const liste = veriler[seciliRuh][kategori];
    const indeks = sira[kategori];
    const oge = liste[indeks];

    document.getElementById(kategori + "Adi").textContent = oge.ad;
    document.getElementById(kategori + "Aciklama").textContent = oge.aciklama;

    if (kategori === "film") {
        document.getElementById("filmSure").textContent = "⏱ " + oge.sure;
        document.getElementById("filmResim").src = oge.resim;
        document.getElementById("filmResim").alt = oge.ad + " Afişi";
    } else if (kategori === "kitap") {
        document.getElementById("kitapSayfa").textContent = "📄 " + oge.sayfa;
        document.getElementById("kitapResim").src = oge.resim;
        document.getElementById("kitapResim").alt = oge.ad + " Kapağı";
    } else if (kategori === "muzik") {
        document.getElementById("muzikSanatci").textContent = "🎤 " + oge.sanatci;
        document.getElementById("muzikPlayer").src = "https://www.youtube.com/embed/" + oge.youtubeId;
    }
}

// "Öner" butonuna basıldığında (Motto her aynı ruh hali seçiminde sırayla değişir!)
onerButonu.addEventListener("click", () => {
    if (!seciliRuh) {
        uyariMesaji.textContent = "Lütfen önce bir ruh hali seçiniz.";
        sonuclarAlani.style.display = "none";
        return;
    }

    sira = { film: 0, muzik: 0, kitap: 0 };

    // Bu ruh hali için sıradaki mottoyu seç
    const mottolar = veriler[seciliRuh].mottolar;
    if (mottoSayaci[seciliRuh] === undefined) {
        mottoSayaci[seciliRuh] = 0;
    }
    const seciliMotto = mottolar[mottoSayaci[seciliRuh]];
    mottoSayaci[seciliRuh] = (mottoSayaci[seciliRuh] + 1) % mottolar.length;

    document.getElementById("mottoMetni").textContent = '"' + seciliMotto + '"';

    kategoriGoster("film");
    kategoriGoster("muzik");
    kategoriGoster("kitap");

    sonuclarAlani.style.display = "block";
});

// Kartların altındaki "Değiştir" butonuna basıldığında sırayla ilerler (1 -> 2 -> 3 -> 4 -> 1)
function kategoriDegistir(kategori) {
    if (!seciliRuh) return;

    const listeUzunlugu = veriler[seciliRuh][kategori].length;
    sira[kategori] = (sira[kategori] + 1) % listeUzunlugu;
    kategoriGoster(kategori);
}
