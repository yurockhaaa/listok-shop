var $ = function (s, r) {
  return (r || document).querySelector(s);
};

var $$ = function (s, r) {
  return [].slice.call((r || document).querySelectorAll(s));
};

var IC = { pen:"🖊️", notebook:"📓", pencil:"✏️", organizer:"🗂️", school:"🎒", sketch:"🎨", marker:"🖍️", glue:"🧴" };

function svg(t, description) {
  var labels = {
    pen:"Набор ярких гелевых ручек",
    notebook:"Блокнот в мягкой обложке",
    pencil:"Цветные карандаши",
    organizer:"Настольный органайзер",
    school:"Школьный набор канцелярии",
    sketch:"Скетчбук для рисования",
    marker:"Пастельные текстовыделители",
    glue:"Клей-карандаш для бумаги"
  };
  var label = description || labels[t] || "Канцелярские товары для учёбы, работы и творчества";
  return '<svg viewBox="0 0 200 160" role="img" aria-label="' + label.replace(/&/g,"&amp;").replace(/\"/g,"&quot;").replace(/</g,"&lt;") + '" focusable="false"><text x="100" y="112" text-anchor="middle" font-size="100" aria-hidden="true">' + (IC[t] || "📎") + '</text></svg>';
}

var P = [
  { id: 1, n: "Набор гелевых ручек ColorLine, 12 шт.", c: "Ручки и карандаши", t: "pen", p: 390, o: 490, r: 4.9, h: 35, tag: "Хит" },
  { id: 2, n: "Блокнот «Тёплые заметки» А5", c: "Бумага и блокноты", t: "notebook", p: 490, o: 590, r: 4.8, h: 145, tag: "Новинка" },
  { id: 3, n: "Карандаши цветные ArtBox, 24 цвета", c: "Рисование", t: "pencil", p: 590, o: 690, r: 4.9, h: 55, tag: "Для творчества" },
  { id: 4, n: "Органайзер настольный «Порядок»", c: "Организация", t: "organizer", p: 890, o: 1090, r: 4.7, h: 190, tag: "−18%" },
  { id: 5, n: "Школьный набор «Старт», 8 предметов", c: "Школьные наборы", t: "school", p: 1290, o: 1490, r: 4.8, h: 225, tag: "Комплект" },
  { id: 6, n: "Скетчбук «Мой мир», 80 листов", c: "Творчество", t: "sketch", p: 650, o: 750, r: 4.9, h: 275, tag: "Выбор недели" },
  { id: 7, n: "Текстовыделители Pastel, 6 цветов", c: "Ручки и карандаши", t: "marker", p: 450, o: 520, r: 4.6, h: 95, tag: "Нежные цвета" },
  { id: 8, n: "Клей-карандаш Office, 21 г", c: "Офисные мелочи", t: "glue", p: 150, o: 190, r: 4.7, h: 315, tag: "Для школы и офиса" }
];

var ADV = [
  ["✏️", "Всё для учёбы", "Собрали нужные мелочи для школы, университета и домашних заданий в одном месте."],
  ["🎨", "Товары для творчества", "Бумага, скетчбуки и материалы, с которыми приятно пробовать новое."],
  ["📦", "Аккуратная упаковка", "Заказы собираем внимательно, чтобы блокноты и бумага приехали в хорошем состоянии."],
  ["💚", "Понятные цены", "Показываем стоимость и состав наборов без мелкого шрифта и сюрпризов."],
  ["🖇️", "Удобный выбор", "Можно отфильтровать каталог, сравнить товары и сохранить понравившееся."],
  ["☀️", "Для разных задач", "Есть базовые принадлежности для офиса и яркие вещи для творческих идей."]
];

var RV = [
  ["Анна Морозова", "Заказывала блокнот и ручки для учёбы. Всё аккуратно упаковано, цвета вживую очень приятные.", 5],
  ["Дмитрий Волков", "Взял органайзер на рабочий стол. Наконец-то все мелочи лежат на своих местах.", 5],
  ["Екатерина Лебедева", "Понравился набор карандашей, оттенки яркие и хорошо ложатся на бумагу. Ребёнок доволен.", 5],
  ["Сергей Новиков", "Хороший выбор базовой канцелярии. Заказ собрали быстро, ничего не помялось.", 4]
];

var FQ = [
  ["Как выбрать товары для школы?", "Ориентируйтесь на список от школы и возраст ребёнка. Для удобства можно выбрать готовый набор или собрать корзину самостоятельно."],
  ["Можно ли заказать несколько товаров вместе?", "Да, добавьте нужные позиции в корзину. Количество каждого товара можно менять прямо в корзине."],
  ["Как ухаживать за блокнотами и бумагой?", "Храните бумажные изделия в сухом месте и не оставляйте их под прямыми солнечными лучами."],
  ["Есть ли товары для рисования?", "В каталоге есть скетчбуки, цветные карандаши и другие принадлежности для творческих занятий."],
  ["Как узнать статус заказа?", "В учебной версии сайта оформленные заказы сохраняются в личном кабинете. Это демонстрационный режим без реальной доставки."],
  ["Как с вами связаться?", "Наш адрес: г. Москва, ул. Лесная, д. 7. Телефон +7 (495) 123-45-67, почта hello@listok-shop.ru."]
];

var money = function (n) {
  return n.toLocaleString("ru-RU") + " ₽";
};

var stars = function (n) {
  return "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
};

/* состояние */
var S = { user: null, cart: [], orders: [], fav: [], compare: [] };

function save() {
  try {
    localStorage.setItem("listok_state_v1", JSON.stringify(S));
  } catch (e) {}
}

try {
  var d = JSON.parse(localStorage.getItem("listok_state_v1") || "null");
  if (d) S = Object.assign({ user: null, cart: [], orders: [], fav: [], compare: [] }, d);
} catch (e) {}

function toast(t) {
  var e = $("#toast");
  e.textContent = t;
  e.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(function () {
    e.classList.remove("on");
  }, 1800);
}


var PD = {
  1:"Набор из двенадцати гелевых ручек с тонким пишущим узлом. Подходит для конспектов, заметок и оформления ежедневника.",
  2:"Компактный блокнот формата А5 с приятной обложкой. Подойдёт для списков дел, лекций и личных записей.",
  3:"Набор из 24 цветных карандашей для раскрашивания, скетчей и школьных проектов. Удобно хранить в коробке.",
  4:"Настольный органайзер с несколькими отделениями для ручек, ножниц, стикеров и других мелочей.",
  5:"Готовый комплект из восьми базовых принадлежностей для учёбы. Можно взять с собой в школу или на дополнительные занятия.",
  6:"Скетчбук на 80 листов для зарисовок, идей и небольших творческих проектов. Подойдёт для карандашей и ручек.",
  7:"Шесть текстовыделителей в мягких пастельных оттенках. Помогают выделять важное в конспектах и документах.",
  8:"Клей-карандаш весом 21 г для бумаги и картона. Удобный формат для пенала, офиса и домашних поделок."
};
function productModal(id) {
  var p=P.filter(function(x){return x.id==id})[0]; if(!p) return;
  var box=$("#productbody");
  box.innerHTML='<button class="modal-x" data-close-product>✕</button><div class="detail"><div class="pimg" style="--h:'+p.h+'">'+svg(p.t, p.n + '. ' + PD[p.id])+'</div><div><small>'+p.c+'</small><h2>'+p.n+'</h2><div class="stars">'+stars(p.r)+' '+p.r+'</div><p>'+PD[p.id]+'</p><div class="pr"><b>'+money(p.p)+'</b><s>'+money(p.o)+'</s></div><p class="detail-meta">Качественная упаковка · Удобный заказ · Поддержка магазина</p><div class="card-actions"><button class="btn p" data-a="'+p.id+'">Добавить в корзину</button><button class="btn" data-f="'+p.id+'">♡ В избранное</button><button class="btn" data-compare="'+p.id+'">⇄ Сравнить</button></div></div></div>';
  $("#productModal").classList.add("on");
}
function showFavorites() {
  var items=P.filter(function(p){return S.fav.indexOf(p.id)>-1;});
  $("#favbody").innerHTML='<button class="modal-x" data-close-fav>✕</button><h2>Избранные товары</h2>'+(items.length?'<div class="grid">'+items.map(card).join("")+'</div>':'<p>Пока нет избранных товаров. Нажмите ♡ на карточке товара.</p>');
  $("#favModal").classList.add("on");
}
function showCompare() {
  var items=P.filter(function(p){return S.compare.indexOf(p.id)>-1;});
  $("#comparebody").innerHTML='<button class="modal-x" data-close-compare>✕</button><h2>Сравнение товаров</h2>'+(items.length?'<div class="compare-grid">'+items.map(function(p){return '<div class="compare-item"><h3>'+p.n+'</h3><p>'+p.c+'</p><b>'+money(p.p)+'</b><p>Рейтинг: '+p.r+'/5</p><p>'+PD[p.id]+'</p><button class="btn" data-rcompare="'+p.id+'">Убрать</button></div>';}).join("")+'</div>':'<p>Добавьте товары к сравнению кнопкой ⇄ в каталоге.</p>');
  $("#compareModal").classList.add("on");
}

/* рендер */
$$("[data-i]").forEach(function (e) {
  e.innerHTML = svg(e.dataset.i);
});

function card(p) {
  var f = S.fav.indexOf(p.id) > -1;
  return (
    '<article class="card">' +
      '<div class="pimg" style="--h:' + p.h + '" data-view="' + p.id + '" role="button" tabindex="0" aria-label="Открыть ' + p.n + '">' +
        svg(p.t, p.n + ". " + PD[p.id]) +
        (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
        '<button class="fv' + (f ? ' on' : '') + '" data-f="' + p.id + '" aria-label="В избранное">' + (f ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="pb">' +
        '<small>' + p.c + '</small>' +
        '<h3><button class="titlelink" data-view="' + p.id + '">' + p.n + '</button></h3>' +
        '<div class="stars">' + stars(p.r) + ' <small>' + String(p.r).replace(".", ",") + '</small></div>' +
        '<div class="pr"><b>' + money(p.p) + '</b><s>' + money(p.o) + '</s></div>' +
        '<div class="card-actions"><button class="btn p" data-a="' + p.id + '">В корзину</button><button class="btn compare-add" data-compare="' + p.id + '" aria-label="Сравнить товар">⇄</button><button class="btn" data-view="' + p.id + '">Подробнее</button></div>' +
      '</div>' +
    '</article>'
  );
}

if ($("#hits")) {
  $("#hits").innerHTML = P
    .filter(function (p) { return p.r >= 4.8; })
    .slice(0, 4)
    .map(card)
    .join("");
}

var CATS = ["Все"].concat(
  P.map(function (p) { return p.c; })
   .filter(function (c, i, a) { return a.indexOf(c) === i; })
);

var EM = { "Ручки и карандаши": "🖊️", "Бумага и блокноты": "📓", "Рисование": "🎨", "Организация": "🗂️", "Школьные наборы": "🎒", "Творчество": "✂️", "Офисные мелочи": "📎" };

if ($("#cats")) {
  $("#cats").innerHTML = CATS
    .slice(1)
    .map(function (c) {
      return '<div class="cat" data-cat="' + c + '" tabindex="0"><span>' + EM[c] + '</span>' + c + '</div>';
    })
    .join("");
}

var cur = "Все", q = "";

function normalizeSearch(value) {
  return String(value || "").toLocaleLowerCase("ru-RU").replace(/ё/g, "е").trim();
}

if ($("#bar")) {
  $("#bar").innerHTML =
    CATS.map(function (c) {
      return '<button class="chip" data-c="' + c + '">' + c + '</button>';
    }).join("") +
    '<input id="q" type="search" placeholder="Поиск по каталогу" aria-label="Поиск">';
}

function list() {
  var r = P.filter(function (p) {
    var hay = normalizeSearch(p.n + " " + p.c + " " + (PD[p.id] || ""));
    return (cur == "Все" || p.c == cur) && hay.indexOf(normalizeSearch(q)) > -1;
  });

  $("#all").innerHTML = r.map(card).join("");
  $("#empty").style.display = r.length ? "none" : "block";

  $$(".chip").forEach(function (c) {
    c.classList.toggle("on", c.dataset.c == cur);
  });
}

$$("[data-adv]").forEach(function (e) {
  e.innerHTML = ADV
    .slice(0, +e.dataset.adv)
    .map(function (a) {
      var photos = [
        "assets/advantage-1.svg", "assets/advantage-2.svg", "assets/advantage-3.svg",
        "assets/advantage-4.svg", "assets/advantage-5.svg", "assets/advantage-6.svg"
      ];
      var idx = ADV.indexOf(a);
      return '<article class="fc adv-card"><img class="adv-photo" src="' + photos[idx] + '" alt="' + a[1] + '" loading="lazy"><div class="adv-copy"><div class="e">' + a[0] + '</div><h3>' + a[1] + '</h3><p>' + a[2] + '</p></div></article>';
    })
    .join("");
});

$$("[data-rv]").forEach(function (e) {
  e.innerHTML = RV
    .slice(0, 3)
    .map(function (r) {
      return (
        '<div class="rv">' +
          '<div class="stars">' + stars(r[2]) + '</div>' +
          '<p>' + r[1] + '</p>' +
          '<div class="who">' +
            '<div class="av">' + r[0].split(" ").map(function (w) { return w[0]; }).join("") + '</div>' +
            '<div><b>' + r[0] + '</b><small>Проверенная покупка</small></div>' +
          '</div>' +
        '</div>'
      );
    })
    .join("");
});

$$("[data-faq]").forEach(function (e) {
  e.innerHTML = FQ
    .map(function (f) {
      return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
    })
    .join("");
});

/* роутер */
function route() {
  var h = document.body.dataset.page;

  $$("nav a").forEach(function (a) {
    a.classList.toggle("on", a.dataset.p == h);
  });

  if (h == "products") {
    var params = new URLSearchParams(location.search);
    var c = params.get("cat");
    if (c && CATS.indexOf(c) > -1) cur = c;
    q = normalizeSearch(params.get("q") || "");
    var catalogSearch = $("#q");
    if (catalogSearch) catalogSearch.value = params.get("q") || "";
    list();
  }
}

/* тема */
function eff() {
  var t = document.documentElement.dataset.theme;
  return t || "light";
}

function setT(t) {
  document.documentElement.dataset.theme = t;
  $("#th").textContent = t == "dark" ? "☀️" : "🌙";

  try {
    localStorage.setItem("tt", t);
  } catch (e) {}
}

try {
  var tt = localStorage.getItem("tt");
  if (tt) document.documentElement.dataset.theme = tt;
} catch (e) {}

$("#th").onclick = function () {
  setT(eff() == "dark" ? "light" : "dark");
};

$("#th").textContent = eff() == "dark" ? "☀️" : "🌙";

/* корзина */
function cart() {
  var n = S.cart.reduce(function (a, c) { return a + c.q; }, 0);
  $("#cc").textContent = n;

  var b = $("#drb"),
      f = $("#drf");

  if (!S.cart.length) {
    b.innerHTML = '<p style="color:var(--mt);padding:30px 0">Корзина пуста. Добавьте товары из каталога.</p>';
    f.innerHTML = "";
    save();
    return;
  }

  var tot = 0;

  b.innerHTML = S.cart
    .map(function (c) {
      var p = P[c.id - 1];
      tot += p.p * c.q;

      return (
        '<div class="li">' +
          '<div><b>' + p.n + '</b><small>' + money(p.p) + ' × ' + c.q + '</small></div>' +
          '<div class="row" style="gap:6px;flex-wrap:nowrap">' +
            '<button class="ib" data-m="' + c.id + '">−</button>' +
            '<button class="ib" data-pl="' + c.id + '">+</button>' +
          '</div>' +
        '</div>'
      );
    })
    .join("");

  f.innerHTML =
    '<div class="li" style="border:0"><b>Итого</b><b>' + money(tot) + '</b></div>' +
    '<button class="btn p" style="width:100%" id="buy">Оформить заказ</button>';

  save();
}

function add(id) {
  var c = S.cart.filter(function (x) { return x.id == id; })[0];

  c ? c.q++ : S.cart.push({ id: id, q: 1 });

  cart();
  toast("Товар добавлен в корзину");
}

/* кабинет */
function accUI() {
  var u = S.user,
      b = $("#accbody");

  $("#accn").textContent = u ? u.name.split(" ")[0] : "Войти";

  if (!u) {
    b.innerHTML =
      '<h2>Личный кабинет</h2>' +
      '<p style="color:var(--mt);margin:0">Войдите, чтобы видеть заказы и избранное.</p>' +
      '<div class="tabs"><button class="on" data-t="in">Вход</button><button data-t="up">Регистрация</button></div>' +
      '<form id="af">' +
        '<div id="nm" style="display:none"><label for="an">Имя</label><input id="an" placeholder="Иван Иванов"></div>' +
        '<label for="ae">Почта</label><input id="ae" type="email" required placeholder="you@mail.ru">' +
        '<label for="ap">Пароль</label><input id="ap" type="password" required minlength="4" placeholder="Не менее 4 символов">' +
        '<button class="btn p" style="width:100%;margin-top:20px" id="as">Войти</button>' +
      '</form>' +
      '<button class="btn" style="width:100%;margin-top:10px" data-x>Закрыть</button>';
    return;
  }

  var o = S.orders.length
    ? S.orders
        .map(function (x) {
          return (
            '<div class="li">' +
              '<div><b>Заказ №' + x.id + '</b><small>' + x.d + ' · ' + x.n + ' поз.</small></div>' +
              '<div style="text-align:right"><b>' + money(x.s) + '</b><small style="color:var(--ok)">В обработке</small></div>' +
            '</div>'
          );
        })
        .join("")
    : '<p style="color:var(--mt)">Заказов пока нет. Оформите первый в каталоге.</p>';

  b.innerHTML =
    '<div class="who" style="margin-bottom:14px">' +
      '<div class="av">' + u.name[0] + '</div>' +
      '<div><b>' + u.name + '</b><small>' + u.email + '</small></div>' +
    '</div>' +
    '<div class="row" style="margin:14px 0">' +
      '<div class="st" style="flex:1;padding:14px"><b style="font-size:24px">' + S.orders.length + '</b><span>заказов</span></div>' +
      '<div class="st" style="flex:1;padding:14px"><b style="font-size:24px">' + S.fav.length + '</b><span>в избранном</span></div>' +
    '</div>' +
    '<h3 style="font-size:18px">История заказов</h3>' + o +
    '<div class="row" style="margin-top:20px">' +
      '<button class="btn" data-out style="flex:1">Выйти</button>' +
      '<button class="btn p" data-x style="flex:1">Закрыть</button>' +
    '</div>';
}

/* события */
document.addEventListener("click", function (e) {
  var t = e.target.closest("button,.cat,a,[data-view]");
  if (!t) return;

  if (t.dataset.a) add(+t.dataset.a);
  if (t.dataset.view) productModal(+t.dataset.view);
  if (t.dataset.compare) {
    var ci=S.compare.indexOf(+t.dataset.compare);
    if(ci>-1){S.compare.splice(ci,1);toast("Удалено из сравнения");}
    else if(S.compare.length>=4){toast("Можно сравнить не более 4 товаров");}
    else {S.compare.push(+t.dataset.compare);toast("Добавлено к сравнению");}
    save();
  }
  if (t.dataset.rcompare) { S.compare=S.compare.filter(function(x){return x!=+t.dataset.rcompare;}); save(); showCompare(); }
  if (t.dataset.closeProduct!==undefined) $("#productModal").classList.remove("on");
  if (t.dataset.closeFav!==undefined) $("#favModal").classList.remove("on");
  if (t.dataset.closeCompare!==undefined) $("#compareModal").classList.remove("on");
  if (t.id=="favb") showFavorites();
  if (t.id=="compareb") showCompare();

  if (t.dataset.f) {
    var i = S.fav.indexOf(+t.dataset.f);
    i > -1 ? S.fav.splice(i, 1) : S.fav.push(+t.dataset.f);
    save();
    t.classList.toggle("on");
    t.textContent = i > -1 ? "♡" : "♥";
    accUI();
  }

  if (t.dataset.c) {
    cur = t.dataset.c;
    list();
  }

  if (t.dataset.cat) {
    cur = t.dataset.cat;
    location.href = "products.html?cat=" + encodeURIComponent(cur);
  }

  if (t.dataset.m) {
    var c = S.cart.filter(function (x) { return x.id == t.dataset.m; })[0];
    if (--c.q < 1) S.cart.splice(S.cart.indexOf(c), 1);
    cart();
  }

  if (t.dataset.pl) add(+t.dataset.pl);

  if (t.dataset.t) {
    $$(".tabs button").forEach(function (b) {
      b.classList.toggle("on", b == t);
    });

    var up = t.dataset.t == "up";
    $("#nm").style.display = up ? "block" : "none";
    $("#as").textContent = up ? "Создать аккаунт" : "Войти";
  }

  if (t.dataset.x !== undefined) $("#acc").classList.remove("on");

  if (t.dataset.out !== undefined) {
    S.user = null;
    save();
    accUI();
    toast("Вы вышли из аккаунта");
  }

  if (t.dataset.chat !== undefined) chat(true);

  if (t.id == "buy") {
    if (!S.user) {
      $("#dr").classList.remove("on");
      $("#acc").classList.add("on");
      toast("Войдите, чтобы оформить заказ");
      return;
    }

    var s = S.cart.reduce(function (a, c) {
      return a + P[c.id - 1].p * c.q;
    }, 0);

    S.orders.unshift({
      id: Math.floor(100000 + Math.random() * 899999),
      d: new Date().toLocaleDateString("ru-RU"),
      n: S.cart.reduce(function (a, c) { return a + c.q; }, 0),
      s: s
    });

    S.cart = [];
    cart();
    accUI();
    $("#dr").classList.remove("on");
    toast("Заказ оформлен, он появился в кабинете");
  }
});

var SITE_PAGES = [
  { title: "Главная", description: "Категории, популярные товары и новинки", url: "index.html", keywords: "главная популярное новинки канцелярия" },
  { title: "Товары и каталог", description: "Ручки, блокноты, бумага и товары для творчества", url: "products.html", keywords: "товары каталог ручки карандаши блокноты бумага рисование" },
  { title: "Контакты", description: "Адрес, телефон, почта и карта проезда", url: "advantages.html", keywords: "контакты адрес телефон почта карта как найти" },
  { title: "О нас", description: "Информация о магазине и контакты", url: "about.html", keywords: "о нас контакты адрес телефон почта" }
];

function siteSuggestions(value) {
  var box = $("#siteSearchSuggestions");
  if (!box) return;
  var term = normalizeSearch(value);
  if (!term) { box.innerHTML = ""; box.classList.remove("open"); return; }
  var matches = SITE_PAGES.filter(function (item) {
    return normalizeSearch(item.title + " " + item.description + " " + item.keywords).indexOf(term) > -1;
  }).slice(0, 3).map(function (item) {
    return { title: item.title, description: item.description, url: item.url };
  });
  P.forEach(function (product) {
    if (normalizeSearch(product.n + " " + product.c + " " + (PD[product.id] || "")).indexOf(term) > -1 && matches.length < 6) {
      matches.push({ title: product.n, description: "Товар · " + product.c, url: "products.html?q=" + encodeURIComponent(product.n) });
    }
  });
  if (!matches.length) matches.push({ title: "Искать в каталоге", description: "Показать товары по запросу «" + value + "»", url: "products.html?q=" + encodeURIComponent(value) });
  box.innerHTML = matches.map(function (item) {
    return '<a class="site-suggestion" role="option" href="' + item.url + '"><span class="suggestion-title">' + item.title + '</span><small>' + item.description + '</small></a>';
  }).join("");
  box.classList.add("open");
}

document.addEventListener("input", function (e) {
  if (e.target.id === "q") {
    q = normalizeSearch(e.target.value);
    if (document.body.dataset.page === "products") list();
  }
  if (e.target.id === "globalSearch") siteSuggestions(e.target.value);
});

document.addEventListener("click", function (e) {
  var wrap = e.target.closest ? e.target.closest(".site-search-wrap") : null;
  if (!wrap) { var box = $("#siteSearchSuggestions"); if (box) box.classList.remove("open"); }
});

document.addEventListener("submit", function (e) {
  if (e.target.id == "af") {
    e.preventDefault();

    var em = $("#ae").value,
        nm = $("#an").value.trim();

    S.user = { name: nm || em.split("@")[0], email: em };
    save();
    accUI();
    toast("Добро пожаловать, " + S.user.name + "!");
  }
});

$("#accb").onclick = function () {
  accUI();
  $("#acc").classList.add("on");
};

$("#acc").onclick = function (e) {
  if (e.target.id == "acc") e.target.classList.remove("on");
};
["productModal","favModal","compareModal"].forEach(function(id){
  var el=$("#"+id); if(el) el.addEventListener("click",function(e){if(e.target===el) el.classList.remove("on");});
});

$("#cartb").onclick = function () {
  $("#dr").classList.add("on");
};

$("#drx").onclick = function () {
  $("#dr").classList.remove("on");
};

$("#bg").onclick = function () {
  $("#nav").classList.toggle("open");
};

document.addEventListener("keydown", function (e) {
  if ((e.key === "Enter" || e.key === " ") && e.target && e.target.matches("[data-view], .cat") && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    if (e.target.dataset.view) productModal(+e.target.dataset.view);
    else if (e.target.dataset.cat) location.href = "products.html?cat=" + encodeURIComponent(e.target.dataset.cat);
  }
  if (e.target && (e.target.id === "globalSearch" || e.target.id === "q") && e.key === "Enter") {
    e.preventDefault();
    var val = e.target.value.trim();
    if (val && e.target.id === "globalSearch") {
      var firstSuggestion = $("#siteSearchSuggestions .site-suggestion");
      if (firstSuggestion) location.href = firstSuggestion.getAttribute("href");
      else location.href = "products.html?q=" + encodeURIComponent(val);
    } else if (val && e.target.id === "q") {
      q = normalizeSearch(val);
      list();
      history.replaceState(null, "", "products.html?q=" + encodeURIComponent(val));
    }
  }
  if (e.key == "Escape") {
    $("#acc").classList.remove("on");
    $("#dr").classList.remove("on");
    $("#cw").classList.remove("on");
    $("#productModal").classList.remove("on"); $("#favModal").classList.remove("on"); $("#compareModal").classList.remove("on");
    var suggestions = $("#siteSearchSuggestions"); if (suggestions) suggestions.classList.remove("open");
  }
});

/* чат */
var greeted = false;

function msg(t, c) {
  var m = document.createElement("div");
  m.className = "m " + c;
  m.textContent = t;
  $("#ms").appendChild(m);
  $("#ms").scrollTop = 1e5;
}

function chat(o) {
  $("#cw").classList.toggle("on", o);

  if (o && !greeted) {
    greeted = true;
    msg("Здравствуйте! Я консультант магазина «Листок». Помогу подобрать канцелярию для учёбы, работы или творчества. Что ищете?", "b");

    $("#qs").innerHTML = ["Что взять для школы?", "Товары для рисования", "Доставка", "Как оформить заказ?"]
      .map(function (x) {
        return '<button class="chip" type="button">' + x + '</button>';
      })
      .join("");
  }

  if (o) $("#ci").focus();
}

function reply(t) {
  t = t.toLowerCase();

  var R = [
    ["школ|пенал|учеб|список", "Для школы можно собрать базовый набор: ручки, карандаши, тетрадь, линейку и клей. В каталоге есть и готовый комплект «Старт»."],
    ["доставк|курьер|привез", "В учебной версии магазина доставка показана как пример сервиса. При оформлении демонстрационного заказа реальные отправления не создаются."],
    ["оплат|карт|рассроч|кредит", "Сейчас оформление заказа демонстрационное: данные об оплате не запрашиваются, а заказ сохраняется в личном кабинете."],
    ["вернут|возврат|обмен", "Для реального заказа условия возврата зависят от продавца. Этот сайт — учебный проект, поэтому покупка здесь не проводится."],
    ["цен|скидк|акци|дешев", "Цены и скидки указаны в карточках каталога. Иногда выгоднее выбрать готовый набор."],
    ["время|работ|график|часы|режим", "Сайт работает круглосуточно. Для учебного проекта отдельный график магазина не предусмотрен."],
    ["адрес|где|находит|карт|как добрат", "«Листок» — демонстрационный интернет-магазин. Заказы в реальную доставку не передаются."],
    ["телефон|позвон|связ|почт", "Напишите сообщение в чате — я постараюсь подсказать по ассортименту."],
    ["ручк|карандаш|блокнот|бумаг|тетрад|скетч|маркер|клей|органайзер|пенал|линейк|канцеляр|рисован", "В каталоге есть ручки, блокноты, карандаши, текстовыделители и принадлежности для творчества. Подскажите, для чего подбираете канцелярию?"],
    ["привет|здравств|добрый", "Здравствуйте! Чем могу помочь?"],
    ["спасибо|благодар", "Пожалуйста! Хороших покупок и вдохновения!"]
  ];

  for (var i = 0; i < R.length; i++) {
    if (new RegExp(R[i][0]).test(t)) return R[i][1];
  }

  return "Спасибо за сообщение! Я пока не нашёл точный ответ. Могу подсказать про каталог, канцелярию для школы, товары для рисования или оформление заказа.";
}

function send(t) {
  if (!t) return;

  msg(t, "u");

  var ty = document.createElement("div");
  ty.className = "m b";
  ty.textContent = "Печатает…";
  $("#ms").appendChild(ty);
  $("#ms").scrollTop = 1e5;

  setTimeout(function () {
    ty.remove();
    msg(reply(t), "b");
  }, 900);
}

$("#cfb").onclick = function () {
  chat(!$("#cw").classList.contains("on"));
};

$("#cx").onclick = function () {
  chat(false);
};

$("#cf").onsubmit = function (e) {
  e.preventDefault();
  var v = $("#ci").value.trim();
  $("#ci").value = "";
  send(v);
};

$("#qs").onclick = function (e) {
  if (e.target.classList.contains("chip")) {
    send(e.target.textContent);
    $("#qs").innerHTML = "";
  }
};

cart();
accUI();
route();

/* ===== Отзывы (модуль оставлен для совместимости с проектом) ===== */
(function () {
  const wrap = document.querySelector("[data-rv]");
  if (!wrap) return;

  const KEY = "listok_reviews_v1";
  const modal = document.getElementById("rvModal");
  const form = document.getElementById("rvForm");
  const stars = document.getElementById("rvStars");
  const ratingInput = document.getElementById("rvRating");
  const nameEl = document.getElementById("rvName");
  const textEl = document.getElementById("rvText");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));

  const load = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  };

  const save = (list) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  };

  const fmtDate = (ts) =>
    new Date(ts).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  function render() {
    const list = load().sort((a, b) => b.ts - a.ts);

    if (!list.length) {
      wrap.innerHTML = '<div class="rv-empty" style="grid-column:1/-1">Пока нет отзывов. Будьте первым!</div>';
      return;
    }

    wrap.innerHTML = list
      .map(
        (r) => `
      <article class="rv">
        <div class="rv-top">
          <span class="rv-name">${esc(r.name)}</span>
          <span class="rv-date">${esc(fmtDate(r.ts))}</span>
        </div>
        <div class="rv-rate" aria-label="Оценка: ${r.rating} из 5">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
        <p class="rv-text">${esc(r.text)}</p>
      </article>`
      )
      .join("");
  }

  function setRating(v) {
    ratingInput.value = v;

    stars.querySelectorAll(".star").forEach((b) => {
      b.classList.toggle("on", +b.dataset.v <= v);
    });
  }

  stars.addEventListener("click", (e) => {
    const b = e.target.closest(".star");
    if (b) setRating(+b.dataset.v);
  });

  stars.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") setRating(Math.min(5, +ratingInput.value + 1));
    if (e.key === "ArrowLeft") setRating(Math.max(1, +ratingInput.value - 1));
  });

  function openModal() {
    form.reset();
    setRating(5);
    modal.classList.add("open");
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => nameEl.focus(), 50);
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.style.display = "";
    document.body.style.overflow = "";
  }

  document.getElementById("rvOpen")?.addEventListener("click", openModal);
  document.getElementById("rvClose")?.addEventListener("click", closeModal);
  document.getElementById("rvCancel")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameEl.value.trim();
    const text = textEl.value.trim();
    const rating = +ratingInput.value || 5;

    if (name.length < 2) {
      nameEl.focus();
      nameEl.reportValidity();
      return;
    }

    if (text.length < 10) {
      textEl.setCustomValidity("Напишите хотя бы 10 символов");
      textEl.reportValidity();
      textEl.setCustomValidity("");
      return;
    }

    const list = load();
    list.push({ id: Date.now(), name, text, rating, ts: Date.now() });
    const stored = save(list);
    if (stored) {
      render();
    } else {
      wrap.innerHTML = list.slice(-3).reverse().map((r) => `
        <article class="rv">
          <div class="rv-top"><span class="rv-name">${esc(r.name)}</span><span class="rv-date">Только что</span></div>
          <div class="rv-rate" aria-label="Оценка: ${r.rating} из 5">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
          <p class="rv-text">${esc(r.text)}</p>
        </article>`).join("");
    }
    closeModal();

    if (window.toast) window.toast(stored ? "Спасибо за отзыв!" : "Отзыв добавлен до закрытия страницы");
  });

  render();
})();