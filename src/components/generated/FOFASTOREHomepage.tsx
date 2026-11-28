import "./FOFASTOREHomepage.css";
import { useEffect, useMemo, useState } from "react";
type ProductColor = {
  name: string;
  hex: string;
};
type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
  description: string;
  sizes?: string[];
  colors?: ProductColor[];
};
type CartItem = {
  id: number;
  qty: number;
  size: string;
  color: string;
};
const products: Product[] = [{
  id: 1,
  name: "The Soft Knit",
  category: "Clothing",
  price: 1290,
  image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85",
  tag: "BESTSELLER",
  description: "A soft everyday layer with an easy, relaxed fit.",
  sizes: ["XS", "S", "M", "L", "XL"],
  colors: [{
    name: "Oat",
    hex: "#d9cbbb"
  }, {
    name: "Black",
    hex: "#292725"
  }, {
    name: "Rose",
    hex: "#b98f8c"
  }]
}, {
  id: 2,
  name: "Weekend Set",
  category: "Loungewear",
  price: 1650,
  image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=85",
  tag: "NEW IN",
  description: "Your off-duty uniform, made for slow mornings and long days.",
  sizes: ["S", "M", "L", "XL"],
  colors: [{
    name: "Sage",
    hex: "#a5aa96"
  }, {
    name: "Sand",
    hex: "#d9c7b4"
  }]
}, {
  id: 3,
  name: "Everyday Layers",
  category: "Clothing",
  price: 990,
  image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
  description: "Thoughtful pieces that make getting dressed feel effortless.",
  sizes: ["XS", "S", "M", "L", "XL"],
  colors: [{
    name: "Ivory",
    hex: "#eee8df"
  }, {
    name: "Mocha",
    hex: "#8b7160"
  }]
}, {
  id: 4,
  name: "City Edit Bag",
  category: "Accessories",
  price: 1150,
  image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
  tag: "JUST DROPPED",
  description: "A versatile finishing touch for your everyday edit.",
  sizes: ["One size"],
  colors: [{
    name: "Tan",
    hex: "#a77750"
  }, {
    name: "Black",
    hex: "#292725"
  }]
}];
const photos = {
  hero: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=90",
  detail: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
  clothing: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
  lounge: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
  accessories: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",
  story: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=90"
};
export const FOFASTOREHomepage = () => {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("One size");
  const [selectedColor, setSelectedColor] = useState("Default");
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState("");
  const ar = lang === "ar";
  const t = (en: string, arabic: string) => ar ? arabic : en;
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("fofa-store-cart-v2");
      const savedWishlist = localStorage.getItem("fofa-store-wishlist-v2");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {
      // Keep the storefront usable if browser storage is unavailable.
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("fofa-store-cart-v2", JSON.stringify(cart));
    } catch {}
  }, [cart]);
  useEffect(() => {
    try {
      localStorage.setItem("fofa-store-wishlist-v2", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);
  const shown = useMemo(() => {
    let result = products.filter(p => (category === "All" || p.category === category) && (!wishlistOnly || wishlist.includes(p.id)) && (!searchQuery.trim() || (p.name + " " + p.category + " " + p.description).toLowerCase().includes(searchQuery.toLowerCase())));
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [category, wishlistOnly, wishlist, searchQuery, sort]);
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".fofa-root [data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px"
    });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [shown, lang]);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + (products.find(p => p.id === i.id)?.price || 0) * i.qty, 0);
  const money = (n: number) => new Intl.NumberFormat(ar ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0
  }).format(n);
  const openProduct = (p: Product) => {
    setSelected(p);
    setSelectedSize(p.sizes?.[0] || "One size");
    setSelectedColor(p.colors?.[0]?.name || "Default");
  };
  const toggleWishlist = (id: number) => setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  const add = (p: Product, size = p.sizes?.[0] || "One size", color = p.colors?.[0]?.name || "Default") => {
    setCart(c => {
      const old = c.find(i => i.id === p.id && i.size === size && i.color === color);
      return old ? c.map(i => i.id === p.id && i.size === size && i.color === color ? {
        ...i,
        qty: i.qty + 1
      } : i) : [...c, {
        id: p.id,
        qty: 1,
        size,
        color
      }];
    });
    setCartOpen(true);
    setCheckoutOpen(false);
    setCheckoutNotice("");
    setSelected(null);
  };
  const qty = (id: number, size: string, color: string, delta: number) => setCart(c => c.map(i => i.id === id && i.size === size && i.color === color ? {
    ...i,
    qty: i.qty + delta
  } : i).filter(i => i.qty > 0));
  const removeFromCart = (id: number, size: string, color: string) => setCart(c => c.filter(i => !(i.id === id && i.size === size && i.color === color)));
  const cats = [{
    id: "Clothing",
    label: t("Clothing", "ملابس"),
    img: photos.clothing
  }, {
    id: "Loungewear",
    label: t("Loungewear", "ملابس منزلية"),
    img: photos.lounge
  }, {
    id: "Accessories",
    label: t("Accessories", "إكسسوارات"),
    img: photos.accessories
  }];
  return <div dir={ar ? "rtl" : "ltr"} className="fofa-root min-h-screen bg-[#f7f4ef] text-[#24211f] selection:bg-[#6f3440] selection:text-white">
      <div className="bg-[#6f3440] px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[.2em] text-white">{t("Complimentary delivery on orders over EGP 2,000 · Shipping across Egypt", "توصيل مجاني للطلبات فوق ٢٠٠٠ جنيه · الشحن لجميع أنحاء مصر")}</div>
      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f7f4ef]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex h-10 w-10 items-center justify-center text-xl lg:hidden" aria-label="Menu">{menuOpen ? "×" : "☰"}</button>
          <nav className="hidden items-center gap-8 text-[10px] font-bold uppercase tracking-[.18em] lg:flex"><a href="#new-in" className="hover:text-[#7a3946]">{t("New in", "وصل حديثًا")}</a><a href="#categories" className="hover:text-[#7a3946]">{t("Collections", "المجموعات")}</a><a href="#story" className="hover:text-[#7a3946]">{t("Our story", "قصتنا")}</a></nav>
          <a href="#top" className="absolute left-1/2 -translate-x-1/2 text-center"><span className="fofa-serif fofa-brand block text-[31px] font-semibold leading-none tracking-[-.08em]">FOFA</span><span className="mt-1 block text-[8px] font-bold uppercase tracking-[.48em]">STORE</span></a>
          <div className="flex items-center gap-1 sm:gap-3">
            <button onClick={() => setSearchOpen(true)} className="flex h-10 w-9 items-center justify-center text-xl hover:text-[#7a3946]" aria-label="Search">⌕</button>
            <button onClick={() => {
            setWishlistOnly(!wishlistOnly);
            document.getElementById("new-in")?.scrollIntoView({
              behavior: "smooth"
            });
          }} className={"relative flex h-10 w-9 items-center justify-center text-xl hover:text-[#7a3946] " + (wishlistOnly ? "text-[#6f3440]" : "")} aria-label="Wishlist">♡<span className="absolute right-0 top-0 text-[9px] font-bold">{wishlist.length || ""}</span></button>
            <button onClick={() => setLang(ar ? "en" : "ar")} className="px-1 py-2 text-[10px] font-bold uppercase tracking-[.14em] hover:text-[#7a3946]">{ar ? "EN" : "عربي"}</button>
            <button onClick={() => setCartOpen(true)} className="relative flex h-10 w-9 items-center justify-center text-xl" aria-label="Shopping bag">♧<span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#6f3440] px-1 text-[9px] font-bold text-white">{count}</span></button>
          </div>
        </div>
        {menuOpen && <div className="border-t border-black/5 px-6 py-5 lg:hidden"><div className="flex flex-col gap-5 text-[11px] font-bold uppercase tracking-[.18em]"><a onClick={() => setMenuOpen(false)} href="#new-in">{t("New in", "وصل حديثًا")}</a><a onClick={() => setMenuOpen(false)} href="#categories">{t("Collections", "المجموعات")}</a><a onClick={() => setMenuOpen(false)} href="#story">{t("Our story", "قصتنا")}</a></div></div>}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-[1440px] gap-5 px-4 pb-14 pt-5 sm:px-8 lg:grid-cols-[.86fr_1.14fr] lg:gap-8 lg:px-12 lg:pb-24 lg:pt-8">
          <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden bg-[#eee8df] px-7 py-9 sm:min-h-[590px] sm:px-12 sm:py-12 lg:min-h-[680px] lg:px-14 lg:py-16">
            <div className="fofa-up flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#7a3946]"><span className="h-px w-8 bg-[#7a3946]" />{t("The new everyday", "أناقة كل يوم")}</div>
            <div className="relative z-10"><p className="fofa-up fofa-delay mb-5 max-w-[320px] text-[11px] leading-6 text-[#6b625b]">{t("A little more you, in every detail.", "تفاصيل صغيرة تشبهك، في كل إطلالة.")}</p><h1 className="fofa-serif fofa-up max-w-[600px] text-[clamp(58px,8vw,112px)] leading-[.88] tracking-[-.065em]">{t("Wear the feeling.", "اختاري إحساسك.")}</h1><p className="fofa-up fofa-delay mt-7 max-w-[340px] text-sm leading-7 text-[#6b625b]">{t("Thoughtful pieces for your everyday moments — easy to wear, lovely to keep.", "قطع مختارة لأيامك وتفاصيلك — سهلة في لبسها، جميلة في إحساسها.")}</p><a href="#new-in" className="mt-9 inline-flex items-center gap-4 border-b border-[#24211f] pb-3 text-[10px] font-bold uppercase tracking-[.2em] hover:text-[#7a3946]">{t("Explore the collection", "اكتشفي المجموعة")} <span className="text-lg">→</span></a></div>
            <div className="relative z-10 flex items-end justify-between text-[9px] font-bold uppercase tracking-[.18em] text-[#8c8178]"><span>FOFA STORE · EGYPT</span><span>01 / 03</span></div><div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-[#d5c9bd] sm:h-80 sm:w-80" />
          </div>
          <div className="relative min-h-[480px] overflow-hidden bg-[#e5dcd2] sm:min-h-[590px] lg:min-h-[680px]"><img src={photos.hero} alt="FOFA fashion editorial" className="fofa-img fofa-hero-image absolute inset-0 h-full w-full object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5" /><div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white sm:bottom-9 sm:left-9 sm:right-9"><div><p className="mb-2 text-[9px] font-bold uppercase tracking-[.24em]">{t("Seasonless style", "أناقة بلا موسم")}</p><p className="fofa-serif text-3xl tracking-[-.04em] sm:text-4xl">{t("Made to feel like you.", "تشبهك تمامًا.")}</p></div><a href="#categories" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 text-xl hover:bg-white hover:text-[#24211f]">→</a></div><div className="absolute right-5 top-5 hidden w-[145px] rotate-3 bg-[#f7f4ef] p-2 shadow-xl sm:block lg:right-8 lg:top-8 lg:w-[166px]"><img src={photos.detail} alt="Fashion detail" className="h-[160px] w-full object-cover lg:h-[190px]" /><p className="fofa-serif px-1 pt-2 text-center text-sm italic text-[#6f3440]">The little details</p></div></div>
        </section>

        <div className="overflow-hidden border-y border-[#ded6cd] bg-[#f1ede7] py-4"><div className="fofa-marquee flex w-max items-center gap-8 text-[10px] font-bold uppercase tracking-[.28em] text-[#6f3440]">{Array.from({
            length: 8
          }).map((_, i) => <span key={i} className="flex items-center gap-8">{t("A softer kind of statement", "أناقة بتفاصيل أهدى")} <b className="text-lg">✳</b> {t("Curated for your everyday", "اختيارات لأيامك الجميلة")} <b className="text-lg">✳</b></span>)}</div></div>
        <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-3 px-4 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 border-b border-[#e3dbd2] pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eee8df] text-[#6f3440]">✳</span><div><p className="text-[10px] font-bold uppercase tracking-[.13em]">{t("Thoughtfully curated", "اختيارات بعناية")}</p><p className="mt-1 text-[10px] text-[#8c8178]">{t("Pieces picked for everyday style", "قطع تناسب تفاصيل يومك")}</p></div></div>
          <div className="flex items-center gap-3 border-b border-[#e3dbd2] pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eee8df] text-[#6f3440]">⌁</span><div><p className="text-[10px] font-bold uppercase tracking-[.13em]">{t("Across Egypt", "لكل أنحاء مصر")}</p><p className="mt-1 text-[10px] text-[#8c8178]">{t("A store experience made for Egypt", "تجربة تسوق تناسب مصر")}</p></div></div>
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eee8df] text-[#6f3440]">♡</span><div><p className="text-[10px] font-bold uppercase tracking-[.13em]">{t("A personal touch", "اهتمام بكل تفصيلة")}</p><p className="mt-1 text-[10px] text-[#8c8178]">{t("Connect with FOFA on Instagram", "تواصلي مع FOFA عبر إنستجرام")}</p></div></div>
        </section>

        <section id="categories" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="mb-8 flex items-end justify-between sm:mb-12"><div><p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-[#7a3946]">{t("Find your mood", "اختاري ستايلك")}</p><h2 className="fofa-serif text-4xl tracking-[-.05em] sm:text-6xl">{t("The collections", "المجموعات")}</h2></div><span className="hidden text-[10px] uppercase tracking-[.18em] text-[#8c8178] sm:block">03 {t("Collections", "مجموعات")}</span></div>
          <div className="grid gap-4 md:grid-cols-3">{cats.map((c, i) => <button key={c.id} onClick={() => {
            setCategory(c.id);
            document.getElementById("new-in")?.scrollIntoView({
              behavior: "smooth"
            });
          }} className="fofa-card fofa-reveal group relative h-[390px] overflow-hidden bg-[#e6ded5] text-left sm:h-[480px]" data-reveal style={{
            transitionDelay: `${i * 100}ms`
          }}><img src={c.img} alt={c.label} className="fofa-img absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" /><div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white"><div><p className="mb-2 text-[9px] font-bold uppercase tracking-[.2em] text-white/75">0{i + 1} / 03</p><h3 className="fofa-serif text-3xl sm:text-4xl">{c.label}</h3></div><span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 text-lg transition-all group-hover:bg-white group-hover:text-[#24211f]">→</span></div></button>)}</div>
        </section>

        <section id="new-in" className="bg-[#eee9e2] py-16 sm:py-24"><div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-[#7a3946]">{t("Freshly picked", "اختياراتنا الجديدة")}</p><h2 className="fofa-serif text-4xl tracking-[-.05em] sm:text-6xl">{wishlistOnly ? t("Your saved pieces", "القطع المحفوظة") : t("The latest edit", "أحدث اختياراتنا")}</h2><p className="mt-3 text-xs text-[#83786f]">{t("Find the pieces that feel like you.", "اختاري القطع اللي تشبهك.")}</p></div>
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Clothing", "Loungewear", "Accessories"].map(c => <button key={c} onClick={() => {
                setCategory(c);
                setWishlistOnly(false);
              }} className={"rounded-full border px-4 py-2 text-[9px] font-bold uppercase tracking-[.13em] transition-all " + (category === c && !wishlistOnly ? "border-[#6f3440] bg-[#6f3440] text-white" : "border-[#cfc5bb] text-[#6b625b] hover:border-[#6f3440] hover:text-[#6f3440]")}>{c === "All" ? t("All pieces", "كل القطع") : c === "Clothing" ? t("Clothing", "ملابس") : c === "Loungewear" ? t("Loungewear", "منزلي") : t("Accessories", "إكسسوارات")}</button>)}
              <select value={sort} onChange={e => setSort(e.target.value)} className="rounded-full border border-[#cfc5bb] bg-transparent px-3 py-2 text-[9px] font-bold uppercase tracking-[.12em] text-[#6b625b] outline-none"><option value="featured">{t("Featured", "مميز")}</option><option value="price-low">{t("Price: low to high", "السعر: الأقل")}</option><option value="price-high">{t("Price: high to low", "السعر: الأعلى")}</option><option value="name">{t("Name", "الاسم")}</option></select>
            </div>
          </div>
          <div className="mb-5 flex items-center justify-between"><p className="text-[10px] uppercase tracking-[.15em] text-[#8c8178]">{shown.length} {t("pieces", "قطع")}</p>{wishlistOnly && <button onClick={() => setWishlistOnly(false)} className="text-[10px] font-bold text-[#6f3440] underline underline-offset-4">{t("Show all products", "عرض كل المنتجات")}</button>}</div>
          {shown.length ? <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">{shown.map((p, index) => <article key={p.id} data-reveal className="fofa-card fofa-reveal group min-w-0" style={{
              transitionDelay: `${index % 4 * 85}ms`
            }}>
            <div className="relative mb-4 aspect-[3/4] overflow-hidden bg-[#e1d8ce]">
              <button onClick={() => openProduct(p)} className="absolute inset-0 h-full w-full" aria-label={"View " + p.name}><img src={p.image} alt={p.name} className="fofa-img h-full w-full object-cover" /></button>
              {p.tag && <span className="absolute left-3 top-3 bg-[#f7f4ef] px-2.5 py-1.5 text-[8px] font-bold tracking-[.16em] text-[#6f3440]">{p.tag}</span>}
              <button onClick={() => toggleWishlist(p.id)} className={"absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f4ef]/95 text-lg shadow-sm transition-colors hover:bg-[#6f3440] hover:text-white " + (wishlist.includes(p.id) ? "text-[#6f3440]" : "text-[#5e5751]")} aria-label="Save to wishlist">{wishlist.includes(p.id) ? "♥" : "♡"}</button>
              <button onClick={() => openProduct(p)} className="absolute bottom-3 left-3 right-3 hidden translate-y-3 bg-[#f7f4ef] py-3 text-[9px] font-bold uppercase tracking-[.18em] opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#6f3440] hover:text-white sm:block">{t("Quick view", "عرض سريع")}</button>
              <button onClick={() => openProduct(p)} className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#f7f4ef] text-xl sm:hidden" aria-label="Quick view">+</button>
            </div>
            <button onClick={() => openProduct(p)} className="block text-left"><h3 className="text-[12px] font-bold sm:text-sm">{p.name}</h3><p className="mt-1.5 text-[11px] text-[#83786f]">{t(p.category, p.category === "Clothing" ? "ملابس" : p.category === "Loungewear" ? "ملابس منزلية" : "إكسسوارات")}</p></button>
            <div className="mt-2 flex items-center justify-between gap-2"><p className="text-[11px] font-bold">{money(p.price)}</p><div className="flex items-center gap-1">{(p.colors || []).slice(0, 3).map(c => <span key={c.name} title={c.name} className="h-3 w-3 rounded-full border border-black/10" style={{
                    backgroundColor: c.hex
                  }} />)}</div></div>
          </article>)}</div> : <div className="flex min-h-[240px] flex-col items-center justify-center text-center"><span className="text-4xl text-[#b7aaa0]">♡</span><h3 className="fofa-serif mt-4 text-2xl">{t("Nothing here just yet", "مفيش منتجات هنا حاليًا")}</h3><p className="mt-2 text-xs text-[#8c8178]">{t("Try another search or category.", "جربي البحث أو تصنيف تاني.")}</p><button onClick={() => {
              setSearchQuery("");
              setCategory("All");
              setWishlistOnly(false);
            }} className="mt-5 border-b border-[#6f3440] pb-1 text-[10px] font-bold uppercase tracking-[.15em] text-[#6f3440]">{t("Reset filters", "إعادة ضبط الفلاتر")}</button></div>}
          <p className="mt-10 text-center text-[9px] uppercase tracking-[.16em] text-[#9a8e84]">{t("Concept collection · Product names, images and prices are sample content", "مجموعة تجريبية · أسماء المنتجات والصور والأسعار للعرض فقط")}</p>
        </div></section>

        <section id="story" data-reveal className="fofa-reveal mx-auto grid max-w-[1440px] gap-8 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_.9fr] lg:items-center lg:gap-20 lg:px-12"><div className="relative min-h-[480px] overflow-hidden bg-[#e1d8ce] sm:min-h-[650px]"><img src={photos.story} alt="FOFA everyday style" className="fofa-img absolute inset-0 h-full w-full object-cover object-top" /><div className="absolute bottom-5 left-5 bg-[#f7f4ef] px-5 py-4 sm:bottom-8 sm:left-8"><p className="fofa-serif text-2xl italic text-[#6f3440]">A little lovely, every day.</p></div></div><div className="py-4 lg:py-10"><p className="mb-4 text-[9px] font-bold uppercase tracking-[.24em] text-[#7a3946]">{t("A note from FOFA", "حكاية FOFA")}</p><h2 className="fofa-serif max-w-[560px] text-5xl leading-[1.02] tracking-[-.055em] sm:text-7xl">{t("Style should feel as good as it looks.", "الأناقة مش بس شكل... دي إحساس.")}</h2><p className="mt-7 max-w-[440px] text-sm leading-8 text-[#776d65]">{t("We believe the best wardrobe is the one that feels like you. Pieces you reach for again and again, little details that make an ordinary day feel special, and comfort that never asks you to compromise on style.", "بنؤمن إن أجمل دولاب هو اللي يشبهك. قطع بتحبي ترجعي لها كل مرة، وتفاصيل صغيرة بتخلي اليوم العادي مميز، وراحة من غير ما تتنازلي عن أناقتك.")}</p><a href="#new-in" className="mt-9 inline-flex items-center gap-4 border-b border-[#24211f] pb-3 text-[10px] font-bold uppercase tracking-[.2em] hover:text-[#7a3946]">{t("Find your favourites", "اكتشفي اختياراتك")} <span>→</span></a></div></section>

        <section className="border-y border-[#ded6cd] bg-[#f1ede7] py-14 sm:py-20"><div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12"><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-[9px] font-bold uppercase tracking-[.24em] text-[#7a3946]">{t("Follow the everyday", "تابعينا")}</p><h2 className="fofa-serif text-4xl tracking-[-.05em] sm:text-5xl">{t("A little more FOFA", "يوميات FOFA")}</h2></div><a href="https://www.instagram.com/fofa_store4_7/" target="_blank" rel="noreferrer" className="text-[10px] font-bold uppercase tracking-[.16em] hover:text-[#7a3946]">◎ @fofa_store4_7</a></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4">{[photos.detail, photos.lounge, photos.clothing, photos.story].map((src, i) => <a key={src} href="https://www.instagram.com/fofa_store4_7/" target="_blank" rel="noreferrer" className="fofa-card group relative aspect-square overflow-hidden bg-[#e1d8ce]"><img src={src} alt={"FOFA style " + i} className="fofa-img h-full w-full object-cover" /><div className="absolute inset-0 flex items-center justify-center bg-black/0 text-white transition-colors group-hover:bg-black/25">◎</div></a>)}</div></div></section>
      </main>

      <footer className="bg-[#272321] px-5 pb-8 pt-14 text-[#f7f4ef] sm:px-8 sm:pt-20 lg:px-12"><div className="mx-auto max-w-[1440px]"><div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.4fr_.7fr_.7fr]"><div><span className="fofa-serif fofa-brand text-6xl font-semibold tracking-[-.08em]">FOFA</span><p className="mt-4 max-w-[330px] text-sm leading-7 text-white/55">{t("Pieces that feel like you. A considered edit for everyday living.", "قطع تشبهك، واختيارات مدروسة لكل يوم.")}</p><a href="https://www.instagram.com/fofa_store4_7/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/80 hover:text-white">◎ Instagram</a></div><div><p className="mb-5 text-[9px] font-bold uppercase tracking-[.22em] text-[#cda8a7]">{t("Explore", "تصفحي")}</p><div className="flex flex-col gap-4 text-sm text-white/65"><a href="#new-in" className="hover:text-white">{t("New arrivals", "وصل حديثًا")}</a><a href="#categories" className="hover:text-white">{t("Collections", "المجموعات")}</a><a href="#story" className="hover:text-white">{t("Our story", "قصتنا")}</a></div></div><div><p className="mb-5 text-[9px] font-bold uppercase tracking-[.22em] text-[#cda8a7]">{t("Need a hand?", "محتاجة مساعدة؟")}</p><div className="flex flex-col gap-4 text-sm text-white/65"><a href="https://www.instagram.com/fofa_store4_7/" target="_blank" rel="noreferrer" className="hover:text-white">{t("Message us on Instagram", "راسلينا على إنستجرام")}</a><span>{t("Shipping across Egypt", "الشحن لجميع محافظات مصر")}</span><span>{t("Orders confirmed upon deposit", "تأكيد الطلبات بالعربون")}</span></div></div></div><div className="flex flex-col justify-between gap-3 pt-6 text-[9px] uppercase tracking-[.14em] text-white/40 sm:flex-row"><span>© 2026 FOFA STORE. ALL RIGHTS RESERVED.</span><span>CONCEPT WEBSITE BY RAWNAK AGENCY</span></div><p className="mt-4 text-[9px] leading-5 text-white/30">{t("Concept preview: products, prices and checkout are sample content and must be connected before launch.", "نسخة تجريبية: المنتجات والأسعار والشراء محتوى للعرض فقط ويجب ربط بيانات المتجر قبل الإطلاق.")}</p></div></footer>

      {cartOpen && <div className="fofa-overlay fixed inset-0 z-[70] bg-black/35" onClick={() => setCartOpen(false)}><aside onClick={e => e.stopPropagation()} className="absolute bottom-0 right-0 top-0 flex w-full max-w-[460px] flex-col bg-[#f7f4ef] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[#ded6cd] pb-5"><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#7a3946]">FOFA STORE</p><h2 className="fofa-serif mt-1 text-3xl">{t("Your bag", "حقيبتك")}</h2><p className="mt-1 text-[10px] text-[#8b8179]">{count} {t("items", "منتجات")}</p></div><button onClick={() => setCartOpen(false)} className="h-10 w-10 rounded-full border border-[#ded6cd]" aria-label="Close cart">×</button></div>
        <div className="flex-1 overflow-y-auto py-5">{cart.length === 0 ? <div className="flex h-full flex-col items-center justify-center text-center"><div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#eee9e2] text-2xl">♧</div><h3 className="fofa-serif text-2xl">{t("Your bag is waiting", "حقيبتك لسه فاضية")}</h3><p className="mt-2 max-w-[240px] text-xs leading-6 text-[#8b8179]">{t("Find something lovely to make your day.", "اختاري قطعة جميلة تضيف ليومك.")}</p><button onClick={() => setCartOpen(false)} className="mt-6 bg-[#6f3440] px-7 py-3 text-[9px] font-bold uppercase tracking-[.18em] text-white">{t("Continue shopping", "كملي التسوق")}</button></div> : cart.map(i => {
            const p = products.find(x => x.id === i.id)!;
            return <div key={i.id + "-" + i.size + "-" + i.color} className="mb-5 flex gap-4 border-b border-[#ded6cd] pb-5"><img src={p.image} alt={p.name} className="h-28 w-24 object-cover" /><div className="flex flex-1 flex-col justify-between"><div><h3 className="text-sm font-bold">{p.name}</h3><p className="mt-1 text-[10px] text-[#8b8179]">{t("Size", "المقاس")}: {i.size} · {t("Colour", "اللون")}: {i.color}</p><p className="mt-2 text-xs font-bold">{money(p.price)}</p></div><div className="flex items-center gap-3"><button onClick={() => qty(p.id, i.size, i.color, -1)} className="h-7 w-7 border border-[#d8cec4]">−</button><span className="text-xs">{i.qty}</span><button onClick={() => qty(p.id, i.size, i.color, 1)} className="h-7 w-7 border border-[#d8cec4]">+</button></div></div><button onClick={() => removeFromCart(p.id, i.size, i.color)} className="self-start text-[9px] uppercase tracking-[.14em] text-[#9a8e84]">{t("Remove", "حذف")}</button></div>;
          })}</div>
        {cart.length > 0 && <div className="border-t border-[#ded6cd] pt-5"><div className="mb-3 flex items-center justify-between text-sm"><span>{t("Subtotal", "الإجمالي")}</span><strong>{money(total)}</strong></div><div className="mb-4 flex items-center justify-between text-[10px] text-[#8b8179]"><span>{t("Delivery", "التوصيل")}</span><span>{t("Calculated at checkout", "يحدد عند تأكيد الطلب")}</span></div>
          {!checkoutOpen ? <button onClick={() => {
            setCheckoutOpen(true);
            setCheckoutNotice("");
          }} className="w-full bg-[#6f3440] py-4 text-[10px] font-bold uppercase tracking-[.2em] text-white">{t("Continue to checkout", "متابعة الطلب")}</button> : <div className="bg-[#eee9e2] p-4"><div className="mb-3 flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-[.15em]">{t("Checkout preview", "معاينة إتمام الطلب")}</p><button onClick={() => setCheckoutOpen(false)} className="text-lg">×</button></div><p className="text-xs leading-6 text-[#766d65]">{t("The checkout layout is ready for the store's order and payment integration. This preview does not send or save customer details.", "واجهة إتمام الطلب جاهزة للربط بنظام الطلبات والدفع. هذه المعاينة لا ترسل أو تحفظ بيانات العملاء.")}</p><p className="mt-3 text-[10px] font-bold text-[#6f3440]">{t("Demo only — no order has been placed.", "نسخة تجريبية — لم يتم تسجيل أي طلب.")}</p></div>}
          <p className="mt-4 text-center text-[9px] leading-5 text-[#9a8e84]">{t("Shipping across Egypt · Final checkout integration pending", "الشحن لجميع أنحاء مصر · ربط إتمام الطلب النهائي قيد التنفيذ")}</p>
        </div>}
      </aside></div>}

      {selected && <div className="fofa-overlay fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-black/45 p-3 sm:p-5" onClick={() => setSelected(null)}><div onClick={e => e.stopPropagation()} className="relative grid max-h-[94vh] w-full max-w-[900px] overflow-y-auto bg-[#f7f4ef] sm:grid-cols-2">
        <button onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 h-10 w-10 rounded-full bg-[#f7f4ef] text-xl shadow-sm" aria-label="Close product">×</button>
        <div className="relative min-h-[300px] bg-[#e1d8ce] sm:min-h-[600px]"><img src={selected.image} alt={selected.name} className="absolute inset-0 h-full w-full object-cover" />{selected.tag && <span className="absolute left-4 top-4 bg-[#f7f4ef] px-3 py-2 text-[8px] font-bold tracking-[.16em] text-[#6f3440]">{selected.tag}</span>}</div>
        <div className="flex flex-col justify-center p-6 sm:p-10"><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#7a3946]">{selected.category}</p><h2 className="fofa-serif mt-3 text-4xl sm:text-5xl">{selected.name}</h2><p className="mt-4 text-sm leading-7 text-[#7b7169]">{selected.description}</p><p className="mt-5 text-lg font-bold">{money(selected.price)}</p>
          <div className="mt-7"><div className="mb-3 flex items-center justify-between"><label className="text-[9px] font-bold uppercase tracking-[.18em]">{t("Choose size", "اختاري المقاس")}</label><span className="text-[9px] text-[#9a8e84]">{t("Size guide", "دليل المقاسات")}</span></div><div className="flex flex-wrap gap-2">{(selected.sizes || ["One size"]).map(size => <button key={size} onClick={() => setSelectedSize(size)} className={"min-w-12 border px-4 py-2 text-[10px] font-bold " + (selectedSize === size ? "border-[#6f3440] bg-[#6f3440] text-white" : "border-[#d8cec4] text-[#625a53] hover:border-[#6f3440]")}>{size}</button>)}</div></div>
          <div className="mt-6"><label className="mb-3 block text-[9px] font-bold uppercase tracking-[.18em]">{t("Choose colour", "اختاري اللون")}</label><div className="flex flex-wrap gap-3">{(selected.colors || [{
                name: "Default",
                hex: "#d9cbbb"
              }]).map(color => <button key={color.name} onClick={() => setSelectedColor(color.name)} className="flex items-center gap-2 text-[10px] text-[#625a53]" aria-label={color.name}><span className={"h-6 w-6 rounded-full border-2 " + (selectedColor === color.name ? "border-[#6f3440] ring-2 ring-[#6f3440]/20" : "border-white")} style={{
                  backgroundColor: color.hex
                }} />{color.name}</button>)}</div></div>
          <div className="mt-7 border-y border-[#ded6cd] py-4 text-[10px] leading-6 text-[#8b8179]">{t("Your selected size and colour will be added to the shopping bag. Product options shown are sample data for this preview.", "المقاس واللون المختاران سيضافان إلى حقيبة التسوق. الخيارات المعروضة بيانات تجريبية لهذه المعاينة.")}</div>
          <button onClick={() => add(selected, selectedSize, selectedColor)} className="mt-7 bg-[#6f3440] py-4 text-[10px] font-bold uppercase tracking-[.2em] text-white transition-colors hover:bg-[#512630]">{t("Add to bag", "أضيفي للحقيبة")}</button>
        </div></div></div>}

      {searchOpen && <div className="fofa-overlay fixed inset-0 z-[95] bg-black/40 p-4" onClick={() => setSearchOpen(false)}><div onClick={e => e.stopPropagation()} className="mx-auto mt-[8vh] w-full max-w-[680px] bg-[#f7f4ef] p-5 shadow-2xl sm:p-8"><div className="mb-6 flex items-center justify-between"><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#7a3946]">FOFA STORE</p><h2 className="fofa-serif mt-1 text-3xl">{t("Find your piece", "دوري على قطعتك")}</h2></div><button onClick={() => setSearchOpen(false)} className="h-10 w-10 rounded-full border border-[#ded6cd] text-xl">×</button></div><input autoFocus value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={t("Search products or collections...", "ابحثي عن منتج أو مجموعة...")} className="w-full border-b border-[#bfb3a8] bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#a59a90] focus:border-[#6f3440]" /><div className="mt-5 flex items-center justify-between text-[10px] text-[#8b8179]"><span>{shown.length} {t("matching pieces", "نتائج مطابقة")}</span><button onClick={() => {
            setSearchOpen(false);
            setWishlistOnly(false);
            document.getElementById("new-in")?.scrollIntoView({
              behavior: "smooth"
            });
          }} className="font-bold uppercase tracking-[.14em] text-[#6f3440]">{t("View results", "عرض النتائج")} →</button></div></div></div>}
    </div>;
};