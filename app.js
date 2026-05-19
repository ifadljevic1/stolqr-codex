const STORAGE_KEY = "stolqr-demo-state-v2";
const SUPABASE_URL = "https://fvjlqsoumblnjbyzijkb.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2amxxc291bWJsbmpieXppamtiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkwMzU1MTcsImV4cCI6MjA5NDYxMTUxN30.9BBqjFxbcsSeSK7TBD9aRfVoDx3ZuDiHkn0weKAEMts";

const languages = ["hr", "en", "de", "it"];

const copy = {
  hr: {
    menu: "Meni",
    cart: "Košarica",
    emptyCart: "Košarica je prazna.",
    note: "Napomena za konobara",
    notePlaceholder: "Npr. bez leda, više mlijeka...",
    payment: "Način plaćanja",
    selectPayment: "Odaberite način plaćanja kako biste mogli poslati narudžbu.",
    paymentRequired: "Odaberi način plaćanja prije slanja narudžbe.",
    cash: "Gotovina",
    card: "Kartica kod konobara",
    send: "Pošalji narudžbu",
    total: "Ukupno",
    table: "Stol",
    orderSent: "Narudžba je poslana.",
    stayOnScreen: "Ostanite na ovom ekranu kako biste vidjeli status narudžbe.",
    reviewTitle: "Hvala! Ako ste zadovoljni, ostavite recenziju.",
    reviewText: "Kad konobar označi narudžbu kao odrađenu, ovdje se prikazuju linkovi za recenziju.",
    noReviewLinks: "Ovaj kafić zasad nema dodane linkove za recenzije.",
    unavailable: "Trenutno nedostupno",
  },
  en: {
    menu: "Menu",
    cart: "Cart",
    emptyCart: "Your cart is empty.",
    note: "Note for the waiter",
    notePlaceholder: "E.g. no ice, extra milk...",
    payment: "Payment method",
    selectPayment: "Choose a payment method before sending the order.",
    paymentRequired: "Choose a payment method before sending the order.",
    cash: "Cash",
    card: "Card at table",
    send: "Send order",
    total: "Total",
    table: "Table",
    orderSent: "Order sent.",
    stayOnScreen: "Stay on this screen to follow your order status.",
    reviewTitle: "Thank you! If you enjoyed your visit, leave a review.",
    reviewText: "When the waiter completes the order, review links appear here.",
    noReviewLinks: "This cafe has not added review links yet.",
    unavailable: "Currently unavailable",
  },
  de: {
    menu: "Karte",
    cart: "Warenkorb",
    emptyCart: "Der Warenkorb ist leer.",
    note: "Notiz für den Kellner",
    notePlaceholder: "Z. B. ohne Eis, mehr Milch...",
    payment: "Zahlungsart",
    selectPayment: "Wählen Sie eine Zahlungsart, bevor Sie die Bestellung senden.",
    paymentRequired: "Wählen Sie eine Zahlungsart, bevor Sie die Bestellung senden.",
    cash: "Bar",
    card: "Karte am Tisch",
    send: "Bestellung senden",
    total: "Gesamt",
    table: "Tisch",
    orderSent: "Bestellung gesendet.",
    stayOnScreen: "Bleiben Sie auf diesem Bildschirm, um den Status zu verfolgen.",
    reviewTitle: "Danke! Wenn Sie zufrieden sind, hinterlassen Sie eine Bewertung.",
    reviewText: "Wenn die Bestellung abgeschlossen ist, erscheinen hier Bewertungslinks.",
    noReviewLinks: "Dieses Café hat noch keine Bewertungslinks hinzugefügt.",
    unavailable: "Derzeit nicht verfügbar",
  },
  it: {
    menu: "Menu",
    cart: "Carrello",
    emptyCart: "Il carrello è vuoto.",
    note: "Nota per il cameriere",
    notePlaceholder: "Es. senza ghiaccio, più latte...",
    payment: "Metodo di pagamento",
    selectPayment: "Scegli un metodo di pagamento prima di inviare l'ordine.",
    paymentRequired: "Scegli un metodo di pagamento prima di inviare l'ordine.",
    cash: "Contanti",
    card: "Carta al tavolo",
    send: "Invia ordine",
    total: "Totale",
    table: "Tavolo",
    orderSent: "Ordine inviato.",
    stayOnScreen: "Rimani su questa schermata per seguire lo stato dell'ordine.",
    reviewTitle: "Grazie! Se ti sei trovato bene, lascia una recensione.",
    reviewText: "Quando il cameriere completa l'ordine, qui appaiono i link per la recensione.",
    noReviewLinks: "Questo locale non ha ancora aggiunto link per le recensioni.",
    unavailable: "Attualmente non disponibile",
  },
};

let demoCafe = {
  id: "cafe_demo",
  name: "Demo Bar Centar",
  slug: "demo-bar-centar",
  currency: "EUR",
  reviewLinks: {
    google: "https://google.com/search?q=Demo+Bar+Centar+recenzija",
    tripadvisor: "https://tripadvisor.com",
  },
  tables: [
    { id: "table_1", code: "stol-1", label: "Stol 1" },
    { id: "table_2", code: "stol-2", label: "Stol 2" },
    { id: "table_3", code: "stol-3", label: "Terasa 3" },
  ],
};

let menuCategories = [
  {
    id: "coffee",
    names: { hr: "Kave", en: "Coffee", de: "Kaffee", it: "Caffè" },
    description: {
      hr: "Klasici za početak dana.",
      en: "Classics for the start of the day.",
      de: "Klassiker für den Start in den Tag.",
      it: "Classici per iniziare la giornata.",
    },
  },
  {
    id: "soft",
    names: { hr: "Sokovi", en: "Soft drinks", de: "Säfte", it: "Bibite" },
    description: {
      hr: "Hladna pića za stol.",
      en: "Cold drinks for the table.",
      de: "Kalte Getränke für den Tisch.",
      it: "Bevande fredde per il tavolo.",
    },
  },
  {
    id: "beer",
    names: { hr: "Piva", en: "Beer", de: "Bier", it: "Birre" },
    description: {
      hr: "Točena i boca.",
      en: "Draft and bottled.",
      de: "Vom Fass und aus der Flasche.",
      it: "Alla spina e in bottiglia.",
    },
  },
];

let menuItems = [
  {
    id: "espresso",
    categoryId: "coffee",
    price: 1.6,
    available: true,
    name: { hr: "Espresso", en: "Espresso", de: "Espresso", it: "Espresso" },
    description: {
      hr: "Kratka kava, intenzivan okus.",
      en: "Short coffee with an intense taste.",
      de: "Kurzer Kaffee mit intensivem Geschmack.",
      it: "Caffè corto dal gusto intenso.",
    },
  },
  {
    id: "cappuccino",
    categoryId: "coffee",
    price: 2.2,
    available: true,
    name: { hr: "Cappuccino", en: "Cappuccino", de: "Cappuccino", it: "Cappuccino" },
    description: {
      hr: "Espresso s mlijekom i pjenom.",
      en: "Espresso with milk and foam.",
      de: "Espresso mit Milch und Schaum.",
      it: "Espresso con latte e schiuma.",
    },
  },
  {
    id: "cedevita",
    categoryId: "soft",
    price: 2.4,
    available: true,
    name: { hr: "Cedevita", en: "Cedevita", de: "Cedevita", it: "Cedevita" },
    description: {
      hr: "Naranča ili limun.",
      en: "Orange or lemon.",
      de: "Orange oder Zitrone.",
      it: "Arancia o limone.",
    },
  },
  {
    id: "cola",
    categoryId: "soft",
    price: 2.8,
    available: true,
    name: { hr: "Cola 0.25 l", en: "Cola 0.25 l", de: "Cola 0,25 l", it: "Cola 0,25 l" },
    description: {
      hr: "Posluženo hladno.",
      en: "Served cold.",
      de: "Kalt serviert.",
      it: "Servita fredda.",
    },
  },
  {
    id: "lager",
    categoryId: "beer",
    price: 3.3,
    available: true,
    name: { hr: "Točeno pivo 0.5 l", en: "Draft beer 0.5 l", de: "Fassbier 0,5 l", it: "Birra alla spina 0,5 l" },
    description: {
      hr: "Svijetlo lager pivo.",
      en: "Light lager beer.",
      de: "Helles Lagerbier.",
      it: "Birra lager chiara.",
    },
  },
  {
    id: "craft",
    categoryId: "beer",
    price: 4.2,
    available: false,
    name: { hr: "Craft IPA", en: "Craft IPA", de: "Craft IPA", it: "Craft IPA" },
    description: {
      hr: "Trenutno čekamo novu isporuku.",
      en: "We are currently waiting for a new delivery.",
      de: "Wir warten derzeit auf eine neue Lieferung.",
      it: "Stiamo aspettando una nuova consegna.",
    },
  },
];

let state = loadState();
let toastTimer;
let supabaseReady = false;
let isSendingOrder = false;
let refreshTimer;

async function supabaseRequest(path, options = {}) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Supabase error ${response.status}`);
  }

  const text = await response.text();
  if (!text) return null;
  return JSON.parse(text);
}

async function loadSupabaseDemoData() {
  const cafes = await supabaseRequest("cafes?slug=eq.demo-bar-centar&select=*");
  const cafe = cafes[0];
  if (!cafe) throw new Error("Demo cafe not found");

  const [settingsRows, tableRows, categoryRows, itemRows] = await Promise.all([
    supabaseRequest(`cafe_settings?cafe_id=eq.${cafe.id}&select=*`),
    supabaseRequest(`tables?cafe_id=eq.${cafe.id}&select=*&order=label.asc`),
    supabaseRequest(`menu_categories?cafe_id=eq.${cafe.id}&select=*&order=sort_order.asc`),
    supabaseRequest(`menu_items?cafe_id=eq.${cafe.id}&select=*&order=sort_order.asc`),
  ]);

  const categoryIds = categoryRows.map((category) => category.id);
  const itemIds = itemRows.map((item) => item.id);

  const [categoryTranslationRows, itemTranslationRows] = await Promise.all([
    categoryIds.length
      ? supabaseRequest(`menu_category_translations?category_id=in.(${categoryIds.join(",")})&select=*`)
      : [],
    itemIds.length ? supabaseRequest(`menu_item_translations?menu_item_id=in.(${itemIds.join(",")})&select=*`) : [],
  ]);

  const settings = settingsRows[0] || {};
  demoCafe = {
    id: cafe.id,
    name: cafe.name,
    slug: cafe.slug,
    currency: cafe.currency,
    reviewLinks: {
      google: settings.google_review_url,
      tripadvisor: settings.tripadvisor_review_url,
    },
    tables: tableRows.map((table) => ({
      id: table.id,
      code: table.code,
      label: table.label,
    })),
  };

  menuCategories = categoryRows.map((category) => {
    const translations = categoryTranslationRows.filter((row) => row.category_id === category.id);
    return {
      id: category.id,
      names: translations.reduce((acc, row) => ({ ...acc, [row.language]: row.name }), {}),
      description: { hr: "", en: "", de: "", it: "" },
    };
  });

  menuItems = itemRows.map((item) => {
    const translations = itemTranslationRows.filter((row) => row.menu_item_id === item.id);
    return {
      id: item.id,
      categoryId: item.category_id,
      price: Number(item.price),
      available: item.is_available,
      name: translations.reduce((acc, row) => ({ ...acc, [row.language]: row.name }), {}),
      description: translations.reduce((acc, row) => ({ ...acc, [row.language]: row.description || "" }), {}),
    };
  });

  supabaseReady = true;
}

async function initApp() {
  renderLoading();
  try {
    await loadSupabaseDemoData();
  } catch (error) {
    supabaseReady = false;
    console.warn("Using local fallback data:", error);
  }
  await refreshOrders();
  render();
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  return {
    language: detectLanguage(),
    cart: {},
    paymentMethod: null,
    note: "",
    openCategories: { coffee: true },
    editingItemId: null,
    orders: [],
    currentOrderId: null,
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function detectLanguage() {
  const browserLang = (navigator.language || "hr").slice(0, 2).toLowerCase();
  return languages.includes(browserLang) ? browserLang : "hr";
}

function route() {
  const hash = window.location.hash || "#/";
  if (hash.startsWith("#/guest")) return "guest";
  if (hash.startsWith("#/staff")) return "staff";
  if (hash.startsWith("#/admin")) return "admin";
  if (hash.startsWith("#/order")) return "order";
  return "home";
}

function money(value) {
  return new Intl.NumberFormat("hr-HR", {
    style: "currency",
    currency: demoCafe.currency,
  }).format(value);
}

function t(key) {
  return copy[state.language]?.[key] || copy.hr[key] || key;
}

function itemText(item, field) {
  return item[field]?.[state.language] || item[field]?.hr || "";
}

function categoryText(category, field) {
  return category[field]?.[state.language] || category[field]?.hr || "";
}

function tableFromHash() {
  const params = new URLSearchParams((window.location.hash.split("?")[1] || ""));
  const code = params.get("table") || "stol-1";
  return demoCafe.tables.find((table) => table.code === code) || demoCafe.tables[0];
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => {
      const item = menuItems.find((candidate) => candidate.id === id);
      return item ? { item, quantity } : null;
    })
    .filter(Boolean);
}

function cartTotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
}

function setLanguage(language) {
  state.language = language;
  saveState();
  render();
}

function changeQty(itemId, delta) {
  const current = state.cart[itemId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete state.cart[itemId];
  } else {
    state.cart[itemId] = next;
  }
  saveState();
  render();
}

function setPayment(method) {
  state.paymentMethod = method;
  saveState();
  render();
}

function toggleCategory(categoryId) {
  state.openCategories = {
    ...(state.openCategories || {}),
    [categoryId]: !state.openCategories?.[categoryId],
  };
  saveState();
  render();
}

function setNote(value) {
  state.note = value;
  saveState();
}

async function addAdminItem(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const categoryId = formData.get("categoryId");
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price"));
  const editingItemId = state.editingItemId;

  if (!categoryId || !name || !Number.isFinite(price) || price <= 0) {
    showToast("Upiši kategoriju, naziv i ispravnu cijenu.");
    return;
  }

  if (!supabaseReady) {
    showToast("Supabase nije dostupan.");
    return;
  }

  try {
    if (editingItemId) {
      await supabaseRequest(`menu_items?id=eq.${editingItemId}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          category_id: categoryId,
          price,
          updated_at: new Date().toISOString(),
        }),
      });

      await upsertItemTranslation(editingItemId, "hr", name, description);
      state.editingItemId = null;
      showToast("Artikl je spremljen.");
    } else {
      const items = await supabaseRequest("menu_items", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          cafe_id: demoCafe.id,
          category_id: categoryId,
          price,
          currency: demoCafe.currency,
          is_available: true,
          sort_order: menuItems.filter((item) => item.categoryId === categoryId).length * 10 + 10,
        }),
      });

      await upsertItemTranslation(items[0].id, "hr", name, description);
      showToast("Artikl je dodan.");
    }

    form.reset();
    saveState();
    await loadSupabaseDemoData();
    render();
  } catch (error) {
    showToast("Artikl nije spremljen. Provjeri demo admin pravila.");
    console.error(error);
  }
}

async function upsertItemTranslation(itemId, language, name, description) {
  const existing = await supabaseRequest(
    `menu_item_translations?menu_item_id=eq.${itemId}&language=eq.${language}&select=id`,
  );

  if (existing[0]) {
    await supabaseRequest(`menu_item_translations?id=eq.${existing[0].id}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        name,
        description: description || null,
      }),
    });
    return;
  }

  await supabaseRequest("menu_item_translations", {
    method: "POST",
    body: JSON.stringify({
      menu_item_id: itemId,
      language,
      name,
      description: description || null,
    }),
  });
}

function editAdminItem(itemId) {
  state.editingItemId = itemId;
  saveState();
  render();
}

function cancelAdminEdit() {
  state.editingItemId = null;
  saveState();
  render();
}

async function toggleItemAvailability(itemId) {
  const item = menuItems.find((candidate) => candidate.id === itemId);
  if (!item || !supabaseReady) return;

  try {
    await supabaseRequest(`menu_items?id=eq.${itemId}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        is_available: !item.available,
        updated_at: new Date().toISOString(),
      }),
    });
    await loadSupabaseDemoData();
    showToast(item.available ? "Artikl je sakriven iz menija." : "Artikl je ponovno dostupan.");
    render();
  } catch (error) {
    showToast("Dostupnost nije spremljena.");
    console.error(error);
  }
}

async function sendOrder() {
  if (isSendingOrder) return;

  const entries = cartEntries();
  if (!entries.length) {
    showToast("Dodaj barem jedan artikl u košaricu.");
    return;
  }

  if (!state.paymentMethod) {
    showToast(t("paymentRequired"));
    return;
  }

  isSendingOrder = true;
  render();

  const table = tableFromHash();
  const order = {
    id: `ord_${Date.now()}`,
    cafeId: demoCafe.id,
    tableId: table.id,
    tableLabel: table.label,
    status: "new",
    paymentMethod: state.paymentMethod,
    guestLanguage: state.language,
    guestNote: state.note.trim(),
    totalAmount: cartTotal(),
    createdAt: new Date().toISOString(),
    completedAt: null,
    items: entries.map(({ item, quantity }) => ({
      id: item.id,
      name: itemText(item, "name"),
      quantity,
      unitPrice: item.price,
    })),
  };

  if (supabaseReady) {
    try {
      const savedOrders = await supabaseRequest("orders", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          cafe_id: demoCafe.id,
          table_id: table.id,
          status: "new",
          payment_method: state.paymentMethod,
          guest_language: state.language,
          guest_note: state.note.trim() || null,
          total_amount: cartTotal(),
        }),
      });

      const savedOrder = savedOrders[0];
      await supabaseRequest("order_items", {
        method: "POST",
        body: JSON.stringify(
          entries.map(({ item, quantity }) => ({
            order_id: savedOrder.id,
            menu_item_id: item.id,
            quantity,
            unit_price: item.price,
            item_name_snapshot: itemText(item, "name"),
          })),
        ),
      });

      order.id = savedOrder.id;
      order.createdAt = savedOrder.created_at;
    } catch (error) {
      showToast("Narudžba nije spremljena u Supabase. Provjeri demo pravila pristupa.");
      console.error(error);
      isSendingOrder = false;
      render();
      return;
    }
  }

  state.orders.unshift(order);
  state.currentOrderId = order.id;
  state.cart = {};
  state.note = "";
  state.paymentMethod = null;
  saveState();
  isSendingOrder = false;
  window.location.hash = `#/order/${order.id}`;
  showToast(t("orderSent"));
  render();
}

async function updateOrderStatus(orderId, status) {
  if (supabaseReady) {
    try {
      await supabaseRequest(`orders?id=eq.${orderId}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          status,
          completed_at: status === "completed" ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        }),
      });
    } catch (error) {
      showToast("Status nije spremljen u Supabase.");
      console.error(error);
      return;
    }
  }

  state.orders = state.orders.map((order) => {
    if (order.id !== orderId) return order;
    return {
      ...order,
      status,
      completedAt: status === "completed" ? new Date().toISOString() : order.completedAt,
    };
  });
  saveState();
  await refreshOrders();
  render();
}

async function resetDemo() {
  if (supabaseReady) {
    try {
      await supabaseRequest(`orders?cafe_id=eq.${demoCafe.id}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          status: "cancelled",
          updated_at: new Date().toISOString(),
        }),
      });
    } catch (error) {
      showToast("Demo narudžbe nisu očišćene u Supabaseu.");
      console.error(error);
      return;
    }
  }

  state.orders = [];
  state.cart = {};
  state.note = "";
  state.paymentMethod = null;
  state.currentOrderId = null;
  saveState();
  showToast("Demo narudžbe su obrisane.");
  render();
}

async function refreshOrders() {
  if (!supabaseReady) return;

  try {
    const rows = await supabaseRequest(
      `orders?cafe_id=eq.${demoCafe.id}&select=*,tables(label),order_items(*)&order=created_at.desc`,
    );
    state.orders = rows.map((order) => ({
      id: order.id,
      cafeId: order.cafe_id,
      tableId: order.table_id,
      tableLabel: order.tables?.label || "Stol",
      status: order.status,
      paymentMethod: order.payment_method,
      guestLanguage: order.guest_language,
      guestNote: order.guest_note || "",
      totalAmount: Number(order.total_amount),
      createdAt: order.created_at,
      completedAt: order.completed_at,
      items: (order.order_items || []).map((item) => ({
        id: item.menu_item_id,
        name: item.item_name_snapshot,
        quantity: item.quantity,
        unitPrice: Number(item.unit_price),
      })),
    }));
    saveState();
  } catch (error) {
    console.warn("Could not refresh Supabase orders:", error);
  }
}

function startAutoRefresh() {
  clearInterval(refreshTimer);
  const current = route();
  if (!supabaseReady || (current !== "staff" && current !== "order")) return;

  refreshTimer = setInterval(async () => {
    await refreshOrders();
    const nextRoute = route();
    if (nextRoute === "staff" || nextRoute === "order") render();
  }, 4000);
}

function showToast(message) {
  clearTimeout(toastTimer);
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  toastTimer = setTimeout(() => toast.remove(), 2600);
}

function nav() {
  const current = route();
  return `
    <header class="topbar">
      <a class="brand" href="#/" aria-label="Početna">
        <span class="brand-mark">QR</span>
        <span>
          <p class="brand-title">Stol QR</p>
          <p class="brand-subtitle">MVP demo za ${demoCafe.name}</p>
        </span>
      </a>
      <nav class="nav-actions" aria-label="Glavna navigacija">
        <a class="nav-link ${current === "guest" ? "active" : ""}" href="#/guest?table=stol-1">Gost</a>
        <a class="nav-link ${current === "staff" ? "active" : ""}" href="#/staff">Konobar</a>
        <a class="nav-link ${current === "admin" ? "active" : ""}" href="#/admin">Admin</a>
      </nav>
    </header>
  `;
}

function renderShell(content) {
  document.querySelector("#app").innerHTML = `
    <div class="app-shell">
      ${nav()}
      <main class="main">${content}</main>
    </div>
  `;
  bindUiActions();
  startAutoRefresh();
}

function bindUiActions() {
  document.querySelectorAll("[data-action='send-order']").forEach((button) => {
    button.onclick = () => sendOrder();
  });
  document.querySelectorAll("[data-admin-form='item']").forEach((form) => {
    form.onsubmit = (event) => addAdminItem(event);
  });
}

function renderLoading() {
  document.querySelector("#app").innerHTML = `
    <div class="app-shell">
      <main class="main">
        <div class="empty-state">Učitavam demo podatke...</div>
      </main>
    </div>
  `;
}

function renderHome() {
  renderShell(`
    <section class="hero">
      <div>
        <p class="eyebrow">Prvi klikabilni demo</p>
        <h1>QR narudžbe za stolove u kafiću.</h1>
        <p class="lead">
          Ovdje možeš odmah proći osnovni tok: gost otvori meni za stol, pošalje
          narudžbu, a konobar je vidi i označi kao odrađenu. Sve je zasad demo,
          bez Supabasea, da brzo vidimo kako proizvod treba raditi.
        </p>
        <div class="hero-actions">
          <a class="primary-button" href="#/guest?table=stol-1">Otvori gostinjski meni</a>
          <a class="ghost-button" href="#/staff">Otvori konobarski ekran</a>
        </div>
      </div>
      <aside class="demo-panel">
        <div class="demo-screen">
          <div class="demo-screen-top">
            <span>${demoCafe.name}</span>
            <span>Stol 1</span>
          </div>
          <div class="demo-screen-body">
            <div class="qr-placeholder" aria-hidden="true">
              ${Array.from({ length: 49 }, () => "<span></span>").join("")}
            </div>
            <h3 style="margin-top: 16px;">Demo QR link</h3>
            <p class="muted" style="color: rgba(255,255,255,.7);">
              U pravoj verziji svaki stol dobiva ovakav link i stvarni QR kod.
            </p>
          </div>
        </div>
      </aside>
    </section>
  `);
}

function renderLanguageSwitcher() {
  return `
    <div class="language-switcher" aria-label="Odabir jezika">
      ${languages
        .map(
          (language) => `
            <button class="status-button ${state.language === language ? "active" : ""}" onclick="setLanguage('${language}')">
              ${language.toUpperCase()}
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderGuest() {
  const table = tableFromHash();
  renderShell(`
    <section class="section-title">
      <div>
        <p class="eyebrow">${t("table")} ${table.label}</p>
        <h2>${demoCafe.name}</h2>
        <p>${t("menu")} se automatski otvara prema jeziku mobitela, a gost ga može promijeniti ručno.</p>
      </div>
      ${renderLanguageSwitcher()}
    </section>
    <section class="grid">
      <div class="stack">
        ${menuCategories.map(renderCategory).join("")}
      </div>
      ${renderCart()}
    </section>
  `);
}

function renderCategory(category) {
  const items = menuItems.filter((item) => item.categoryId === category.id);
  const isOpen = Boolean(state.openCategories?.[category.id]);
  return `
    <article class="category-block">
      <button class="category-heading category-toggle" onclick="toggleCategory('${category.id}')" aria-expanded="${isOpen}">
        <div>
          <h3>${categoryText(category, "names")}</h3>
          <p class="muted">${categoryText(category, "description")}</p>
        </div>
        <span class="row" style="gap: 8px;">
          <span class="badge">${items.length}</span>
          <span class="category-plus">${isOpen ? "−" : "+"}</span>
        </span>
      </button>
      ${
        isOpen
          ? `<div class="menu-list">
              ${items.map(renderMenuItem).join("")}
            </div>`
          : ""
      }
    </article>
  `;
}

function renderMenuItem(item) {
  const qty = state.cart[item.id] || 0;
  return `
    <article class="menu-item">
      <div>
        <div class="row" style="justify-content: space-between;">
          <h3>${itemText(item, "name")}</h3>
          <span class="price">${money(item.price)}</span>
        </div>
        <p>${itemText(item, "description")}</p>
        ${item.available ? "" : `<p><span class="badge cancelled">${t("unavailable")}</span></p>`}
      </div>
      <div class="qty-control" aria-label="Količina">
        <button ${!item.available ? "disabled" : ""} onclick="changeQty('${item.id}', -1)">−</button>
        <strong>${qty}</strong>
        <button ${!item.available ? "disabled" : ""} onclick="changeQty('${item.id}', 1)">+</button>
      </div>
    </article>
  `;
}

function renderCart() {
  const entries = cartEntries();
  return `
    <aside class="cart-panel">
      <h3>${t("cart")}</h3>
      ${
        entries.length
          ? `<div class="cart-lines">
              ${entries
                .map(
                  ({ item, quantity }) => `
                    <div class="cart-line">
                      <div>
                        <strong>${itemText(item, "name")}</strong>
                        <br />
                        <small>${quantity} × ${money(item.price)}</small>
                      </div>
                      <strong>${money(item.price * quantity)}</strong>
                    </div>
                  `,
                )
                .join("")}
            </div>`
          : `<p class="muted">${t("emptyCart")}</p>`
      }
      <div class="field">
        <label for="guest-note">${t("note")}</label>
        <textarea id="guest-note" placeholder="${t("notePlaceholder")}" oninput="setNote(this.value)">${state.note}</textarea>
      </div>
      <div class="field" style="margin-top: 12px;">
        <label>${t("payment")}</label>
        <p class="field-help">${t("selectPayment")}</p>
        <div class="payment-grid">
          <button class="payment-option ${state.paymentMethod === "cash" ? "active" : ""}" onclick="setPayment('cash')">
            <strong>${t("cash")}</strong>
          </button>
          <button class="payment-option ${state.paymentMethod === "card_at_table" ? "active" : ""}" onclick="setPayment('card_at_table')">
            <strong>${t("card")}</strong>
          </button>
        </div>
      </div>
      <div class="total-line">
        <span>${t("total")}</span>
        <span>${money(cartTotal())}</span>
      </div>
      <button class="primary-button" style="width: 100%;" ${entries.length && state.paymentMethod && !isSendingOrder ? "" : "disabled"} data-action="send-order">
        ${isSendingOrder ? "Šaljem..." : t("send")}
      </button>
    </aside>
  `;
}

function renderOrderStatus() {
  const id = window.location.hash.split("/").pop();
  const order = state.orders.find((candidate) => candidate.id === id) || state.orders[0];
  if (!order) {
    renderShell(`<div class="empty-state">Još nema poslane narudžbe. <a href="#/guest?table=stol-1">Otvori meni</a>.</div>`);
    return;
  }

  const isCompleted = order.status === "completed";
  renderShell(`
    <section class="panel" style="max-width: 760px; margin: 0 auto;">
      <p class="eyebrow">${order.tableLabel}</p>
      <h2>${t("orderSent")}</h2>
      <p class="lead" style="font-size: 18px;">${t("stayOnScreen")}</p>
      <p class="muted">Status: <span class="badge ${order.status}">${statusLabel(order.status)}</span></p>
      <ol class="order-items">
        ${order.items.map((item) => `<li>${item.quantity} × ${item.name}</li>`).join("")}
      </ol>
      <div class="total-line">
        <span>${t("total")}</span>
        <span>${money(order.totalAmount)}</span>
      </div>
      <hr />
      <h3>${t("reviewTitle")}</h3>
      ${renderReviewArea(isCompleted)}
      <div class="row" style="margin-top: 18px;">
        <a class="ghost-button" href="#/guest?table=stol-1">Nova narudžba</a>
        <a class="ghost-button" href="#/staff">Konobarski ekran</a>
      </div>
    </section>
  `);
}

function renderReviewArea(isCompleted) {
  if (!isCompleted) return `<p class="muted">${t("reviewText")}</p>`;

  const links = Object.entries(demoCafe.reviewLinks || {}).filter(([, url]) => Boolean(url));
  if (!links.length) return `<p class="muted">${t("noReviewLinks")}</p>`;

  return `
    <div class="row">
      ${links
        .map(([name, url], index) => {
          const label = name === "google" ? "Google" : name === "tripadvisor" ? "Tripadvisor" : name;
          const buttonClass = index === 0 ? "primary-button" : "ghost-button";
          return `<a class="${buttonClass}" href="${url}" target="_blank" rel="noreferrer">${label}</a>`;
        })
        .join("")}
    </div>
  `;
}

function renderStaff() {
  refreshOrders().then(() => {
    if (route() === "staff") renderStaffView();
  });
  renderStaffView();
}

function renderStaffView() {
  const activeOrders = state.orders.filter((order) => order.status !== "completed" && order.status !== "cancelled");
  renderShell(`
    <section class="section-title">
      <div>
        <p class="eyebrow">Konobarski ekran</p>
        <h2>Aktivne narudžbe</h2>
        <p>${supabaseReady ? "Narudžbe se čitaju iz Supabase baze." : "Demo radi lokalno jer Supabase nije dostupan."}</p>
      </div>
      <button class="danger-button" onclick="resetDemo()">Obriši demo</button>
    </section>
    <section class="orders-layout">
      <div class="stack">
        ${
          activeOrders.length
            ? activeOrders.map(renderOrderCard).join("")
            : `<div class="empty-state">Nema aktivnih narudžbi. Pošalji jednu iz gostinjskog menija.</div>`
        }
      </div>
      <aside class="panel">
        <h3>Dnevni mini pregled</h3>
        ${renderMiniStats()}
      </aside>
    </section>
  `);
}

function renderOrderCard(order) {
  return `
    <article class="order-card">
      <header class="order-card-header">
        <div>
          <h3>${order.tableLabel}</h3>
          <p class="muted">${new Date(order.createdAt).toLocaleTimeString("hr-HR", { hour: "2-digit", minute: "2-digit" })}</p>
        </div>
        <span class="badge ${order.status}">${statusLabel(order.status)}</span>
      </header>
      <ol class="order-items">
        ${order.items.map((item) => `<li>${item.quantity} × ${item.name} <small>(${money(item.unitPrice)})</small></li>`).join("")}
      </ol>
      ${order.guestNote ? `<p><strong>Napomena:</strong> ${escapeHtml(order.guestNote)}</p>` : ""}
      <div class="row" style="justify-content: space-between;">
        <span class="badge">${paymentLabel(order.paymentMethod)}</span>
        <strong>${money(order.totalAmount)}</strong>
      </div>
      <div class="status-actions">
        <button class="status-button" onclick="updateOrderStatus('${order.id}', 'accepted')">Prihvaćeno</button>
        <button class="status-button" onclick="updateOrderStatus('${order.id}', 'preparing')">U pripremi</button>
        <button class="primary-button" onclick="updateOrderStatus('${order.id}', 'completed')">Odrađeno</button>
        <button class="danger-button" onclick="updateOrderStatus('${order.id}', 'cancelled')">Otkazano</button>
      </div>
    </article>
  `;
}

function renderMiniStats() {
  const todayOrders = state.orders.filter((order) => order.status !== "cancelled");
  const total = todayOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const cash = todayOrders.filter((order) => order.paymentMethod === "cash").length;
  const card = todayOrders.filter((order) => order.paymentMethod === "card_at_table").length;
  const topTable = topBy(todayOrders, "tableLabel");
  return `
    <div class="stats-grid" style="grid-template-columns: 1fr;">
      <div class="stat-card"><span class="muted">Narudžbi</span><strong>${todayOrders.length}</strong></div>
      <div class="stat-card"><span class="muted">Promet</span><strong>${money(total)}</strong></div>
      <div class="stat-card"><span class="muted">Gotovina / kartica</span><strong>${cash} / ${card}</strong></div>
      <div class="stat-card"><span class="muted">Najaktivniji stol</span><strong>${topTable || "-"}</strong></div>
    </div>
  `;
}

function renderAdmin() {
  const guestUrl = `${location.origin}${location.pathname}#/guest?table=stol-1`;
  const editingItem = state.editingItemId ? menuItems.find((item) => item.id === state.editingItemId) : null;
  renderShell(`
    <section class="section-title">
      <div>
        <p class="eyebrow">Admin</p>
        <h2>Meni i stolovi</h2>
        <p>Ovdje vlasnik može dodati artikl i uključiti ili isključiti dostupnost u meniju.</p>
      </div>
    </section>
    <section class="admin-grid">
      <article class="panel">
        <div class="row" style="justify-content: space-between;">
          <h3>${editingItem ? "Uredi artikl" : "Dodaj artikl"}</h3>
          ${editingItem ? `<button class="ghost-button" onclick="cancelAdminEdit()">Odustani</button>` : ""}
        </div>
        <form class="admin-form" data-admin-form="item">
          <div class="field">
            <label for="admin-category">Kategorija</label>
            <select id="admin-category" name="categoryId" required>
              ${menuCategories
                .map(
                  (category) =>
                    `<option value="${category.id}" ${editingItem?.categoryId === category.id ? "selected" : ""}>${categoryText(category, "names")}</option>`,
                )
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="admin-name">Naziv na hrvatskom</label>
            <input id="admin-name" name="name" value="${editingItem ? escapeHtml(itemText(editingItem, "name")) : ""}" placeholder="Npr. Macchiato" required />
          </div>
          <div class="field">
            <label for="admin-description">Opis na hrvatskom</label>
            <textarea id="admin-description" name="description" placeholder="Kratki opis artikla">${editingItem ? escapeHtml(itemText(editingItem, "description")) : ""}</textarea>
          </div>
          <div class="field">
            <label for="admin-price">Cijena</label>
            <input id="admin-price" name="price" type="number" min="0.01" step="0.01" value="${editingItem ? editingItem.price.toFixed(2) : ""}" placeholder="2.50" required />
          </div>
          <button class="primary-button" type="submit">${editingItem ? "Spremi promjene" : "Dodaj artikl"}</button>
        </form>
      </article>
      <article class="panel">
        <h3>Artikli u meniju</h3>
        <div class="table-list">
          ${menuItems
            .map((item) => {
              const category = menuCategories.find((candidate) => candidate.id === item.categoryId);
              return `
                <div class="table-row admin-item-row">
                  <div>
                    <strong>${itemText(item, "name")}</strong>
                    <p class="muted" style="margin: 2px 0 0;">
                      ${category ? categoryText(category, "names") : "Kategorija"} · ${money(item.price)}
                    </p>
                    <span class="badge ${item.available ? "completed" : "cancelled"}">
                      ${item.available ? "Dostupno" : "Sakriveno"}
                    </span>
                  </div>
                  <div class="row" style="justify-content: flex-end;">
                    <button class="ghost-button" onclick="editAdminItem('${item.id}')">Uredi</button>
                    <button class="ghost-button" onclick="toggleItemAvailability('${item.id}')">
                      ${item.available ? "Sakrij" : "Prikaži"}
                    </button>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </article>
      <article class="panel">
        <h3>Stolovi</h3>
        <div class="table-list">
          ${demoCafe.tables
            .map(
              (table) => `
                <div class="table-row">
                  <div>
                    <strong>${table.label}</strong>
                    <p class="muted" style="margin: 2px 0 0;">Kod: ${table.code}</p>
                  </div>
                  <a class="ghost-button" href="#/guest?table=${table.code}">Otvori</a>
                </div>
              `,
            )
            .join("")}
        </div>
      </article>
      <article class="panel">
        <h3>QR link za Stol 1</h3>
        <p class="muted">Ovo je link koji bi se pretvorio u QR kod za fizički stol.</p>
        <div class="copy-box">${guestUrl}</div>
        <div class="row" style="margin-top: 12px;">
          <button class="primary-button" onclick="navigator.clipboard.writeText('${guestUrl}'); showToast('Link je kopiran.')">Kopiraj link</button>
          <a class="ghost-button" href="#/guest?table=stol-1">Testiraj</a>
        </div>
      </article>
      <article class="panel">
        <h3>AI prijevodi</h3>
        <p class="muted">
          Sljedeći korak je gumb "Prevedi" koji će za novi HR artikl popuniti EN/DE/IT nazive i opise.
        </p>
      </article>
      <article class="panel">
        <h3>Supabase status</h3>
        <p class="muted">
          ${supabaseReady ? "Aplikacija je spojena na Supabase." : "Aplikacija trenutno koristi lokalni fallback."}
        </p>
      </article>
    </section>
  `);
}

function statusLabel(status) {
  return {
    new: "Nova",
    accepted: "Prihvaćena",
    preparing: "U pripremi",
    completed: "Odrađena",
    cancelled: "Otkazana",
  }[status] || status;
}

function paymentLabel(method) {
  return method === "card_at_table" ? "Kartica kod konobara" : "Gotovina";
}

function topBy(rows, key) {
  const counts = rows.reduce((acc, row) => {
    acc[row[key]] = (acc[row[key]] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }[char];
  });
}

function render() {
  const current = route();
  if (current === "guest") renderGuest();
  else if (current === "staff") renderStaff();
  else if (current === "admin") renderAdmin();
  else if (current === "order") renderOrderStatus();
  else renderHome();
}

window.addEventListener("hashchange", async () => {
  await refreshOrders();
  render();
});
window.addEventListener("storage", () => {
  state = loadState();
  render();
});

window.sendOrder = sendOrder;
window.updateOrderStatus = updateOrderStatus;
window.changeQty = changeQty;
window.setPayment = setPayment;
window.setLanguage = setLanguage;
window.toggleCategory = toggleCategory;
window.setNote = setNote;
window.resetDemo = resetDemo;
window.showToast = showToast;
window.toggleItemAvailability = toggleItemAvailability;
window.editAdminItem = editAdminItem;
window.cancelAdminEdit = cancelAdminEdit;

initApp();
