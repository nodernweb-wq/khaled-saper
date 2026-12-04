export const waLink = (links, text = links.whatsappMessage) => `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(text)}`;
export const socialLink = (links, id) => (id === "whatsapp" ? waLink(links) : links[id] || "#");
export const abs = (base, p) => (!p ? "" : /^https?:/.test(p) ? p : base.replace(/\/$/, "") + p);
export const ar = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
