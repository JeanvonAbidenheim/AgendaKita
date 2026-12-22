import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, setPersistence, browserSessionPersistence, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, query, where, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { initializeAppCheck, ReCaptchaV3Provider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import { firebaseConfig } from "./firebase-config.js";

const USERS = ["zavi", "ryuga"];
const DOMAIN = "@agenda.local";
const app = initializeApp(firebaseConfig);
if (firebaseConfig.appCheckSiteKey) {
  initializeAppCheck(app, { provider: new ReCaptchaV3Provider(firebaseConfig.appCheckSiteKey), isTokenAutoRefreshEnabled: true });
}
const auth = getAuth(app);
const db = getFirestore(app);
const $ = id => document.getElementById(id);
let me = null, stop = null, editId = null;

const toDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fail = e => { console.error(e); $("msg").textContent = "Gagal memproses data. Cek koneksi dan Firestore Rules."; };
$("date").value = toDate(new Date());

$("loginForm").onsubmit = async e => {
  e.preventDefault();
  $("msg").textContent = "";
  try {
    await setPersistence(auth, browserSessionPersistence);
    await signInWithEmailAndPassword(auth, $("username").value.trim().toLowerCase() + DOMAIN, $("password").value);
    e.target.reset();
  } catch (err) {
    console.error(err);
    $("msg").textContent = "Login gagal. Cek username dan password.";
  }
};
$("logout").onclick = () => signOut(auth);

onAuthStateChanged(auth, user => {
  me = user ? user.email.split("@")[0] : null;
  $("loginForm").hidden = !!me;
  $("app").hidden = !me;
  $("msg").textContent = "";
  resetForm();
  if (me) { $("who").textContent = `Masuk sebagai ${me}`; load(); }
  else { stop?.(); $("columns").replaceChildren(); }
});

function load() {
  stop?.();
  resetForm();
  $("columns").replaceChildren();
  const q = query(collection(db, "agenda"), where("date", "==", $("date").value));
  stop = onSnapshot(q, snap => render(snap.docs.map(d => ({ id: d.id, ...d.data() }))), fail);
}

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function button(label, title, action) {
  const b = el("button", label, "plain");
  b.title = title;
  b.setAttribute("aria-label", title);
  b.onclick = action;
  return b;
}

function render(items) {
  const order = [me, ...USERS.filter(u => u !== me)];
  $("columns").replaceChildren(...order.map(name => {
    const col = el("article", "", "col");
    col.style.setProperty("--c", `var(--${name})`);
    const list = el("ul");
    const mine = items.filter(i => i.owner === name).sort((a, b) => a.time.localeCompare(b.time));
    for (const item of mine) {
      const li = el("li", "", item.done ? "done" : "");
      li.append(el("time", item.time), el("span", item.text, "isi"));
      if (name === me) {
        const ref = doc(db, "agenda", item.id);
        li.append(
          button("✓", "Tandai selesai", () => updateDoc(ref, { done: !item.done }).catch(fail)),
          button("✎", "Ubah", () => {
            editId = item.id;
            $("time").value = item.time;
            $("text").value = item.text;
            $("save").textContent = "Simpan";
            $("text").focus();
          }),
          button("✕", "Hapus", () => confirm("Hapus agenda ini?") && deleteDoc(ref).catch(fail))
        );
      }
      list.append(li);
    }
    if (!mine.length) list.append(el("li", "Belum ada agenda di tanggal ini."));
    col.append(el("h2", name === me ? "Agendaku" : `Agenda ${name}`), list);
    return col;
  }));
}

function resetForm() {
  editId = null;
  $("addForm").reset();
  $("save").textContent = "Tambah";
}

$("addForm").onsubmit = e => {
  e.preventDefault();
  const data = { time: $("time").value, text: $("text").value.trim() };
  if (!data.text) return;
  const task = editId
    ? updateDoc(doc(db, "agenda", editId), data)
    : addDoc(collection(db, "agenda"), { ...data, owner: me, date: $("date").value, done: false, createdAt: serverTimestamp() });
  task.catch(fail);
  resetForm();
};

function shift(days) {
  const d = new Date(($("date").value || toDate(new Date())) + "T00:00");
  d.setDate(d.getDate() + days);
  $("date").value = toDate(d);
  load();
}
$("prev").onclick = () => shift(-1);
$("next").onclick = () => shift(1);
$("date").onchange = () => { if (!$("date").value) $("date").value = toDate(new Date()); load(); };
