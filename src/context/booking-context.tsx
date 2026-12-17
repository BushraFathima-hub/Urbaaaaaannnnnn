"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CITIES, ServiceItem } from "@/data/catalog";

export interface CartEntry {
  uid: string;
  serviceId: string;
  slug: string;
  title: string;
  code: string;
  variantId: string;
  variantLabel: string;
  addonIds: string[];
  addonLabels: string[];
  unitPrice: number;
  durationMins: number;
  quantity: number;
  preferredProId?: string;
  preferredProName?: string;
}

export interface ConfirmedOrder {
  orderId: string;
  otp: string;
  createdAt: string;
  city: string;
  locality: string;
  address: string;
  slotDay: string;
  slotTime: string;
  paymentMethod: string;
  totalPaid: number;
  items: CartEntry[];
}

interface BookingContextValue {
  cityIndex: number;
  setCityIndex: (idx: number) => void;
  currentCity: (typeof CITIES)[number];
  customLocation: string | null;
  setCustomLocation: (loc: string | null) => void;
  isLocating: boolean;
  locationNote: string | null;
  detectCurrentLocation: () => void;

  cart: CartEntry[];
  addToCart: (entry: Omit<CartEntry, "uid">) => void;
  updateQuantity: (uid: string, delta: number) => void;
  removeFromCart: (uid: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;

  ucPlus: boolean;
  setUcPlus: (v: boolean) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;

  selectedDay: string;
  setSelectedDay: (d: string) => void;
  selectedDateISO: string;
  setSelectedDateISO: (iso: string) => void;
  selectedSlot: string;
  setSelectedSlot: (t: string) => void;

  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (v: boolean) => void;
  bookingModalService: ServiceItem | null;
  setBookingModalService: (s: ServiceItem | null, proId?: string) => void;
  bookingModalProId?: string;

  lastOrder: ConfirmedOrder | null;
  setLastOrder: (order: ConfirmedOrder | null) => void;
  orders: ConfirmedOrder[];
  addOrder: (order: ConfirmedOrder) => void;
  clearOrders: () => void;
  rescheduleOrder: (orderId: string, day: string, time: string) => void;

  quickAddService: (service: ServiceItem) => void;
  getServiceQuantity: (serviceId: string) => number;
  adjustServiceQuantity: (service: ServiceItem, delta: number) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const STORAGE_KEY = "uc-minimal-booking-v1";

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatFriendlyDate(iso: string): string {
  if (!iso) return "Today";
  const today = getTodayISO();
  if (iso === today) return "Today";
  const dt = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return iso;
  const tom = new Date();
  tom.setDate(tom.getDate() + 1);
  const tomISO = `${tom.getFullYear()}-${String(tom.getMonth() + 1).padStart(2, "0")}-${String(tom.getDate()).padStart(2, "0")}`;
  if (iso === tomISO) return "Tomorrow";
  return dt.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [cityIndex, setCityIndex] = useState(0);
  const [customLocation, setCustomLocation] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationNote, setLocationNote] = useState<string | null>(null);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [ucPlus, setUcPlus] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [selectedDateISO, setSelectedDateISOState] = useState<string>("");
  const [selectedDay, setSelectedDay] = useState("Today");
  const [selectedSlot, setSelectedSlot] = useState("4:30 PM");

  const setSelectedDateISO = (iso: string) => {
    setSelectedDateISOState(iso);
    setSelectedDay(formatFriendlyDate(iso));
  };

  const [commandOpen, setCommandOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [bookingModalService, setModalServiceState] = useState<ServiceItem | null>(null);
  const [bookingModalProId, setBookingModalProId] = useState<string | undefined>(undefined);
  const [lastOrder, setLastOrder] = useState<ConfirmedOrder | null>(null);
  const [orders, setOrders] = useState<ConfirmedOrder[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const detectCurrentLocation = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setLocationNote("GPS is not supported in this browser. Please type your area below.");
      return;
    }

    setIsLocating(true);
    setLocationNote("Finding your current location...");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        // Match nearest service hub by coordinates
        const cityCoords = [
          { idx: 0, lat: 12.9716, lon: 77.5946 }, // Bengaluru
          { idx: 1, lat: 19.076, lon: 72.8777 }, // Mumbai
          { idx: 2, lat: 28.4595, lon: 77.0266 }, // Delhi NCR
          { idx: 3, lat: 17.4326, lon: 78.4071 }, // Hyderabad
          { idx: 4, lat: 18.5362, lon: 73.894 }, // Pune
        ];
        let bestIdx = 0;
        let bestDist = Infinity;
        for (const c of cityCoords) {
          const d = Math.hypot(latitude - c.lat, longitude - c.lon);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = c.idx;
          }
        }
        setCityIndex(bestIdx);

        // Try friendly reverse-geocoding with short timeout; fall back cleanly
        let label = `${CITIES[bestIdx].locality}, ${CITIES[bestIdx].city} (GPS)`;
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 2800);
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
            { signal: controller.signal }
          );
          clearTimeout(timer);
          if (res.ok) {
            const data = await res.json();
            const addr = data?.address ?? {};
            const area =
              addr.suburb ||
              addr.neighbourhood ||
              addr.city_district ||
              addr.town ||
              addr.village;
            const city = addr.city || addr.state_district || CITIES[bestIdx].city;
            if (area && city) {
              label = `${area}, ${city}`;
            } else if (city) {
              label = `${city} (Current Location)`;
            }
          }
        } catch {
          // Offline or blocked — keep nearest hub label + coordinates
          label = `Near ${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E · ${CITIES[bestIdx].city}`;
        }

        setCustomLocation(label);
        setLocationNote(`Updated to ${label}`);
        setIsLocating(false);
        showToast(`Location set to ${label}`);
      },
      () => {
        setIsLocating(false);
        setLocationNote("Location permission was blocked. Please choose a city or type your area.");
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  useEffect(() => {
    const todayISO = getTodayISO();
    let restoredDate = false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (typeof parsed.cityIndex === "number") setCityIndex(parsed.cityIndex);
        if (typeof parsed.customLocation === "string") setCustomLocation(parsed.customLocation);
        if (typeof parsed.ucPlus === "boolean") setUcPlus(parsed.ucPlus);
        if (typeof parsed.promoCode === "string") setPromoCode(parsed.promoCode);
        if (typeof parsed.selectedDateISO === "string" && parsed.selectedDateISO >= todayISO) {
          setSelectedDateISOState(parsed.selectedDateISO);
          setSelectedDay(formatFriendlyDate(parsed.selectedDateISO));
          restoredDate = true;
        }
        if (typeof parsed.selectedSlot === "string") setSelectedSlot(parsed.selectedSlot);
      }
    } catch {
      // ignore storage errors
    }
    if (!restoredDate) {
      setSelectedDateISOState(todayISO);
      setSelectedDay("Today");
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          orders,
          cityIndex,
          customLocation,
          ucPlus,
          promoCode,
          selectedDateISO,
          selectedDay,
          selectedSlot,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [
    cart,
    orders,
    cityIndex,
    customLocation,
    ucPlus,
    promoCode,
    selectedDateISO,
    selectedDay,
    selectedSlot,
    hydrated,
  ]);

  // Close overlays cleanly on route transitions
  useEffect(() => {
    setCommandOpen(false);
    setCartDrawerOpen(false);
    setModalServiceState(null);
  }, [pathname]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const addToCart = (entry: Omit<CartEntry, "uid">) => {
    const uid = `${entry.serviceId}__${entry.variantId}__${[...entry.addonIds].sort().join(",")}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.uid === uid);
      if (existing) {
        return prev.map((i) =>
          i.uid === uid
            ? {
                ...i,
                quantity: i.quantity + entry.quantity,
                preferredProId: entry.preferredProId ?? i.preferredProId,
                preferredProName: entry.preferredProName ?? i.preferredProName,
              }
            : i
        );
      }
      return [...prev, { ...entry, uid }];
    });
  };

  const updateQuantity = (uid: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.uid === uid ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (uid: string) => {
    setCart((prev) => prev.filter((item) => item.uid !== uid));
  };

  const clearCart = () => setCart([]);

  const addOrder = (order: ConfirmedOrder) => {
    setLastOrder(order);
    setOrders((prev) => [order, ...prev]);
  };

  const clearOrders = () => {
    setOrders([]);
    setLastOrder(null);
  };

  const rescheduleOrder = (orderId: string, day: string, time: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, slotDay: day, slotTime: time } : o))
    );
    showToast(`Rescheduled ${orderId} to ${day}, ${time}`);
  };

  const quickAddService = (service: ServiceItem) => {
    const firstVariant = service.variants[0];
    if (!firstVariant) return;
    addToCart({
      serviceId: service.id,
      slug: service.slug,
      title: service.title,
      code: service.code,
      variantId: firstVariant.id,
      variantLabel: firstVariant.label,
      addonIds: [],
      addonLabels: [],
      unitPrice: service.price + firstVariant.priceDelta,
      durationMins: service.durationMins + firstVariant.durationDeltaMins,
      quantity: 1,
    });
    showToast(`Added ${service.title} to booking`);
  };

  const getServiceQuantity = (serviceId: string) => {
    return cart
      .filter((item) => item.serviceId === serviceId)
      .reduce((acc, item) => acc + item.quantity, 0);
  };

  const adjustServiceQuantity = (service: ServiceItem, delta: number) => {
    const defaultUid = `${service.id}__${service.variants[0]?.id ?? ""}__`;
    const match = cart.find((i) => i.uid === defaultUid) ?? cart.find((i) => i.serviceId === service.id);
    if (!match && delta > 0) {
      quickAddService(service);
      return;
    }
    if (match) {
      updateQuantity(match.uid, delta);
    }
  };

  const setBookingModalService = (s: ServiceItem | null, proId?: string) => {
    setModalServiceState(s);
    setBookingModalProId(proId);
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const cartSubtotal = cart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);

  return (
    <BookingContext.Provider
      value={{
        cityIndex,
        setCityIndex,
        currentCity: CITIES[cityIndex] ?? CITIES[0],
        customLocation,
        setCustomLocation,
        isLocating,
        locationNote,
        detectCurrentLocation,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        ucPlus,
        setUcPlus,
        promoCode,
        setPromoCode,
        selectedDay,
        setSelectedDay,
        selectedDateISO,
        setSelectedDateISO,
        selectedSlot,
        setSelectedSlot,
        commandOpen,
        setCommandOpen,
        cartDrawerOpen,
        setCartDrawerOpen,
        bookingModalService,
        setBookingModalService,
        bookingModalProId,
        lastOrder,
        setLastOrder,
        orders,
        addOrder,
        clearOrders,
        rescheduleOrder,
        quickAddService,
        getServiceQuantity,
        adjustServiceQuantity,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return ctx;
}
