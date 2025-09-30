var ro = Object.defineProperty;
var It = Object.getOwnPropertySymbols;
var vn = Object.prototype.hasOwnProperty, bn = Object.prototype.propertyIsEnumerable;
var mn = (s, p, g) => p in s ? ro(s, p, { enumerable: !0, configurable: !0, writable: !0, value: g }) : s[p] = g, Fe = (s, p) => {
  for (var g in p || (p = {}))
    vn.call(p, g) && mn(s, g, p[g]);
  if (It)
    for (var g of It(p))
      bn.call(p, g) && mn(s, g, p[g]);
  return s;
};
var zt = (s, p) => {
  var g = {};
  for (var S in s)
    vn.call(s, S) && p.indexOf(S) < 0 && (g[S] = s[S]);
  if (s != null && It)
    for (var S of It(s))
      p.indexOf(S) < 0 && bn.call(s, S) && (g[S] = s[S]);
  return g;
};
import { getCurrentInstance as Zt, unref as q, watch as ao, onMounted as lo, nextTick as An, onUnmounted as so, isRef as Vt, defineComponent as uo, computed as wn, toRefs as co, ref as fo, reactive as ho, h as po, isProxy as go } from "vue";
const In = "[vue-draggable-plus]: ";
function mo(s) {
  console.warn(In + s);
}
function vo(s) {
  console.error(In + s);
}
function yn(s, p, g) {
  return g >= 0 && g < s.length && s.splice(g, 0, s.splice(p, 1)[0]), s;
}
function bo(s, p, g) {
  return [s[p], s[g]] = [s[g], s[p]], s;
}
function wo(s) {
  return s.replace(/-(\w)/g, (p, g) => g ? g.toUpperCase() : "");
}
function yo(s) {
  return Object.keys(s).reduce((p, g) => (typeof s[g] != "undefined" && (p[wo(g)] = s[g]), p), {});
}
function En(s, p) {
  return Array.isArray(s) && s.splice(p, 1), s;
}
function Sn(s, p, g) {
  return Array.isArray(s) && s.splice(p, 0, g), s;
}
function Eo(s) {
  return typeof s == "undefined";
}
function So(s) {
  return typeof s == "string";
}
function Dn(s, p, g) {
  const S = s.children[g];
  s.insertBefore(p, S);
}
function $t(s) {
  s.parentNode && s.parentNode.removeChild(s);
}
function Do(s, p = document) {
  var S;
  let g = null;
  return typeof (p == null ? void 0 : p.querySelector) == "function" ? g = (S = p == null ? void 0 : p.querySelector) == null ? void 0 : S.call(p, s) : g = document.querySelector(s), g || mo(`Element not found: ${s}`), g;
}
function _o(s, p, g = null) {
  return function(...S) {
    return s.apply(g, S), p.apply(g, S);
  };
}
function Co(s, p) {
  const g = Fe({}, s);
  return Object.keys(p).forEach((S) => {
    g[S] ? g[S] = _o(s[S], p[S]) : g[S] = p[S];
  }), g;
}
function Oo(s) {
  return s instanceof HTMLElement;
}
function _n(s, p) {
  Object.keys(s).forEach((g) => {
    p(g, s[g]);
  });
}
function To(s) {
  return s.charCodeAt(0) === 111 && s.charCodeAt(1) === 110 && (s.charCodeAt(2) > 122 || s.charCodeAt(2) < 97);
}
const Ao = Object.assign;
var Io = typeof globalThis != "undefined" ? globalThis : typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof self != "undefined" ? self : {};
function xo(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var xn = { exports: {} };
/**!
 * Sortable 1.15.6
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
(function(s, p) {
  (function(g, S) {
    s.exports = S();
  })(Io, function() {
    function g(o, e) {
      var t = Object.keys(o);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(o);
        e && (n = n.filter(function(i) {
          return Object.getOwnPropertyDescriptor(o, i).enumerable;
        })), t.push.apply(t, n);
      }
      return t;
    }
    function S(o) {
      for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e] != null ? arguments[e] : {};
        e % 2 ? g(Object(t), !0).forEach(function(n) {
          ge(o, n, t[n]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(o, Object.getOwnPropertyDescriptors(t)) : g(Object(t)).forEach(function(n) {
          Object.defineProperty(o, n, Object.getOwnPropertyDescriptor(t, n));
        });
      }
      return o;
    }
    function M(o) {
      "@babel/helpers - typeof";
      return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? M = function(e) {
        return typeof e;
      } : M = function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
      }, M(o);
    }
    function ge(o, e, t) {
      return e in o ? Object.defineProperty(o, e, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : o[e] = t, o;
    }
    function A() {
      return A = Object.assign || function(o) {
        for (var e = 1; e < arguments.length; e++) {
          var t = arguments[e];
          for (var n in t)
            Object.prototype.hasOwnProperty.call(t, n) && (o[n] = t[n]);
        }
        return o;
      }, A.apply(this, arguments);
    }
    function We(o, e) {
      if (o == null) return {};
      var t = {}, n = Object.keys(o), i, r;
      for (r = 0; r < n.length; r++)
        i = n[r], !(e.indexOf(i) >= 0) && (t[i] = o[i]);
      return t;
    }
    function Re(o, e) {
      if (o == null) return {};
      var t = We(o, e), n, i;
      if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(o);
        for (i = 0; i < r.length; i++)
          n = r[i], !(e.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(o, n) && (t[n] = o[n]);
      }
      return t;
    }
    function ke(o) {
      return ae(o) || ve(o) || Ce(o) || Be();
    }
    function ae(o) {
      if (Array.isArray(o)) return le(o);
    }
    function ve(o) {
      if (typeof Symbol != "undefined" && o[Symbol.iterator] != null || o["@@iterator"] != null) return Array.from(o);
    }
    function Ce(o, e) {
      if (o) {
        if (typeof o == "string") return le(o, e);
        var t = Object.prototype.toString.call(o).slice(8, -1);
        if (t === "Object" && o.constructor && (t = o.constructor.name), t === "Map" || t === "Set") return Array.from(o);
        if (t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) return le(o, e);
      }
    }
    function le(o, e) {
      (e == null || e > o.length) && (e = o.length);
      for (var t = 0, n = new Array(e); t < e; t++) n[t] = o[t];
      return n;
    }
    function Be() {
      throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }
    var Ke = "1.15.6";
    function ne(o) {
      if (typeof window != "undefined" && window.navigator)
        return !!/* @__PURE__ */ navigator.userAgent.match(o);
    }
    var J = ne(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Oe = ne(/Edge/i), dt = ne(/firefox/i), Te = ne(/safari/i) && !ne(/chrome/i) && !ne(/android/i), Xe = ne(/iP(ad|od|hone)/i), Ue = ne(/chrome/i) && ne(/android/i), se = {
      capture: !1,
      passive: !1
    };
    function _(o, e, t) {
      o.addEventListener(e, t, !J && se);
    }
    function D(o, e, t) {
      o.removeEventListener(e, t, !J && se);
    }
    function Ae(o, e) {
      if (e) {
        if (e[0] === ">" && (e = e.substring(1)), o)
          try {
            if (o.matches)
              return o.matches(e);
            if (o.msMatchesSelector)
              return o.msMatchesSelector(e);
            if (o.webkitMatchesSelector)
              return o.webkitMatchesSelector(e);
          } catch (t) {
            return !1;
          }
        return !1;
      }
    }
    function ze(o) {
      return o.host && o !== document && o.host.nodeType ? o.host : o.parentNode;
    }
    function w(o, e, t, n) {
      if (o) {
        t = t || document;
        do {
          if (e != null && (e[0] === ">" ? o.parentNode === t && Ae(o, e) : Ae(o, e)) || n && o === t)
            return o;
          if (o === t) break;
        } while (o = ze(o));
      }
      return null;
    }
    var X = /\s+/g;
    function T(o, e, t) {
      if (o && e)
        if (o.classList)
          o.classList[t ? "add" : "remove"](e);
        else {
          var n = (" " + o.className + " ").replace(X, " ").replace(" " + e + " ", " ");
          o.className = (n + (t ? " " + e : "")).replace(X, " ");
        }
    }
    function h(o, e, t) {
      var n = o && o.style;
      if (n) {
        if (t === void 0)
          return document.defaultView && document.defaultView.getComputedStyle ? t = document.defaultView.getComputedStyle(o, "") : o.currentStyle && (t = o.currentStyle), e === void 0 ? t : t[e];
        !(e in n) && e.indexOf("webkit") === -1 && (e = "-webkit-" + e), n[e] = t + (typeof t == "string" ? "" : "px");
      }
    }
    function P(o, e) {
      var t = "";
      if (typeof o == "string")
        t = o;
      else
        do {
          var n = h(o, "transform");
          n && n !== "none" && (t = n + " " + t);
        } while (!e && (o = o.parentNode));
      var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
      return i && new i(t);
    }
    function j(o, e, t) {
      if (o) {
        var n = o.getElementsByTagName(e), i = 0, r = n.length;
        if (t)
          for (; i < r; i++)
            t(n[i], i);
        return n;
      }
      return [];
    }
    function L() {
      var o = document.scrollingElement;
      return o || document.documentElement;
    }
    function C(o, e, t, n, i) {
      if (!(!o.getBoundingClientRect && o !== window)) {
        var r, a, l, u, c, m, d;
        if (o !== window && o.parentNode && o !== L() ? (r = o.getBoundingClientRect(), a = r.top, l = r.left, u = r.bottom, c = r.right, m = r.height, d = r.width) : (a = 0, l = 0, u = window.innerHeight, c = window.innerWidth, m = window.innerHeight, d = window.innerWidth), (e || t) && o !== window && (i = i || o.parentNode, !J))
          do
            if (i && i.getBoundingClientRect && (h(i, "transform") !== "none" || t && h(i, "position") !== "static")) {
              var v = i.getBoundingClientRect();
              a -= v.top + parseInt(h(i, "border-top-width")), l -= v.left + parseInt(h(i, "border-left-width")), u = a + r.height, c = l + r.width;
              break;
            }
          while (i = i.parentNode);
        if (n && o !== window) {
          var x = P(i || o), O = x && x.a, N = x && x.d;
          x && (a /= N, l /= O, d /= O, m /= N, u = a + m, c = l + d);
        }
        return {
          top: a,
          left: l,
          bottom: u,
          right: c,
          width: d,
          height: m
        };
      }
    }
    function Z(o, e, t) {
      for (var n = ye(o, !0), i = C(o)[e]; n; ) {
        var r = C(n)[t], a = void 0;
        if (a = i >= r, !a) return n;
        if (n === L()) break;
        n = ye(n, !1);
      }
      return !1;
    }
    function ue(o, e, t, n) {
      for (var i = 0, r = 0, a = o.children; r < a.length; ) {
        if (a[r].style.display !== "none" && a[r] !== b.ghost && (n || a[r] !== b.dragged) && w(a[r], t.draggable, o, !1)) {
          if (i === e)
            return a[r];
          i++;
        }
        r++;
      }
      return null;
    }
    function me(o, e) {
      for (var t = o.lastElementChild; t && (t === b.ghost || h(t, "display") === "none" || e && !Ae(t, e)); )
        t = t.previousElementSibling;
      return t || null;
    }
    function k(o, e) {
      var t = 0;
      if (!o || !o.parentNode)
        return -1;
      for (; o = o.previousElementSibling; )
        o.nodeName.toUpperCase() !== "TEMPLATE" && o !== b.clone && (!e || Ae(o, e)) && t++;
      return t;
    }
    function Q(o) {
      var e = 0, t = 0, n = L();
      if (o)
        do {
          var i = P(o), r = i.a, a = i.d;
          e += o.scrollLeft * r, t += o.scrollTop * a;
        } while (o !== n && (o = o.parentNode));
      return [e, t];
    }
    function Ve(o, e) {
      for (var t in o)
        if (o.hasOwnProperty(t)) {
          for (var n in e)
            if (e.hasOwnProperty(n) && e[n] === o[t][n]) return Number(t);
        }
      return -1;
    }
    function ye(o, e) {
      if (!o || !o.getBoundingClientRect) return L();
      var t = o, n = !1;
      do
        if (t.clientWidth < t.scrollWidth || t.clientHeight < t.scrollHeight) {
          var i = h(t);
          if (t.clientWidth < t.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || t.clientHeight < t.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
            if (!t.getBoundingClientRect || t === document.body) return L();
            if (n || e) return t;
            n = !0;
          }
        }
      while (t = t.parentNode);
      return L();
    }
    function Fn(o, e) {
      if (o && e)
        for (var t in e)
          e.hasOwnProperty(t) && (o[t] = e[t]);
      return o;
    }
    function xt(o, e) {
      return Math.round(o.top) === Math.round(e.top) && Math.round(o.left) === Math.round(e.left) && Math.round(o.height) === Math.round(e.height) && Math.round(o.width) === Math.round(e.width);
    }
    var $e;
    function Qt(o, e) {
      return function() {
        if (!$e) {
          var t = arguments, n = this;
          t.length === 1 ? o.call(n, t[0]) : o.apply(n, t), $e = setTimeout(function() {
            $e = void 0;
          }, e);
        }
      };
    }
    function Rn() {
      clearTimeout($e), $e = void 0;
    }
    function en(o, e, t) {
      o.scrollLeft += e, o.scrollTop += t;
    }
    function Nt(o) {
      var e = window.Polymer, t = window.jQuery || window.Zepto;
      return e && e.dom ? e.dom(o).cloneNode(!0) : t ? t(o).clone(!0)[0] : o.cloneNode(!0);
    }
    function tn(o, e) {
      h(o, "position", "absolute"), h(o, "top", e.top), h(o, "left", e.left), h(o, "width", e.width), h(o, "height", e.height);
    }
    function Mt(o) {
      h(o, "position", ""), h(o, "top", ""), h(o, "left", ""), h(o, "width", ""), h(o, "height", "");
    }
    function nn(o, e, t) {
      var n = {};
      return Array.from(o.children).forEach(function(i) {
        var r, a, l, u;
        if (!(!w(i, e.draggable, o, !1) || i.animated || i === t)) {
          var c = C(i);
          n.left = Math.min((r = n.left) !== null && r !== void 0 ? r : 1 / 0, c.left), n.top = Math.min((a = n.top) !== null && a !== void 0 ? a : 1 / 0, c.top), n.right = Math.max((l = n.right) !== null && l !== void 0 ? l : -1 / 0, c.right), n.bottom = Math.max((u = n.bottom) !== null && u !== void 0 ? u : -1 / 0, c.bottom);
        }
      }), n.width = n.right - n.left, n.height = n.bottom - n.top, n.x = n.left, n.y = n.top, n;
    }
    var K = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
    function kn() {
      var o = [], e;
      return {
        captureAnimationState: function() {
          if (o = [], !!this.options.animation) {
            var n = [].slice.call(this.el.children);
            n.forEach(function(i) {
              if (!(h(i, "display") === "none" || i === b.ghost)) {
                o.push({
                  target: i,
                  rect: C(i)
                });
                var r = S({}, o[o.length - 1].rect);
                if (i.thisAnimationDuration) {
                  var a = P(i, !0);
                  a && (r.top -= a.f, r.left -= a.e);
                }
                i.fromRect = r;
              }
            });
          }
        },
        addAnimationState: function(n) {
          o.push(n);
        },
        removeAnimationState: function(n) {
          o.splice(Ve(o, {
            target: n
          }), 1);
        },
        animateAll: function(n) {
          var i = this;
          if (!this.options.animation) {
            clearTimeout(e), typeof n == "function" && n();
            return;
          }
          var r = !1, a = 0;
          o.forEach(function(l) {
            var u = 0, c = l.target, m = c.fromRect, d = C(c), v = c.prevFromRect, x = c.prevToRect, O = l.rect, N = P(c, !0);
            N && (d.top -= N.f, d.left -= N.e), c.toRect = d, c.thisAnimationDuration && xt(v, d) && !xt(m, d) && // Make sure animatingRect is on line between toRect & fromRect
            (O.top - d.top) / (O.left - d.left) === (m.top - d.top) / (m.left - d.left) && (u = Xn(O, v, x, i.options)), xt(d, m) || (c.prevFromRect = m, c.prevToRect = d, u || (u = i.options.animation), i.animate(c, O, d, u)), u && (r = !0, a = Math.max(a, u), clearTimeout(c.animationResetTimer), c.animationResetTimer = setTimeout(function() {
              c.animationTime = 0, c.prevFromRect = null, c.fromRect = null, c.prevToRect = null, c.thisAnimationDuration = null;
            }, u), c.thisAnimationDuration = u);
          }), clearTimeout(e), r ? e = setTimeout(function() {
            typeof n == "function" && n();
          }, a) : typeof n == "function" && n(), o = [];
        },
        animate: function(n, i, r, a) {
          if (a) {
            h(n, "transition", ""), h(n, "transform", "");
            var l = P(this.el), u = l && l.a, c = l && l.d, m = (i.left - r.left) / (u || 1), d = (i.top - r.top) / (c || 1);
            n.animatingX = !!m, n.animatingY = !!d, h(n, "transform", "translate3d(" + m + "px," + d + "px,0)"), this.forRepaintDummy = Bn(n), h(n, "transition", "transform " + a + "ms" + (this.options.easing ? " " + this.options.easing : "")), h(n, "transform", "translate3d(0,0,0)"), typeof n.animated == "number" && clearTimeout(n.animated), n.animated = setTimeout(function() {
              h(n, "transition", ""), h(n, "transform", ""), n.animated = !1, n.animatingX = !1, n.animatingY = !1;
            }, a);
          }
        }
      };
    }
    function Bn(o) {
      return o.offsetWidth;
    }
    function Xn(o, e, t, n) {
      return Math.sqrt(Math.pow(e.top - o.top, 2) + Math.pow(e.left - o.left, 2)) / Math.sqrt(Math.pow(e.top - t.top, 2) + Math.pow(e.left - t.left, 2)) * n.animation;
    }
    var Ye = [], Pt = {
      initializeByDefault: !0
    }, qe = {
      mount: function(e) {
        for (var t in Pt)
          Pt.hasOwnProperty(t) && !(t in e) && (e[t] = Pt[t]);
        Ye.forEach(function(n) {
          if (n.pluginName === e.pluginName)
            throw "Sortable: Cannot mount plugin ".concat(e.pluginName, " more than once");
        }), Ye.push(e);
      },
      pluginEvent: function(e, t, n) {
        var i = this;
        this.eventCanceled = !1, n.cancel = function() {
          i.eventCanceled = !0;
        };
        var r = e + "Global";
        Ye.forEach(function(a) {
          t[a.pluginName] && (t[a.pluginName][r] && t[a.pluginName][r](S({
            sortable: t
          }, n)), t.options[a.pluginName] && t[a.pluginName][e] && t[a.pluginName][e](S({
            sortable: t
          }, n)));
        });
      },
      initializePlugins: function(e, t, n, i) {
        Ye.forEach(function(l) {
          var u = l.pluginName;
          if (!(!e.options[u] && !l.initializeByDefault)) {
            var c = new l(e, t, e.options);
            c.sortable = e, c.options = e.options, e[u] = c, A(n, c.defaults);
          }
        });
        for (var r in e.options)
          if (e.options.hasOwnProperty(r)) {
            var a = this.modifyOption(e, r, e.options[r]);
            typeof a != "undefined" && (e.options[r] = a);
          }
      },
      getEventProperties: function(e, t) {
        var n = {};
        return Ye.forEach(function(i) {
          typeof i.eventProperties == "function" && A(n, i.eventProperties.call(t[i.pluginName], e));
        }), n;
      },
      modifyOption: function(e, t, n) {
        var i;
        return Ye.forEach(function(r) {
          e[r.pluginName] && r.optionListeners && typeof r.optionListeners[t] == "function" && (i = r.optionListeners[t].call(e[r.pluginName], n));
        }), i;
      }
    };
    function Je(o) {
      var e = o.sortable, t = o.rootEl, n = o.name, i = o.targetEl, r = o.cloneEl, a = o.toEl, l = o.fromEl, u = o.oldIndex, c = o.newIndex, m = o.oldDraggableIndex, d = o.newDraggableIndex, v = o.originalEvent, x = o.putSortable, O = o.extraEventProperties;
      if (e = e || t && t[K], !!e) {
        var N, $ = e.options, fe = "on" + n.charAt(0).toUpperCase() + n.substr(1);
        window.CustomEvent && !J && !Oe ? N = new CustomEvent(n, {
          bubbles: !0,
          cancelable: !0
        }) : (N = document.createEvent("Event"), N.initEvent(n, !0, !0)), N.to = a || t, N.from = l || t, N.item = i || t, N.clone = r, N.oldIndex = u, N.newIndex = c, N.oldDraggableIndex = m, N.newDraggableIndex = d, N.originalEvent = v, N.pullMode = x ? x.lastPutMode : void 0;
        var I = S(S({}, O), qe.getEventProperties(n, e));
        for (var R in I)
          N[R] = I[R];
        t && t.dispatchEvent(N), $[fe] && $[fe].call(e, N);
      }
    }
    var Yn = ["evt"], ee = function(e, t) {
      var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = n.evt, r = Re(n, Yn);
      qe.pluginEvent.bind(b)(e, t, S({
        dragEl: f,
        parentEl: H,
        ghostEl: y,
        rootEl: B,
        nextEl: Ie,
        lastDownEl: ht,
        cloneEl: Y,
        cloneHidden: Ee,
        dragStarted: Qe,
        putSortable: U,
        activeSortable: b.active,
        originalEvent: i,
        oldIndex: He,
        oldDraggableIndex: Ze,
        newIndex: oe,
        newDraggableIndex: Se,
        hideGhostForTarget: cn,
        unhideGhostForTarget: fn,
        cloneNowHidden: function() {
          Ee = !0;
        },
        cloneNowShown: function() {
          Ee = !1;
        },
        dispatchSortableEvent: function(l) {
          V({
            sortable: t,
            name: l,
            originalEvent: i
          });
        }
      }, r));
    };
    function V(o) {
      Je(S({
        putSortable: U,
        cloneEl: Y,
        targetEl: f,
        rootEl: B,
        oldIndex: He,
        oldDraggableIndex: Ze,
        newIndex: oe,
        newDraggableIndex: Se
      }, o));
    }
    var f, H, y, B, Ie, ht, Y, Ee, He, oe, Ze, Se, pt, U, Le = !1, gt = !1, mt = [], xe, he, Ft, Rt, on, rn, Qe, Ge, et, tt = !1, vt = !1, bt, z, kt = [], Bt = !1, wt = [], yt = typeof document != "undefined", Et = Xe, an = Oe || J ? "cssFloat" : "float", Hn = yt && !Ue && !Xe && "draggable" in document.createElement("div"), ln = function() {
      if (yt) {
        if (J)
          return !1;
        var o = document.createElement("x");
        return o.style.cssText = "pointer-events:auto", o.style.pointerEvents === "auto";
      }
    }(), sn = function(e, t) {
      var n = h(e), i = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), r = ue(e, 0, t), a = ue(e, 1, t), l = r && h(r), u = a && h(a), c = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + C(r).width, m = u && parseInt(u.marginLeft) + parseInt(u.marginRight) + C(a).width;
      if (n.display === "flex")
        return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
      if (n.display === "grid")
        return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
      if (r && l.float && l.float !== "none") {
        var d = l.float === "left" ? "left" : "right";
        return a && (u.clear === "both" || u.clear === d) ? "vertical" : "horizontal";
      }
      return r && (l.display === "block" || l.display === "flex" || l.display === "table" || l.display === "grid" || c >= i && n[an] === "none" || a && n[an] === "none" && c + m > i) ? "vertical" : "horizontal";
    }, Ln = function(e, t, n) {
      var i = n ? e.left : e.top, r = n ? e.right : e.bottom, a = n ? e.width : e.height, l = n ? t.left : t.top, u = n ? t.right : t.bottom, c = n ? t.width : t.height;
      return i === l || r === u || i + a / 2 === l + c / 2;
    }, Gn = function(e, t) {
      var n;
      return mt.some(function(i) {
        var r = i[K].options.emptyInsertThreshold;
        if (!(!r || me(i))) {
          var a = C(i), l = e >= a.left - r && e <= a.right + r, u = t >= a.top - r && t <= a.bottom + r;
          if (l && u)
            return n = i;
        }
      }), n;
    }, un = function(e) {
      function t(r, a) {
        return function(l, u, c, m) {
          var d = l.options.group.name && u.options.group.name && l.options.group.name === u.options.group.name;
          if (r == null && (a || d))
            return !0;
          if (r == null || r === !1)
            return !1;
          if (a && r === "clone")
            return r;
          if (typeof r == "function")
            return t(r(l, u, c, m), a)(l, u, c, m);
          var v = (a ? l : u).options.group.name;
          return r === !0 || typeof r == "string" && r === v || r.join && r.indexOf(v) > -1;
        };
      }
      var n = {}, i = e.group;
      (!i || M(i) != "object") && (i = {
        name: i
      }), n.name = i.name, n.checkPull = t(i.pull, !0), n.checkPut = t(i.put), n.revertClone = i.revertClone, e.group = n;
    }, cn = function() {
      !ln && y && h(y, "display", "none");
    }, fn = function() {
      !ln && y && h(y, "display", "");
    };
    yt && !Ue && document.addEventListener("click", function(o) {
      if (gt)
        return o.preventDefault(), o.stopPropagation && o.stopPropagation(), o.stopImmediatePropagation && o.stopImmediatePropagation(), gt = !1, !1;
    }, !0);
    var Ne = function(e) {
      if (f) {
        e = e.touches ? e.touches[0] : e;
        var t = Gn(e.clientX, e.clientY);
        if (t) {
          var n = {};
          for (var i in e)
            e.hasOwnProperty(i) && (n[i] = e[i]);
          n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[K]._onDragOver(n);
        }
      }
    }, jn = function(e) {
      f && f.parentNode[K]._isOutsideThisEl(e.target);
    };
    function b(o, e) {
      if (!(o && o.nodeType && o.nodeType === 1))
        throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(o));
      this.el = o, this.options = e = A({}, e), o[K] = this;
      var t = {
        group: null,
        sort: !0,
        disabled: !1,
        store: null,
        handle: null,
        draggable: /^[uo]l$/i.test(o.nodeName) ? ">li" : ">*",
        swapThreshold: 1,
        // percentage; 0 <= x <= 1
        invertSwap: !1,
        // invert always
        invertedSwapThreshold: null,
        // will be set to same as swapThreshold if default
        removeCloneOnHide: !0,
        direction: function() {
          return sn(o, this.options);
        },
        ghostClass: "sortable-ghost",
        chosenClass: "sortable-chosen",
        dragClass: "sortable-drag",
        ignore: "a, img",
        filter: null,
        preventOnFilter: !0,
        animation: 0,
        easing: null,
        setData: function(a, l) {
          a.setData("Text", l.textContent);
        },
        dropBubble: !1,
        dragoverBubble: !1,
        dataIdAttr: "data-id",
        delay: 0,
        delayOnTouchOnly: !1,
        touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
        forceFallback: !1,
        fallbackClass: "sortable-fallback",
        fallbackOnBody: !1,
        fallbackTolerance: 0,
        fallbackOffset: {
          x: 0,
          y: 0
        },
        // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
        supportPointer: b.supportPointer !== !1 && "PointerEvent" in window && (!Te || Xe),
        emptyInsertThreshold: 5
      };
      qe.initializePlugins(this, o, t);
      for (var n in t)
        !(n in e) && (e[n] = t[n]);
      un(e);
      for (var i in this)
        i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
      this.nativeDraggable = e.forceFallback ? !1 : Hn, this.nativeDraggable && (this.options.touchStartThreshold = 1), e.supportPointer ? _(o, "pointerdown", this._onTapStart) : (_(o, "mousedown", this._onTapStart), _(o, "touchstart", this._onTapStart)), this.nativeDraggable && (_(o, "dragover", this), _(o, "dragenter", this)), mt.push(this.el), e.store && e.store.get && this.sort(e.store.get(this) || []), A(this, kn());
    }
    b.prototype = /** @lends Sortable.prototype */
    {
      constructor: b,
      _isOutsideThisEl: function(e) {
        !this.el.contains(e) && e !== this.el && (Ge = null);
      },
      _getDirection: function(e, t) {
        return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, f) : this.options.direction;
      },
      _onTapStart: function(e) {
        if (e.cancelable) {
          var t = this, n = this.el, i = this.options, r = i.preventOnFilter, a = e.type, l = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, u = (l || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || u, m = i.filter;
          if (Jn(n), !f && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || i.disabled) && !c.isContentEditable && !(!this.nativeDraggable && Te && u && u.tagName.toUpperCase() === "SELECT") && (u = w(u, i.draggable, n, !1), !(u && u.animated) && ht !== u)) {
            if (He = k(u), Ze = k(u, i.draggable), typeof m == "function") {
              if (m.call(this, e, u, this)) {
                V({
                  sortable: t,
                  rootEl: c,
                  name: "filter",
                  targetEl: u,
                  toEl: n,
                  fromEl: n
                }), ee("filter", t, {
                  evt: e
                }), r && e.preventDefault();
                return;
              }
            } else if (m && (m = m.split(",").some(function(d) {
              if (d = w(c, d.trim(), n, !1), d)
                return V({
                  sortable: t,
                  rootEl: d,
                  name: "filter",
                  targetEl: u,
                  fromEl: n,
                  toEl: n
                }), ee("filter", t, {
                  evt: e
                }), !0;
            }), m)) {
              r && e.preventDefault();
              return;
            }
            i.handle && !w(c, i.handle, n, !1) || this._prepareDragStart(e, l, u);
          }
        }
      },
      _prepareDragStart: function(e, t, n) {
        var i = this, r = i.el, a = i.options, l = r.ownerDocument, u;
        if (n && !f && n.parentNode === r) {
          var c = C(n);
          if (B = r, f = n, H = f.parentNode, Ie = f.nextSibling, ht = n, pt = a.group, b.dragged = f, xe = {
            target: f,
            clientX: (t || e).clientX,
            clientY: (t || e).clientY
          }, on = xe.clientX - c.left, rn = xe.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, f.style["will-change"] = "all", u = function() {
            if (ee("delayEnded", i, {
              evt: e
            }), b.eventCanceled) {
              i._onDrop();
              return;
            }
            i._disableDelayedDragEvents(), !dt && i.nativeDraggable && (f.draggable = !0), i._triggerDragStart(e, t), V({
              sortable: i,
              name: "choose",
              originalEvent: e
            }), T(f, a.chosenClass, !0);
          }, a.ignore.split(",").forEach(function(m) {
            j(f, m.trim(), Xt);
          }), _(l, "dragover", Ne), _(l, "mousemove", Ne), _(l, "touchmove", Ne), a.supportPointer ? (_(l, "pointerup", i._onDrop), !this.nativeDraggable && _(l, "pointercancel", i._onDrop)) : (_(l, "mouseup", i._onDrop), _(l, "touchend", i._onDrop), _(l, "touchcancel", i._onDrop)), dt && this.nativeDraggable && (this.options.touchStartThreshold = 4, f.draggable = !0), ee("delayStart", this, {
            evt: e
          }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Oe || J))) {
            if (b.eventCanceled) {
              this._onDrop();
              return;
            }
            a.supportPointer ? (_(l, "pointerup", i._disableDelayedDrag), _(l, "pointercancel", i._disableDelayedDrag)) : (_(l, "mouseup", i._disableDelayedDrag), _(l, "touchend", i._disableDelayedDrag), _(l, "touchcancel", i._disableDelayedDrag)), _(l, "mousemove", i._delayedDragTouchMoveHandler), _(l, "touchmove", i._delayedDragTouchMoveHandler), a.supportPointer && _(l, "pointermove", i._delayedDragTouchMoveHandler), i._dragStartTimer = setTimeout(u, a.delay);
          } else
            u();
        }
      },
      _delayedDragTouchMoveHandler: function(e) {
        var t = e.touches ? e.touches[0] : e;
        Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
      },
      _disableDelayedDrag: function() {
        f && Xt(f), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
      },
      _disableDelayedDragEvents: function() {
        var e = this.el.ownerDocument;
        D(e, "mouseup", this._disableDelayedDrag), D(e, "touchend", this._disableDelayedDrag), D(e, "touchcancel", this._disableDelayedDrag), D(e, "pointerup", this._disableDelayedDrag), D(e, "pointercancel", this._disableDelayedDrag), D(e, "mousemove", this._delayedDragTouchMoveHandler), D(e, "touchmove", this._delayedDragTouchMoveHandler), D(e, "pointermove", this._delayedDragTouchMoveHandler);
      },
      _triggerDragStart: function(e, t) {
        t = t || e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? _(document, "pointermove", this._onTouchMove) : t ? _(document, "touchmove", this._onTouchMove) : _(document, "mousemove", this._onTouchMove) : (_(f, "dragend", this), _(B, "dragstart", this._onDragStart));
        try {
          document.selection ? Dt(function() {
            document.selection.empty();
          }) : window.getSelection().removeAllRanges();
        } catch (n) {
        }
      },
      _dragStarted: function(e, t) {
        if (Le = !1, B && f) {
          ee("dragStarted", this, {
            evt: t
          }), this.nativeDraggable && _(document, "dragover", jn);
          var n = this.options;
          !e && T(f, n.dragClass, !1), T(f, n.ghostClass, !0), b.active = this, e && this._appendGhost(), V({
            sortable: this,
            name: "start",
            originalEvent: t
          });
        } else
          this._nulling();
      },
      _emulateDragOver: function() {
        if (he) {
          this._lastX = he.clientX, this._lastY = he.clientY, cn();
          for (var e = document.elementFromPoint(he.clientX, he.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(he.clientX, he.clientY), e !== t); )
            t = e;
          if (f.parentNode[K]._isOutsideThisEl(e), t)
            do {
              if (t[K]) {
                var n = void 0;
                if (n = t[K]._onDragOver({
                  clientX: he.clientX,
                  clientY: he.clientY,
                  target: e,
                  rootEl: t
                }), n && !this.options.dragoverBubble)
                  break;
              }
              e = t;
            } while (t = ze(t));
          fn();
        }
      },
      _onTouchMove: function(e) {
        if (xe) {
          var t = this.options, n = t.fallbackTolerance, i = t.fallbackOffset, r = e.touches ? e.touches[0] : e, a = y && P(y, !0), l = y && a && a.a, u = y && a && a.d, c = Et && z && Q(z), m = (r.clientX - xe.clientX + i.x) / (l || 1) + (c ? c[0] - kt[0] : 0) / (l || 1), d = (r.clientY - xe.clientY + i.y) / (u || 1) + (c ? c[1] - kt[1] : 0) / (u || 1);
          if (!b.active && !Le) {
            if (n && Math.max(Math.abs(r.clientX - this._lastX), Math.abs(r.clientY - this._lastY)) < n)
              return;
            this._onDragStart(e, !0);
          }
          if (y) {
            a ? (a.e += m - (Ft || 0), a.f += d - (Rt || 0)) : a = {
              a: 1,
              b: 0,
              c: 0,
              d: 1,
              e: m,
              f: d
            };
            var v = "matrix(".concat(a.a, ",").concat(a.b, ",").concat(a.c, ",").concat(a.d, ",").concat(a.e, ",").concat(a.f, ")");
            h(y, "webkitTransform", v), h(y, "mozTransform", v), h(y, "msTransform", v), h(y, "transform", v), Ft = m, Rt = d, he = r;
          }
          e.cancelable && e.preventDefault();
        }
      },
      _appendGhost: function() {
        if (!y) {
          var e = this.options.fallbackOnBody ? document.body : B, t = C(f, !0, Et, !0, e), n = this.options;
          if (Et) {
            for (z = e; h(z, "position") === "static" && h(z, "transform") === "none" && z !== document; )
              z = z.parentNode;
            z !== document.body && z !== document.documentElement ? (z === document && (z = L()), t.top += z.scrollTop, t.left += z.scrollLeft) : z = L(), kt = Q(z);
          }
          y = f.cloneNode(!0), T(y, n.ghostClass, !1), T(y, n.fallbackClass, !0), T(y, n.dragClass, !0), h(y, "transition", ""), h(y, "transform", ""), h(y, "box-sizing", "border-box"), h(y, "margin", 0), h(y, "top", t.top), h(y, "left", t.left), h(y, "width", t.width), h(y, "height", t.height), h(y, "opacity", "0.8"), h(y, "position", Et ? "absolute" : "fixed"), h(y, "zIndex", "100000"), h(y, "pointerEvents", "none"), b.ghost = y, e.appendChild(y), h(y, "transform-origin", on / parseInt(y.style.width) * 100 + "% " + rn / parseInt(y.style.height) * 100 + "%");
        }
      },
      _onDragStart: function(e, t) {
        var n = this, i = e.dataTransfer, r = n.options;
        if (ee("dragStart", this, {
          evt: e
        }), b.eventCanceled) {
          this._onDrop();
          return;
        }
        ee("setupClone", this), b.eventCanceled || (Y = Nt(f), Y.removeAttribute("id"), Y.draggable = !1, Y.style["will-change"] = "", this._hideClone(), T(Y, this.options.chosenClass, !1), b.clone = Y), n.cloneId = Dt(function() {
          ee("clone", n), !b.eventCanceled && (n.options.removeCloneOnHide || B.insertBefore(Y, f), n._hideClone(), V({
            sortable: n,
            name: "clone"
          }));
        }), !t && T(f, r.dragClass, !0), t ? (gt = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (D(document, "mouseup", n._onDrop), D(document, "touchend", n._onDrop), D(document, "touchcancel", n._onDrop), i && (i.effectAllowed = "move", r.setData && r.setData.call(n, i, f)), _(document, "drop", n), h(f, "transform", "translateZ(0)")), Le = !0, n._dragStartId = Dt(n._dragStarted.bind(n, t, e)), _(document, "selectstart", n), Qe = !0, window.getSelection().removeAllRanges(), Te && h(document.body, "user-select", "none");
      },
      // Returns true - if no further action is needed (either inserted or another condition)
      _onDragOver: function(e) {
        var t = this.el, n = e.target, i, r, a, l = this.options, u = l.group, c = b.active, m = pt === u, d = l.sort, v = U || c, x, O = this, N = !1;
        if (Bt) return;
        function $(ft, oo) {
          ee(ft, O, S({
            evt: e,
            isOwner: m,
            axis: x ? "vertical" : "horizontal",
            revert: a,
            dragRect: i,
            targetRect: r,
            canSort: d,
            fromSortable: v,
            target: n,
            completed: I,
            onMove: function(gn, io) {
              return St(B, t, f, i, gn, C(gn), e, io);
            },
            changed: R
          }, oo));
        }
        function fe() {
          $("dragOverAnimationCapture"), O.captureAnimationState(), O !== v && v.captureAnimationState();
        }
        function I(ft) {
          return $("dragOverCompleted", {
            insertion: ft
          }), ft && (m ? c._hideClone() : c._showClone(O), O !== v && (T(f, U ? U.options.ghostClass : c.options.ghostClass, !1), T(f, l.ghostClass, !0)), U !== O && O !== b.active ? U = O : O === b.active && U && (U = null), v === O && (O._ignoreWhileAnimating = n), O.animateAll(function() {
            $("dragOverAnimationComplete"), O._ignoreWhileAnimating = null;
          }), O !== v && (v.animateAll(), v._ignoreWhileAnimating = null)), (n === f && !f.animated || n === t && !n.animated) && (Ge = null), !l.dragoverBubble && !e.rootEl && n !== document && (f.parentNode[K]._isOutsideThisEl(e.target), !ft && Ne(e)), !l.dragoverBubble && e.stopPropagation && e.stopPropagation(), N = !0;
        }
        function R() {
          oe = k(f), Se = k(f, l.draggable), V({
            sortable: O,
            name: "change",
            toEl: t,
            newIndex: oe,
            newDraggableIndex: Se,
            originalEvent: e
          });
        }
        if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = w(n, l.draggable, t, !0), $("dragOver"), b.eventCanceled) return N;
        if (f.contains(e.target) || n.animated && n.animatingX && n.animatingY || O._ignoreWhileAnimating === n)
          return I(!1);
        if (gt = !1, c && !l.disabled && (m ? d || (a = H !== B) : U === this || (this.lastPutMode = pt.checkPull(this, c, f, e)) && u.checkPut(this, c, f, e))) {
          if (x = this._getDirection(e, n) === "vertical", i = C(f), $("dragOverValid"), b.eventCanceled) return N;
          if (a)
            return H = B, fe(), this._hideClone(), $("revert"), b.eventCanceled || (Ie ? B.insertBefore(f, Ie) : B.appendChild(f)), I(!0);
          var W = me(t, l.draggable);
          if (!W || zn(e, x, this) && !W.animated) {
            if (W === f)
              return I(!1);
            if (W && t === e.target && (n = W), n && (r = C(n)), St(B, t, f, i, n, r, e, !!n) !== !1)
              return fe(), W && W.nextSibling ? t.insertBefore(f, W.nextSibling) : t.appendChild(f), H = t, R(), I(!0);
          } else if (W && Un(e, x, this)) {
            var be = ue(t, 0, l, !0);
            if (be === f)
              return I(!1);
            if (n = be, r = C(n), St(B, t, f, i, n, r, e, !1) !== !1)
              return fe(), t.insertBefore(f, be), H = t, R(), I(!0);
          } else if (n.parentNode === t) {
            r = C(n);
            var de = 0, Me, lt = f.parentNode !== t, re = !Ln(f.animated && f.toRect || i, n.animated && n.toRect || r, x), st = x ? "top" : "left", De = Z(n, "top", "top") || Z(f, "top", "top"), ut = De ? De.scrollTop : void 0;
            Ge !== n && (Me = r[st], tt = !1, vt = !re && l.invertSwap || lt), de = Vn(e, n, r, x, re ? 1 : l.swapThreshold, l.invertedSwapThreshold == null ? l.swapThreshold : l.invertedSwapThreshold, vt, Ge === n);
            var we;
            if (de !== 0) {
              var Pe = k(f);
              do
                Pe -= de, we = H.children[Pe];
              while (we && (h(we, "display") === "none" || we === y));
            }
            if (de === 0 || we === n)
              return I(!1);
            Ge = n, et = de;
            var ct = n.nextElementSibling, _e = !1;
            _e = de === 1;
            var At = St(B, t, f, i, n, r, e, _e);
            if (At !== !1)
              return (At === 1 || At === -1) && (_e = At === 1), Bt = !0, setTimeout(Kn, 30), fe(), _e && !ct ? t.appendChild(f) : n.parentNode.insertBefore(f, _e ? ct : n), De && en(De, 0, ut - De.scrollTop), H = f.parentNode, Me !== void 0 && !vt && (bt = Math.abs(Me - C(n)[st])), R(), I(!0);
          }
          if (t.contains(f))
            return I(!1);
        }
        return !1;
      },
      _ignoreWhileAnimating: null,
      _offMoveEvents: function() {
        D(document, "mousemove", this._onTouchMove), D(document, "touchmove", this._onTouchMove), D(document, "pointermove", this._onTouchMove), D(document, "dragover", Ne), D(document, "mousemove", Ne), D(document, "touchmove", Ne);
      },
      _offUpEvents: function() {
        var e = this.el.ownerDocument;
        D(e, "mouseup", this._onDrop), D(e, "touchend", this._onDrop), D(e, "pointerup", this._onDrop), D(e, "pointercancel", this._onDrop), D(e, "touchcancel", this._onDrop), D(document, "selectstart", this);
      },
      _onDrop: function(e) {
        var t = this.el, n = this.options;
        if (oe = k(f), Se = k(f, n.draggable), ee("drop", this, {
          evt: e
        }), H = f && f.parentNode, oe = k(f), Se = k(f, n.draggable), b.eventCanceled) {
          this._nulling();
          return;
        }
        Le = !1, vt = !1, tt = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Yt(this.cloneId), Yt(this._dragStartId), this.nativeDraggable && (D(document, "drop", this), D(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Te && h(document.body, "user-select", ""), h(f, "transform", ""), e && (Qe && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), y && y.parentNode && y.parentNode.removeChild(y), (B === H || U && U.lastPutMode !== "clone") && Y && Y.parentNode && Y.parentNode.removeChild(Y), f && (this.nativeDraggable && D(f, "dragend", this), Xt(f), f.style["will-change"] = "", Qe && !Le && T(f, U ? U.options.ghostClass : this.options.ghostClass, !1), T(f, this.options.chosenClass, !1), V({
          sortable: this,
          name: "unchoose",
          toEl: H,
          newIndex: null,
          newDraggableIndex: null,
          originalEvent: e
        }), B !== H ? (oe >= 0 && (V({
          rootEl: H,
          name: "add",
          toEl: H,
          fromEl: B,
          originalEvent: e
        }), V({
          sortable: this,
          name: "remove",
          toEl: H,
          originalEvent: e
        }), V({
          rootEl: H,
          name: "sort",
          toEl: H,
          fromEl: B,
          originalEvent: e
        }), V({
          sortable: this,
          name: "sort",
          toEl: H,
          originalEvent: e
        })), U && U.save()) : oe !== He && oe >= 0 && (V({
          sortable: this,
          name: "update",
          toEl: H,
          originalEvent: e
        }), V({
          sortable: this,
          name: "sort",
          toEl: H,
          originalEvent: e
        })), b.active && ((oe == null || oe === -1) && (oe = He, Se = Ze), V({
          sortable: this,
          name: "end",
          toEl: H,
          originalEvent: e
        }), this.save()))), this._nulling();
      },
      _nulling: function() {
        ee("nulling", this), B = f = H = y = Ie = Y = ht = Ee = xe = he = Qe = oe = Se = He = Ze = Ge = et = U = pt = b.dragged = b.ghost = b.clone = b.active = null, wt.forEach(function(e) {
          e.checked = !0;
        }), wt.length = Ft = Rt = 0;
      },
      handleEvent: function(e) {
        switch (e.type) {
          case "drop":
          case "dragend":
            this._onDrop(e);
            break;
          case "dragenter":
          case "dragover":
            f && (this._onDragOver(e), Wn(e));
            break;
          case "selectstart":
            e.preventDefault();
            break;
        }
      },
      /**
       * Serializes the item into an array of string.
       * @returns {String[]}
       */
      toArray: function() {
        for (var e = [], t, n = this.el.children, i = 0, r = n.length, a = this.options; i < r; i++)
          t = n[i], w(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || qn(t));
        return e;
      },
      /**
       * Sorts the elements according to the array.
       * @param  {String[]}  order  order of the items
       */
      sort: function(e, t) {
        var n = {}, i = this.el;
        this.toArray().forEach(function(r, a) {
          var l = i.children[a];
          w(l, this.options.draggable, i, !1) && (n[r] = l);
        }, this), t && this.captureAnimationState(), e.forEach(function(r) {
          n[r] && (i.removeChild(n[r]), i.appendChild(n[r]));
        }), t && this.animateAll();
      },
      /**
       * Save the current sorting
       */
      save: function() {
        var e = this.options.store;
        e && e.set && e.set(this);
      },
      /**
       * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
       * @param   {HTMLElement}  el
       * @param   {String}       [selector]  default: `options.draggable`
       * @returns {HTMLElement|null}
       */
      closest: function(e, t) {
        return w(e, t || this.options.draggable, this.el, !1);
      },
      /**
       * Set/get option
       * @param   {string} name
       * @param   {*}      [value]
       * @returns {*}
       */
      option: function(e, t) {
        var n = this.options;
        if (t === void 0)
          return n[e];
        var i = qe.modifyOption(this, e, t);
        typeof i != "undefined" ? n[e] = i : n[e] = t, e === "group" && un(n);
      },
      /**
       * Destroy
       */
      destroy: function() {
        ee("destroy", this);
        var e = this.el;
        e[K] = null, D(e, "mousedown", this._onTapStart), D(e, "touchstart", this._onTapStart), D(e, "pointerdown", this._onTapStart), this.nativeDraggable && (D(e, "dragover", this), D(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(t) {
          t.removeAttribute("draggable");
        }), this._onDrop(), this._disableDelayedDragEvents(), mt.splice(mt.indexOf(this.el), 1), this.el = e = null;
      },
      _hideClone: function() {
        if (!Ee) {
          if (ee("hideClone", this), b.eventCanceled) return;
          h(Y, "display", "none"), this.options.removeCloneOnHide && Y.parentNode && Y.parentNode.removeChild(Y), Ee = !0;
        }
      },
      _showClone: function(e) {
        if (e.lastPutMode !== "clone") {
          this._hideClone();
          return;
        }
        if (Ee) {
          if (ee("showClone", this), b.eventCanceled) return;
          f.parentNode == B && !this.options.group.revertClone ? B.insertBefore(Y, f) : Ie ? B.insertBefore(Y, Ie) : B.appendChild(Y), this.options.group.revertClone && this.animate(f, Y), h(Y, "display", ""), Ee = !1;
        }
      }
    };
    function Wn(o) {
      o.dataTransfer && (o.dataTransfer.dropEffect = "move"), o.cancelable && o.preventDefault();
    }
    function St(o, e, t, n, i, r, a, l) {
      var u, c = o[K], m = c.options.onMove, d;
      return window.CustomEvent && !J && !Oe ? u = new CustomEvent("move", {
        bubbles: !0,
        cancelable: !0
      }) : (u = document.createEvent("Event"), u.initEvent("move", !0, !0)), u.to = e, u.from = o, u.dragged = t, u.draggedRect = n, u.related = i || e, u.relatedRect = r || C(e), u.willInsertAfter = l, u.originalEvent = a, o.dispatchEvent(u), m && (d = m.call(c, u, a)), d;
    }
    function Xt(o) {
      o.draggable = !1;
    }
    function Kn() {
      Bt = !1;
    }
    function Un(o, e, t) {
      var n = C(ue(t.el, 0, t.options, !0)), i = nn(t.el, t.options, y), r = 10;
      return e ? o.clientX < i.left - r || o.clientY < n.top && o.clientX < n.right : o.clientY < i.top - r || o.clientY < n.bottom && o.clientX < n.left;
    }
    function zn(o, e, t) {
      var n = C(me(t.el, t.options.draggable)), i = nn(t.el, t.options, y), r = 10;
      return e ? o.clientX > i.right + r || o.clientY > n.bottom && o.clientX > n.left : o.clientY > i.bottom + r || o.clientX > n.right && o.clientY > n.top;
    }
    function Vn(o, e, t, n, i, r, a, l) {
      var u = n ? o.clientY : o.clientX, c = n ? t.height : t.width, m = n ? t.top : t.left, d = n ? t.bottom : t.right, v = !1;
      if (!a) {
        if (l && bt < c * i) {
          if (!tt && (et === 1 ? u > m + c * r / 2 : u < d - c * r / 2) && (tt = !0), tt)
            v = !0;
          else if (et === 1 ? u < m + bt : u > d - bt)
            return -et;
        } else if (u > m + c * (1 - i) / 2 && u < d - c * (1 - i) / 2)
          return $n(e);
      }
      return v = v || a, v && (u < m + c * r / 2 || u > d - c * r / 2) ? u > m + c / 2 ? 1 : -1 : 0;
    }
    function $n(o) {
      return k(f) < k(o) ? 1 : -1;
    }
    function qn(o) {
      for (var e = o.tagName + o.className + o.src + o.href + o.textContent, t = e.length, n = 0; t--; )
        n += e.charCodeAt(t);
      return n.toString(36);
    }
    function Jn(o) {
      wt.length = 0;
      for (var e = o.getElementsByTagName("input"), t = e.length; t--; ) {
        var n = e[t];
        n.checked && wt.push(n);
      }
    }
    function Dt(o) {
      return setTimeout(o, 0);
    }
    function Yt(o) {
      return clearTimeout(o);
    }
    yt && _(document, "touchmove", function(o) {
      (b.active || Le) && o.cancelable && o.preventDefault();
    }), b.utils = {
      on: _,
      off: D,
      css: h,
      find: j,
      is: function(e, t) {
        return !!w(e, t, e, !1);
      },
      extend: Fn,
      throttle: Qt,
      closest: w,
      toggleClass: T,
      clone: Nt,
      index: k,
      nextTick: Dt,
      cancelNextTick: Yt,
      detectDirection: sn,
      getChild: ue,
      expando: K
    }, b.get = function(o) {
      return o[K];
    }, b.mount = function() {
      for (var o = arguments.length, e = new Array(o), t = 0; t < o; t++)
        e[t] = arguments[t];
      e[0].constructor === Array && (e = e[0]), e.forEach(function(n) {
        if (!n.prototype || !n.prototype.constructor)
          throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(n));
        n.utils && (b.utils = S(S({}, b.utils), n.utils)), qe.mount(n);
      });
    }, b.create = function(o, e) {
      return new b(o, e);
    }, b.version = Ke;
    var G = [], nt, Ht, Lt = !1, Gt, jt, _t, ot;
    function Zn() {
      function o() {
        this.defaults = {
          scroll: !0,
          forceAutoScrollFallback: !1,
          scrollSensitivity: 30,
          scrollSpeed: 10,
          bubbleScroll: !0
        };
        for (var e in this)
          e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
      }
      return o.prototype = {
        dragStarted: function(t) {
          var n = t.originalEvent;
          this.sortable.nativeDraggable ? _(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? _(document, "pointermove", this._handleFallbackAutoScroll) : n.touches ? _(document, "touchmove", this._handleFallbackAutoScroll) : _(document, "mousemove", this._handleFallbackAutoScroll);
        },
        dragOverCompleted: function(t) {
          var n = t.originalEvent;
          !this.options.dragOverBubble && !n.rootEl && this._handleAutoScroll(n);
        },
        drop: function() {
          this.sortable.nativeDraggable ? D(document, "dragover", this._handleAutoScroll) : (D(document, "pointermove", this._handleFallbackAutoScroll), D(document, "touchmove", this._handleFallbackAutoScroll), D(document, "mousemove", this._handleFallbackAutoScroll)), dn(), Ct(), Rn();
        },
        nulling: function() {
          _t = Ht = nt = Lt = ot = Gt = jt = null, G.length = 0;
        },
        _handleFallbackAutoScroll: function(t) {
          this._handleAutoScroll(t, !0);
        },
        _handleAutoScroll: function(t, n) {
          var i = this, r = (t.touches ? t.touches[0] : t).clientX, a = (t.touches ? t.touches[0] : t).clientY, l = document.elementFromPoint(r, a);
          if (_t = t, n || this.options.forceAutoScrollFallback || Oe || J || Te) {
            Wt(t, this.options, l, n);
            var u = ye(l, !0);
            Lt && (!ot || r !== Gt || a !== jt) && (ot && dn(), ot = setInterval(function() {
              var c = ye(document.elementFromPoint(r, a), !0);
              c !== u && (u = c, Ct()), Wt(t, i.options, c, n);
            }, 10), Gt = r, jt = a);
          } else {
            if (!this.options.bubbleScroll || ye(l, !0) === L()) {
              Ct();
              return;
            }
            Wt(t, this.options, ye(l, !1), !1);
          }
        }
      }, A(o, {
        pluginName: "scroll",
        initializeByDefault: !0
      });
    }
    function Ct() {
      G.forEach(function(o) {
        clearInterval(o.pid);
      }), G = [];
    }
    function dn() {
      clearInterval(ot);
    }
    var Wt = Qt(function(o, e, t, n) {
      if (e.scroll) {
        var i = (o.touches ? o.touches[0] : o).clientX, r = (o.touches ? o.touches[0] : o).clientY, a = e.scrollSensitivity, l = e.scrollSpeed, u = L(), c = !1, m;
        Ht !== t && (Ht = t, Ct(), nt = e.scroll, m = e.scrollFn, nt === !0 && (nt = ye(t, !0)));
        var d = 0, v = nt;
        do {
          var x = v, O = C(x), N = O.top, $ = O.bottom, fe = O.left, I = O.right, R = O.width, W = O.height, be = void 0, de = void 0, Me = x.scrollWidth, lt = x.scrollHeight, re = h(x), st = x.scrollLeft, De = x.scrollTop;
          x === u ? (be = R < Me && (re.overflowX === "auto" || re.overflowX === "scroll" || re.overflowX === "visible"), de = W < lt && (re.overflowY === "auto" || re.overflowY === "scroll" || re.overflowY === "visible")) : (be = R < Me && (re.overflowX === "auto" || re.overflowX === "scroll"), de = W < lt && (re.overflowY === "auto" || re.overflowY === "scroll"));
          var ut = be && (Math.abs(I - i) <= a && st + R < Me) - (Math.abs(fe - i) <= a && !!st), we = de && (Math.abs($ - r) <= a && De + W < lt) - (Math.abs(N - r) <= a && !!De);
          if (!G[d])
            for (var Pe = 0; Pe <= d; Pe++)
              G[Pe] || (G[Pe] = {});
          (G[d].vx != ut || G[d].vy != we || G[d].el !== x) && (G[d].el = x, G[d].vx = ut, G[d].vy = we, clearInterval(G[d].pid), (ut != 0 || we != 0) && (c = !0, G[d].pid = setInterval(function() {
            n && this.layer === 0 && b.active._onTouchMove(_t);
            var ct = G[this.layer].vy ? G[this.layer].vy * l : 0, _e = G[this.layer].vx ? G[this.layer].vx * l : 0;
            typeof m == "function" && m.call(b.dragged.parentNode[K], _e, ct, o, _t, G[this.layer].el) !== "continue" || en(G[this.layer].el, _e, ct);
          }.bind({
            layer: d
          }), 24))), d++;
        } while (e.bubbleScroll && v !== u && (v = ye(v, !1)));
        Lt = c;
      }
    }, 30), hn = function(e) {
      var t = e.originalEvent, n = e.putSortable, i = e.dragEl, r = e.activeSortable, a = e.dispatchSortableEvent, l = e.hideGhostForTarget, u = e.unhideGhostForTarget;
      if (t) {
        var c = n || r;
        l();
        var m = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, d = document.elementFromPoint(m.clientX, m.clientY);
        u(), c && !c.el.contains(d) && (a("spill"), this.onSpill({
          dragEl: i,
          putSortable: n
        }));
      }
    };
    function Kt() {
    }
    Kt.prototype = {
      startIndex: null,
      dragStart: function(e) {
        var t = e.oldDraggableIndex;
        this.startIndex = t;
      },
      onSpill: function(e) {
        var t = e.dragEl, n = e.putSortable;
        this.sortable.captureAnimationState(), n && n.captureAnimationState();
        var i = ue(this.sortable.el, this.startIndex, this.options);
        i ? this.sortable.el.insertBefore(t, i) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
      },
      drop: hn
    }, A(Kt, {
      pluginName: "revertOnSpill"
    });
    function Ut() {
    }
    Ut.prototype = {
      onSpill: function(e) {
        var t = e.dragEl, n = e.putSortable, i = n || this.sortable;
        i.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), i.animateAll();
      },
      drop: hn
    }, A(Ut, {
      pluginName: "removeOnSpill"
    });
    var ce;
    function Qn() {
      function o() {
        this.defaults = {
          swapClass: "sortable-swap-highlight"
        };
      }
      return o.prototype = {
        dragStart: function(t) {
          var n = t.dragEl;
          ce = n;
        },
        dragOverValid: function(t) {
          var n = t.completed, i = t.target, r = t.onMove, a = t.activeSortable, l = t.changed, u = t.cancel;
          if (a.options.swap) {
            var c = this.sortable.el, m = this.options;
            if (i && i !== c) {
              var d = ce;
              r(i) !== !1 ? (T(i, m.swapClass, !0), ce = i) : ce = null, d && d !== ce && T(d, m.swapClass, !1);
            }
            l(), n(!0), u();
          }
        },
        drop: function(t) {
          var n = t.activeSortable, i = t.putSortable, r = t.dragEl, a = i || this.sortable, l = this.options;
          ce && T(ce, l.swapClass, !1), ce && (l.swap || i && i.options.swap) && r !== ce && (a.captureAnimationState(), a !== n && n.captureAnimationState(), eo(r, ce), a.animateAll(), a !== n && n.animateAll());
        },
        nulling: function() {
          ce = null;
        }
      }, A(o, {
        pluginName: "swap",
        eventProperties: function() {
          return {
            swapItem: ce
          };
        }
      });
    }
    function eo(o, e) {
      var t = o.parentNode, n = e.parentNode, i, r;
      !t || !n || t.isEqualNode(e) || n.isEqualNode(o) || (i = k(o), r = k(e), t.isEqualNode(n) && i < r && r++, t.insertBefore(e, t.children[i]), n.insertBefore(o, n.children[r]));
    }
    var E = [], ie = [], it, pe, rt = !1, te = !1, je = !1, F, at, Ot;
    function to() {
      function o(e) {
        for (var t in this)
          t.charAt(0) === "_" && typeof this[t] == "function" && (this[t] = this[t].bind(this));
        e.options.avoidImplicitDeselect || (e.options.supportPointer ? _(document, "pointerup", this._deselectMultiDrag) : (_(document, "mouseup", this._deselectMultiDrag), _(document, "touchend", this._deselectMultiDrag))), _(document, "keydown", this._checkKeyDown), _(document, "keyup", this._checkKeyUp), this.defaults = {
          selectedClass: "sortable-selected",
          multiDragKey: null,
          avoidImplicitDeselect: !1,
          setData: function(i, r) {
            var a = "";
            E.length && pe === e ? E.forEach(function(l, u) {
              a += (u ? ", " : "") + l.textContent;
            }) : a = r.textContent, i.setData("Text", a);
          }
        };
      }
      return o.prototype = {
        multiDragKeyDown: !1,
        isMultiDrag: !1,
        delayStartGlobal: function(t) {
          var n = t.dragEl;
          F = n;
        },
        delayEnded: function() {
          this.isMultiDrag = ~E.indexOf(F);
        },
        setupClone: function(t) {
          var n = t.sortable, i = t.cancel;
          if (this.isMultiDrag) {
            for (var r = 0; r < E.length; r++)
              ie.push(Nt(E[r])), ie[r].sortableIndex = E[r].sortableIndex, ie[r].draggable = !1, ie[r].style["will-change"] = "", T(ie[r], this.options.selectedClass, !1), E[r] === F && T(ie[r], this.options.chosenClass, !1);
            n._hideClone(), i();
          }
        },
        clone: function(t) {
          var n = t.sortable, i = t.rootEl, r = t.dispatchSortableEvent, a = t.cancel;
          this.isMultiDrag && (this.options.removeCloneOnHide || E.length && pe === n && (pn(!0, i), r("clone"), a()));
        },
        showClone: function(t) {
          var n = t.cloneNowShown, i = t.rootEl, r = t.cancel;
          this.isMultiDrag && (pn(!1, i), ie.forEach(function(a) {
            h(a, "display", "");
          }), n(), Ot = !1, r());
        },
        hideClone: function(t) {
          var n = this;
          t.sortable;
          var i = t.cloneNowHidden, r = t.cancel;
          this.isMultiDrag && (ie.forEach(function(a) {
            h(a, "display", "none"), n.options.removeCloneOnHide && a.parentNode && a.parentNode.removeChild(a);
          }), i(), Ot = !0, r());
        },
        dragStartGlobal: function(t) {
          t.sortable, !this.isMultiDrag && pe && pe.multiDrag._deselectMultiDrag(), E.forEach(function(n) {
            n.sortableIndex = k(n);
          }), E = E.sort(function(n, i) {
            return n.sortableIndex - i.sortableIndex;
          }), je = !0;
        },
        dragStarted: function(t) {
          var n = this, i = t.sortable;
          if (this.isMultiDrag) {
            if (this.options.sort && (i.captureAnimationState(), this.options.animation)) {
              E.forEach(function(a) {
                a !== F && h(a, "position", "absolute");
              });
              var r = C(F, !1, !0, !0);
              E.forEach(function(a) {
                a !== F && tn(a, r);
              }), te = !0, rt = !0;
            }
            i.animateAll(function() {
              te = !1, rt = !1, n.options.animation && E.forEach(function(a) {
                Mt(a);
              }), n.options.sort && Tt();
            });
          }
        },
        dragOver: function(t) {
          var n = t.target, i = t.completed, r = t.cancel;
          te && ~E.indexOf(n) && (i(!1), r());
        },
        revert: function(t) {
          var n = t.fromSortable, i = t.rootEl, r = t.sortable, a = t.dragRect;
          E.length > 1 && (E.forEach(function(l) {
            r.addAnimationState({
              target: l,
              rect: te ? C(l) : a
            }), Mt(l), l.fromRect = a, n.removeAnimationState(l);
          }), te = !1, no(!this.options.removeCloneOnHide, i));
        },
        dragOverCompleted: function(t) {
          var n = t.sortable, i = t.isOwner, r = t.insertion, a = t.activeSortable, l = t.parentEl, u = t.putSortable, c = this.options;
          if (r) {
            if (i && a._hideClone(), rt = !1, c.animation && E.length > 1 && (te || !i && !a.options.sort && !u)) {
              var m = C(F, !1, !0, !0);
              E.forEach(function(v) {
                v !== F && (tn(v, m), l.appendChild(v));
              }), te = !0;
            }
            if (!i)
              if (te || Tt(), E.length > 1) {
                var d = Ot;
                a._showClone(n), a.options.animation && !Ot && d && ie.forEach(function(v) {
                  a.addAnimationState({
                    target: v,
                    rect: at
                  }), v.fromRect = at, v.thisAnimationDuration = null;
                });
              } else
                a._showClone(n);
          }
        },
        dragOverAnimationCapture: function(t) {
          var n = t.dragRect, i = t.isOwner, r = t.activeSortable;
          if (E.forEach(function(l) {
            l.thisAnimationDuration = null;
          }), r.options.animation && !i && r.multiDrag.isMultiDrag) {
            at = A({}, n);
            var a = P(F, !0);
            at.top -= a.f, at.left -= a.e;
          }
        },
        dragOverAnimationComplete: function() {
          te && (te = !1, Tt());
        },
        drop: function(t) {
          var n = t.originalEvent, i = t.rootEl, r = t.parentEl, a = t.sortable, l = t.dispatchSortableEvent, u = t.oldIndex, c = t.putSortable, m = c || this.sortable;
          if (n) {
            var d = this.options, v = r.children;
            if (!je)
              if (d.multiDragKey && !this.multiDragKeyDown && this._deselectMultiDrag(), T(F, d.selectedClass, !~E.indexOf(F)), ~E.indexOf(F))
                E.splice(E.indexOf(F), 1), it = null, Je({
                  sortable: a,
                  rootEl: i,
                  name: "deselect",
                  targetEl: F,
                  originalEvent: n
                });
              else {
                if (E.push(F), Je({
                  sortable: a,
                  rootEl: i,
                  name: "select",
                  targetEl: F,
                  originalEvent: n
                }), n.shiftKey && it && a.el.contains(it)) {
                  var x = k(it), O = k(F);
                  ~x && ~O && x !== O && function() {
                    var I, R;
                    O > x ? (R = x, I = O) : (R = O, I = x + 1);
                    for (var W = d.filter; R < I; R++)
                      if (!~E.indexOf(v[R]) && w(v[R], d.draggable, r, !1)) {
                        var be = W && (typeof W == "function" ? W.call(a, n, v[R], a) : W.split(",").some(function(de) {
                          return w(v[R], de.trim(), r, !1);
                        }));
                        be || (T(v[R], d.selectedClass, !0), E.push(v[R]), Je({
                          sortable: a,
                          rootEl: i,
                          name: "select",
                          targetEl: v[R],
                          originalEvent: n
                        }));
                      }
                  }();
                } else
                  it = F;
                pe = m;
              }
            if (je && this.isMultiDrag) {
              if (te = !1, (r[K].options.sort || r !== i) && E.length > 1) {
                var N = C(F), $ = k(F, ":not(." + this.options.selectedClass + ")");
                if (!rt && d.animation && (F.thisAnimationDuration = null), m.captureAnimationState(), !rt && (d.animation && (F.fromRect = N, E.forEach(function(I) {
                  if (I.thisAnimationDuration = null, I !== F) {
                    var R = te ? C(I) : N;
                    I.fromRect = R, m.addAnimationState({
                      target: I,
                      rect: R
                    });
                  }
                })), Tt(), E.forEach(function(I) {
                  v[$] ? r.insertBefore(I, v[$]) : r.appendChild(I), $++;
                }), u === k(F))) {
                  var fe = !1;
                  E.forEach(function(I) {
                    if (I.sortableIndex !== k(I)) {
                      fe = !0;
                      return;
                    }
                  }), fe && (l("update"), l("sort"));
                }
                E.forEach(function(I) {
                  Mt(I);
                }), m.animateAll();
              }
              pe = m;
            }
            (i === r || c && c.lastPutMode !== "clone") && ie.forEach(function(I) {
              I.parentNode && I.parentNode.removeChild(I);
            });
          }
        },
        nullingGlobal: function() {
          this.isMultiDrag = je = !1, ie.length = 0;
        },
        destroyGlobal: function() {
          this._deselectMultiDrag(), D(document, "pointerup", this._deselectMultiDrag), D(document, "mouseup", this._deselectMultiDrag), D(document, "touchend", this._deselectMultiDrag), D(document, "keydown", this._checkKeyDown), D(document, "keyup", this._checkKeyUp);
        },
        _deselectMultiDrag: function(t) {
          if (!(typeof je != "undefined" && je) && pe === this.sortable && !(t && w(t.target, this.options.draggable, this.sortable.el, !1)) && !(t && t.button !== 0))
            for (; E.length; ) {
              var n = E[0];
              T(n, this.options.selectedClass, !1), E.shift(), Je({
                sortable: this.sortable,
                rootEl: this.sortable.el,
                name: "deselect",
                targetEl: n,
                originalEvent: t
              });
            }
        },
        _checkKeyDown: function(t) {
          t.key === this.options.multiDragKey && (this.multiDragKeyDown = !0);
        },
        _checkKeyUp: function(t) {
          t.key === this.options.multiDragKey && (this.multiDragKeyDown = !1);
        }
      }, A(o, {
        // Static methods & properties
        pluginName: "multiDrag",
        utils: {
          /**
           * Selects the provided multi-drag item
           * @param  {HTMLElement} el    The element to be selected
           */
          select: function(t) {
            var n = t.parentNode[K];
            !n || !n.options.multiDrag || ~E.indexOf(t) || (pe && pe !== n && (pe.multiDrag._deselectMultiDrag(), pe = n), T(t, n.options.selectedClass, !0), E.push(t));
          },
          /**
           * Deselects the provided multi-drag item
           * @param  {HTMLElement} el    The element to be deselected
           */
          deselect: function(t) {
            var n = t.parentNode[K], i = E.indexOf(t);
            !n || !n.options.multiDrag || !~i || (T(t, n.options.selectedClass, !1), E.splice(i, 1));
          }
        },
        eventProperties: function() {
          var t = this, n = [], i = [];
          return E.forEach(function(r) {
            n.push({
              multiDragElement: r,
              index: r.sortableIndex
            });
            var a;
            te && r !== F ? a = -1 : te ? a = k(r, ":not(." + t.options.selectedClass + ")") : a = k(r), i.push({
              multiDragElement: r,
              index: a
            });
          }), {
            items: ke(E),
            clones: [].concat(ie),
            oldIndicies: n,
            newIndicies: i
          };
        },
        optionListeners: {
          multiDragKey: function(t) {
            return t = t.toLowerCase(), t === "ctrl" ? t = "Control" : t.length > 1 && (t = t.charAt(0).toUpperCase() + t.substr(1)), t;
          }
        }
      });
    }
    function no(o, e) {
      E.forEach(function(t, n) {
        var i = e.children[t.sortableIndex + (o ? Number(n) : 0)];
        i ? e.insertBefore(t, i) : e.appendChild(t);
      });
    }
    function pn(o, e) {
      ie.forEach(function(t, n) {
        var i = e.children[t.sortableIndex + (o ? Number(n) : 0)];
        i ? e.insertBefore(t, i) : e.appendChild(t);
      });
    }
    function Tt() {
      E.forEach(function(o) {
        o !== F && o.parentNode && o.parentNode.removeChild(o);
      });
    }
    return b.mount(new Zn()), b.mount(Ut, Kt), b.mount(new Qn()), b.mount(new to()), b;
  });
})(xn);
var No = xn.exports;
const Mo = /* @__PURE__ */ xo(No);
function Po(s) {
  return s == null ? s : JSON.parse(JSON.stringify(s));
}
function Fo(s) {
  Zt() && so(s);
}
function Ro(s) {
  Zt() ? lo(s) : An(s);
}
let Nn = null, Mn = null;
function Cn(s = null, p = null) {
  Nn = s, Mn = p;
}
function ko() {
  return {
    data: Nn,
    clonedData: Mn
  };
}
const On = Symbol("cloneElement");
function Pn(...s) {
  var Ae, ze;
  const p = (Ae = Zt()) == null ? void 0 : Ae.proxy;
  let g = null;
  const S = s[0];
  let [, M, ge] = s;
  Array.isArray(q(M)) || (ge = M, M = null);
  let A = null;
  const {
    immediate: We = !0,
    clone: Re = Po,
    forceFallback: ke,
    fallbackOnBody: ae,
    customUpdate: ve,
    swap: Ce,
    multiDrag: le
  } = (ze = q(ge)) != null ? ze : {};
  function Be(w) {
    var C;
    const { from: X, oldIndex: T, item: h } = w, P = Array.from(X.childNodes);
    g = ke && !ae ? P.slice(0, -1) : P;
    const j = q((C = q(M)) == null ? void 0 : C[T]), L = Re(j);
    Cn(j, L), h[On] = L;
  }
  function Ke(w) {
    const X = w.item[On];
    if (!Eo(X)) {
      if ($t(w.item), Vt(M)) {
        const T = [...q(M)];
        M.value = Sn(T, w.newDraggableIndex, X);
        return;
      }
      Sn(q(M), w.newDraggableIndex, X);
    }
  }
  function ne(w) {
    const { from: X, item: T, oldIndex: h, oldDraggableIndex: P, pullMode: j, clone: L } = w;
    if (Dn(X, T, h), j === "clone") {
      $t(L);
      return;
    }
    if (Vt(M)) {
      const C = [...q(M)];
      M.value = En(C, P);
      return;
    }
    En(q(M), P);
  }
  function J(w) {
    if (ve) {
      ve(w);
      return;
    }
    const { from: X, item: T, oldIndex: h, oldDraggableIndex: P, newDraggableIndex: j, oldIndicies: L, newIndicies: C } = w;
    if (le) {
      const Z = L.map((Q) => Q.index), ue = C.map((Q) => Q.index), me = [...q(M)], k = Z.map((Q) => me[Q]);
      Z.sort((Q, Ve) => Ve - Q).forEach((Q) => {
        me.splice(Q, 1);
      }), ue.forEach((Q, Ve) => {
        me.splice(Q, 0, k[Ve]);
      }), M.value = me;
      return;
    }
    if (Ce) {
      const Z = [...q(M)];
      M.value = bo(Z, P, j);
      return;
    }
    if ($t(T), Dn(X, T, h), Vt(M)) {
      const Z = [...q(M)];
      M.value = yn(
        Z,
        P,
        j
      );
      return;
    }
    yn(q(M), P, j);
  }
  function Oe(w) {
    const { newIndex: X, oldIndex: T, from: h, to: P } = w;
    let j = null;
    const L = X === T && h === P;
    try {
      if (L) {
        let C = null;
        g == null || g.some((Z, ue) => {
          if (C && (g == null ? void 0 : g.length) !== P.childNodes.length)
            return h.insertBefore(C, Z.nextSibling), !0;
          const me = P.childNodes[ue];
          C = P == null ? void 0 : P.replaceChild(Z, me);
        });
      }
    } catch (C) {
      j = C;
    } finally {
      g = null;
    }
    An(() => {
      if (Cn(), j) throw j;
    });
  }
  const dt = {
    onUpdate: J,
    onStart: Be,
    onAdd: Ke,
    onRemove: ne,
    onEnd: Oe
  };
  function Te(w) {
    const X = q(S);
    return w || (w = So(X) ? Do(X, p == null ? void 0 : p.$el) : X), w && !Oo(w) && (w = w.$el), w || vo("Root element not found"), w;
  }
  function Xe() {
    var h;
    const P = (h = q(ge)) != null ? h : {}, { immediate: w, clone: X } = P, T = zt(P, ["immediate", "clone"]);
    return _n(T, (j, L) => {
      To(j) && (T[j] = (C, ...Z) => {
        const ue = ko();
        return Ao(C, ue), L(C, ...Z);
      });
    }), Co(
      M === null ? {} : dt,
      T
    );
  }
  const Ue = (w) => {
    w = Te(w), A && se.destroy(), A = new Mo(w, Xe());
  };
  ao(
    () => ge,
    () => {
      A && _n(Xe(), (w, X) => {
        A == null || A.option(w, X);
      });
    },
    { deep: !0 }
  );
  const se = {
    option: (w, X) => A == null ? void 0 : A.option(w, X),
    destroy: () => {
      A == null || A.destroy(), A = null;
    },
    save: () => A == null ? void 0 : A.save(),
    toArray: () => A == null ? void 0 : A.toArray(),
    closest: (...w) => A == null ? void 0 : A.closest(...w)
  }, _ = () => se == null ? void 0 : se.option("disabled", !0), D = () => se == null ? void 0 : se.option("disabled", !1);
  return Ro(() => {
    We && Ue();
  }), Fo(se.destroy), Fe({ start: Ue, pause: _, resume: D }, se);
}
const Jt = [
  "update",
  "start",
  "add",
  "remove",
  "choose",
  "unchoose",
  "end",
  "sort",
  "filter",
  "clone",
  "move",
  "change"
], Bo = [
  "clone",
  "animation",
  "ghostClass",
  "group",
  "sort",
  "disabled",
  "store",
  "handle",
  "draggable",
  "swapThreshold",
  "invertSwap",
  "invertedSwapThreshold",
  "removeCloneOnHide",
  "direction",
  "chosenClass",
  "dragClass",
  "ignore",
  "filter",
  "preventOnFilter",
  "easing",
  "setData",
  "dropBubble",
  "dragoverBubble",
  "dataIdAttr",
  "delay",
  "delayOnTouchOnly",
  "touchStartThreshold",
  "forceFallback",
  "fallbackClass",
  "fallbackOnBody",
  "fallbackTolerance",
  "fallbackOffset",
  "supportPointer",
  "emptyInsertThreshold",
  "scroll",
  "forceAutoScrollFallback",
  "scrollSensitivity",
  "scrollSpeed",
  "bubbleScroll",
  "modelValue",
  "tag",
  "target",
  "customUpdate",
  ...Jt.map((s) => `on${s.replace(/^\S/, (p) => p.toUpperCase())}`)
], Lo = uo({
  name: "VueDraggable",
  model: {
    prop: "modelValue",
    event: "update:modelValue"
  },
  props: Bo,
  emits: ["update:modelValue", ...Jt],
  setup(s, { slots: p, emit: g, expose: S, attrs: M }) {
    const ge = Jt.reduce((ae, ve) => {
      const Ce = `on${ve.replace(/^\S/, (le) => le.toUpperCase())}`;
      return ae[Ce] = (...le) => g(ve, ...le), ae;
    }, {}), A = wn(() => {
      const le = co(s), { modelValue: ae } = le, ve = zt(le, ["modelValue"]), Ce = Object.entries(ve).reduce((Be, [Ke, ne]) => {
        const J = q(ne);
        return J !== void 0 && (Be[Ke] = J), Be;
      }, {});
      return Fe(Fe({}, ge), yo(Fe(Fe({}, M), Ce)));
    }), We = wn({
      get: () => s.modelValue,
      set: (ae) => g("update:modelValue", ae)
    }), Re = fo(), ke = ho(
      Pn(s.target || Re, We, A)
    );
    return S(ke), () => {
      var ae;
      return po(s.tag || "div", { ref: Re }, (ae = p == null ? void 0 : p.default) == null ? void 0 : ae.call(p, ke));
    };
  }
}), Tn = {
  mounted: "mounted",
  unmounted: "unmounted"
}, qt = /* @__PURE__ */ new WeakMap(), Go = {
  [Tn.mounted](s, p) {
    const g = go(p.value) ? [p.value] : p.value, [S, M] = g, ge = Pn(s, S, M);
    qt.set(s, ge.destroy);
  },
  [Tn.unmounted](s) {
    var p;
    (p = qt.get(s)) == null || p(), qt.delete(s);
  }
};
export {
  Lo as VueDraggable,
  Pn as useDraggable,
  Go as vDraggable
};
