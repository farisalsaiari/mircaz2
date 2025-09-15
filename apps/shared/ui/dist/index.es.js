import { options as x, Fragment as j, Component as J, createElement as P, toChildArray as fe, createContext as k } from "preact";
import { clsx as L } from "clsx";
var ft = 0;
function h(e, t, r, n, a, o) {
  t || (t = {});
  var i, u, l = t;
  if ("ref" in l) for (u in l = {}, t) u == "ref" ? i = t[u] : l[u] = t[u];
  var s = { type: e, props: l, key: r, ref: i, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --ft, __i: -1, __u: 0, __source: a, __self: o };
  if (typeof e == "function" && (i = e.defaultProps)) for (u in i) l[u] === void 0 && (l[u] = i[u]);
  return x.vnode && x.vnode(s), s;
}
function Ir({
  variant: e = "primary",
  size: t = "md",
  disabled: r = !1,
  loading: n = !1,
  className: a,
  children: o,
  type: i = "button",
  ...u
}) {
  const l = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none", s = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500"
  }, c = {
    sm: "px-3 py-1.5 text-sm rounded-md",
    md: "px-4 py-2 text-sm rounded-md",
    lg: "px-6 py-3 text-base rounded-lg"
  };
  return /* @__PURE__ */ h(
    "button",
    {
      type: i,
      disabled: r || n,
      className: L(
        l,
        s[e],
        c[t],
        a
      ),
      ...u,
      children: n ? /* @__PURE__ */ h(j, { children: [
        /* @__PURE__ */ h(
          "svg",
          {
            className: "animate-spin -ml-1 mr-2 h-4 w-4",
            fill: "none",
            viewBox: "0 0 24 24",
            children: [
              /* @__PURE__ */ h(
                "circle",
                {
                  className: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }
              ),
              /* @__PURE__ */ h(
                "path",
                {
                  className: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }
              )
            ]
          }
        ),
        "Loading..."
      ] }) : o
    }
  );
}
function Ur({
  children: e,
  className: t,
  padding: r = "md",
  shadow: n = "sm",
  onClick: a,
  ...o
}) {
  const i = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8"
  }, u = {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg"
  };
  return /* @__PURE__ */ h(
    "div",
    {
      onClick: a,
      className: L(
        "bg-white rounded-lg border border-gray-200",
        i[r],
        u[n],
        a && "cursor-pointer",
        t
      ),
      ...o,
      children: e
    }
  );
}
function Wr({ children: e, sidebar: t, header: r, className: n }) {
  return /* @__PURE__ */ h("div", { className: L("min-h-screen bg-gray-50", n), children: [
    r && /* @__PURE__ */ h("header", { className: "bg-white shadow-sm border-b border-gray-200", children: /* @__PURE__ */ h("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: r }) }),
    /* @__PURE__ */ h("div", { className: "flex", children: [
      t && /* @__PURE__ */ h("aside", { className: "w-64 bg-white shadow-sm border-r border-gray-200 min-h-screen", children: /* @__PURE__ */ h("div", { className: "p-4", children: t }) }),
      /* @__PURE__ */ h("main", { className: "flex-1 p-6", children: /* @__PURE__ */ h("div", { className: "max-w-7xl mx-auto", children: e }) })
    ] })
  ] });
}
function Mr({ size: e = "md", className: t }) {
  const r = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  };
  return /* @__PURE__ */ h("div", { className: L("flex justify-center items-center", t), children: /* @__PURE__ */ h("div", { className: L("relative", r[e]), children: /* @__PURE__ */ h(
    "div",
    {
      className: L(
        "animate-spin rounded-full border-4 border-gray-300 border-t-blue-600",
        r[e]
      )
    }
  ) }) });
}
var F, p, le, Re, K = 0, ze = [], g = x, Pe = g.__b, ke = g.__r, Ce = g.diffed, Le = g.__c, Ee = g.unmount, $e = g.__;
function q(e, t) {
  g.__h && g.__h(p, e, K || t), K = 0;
  var r = p.__H || (p.__H = { __: [], __h: [] });
  return e >= r.__.length && r.__.push({}), r.__[e];
}
function W(e) {
  return K = 1, dt(je, e);
}
function dt(e, t, r) {
  var n = q(F++, 2);
  if (n.t = e, !n.__c && (n.__ = [r ? r(t) : je(void 0, t), function(u) {
    var l = n.__N ? n.__N[0] : n.__[0], s = n.t(l, u);
    l !== s && (n.__N = [s, n.__[1]], n.__c.setState({}));
  }], n.__c = p, !p.__f)) {
    var a = function(u, l, s) {
      if (!n.__c.__H) return !0;
      var c = n.__c.__H.__.filter(function(d) {
        return !!d.__c;
      });
      if (c.every(function(d) {
        return !d.__N;
      })) return !o || o.call(this, u, l, s);
      var f = n.__c.props !== u;
      return c.forEach(function(d) {
        if (d.__N) {
          var w = d.__[0];
          d.__ = d.__N, d.__N = void 0, w !== d.__[0] && (f = !0);
        }
      }), o && o.call(this, u, l, s) || f;
    };
    p.__f = !0;
    var o = p.shouldComponentUpdate, i = p.componentWillUpdate;
    p.componentWillUpdate = function(u, l, s) {
      if (this.__e) {
        var c = o;
        o = void 0, a(u, l, s), o = c;
      }
      i && i.call(this, u, l, s);
    }, p.shouldComponentUpdate = a;
  }
  return n.__N || n.__;
}
function D(e, t) {
  var r = q(F++, 3);
  !g.__s && me(r.__H, t) && (r.__ = e, r.u = t, p.__H.__h.push(r));
}
function ht(e, t) {
  var r = q(F++, 4);
  !g.__s && me(r.__H, t) && (r.__ = e, r.u = t, p.__h.push(r));
}
function _e(e) {
  return K = 5, E(function() {
    return { current: e };
  }, []);
}
function E(e, t) {
  var r = q(F++, 7);
  return me(r.__H, t) && (r.__ = e(), r.__H = t, r.__h = e), r.__;
}
function oe(e, t) {
  return K = 8, E(function() {
    return e;
  }, t);
}
function v(e) {
  var t = p.context[e.__c], r = q(F++, 9);
  return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(p)), t.props.value) : e.__;
}
function _t() {
  for (var e; e = ze.shift(); ) if (e.__P && e.__H) try {
    e.__H.__h.forEach(te), e.__H.__h.forEach(de), e.__H.__h = [];
  } catch (t) {
    e.__H.__h = [], g.__e(t, e.__v);
  }
}
g.__b = function(e) {
  p = null, Pe && Pe(e);
}, g.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), $e && $e(e, t);
}, g.__r = function(e) {
  ke && ke(e), F = 0;
  var t = (p = e.__c).__H;
  t && (le === p ? (t.__h = [], p.__h = [], t.__.forEach(function(r) {
    r.__N && (r.__ = r.__N), r.u = r.__N = void 0;
  })) : (t.__h.forEach(te), t.__h.forEach(de), t.__h = [], F = 0)), le = p;
}, g.diffed = function(e) {
  Ce && Ce(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && (ze.push(t) !== 1 && Re === g.requestAnimationFrame || ((Re = g.requestAnimationFrame) || mt)(_t)), t.__H.__.forEach(function(r) {
    r.u && (r.__H = r.u), r.u = void 0;
  })), le = p = null;
}, g.__c = function(e, t) {
  t.some(function(r) {
    try {
      r.__h.forEach(te), r.__h = r.__h.filter(function(n) {
        return !n.__ || de(n);
      });
    } catch (n) {
      t.some(function(a) {
        a.__h && (a.__h = []);
      }), t = [], g.__e(n, r.__v);
    }
  }), Le && Le(e, t);
}, g.unmount = function(e) {
  Ee && Ee(e);
  var t, r = e.__c;
  r && r.__H && (r.__H.__.forEach(function(n) {
    try {
      te(n);
    } catch (a) {
      t = a;
    }
  }), r.__H = void 0, t && g.__e(t, r.__v));
};
var Ae = typeof requestAnimationFrame == "function";
function mt(e) {
  var t, r = function() {
    clearTimeout(n), Ae && cancelAnimationFrame(t), setTimeout(e);
  }, n = setTimeout(r, 35);
  Ae && (t = requestAnimationFrame(r));
}
function te(e) {
  var t = p, r = e.__c;
  typeof r == "function" && (e.__c = void 0, r()), p = t;
}
function de(e) {
  var t = p;
  e.__c = e.__(), p = t;
}
function me(e, t) {
  return !e || e.length !== t.length || t.some(function(r, n) {
    return r !== e[n];
  });
}
function je(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Vr({
  isOpen: e,
  onClose: t,
  title: r,
  children: n,
  className: a,
  size: o = "md"
}) {
  const i = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
  };
  return D(() => (e ? document.body.style.overflow = "hidden" : document.body.style.overflow = "unset", () => {
    document.body.style.overflow = "unset";
  }), [e]), e ? /* @__PURE__ */ h("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: /* @__PURE__ */ h("div", { className: "flex min-h-screen items-center justify-center p-4", children: [
    /* @__PURE__ */ h(
      "div",
      {
        className: "fixed inset-0 bg-black bg-opacity-50 transition-opacity",
        onClick: t
      }
    ),
    /* @__PURE__ */ h(
      "div",
      {
        className: L(
          "relative bg-white rounded-lg shadow-xl w-full",
          i[o],
          a
        ),
        children: [
          r && /* @__PURE__ */ h("div", { className: "flex items-center justify-between p-6 border-b border-gray-200", children: [
            /* @__PURE__ */ h("h3", { className: "text-lg font-semibold text-gray-900", children: r }),
            /* @__PURE__ */ h(
              "button",
              {
                onClick: t,
                className: "text-gray-400 hover:text-gray-600 transition-colors",
                children: /* @__PURE__ */ h("svg", { className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ h("path", { "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", d: "M6 18L18 6M6 6l12 12" }) })
              }
            )
          ] }),
          /* @__PURE__ */ h("div", { className: "p-6", children: n })
        ]
      }
    )
  ] }) }) : null;
}
function Je(e, t) {
  for (var r in t) e[r] = t[r];
  return e;
}
function He(e, t) {
  for (var r in e) if (r !== "__source" && !(r in t)) return !0;
  for (var n in t) if (n !== "__source" && e[n] !== t[n]) return !0;
  return !1;
}
function Te(e, t) {
  this.props = e, this.context = t;
}
(Te.prototype = new J()).isPureReactComponent = !0, Te.prototype.shouldComponentUpdate = function(e, t) {
  return He(this.props, e) || He(this.state, t);
};
var Fe = x.__b;
x.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Fe && Fe(e);
};
var pt = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function pe(e) {
  function t(r) {
    var n = Je({}, r);
    return delete n.ref, e(n, r.ref || null);
  }
  return t.$$typeof = pt, t.render = t, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var vt = x.__e;
x.__e = function(e, t, r, n) {
  if (e.then) {
    for (var a, o = t; o = o.__; ) if ((a = o.__c) && a.__c) return t.__e == null && (t.__e = r.__e, t.__k = r.__k), a.__c(e, t);
  }
  vt(e, t, r, n);
};
var De = x.unmount;
function Ke(e, t, r) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(n) {
    typeof n.__c == "function" && n.__c();
  }), e.__c.__H = null), (e = Je({}, e)).__c != null && (e.__c.__P === r && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(n) {
    return Ke(n, t, r);
  })), e;
}
function qe(e, t, r) {
  return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(n) {
    return qe(n, t, r);
  }), e.__c && e.__c.__P === t && (e.__e && r.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = r)), e;
}
function ue() {
  this.__u = 0, this.o = null, this.__b = null;
}
function Ge(e) {
  var t = e.__.__c;
  return t && t.__a && t.__a(e);
}
function Q() {
  this.i = null, this.l = null;
}
x.unmount = function(e) {
  var t = e.__c;
  t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), De && De(e);
}, (ue.prototype = new J()).__c = function(e, t) {
  var r = t.__c, n = this;
  n.o == null && (n.o = []), n.o.push(r);
  var a = Ge(n.__v), o = !1, i = function() {
    o || (o = !0, r.__R = null, a ? a(u) : u());
  };
  r.__R = i;
  var u = function() {
    if (!--n.__u) {
      if (n.state.__a) {
        var l = n.state.__a;
        n.__v.__k[0] = qe(l, l.__c.__P, l.__c.__O);
      }
      var s;
      for (n.setState({ __a: n.__b = null }); s = n.o.pop(); ) s.forceUpdate();
    }
  };
  n.__u++ || 32 & t.__u || n.setState({ __a: n.__b = n.__v.__k[0] }), e.then(i, i);
}, ue.prototype.componentWillUnmount = function() {
  this.o = [];
}, ue.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var r = document.createElement("div"), n = this.__v.__k[0].__c;
      this.__v.__k[0] = Ke(this.__b, r, n.__O = n.__P);
    }
    this.__b = null;
  }
  var a = t.__a && P(j, null, e.fallback);
  return a && (a.__u &= -33), [P(j, null, t.__a ? null : e.children), a];
};
var Oe = function(e, t, r) {
  if (++r[1] === r[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (r = e.i; r; ) {
    for (; r.length > 3; ) r.pop()();
    if (r[1] < r[0]) break;
    e.i = r = r[2];
  }
};
(Q.prototype = new J()).__a = function(e) {
  var t = this, r = Ge(t.__v), n = t.l.get(e);
  return n[0]++, function(a) {
    var o = function() {
      t.props.revealOrder ? (n.push(a), Oe(t, e, n)) : a();
    };
    r ? r(o) : o();
  };
}, Q.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = fe(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var r = t.length; r--; ) this.l.set(t[r], this.i = [1, 0, this.i]);
  return e.children;
}, Q.prototype.componentDidUpdate = Q.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, r) {
    Oe(e, r, t);
  });
};
var yt = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, gt = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, wt = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, bt = /[A-Z0-9]/g, xt = typeof document < "u", St = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
J.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(J.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Ie = x.event;
function Nt() {
}
function Rt() {
  return this.cancelBubble;
}
function Pt() {
  return this.defaultPrevented;
}
x.event = function(e) {
  return Ie && (e = Ie(e)), e.persist = Nt, e.isPropagationStopped = Rt, e.isDefaultPrevented = Pt, e.nativeEvent = e;
};
var kt = { enumerable: !1, configurable: !0, get: function() {
  return this.class;
} }, Ue = x.vnode;
x.vnode = function(e) {
  typeof e.type == "string" && function(t) {
    var r = t.props, n = t.type, a = {}, o = n.indexOf("-") === -1;
    for (var i in r) {
      var u = r[i];
      if (!(i === "value" && "defaultValue" in r && u == null || xt && i === "children" && n === "noscript" || i === "class" || i === "className")) {
        var l = i.toLowerCase();
        i === "defaultValue" && "value" in r && r.value == null ? i = "value" : i === "download" && u === !0 ? u = "" : l === "translate" && u === "no" ? u = !1 : l[0] === "o" && l[1] === "n" ? l === "ondoubleclick" ? i = "ondblclick" : l !== "onchange" || n !== "input" && n !== "textarea" || St(r.type) ? l === "onfocus" ? i = "onfocusin" : l === "onblur" ? i = "onfocusout" : wt.test(i) && (i = l) : l = i = "oninput" : o && gt.test(i) ? i = i.replace(bt, "-$&").toLowerCase() : u === null && (u = void 0), l === "oninput" && a[i = l] && (i = "oninputCapture"), a[i] = u;
      }
    }
    n == "select" && a.multiple && Array.isArray(a.value) && (a.value = fe(r.children).forEach(function(s) {
      s.props.selected = a.value.indexOf(s.props.value) != -1;
    })), n == "select" && a.defaultValue != null && (a.value = fe(r.children).forEach(function(s) {
      s.props.selected = a.multiple ? a.defaultValue.indexOf(s.props.value) != -1 : a.defaultValue == s.props.value;
    })), r.class && !r.className ? (a.class = r.class, Object.defineProperty(a, "className", kt)) : (r.className && !r.class || r.class && r.className) && (a.class = a.className = r.className), t.props = a;
  }(e), e.$$typeof = yt, Ue && Ue(e);
};
var We = x.__r;
x.__r = function(e) {
  We && We(e), e.__c;
};
var Me = x.diffed;
x.diffed = function(e) {
  Me && Me(e);
  var t = e.props, r = e.__e;
  r != null && e.type === "textarea" && "value" in t && t.value !== r.value && (r.value = t.value == null ? "" : t.value);
};
/**
 * react-router v7.7.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function R(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function M(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {
    }
  }
}
function he({
  pathname: e = "/",
  search: t = "",
  hash: r = ""
}) {
  return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), r && r !== "#" && (e += r.charAt(0) === "#" ? r : "#" + r), e;
}
function ve(e) {
  let t = {};
  if (e) {
    let r = e.indexOf("#");
    r >= 0 && (t.hash = e.substring(r), e = e.substring(0, r));
    let n = e.indexOf("?");
    n >= 0 && (t.search = e.substring(n), e = e.substring(0, n)), e && (t.pathname = e);
  }
  return t;
}
function Ct(e, t, r = "/") {
  return Lt(e, t, r, !1);
}
function Lt(e, t, r, n) {
  let a = typeof t == "string" ? ve(t) : t, o = $(a.pathname || "/", r);
  if (o == null)
    return null;
  let i = Ye(e);
  Et(i);
  let u = null;
  for (let l = 0; u == null && l < i.length; ++l) {
    let s = Mt(o);
    u = Ut(
      i[l],
      s,
      n
    );
  }
  return u;
}
function Ye(e, t = [], r = [], n = "") {
  let a = (o, i, u) => {
    let l = {
      relativePath: u === void 0 ? o.path || "" : u,
      caseSensitive: o.caseSensitive === !0,
      childrenIndex: i,
      route: o
    };
    l.relativePath.startsWith("/") && (R(
      l.relativePath.startsWith(n),
      `Absolute route path "${l.relativePath}" nested under path "${n}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
    ), l.relativePath = l.relativePath.slice(n.length));
    let s = T([n, l.relativePath]), c = r.concat(l);
    o.children && o.children.length > 0 && (R(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      o.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${s}".`
    ), Ye(o.children, t, c, s)), !(o.path == null && !o.index) && t.push({
      path: s,
      score: Ot(s, o.index),
      routesMeta: c
    });
  };
  return e.forEach((o, i) => {
    if (o.path === "" || !o.path?.includes("?"))
      a(o, i);
    else
      for (let u of Xe(o.path))
        a(o, i, u);
  }), t;
}
function Xe(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [r, ...n] = t, a = r.endsWith("?"), o = r.replace(/\?$/, "");
  if (n.length === 0)
    return a ? [o, ""] : [o];
  let i = Xe(n.join("/")), u = [];
  return u.push(
    ...i.map(
      (l) => l === "" ? o : [o, l].join("/")
    )
  ), a && u.push(...i), u.map(
    (l) => e.startsWith("/") && l === "" ? "/" : l
  );
}
function Et(e) {
  e.sort(
    (t, r) => t.score !== r.score ? r.score - t.score : It(
      t.routesMeta.map((n) => n.childrenIndex),
      r.routesMeta.map((n) => n.childrenIndex)
    )
  );
}
var $t = /^:[\w-]+$/, At = 3, Ht = 2, Tt = 1, Ft = 10, Dt = -2, Ve = (e) => e === "*";
function Ot(e, t) {
  let r = e.split("/"), n = r.length;
  return r.some(Ve) && (n += Dt), t && (n += Ht), r.filter((a) => !Ve(a)).reduce(
    (a, o) => a + ($t.test(o) ? At : o === "" ? Tt : Ft),
    n
  );
}
function It(e, t) {
  return e.length === t.length && e.slice(0, -1).every((n, a) => n === t[a]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    e[e.length - 1] - t[t.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function Ut(e, t, r = !1) {
  let { routesMeta: n } = e, a = {}, o = "/", i = [];
  for (let u = 0; u < n.length; ++u) {
    let l = n[u], s = u === n.length - 1, c = o === "/" ? t : t.slice(o.length) || "/", f = ae(
      { path: l.relativePath, caseSensitive: l.caseSensitive, end: s },
      c
    ), d = l.route;
    if (!f && s && r && !n[n.length - 1].route.index && (f = ae(
      {
        path: l.relativePath,
        caseSensitive: l.caseSensitive,
        end: !1
      },
      c
    )), !f)
      return null;
    Object.assign(a, f.params), i.push({
      // TODO: Can this as be avoided?
      params: a,
      pathname: T([o, f.pathname]),
      pathnameBase: jt(
        T([o, f.pathnameBase])
      ),
      route: d
    }), f.pathnameBase !== "/" && (o = T([o, f.pathnameBase]));
  }
  return i;
}
function ae(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [r, n] = Wt(
    e.path,
    e.caseSensitive,
    e.end
  ), a = t.match(r);
  if (!a) return null;
  let o = a[0], i = o.replace(/(.)\/+$/, "$1"), u = a.slice(1);
  return {
    params: n.reduce(
      (s, { paramName: c, isOptional: f }, d) => {
        if (c === "*") {
          let m = u[d] || "";
          i = o.slice(0, o.length - m.length).replace(/(.)\/+$/, "$1");
        }
        const w = u[d];
        return f && !w ? s[c] = void 0 : s[c] = (w || "").replace(/%2F/g, "/"), s;
      },
      {}
    ),
    pathname: o,
    pathnameBase: i,
    pattern: e
  };
}
function Wt(e, t = !1, r = !0) {
  M(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`
  );
  let n = [], a = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (i, u, l) => (n.push({ paramName: u, isOptional: l != null }), l ? "/?([^\\/]+)?" : "/([^\\/]+)")
  );
  return e.endsWith("*") ? (n.push({ paramName: "*" }), a += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? a += "\\/*$" : e !== "" && e !== "/" && (a += "(?:(?=\\/|$))"), [new RegExp(a, t ? void 0 : "i"), n];
}
function Mt(e) {
  try {
    return e.split("/").map((t) => decodeURIComponent(t).replace(/\//g, "%2F")).join("/");
  } catch (t) {
    return M(
      !1,
      `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`
    ), e;
  }
}
function $(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let r = t.endsWith("/") ? t.length - 1 : t.length, n = e.charAt(r);
  return n && n !== "/" ? null : e.slice(r) || "/";
}
function Vt(e, t = "/") {
  let {
    pathname: r,
    search: n = "",
    hash: a = ""
  } = typeof e == "string" ? ve(e) : e;
  return {
    pathname: r ? r.startsWith("/") ? r : Bt(r, t) : t,
    search: Jt(n),
    hash: Kt(a)
  };
}
function Bt(e, t) {
  let r = t.replace(/\/+$/, "").split("/");
  return e.split("/").forEach((a) => {
    a === ".." ? r.length > 1 && r.pop() : a !== "." && r.push(a);
  }), r.length > 1 ? r.join("/") : "/";
}
function se(e, t, r, n) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(
    n
  )}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function zt(e) {
  return e.filter(
    (t, r) => r === 0 || t.route.path && t.route.path.length > 0
  );
}
function Ze(e) {
  let t = zt(e);
  return t.map(
    (r, n) => n === t.length - 1 ? r.pathname : r.pathnameBase
  );
}
function Qe(e, t, r, n = !1) {
  let a;
  typeof e == "string" ? a = ve(e) : (a = { ...e }, R(
    !a.pathname || !a.pathname.includes("?"),
    se("?", "pathname", "search", a)
  ), R(
    !a.pathname || !a.pathname.includes("#"),
    se("#", "pathname", "hash", a)
  ), R(
    !a.search || !a.search.includes("#"),
    se("#", "search", "hash", a)
  ));
  let o = e === "" || a.pathname === "", i = o ? "/" : a.pathname, u;
  if (i == null)
    u = r;
  else {
    let f = t.length - 1;
    if (!n && i.startsWith("..")) {
      let d = i.split("/");
      for (; d[0] === ".."; )
        d.shift(), f -= 1;
      a.pathname = d.join("/");
    }
    u = f >= 0 ? t[f] : "/";
  }
  let l = Vt(a, u), s = i && i !== "/" && i.endsWith("/"), c = (o || i === ".") && r.endsWith("/");
  return !l.pathname.endsWith("/") && (s || c) && (l.pathname += "/"), l;
}
var T = (e) => e.join("/").replace(/\/\/+/g, "/"), jt = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"), Jt = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, Kt = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e, et = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  et
);
var qt = [
  "GET",
  ...et
];
new Set(qt);
var G = k(null);
G.displayName = "DataRouter";
var ye = k(null);
ye.displayName = "DataRouterState";
k(!1);
var tt = k({
  isTransitioning: !1
});
tt.displayName = "ViewTransition";
var Gt = k(
  /* @__PURE__ */ new Map()
);
Gt.displayName = "Fetchers";
var Yt = k(null);
Yt.displayName = "Await";
var A = k(
  null
);
A.displayName = "Navigation";
var ge = k(
  null
);
ge.displayName = "Location";
var V = k({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
V.displayName = "Route";
var Xt = k(null);
Xt.displayName = "RouteError";
function Zt(e, { relative: t } = {}) {
  R(
    we(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: r, navigator: n } = v(A), { hash: a, pathname: o, search: i } = Y(e, { relative: t }), u = o;
  return r !== "/" && (u = o === "/" ? r : T([r, o])), n.createHref({ pathname: u, search: i, hash: a });
}
function we() {
  return v(ge) != null;
}
function O() {
  return R(
    we(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), v(ge).location;
}
var rt = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function nt(e) {
  v(A).static || ht(e);
}
function Qt() {
  let { isDataRoute: e } = v(V);
  return e ? ar() : er();
}
function er() {
  R(
    we(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let e = v(G), { basename: t, navigator: r } = v(A), { matches: n } = v(V), { pathname: a } = O(), o = JSON.stringify(Ze(n)), i = _e(!1);
  return nt(() => {
    i.current = !0;
  }), oe(
    (l, s = {}) => {
      if (M(i.current, rt), !i.current) return;
      if (typeof l == "number") {
        r.go(l);
        return;
      }
      let c = Qe(
        l,
        JSON.parse(o),
        a,
        s.relative === "path"
      );
      e == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : T([t, c.pathname])), (s.replace ? r.replace : r.push)(
        c,
        s.state,
        s
      );
    },
    [
      t,
      r,
      o,
      a,
      e
    ]
  );
}
k(null);
function Y(e, { relative: t } = {}) {
  let { matches: r } = v(V), { pathname: n } = O(), a = JSON.stringify(Ze(r));
  return E(
    () => Qe(
      e,
      JSON.parse(a),
      n,
      t === "path"
    ),
    [e, a, n, t]
  );
}
function at(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function tr(e) {
  let t = v(G);
  return R(t, at(e)), t;
}
function rr(e) {
  let t = v(V);
  return R(t, at(e)), t;
}
function ot(e) {
  let t = rr(e), r = t.matches[t.matches.length - 1];
  return R(
    r.route.id,
    `${e} can only be used on routes that contain a unique "id"`
  ), r.route.id;
}
function nr() {
  return ot(
    "useRouteId"
    /* UseRouteId */
  );
}
function ar() {
  let { router: e } = tr(
    "useNavigate"
    /* UseNavigateStable */
  ), t = ot(
    "useNavigate"
    /* UseNavigateStable */
  ), r = _e(!1);
  return nt(() => {
    r.current = !0;
  }), oe(
    async (a, o = {}) => {
      M(r.current, rt), r.current && (typeof a == "number" ? e.navigate(a) : await e.navigate(a, { fromRouteId: t, ...o }));
    },
    [e, t]
  );
}
var re = "get", ne = "application/x-www-form-urlencoded";
function ie(e) {
  return e != null && typeof e.tagName == "string";
}
function or(e) {
  return ie(e) && e.tagName.toLowerCase() === "button";
}
function ir(e) {
  return ie(e) && e.tagName.toLowerCase() === "form";
}
function lr(e) {
  return ie(e) && e.tagName.toLowerCase() === "input";
}
function ur(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function sr(e, t) {
  return e.button === 0 && // Ignore everything but left clicks
  (!t || t === "_self") && // Let browser handle "target=_blank" etc.
  !ur(e);
}
var ee = null;
function cr() {
  if (ee === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), ee = !1;
    } catch {
      ee = !0;
    }
  return ee;
}
var fr = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function ce(e) {
  return e != null && !fr.has(e) ? (M(
    !1,
    `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ne}"`
  ), null) : e;
}
function dr(e, t) {
  let r, n, a, o, i;
  if (ir(e)) {
    let u = e.getAttribute("action");
    n = u ? $(u, t) : null, r = e.getAttribute("method") || re, a = ce(e.getAttribute("enctype")) || ne, o = new FormData(e);
  } else if (or(e) || lr(e) && (e.type === "submit" || e.type === "image")) {
    let u = e.form;
    if (u == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let l = e.getAttribute("formaction") || u.getAttribute("action");
    if (n = l ? $(l, t) : null, r = e.getAttribute("formmethod") || u.getAttribute("method") || re, a = ce(e.getAttribute("formenctype")) || ce(u.getAttribute("enctype")) || ne, o = new FormData(u, e), !cr()) {
      let { name: s, type: c, value: f } = e;
      if (c === "image") {
        let d = s ? `${s}.` : "";
        o.append(`${d}x`, "0"), o.append(`${d}y`, "0");
      } else s && o.append(s, f);
    }
  } else {
    if (ie(e))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    r = re, n = null, a = ne, i = e;
  }
  return o && a === "text/plain" && (i = o, o = void 0), { action: n, method: r.toLowerCase(), encType: a, formData: o, body: i };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function be(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function hr(e, t, r) {
  let n = typeof e == "string" ? new URL(
    e,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : e;
  return n.pathname === "/" ? n.pathname = `_root.${r}` : t && $(n.pathname, t) === "/" ? n.pathname = `${t.replace(/\/$/, "")}/_root.${r}` : n.pathname = `${n.pathname.replace(/\/$/, "")}.${r}`, n;
}
async function _r(e, t) {
  if (e.id in t)
    return t[e.id];
  try {
    let r = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      e.module
    );
    return t[e.id] = r, r;
  } catch (r) {
    return console.error(
      `Error loading route module \`${e.module}\`, reloading page...`
    ), console.error(r), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function mr(e) {
  return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string";
}
async function pr(e, t, r) {
  let n = await Promise.all(
    e.map(async (a) => {
      let o = t.routes[a.route.id];
      if (o) {
        let i = await _r(o, r);
        return i.links ? i.links() : [];
      }
      return [];
    })
  );
  return wr(
    n.flat(1).filter(mr).filter((a) => a.rel === "stylesheet" || a.rel === "preload").map(
      (a) => a.rel === "stylesheet" ? { ...a, rel: "prefetch", as: "style" } : { ...a, rel: "prefetch" }
    )
  );
}
function Be(e, t, r, n, a, o) {
  let i = (l, s) => r[s] ? l.route.id !== r[s].route.id : !0, u = (l, s) => (
    // param change, /users/123 -> /users/456
    r[s].pathname !== l.pathname || // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    r[s].route.path?.endsWith("*") && r[s].params["*"] !== l.params["*"]
  );
  return o === "assets" ? t.filter(
    (l, s) => i(l, s) || u(l, s)
  ) : o === "data" ? t.filter((l, s) => {
    let c = n.routes[l.route.id];
    if (!c || !c.hasLoader)
      return !1;
    if (i(l, s) || u(l, s))
      return !0;
    if (l.route.shouldRevalidate) {
      let f = l.route.shouldRevalidate({
        currentUrl: new URL(
          a.pathname + a.search + a.hash,
          window.origin
        ),
        currentParams: r[0]?.params || {},
        nextUrl: new URL(e, window.origin),
        nextParams: l.params,
        defaultShouldRevalidate: !0
      });
      if (typeof f == "boolean")
        return f;
    }
    return !0;
  }) : [];
}
function vr(e, t, { includeHydrateFallback: r } = {}) {
  return yr(
    e.map((n) => {
      let a = t.routes[n.route.id];
      if (!a) return [];
      let o = [a.module];
      return a.clientActionModule && (o = o.concat(a.clientActionModule)), a.clientLoaderModule && (o = o.concat(a.clientLoaderModule)), r && a.hydrateFallbackModule && (o = o.concat(a.hydrateFallbackModule)), a.imports && (o = o.concat(a.imports)), o;
    }).flat(1)
  );
}
function yr(e) {
  return [...new Set(e)];
}
function gr(e) {
  let t = {}, r = Object.keys(e).sort();
  for (let n of r)
    t[n] = e[n];
  return t;
}
function wr(e, t) {
  let r = /* @__PURE__ */ new Set();
  return new Set(t), e.reduce((n, a) => {
    let o = JSON.stringify(gr(a));
    return r.has(o) || (r.add(o), n.push({ key: o, link: a })), n;
  }, []);
}
function it() {
  let e = v(G);
  return be(
    e,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), e;
}
function br() {
  let e = v(ye);
  return be(
    e,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), e;
}
var xe = k(void 0);
xe.displayName = "FrameworkContext";
function lt() {
  let e = v(xe);
  return be(
    e,
    "You must render this element inside a <HydratedRouter> element"
  ), e;
}
function xr(e, t) {
  let r = v(xe), [n, a] = W(!1), [o, i] = W(!1), { onFocus: u, onBlur: l, onMouseEnter: s, onMouseLeave: c, onTouchStart: f } = t, d = _e(null);
  D(() => {
    if (e === "render" && i(!0), e === "viewport") {
      let b = (_) => {
        _.forEach((S) => {
          i(S.isIntersecting);
        });
      }, N = new IntersectionObserver(b, { threshold: 0.5 });
      return d.current && N.observe(d.current), () => {
        N.disconnect();
      };
    }
  }, [e]), D(() => {
    if (n) {
      let b = setTimeout(() => {
        i(!0);
      }, 100);
      return () => {
        clearTimeout(b);
      };
    }
  }, [n]);
  let w = () => {
    a(!0);
  }, m = () => {
    a(!1), i(!1);
  };
  return r ? e !== "intent" ? [o, d, {}] : [
    o,
    d,
    {
      onFocus: z(u, w),
      onBlur: z(l, m),
      onMouseEnter: z(s, w),
      onMouseLeave: z(c, m),
      onTouchStart: z(f, w)
    }
  ] : [!1, d, {}];
}
function z(e, t) {
  return (r) => {
    e && e(r), r.defaultPrevented || t(r);
  };
}
function Sr({ page: e, ...t }) {
  let { router: r } = it(), n = E(
    () => Ct(r.routes, e, r.basename),
    [r.routes, e, r.basename]
  );
  return n ? /* @__PURE__ */ P(Rr, { page: e, matches: n, ...t }) : null;
}
function Nr(e) {
  let { manifest: t, routeModules: r } = lt(), [n, a] = W([]);
  return D(() => {
    let o = !1;
    return pr(e, t, r).then(
      (i) => {
        o || a(i);
      }
    ), () => {
      o = !0;
    };
  }, [e, t, r]), n;
}
function Rr({
  page: e,
  matches: t,
  ...r
}) {
  let n = O(), { manifest: a, routeModules: o } = lt(), { basename: i } = it(), { loaderData: u, matches: l } = br(), s = E(
    () => Be(
      e,
      t,
      l,
      a,
      n,
      "data"
    ),
    [e, t, l, a, n]
  ), c = E(
    () => Be(
      e,
      t,
      l,
      a,
      n,
      "assets"
    ),
    [e, t, l, a, n]
  ), f = E(() => {
    if (e === n.pathname + n.search + n.hash)
      return [];
    let m = /* @__PURE__ */ new Set(), b = !1;
    if (t.forEach((_) => {
      let S = a.routes[_.route.id];
      !S || !S.hasLoader || (!s.some((y) => y.route.id === _.route.id) && _.route.id in u && o[_.route.id]?.shouldRevalidate || S.hasClientLoader ? b = !0 : m.add(_.route.id));
    }), m.size === 0)
      return [];
    let N = hr(e, i, "data");
    return b && m.size > 0 && N.searchParams.set(
      "_routes",
      t.filter((_) => m.has(_.route.id)).map((_) => _.route.id).join(",")
    ), [N.pathname + N.search];
  }, [
    i,
    u,
    n,
    a,
    s,
    t,
    e,
    o
  ]), d = E(
    () => vr(c, a),
    [c, a]
  ), w = Nr(c);
  return /* @__PURE__ */ P(j, null, f.map((m) => /* @__PURE__ */ P("link", { key: m, rel: "prefetch", as: "fetch", href: m, ...r })), d.map((m) => /* @__PURE__ */ P("link", { key: m, rel: "modulepreload", href: m, ...r })), w.map(({ key: m, link: b }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ P("link", { key: m, ...b })
  )));
}
function Pr(...e) {
  return (t) => {
    e.forEach((r) => {
      typeof r == "function" ? r(t) : r != null && (r.current = t);
    });
  };
}
var ut = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  ut && (window.__reactRouterVersion = // @ts-expect-error
  "7.7.1");
} catch {
}
var st = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, Se = pe(
  function({
    onClick: t,
    discover: r = "render",
    prefetch: n = "none",
    relative: a,
    reloadDocument: o,
    replace: i,
    state: u,
    target: l,
    to: s,
    preventScrollReset: c,
    viewTransition: f,
    ...d
  }, w) {
    let { basename: m } = v(A), b = typeof s == "string" && st.test(s), N, _ = !1;
    if (typeof s == "string" && b && (N = s, ut))
      try {
        let C = new URL(window.location.href), U = s.startsWith("//") ? new URL(C.protocol + s) : new URL(s), Ne = $(U.pathname, m);
        U.origin === C.origin && Ne != null ? s = Ne + U.search + U.hash : _ = !0;
      } catch {
        M(
          !1,
          `<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    let S = Zt(s, { relative: a }), [y, I, H] = xr(
      n,
      d
    ), X = Er(s, {
      replace: i,
      state: u,
      target: l,
      preventScrollReset: c,
      relative: a,
      viewTransition: f
    });
    function B(C) {
      t && t(C), C.defaultPrevented || X(C);
    }
    let Z = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ P(
        "a",
        {
          ...d,
          ...H,
          href: N || S,
          onClick: _ || o ? t : B,
          ref: Pr(w, I),
          target: l,
          "data-discover": !b && r === "render" ? "true" : void 0
        }
      )
    );
    return y && !b ? /* @__PURE__ */ P(j, null, Z, /* @__PURE__ */ P(Sr, { page: S })) : Z;
  }
);
Se.displayName = "Link";
var kr = pe(
  function({
    "aria-current": t = "page",
    caseSensitive: r = !1,
    className: n = "",
    end: a = !1,
    style: o,
    to: i,
    viewTransition: u,
    children: l,
    ...s
  }, c) {
    let f = Y(i, { relative: s.relative }), d = O(), w = v(ye), { navigator: m, basename: b } = v(A), N = w != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    Fr(f) && u === !0, _ = m.encodeLocation ? m.encodeLocation(f).pathname : f.pathname, S = d.pathname, y = w && w.navigation && w.navigation.location ? w.navigation.location.pathname : null;
    r || (S = S.toLowerCase(), y = y ? y.toLowerCase() : null, _ = _.toLowerCase()), y && b && (y = $(y, b) || y);
    const I = _ !== "/" && _.endsWith("/") ? _.length - 1 : _.length;
    let H = S === _ || !a && S.startsWith(_) && S.charAt(I) === "/", X = y != null && (y === _ || !a && y.startsWith(_) && y.charAt(_.length) === "/"), B = {
      isActive: H,
      isPending: X,
      isTransitioning: N
    }, Z = H ? t : void 0, C;
    typeof n == "function" ? C = n(B) : C = [
      n,
      H ? "active" : null,
      X ? "pending" : null,
      N ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let U = typeof o == "function" ? o(B) : o;
    return /* @__PURE__ */ P(
      Se,
      {
        ...s,
        "aria-current": Z,
        className: C,
        ref: c,
        style: U,
        to: i,
        viewTransition: u
      },
      typeof l == "function" ? l(B) : l
    );
  }
);
kr.displayName = "NavLink";
var Cr = pe(
  ({
    discover: e = "render",
    fetcherKey: t,
    navigate: r,
    reloadDocument: n,
    replace: a,
    state: o,
    method: i = re,
    action: u,
    onSubmit: l,
    relative: s,
    preventScrollReset: c,
    viewTransition: f,
    ...d
  }, w) => {
    let m = Hr(), b = Tr(u, { relative: s }), N = i.toLowerCase() === "get" ? "get" : "post", _ = typeof u == "string" && st.test(u);
    return /* @__PURE__ */ P(
      "form",
      {
        ref: w,
        method: N,
        action: b,
        onSubmit: n ? l : (y) => {
          if (l && l(y), y.defaultPrevented) return;
          y.preventDefault();
          let I = y.nativeEvent.submitter, H = I?.getAttribute("formmethod") || i;
          m(I || y.currentTarget, {
            fetcherKey: t,
            method: H,
            navigate: r,
            replace: a,
            state: o,
            relative: s,
            preventScrollReset: c,
            viewTransition: f
          });
        },
        ...d,
        "data-discover": !_ && e === "render" ? "true" : void 0
      }
    );
  }
);
Cr.displayName = "Form";
function Lr(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function ct(e) {
  let t = v(G);
  return R(t, Lr(e)), t;
}
function Er(e, {
  target: t,
  replace: r,
  state: n,
  preventScrollReset: a,
  relative: o,
  viewTransition: i
} = {}) {
  let u = Qt(), l = O(), s = Y(e, { relative: o });
  return oe(
    (c) => {
      if (sr(c, t)) {
        c.preventDefault();
        let f = r !== void 0 ? r : he(l) === he(s);
        u(e, {
          replace: f,
          state: n,
          preventScrollReset: a,
          relative: o,
          viewTransition: i
        });
      }
    },
    [
      l,
      u,
      s,
      r,
      n,
      t,
      e,
      a,
      o,
      i
    ]
  );
}
var $r = 0, Ar = () => `__${String(++$r)}__`;
function Hr() {
  let { router: e } = ct(
    "useSubmit"
    /* UseSubmit */
  ), { basename: t } = v(A), r = nr();
  return oe(
    async (n, a = {}) => {
      let { action: o, method: i, encType: u, formData: l, body: s } = dr(
        n,
        t
      );
      if (a.navigate === !1) {
        let c = a.fetcherKey || Ar();
        await e.fetch(c, r, a.action || o, {
          preventScrollReset: a.preventScrollReset,
          formData: l,
          body: s,
          formMethod: a.method || i,
          formEncType: a.encType || u,
          flushSync: a.flushSync
        });
      } else
        await e.navigate(a.action || o, {
          preventScrollReset: a.preventScrollReset,
          formData: l,
          body: s,
          formMethod: a.method || i,
          formEncType: a.encType || u,
          replace: a.replace,
          state: a.state,
          fromRouteId: r,
          flushSync: a.flushSync,
          viewTransition: a.viewTransition
        });
    },
    [e, t, r]
  );
}
function Tr(e, { relative: t } = {}) {
  let { basename: r } = v(A), n = v(V);
  R(n, "useFormAction must be used inside a RouteContext");
  let [a] = n.matches.slice(-1), o = { ...Y(e || ".", { relative: t }) }, i = O();
  if (e == null) {
    o.search = i.search;
    let u = new URLSearchParams(o.search), l = u.getAll("index");
    if (l.some((c) => c === "")) {
      u.delete("index"), l.filter((f) => f).forEach((f) => u.append("index", f));
      let c = u.toString();
      o.search = c ? `?${c}` : "";
    }
  }
  return (!e || e === ".") && a.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"), r !== "/" && (o.pathname = o.pathname === "/" ? r : T([r, o.pathname])), he(o);
}
function Fr(e, { relative: t } = {}) {
  let r = v(tt);
  R(
    r != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: n } = ct(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), a = Y(e, { relative: t });
  if (!r.isTransitioning)
    return !1;
  let o = $(r.currentLocation.pathname, n) || r.currentLocation.pathname, i = $(r.nextLocation.pathname, n) || r.nextLocation.pathname;
  return ae(a.pathname, i) != null || ae(a.pathname, o) != null;
}
function Br({ items: e, className: t }) {
  let r;
  try {
    r = O();
  } catch {
    r = { pathname: "/" };
  }
  return /* @__PURE__ */ h("nav", { className: L("flex space-x-4 rtl:space-x-reverse", t), children: e.map((n) => {
    const a = r.pathname === n.href;
    return /* @__PURE__ */ h(
      Se,
      {
        to: n.href,
        className: L(
          "flex items-center text-[16.5px] font-medium transition-colors",
          a ? "text-black" : "text-black hover:text-gray-600"
        ),
        children: [
          n.icon && /* @__PURE__ */ h("span", { className: "me-2", children: n.icon }),
          n.label
        ]
      },
      n.href
    );
  }) });
}
function zr(e, t) {
  const [r, n] = W(() => {
    try {
      if (typeof window > "u") return t;
      const o = window.localStorage.getItem(e);
      return o ? JSON.parse(o) : t;
    } catch (o) {
      return console.error(`Failed to read localStorage key "${e}":`, o), t;
    }
  }), a = (o) => {
    try {
      const i = o instanceof Function ? o(r) : o;
      n(i), typeof window < "u" && window.localStorage.setItem(e, JSON.stringify(i));
    } catch (i) {
      console.error(`Failed to write localStorage key "${e}":`, i);
    }
  };
  return D(() => {
    const o = (i) => {
      if (i.key === e && i.newValue !== null)
        try {
          n(JSON.parse(i.newValue));
        } catch {
        }
    };
    return window.addEventListener("storage", o), () => window.removeEventListener("storage", o);
  }, [e]), [r, a];
}
function jr(e, t) {
  const [r, n] = W(e);
  return D(() => {
    const a = setTimeout(() => {
      n(e);
    }, t);
    return () => {
      clearTimeout(a);
    };
  }, [e, t]), r;
}
function Jr(e, t = []) {
  const [r, n] = W({
    data: null,
    loading: !0,
    error: null
  });
  return D(() => {
    let a = !1;
    return n({ data: null, loading: !0, error: null }), e().then((o) => {
      a || n({ data: o, loading: !1, error: null });
    }).catch((o) => {
      a || n({ data: null, loading: !1, error: o });
    }), () => {
      a = !0;
    };
  }, t), r;
}
function Kr(e, t) {
  const r = typeof e == "string" || typeof e == "number" ? new Date(e) : e;
  if (isNaN(r.getTime()))
    return "Invalid Date";
  const n = {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...t
  };
  return new Intl.DateTimeFormat("en-US", n).format(r);
}
export {
  Ir as Button,
  Ur as Card,
  Wr as Layout,
  Mr as LoadingSpinner,
  Vr as Modal,
  Br as Navigation,
  Kr as formatDate,
  Jr as useAsync,
  jr as useDebounce,
  zr as useLocalStorage
};
