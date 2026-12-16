/* ============ My Erkatoyim ❤️ — script.js ============ */
(function () {
  "use strict";

  var PASS = "1128";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var NS = "http://www.w3.org/2000/svg";

  /* ---------------- Fon effektlari ---------------- */
  function fillFX(root, hearts, petals, sparks) {
    var frag = document.createDocumentFragment();
    var sym = ["❤", "♡", "💗", "💕"];
    var i, e;
    for (i = 0; i < hearts; i++) {
      e = document.createElement("span");
      e.className = "fh";
      e.textContent = sym[i % 4];
      e.style.cssText = "left:" + rnd(0, 100) + "%;font-size:" + rnd(12, 30) + "px;animation-duration:" +
        rnd(12, 24) + "s;animation-delay:" + (-rnd(0, 24)) + "s;--sw:" + rnd(-30, 30) + "px";
      frag.appendChild(e);
    }
    for (i = 0; i < petals; i++) {
      e = document.createElement("span");
      e.className = "fp";
      e.style.cssText = "left:" + rnd(0, 100) + "%;animation-duration:" + rnd(10, 20) + "s;animation-delay:" +
        (-rnd(0, 20)) + "s;--sw:" + rnd(-90, 90) + "px;transform:scale(" + rnd(.7, 1.3) + ")";
      frag.appendChild(e);
    }
    for (i = 0; i < sparks; i++) {
      e = document.createElement("span");
      e.className = "fs";
      e.style.cssText = "left:" + rnd(0, 100) + "%;top:" + rnd(0, 100) + "%;animation-duration:" +
        rnd(2.5, 5) + "s;animation-delay:" + (-rnd(0, 5)) + "s";
      frag.appendChild(e);
    }
    root.appendChild(frag);
  }
  fillFX($("#fx"), 14, 10, 22);

  /* ---------------- Zanjirlar ---------------- */
  function buildChains() {
    var g = $("#chains");
    var chains = [[-8, 100, 328, 262], [328, 100, -8, 262]];
    chains.forEach(function (c) {
      var n = 15, x1 = c[0], y1 = c[1], x2 = c[2], y2 = c[3];
      var ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      for (var i = 0; i < n; i++) {
        var x = x1 + (x2 - x1) * i / (n - 1);
        var y = y1 + (y2 - y1) * i / (n - 1);
        var outer = document.createElementNS(NS, "g");
        outer.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        var mid = document.createElementNS(NS, "g");
        var left = x < 160;
        mid.setAttribute("class", "lk");
        var dir = left ? -1 : 1;
        mid.style.setProperty("--dx", (dir * rnd(70, 200)).toFixed(0) + "px");
        mid.style.setProperty("--dy", rnd(-60, 150).toFixed(0) + "px");
        mid.style.setProperty("--r", (dir * rnd(90, 360)).toFixed(0) + "deg");
        mid.style.setProperty("--td", (Math.abs(x - 160) / 900 + rnd(0, .15)).toFixed(2) + "s");
        var r = document.createElementNS(NS, "rect");
        var w = i % 2 ? 15 : 25, h = i % 2 ? 11 : 13;
        r.setAttribute("x", -w / 2); r.setAttribute("y", -h / 2);
        r.setAttribute("width", w); r.setAttribute("height", h);
        r.setAttribute("rx", h / 2);
        r.setAttribute("fill", "rgba(109,26,54,.28)");
        r.setAttribute("stroke", "url(#gGold)");
        r.setAttribute("stroke-width", "3.2");
        r.setAttribute("transform", "rotate(" + ang.toFixed(1) + ")");
        mid.appendChild(r); outer.appendChild(mid); g.appendChild(outer);
      }
    });
  }
  buildChains();

  /* ---------------- Musiqa ---------------- */
  var audio = $("#audio");
  var music = $("#music");
  var mRange = $("#mRange");
  var fadeTimer = null;
  audio.volume = 0;

  function setPlayUI(on) { music.classList.toggle("playing", on); }
  function startMusic() {
    music.hidden = false;
    var target = parseFloat(mRange.value);
    var p = audio.play();
    if (p && p.then) {
      p.then(function () {
        setPlayUI(true);
        clearInterval(fadeTimer);
        var v = 0;
        fadeTimer = setInterval(function () {
          v += target / 30;
          audio.volume = Math.min(target, v);
          if (v >= target) clearInterval(fadeTimer);
        }, 100);
      }).catch(function () { setPlayUI(false); });
    }
  }
  audio.addEventListener("error", function () {
    $("#mNote").hidden = false; setPlayUI(false);
    setTimeout(function () { $("#mNote").hidden = true; }, 5000);
  });
  $("#mPlay").addEventListener("click", function () {
    if (audio.paused) {
      audio.volume = parseFloat(mRange.value);
      audio.play().then(function () { setPlayUI(true); }).catch(function () {
        $("#mNote").hidden = false; setTimeout(function () { $("#mNote").hidden = true; }, 4000);
      });
    } else { audio.pause(); setPlayUI(false); }
  });
  $("#mVol").addEventListener("click", function () { music.classList.toggle("vol"); });
  mRange.addEventListener("input", function () { clearInterval(fadeTimer); audio.volume = parseFloat(mRange.value); });

  /* ---------------- Kirish (parol) ---------------- */
  var pw = $("#pw"), msg = $("#msg"), lockwrap = $("#lockwrap"), gate = $("#gate");
  var opened = false;
  var wrongMsgs = [
    "Bu parol emas, Erkatoyim... yana bir urinib ko'r 💗",
    "Qulf ochilmadi. Yuragingdan so'ra, eslab qolasan 💕",
    "Deyarli topding! Yana bir bor urinib ko'r ✨",
    "Hali emas, jonim. Qulf seni kutyapti ❤️"
  ];
  var wi = 0;

  function wrong() {
    lockwrap.classList.remove("shake");
    void lockwrap.offsetWidth;
    lockwrap.classList.add("shake");
    msg.textContent = wrongMsgs[wi++ % wrongMsgs.length];
    msg.classList.add("bad");
    setTimeout(function () { pw.value = ""; pw.focus(); }, 500);
  }

  function burstParticles() {
    var box = $("#burstfx");
    var sym = ["❤", "✦", "✨", "💗", "•", "🌹"];
    for (var i = 0; i < 30; i++) {
      var s = document.createElement("span");
      s.className = "bp";
      s.textContent = sym[i % sym.length];
      var a = rnd(0, Math.PI * 2), d = rnd(90, 230);
      s.style.setProperty("--x", (Math.cos(a) * d).toFixed(0) + "px");
      s.style.setProperty("--y", (Math.sin(a) * d).toFixed(0) + "px");
      s.style.setProperty("--r", rnd(-200, 200).toFixed(0) + "deg");
      s.style.fontSize = rnd(14, 30) + "px";
      s.style.animationDelay = rnd(.3, .9) + "s";
      box.appendChild(s);
    }
  }

  function unlock() {
    if (opened) return;
    opened = true;
    pw.disabled = true; pw.blur();
    $("#unlock").disabled = true;
    msg.classList.remove("bad");
    msg.textContent = "Qulf ochilmoqda... ❤️";
    lockwrap.classList.add("open");
    burstParticles();
    startMusic();                                   // foydalanuvchi bosishi ichida — brauzer ruxsat beradi
    setTimeout(function () { $("#flash").classList.add("on"); }, 1500);
    setTimeout(function () {
      gate.classList.add("leave");
      var app = $("#app");
      app.hidden = false;
      void app.offsetWidth;
      app.classList.add("ready");
      show(0);
    }, 2100);
    setTimeout(function () { $("#flash").classList.remove("on"); }, 2300);
    setTimeout(function () { gate.hidden = true; }, 3600);
  }

  function check() {
    if (opened) return;
    if (pw.value === PASS) unlock(); else wrong();
  }
  $("#unlock").addEventListener("click", check);
  pw.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  pw.addEventListener("input", function () {
    pw.value = pw.value.replace(/\D/g, "").slice(0, 4);
    if (pw.value.length === 4) setTimeout(check, 180);
  });

  /* ---------------- 20 ta bo'lim matnlari ---------------- */
  var DATA = [
    { title: "Sen bilan tanishganim", layout: "hero", icon: "✨",
      p: ["Ba'zi kunlar juda oddiy boshlanadi. Hech kim oldindan aytmaydi: bugun hayotingni o'zgartiradigan odamni uchratasan, deb. Men ham bilmagandim.",
          "Seni birinchi ko'rgan daqiqamni hali ham eslayman. Ovozing, qarashing... ichimda nimadir jimgina o'rnidan turdi. Shu kundan boshlab hayotim ikkiga bo'lindi: sendan oldin va sen bilan."] },

    { title: "Nega aynan sen?", layout: "trio",
      p: ["Buni o'zimdan ko'p so'raganman. Chiroying uchunmi? Yo'q, faqat u emas. Gapirganda qo'llaringni harakatlantirishing, jim qolganingda ham sezilib turadigan mehring — hammasi birgalikda «sen» bo'ladi.",
          "Dunyoda go'zallar ko'p. Lekin yuragim faqat bitta odam yonida tinchlanadi. Shuning uchun aynan sen."],
      items: ["Kulgingda", "Ovozingda", "Qalbingda"] },

    { title: "Sening tabassuming", layout: "sun",
      p: ["Tabassuming xonaga kirgan quyoshga o'xshaydi. Sen kulganingda hamma narsa bir pog'ona yorqinroq bo'lib ketadi, mening charchoqlarim esa qor kabi erib yo'qoladi.",
          "Qanday og'ir kun bo'lmasin, bitta kulgingga arziydi. Shuning uchun, iltimos, ko'proq kul. Dunyo sening kulgingga muhtoj. Men esa — hammasidan ko'proq."] },

    { title: "Ko'zlaringdagi go'zallik", layout: "eyes",
      p: ["Ko'zlaringga qarasam, vaqt sekinlashadi. Ularda mehr ham bor, sir ham, bolalarcha beg'uborlik ham. Ba'zan jim qarashing ming so'zdan ko'p narsa aytadi.",
          "Men boshqa hech qayerdan topolmagan tinchlikni ko'zlaringdan topganman. Agar qalbning uyi bo'lsa, mening uyim o'sha qarashlar ichida."] },

    { title: "Mening erkatoyim", layout: "flip", theme: "rose",
      p: ["Bu ism oddiy so'z emas. Bu — mening senga bo'lgan munosabatimning butun mazmuni.",
          "Seni shunday deb atashimning sababi bor: sen mening qalbimning eng erka, eng aziz joyisan. Sen uchun qilgan har bir ishim menga og'irlik emas, baxt. Seni erkalagim, asragim, ardoqlagim kelaveradi."] },

    { title: "Senga aytolmagan gaplarim", layout: "chat",
      p: ["Ba'zi gaplar tilimgacha yetib kelmaydi — yo'lda yuragimda to'xtab qoladi. Mana, ularning bir nechtasi:",
          "Endi bu gaplar aytilmay qolib ketmaydi. Ular senga atalgan edi."],
      items: ["Seni ko'rganimda hamon yuragim tez uradi.",
              "Kechalari senga ko'p xabar yozib, keyin o'chirib tashlaganman.",
              "Sen xafa bo'lganingda men o'zimni hammadan aybdor his qilaman.",
              "Yoningda bo'lsam, dunyodagi hamma narsa ikkinchi darajali bo'lib qoladi."] },

    { title: "Seni sog'inganimda", layout: "moon", theme: "dark",
      p: ["Seni sog'inganimda tun cho'ziladi, soat sekin yuradi, hatto qo'shiqlar ham sening isming haqida kuylayotgandek tuyuladi. Telefonga ko'p qarayman — shunchaki, bir og'iz so'zing bo'lsa deb.",
          "Lekin o'ylab ko'rsam, bu sog'inch ham go'zal. Demak, men seni juda ko'p sevar ekanman. Qayerda bo'lsang ham, oy senga ko'rinadi. Bilgin, men ham shu oyga qarab seni o'ylayapman."] },

    { title: "Sening injiqliklaring ham yoqadi", layout: "rows",
      p: ["Ha, ba'zan xafa bo'lib indamay qolasan. Ba'zan «bilmayman, o'zing top» deysan. Ishon, men buni ham yaxshi ko'raman.",
          "Chunki sevganim mukammal qiz emas. Sevganim — haqiqiy, jonli, erkatoy Sen."],
      items: ["Indamay qolishing — yoningga borib, yarashtirishga bahona.",
              "«Hech narsa yo'q» deb aytib, ko'zlaring boshqa narsani aytishi.",
              "Erkalanib, kichkina bola kabi ko'ngil so'rashing.",
              "Biror narsa xohlab, uni aytmasdan kutib turishing."] },

    { title: "Sen mening baxtimsan", layout: "heartbeat", theme: "rose",
      p: ["Baxt nima deb so'rashsa, bir ismni aytaman. Sening isming.",
          "Sen bilan oddiy choy ham bayram, oddiy ko'cha ham sayohat. Baxt katta narsalarda emas ekan — yoningda sen borligida. Yuragim har urganda shuni takrorlaydi."] },

    { title: "Birga o'tkazadigan kunlarimiz", layout: "timeline",
      p: ["Men senga qanday kunlar tilayotganimni bilasanmi? Katta narsalar emas, oddiy, lekin issiq kunlar:",
          "Shunday kunlar ko'p bo'lsin. Hammasi sen bilan bo'lsin."],
      items: [["Tong", "Sen bilan birga ko'zni ochish va birinchi bo'lib «xayrli tong» deyish."],
              ["Kun", "Bir-birimizga suyanib, dardu quvonchni baham ko'rish."],
              ["Oqshom", "Birga ovqat tayyorlab, sababsiz kulib o'tirish."],
              ["Tun", "Yelkamga bosh qo'yib, jimgina yulduzlarni sanash."]] },

    { title: "Senga bergan va'dalarim", layout: "promises",
      p: ["Va'da berish oson. Uni saqlash esa — mardlik. Men senga shularni va'da qilaman:",
          "Bu so'zlar shunchaki so'z emas. Men ularni umr bo'yi isbotlab o'taman."],
      items: ["Seni hech qachon yolg'iz qoldirmayman.",
              "Xafa bo'lsang, birinchi bo'lib yarashaman.",
              "Sening orzularingga doim ishonaman.",
              "Qiyin kunlarda ham qo'lingni qo'yib yubormayman.",
              "Seni har kuni yaxshi ko'rishimni unutmayman."] },

    { title: "Seni qanday qadrlashim", layout: "quote", theme: "rose",
      p: ["Qadrlash katta gaplar emas. U — mayda narsalarda yashiringan.",
          "Sen shu e'tiborga loyiqsan. Hatto undan ham ko'proqqa. Men buni har kuni isbotlashga harakat qilaman."],
      quote: "Seni qadrlash — mening eng chiroyli vazifam.",
      items: ["Gapingni oxirigacha tinglash.", "Kayfiyating o'zgarganini sezish.",
              "Charchaganingda yoningda bo'lish.", "Yutuqlaringdan chin dildan quvonish."] },

    { title: "Har kuni seni tanlashim", layout: "week",
      p: ["Sevgi bir marta aytilgan so'z emas. U — har kuni qaytadan qilinadigan tanlov.",
          "Charchagan kunimda ham, xafa bo'lgan kunimda ham, hammasi yaxshi ketgan kunimda ham — men seni tanlayman. Dushanbadan yakshanbagacha, har hafta, har oy."],
      items: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"] },

    { title: "Sen bilan kelajak", layout: "path",
      p: ["Ba'zan kelajakni ko'zimni yumib ko'raman. Uzoqda sen bilan qo'l ushlashib yurganimizni.",
          "Qiyinchiliklar bo'lar, lekin biz birga bo'lsak, hech qaysi yo'l uzun emas. Men sen bilan har qadamni, har burilishni ko'rishga tayyorman."],
      items: ["Bugun", "Ertaga", "Yillar o'tib"] },

    { title: "Birga orzu qilgan hayotimiz", layout: "house", theme: "rose",
      p: ["Orzu qilgan hayotim kichkina, lekin juda issiq: derazasida gullar, oshxonasida sening kulgang, kechqurunlari esa ikkovimizning choyimiz.",
          "Uyni devorlar emas, yonida sen borligi uyga aylantiradi. Men seni kutib turadigan, sen esa qaytib keladigan joyni orzu qilaman."] },

    { title: "Hech qachon yolg'iz emassan", layout: "ripple",
      p: ["Dunyo ba'zan og'ir bo'ladi. Lekin bilib qo'y: sen hech qachon yolg'iz emassan.",
          "Qayerda bo'lsang ham, qanday kun bo'lsa ham, yuragimning bir qismi doim yoningda. Kerak bo'lsam, bir og'iz ayt — men shu yerdaman. Hamisha."] },

    { title: "Mening eng shirin tilagim", layout: "wish", theme: "dark",
      p: ["Agar yulduz uzilsa, men eng birinchi sening baxting uchun tilak tilayman.",
          "Mening eng shirin tilagim — sen baxtli bo'lishing. Va bu baxtning bir bo'lagi men bo'lsam, boshqa hech narsa kerak emas."],
      items: ["Doim sog' bo'l", "Orzularing ushalsin", "Ko'zlaringda hech qachon yosh bo'lmasin", "Kulging so'nmasin"] },

    { title: "Senga atalgan yuragim", layout: "ecg", theme: "dark",
      p: ["Yuragim senga atalgan. Buni isbotlash uchun hech qanday tilni bilish shart emas — shunchaki quloq sol.",
          "U sen yaqinlashganda tezlashadi, sen kulganingda yumshaydi, sen yo'qligingda esa jim qoladi. Bu yurak bir ismni biladi, xolos."] },

    { title: "Ming bor tanlasam ham seni tanlayman", layout: "counter",
      p: ["Agar hayot menga yana va yana imkon bersa, hammasini qaytadan boshlayman.",
          "Ming bor tanlasam ham seni tanlayman. Ming bir martasi ham. Chunki yuragim boshqa yo'lni bilmaydi."] },

    { title: "Bu hali hammasi emas...", layout: "envelope", theme: "rose",
      p: ["Sahifalar tugayapti, lekin gaplarim tugamadi. Sevgim esa umuman tugamaydi.",
          "Oxirida senga atalgan eng muhim maktub kutmoqda. Uni shoshilmasdan, yurakdan o'qi."] }
  ];

  var FINAL_TEXT = "Erkatoyim, bu sahifalarning har birida senga bo'lgan mehrimning bir bo'lagi bor. Balki hamma hislarimni so'z bilan ifodalab berolmasman, lekin bir narsani bilishingni istayman: sen men uchun juda qadrlisan. Doim kulib yur, mening baxtim. Seni borligingcha yaxshi ko'raman. ❤️";

  /* ---------------- Sahifa qismlari ---------------- */
  function head(s, i) {
    return '<div class="badge rv" style="--d:.05s"><b>' + pad(i + 1) + '</b><small>/ 20</small></div>' +
      '<h2 class="title rv" style="--d:.15s">' + s.title + '</h2>' +
      '<div class="orn rv" style="--d:.25s"><i></i><span>❤</span><i></i></div>';
  }
  function P(t, d) { return '<p class="txt rv" style="--d:' + d + 's">' + t + '</p>'; }

  var L = {
    hero: function (s, i) {
      return '<div class="ghost">' + pad(i + 1) + '</div>' + head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    trio: function (s, i) {
      var ic = ["✨", "🎶", "💞"];
      return head(s, i) + P(s.p[0], .45) +
        '<div class="trio">' + s.items.map(function (w, k) {
          return '<div class="mini rv" style="--d:' + (.7 + k * .15) + 's"><em>' + ic[k] + '</em><span>' + w + '</span></div>';
        }).join("") + '</div>' + P(s.p[1], 1.2);
    },
    sun: function (s, i) {
      var rays = "";
      for (var k = 0; k < 12; k++) {
        var a = k * 30 * Math.PI / 180;
        rays += '<line x1="' + (80 + Math.cos(a) * 44).toFixed(1) + '" y1="' + (60 + Math.sin(a) * 44).toFixed(1) +
          '" x2="' + (80 + Math.cos(a) * 56).toFixed(1) + '" y2="' + (60 + Math.sin(a) * 56).toFixed(1) + '"/>';
      }
      return '<svg class="sun rv" viewBox="0 0 160 120" style="--d:0s"><defs><radialGradient id="sg" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#e9b95a"/></radialGradient></defs>' +
        '<g class="rays">' + rays + '</g><circle cx="80" cy="60" r="34" fill="url(#sg)"/>' +
        '<path d="M62 54 Q80 82 98 54" fill="none" stroke="#6d1a36" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="68" cy="46" r="3" fill="#6d1a36"/><circle cx="92" cy="46" r="3" fill="#6d1a36"/></svg>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    eyes: function (s, i) {
      var eye = function (tx) {
        return '<g transform="translate(' + tx + ' 10)"><path d="M5 35 Q55 -8 105 35 Q55 78 5 35Z" fill="#fff8f2" stroke="#6d1a36" stroke-width="3"/>' +
          '<circle cx="55" cy="35" r="21" fill="#7a3b2a"/><circle cx="55" cy="35" r="10" fill="#2a0c14"/>' +
          '<circle cx="47" cy="27" r="5" fill="#fff"/><circle cx="62" cy="42" r="2.5" fill="#fff" opacity=".8"/>' +
          '<path d="M5 35 Q55 -8 105 35" fill="none" stroke="#3a0f1f" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M98 26 l11 -8 M86 14 l7 -11 M70 8 l3 -11 M14 26 l-11 -8 M26 14 l-7 -11" stroke="#3a0f1f" stroke-width="2.5" stroke-linecap="round"/></g>';
      };
      return '<svg class="eyes rv" viewBox="0 0 270 90" style="--d:0s"><g class="eyeg">' + eye(5) + eye(150) + '</g></svg>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    flip: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="flip rv" data-flip style="--d:.7s"><div class="flip-in">' +
        '<div class="face f"><span class="script">Erkatoyim</span><small>bosib ko\'r 👆</small></div>' +
        '<div class="face b"><p>' + s.p[1] + '</p></div></div></div>';
    },
    chat: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="chat">' + s.items.map(function (m, k) {
          return '<div class="bub rv" style="--d:' + (.7 + k * .35) + 's">' + m + '</div>';
        }).join("") + '</div>' + P(s.p[1], 2.2);
    },
    moon: function (s, i) {
      var st = "";
      for (var k = 0; k < 26; k++) {
        st += '<i style="left:' + rnd(2, 98).toFixed(0) + '%;top:' + rnd(2, 98).toFixed(0) + '%;animation-delay:' + rnd(0, 3).toFixed(1) + 's"></i>';
      }
      return '<div class="stars">' + st + '</div><div class="moon rv" style="--d:0s"></div>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    rows: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="rows">' + s.items.map(function (m, k) {
          return '<div class="row glass rv" style="--d:' + (.7 + k * .18) + 's"><b>❤</b><span>' + m + '</span></div>';
        }).join("") + '</div>' + P(s.p[1], 1.6);
    },
    heartbeat: function (s, i) {
      return '<div class="halo"></div><svg class="bigheart rv" viewBox="0 0 100 92" style="--d:0s"><use href="#heartSym"/></svg>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    timeline: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="tl">' + s.items.map(function (m, k) {
          return '<div class="tli rv" style="--d:' + (.7 + k * .22) + 's"><div class="script">' + m[0] + '</div><p>' + m[1] + '</p></div>';
        }).join("") + '</div>' + P(s.p[1], 1.7);
    },
    promises: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div>' + s.items.map(function (m, k) {
          return '<div class="pr glass rv" style="--d:' + (.7 + k * .2) + 's"><span class="tick" style="--td:' + (1 + k * .25) + 's">✓</span><span>' + m + '</span></div>';
        }).join("") + '</div>' + P(s.p[1], 1.9);
    },
    quote: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<blockquote class="bq glass rv" style="--d:.7s">' + s.quote + '</blockquote>' +
        '<ul class="mid">' + s.items.map(function (m, k) {
          return '<li class="rv" style="--d:' + (1 + k * .15) + 's">' + m + '</li>';
        }).join("") + '</ul>' + P(s.p[1], 1.7);
    },
    week: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="week">' + s.items.map(function (d, k) {
          return '<div class="day rv" style="--d:' + (.7 + k * .1) + 's"><small>' + d + '</small><span style="--bd:' + (k * .25) + 's">❤</span></div>';
        }).join("") + '</div>' + P(s.p[1], 1.5);
    },
    path: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<svg class="road rv" viewBox="0 0 300 120" style="--d:.7s"><path class="line" d="M10 95 C70 95 70 30 150 60 S 240 100 290 25"/>' +
        '<circle class="dot" cx="20" cy="95" r="8"/><circle class="dot" cx="150" cy="60" r="8"/><circle class="dot" cx="288" cy="26" r="8"/>' +
        '<text x="30" y="118">' + s.items[0] + '</text><text x="150" y="42">' + s.items[1] + '</text><text x="250" y="52">' + s.items[2] + '</text></svg>' +
        P(s.p[1], 1.1);
    },
    house: function (s, i) {
      return '<svg class="house rv" viewBox="0 0 200 160" style="--d:0s">' +
        '<ellipse cx="100" cy="146" rx="84" ry="9" fill="rgba(109,26,54,.18)"/>' +
        '<rect x="136" y="26" width="14" height="30" fill="#b76e79"/>' +
        '<rect x="50" y="72" width="100" height="70" rx="3" fill="#fff6ee" stroke="#6d1a36" stroke-width="3"/>' +
        '<polygon points="38,76 100,24 162,76" fill="#b76e79" stroke="#6d1a36" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="90" y="102" width="22" height="40" rx="3" fill="#6d1a36"/><circle cx="107" cy="124" r="2" fill="#f5e2b0"/>' +
        '<rect class="win" x="60" y="88" width="22" height="22" rx="2" fill="#ffd98a" stroke="#6d1a36" stroke-width="2"/>' +
        '<rect class="win" x="120" y="88" width="22" height="22" rx="2" fill="#ffd98a" stroke="#6d1a36" stroke-width="2"/>' +
        '<circle cx="64" cy="122" r="4" fill="#e0405f"/><circle cx="74" cy="126" r="4" fill="#f08aa4"/><circle cx="134" cy="124" r="4" fill="#e0405f"/><circle cx="144" cy="127" r="4" fill="#f08aa4"/>' +
        '<text class="hh" x="150" y="18" font-size="18" fill="#d0486e">❤</text></svg>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    ripple: function (s, i) {
      return '<div class="rip rv" style="--d:0s"><span style="--rd:0s"></span><span style="--rd:1.4s"></span><span style="--rd:2.8s"></span>' +
        '<svg viewBox="0 0 100 92"><use href="#heartSym"/></svg></div>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    wish: function (s, i) {
      return '<div class="shoot"></div>' + head(s, i) + P(s.p[0], .45) +
        '<div class="chips">' + s.items.map(function (m, k) {
          return '<span class="chip rv" style="--d:' + (.7 + k * .18) + 's">✦ ' + m + '</span>';
        }).join("") + '</div>' + P(s.p[1], 1.6);
    },
    ecg: function (s, i) {
      return '<svg class="ecgheart rv" viewBox="0 0 100 92" style="--d:0s"><use href="#heartSym"/></svg>' +
        '<svg class="ecg rv" viewBox="0 0 300 80" style="--d:.1s"><path pathLength="100" d="M0 40 H60 L72 40 L84 10 L98 70 L110 24 L120 40 H180 L192 40 L204 4 L218 76 L230 30 L240 40 H300"/></svg>' +
        head(s, i) + P(s.p[0], .45) + P(s.p[1], .75);
    },
    counter: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="count rv" id="count" style="--d:.7s">0</div><div class="countl rv" style="--d:.8s">marta</div>' + P(s.p[1], 1);
    },
    envelope: function (s, i) {
      return head(s, i) + P(s.p[0], .45) +
        '<div class="env rv" data-env style="--d:.7s"><div class="e-back"></div><div class="e-letter">Senga ❤️</div><div class="e-front"></div><div class="e-flap"></div><div class="e-seal">❤</div></div>' +
        '<p class="tap rv" style="--d:.9s">muhrni bosib ko\'r 💌</p>' + P(s.p[1], 1.1);
    }
  };

  function finalHTML() {
    var words = FINAL_TEXT.split(" ");
    var base = 2.0, step = .1;
    var spans = words.map(function (w, k) {
      return '<span class="fw' + (k === 0 ? " first" : "") + '" style="--wd:' + (base + k * step).toFixed(2) + 's">' + w + "</span>";
    }).join(" ");
    var sd = (base + words.length * step + .6).toFixed(2);
    return '<div class="fparts" id="fparts"></div><div class="inner">' +
      '<svg class="bigh" viewBox="0 0 100 92"><use href="#heartSym"/></svg>' +
      '<p class="letter">' + spans + '</p>' +
      '<div class="sign" style="--sd:' + sd + 's">' +
      '<div class="l1"><span class="wr">Sizni sevuvchi erjoningiz,</span></div>' +
      '<div class="l2"><span class="wr" style="--o:1.7s">MAQSUDBEK ❤️</span></div>' +
      '<svg class="flourish" viewBox="0 0 200 14"><path pathLength="100" d="M2 8 C40 -2 70 14 100 7 S160 0 198 8"/></svg>' +
      '</div></div>';
  }

  /* ---------------- Sahifalarni yig'ish ---------------- */
  var stage = $("#stage");
  var slides = [];
  DATA.forEach(function (s, i) {
    var el = document.createElement("section");
    el.className = "slide" + (s.theme ? " " + s.theme : "");
    el.setAttribute("aria-label", pad(i + 1) + ". " + s.title);
    el.innerHTML = '<div class="inner">' + L[s.layout](s, i) + "</div>";
    stage.appendChild(el);
    slides.push(el);
  });
  var fin = document.createElement("section");
  fin.className = "slide final";
  fin.setAttribute("aria-label", "21. Yakuniy maktub");
  fin.innerHTML = finalHTML();
  stage.appendChild(fin);
  slides.push(fin);
  fillFX($("#fparts", fin), 16, 14, 26);

  var TOTAL = slides.length; // 21
  var cur = -1, busy = false;
  var prevBtn = $("#prev"), nextBtn = $("#next");

  /* Interaktiv elementlar */
  stage.addEventListener("click", function (e) {
    var f = e.target.closest("[data-flip]");
    if (f) f.classList.toggle("on");
    var v = e.target.closest("[data-env]");
    if (v) v.classList.toggle("open");
  });

  function runCounter() {
    var el = $("#count"); if (!el) return;
    var t0 = null, dur = 2600;
    function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var v = Math.round(1000 * (1 - Math.pow(1 - k, 3)));
      el.textContent = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      if (k < 1) requestAnimationFrame(step);
    }
    el.textContent = "0";
    setTimeout(function () { requestAnimationFrame(step); }, 900);
  }

  function playFinal() {
    fin.classList.remove("play");
    void fin.offsetWidth;
    fin.classList.add("play");
  }

  function updateUI() {
    $("#progressText").textContent = pad(cur + 1) + " / " + TOTAL;
    $("#bar").style.width = ((cur + 1) / TOTAL * 100) + "%";
    prevBtn.disabled = cur === 0;
    if (cur === TOTAL - 1) nextBtn.textContent = "↺ Boshidan";
    else if (cur === TOTAL - 2) nextBtn.textContent = "Yakuniy maktub 💌";
    else nextBtn.textContent = "Keyingisi →";
  }

  function show(n) {
    var from = cur;
    slides.forEach(function (s, i) {
      s.classList.toggle("active", i === n);
      s.classList.toggle("before", i < n);
    });
    cur = n;
    slides[n].scrollTop = 0;
    if (from === TOTAL - 1 && n !== TOTAL - 1) fin.classList.remove("play");
    updateUI();
    if (n === TOTAL - 1) playFinal();
    if (DATA[n] && DATA[n].layout === "counter") runCounter();
  }

  function go(n) {
    if (busy || n < 0 || n >= TOTAL || n === cur) return;
    busy = true;
    var toFinal = (n === TOTAL - 1 && cur === TOTAL - 2);
    if (toFinal) {
      var b = $("#burst");
      b.classList.remove("out"); b.classList.add("go");
      setTimeout(function () { show(n); }, 800);
      setTimeout(function () { b.classList.add("out"); }, 1000);
      setTimeout(function () { b.classList.remove("go", "out"); busy = false; }, 2000);
    } else {
      show(n);
      setTimeout(function () { busy = false; }, 900);
    }
  }

  nextBtn.addEventListener("click", function () { go(cur === TOTAL - 1 ? 0 : cur + 1); });
  prevBtn.addEventListener("click", function () { go(cur - 1); });
  document.addEventListener("keydown", function (e) {
    if ($("#app").hidden) return;
    if (e.key === "ArrowRight") go(cur === TOTAL - 1 ? cur : cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });

  /* Surib o'tish (swipe) */
  var tx = 0, ty = 0;
  stage.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) go(cur === TOTAL - 1 ? cur : cur + 1); else go(cur - 1);
    }
  }, { passive: true });
})();
