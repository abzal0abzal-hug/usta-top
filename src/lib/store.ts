// Простой "бэкенд" на localStorage. Хранит пользователей, сессию и заявки
// прямо в браузере. Формы API намеренно сделаны так, чтобы при подключении
// настоящего сервера (Next.js API routes + БД) достаточно было заменить
// реализацию этих функций, не трогая компоненты.

export type Role = "client" | "master";

export type MasterProfile = {
  profession: string; // id из SERVICES
  city: string;
  priceFrom: string;
  experienceYears: number;
  bio: string;
};

export type User = {
  id: string;
  name: string;
  phone: string; // нормализованный, только цифры
  role: Role;
  city: string;
  createdAt: number;
  masterProfile?: MasterProfile;
};

export type RequestStatus = "new" | "accepted" | "done" | "cancelled";

export type ServiceRequest = {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  masterId?: string;
  masterName?: string;
  category: string; // id из SERVICES
  description: string;
  photo?: string; // dataURL
  createdAt: number;
  status: RequestStatus;
  completedAt?: number;
  price?: number; // сумма, полученная мастером за выполненную работу (сум)
};

const USERS_KEY = "ustatop_users";
const REQUESTS_KEY = "ustatop_requests";
const SESSION_KEY = "ustatop_session";

function isBrowser() {
  return typeof window !== "undefined";
}

// ---------- Cookie fallback ----------
// Некоторые окружения предпросмотра (встроенные iframe и т.п.) блокируют
// localStorage. Дублируем сессию в cookie, чтобы вход не "слетал" из-за
// этого — при чтении сессии проверяем оба хранилища.

function setCookie(name: string, value: string, days = 365) {
  if (!isBrowser()) return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function getCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function deleteCookie(name: string) {
  if (!isBrowser()) return;
  document.cookie = `${name}=; path=/; max-age=0`;
}

function readJSON<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage недоступен (приватный режим/встроенный превью) —
    // данные останутся только в памяти текущей вкладки.
  }
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

// ---------- Users ----------

export function getUsers(): User[] {
  return readJSON<User[]>(USERS_KEY, []);
}

function saveUsers(users: User[]) {
  writeJSON(USERS_KEY, users);
}

export function findUserByPhone(phone: string): User | null {
  const norm = normalizePhone(phone);
  return getUsers().find((u) => u.phone === norm) ?? null;
}

export function findUserById(id: string): User | null {
  return getUsers().find((u) => u.id === id) ?? null;
}

export function createUser(data: {
  name: string;
  phone: string;
  role: Role;
  city?: string;
  masterProfile?: MasterProfile;
}): User {
  const user: User = {
    id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: data.name.trim() || "Пользователь",
    phone: normalizePhone(data.phone),
    role: data.role,
    city: data.city ?? "Ташкент",
    createdAt: Date.now(),
    masterProfile: data.masterProfile,
  };
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return user;
}

export function updateUser(id: string, patch: Partial<User>): User | null {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...patch };
  saveUsers(users);
  return users[idx];
}

// ---------- Session ----------

export function getSessionUserId(): string | null {
  if (!isBrowser()) return null;
  try {
    const fromLocal = window.localStorage.getItem(SESSION_KEY);
    if (fromLocal) return fromLocal;
  } catch {
    // localStorage может быть недоступен (приватный режим, embed-превью и т.д.)
  }
  // Резервный вариант — cookie, если localStorage пуст или недоступен.
  return getCookie(SESSION_KEY);
}

export function setSessionUserId(id: string | null) {
  if (!isBrowser()) return;
  try {
    if (id) window.localStorage.setItem(SESSION_KEY, id);
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore — cookie ниже подстрахует
  }
  if (id) setCookie(SESSION_KEY, id);
  else deleteCookie(SESSION_KEY);
}

export function getCurrentUser(): User | null {
  const id = getSessionUserId();
  if (!id) return null;
  return findUserById(id);
}

// ---------- Requests (заявки) ----------

export function getRequests(): ServiceRequest[] {
  return readJSON<ServiceRequest[]>(REQUESTS_KEY, []);
}

function saveRequests(requests: ServiceRequest[]) {
  writeJSON(REQUESTS_KEY, requests);
}

export function createRequest(data: {
  clientId: string;
  clientName: string;
  clientPhone: string;
  category: string;
  description: string;
  photo?: string;
  masterId?: string;
  masterName?: string;
}): ServiceRequest {
  const request: ServiceRequest = {
    id: `r_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: Date.now(),
    status: "new",
    ...data,
  };
  const requests = getRequests();
  requests.unshift(request);
  saveRequests(requests);
  return request;
}

export function updateRequest(id: string, patch: Partial<ServiceRequest>): ServiceRequest | null {
  const requests = getRequests();
  const idx = requests.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  requests[idx] = { ...requests[idx], ...patch };
  saveRequests(requests);
  return requests[idx];
}

export function getRequestsForClient(clientId: string): ServiceRequest[] {
  return getRequests()
    .filter((r) => r.clientId === clientId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function getOpenRequestsForProfession(profession: string): ServiceRequest[] {
  return getRequests()
    .filter((r) => r.status === "new" && !r.masterId && r.category === profession)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function getRequestsForMaster(masterId: string): ServiceRequest[] {
  return getRequests()
    .filter((r) => r.masterId === masterId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export type MasterEarningsStats = {
  totalEarned: number;
  completedCount: number;
  averageCheck: number;
  last7Days: { label: string; amount: number }[];
};

export function getMasterEarnings(masterId: string): MasterEarningsStats {
  const done = getRequests().filter(
    (r) => r.masterId === masterId && r.status === "done" && typeof r.price === "number"
  );

  const totalEarned = done.reduce((sum, r) => sum + (r.price ?? 0), 0);
  const completedCount = done.length;
  const averageCheck = completedCount > 0 ? Math.round(totalEarned / completedCount) : 0;

  // Заработок по дням за последнюю неделю — для графика в кабинете мастера.
  const days: { label: string; amount: number; dayKey: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push({
      label: d.toLocaleDateString("ru-RU", { weekday: "short" }),
      dayKey: d.toDateString(),
      amount: 0,
    });
  }
  for (const r of done) {
    const ts = r.completedAt ?? r.createdAt;
    const dayKey = new Date(ts).toDateString();
    const bucket = days.find((d) => d.dayKey === dayKey);
    if (bucket) bucket.amount += r.price ?? 0;
  }

  return {
    totalEarned,
    completedCount,
    averageCheck,
    last7Days: days.map(({ label, amount }) => ({ label, amount })),
  };
}
