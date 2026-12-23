// resources/js/avatar/avatar.ts
function e(e = document) {
	Array.from(e.querySelectorAll("[data-ui-avatar]")).forEach((e) => {
		let t = e.querySelector("img"), n = e.querySelector("[data-ui-avatar-fallback]");
		function r() {
			t && (t.style.display = "none"), n && (n.style.display = "flex", n.setAttribute("aria-hidden", "false"));
		}
		if (t) {
			t.addEventListener("error", r, { once: !0 });
			let e = t;
			typeof e.naturalWidth == "number" && e.naturalWidth === 0 && e.complete === !0 && r();
		} else n && (n.style.display = "flex", n.setAttribute("aria-hidden", "false"));
	});
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => e()) : e());
// resources/js/combobox/combobox.ts
var t = 8, n = "[data-hui-combobox-option]", r = `${n}, [data-hui-combobox-custom-option]`, i = 0;
function a(e) {
	return `hui-combobox-${e}-${++i}`;
}
function o(e) {
	return e.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
function s() {
	let e = window.visualViewport;
	return e && e.width > 0 && e.height > 0 ? {
		top: e.offsetTop,
		left: e.offsetLeft,
		right: e.offsetLeft + e.width,
		bottom: e.offsetTop + e.height
	} : {
		top: 0,
		left: 0,
		right: window.innerWidth,
		bottom: window.innerHeight
	};
}
function c(e) {
	let t = e.parentElement;
	if (!t) return {
		x: 0,
		y: 0
	};
	let n = Array.from(t.children).find((e) => e.hasAttribute("data-hui-combobox-probe"));
	n || ((n = document.createElement("span")).setAttribute("data-hui-combobox-probe", ""), n.setAttribute("aria-hidden", "true"), n.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;", t.insertBefore(n, e));
	let r = n.getBoundingClientRect();
	return {
		x: r.left,
		y: r.top
	};
}
function l(e, n) {
	let { side: r, align: i } = function(e) {
		let [t, n] = (e || "bottom start").trim().toLowerCase().split(/\s+/);
		return {
			side: t === "top" ? "top" : "bottom",
			align: n === "start" || n === "end" ? n : "center"
		};
	}(n.getAttribute("data-hui-combobox-anchor")), a = parseFloat(n.getAttribute("data-hui-combobox-gap") || "4") || 0, o = s(), l = e.getBoundingClientRect();
	n.style.setProperty("--hui-combobox-anchor-width", `${l.width}px`), n.style.maxWidth = `${Math.max(0, o.right - o.left - 16)}px`, n.style.maxHeight = "";
	let { width: u, height: d } = n.getBoundingClientRect(), f = o.bottom - l.bottom - a - t, p = l.top - o.top - a - t, m = r === "bottom" ? f : p, h = m < d && (r === "bottom" ? p : f) > m ? r === "bottom" ? "top" : "bottom" : r, g = Math.max(0, h === "bottom" ? f : p);
	d > g && (n.style.maxHeight = `${Math.floor(g)}px`);
	let _ = Math.min(d, g), v = getComputedStyle(e).direction === "rtl", y;
	y = i === "center" ? l.left + l.width / 2 - u / 2 : i === "start" === v ? l.right - u : l.left, y = function(e, t, n) {
		return Math.min(Math.max(e, t), n);
	}(y, o.left + t, Math.max(o.left + t, o.right - t - u));
	let b = h === "bottom" ? l.bottom + a : l.top - a - _, x = c(n);
	n.style.left = `${Math.round(y - x.x)}px`, n.style.top = `${Math.round(b - x.y)}px`, n.setAttribute("data-placement", h), n.setAttribute("data-align", i);
}
function u(e, t) {
	return {
		base: (e.getAttribute(t) || "").split(/\s+/).filter(Boolean),
		from: (e.getAttribute(`${t}-from`) || "").split(/\s+/).filter(Boolean),
		to: (e.getAttribute(`${t}-to`) || "").split(/\s+/).filter(Boolean)
	};
}
function d(e, t) {
	return e.hasAttribute(t) || e.hasAttribute(`${t}-from`) || e.hasAttribute(`${t}-to`);
}
function f(e) {
	return new Promise((t) => {
		let n = getComputedStyle(e), r = (parseFloat(n.transitionDuration || "0") + parseFloat(n.transitionDelay || "0")) * 1e3;
		if (r <= 0) {
			t();
			return;
		}
		let i = !1, a = () => {
			i || (i = !0, e.removeEventListener("transitionend", a), t());
		};
		e.addEventListener("transitionend", a, { once: !0 }), setTimeout(a, r + 50);
	});
}
function p(e, t) {
	if (!d(e, t)) return Promise.resolve();
	let { base: n, from: r, to: i } = u(e, t);
	return n.length === 0 && r.length === 0 && i.length === 0 ? Promise.resolve() : (e.classList.add(...n, ...r), new Promise((e) => {
		requestAnimationFrame(() => requestAnimationFrame(() => e()));
	}).then(() => (e.classList.remove(...r), e.classList.add(...i), f(e))).then(() => {
		e.classList.remove(...n, ...i);
	}));
}
function m(e) {
	if (!e) return [];
	try {
		let t = JSON.parse(e);
		return (Array.isArray(t) ? t : [t]).filter((e) => e != null && e !== "").map(String);
	} catch {
		return [e];
	}
}
function h(e) {
	if (e.hasAttribute("data-hui-combobox-initialized")) return;
	let t = e.querySelector("[data-hui-combobox-input]"), i = e.querySelector("[data-hui-combobox-options]");
	if (!t || !i) return;
	e.setAttribute("data-hui-combobox-initialized", "");
	let s = e.querySelector("[data-hui-combobox-button]"), c = e.querySelector("[data-hui-combobox-clear]"), u = e.querySelector("[data-hui-combobox-no-results]"), f = e.querySelector("[data-hui-combobox-chips]"), h = f?.querySelector("template[data-hui-combobox-chip-template]") ?? null, g = e.querySelector("[data-hui-combobox-reference]") ?? t, _ = e.hasAttribute("data-hui-combobox-multiple"), v = e.hasAttribute("data-hui-combobox-searchable"), y = e.hasAttribute("data-hui-combobox-nullable"), b = e.hasAttribute("data-hui-combobox-immediate"), x = e.hasAttribute("data-hui-combobox-filter"), S = e.getAttribute("data-hui-combobox-name"), C = _ && parseInt(e.getAttribute("data-hui-combobox-max") || "", 10) || null, ee = v && e.hasAttribute("data-hui-combobox-allow-custom-options"), w = null, T = /* @__PURE__ */ new Map(), te = m(e.getAttribute("data-hui-combobox-value")), E = [], D = !1, ne = !1, O = null, k = "", re = "", ie = null, A = null;
	function j() {
		return e.hasAttribute("data-hui-combobox-disabled");
	}
	function M() {
		return C !== null && E.length >= C;
	}
	function N() {
		return Array.from(i.querySelectorAll(n));
	}
	function P() {
		let e = N().filter((e) => !e.hasAttribute("data-disabled") && !e.hasAttribute("data-hui-combobox-filtered"));
		return F() && !M() && e.push(w), e;
	}
	function ae() {
		if (!ee) return null;
		if (w && i.contains(w)) return w;
		let e = i.querySelector("template[data-hui-combobox-custom-option-template]")?.content.firstElementChild, t;
		if (e) t = e.cloneNode(!0);
		else {
			t = document.createElement("div");
			let e = document.createElement("span");
			e.setAttribute("data-hui-combobox-custom-query", ""), t.append("Create \"", e, "\"");
		}
		return t.setAttribute("data-hui-combobox-custom-option", ""), t.setAttribute("role", "option"), t.setAttribute("aria-selected", "false"), t.id = t.id || a("custom-option"), t.hidden = !0, i.appendChild(t), w = t, t;
	}
	function F() {
		return w !== null && !w.hidden && i.contains(w);
	}
	function oe() {
		return k.trim();
	}
	function se() {
		let e = ae();
		if (!e) return;
		let t = oe(), n = o(t), r = N().some((e) => o(I(e)) === n || L(e) === t) || E.some((e) => e === t || o(R(e)) === n);
		e.hidden = t === "" || r, e.hidden || (e.setAttribute("data-value", t), e.querySelectorAll("[data-hui-combobox-custom-query]").forEach((e) => {
			e.textContent !== t && (e.textContent = t);
		}), M() ? e.setAttribute("aria-disabled", "true") : e.removeAttribute("aria-disabled"));
	}
	function ce() {
		let n = oe();
		n === "" || j() || M() || (T.set(n, n), e.dispatchEvent(new CustomEvent("hui:combobox:create", {
			bubbles: !0,
			detail: { value: n }
		})), k = "", _ ? (G([...E, n]), t.value = "", B(), V(null), q()) : (G([n]), W(), X()));
	}
	function I(e) {
		return e.getAttribute("data-label") ?? (e.textContent || "").trim();
	}
	function L(e) {
		return e.getAttribute("data-value") ?? I(e);
	}
	function R(e) {
		return T.get(e) ?? e;
	}
	function z() {
		N().forEach((e) => {
			e.id ||= a("option"), e.setAttribute("role", "option"), T.set(L(e), I(e));
			let t = E.includes(L(e));
			e.setAttribute("aria-selected", t ? "true" : "false"), e.toggleAttribute("data-selected", t), e.hasAttribute("data-disabled") || !t && M() ? e.setAttribute("aria-disabled", "true") : e.removeAttribute("aria-disabled");
		}), le().forEach((e) => {
			let t = e.querySelector(":scope > [data-hui-combobox-group-label]");
			t && (t.id ||= a("group-label"), e.setAttribute("aria-labelledby", t.id));
		});
	}
	function le() {
		return Array.from(i.querySelectorAll("[data-hui-combobox-group]"));
	}
	function B() {
		let e = v && x ? o(k.trim()) : "";
		N().forEach((t) => {
			let n = e === "" || o(I(t)).includes(e);
			t.toggleAttribute("data-hui-combobox-filtered", !n), t.hidden = !n;
		}), le().forEach((e) => {
			let t = Array.from(e.querySelectorAll(n));
			e.hidden = t.length > 0 && t.every((e) => e.hasAttribute("data-hui-combobox-filtered"));
		}), se();
		let t = N().some((e) => !e.hasAttribute("data-hui-combobox-filtered")) || F();
		i.toggleAttribute("data-empty", !t), u && (u.hidden = t), O && !P().includes(O) && V(null);
	}
	function V(e, n = !0) {
		N().forEach((t) => t.toggleAttribute("data-active", t === e)), w?.toggleAttribute("data-active", w === e), O = e, e ? (t.setAttribute("aria-activedescendant", e.id), n && typeof e.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" })) : t.removeAttribute("aria-activedescendant");
	}
	function H(e) {
		let t = P();
		if (t.length === 0) return;
		let n = O ? t.indexOf(O) : -1;
		V(t[n === -1 ? e > 0 ? 0 : t.length - 1 : (n + e + t.length) % t.length]);
	}
	function U(e) {
		let t = P();
		V(t.length ? t[e === "first" ? 0 : t.length - 1] : null);
	}
	function ue(e) {
		let t = R(e), n, r = h?.content.firstElementChild;
		if (r) n = r.cloneNode(!0);
		else {
			n = document.createElement("span");
			let e = document.createElement("span");
			e.setAttribute("data-hui-combobox-chip-label", "");
			let t = document.createElement("button");
			t.setAttribute("data-hui-combobox-chip-remove", ""), t.textContent = "×", n.append(e, t);
		}
		n.setAttribute("data-hui-combobox-chip", ""), n.setAttribute("data-value", e);
		let i = n.querySelector("[data-hui-combobox-chip-label]");
		i && (i.textContent = t);
		let a = n.querySelector("[data-hui-combobox-chip-remove]");
		return a && (a instanceof HTMLButtonElement && (a.type = "button", a.disabled = j()), a.hasAttribute("aria-label") || a.setAttribute("aria-label", `Remove ${t}`)), n;
	}
	function W() {
		_ ? t.value = k : t.value = E.length ? R(E[0]) : "", de();
	}
	function de() {
		c && (c.hidden = E.length === 0 && t.value === "");
	}
	function G(t, n = !0) {
		let r = Array.from(new Set(t.map(String)));
		E = r.slice(0, _ ? C ?? r.length : 1), z(), e.querySelectorAll("input[data-hui-combobox-hidden-input]").forEach((e) => e.remove()), S && (_ ? E : [E[0] ?? ""]).forEach((t) => {
			let n = document.createElement("input");
			n.type = "hidden", n.name = S, n.value = t, n.disabled = j(), n.setAttribute("data-hui-combobox-hidden-input", ""), e.appendChild(n);
		}), f && (f.querySelectorAll("[data-hui-combobox-chip]").forEach((e) => e.remove()), E.forEach((e) => f.appendChild(ue(e)))), e.toggleAttribute("data-has-value", E.length > 0), e.toggleAttribute("data-max-reached", M()), de(), n && e.dispatchEvent(new CustomEvent("hui:combobox:change", {
			bubbles: !0,
			detail: {
				value: _ ? [...E] : E[0] ?? null,
				label: _ ? E.map(R) : E.length ? R(E[0]) : null
			}
		}));
	}
	function et(e) {
		if (e === w) {
			ce();
			return;
		}
		if (e.hasAttribute("data-disabled") || j()) return;
		let n = L(e);
		if (T.set(n, I(e)), !_) E[0] !== n && G([n]), k = "", W(), X();
		else {
			if (E.includes(n)) G(E.filter((e) => e !== n));
			else if (!M()) G([...E, n]);
			else return;
			k !== "" && (k = "", t.value = "", B(), q()), P().includes(e) && V(e, !1);
		}
	}
	function tt(e) {
		!j() && E.includes(e) && G(E.filter((t) => t !== e));
	}
	function K() {
		D && l(g, i);
	}
	function q() {
		D && A === null && (A = requestAnimationFrame(() => {
			A = null, K();
		}));
	}
	let J = null;
	function nt() {
		document.addEventListener("pointerdown", at, !0), window.addEventListener("scroll", q, !0), window.addEventListener("resize", q), window.visualViewport?.addEventListener("resize", q), window.visualViewport?.addEventListener("scroll", q), typeof ResizeObserver < "u" && (J = new ResizeObserver(q), J.observe(g), J.observe(i));
	}
	function rt() {
		document.removeEventListener("pointerdown", at, !0), window.removeEventListener("scroll", q, !0), window.removeEventListener("resize", q), window.visualViewport?.removeEventListener("resize", q), window.visualViewport?.removeEventListener("scroll", q), J?.disconnect(), J = null, A !== null && (cancelAnimationFrame(A), A = null);
	}
	function Y() {
		D || ne || j() || (D = !0, B(), i.hidden = !1, i.style.removeProperty("display"), K(), t.setAttribute("aria-expanded", "true"), s?.setAttribute("aria-expanded", "true"), e.setAttribute("data-open", ""), function(e) {
			let t = P().find((e) => E.includes(L(e)));
			t && V(t);
		}(null), nt(), p(i, "data-hui-combobox-enter"), e.dispatchEvent(new CustomEvent("hui:combobox:open", { bubbles: !0 })));
	}
	function X() {
		if (!D || ne) return;
		let n = () => {
			D = !1, ne = !1, i.hidden = !0, i.style.display = "none", t.setAttribute("aria-expanded", "false"), s?.setAttribute("aria-expanded", "false"), e.removeAttribute("data-open"), rt(), V(null), !_ && y && v && t.value.trim() === "" && E.length && G([]), k = "", W(), B(), e.dispatchEvent(new CustomEvent("hui:combobox:close", { bubbles: !0 }));
		};
		d(i, "data-hui-combobox-leave") ? (ne = !0, p(i, "data-hui-combobox-leave").then(n)) : n();
	}
	function it() {
		D ? X() : Y();
	}
	function at(t) {
		e.contains(t.target) || X();
	}
	function ot(e) {
		re += o(e), ie && clearTimeout(ie), ie = setTimeout(() => {
			re = "";
		}, 350);
		let t = P().find((e) => o(I(e)).startsWith(re));
		t && V(t);
	}
	function Z() {
		let n = j();
		e.toggleAttribute("data-disabled", n), t.disabled = n, s && (s.disabled = n), c && (c.disabled = n), e.querySelectorAll("input[data-hui-combobox-hidden-input]").forEach((e) => {
			e.disabled = n;
		}), f?.querySelectorAll("button[data-hui-combobox-chip-remove]").forEach((e) => {
			e.disabled = n;
		}), n && X();
	}
	t.id ||= a("input"), i.id ||= a("options"), t.setAttribute("role", "combobox"), t.setAttribute("aria-haspopup", "listbox"), t.setAttribute("aria-expanded", "false"), t.setAttribute("aria-controls", i.id), t.setAttribute("aria-autocomplete", v ? "list" : "none"), t.setAttribute("autocomplete", "off"), t.readOnly = !v, i.setAttribute("role", "listbox"), i.hidden = !0, i.style.display = "none", _ && i.setAttribute("aria-multiselectable", "true"), s && (s.type = "button", s.tabIndex = -1, s.setAttribute("aria-haspopup", "listbox"), s.setAttribute("aria-expanded", "false"), s.setAttribute("aria-controls", i.id)), c && (c.type = "button", c.tabIndex = -1, c.hasAttribute("aria-label") || c.setAttribute("aria-label", "Clear selection")), z(), G(te, !1), W(), B(), Z(), t.addEventListener("keydown", function(e) {
		if (!(e.isComposing || j())) switch (e.key) {
			case "ArrowDown":
				e.preventDefault(), D ? H(1) : (Y(), !e.altKey && !O && U("first"));
				break;
			case "ArrowUp":
				e.preventDefault(), e.altKey ? X() : D ? H(-1) : (Y(), O || U("last"));
				break;
			case "Home":
			case "End":
				D && !v && (e.preventDefault(), U(e.key === "Home" ? "first" : "last"));
				break;
			case "PageUp":
			case "PageDown":
				D && (e.preventDefault(), U(e.key === "PageUp" ? "first" : "last"));
				break;
			case "Enter":
				D ? (e.preventDefault(), O ? et(O) : X()) : v || (e.preventDefault(), Y());
				break;
			case " ":
				v || (e.preventDefault(), D && O ? et(O) : D || Y());
				break;
			case "Escape":
				D ? (e.preventDefault(), e.stopPropagation(), X()) : v && _ && t.value !== "" && (e.preventDefault(), k = "", t.value = "", B());
				break;
			case "Tab":
				D && X();
				break;
			case "Backspace":
				_ && t.value === "" && E.length > 0 && tt(E[E.length - 1]);
				break;
			default: v || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || (e.preventDefault(), D || Y(), ot(e.key));
		}
	}), t.addEventListener("input", function() {
		if (!v || j()) return;
		k = t.value, de(), D || Y(), B();
		let n = P();
		V(k.trim() !== "" && n.length ? n[0] : null), q(), e.dispatchEvent(new CustomEvent("hui:combobox:search", {
			bubbles: !0,
			detail: { query: k }
		}));
	}), t.addEventListener("click", () => {
		v ? Y() : it();
	}), t.addEventListener("focus", () => {
		b && Y();
	}), c?.addEventListener("pointerdown", (e) => e.preventDefault()), c?.addEventListener("click", (e) => {
		e.preventDefault(), j() || (k = "", t.value = "", E.length && G([]), B(), de(), q(), t.focus({ preventScroll: !0 }));
	}), s?.addEventListener("pointerdown", (e) => e.preventDefault()), s?.addEventListener("click", (e) => {
		e.preventDefault(), j() || (it(), t.focus({ preventScroll: !0 }));
	}), e.addEventListener("focusout", () => {
		setTimeout(() => {
			let t = document.activeElement;
			t && e.contains(t) || X();
		}, 0);
	}), i.addEventListener("pointerdown", (e) => e.preventDefault()), i.addEventListener("click", (e) => {
		let t = e.target.closest(r);
		t && i.contains(t) && et(t);
	}), i.addEventListener("pointermove", (e) => {
		let t = e.target.closest(r);
		t && t !== O && !t.hasAttribute("data-disabled") && V(t, !1);
	}), i.addEventListener("pointerleave", () => V(null)), f?.addEventListener("click", (e) => {
		let n = e.target.closest("[data-hui-combobox-chip-remove]")?.closest("[data-hui-combobox-chip]");
		n && (e.preventDefault(), tt(n.getAttribute("data-value") || ""), t.focus({ preventScroll: !0 }));
	}), e.closest("form")?.addEventListener("reset", () => {
		setTimeout(() => {
			k = "", G(te), W(), B();
		}, 0);
	});
	try {
		new MutationObserver(() => {
			z(), B(), D && (!O && k.trim() !== "" && U("first"), q());
		}).observe(i, {
			childList: !0,
			subtree: !0
		}), new MutationObserver(Z).observe(e, {
			attributes: !0,
			attributeFilter: ["data-hui-combobox-disabled"]
		});
	} catch {}
	e.hasAttribute("data-hui-combobox-open") && Y(), e._hui = {
		open: Y,
		close: X,
		toggle: it,
		getValue: () => _ ? [...E] : E[0] ?? null,
		setValue: (e) => {
			G(e === null ? [] : Array.isArray(e) ? e : [e]), W();
		}
	};
}
function g(e) {
	return document.getElementById(e)?._hui ?? null;
}
function _(e) {
	g(e)?.open();
}
function v(e) {
	g(e)?.close();
}
function y(e) {
	return g(e)?.getValue() ?? null;
}
function b(e, t) {
	g(e)?.setValue(t);
}
function x(e = document) {
	Array.from(e.querySelectorAll("[data-hui-combobox]")).forEach(h);
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => x()) : x());
// resources/js/dialog/dialog.ts
var S = "a[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])";
function C(e) {
	return Array.from(e.querySelectorAll(S));
}
function ee(e, t) {
	if (t.key !== "Tab") return;
	let n = C(e);
	if (n.length === 0) {
		t.preventDefault();
		return;
	}
	let r = n[0], i = n[n.length - 1];
	t.shiftKey ? document.activeElement === r && (t.preventDefault(), i.focus()) : document.activeElement === i && (t.preventDefault(), r.focus());
}
function w(e, t) {
	return {
		base: (e.getAttribute(`${t}`) || "").split(/\s+/).filter(Boolean),
		from: (e.getAttribute(`${t}-from`) || "").split(/\s+/).filter(Boolean),
		to: (e.getAttribute(`${t}-to`) || "").split(/\s+/).filter(Boolean)
	};
}
function T(e, t) {
	return e.hasAttribute(t) || e.hasAttribute(`${t}-from`) || e.hasAttribute(`${t}-to`);
}
function te() {
	return new Promise((e) => {
		requestAnimationFrame(() => requestAnimationFrame(() => e()));
	});
}
function E(e) {
	return new Promise((t) => {
		let n = getComputedStyle(e), r = (parseFloat(n.transitionDuration || "0") + parseFloat(n.transitionDelay || "0")) * 1e3;
		if (r <= 0) {
			t();
			return;
		}
		let i = !1, a = () => {
			i || (i = !0, e.removeEventListener("transitionend", a), t());
		};
		e.addEventListener("transitionend", a, { once: !0 }), setTimeout(a, r + 50);
	});
}
function D(e, t) {
	let { base: n, from: r, to: i } = w(e, t);
	return n.length === 0 && r.length === 0 && i.length === 0 ? Promise.resolve() : te().then(() => (e.classList.remove(...r), e.classList.add(...i), E(e))).then(() => {
		e.classList.remove(...n, ...i);
	});
}
function ne(e, t) {
	let { base: n, from: r, to: i } = w(e, t);
	return n.length === 0 && r.length === 0 && i.length === 0 ? Promise.resolve() : (e.classList.add(...n, ...r), te().then(() => (e.classList.remove(...r), e.classList.add(...i), E(e))));
}
function O(e) {
	let t = [];
	return (T(e, "data-hui-dialog-enter") || T(e, "data-hui-dialog-leave")) && t.push(e), t.push(...Array.from(e.querySelectorAll("[data-hui-dialog-enter], [data-hui-dialog-leave]"))), t;
}
function k(e) {
	if (e.hasAttribute("data-hui-dialog-initialized")) return;
	e.setAttribute("data-hui-dialog-initialized", "");
	let t = null, n = !1, r = e.hasAttribute("data-hui-dialog-no-escape"), i = e.hasAttribute("data-hui-dialog-no-backdrop-close"), a = e.hasAttribute("data-hui-dialog-scroll-lock");
	function o() {
		if (e.open || n) return;
		t = document.activeElement;
		let r = O(e).filter((e) => T(e, "data-hui-dialog-enter"));
		r.forEach((e) => function(e, t) {
			let { base: n, from: r } = w(e, t);
			(n.length > 0 || r.length > 0) && e.classList.add(...n, ...r);
		}(e, "data-hui-dialog-enter")), e.showModal(), e.setAttribute("data-hui-dialog-open", ""), a && (document.body.style.overflow = "hidden");
		let i = C(e);
		i.length > 0 && i[0].focus(), r.length > 0 && Promise.all(r.map((e) => D(e, "data-hui-dialog-enter"))), e.dispatchEvent(new CustomEvent("hui:dialog:open", { bubbles: !0 }));
	}
	function s() {
		if (!e.open || n) return;
		let r = O(e).filter((e) => T(e, "data-hui-dialog-leave"));
		function i() {
			e.close(), e.removeAttribute("data-hui-dialog-open"), a && (document.querySelector("dialog[data-hui-dialog][data-hui-dialog-scroll-lock][open]") || (document.body.style.overflow = "")), t && t.focus && t.focus(), t = null, n = !1, e.dispatchEvent(new CustomEvent("hui:dialog:close", { bubbles: !0 }));
		}
		if (r.length > 0) {
			n = !0;
			let e = r.map((e) => ne(e, "data-hui-dialog-leave"));
			Promise.all(e).then(() => {
				i(), r.forEach((e) => function(e, t) {
					let { base: n, to: r } = w(e, t);
					e.classList.remove(...n, ...r);
				}(e, "data-hui-dialog-leave"));
			});
		} else i();
	}
	e.addEventListener("keydown", (t) => {
		ee(e, t);
	}), e.addEventListener("cancel", (e) => {
		e.preventDefault(), r || s();
	}), e.addEventListener("click", (t) => {
		if (i) return;
		let n = t.target;
		(n === e || n.hasAttribute("data-hui-dialog-background")) && s();
	}), e.addEventListener("click", (e) => {
		e.target.closest("[data-hui-dialog-close]") && s();
	});
	let c = e.querySelector("[data-hui-dialog-title]"), l = e.querySelector("[data-hui-dialog-description]");
	c && (c.id ||= `hui-dialog-title-${ie()}`, e.setAttribute("aria-labelledby", c.id)), l && (l.id ||= `hui-dialog-desc-${ie()}`, e.setAttribute("aria-describedby", l.id)), e._hui = {
		open: o,
		close: s
	}, e.hasAttribute("data-hui-dialog-open") && (e.removeAttribute("data-hui-dialog-open"), o());
}
var re = 0;
function ie() {
	return `hui-${++re}-${Date.now()}`;
}
function A(e) {
	Array.from(e.querySelectorAll("[data-hui-dialog-trigger]")).forEach((e) => {
		e.hasAttribute("data-hui-dialog-trigger-bound") || (e.setAttribute("data-hui-dialog-trigger-bound", ""), e.addEventListener("click", () => {
			let t = e.getAttribute("data-hui-dialog-trigger");
			if (!t) return;
			let n = document.getElementById(t);
			n && n._hui && n._hui.open();
		}));
	});
}
function j(e = document) {
	Array.from(e.querySelectorAll("[data-hui-dialog]")).forEach(k), A(e);
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => j()) : j());
// resources/js/disclosure/disclosure.ts
function M(e = document) {
	let t = Array.from(e.querySelectorAll("[data-hui-disclosure]")), n = (e, t) => {
		let n = e.hasAttribute("open");
		t === "close" || t === void 0 && n ? (e.removeAttribute("open"), e.removeAttribute("data-opened")) : (t === "open" || t === void 0 && !n) && (e.setAttribute("open", ""), e.setAttribute("data-opened", String(Date.now())));
	}, r = (e, t, r) => {
		if (!Number.isFinite(t) || t <= 0) return;
		let i = Array.from(e.querySelectorAll(":scope > [data-hui-disclosure]")).filter((e) => e.hasAttribute("open")).sort((e, t) => Number(e.getAttribute("data-opened") ?? "0") - Number(t.getAttribute("data-opened") ?? "0")), a = i.length - t;
		if (!(a <= 0)) {
			for (let e of i) {
				if (a <= 0) break;
				r && e === r || (n(e, "close"), a--);
			}
			a > 0 && r && r.hasAttribute("open") && n(r, "close");
		}
	};
	t.forEach((e) => {
		let t = e.querySelector("[data-hui-disclosure-summary]");
		t && t.addEventListener("click", (t) => {
			if (t.preventDefault(), e.hasAttribute("data-disabled")) return;
			let i = e.parentElement?.matches("[data-hui-disclosure-container]") ? e.parentElement : null, a = !e.hasAttribute("open");
			if (n(e), i && a) {
				let t = i.getAttribute("data-max-count");
				r(i, t ? parseInt(t, 10) : NaN, e);
			}
		});
	});
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => M()) : M());
// resources/js/dropdown/dropdown.ts
var N = "[data-hui-dropdown-item]:not([data-disabled])";
function P(e, t) {
	let n = e.getBoundingClientRect(), { innerHeight: r } = window;
	t.style.maxHeight = "";
	let i = t.hasAttribute("hidden");
	i && t.removeAttribute("hidden");
	let a = t.style.visibility, o = t.style.display;
	t.style.visibility = "hidden", t.style.display = "block";
	let s = t.getBoundingClientRect().height;
	t.style.visibility = a, t.style.display = o, i && t.setAttribute("hidden", "");
	let c = r - n.bottom - 4 - 8, l = n.top - 4 - 8, u;
	(u = c >= s ? "bottom" : l >= s ? "top" : c >= l ? "bottom" : "top") == "bottom" ? (t.style.top = "calc(100% + 4px)", t.style.bottom = "", c < s && (t.style.maxHeight = `${Math.floor(c)}px`)) : (t.style.bottom = "calc(100% + 4px)", t.style.top = "", l < s && (t.style.maxHeight = `${Math.floor(l)}px`)), t.setAttribute("data-placement", u);
}
function ae(e, t) {
	return {
		base: (e.getAttribute(t) || "").split(/\s+/).filter(Boolean),
		from: (e.getAttribute(`${t}-from`) || "").split(/\s+/).filter(Boolean),
		to: (e.getAttribute(`${t}-to`) || "").split(/\s+/).filter(Boolean)
	};
}
function F(e, t) {
	return e.hasAttribute(t) || e.hasAttribute(`${t}-from`) || e.hasAttribute(`${t}-to`);
}
function oe() {
	return new Promise((e) => {
		requestAnimationFrame(() => requestAnimationFrame(() => e()));
	});
}
function se(e) {
	return new Promise((t) => {
		let n = getComputedStyle(e), r = (parseFloat(n.transitionDuration || "0") + parseFloat(n.transitionDelay || "0")) * 1e3;
		if (r <= 0) {
			t();
			return;
		}
		let i = !1, a = () => {
			i || (i = !0, e.removeEventListener("transitionend", a), t());
		};
		e.addEventListener("transitionend", a, { once: !0 }), setTimeout(a, r + 50);
	});
}
function ce(e) {
	if (!F(e, "data-hui-dropdown-enter")) return Promise.resolve();
	let { base: t, from: n, to: r } = ae(e, "data-hui-dropdown-enter");
	return t.length === 0 && n.length === 0 && r.length === 0 ? Promise.resolve() : (e.classList.add(...t, ...n), oe().then(() => (e.classList.remove(...n), e.classList.add(...r), se(e))).then(() => {
		e.classList.remove(...t, ...r);
	}));
}
function I(e) {
	if (!F(e, "data-hui-dropdown-leave")) return Promise.resolve();
	let { base: t, from: n, to: r } = ae(e, "data-hui-dropdown-leave");
	return t.length === 0 && n.length === 0 && r.length === 0 ? Promise.resolve() : (e.classList.add(...t, ...n), oe().then(() => (e.classList.remove(...n), e.classList.add(...r), se(e))).then(() => {
		e.classList.remove(...t, ...r);
	}));
}
function L(e) {
	if (e.hasAttribute("data-hui-dropdown-initialized")) return;
	e.setAttribute("data-hui-dropdown-initialized", "");
	let t = e.querySelector("[data-hui-dropdown-trigger]"), n = e.querySelector("[data-hui-dropdown-items]");
	if (!t || !n) return;
	let r = !1, i = !1, a = -1, o = "", s = null;
	function c() {
		return Array.from(n.querySelectorAll(N));
	}
	function l(e) {
		c().forEach((t, n) => {
			n === e ? (t.setAttribute("data-active", ""), t.setAttribute("tabindex", "0"), t.focus()) : (t.removeAttribute("data-active"), t.setAttribute("tabindex", "-1"));
		}), a = e;
	}
	function u() {
		c().forEach((e) => {
			e.removeAttribute("data-active"), e.setAttribute("tabindex", "-1");
		}), a = -1;
	}
	function d(a = !1) {
		r || i || (r = !0, P(t, n), n.style.display = "block", n.removeAttribute("hidden"), t.setAttribute("aria-expanded", "true"), e.setAttribute("data-open", ""), a && c().length > 0 && l(0), ce(n), requestAnimationFrame(() => {
			document.addEventListener("pointerdown", m, !0);
		}), e.dispatchEvent(new CustomEvent("hui:dropdown:open", { bubbles: !0 })));
	}
	function f(a = !0) {
		if (!r || i) return;
		function o() {
			r = !1, i = !1, n.style.display = "none", n.setAttribute("hidden", ""), t.setAttribute("aria-expanded", "false"), e.removeAttribute("data-open"), u(), document.removeEventListener("pointerdown", m, !0), a && t.focus(), e.dispatchEvent(new CustomEvent("hui:dropdown:close", { bubbles: !0 }));
		}
		F(n, "data-hui-dropdown-leave") ? (i = !0, I(n).then(o)) : o();
	}
	function p() {
		r ? f() : d();
	}
	function m(t) {
		e.contains(t.target) || f(!1);
	}
	function h(e) {
		o += e.toLowerCase(), s && clearTimeout(s), s = setTimeout(() => {
			o = "";
		}, 350);
		let t = c().findIndex((e) => (e.textContent || "").trim().toLowerCase().startsWith(o));
		t !== -1 && l(t);
	}
	function g(e) {
		let t = c();
		if (t.length !== 0) switch (e.key) {
			case "ArrowDown":
				e.preventDefault(), r ? l(a < t.length - 1 ? a + 1 : 0) : d(!0);
				break;
			case "ArrowUp":
				e.preventDefault(), r ? l(a > 0 ? a - 1 : t.length - 1) : (d(), l(t.length - 1));
				break;
			case "Home":
				r && (e.preventDefault(), l(0));
				break;
			case "End":
				r && (e.preventDefault(), l(t.length - 1));
				break;
			case "Enter":
			case " ":
				e.preventDefault(), r && a >= 0 && a < t.length ? (t[a].click(), f()) : r || d(!0);
				break;
			case "Escape":
				r && (e.preventDefault(), f());
				break;
			case "Tab":
				r && f();
				break;
			default: r && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && (e.preventDefault(), h(e.key));
		}
	}
	let _ = n.id;
	_ || (_ = `hui-dropdown-items-${++R}-${Date.now()}`, n.id = _), t.setAttribute("aria-haspopup", "true"), t.setAttribute("aria-expanded", "false"), t.setAttribute("aria-controls", _), n.setAttribute("role", "menu"), n.style.display = "none", n.setAttribute("hidden", ""), c().forEach((e) => {
		e.getAttribute("role") || e.setAttribute("role", "menuitem"), e.setAttribute("tabindex", "-1");
	}), Array.from(n.querySelectorAll("[data-hui-dropdown-item]")).forEach((e) => {
		e.getAttribute("role") || e.setAttribute("role", "menuitem"), e.hasAttribute("data-disabled") && e.setAttribute("aria-disabled", "true");
	}), t.addEventListener("click", (e) => {
		e.preventDefault(), p();
	}), t.addEventListener("keydown", g), n.addEventListener("keydown", g), n.addEventListener("click", (e) => {
		let t = e.target.closest(N);
		t && (t.dispatchEvent(new CustomEvent("hui:dropdown:select", {
			bubbles: !0,
			detail: { value: t.getAttribute("data-value") || t.textContent?.trim() }
		})), f());
	}), n.addEventListener("pointerenter", (e) => {
		let t = e.target.closest(N);
		if (t) {
			let e = c().indexOf(t);
			e !== -1 && l(e);
		}
	}, !0), n.addEventListener("pointerleave", (e) => {
		e.target.closest(N) && u();
	}, !0), e._hui = {
		open: d,
		close: f,
		toggle: p
	};
}
var R = 0;
function z(e = document) {
	Array.from(e.querySelectorAll("[data-hui-dropdown]")).forEach(L);
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => z()) : z());
// resources/js/flyout/flyout.ts
var le = "a[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])";
function B(e) {
	return Array.from(e.querySelectorAll(le));
}
function V(e, t) {
	if (t.key !== "Tab") return;
	let n = B(e);
	if (n.length === 0) {
		t.preventDefault();
		return;
	}
	let r = n[0], i = n[n.length - 1];
	t.shiftKey ? document.activeElement === r && (t.preventDefault(), i.focus()) : document.activeElement === i && (t.preventDefault(), r.focus());
}
function H(e, t) {
	return {
		base: (e.getAttribute(t) || "").split(/\s+/).filter(Boolean),
		from: (e.getAttribute(`${t}-from`) || "").split(/\s+/).filter(Boolean),
		to: (e.getAttribute(`${t}-to`) || "").split(/\s+/).filter(Boolean)
	};
}
function U(e, t) {
	return e.hasAttribute(t) || e.hasAttribute(`${t}-from`) || e.hasAttribute(`${t}-to`);
}
function ue() {
	return new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(() => e())));
}
function W(e) {
	return new Promise((t) => {
		let n = getComputedStyle(e), r = (parseFloat(n.transitionDuration || "0") + parseFloat(n.transitionDelay || "0")) * 1e3;
		if (r <= 0) {
			t();
			return;
		}
		let i = !1, a = () => {
			i || (i = !0, e.removeEventListener("transitionend", a), t());
		};
		e.addEventListener("transitionend", a, { once: !0 }), setTimeout(a, r + 50);
	});
}
function de(e, t) {
	let { base: n, from: r, to: i } = H(e, t);
	return n.length === 0 && r.length === 0 && i.length === 0 ? Promise.resolve() : ue().then(() => (e.classList.remove(...r), e.classList.add(...i), W(e))).then(() => {
		e.classList.remove(...n, ...i);
	});
}
function G(e, t) {
	let { base: n, from: r, to: i } = H(e, t);
	return n.length === 0 && r.length === 0 && i.length === 0 ? Promise.resolve() : (e.classList.add(...n, ...r), ue().then(() => (e.classList.remove(...r), e.classList.add(...i), W(e))));
}
function et(e) {
	let t = [];
	return (U(e, "data-hui-flyout-enter") || U(e, "data-hui-flyout-leave")) && t.push(e), t.push(...Array.from(e.querySelectorAll("[data-hui-flyout-enter], [data-hui-flyout-leave]"))), t;
}
function tt(e) {
	let t = e.getAttribute("data-hui-flyout-inline");
	if (!t) return null;
	let n = parseInt(t, 10);
	return Number.isFinite(n) && n > 0 ? n : null;
}
function K(e) {
	let t = tt(e);
	return t !== null && window.innerWidth >= t;
}
var q = {
	left: "x",
	right: "x",
	top: "y",
	bottom: "y"
}, J = {
	left: -1,
	right: 1,
	top: -1,
	bottom: 1
};
function nt(e, t, n) {
	switch (e) {
		case "left": return {
			inward: t,
			cross: n
		};
		case "right": return {
			inward: -t,
			cross: n
		};
		case "top": return {
			inward: n,
			cross: t
		};
		case "bottom": return {
			inward: -n,
			cross: t
		};
	}
}
function rt(e, t, n, r) {
	switch (n) {
		case "left": return e <= r;
		case "right": return e >= window.innerWidth - r;
		case "top": return t <= r;
		case "bottom": return t >= window.innerHeight - r;
	}
}
function Y(e) {
	if (e.hasAttribute("data-hui-flyout-initialized")) return;
	e.setAttribute("data-hui-flyout-initialized", "");
	let t = null, n = !1, r = e.hasAttribute("data-hui-flyout-no-escape"), i = e.hasAttribute("data-hui-flyout-no-backdrop-close"), a = e.hasAttribute("data-hui-flyout-scroll-lock");
	function o() {
		K(e) && (e.open && e.close(), e.removeAttribute("data-hui-flyout-open"));
	}
	function s() {
		if (K(e) || e.open || n) return;
		t = document.activeElement;
		let r = et(e).filter((e) => U(e, "data-hui-flyout-enter"));
		r.forEach((e) => function(e, t) {
			let { base: n, from: r } = H(e, t);
			(n.length > 0 || r.length > 0) && e.classList.add(...n, ...r);
		}(e, "data-hui-flyout-enter")), e.showModal(), e.setAttribute("data-hui-flyout-open", ""), a && (document.body.style.overflow = "hidden");
		let i = B(e);
		i.length > 0 && i[0].focus(), r.length > 0 && Promise.all(r.map((e) => de(e, "data-hui-flyout-enter"))), e.dispatchEvent(new CustomEvent("hui:flyout:open", { bubbles: !0 }));
	}
	function c(r = {}) {
		if (K(e) || !e.open || n) return;
		let i = et(e), o = r.immediate ? [] : i.filter((e) => U(e, "data-hui-flyout-leave"));
		function s() {
			e.close(), e.removeAttribute("data-hui-flyout-open"), a && (document.querySelector("dialog[data-hui-flyout][data-hui-flyout-scroll-lock][open]") || (document.body.style.overflow = "")), t && t.focus && t.focus(), t = null, n = !1, e.dispatchEvent(new CustomEvent("hui:flyout:close", { bubbles: !0 }));
		}
		if (o.length > 0) {
			n = !0;
			let e = o.map((e) => G(e, "data-hui-flyout-leave"));
			Promise.all(e).then(() => {
				s(), o.forEach((e) => function(e, t) {
					let { base: n, to: r } = H(e, t);
					e.classList.remove(...n, ...r);
				}(e, "data-hui-flyout-leave"));
			});
		} else s();
	}
	e.addEventListener("keydown", (t) => {
		V(e, t);
	}), e.addEventListener("cancel", (e) => {
		e.preventDefault(), r || c();
	}), e.addEventListener("click", (t) => {
		if (i) return;
		let n = t.target;
		(n === e || n.hasAttribute("data-hui-flyout-background")) && c();
	}), e.addEventListener("click", (e) => {
		e.target.closest("[data-hui-flyout-close]") && c();
	});
	let l = e.querySelector("[data-hui-flyout-title]"), u = e.querySelector("[data-hui-flyout-description]");
	l && (l.id ||= `hui-flyout-title-${it()}`, e.setAttribute("aria-labelledby", l.id)), u && (u.id ||= `hui-flyout-desc-${it()}`, e.setAttribute("aria-describedby", u.id));
	let d = tt(e);
	d !== null && (window.matchMedia(`(min-width: ${d}px)`).addEventListener("change", o), o());
	let f = function(e) {
		let t = e.getAttribute("data-hui-flyout-swipe");
		return t === "open" || t === "close" || t === "both" ? t : null;
	}(e);
	if (f) {
		let t = function(e) {
			let t = e.getAttribute("data-hui-flyout-position");
			return t === "left" || t === "top" || t === "bottom" ? t : "right";
		}(e);
		(f === "close" || f === "both") && function(t) {
			let r = q[t], i = J[t];
			Array.from(e.querySelectorAll("[data-hui-flyout-panel]")).forEach((a) => {
				let o = 0, s = 0, l = 0, u = 0, d = 0, f = 0, p = !1, m = !1;
				function h() {
					p = !1, m = !1, u = 0, d = 0;
				}
				function g(e, t) {
					a.style.transition = "transform 0.2s cubic-bezier(0.3, 0, 0.2, 1)", a.style.transform = e, W(a).then(() => {
						t && t(), a.style.transition = "", a.style.transform = "";
					});
				}
				a.addEventListener("touchstart", (t) => {
					if (t.touches.length !== 1 || !e.open || K(e) || n) return;
					let i = t.touches[0];
					o = i.clientX, s = i.clientY, l = t.timeStamp, f = r === "x" ? a.getBoundingClientRect().width : a.getBoundingClientRect().height, h();
				}, { passive: !0 }), a.addEventListener("touchmove", (n) => {
					if (n.touches.length !== 1 || !e.open || K(e)) return;
					let c = n.touches[0], f = r === "x" ? c.clientX - o : c.clientY - s, h = r === "x" ? c.clientY - s : c.clientX - o, g = f * i;
					if (!p) {
						if (Math.abs(f) < 8 && Math.abs(h) < 8) return;
						p = !0, (m = Math.abs(f) > Math.abs(h) && g > 0 && function(e, t) {
							return t === "left" || t === "right" ? !0 : t === "bottom" ? e.scrollTop <= 0 : e.scrollTop + e.clientHeight >= e.scrollHeight - 1;
						}(a, t)) && (a.style.transition = "none");
					}
					if (!m) return;
					n.preventDefault();
					let _ = Math.max(0, g), v = n.timeStamp - l;
					v > 0 && (d = (_ - u) / v), u = _, l = n.timeStamp, a.style.transform = r === "x" ? `translateX(${i * _}px)` : `translateY(${i * _}px)`;
				}, { passive: !1 });
				function _() {
					if (!m) {
						h();
						return;
					}
					let e = f > 0 && u > f * .4 || d > .5;
					h(), n = !0, e ? g(r === "x" ? `translateX(${i * 100}%)` : `translateY(${i * 100}%)`, () => {
						n = !1, c({ immediate: !0 });
					}) : g(r === "x" ? "translateX(0)" : "translateY(0)", () => {
						n = !1;
					});
				}
				a.addEventListener("touchend", _, { passive: !0 }), a.addEventListener("touchcancel", _, { passive: !0 });
			});
		}(t), (f === "open" || f === "both") && function(t) {
			let r = !1, i = 0, a = 0;
			document.addEventListener("touchstart", (o) => {
				if (!e.isConnected || o.touches.length !== 1 || e.open || K(e) || n) return;
				let s = o.touches[0];
				rt(s.clientX, s.clientY, t, 24) && (r = !0, i = s.clientX, a = s.clientY);
			}, { passive: !0 }), document.addEventListener("touchmove", (e) => {
				if (!r || e.touches.length !== 1) return;
				let n = e.touches[0], { inward: o, cross: c } = nt(t, n.clientX - i, n.clientY - a);
				o > 48 && o > Math.abs(c) && (r = !1, s());
			}, { passive: !0 });
			let o = () => {
				r = !1;
			};
			document.addEventListener("touchend", o, { passive: !0 }), document.addEventListener("touchcancel", o, { passive: !0 });
		}(t);
	}
	e._hui = {
		open: s,
		close: c
	}, e.hasAttribute("data-hui-flyout-open") && (e.removeAttribute("data-hui-flyout-open"), s());
}
var X = 0;
function it() {
	return `hui-${++X}-${Date.now()}`;
}
function at(e) {
	Array.from(e.querySelectorAll("[data-hui-flyout-trigger]")).forEach((e) => {
		e.hasAttribute("data-hui-flyout-trigger-bound") || (e.setAttribute("data-hui-flyout-trigger-bound", ""), e.addEventListener("click", () => {
			let t = e.getAttribute("data-hui-flyout-trigger");
			if (!t) return;
			let n = document.getElementById(t);
			n && n._hui && n._hui.open();
		}));
	});
}
function ot(e = document) {
	Array.from(e.querySelectorAll("[data-hui-flyout]")).forEach(Y), at(e);
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => ot()) : ot());
// resources/js/range-slider/range-slider.ts
function Z(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function st(e, t, n) {
	return n === t ? 0 : (e - t) / (n - t) * 100;
}
function ct(e = document) {
	Array.from(e.querySelectorAll("[data-hui-range-slider]")).forEach((e) => {
		let t = e.querySelector("[data-hui-range-slider-track]") || e, n = e.querySelector("[data-hui-range-slider-track-value]"), r = e.querySelector("input.hui-range-slider-thumb[data-hui-range-slider-thumb=\"min\"]"), i = e.querySelector("input.hui-range-slider-thumb[data-hui-range-slider-thumb=\"max\"]"), a = !!i, o = [r, i].filter(Boolean), s = Array.from(e.querySelectorAll("[data-hui-range-slider-value=\"min\"]")), c = Array.from(e.querySelectorAll("[data-hui-range-slider-value=\"max\"]")), l = s.filter((e) => e instanceof HTMLInputElement), u = c.filter((e) => e instanceof HTMLInputElement), d = s.filter((e) => !(e instanceof HTMLInputElement)), f = c.filter((e) => !(e instanceof HTMLInputElement));
		if (!r && !i) return;
		let { min: p, max: m, step: h } = (() => {
			let e = r || i;
			return {
				min: Number(e.min || "0"),
				max: Number(e.max || "100"),
				step: Number(e.step || "1")
			};
		})();
		function g() {
			let t = o.some((e) => !e.disabled);
			e.setAttribute("aria-disabled", t ? "false" : "true");
		}
		function _(e = "init") {
			let t = Number(r?.value ?? p), o = a ? Number(i.value) : m;
			if (t = Z(t, p, m), o = Z(o, p, m), a && (e === "min" && t > o && (t = o), e === "max" && o < t && (o = t)), r && Number(r.value) !== t && (r.value = String(t)), a && Number(i.value) !== o && (i.value = String(o)), l.forEach((e) => {
				Number(e.value) !== t && (e.value = String(t));
			}), u.forEach((e) => {
				a && Number(e.value) !== o && (e.value = String(o));
			}), d.forEach((e) => {
				e.textContent !== String(t) && (e.textContent = String(t));
			}), f.forEach((e) => {
				let t = String(o);
				e.textContent !== t && (e.textContent = t);
			}), n) {
				if (a) {
					let e = st(t, p, m), r = st(o, p, m);
					n.style.left = `${e}%`, n.style.width = `${Math.max(0, r - e)}%`;
				} else {
					let e = st(t, p, m);
					n.style.left = `${e}%`, n.style.width = `${Math.max(0, 100 - e)}%`;
				}
			}
		}
		r && (r.addEventListener("input", () => _("min")), r.addEventListener("change", () => _("min"))), i && (i.addEventListener("input", () => _("max")), i.addEventListener("change", () => _("max")));
		let v = (e) => {
			let t = h || 1;
			return Math.round((e - p) / t) * t + p;
		};
		if (l.length && r) {
			let e = () => {
				let e = Number(l[l.length - 1].value);
				if (Number.isNaN(e)) return;
				let t = v(e), n = a ? Number(i.value) : m, o = Z(t, p, n);
				String(o) === r.value ? _("min") : (r.value = String(o), r.dispatchEvent(new Event("input", { bubbles: !0 })), r.dispatchEvent(new Event("change", { bubbles: !0 })));
			};
			l.forEach((t) => {
				t.addEventListener("input", e), t.addEventListener("change", e);
			});
		}
		if (u.length && i) {
			let e = () => {
				let e = Number(u[u.length - 1].value);
				if (Number.isNaN(e)) return;
				let t = Z(v(e), r ? Number(r.value) : p, m);
				String(t) === i.value ? _("max") : (i.value = String(t), i.dispatchEvent(new Event("input", { bubbles: !0 })), i.dispatchEvent(new Event("change", { bubbles: !0 })));
			};
			u.forEach((t) => {
				t.addEventListener("input", e), t.addEventListener("change", e);
			});
		}
		function y(e) {
			if ((!r || r.disabled) && (!i || i.disabled)) return;
			let n = t.getBoundingClientRect(), o = Z((e - n.left) / n.width, 0, 1), s = p + o * (m - p), c = Math.round((s - p) / (h || 1)) * (h || 1) + p, l = Number(r?.value ?? p), u = a ? Number(i.value) : m, d = Math.abs(c - l), f = a ? Math.abs(c - u) : 1e400, g = "min";
			if (a && !i.disabled && (g = r && !r.disabled ? f === d ? c > (l + u) / 2 ? "max" : "min" : f < d ? "max" : "min" : "max"), g === "min" && r) {
				let e = Z(c, p, a ? Number(i.value) : m);
				String(e) === r.value ? _("min") : (r.value = String(e), r.dispatchEvent(new Event("input", { bubbles: !0 })), r.dispatchEvent(new Event("change", { bubbles: !0 })));
			} else if (g === "max" && i) {
				let e = Z(c, r ? Number(r.value) : p, m);
				String(e) === i.value ? _("max") : (i.value = String(e), i.dispatchEvent(new Event("input", { bubbles: !0 })), i.dispatchEvent(new Event("change", { bubbles: !0 })));
			}
		}
		{
			let e = t, n = 0, r = !1, i = null, a = (e) => {
				(i === null || e.pointerId === i) && Math.abs(e.clientX - n) > 4 && (r = !0);
			}, o = (e) => {
				(i === null || e.pointerId === i) && (window.removeEventListener("pointermove", a, !0), window.removeEventListener("pointerup", o, !0), window.removeEventListener("pointercancel", o, !0), r || (y(e.clientX), e.preventDefault(), e.stopPropagation()), r = !1, i = null);
			};
			e.addEventListener("pointerdown", (e) => {
				n = e.clientX, r = !1, i = e.pointerId, window.addEventListener("pointermove", a, !0), window.addEventListener("pointerup", o, !0), window.addEventListener("pointercancel", o, !0);
			}, !0);
			let s = 0, c = !1, l = (e) => {
				Math.abs(e.clientX - s) > 4 && (c = !0);
			}, u = (e) => {
				window.removeEventListener("mousemove", l, !0), window.removeEventListener("mouseup", u, !0), c || (y(e.clientX), e.preventDefault(), e.stopPropagation()), c = !1;
			};
			e.addEventListener("mousedown", (e) => {
				s = e.clientX, c = !1, window.addEventListener("mousemove", l, !0), window.addEventListener("mouseup", u, !0);
			}, !0);
		}
		let b = new MutationObserver(() => g());
		o.forEach((e) => b.observe(e, {
			attributes: !0,
			attributeFilter: ["disabled"]
		})), g(), _("init");
	});
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => ct()) : ct());
// resources/js/tabs/tabs.ts
function Q(e, t) {
	return e.hasAttribute(t);
}
function lt(e) {
	for (let t = 0; t < e.length; t++) if (!Q(e[t], "data-disabled")) return t;
	return 0;
}
function ut(e = document) {
	Array.from(e.querySelectorAll("[data-hui-tabs]")).forEach((e) => {
		let t = e.querySelector("[data-hui-tablist]") || e, n = Array.from(e.querySelectorAll("[data-hui-tab]")), r = Array.from(e.querySelectorAll("[data-hui-tabpanel]"));
		if (!n.length || !r.length) return;
		let i = e.getAttribute("data-hui-tabs-orientation") === "vertical" || e.hasAttribute("data-hui-tabs-vertical");
		t.setAttribute("role", "tablist"), t.setAttribute("aria-orientation", i ? "vertical" : "horizontal");
		let a = Math.random().toString(36).slice(2);
		n.forEach((e, t) => {
			e.id ||= `hui-tab-${a}-${t}`;
		}), r.forEach((e, t) => {
			e.id ||= `hui-tabpanel-${a}-${t}`;
		});
		let o = Math.min(n.length, r.length);
		for (let e = 0; e < o; e++) {
			let t = n[e], i = r[e];
			t.setAttribute("role", "tab"), i.setAttribute("role", "tabpanel"), t.setAttribute("aria-controls", i.id), i.setAttribute("aria-labelledby", t.id);
		}
		function s(e, t) {
			let r = e;
			for (let e = 0; e < o; e++) if (r = (r + t + o) % o, !Q(n[r], "data-disabled")) return r;
			return e;
		}
		let c = Math.max(0, Math.min(function() {
			let t = e.getAttribute("data-hui-tabs-initial-index");
			if (t !== null) {
				let e = parseInt(t, 10);
				if (!Number.isNaN(e) && e >= 0 && e < o) return e;
			}
			for (let e = 0; e < o; e++) {
				let t = n[e], i = r[e];
				if (Q(t, "data-active") || Q(i, "data-active")) return e;
			}
			return lt(n);
		}(), o - 1));
		Q(n[c], "data-disabled") && (c = lt(n));
		let l = !1;
		function u(e, t, n) {
			let r = e.hasAttribute(t);
			n && !r && e.setAttribute(t, ""), !n && r && e.removeAttribute(t);
		}
		function d(e, t, n) {
			e.getAttribute(t) !== n && e.setAttribute(t, n);
		}
		function f(e = !1) {
			l = !0;
			for (let e = 0; e < o; e++) {
				let t = e === c, i = n[e], a = r[e];
				d(i, "aria-selected", t ? "true" : "false"), i.tabIndex = t && !Q(i, "data-disabled") ? 0 : -1, u(i, "data-active", t), u(a, "data-active", t), u(a, "hidden", !t);
			}
			e && n[c].focus(), l = !1;
		}
		function p(e, t = !1) {
			e < 0 || e >= o || Q(n[e], "data-disabled") || (e === c ? t && n[c].focus() : (c = e, f(t)));
		}
		n.forEach((e, t) => {
			e.addEventListener("click", (n) => {
				Q(e, "data-disabled") ? n.preventDefault() : p(t, !0);
			});
		}), t.addEventListener("keydown", (e) => {
			let t = e.key, r = !1;
			i ? (t === "ArrowUp" && (p(s(c, -1), !0), r = !0), t === "ArrowDown" && (p(s(c, 1), !0), r = !0)) : (t === "ArrowLeft" && (p(s(c, -1), !0), r = !0), t === "ArrowRight" && (p(s(c, 1), !0), r = !0)), t === "Home" && (p(lt(n), !0), r = !0), t === "End" && (p((() => {
				for (let e = o - 1; e >= 0; e--) if (!Q(n[e], "data-disabled")) return e;
				return c;
			})(), !0), r = !0), (t === "Enter" || t === " ") && (p(c, !0), r = !0), r && (e.preventDefault(), e.stopPropagation());
		});
		try {
			let e = new MutationObserver((e) => {
				if (l) return;
				let t = !1;
				for (let n of e) n.type === "attributes" && (n.attributeName === "data-disabled" || n.attributeName === "data-active") && (t = !0);
				if (t) {
					if (Q(n[c], "data-disabled")) c = lt(n);
					else for (let e = 0; e < o; e++) if (e !== c && Q(n[e], "data-active")) {
						c = e;
						break;
					}
					f(!1);
				}
			});
			n.forEach((t) => e.observe(t, {
				attributes: !0,
				attributeFilter: ["data-disabled", "data-active"]
			}));
		} catch {}
		f(!1);
	});
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => ut()) : ut());
// resources/js/toggle/toggle.ts
function dt(e = document) {
	Array.from(e.querySelectorAll("[data-hui-toggle]")).forEach((e) => {
		let t = e.querySelector(".hui-toggle-input") || void 0, n = e.querySelector(".hui-toggle-thumb") || void 0, r = () => e.getAttribute("aria-disabled") === "true", i = (t) => {
			let r = t ? "true" : "false";
			e.setAttribute("aria-checked", r), n && n.setAttribute("aria-checked", r);
		}, a = () => e.getAttribute("aria-checked") === "true";
		i(t ? !!t.checked : a()), n && n.setAttribute("aria-disabled", r() ? "true" : "false");
		function o(e) {
			i(e), function(e) {
				t && t.checked !== e && (t.checked = e, t.dispatchEvent(new Event("input", { bubbles: !0 })), t.dispatchEvent(new Event("change", { bubbles: !0 })));
			}(e);
		}
		function s() {
			r() || o(!a());
		}
		e.addEventListener("click", (e) => {
			r() || s();
		}), e.addEventListener("keydown", (e) => {
			if (r()) return;
			let t = e.key;
			(t === " " || t === "Spacebar" || t === "Enter") && (e.preventDefault(), e.repeat || s());
		}), t && (t.addEventListener("change", () => o(!!t.checked)), new MutationObserver(() => {
			e.setAttribute("aria-disabled", t.disabled ? "true" : "false"), e.tabIndex = t.disabled ? -1 : 0, n && n.setAttribute("aria-disabled", t.disabled ? "true" : "false"), o(!!t.checked);
		}).observe(t, {
			attributes: !0,
			attributeFilter: ["disabled", "checked"]
		}));
	});
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => dt()) : dt());
// resources/js/tooltip/tooltip.ts
function $(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function en(e = document) {
	Array.from(e.querySelectorAll("[data-hui-tooltip]")).forEach((e) => {
		let t = e.querySelector("[data-hui-tooltip-content]");
		if (!t || t === null) return;
		t = t, t.style.position = "fixed", t.style.left = "-10000px", t.style.top = "-10000px";
		let n = !1, r = !1, i = null, a = !1;
		function o() {
			return e.hasAttribute("data-hui-tooltip-disabled");
		}
		function s() {
			return e.hasAttribute("data-hui-tooltip-open");
		}
		function c(e) {
			(e.key === "Escape" || e.key === "Esc") && f();
		}
		function l() {
			if (t === null) return {
				w: 0,
				h: 0
			};
			let e = t.style.display, n = t.style.visibility;
			t.style.visibility = "hidden", t.style.display = "block";
			let r = t.getBoundingClientRect(), i = r.width, a = r.height;
			return t.style.display = e || "", t.style.visibility = n || "", {
				w: i,
				h: a
			};
		}
		function u() {
			if (t === null) return;
			let { innerWidth: n, innerHeight: r } = window, i = e.getBoundingClientRect(), { w: a, h: o } = l(), s = t.getAttribute("data-hui-tooltip-position") || "top", c = s === "bottom" || s === "left" || s === "right" ? s : "top", u = i.top, d = r - i.bottom, f = i.left, p = n - i.right, m = u >= o + 8, h = d >= o + 8, g = f >= a + 8, _ = p >= a + 8, v = {
				top: "bottom",
				bottom: "top",
				left: "right",
				right: "left"
			}, y;
			y = c === "top" || c === "bottom" ? f >= p ? ["left", "right"] : ["right", "left"] : u >= d ? ["top", "bottom"] : ["bottom", "top"];
			let b = [
				c,
				v[c],
				...y
			], x = null, S, C;
			for (let e of b) if (e === "top" && m || e === "bottom" && h || e === "left" && g || e === "right" && _) {
				x = e;
				break;
			}
			if (x === null) {
				let e = {
					top: u,
					bottom: d,
					left: f,
					right: p
				};
				x = [
					"top",
					"bottom",
					"left",
					"right"
				].reduce((t, n) => e[n] > e[t] ? n : t, "top");
			}
			if (x === "top" ? (C = i.top - o - 8, S = i.left + i.width / 2 - a / 2, C = $(C, 8, Math.max(8, r - 8 - o)), S = $(S, 8, Math.max(8, n - 8 - a))) : x === "bottom" ? (C = i.bottom + 8, S = i.left + i.width / 2 - a / 2, C = $(C, 8, Math.max(8, r - 8 - o)), S = $(S, 8, Math.max(8, n - 8 - a))) : x === "left" ? (S = i.left - a - 8, C = i.top + i.height / 2 - o / 2, S = $(S, 8, Math.max(8, n - 8 - a)), C = $(C, 8, Math.max(8, r - 8 - o))) : (S = i.right + 8, C = i.top + i.height / 2 - o / 2, S = $(S, 8, Math.max(8, n - 8 - a)), C = $(C, 8, Math.max(8, r - 8 - o))), t.style.left = `${Math.round(S)}px`, t.style.top = `${Math.round(C)}px`, t.setAttribute("data-placement", x), x === "top" || x === "bottom") {
				let e = $(i.left + i.width / 2 - S, 6, Math.max(6, a - 6));
				t.style.setProperty("--hui-tooltip-arrow-x", `${Math.round(e)}px`), t.style.removeProperty("--hui-tooltip-arrow-y");
			} else {
				let e = $(i.top + i.height / 2 - C, 6, Math.max(6, o - 6));
				t.style.setProperty("--hui-tooltip-arrow-y", `${Math.round(e)}px`), t.style.removeProperty("--hui-tooltip-arrow-x");
			}
			try {
				let e = getComputedStyle(t).backgroundColor;
				e && e !== "transparent" && !/rgba\([^\)]*,\s*0\s*\)/.test(e) ? t.style.setProperty("--hui-tooltip-bg", e) : t.style.removeProperty("--hui-tooltip-bg");
			} catch {}
		}
		function d() {
			t === null || o() && !s() || n || (n = !0, t.style.display = "block", t.setAttribute("aria-hidden", "false"), t.setAttribute("data-open", "true"), u(), window.addEventListener("scroll", m, !0), window.addEventListener("resize", h, !0), document.addEventListener("pointerdown", p, !0), document.addEventListener("keydown", c, !0));
		}
		function f() {
			t !== null && n && (o() && s() || (n = !1, t.style.display = "none", t.setAttribute("aria-hidden", "true"), t.setAttribute("data-open", "false"), window.removeEventListener("scroll", m, !0), window.removeEventListener("resize", h, !0), document.removeEventListener("pointerdown", p, !0), document.removeEventListener("keydown", c, !0)));
		}
		function p(t) {
			e.contains(t.target) || f();
		}
		function m() {
			n && u();
		}
		function h() {
			n && u();
		}
		function g(e) {
			(a = e.pointerType === "touch") || (r = !0, i !== null && (window.clearTimeout(i), i = null), d());
		}
		function _() {
			a || (r = !1, i !== null && window.clearTimeout(i), i = window.setTimeout(() => {
				r || f();
			}, 60));
		}
		e.addEventListener("pointerenter", g), e.addEventListener("pointerleave", _), t.addEventListener("pointerenter", g), t.addEventListener("pointerleave", _), e.addEventListener("focusin", () => d()), e.addEventListener("focusout", () => {
			setTimeout(() => {
				let t = document.activeElement;
				t && e.contains(t) || f();
			}, 0);
		}), e.addEventListener("pointerup", (e) => {
			(e.pointerType === "touch" || e.pointerType === "pen") && (a = !0, d());
		}), e.addEventListener("click", (e) => {
			a && d();
		}), e.hasAttribute("data-hui-tooltip-open") && d();
		try {
			new MutationObserver((e) => {
				for (let t of e) t.type === "attributes" && (t.attributeName === "data-hui-tooltip-disabled" && (o() ? s() ? d() : f() : s() && d()), t.attributeName === "data-hui-tooltip-open" && (s() ? d() : f()));
			}).observe(e, {
				attributes: !0,
				attributeFilter: ["data-hui-tooltip-open", "data-hui-tooltip-disabled"]
			});
		} catch {}
	});
}
typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => en()) : en());
// resources/js/hui.ts
function tn(...e) {
	return e.filter(Boolean).join(" ");
}
export { v as closeCombobox, tn as cn, y as getComboboxValue, _ as openCombobox, x as registerComboboxes, b as setComboboxValue };
