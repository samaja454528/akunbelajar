const students = [
    {
        name: "MUHAMMAD SATRIA ALIFIANDRA RIADI",
        email: "muhamad.satria1670@smp.belajar.id"
    },
    {
        name: "ADRIAN KENZO PUTRA PRATAMA",
        email: "adrian.kenzo229@smp.belajar.id"
    },
    {
        name: "SYAFIQ AL-ATSARY APRILIO PUTRA",
        email: "syafiq.alatsary43@smp.belajar.id"
    },
    {
        name: "HAIDAR KEISHA ALFATIH",
        email: "haidar.keisha6@smp.belajar.id"
    },
    {
        name: "MUMTAZAH HARUM BUNGA",
        email: "mumtazah.harum19@smp.belajar.id"
    },
    {
        name: "MUHAMMAD ARKAN ARITZKY",
        email: "muhammad.arkan26845@smp.belajar.id"
    },
    {
        name: "FEYRUZ AIDA SAFA",
        email: "feyruz.aida38@smp.belajar.id"
    },
    {
        name: "DELIA ARTA MEVIA PUTRI SETIAWAN",
        email: "deliasetiawan28@smp.belajar.id"
    },
    {
        name: "MICHELLA KHANZA AQILLA PUTRI",
        email: "michella.khanza44@smp.belajar.id"
    },
    {
        name: "HANA DWIANTI",
        email: "hana.dwianti31@smp.belajar.id"
    },
    {
        name: "MUHAMMAD IRFAN ARSYAD EL-KHORI",
        email: "muhammad.irfan184021@smp.belajar.id"
    },
    {
        name: "AFFAN ABDULLAH FAQIH",
        email: "affan.abdullah28@smp.belajar.id"
    },
    {
        name: "M. AMRONI",
        email: "m.amroni71@smp.belajar.id"
    },
    {
        name: "RAFFA ESA FADHILAH",
        email: "raffa.esa9@smp.belajar.id"
    },
    {
        name: "DAFI KHEDI KRUNIAWAN",
        email: "dafi.khedira21@smp.belajar.id"
    },
    {
        name: "MUHAMMAD MUZAIN KAUSAR",
        email: "muhammad.muzain37@smp.belajar.id"
    },
    {
        name: "AMANDA AZIZAH PUTRI CANDRANINGTYAS",
        email: "amanda.azizah107@smp.belajar.id"
    },
    {
        name: "MUHAMMAD AL FATIH JABBAR MAJID",
        email: "muhammad.a346923@smp.belajar.id"
    },
    {
        name: "RHEA PRICILIA",
        email: "rhea.pricilia16@smp.belajar.id"
    },
    {
        name: "RACHMAN ABIMANYU NUGRAHA",
        email: "rachman.abimanyu47@smp.belajar.id"
    },
    {
        name: "MIKAILA AURANIA RAHMAH",
        email: "mikaila.aurania19@smp.belajar.id"
    },
    {
        name: "MUHAMMAD ALFIH ND",
        email: "muhammad.alfatih854740@smp.belajar.id"
    },
    {
        name: "ADLIN AKHDAN RAFYEFA",
        email: "adlin.akhdan22@smp.belajar.id"
    },
    {
        name: "PUSPA KHOIRUNNISA",
        email: "puspa.khoirunnisa55@smp.belajar.id"
    },
    {
        name: "KHANSA AQILA AZZAHRA",
        email: "khansa.aqila33980@smp.belajar.id"
    },
    {
        name: "RAISYA PARAMITHA MIRZANY",
        email: "raisyamirzany36@smp.belajar.id"
    },
    {
        name: "AKHDAN CHEFA ABQORY",
        email: "akhdan.chefa8@smp.belajar.id"
    },
    {
        name: "DANISH GHAISAN MULDAN",
        email: "danish.ghaisan643@smp.belajar.id"
    },
    {
        name: "FIRSTO TYAGA ENDRIAWAN",
        email: "firsto.tyaga30@smp.belajar.id"
    },
    {
        name: "MUHAMMAD ARFA ZIDNI HARISH",
        email: "muhammad.arfa6736@smp.belajar.id"
    },
    {
        name: "ALIIFA KINAYA SYAHNIVA",
        email: "aliifa.kinaya16@smp.belajar.id"
    },
    {
        name: "NAJWA CAHAYA MAULIDA",
        email: "najwa.cahaya695@smp.belajar.id"
    },
    {
        name: "MUHAMMAD ZIO ALGHANI",
        email: "muhammad.zio9627@smp.belajar.id"
    },
    {
        name: "QISYA TSABITAH ALBANA",
        email: "qisya.tsabitah39@smp.belajar.id"
    },
    {
        name: "NOVAL ANDRIANSYAH",
        email: "noval.andriansyah620@smp.belajar.id"
    },
    {
        name: "AVIESKA LAREINA PUTRI ZIO ARRAYA",
        email: "avieska.lareina42@smp.belajar.id"
    },
    {
        name: "ANNISA FERDANIA PUTRI ABIDIN",
        email: "annisabidin50@smp.belajar.id"
    },
    {
        name: "ZAHIRAH RAMADHANI WIJAYA",
        email: "zahir.ramadhani916@smp.belajar.id"
    },
    {
        name: "DWI BUDI LESTARI",
        email: "dwilestari427@smp.belajar.id"
    },
    {
        name: "BINTANG ARKAAN PUTRA PRATAMA",
        email: "bintang.arkaan12@smp.belajar.id"
    },
    {
        name: "MUHAMMAD SHIDQI ADZ DZAKY",
        email: "muhammad.shidqi3909@smp.belajar.id"
    },
    {
        name: "MUHAMMAD DIKA FAUZI",
        email: "muhammad.dika9547@smp.belajar.id"
    },
    {
        name: "KANIA PUTRI DZAFIRAH",
        email: "kania.putri7565@smp.belajar.id"
    },
    {
        name: "KHENAN ADDREI AQIAN",
        email: "khenan.addrei28@smp.belajar.id"
    },
    {
        name: "NIGELL VALLERIAN RADIKA SAPUTRA",
        email: "nigell.vallerian38@smp.belajar.id"
    },
    {
        name: "QUISYA ALIFAH AKBAR",
        email: "quisyaakbar99@smp.belajar.id"
    },
    {
        name: "BELVANIA ALIKA MAULIDIYA",
        email: "belvania.alika40@smp.belajar.id"
    },
    {
        name: "DZAKY ANDRIAN FAQIIH",
        email: "dzaky.andrian34@smp.belajar.id"
    },
    {
        name: "KEYSHA NURULHUDA SISWOYO",
        email: "keyshasiswoyo63@smp.belajar.id"
    },
    {
        name: "FADLAN DZAKI FADHILILAH",
        email: "fadlan.dzaki33@smp.belajar.id"
    },
    {
        name: "NAURA IRDINA SALSABILA",
        email: "naura.irdina201@smp.belajar.id"
    },
    {
        name: "HERNANDA ARSHAVIN PRAYITNO",
        email: "hernanda.arshavin25@smp.belajar.id"
    },
    {
        name: "KEVIN SHIHAB MUHAMMAD",
        email: "kevin.shihab50@smp.belajar.id"
    },
    {
        name: "RAFFA ANDRA LATIF ALHAFIDZY",
        email: "raffa.andra36@smp.belajar.id"
    },
    {
        name: "ARYA RAFIE RAMADHAN",
        email: "arya.rafie47@smp.belajar.id"
    },
    {
        name: "PUTRI KIRANA HAUZAH",
        email: "putri.kirana15069@smp.belajar.id"
    },
    {
        name: "SULTAN AULIA ALHASYIFI",
        email: "sultanhasifi72@smp.belajar.id"
    },
    {
        name: "HANA FITRI SYAFIA",
        email: "hana.fitri478@smp.belajar.id"
    },

    {
        name: "MUHAMMAD NAUFAL PUTRA KARYONO",
        email: "muhammad.naufal383965@smp.belajar.id"
    },
    {
        name: "JIHAN AINA FIRZANAH",
        email: "jihan.aina12@smp.belajar.id"
    },
    {
        name: "M. AKMA METHA PARAMANADJATI",
        email: "m.akma118@smp.belajar.id"
    },
    {
        name: "ALFIE HAFIZ GHIFARY",
        email: "alfie.hafiz15@smp.belajar.id"
    },
    {
        name: "NAYAKA AZIDAAN",
        email: "nayaka.azidaan40@smp.belajar.id"
    },
    {
        name: "ANANDA DAFFA RAMADAN",
        email: "ananda.daffa663@smp.belajar.id"
    },
    {
        name: "SERUNI SYAHRULIA PUTRI",
        email: "seruni.syahrulia9@smp.belajar.id"
    },
    {
        name: "MUHAMMAD NAUFAL AL FALATH",
        email: "muhammad.naufal60253@smp.belajar.id"
    },
    {
        name: "TANIA PUTRI AZZAHRA",
        email: "tania.putri6931@smp.belajar.id"
    },
    {
        name: "NAUFAL ABDILLAH NAKIF",
        email: "naufal.abdillah1835@smp.belajar.id"
    },
    {
        name: "SALSA ALIMARA YUSUF",
        email: "salsa.alimara105@smp.belajar.id"
    },
    {
        name: "MUHAMMAD RASYA ALIFIANDRA",
        email: "muhammad.rasya1143@smp.belajar.id"
    },
    {
        name: "MIRZA AMMAR SOPIAN",
        email: "mirza.ammar182@smp.belajar.id"
    },
    {
        name: "KENZIE RIDHO IBRAHIM",
        email: "kenzie.ridho1@smp.belajar.id"
    },
    {
        name: "IRFAN JABBAR DAMIRI",
        email: "irfan8053@smp.belajar.id"
    },
    {
        name: "FAIZA MUTIARA ASSYIFANI",
        email: "faiza.mutiara26@smp.belajar.id"
    },
    {
        name: "NAYYA IZZATI ALTHAFUNNISA",
        email: "nayya.izzati1@smp.belajar.id"
    },
    {
        name: "DAFFA SATRIO UTOMO",
        email: "daffa.satrio149@smp.belajar.id"
    },
    {
        name: "KEVIN ADHI NUGROHO",
        email: "kevin.adhi45@smp.belajar.id"
    },
    {
        name: "MUHAMMAD RIZQI FAUZILAH",
        email: "muhammad.rizqi52733@smp.belajar.id"
    },
    {
        name: "LADIVA JASMINE WULANDINI",
        email: "ladiva.jasmine36@smp.belajar.id"
    },
    {
        name: "KEANU DYANDRA ARTANABIL",
        email: "keanu.dyandra42@smp.belajar.id"
    },
    {
        name: "FAIQ PUTRA SETIAWAN",
        email: "faiq.putra19@smp.belajar.id"
    },
    {
        name: "NAVARA AR-RASYID KURNIAWAN",
        email: "navara.arrasyid15@smp.belajar.id"
    },
    {
        name: "MUHAMMAD NAUFAL WAHYU",
        email: "muhammad.naufal19766@smp.belajar.id"
    },
    {
        name: "M. TSABIT AL FAROBY",
        email: "m.tsabit14@smp.belajar.id"
    },
    {
        name: "AHZA KHALIQ UTAMA",
        email: "ahza.khaliq22@smp.belajar.id"
    },
    {
        name: "AQILA HUMARIA SHAFWA",
        email: "aqila.humaria68@smp.belajar.id"
    },
    {
        name: "KAMILAH USWATUN SHALIHAH",
        email: "kamilah.uswatun79@smp.belajar.id"
    },
    {
        name: "AFFAN NEHAN SHAFANA ILYASA",
        email: "affan.nehan33@smp.belajar.id"
    },
    {
        name: "EGA HAFZH MAULANA",
        email: "ega.hafizh107@smp.belajar.id"
    },
    {
        name: "NAWAL WARDATUNNISA AZZAHRA",
        email: "nawal.wardatunnisa22@smp.belajar.id"
    },
    {
        name: "ABYAN MAHESWARA",
        email: "abyan.maheswara27@smp.belajar.id"
    },
    {
        name: "MUHAMAD DAFI ALFAZI",
        email: "muhamad.dafi1364@smp.belajar.id"
    },
    {
        name: "MUHAMMAD HIRZAN L AFIFAH",
        email: "muhammad.hirzan1273@smp.belajar.id"
    },
    {
        name: "ALVARO JANUAR QABIL",
        email: "alvaroqabil51@smp.belajar.id"
    },
    {
        name: "SAFIQHA QUENZA WAHYUDI",
        email: "safiqha.queenza13@smp.belajar.id"
    },
    {
        name: "PUTRI SEKAR LAYUNG SARI PRAMUDI",
        email: "putri.sekar3668@smp.belajar.id"
    },
    {
        name: "ALULA FARZANA AYUNINDYA",
        email: "alula.farzana25478@smp.belajar.id"
    },
    {
        name: "KANAYA HIFZHIYA HUMAIRA",
        email: "kanaya.hifzhiya49@smp.belajar.id"
    },
    {
        name: "NADIA MAYDA KURNIAWAN",
        email: "nadia.mayada22@smp.belajar.id"
    },
    {
        name: "AISYA FARHANA BURHANI",
        email: "aisya.farhana298@smp.belajar.id"
    },
    {
        name: "MUHAMMAD JIBRIL AL GHIFARI",
        email: "muhammad.jibril10843@smp.belajar.id"
    },
    {
        name: "MUHAMMAD RIFQI ALGANI",
        email: "muhammad.rifqi105551@smp.belajar.id"
    },
    {
        name: "AZKIA ANISA MULYANA",
        email: "azkia.anisa7@smp.belajar.id"
    },
    {
        name: "ALIFIA DARA NAFIZA",
        email: "alifianafiza98@smp.belajar.id"
    },
    {
        name: "MUHAMMAD ALFI FARID AL GHIFARI",
        email: "muhammad.alfi51794@smp.belajar.id"
    },
    {
        name: "SARI MARFUATUL HAKKI",
        email: "sarihakki26@smp.belajar.id"
    },
    {
        name: "INZAHI ZIDANE ALFATHIR",
        email: "inzahii.zidane37@smp.belajar.id"
    },
    {
        name: "MUHAMMAD ARKHA ALFIANSYAH",
        email: "muhammad.arkha18554@smp.belajar.id"
    },
    {
        name: "AZKA ALFARIZ",
        email: "azka.alfariz18@smp.belajar.id"
    },
    {
        name: "ADAM YULIYO RAMADHAN",
        email: "adam.yuliyo36@smp.belajar.id"
    },
    {
        name: "ANDI MUHAMMAD FATHILLAH",
        email: "andi.muhammad90894@smp.belajar.id"
    },
    {
        name: "SIN SIN",
        email: "sin.sin192@smp.belajar.id"
    },
    {
        name: "MUHAMMAD FAWWAZ AL KAHFI",
        email: "muhammad.fawwaz34416@smp.belajar.id"
    },
    {
        name: "FAIZ DAFFA RAMADHAN",
        email: "faiz.daffa1148@smp.belajar.id"
    },
    {
        name: "RANIA HAFIZAH",
        email: "rania.hafizah146@smp.belajar.id"
    },
    {
        name: "SALWA SHELONITA",
        email: "salwa.shelonita46@smp.belajar.id"
    },
    {
        name: "BARIK ZAMZMI ZIDAN",
        email: "barik.zamzmi35@smp.belajar.id"
    },








    {
        name: "KALYCA FARDAH KHARIS AZIZI",
        email: "kalyca.fardah22@smp.belajar.id"
    },
    {
        name: "KIREI CITRA FELICIA",
        email: "kireifelicia47@smp.belajar.id"
    },
    {
        name: "FURQON NURRAHMAN JAMALUDIN",
        email: "furqon.nurrahman42@smp.belajar.id"
    },
    {
        name: "MAULIDA KHOERUNISA",
        email: "maulida.khoerunisa52@smp.belajar.id"
    },
    {
        name: "DANESH FEESYA KAUTSAR",
        email: "danesh.feesya1@smp.belajar.id"
    },
    {
        name: "SATYA WINDYAGIRI",
        email: "satya.windyagiri5@smp.belajar.id"
    },
    {
        name: "SYAUQI LAZUARDY AL BARRA RACHMAN",
        email: "syauqi.lazuardy45@smp.belajar.id"
    },
    {
        name: "NAURAH SAKIKO PUTRI HENDAR",
        email: "naurah.sakiko14@smp.belajar.id"
    },
    {
        name: "MOCHAMAD ANDREW SEPTYAN EFENDI",
        email: "mochamad.andrew19@smp.belajar.id"
    },
    {
        name: "RANAA AZALIA INSANI",
        email: "ranaa.azalia9@smp.belajar.id"
    },
    {
        name: "RAFKA ABDILLAH MUMTAZ RAHMANSYAH",
        email: "rafka.abdillah242@smp.belajar.id"
    },
    {
        name: "QUINNESHA PRISCILLA ANGGRAINI",
        email: "quinnesha.priscilla23@smp.belajar.id"
    },
    {
        name: "FINOVEND ANTARINO MASOBA",
        email: "finovend.antarino14@smp.belajar.id"
    },
    {
        name: "LUVENA AIYINDA FATONI",
        email: "luvena.aiyinda50@smp.belajar.id"
    },
    {
        name: "ALIFAH NUR ZAHRA",
        email: "alifah.nur5967@smp.belajar.id"
    },
    {
        name: "FARREL SAKHA NUGRAHA",
        email: "farrel.sakha57@smp.belajar.id"
    },
    {
        name: "KHANZA ANI IFTINAN",
        email: "khanza.aini116@smp.belajar.id"
    },
    {
        name: "NISRINA CHAYIRA PUTRI",
        email: "nisrina.chayira8@smp.belajar.id"
    },
    {
        name: "AFIQA ZAHRATUSSYAKIRA",
        email: "afiqa.zahratussyakira3@smp.belajar.id"
    },
    {
        name: "ANUGRAH PUTRA DEVIADI",
        email: "anugrah.putra3573@smp.belajar.id"
    },
    {
        name: "HANIF DZAKWAAN SETIAWAN",
        email: "hanif.dzakwaan1@smp.belajar.id"
    },
    {
        name: "MUHAMMAD FAIZ HAFIDZ",
        email: "muhammad.faiz620@smp.belajar.id"
    },
    {
        name: "MARDENOVA TRESNA WILHELMINA",
        email: "mardenova.tresna18@smp.belajar.id"
    },
    {
        name: "MEUTIA SYABANA NORFIKO",
        email: "meutia.syabana12@smp.belajar.id"
    },
    {
        name: "MUHAMAD RIZKI ADITYA",
        email: "muhamad.rizki89865@smp.belajar.id"
    },
    {
        name: "MUHAMMAD IHSAN GHOZALI",
        email: "muhammad.ihsan41388@smp.belajar.id"
    },
    {
        name: "RAYHAN OKTAZIO",
        email: "rayhan.oktazio7@smp.belajar.id"
    },
    {
        name: "ADRIYAN YHUDATAMA",
        email: "adriyan.yhudatama16@smp.belajar.id"
    },
    {
        name: "MARCO SEBASTIAN SANTOSO",
        email: "marco.sebastian300@smp.belajar.id"
    },
    {
        name: "NAGA AL BAIQI CHOERUDIN",
        email: "naga.al24@smp.belajar.id"
    },
    {
        name: "RAFANDRA ASYHAM ALFARIZI",
        email: "rafandra.asyham48@smp.belajar.id"
    },
    {
        name: "VANYA SATYA KINNAN",
        email: "vanya.satya30@smp.belajar.id"
    },
    {
        name: "FAIREL ATHARIZZ CALIEF",
        email: "fairel.atharizz3084@smp.belajar.id"
    },
    {
        name: "ELISA PUTRY ANJARNIKO",
        email: "elisa.putry117@smp.belajar.id"
    },
    {
        name: "SALMA FARADILLAH",
        email: "salma.faradillah16@smp.belajar.id"
    },
    {
        name: "QUEENZ AL DEVA AFSEN MESYA",
        email: "queenza.al113@smp.belajar.id"
    },
    {
        name: "SAKTI KHAIRY RANGGANDA",
        email: "sakti.khairy61@smp.belajar.id"
    },
    {
        name: "AZIZUN NAOMI HAFIZA ELIYYAH",
        email: "azizun.naomi1@smp.belajar.id"
    },
    {
        name: "NABILAH AZARIA",
        email: "nabilah.azaria67@smp.belajar.id"
    },
    {
        name: "ROHADATUL AISY GAZA DINATA",
        email: "rohadatul.aisy1043@smp.belajar.id"
    },
    {
        name: "CLARISSA AURELIANA SAKHI",
        email: "clarissa.aureliana15@smp.belajar.id"
    },
    {
        name: "KIRANA VALERIA NUGROHO",
        email: "kirana.valeria28@smp.belajar.id"
    },
    {
        name: "ARKAN NAWFAL ELGHIFARI",
        email: "arkan.nawfal12@smp.belajar.id"
    },
    {
        name: "SYAHLA ALTHAF HAURAYAZ",
        email: "syahla.althaf8@smp.belajar.id"
    },
    {
        name: "ZAHIRA RIZKY AULIA",
        email: "zahira.rizky258@smp.belajar.id"
    },
    {
        name: "SYAKIRA NATHANIA PUTRI",
        email: "syakira.nathania3@smp.belajar.id"
    },
    {
        name: "KEISHA ANINDIYA PUTRI ARFIANSYAH",
        email: "keisha.anindiya90@smp.belajar.id"
    },
    {
        name: "MIKHAELA JAMILA HERMAWANSYAH",
        email: "mikhaela.jamila47@smp.belajar.id"
    },
    {
        name: "YONARA YUMNA DHIAULHAQ",
        email: "yonara.yumna14@smp.belajar.id"
    },
    {
        name: "RAKHAZHAN JEFFARTYN",
        email: "rakhazhan.jeffartyn12@smp.belajar.id"
    },
    {
        name: "MALIKA MEDINA UTAMI",
        email: "malika.medina41@smp.belajar.id"
    },
];

// =======================
// ELEMENT
// =======================

const studentList =
document.getElementById("studentList");

const searchInput =
document.getElementById("searchInput");

const totalStudent =
document.getElementById("totalStudent");

const pagination =
document.getElementById("pagination");


// =======================
// PAGINATION SETTING
// =======================

let currentPage = 1;

const perPage = 7;

let filteredStudents =
students;


// =======================
// RENDER STUDENTS
// =======================

function renderStudents(data){

    studentList.innerHTML = "";

    totalStudent.textContent =
    data.length;

    const start =
    (currentPage - 1) * perPage;

    const end =
    start + perPage;

    const paginatedStudents =
    data.slice(start, end);

    // kalau data kosong
    if(data.length === 0){

        studentList.innerHTML = `
            <div class="empty-state">
                😢 Siswa tidak ditemukan
            </div>
        `;

        renderPagination(data);
        return;
    }

    let html = "";

    paginatedStudents.forEach(
        (student, index) => {

        html += `
            <div class="student-card">

                <div class="student-number">
                    #${start + index + 1}
                </div>

                <div class="student-name">
                    👤 ${student.name}
                </div>

                <div class="student-email">
                    📧 ${student.email}
                </div>

                <div class="student-password">
                    🔑 Password:
                    <b>Belajar123!</b>
                </div>

                <div class="button-group">

                    <button
                        class="copy-btn"
                        onclick="
                            copyEmail(
                                '${student.email}'
                            )">

                        📋 Copy Email
                    </button>

                    <button
                        class="copy-btn login-btn"
                        onclick="
                            copyAccount(
                                '${student.email}'
                            )">

                        🚀 Copy Akun
                    </button>

                </div>

            </div>
        `;
    });

    studentList.innerHTML =
    html;

    renderPagination(data);
}


// =======================
// PAGINATION BUTTON
// =======================

function renderPagination(data){

    pagination.innerHTML = "";

    const totalPages =
    Math.ceil(data.length / perPage);

    // PREV BUTTON
    pagination.innerHTML += `
        <button
            class="page-btn"
            ${currentPage === 1
                ? "disabled"
                : ""}

            onclick="changePage(${currentPage - 1})">

            ←
        </button>
    `;

    // NUMBER BUTTON
    for(let i = 1; i <= totalPages; i++){

        pagination.innerHTML += `
            <button
                class="page-btn
                ${currentPage === i
                    ? "active"
                    : ""}"

                onclick="changePage(${i})">

                ${i}
            </button>
        `;
    }

    // NEXT BUTTON
    pagination.innerHTML += `
        <button
            class="page-btn"

            ${currentPage === totalPages
                ? "disabled"
                : ""}

            onclick="changePage(${currentPage + 1})">

            →
        </button>
    `;
}


// =======================
// CHANGE PAGE
// =======================

function changePage(page){

    currentPage = page;

    renderStudents(
        filteredStudents
    );

    // scroll halus ke atas
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =======================
// COPY EMAIL
// =======================

function copyEmail(email){

    // Clipboard modern
    if(
        navigator.clipboard &&
        window.isSecureContext
    ){

        navigator.clipboard
        .writeText(email)

        .then(() => {

            showToast(
                "✨ Email berhasil dicopy!"
            );
        })

        .catch(() => {

            fallbackCopy(email);
        });

    } else {

        // kalau file:///
        fallbackCopy(email);
    }
}

function copyAccount(email){

    const accountText =
`Email: ${email}
Password: Belajar123!`;

    copyEmail(accountText);

    showToast(
        "✅ Akun berhasil dicopy!"
    );
}


// =======================
// FALLBACK COPY
// =======================

function fallbackCopy(text){

    const textArea =
    document.createElement(
        "textarea"
    );

    textArea.value = text;

    document.body
    .appendChild(textArea);

    textArea.select();

    try{

        document.execCommand(
            "copy"
        );

        showToast(
            "✨ Email berhasil dicopy!"
        );

    }catch(error){

        showToast(
            "❌ Copy gagal!"
        );
    }

    document.body
    .removeChild(textArea);
}


// =======================
// TOAST
// =======================

function showToast(message){

    const toast =
    document.getElementById(
        "toast"
    );

    toast.innerText =
    message;

    toast.classList.add(
        "show"
    );

    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 2500);
}


// =======================
// SEARCH
// =======================

searchInput.addEventListener(
    "keyup",

    function(){

        const keyword =
        this.value
        .toLowerCase();

        filteredStudents =
        students.filter(student =>

            student.name
            .toLowerCase()
            .includes(keyword)

            ||

            student.email
            .toLowerCase()
            .includes(keyword)
        );

        // balik ke page 1
        currentPage = 1;

        renderStudents(
            filteredStudents
        );
    }
);


// =======================
// FIRST LOAD
// =======================

renderStudents(
    filteredStudents
);