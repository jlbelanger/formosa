import * as p from "react";
import e, { useContext as h, useEffect as T, useMemo as i, useRef as a, useState as o } from "react";
// \0rolldown/runtime.js
var s = Object.create, c = Object.defineProperty, l = Object.getOwnPropertyDescriptor, u = Object.getOwnPropertyNames, d = Object.getPrototypeOf, f = Object.prototype.hasOwnProperty, t = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), m = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of u(t)) !f.call(e, i) && i !== n && (r = l(t, i), c(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, n = (e, t, n) => (n = e == null ? {} : s(d(e)), m(t || !e || !e.__esModule || !f.call(e, "default") ? c(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), 
// node_modules/react-is/cjs/react-is.production.min.js
g = /* @__PURE__ */ t(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function x(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return x(e) || b(e) === l;
	}, e.isConcurrentMode = x, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), 
// node_modules/react-is/cjs/react-is.development.js
_ = /* @__PURE__ */ t(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
		function b(e) {
			if (typeof e == "object" && e) {
				var t = e.$$typeof;
				switch (t) {
					case n:
						var p = e.type;
						switch (p) {
							case l:
							case u:
							case i:
							case o:
							case a:
							case f: return p;
							default:
								var g = p && p.$$typeof;
								switch (g) {
									case c:
									case d:
									case h:
									case m:
									case s: return g;
									default: return t;
								}
						}
					case r: return t;
				}
			}
		}
		var x = !1;
		function S(e) {
			return b(e) === u;
		}
		e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
			return x || (x = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), S(e) || b(e) === l;
		}, e.isConcurrentMode = S, e.isContextConsumer = function(e) {
			return b(e) === c;
		}, e.isContextProvider = function(e) {
			return b(e) === s;
		}, e.isElement = function(e) {
			return typeof e == "object" && !!e && e.$$typeof === n;
		}, e.isForwardRef = function(e) {
			return b(e) === d;
		}, e.isFragment = function(e) {
			return b(e) === i;
		}, e.isLazy = function(e) {
			return b(e) === h;
		}, e.isMemo = function(e) {
			return b(e) === m;
		}, e.isPortal = function(e) {
			return b(e) === r;
		}, e.isProfiler = function(e) {
			return b(e) === o;
		}, e.isStrictMode = function(e) {
			return b(e) === a;
		}, e.isSuspense = function(e) {
			return b(e) === f;
		}, e.isValidElementType = function(e) {
			return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
		}, e.typeOf = b;
	})();
})), 
// node_modules/react-is/index.js
v = /* @__PURE__ */ t(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? g() : _();
})), 
// node_modules/object-assign/index.js
y = /* @__PURE__ */ t(((e, t) => {
	var n = Object.getOwnPropertySymbols, r = Object.prototype.hasOwnProperty, i = Object.prototype.propertyIsEnumerable;
	function a(e) {
		if (e == null) throw TypeError("Object.assign cannot be called with null or undefined");
		return Object(e);
	}
	t.exports = function() {
		try {
			if (!Object.assign) return !1;
			var e = /* @__PURE__ */ new String("abc");
			if (e[5] = "de", Object.getOwnPropertyNames(e)[0] === "5") return !1;
			for (var t = {}, n = 0; n < 10; n++) t["_" + String.fromCharCode(n)] = n;
			if (Object.getOwnPropertyNames(t).map(function(e) {
				return t[e];
			}).join("") !== "0123456789") return !1;
			var r = {};
			return "abcdefghijklmnopqrst".split("").forEach(function(e) {
				r[e] = e;
			}), Object.keys(Object.assign({}, r)).join("") === "abcdefghijklmnopqrst";
		} catch {
			return !1;
		}
	}() ? Object.assign : function(e, t) {
		for (var o, s = a(e), c, l = 1; l < arguments.length; l++) {
			for (var u in o = Object(arguments[l])) r.call(o, u) && (s[u] = o[u]);
			if (n) {
				c = n(o);
				for (var d = 0; d < c.length; d++) i.call(o, c[d]) && (s[c[d]] = o[c[d]]);
			}
		}
		return s;
	};
})), 
// node_modules/prop-types/lib/ReactPropTypesSecret.js
b = /* @__PURE__ */ t(((e, t) => {
	t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
})), 
// node_modules/prop-types/lib/has.js
x = /* @__PURE__ */ t(((e, t) => {
	t.exports = Function.call.bind(Object.prototype.hasOwnProperty);
})), 
// node_modules/prop-types/checkPropTypes.js
S = /* @__PURE__ */ t(((e, t) => {
	var n = function() {};
	if (process.env.NODE_ENV !== "production") {
		var r = b(), i = {}, a = x();
		n = function(e) {
			var t = "Warning: " + e;
			typeof console < "u" && console.error(t);
			try {
				throw Error(t);
			} catch {}
		};
	}
	function o(e, t, o, s, c) {
		if (process.env.NODE_ENV !== "production") {
			for (var l in e) if (a(e, l)) {
				var u;
				try {
					if (typeof e[l] != "function") {
						var d = Error((s || "React class") + ": " + o + " type `" + l + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[l] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
						throw d.name = "Invariant Violation", d;
					}
					u = e[l](t, l, s, o, null, r);
				} catch (e) {
					u = e;
				}
				if (u && !(u instanceof Error) && n((s || "React class") + ": type specification of " + o + " `" + l + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof u + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."), u instanceof Error && !(u.message in i)) {
					i[u.message] = !0;
					var f = c ? c() : "";
					n("Failed " + o + " type: " + u.message + (f ?? ""));
				}
			}
		}
	}
	o.resetWarningCache = function() {
		process.env.NODE_ENV !== "production" && (i = {});
	}, t.exports = o;
})), 
// node_modules/prop-types/factoryWithTypeCheckers.js
C = /* @__PURE__ */ t(((e, t) => {
	var n = v(), r = y(), i = b(), a = x(), o = S(), s = function() {};
	function c() {
		return null;
	}
	process.env.NODE_ENV !== "production" && (s = function(e) {
		var t = "Warning: " + e;
		typeof console < "u" && console.error(t);
		try {
			throw Error(t);
		} catch {}
	}), t.exports = function(e, t) {
		var l = typeof Symbol == "function" && Symbol.iterator;
		function u(e) {
			var t = e && (l && e[l] || e["@@iterator"]);
			if (typeof t == "function") return t;
		}
		var d = "<<anonymous>>", f = {
			array: g("array"),
			bigint: g("bigint"),
			bool: g("boolean"),
			func: g("function"),
			number: g("number"),
			object: g("object"),
			string: g("string"),
			symbol: g("symbol"),
			any: h(c),
			arrayOf: function(e) {
				return h(function(t, n, r, a, o) {
					if (typeof e != "function") return new m("Property `" + o + "` of component `" + r + "` has invalid PropType notation inside arrayOf.");
					var s = t[n];
					if (!Array.isArray(s)) {
						var c = y(s);
						return new m("Invalid " + a + " `" + o + "` of type `" + c + "` supplied to `" + r + "`, expected an array.");
					}
					for (var l = 0; l < s.length; l++) {
						var u = e(s, l, r, a, o + "[" + l + "]", i);
						if (u instanceof Error) return u;
					}
					return null;
				});
			},
			element: h(function(t, n, r, i, a) {
				var o = t[n];
				if (!e(o)) {
					var s = y(o);
					return new m("Invalid " + i + " `" + a + "` of type `" + s + "` supplied to `" + r + "`, expected a single ReactElement.");
				}
				return null;
			}),
			elementType: h(function(e, t, r, i, a) {
				var o = e[t];
				if (!n.isValidElementType(o)) {
					var s = y(o);
					return new m("Invalid " + i + " `" + a + "` of type `" + s + "` supplied to `" + r + "`, expected a single ReactElement type.");
				}
				return null;
			}),
			instanceOf: function(e) {
				return h(function(t, n, r, i, a) {
					if (!(t[n] instanceof e)) {
						var o = e.name || d, s = function(e) {
							return !e.constructor || !e.constructor.name ? d : e.constructor.name;
						}(t[n]);
						return new m("Invalid " + i + " `" + a + "` of type `" + s + "` supplied to `" + r + "`, expected instance of `" + o + "`.");
					}
					return null;
				});
			},
			node: h(function(e, t, n, r, i) {
				return v(e[t]) ? null : new m("Invalid " + r + " `" + i + "` supplied to `" + n + "`, expected a ReactNode.");
			}),
			objectOf: function(e) {
				return h(function(t, n, r, o, s) {
					if (typeof e != "function") return new m("Property `" + s + "` of component `" + r + "` has invalid PropType notation inside objectOf.");
					var c = t[n], l = y(c);
					if (l !== "object") return new m("Invalid " + o + " `" + s + "` of type `" + l + "` supplied to `" + r + "`, expected an object.");
					for (var u in c) if (a(c, u)) {
						var d = e(c, u, r, o, s + "." + u, i);
						if (d instanceof Error) return d;
					}
					return null;
				});
			},
			oneOf: function(e) {
				return Array.isArray(e) ? h(function(t, n, r, i, a) {
					for (var o = t[n], s = 0; s < e.length; s++) if (p(o, e[s])) return null;
					var c = JSON.stringify(e, function(e, t) {
						return b(t) === "symbol" ? String(t) : t;
					});
					return new m("Invalid " + i + " `" + a + "` of value `" + String(o) + "` supplied to `" + r + "`, expected one of " + c + ".");
				}) : (process.env.NODE_ENV !== "production" && (arguments.length > 1 ? s("Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z]).") : s("Invalid argument supplied to oneOf, expected an array.")), c);
			},
			oneOfType: function(e) {
				if (!Array.isArray(e)) return process.env.NODE_ENV !== "production" && s("Invalid argument supplied to oneOfType, expected an instance of array."), c;
				for (var t = 0; t < e.length; t++) {
					var n = e[t];
					if (typeof n != "function") return s("Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + x(n) + " at index " + t + "."), c;
				}
				return h(function(t, n, r, o, s) {
					for (var c = [], l = 0; l < e.length; l++) {
						var u = (0, e[l])(t, n, r, o, s, i);
						if (u == null) return null;
						u.data && a(u.data, "expectedType") && c.push(u.data.expectedType);
					}
					var d = c.length > 0 ? ", expected one of type [" + c.join(", ") + "]" : "";
					return new m("Invalid " + o + " `" + s + "` supplied to `" + r + "`" + d + ".");
				});
			},
			shape: function(e) {
				return h(function(t, n, r, a, o) {
					var s = t[n], c = y(s);
					if (c !== "object") return new m("Invalid " + a + " `" + o + "` of type `" + c + "` supplied to `" + r + "`, expected `object`.");
					for (var l in e) {
						var u = e[l];
						if (typeof u != "function") return _(r, a, o, l, b(u));
						var d = u(s, l, r, a, o + "." + l, i);
						if (d) return d;
					}
					return null;
				});
			},
			exact: function(e) {
				return h(function(t, n, o, s, c) {
					var l = t[n], u = y(l);
					if (u !== "object") return new m("Invalid " + s + " `" + c + "` of type `" + u + "` supplied to `" + o + "`, expected `object`.");
					for (var d in r({}, t[n], e)) {
						var f = e[d];
						if (a(e, d) && typeof f != "function") return _(o, s, c, d, b(f));
						if (!f) return new m("Invalid " + s + " `" + c + "` key `" + d + "` supplied to `" + o + "`.\nBad object: " + JSON.stringify(t[n], null, "  ") + "\nValid keys: " + JSON.stringify(Object.keys(e), null, "  "));
						var p = f(l, d, o, s, c + "." + d, i);
						if (p) return p;
					}
					return null;
				});
			}
		};
		function p(e, t) {
			return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
		}
		function m(e, t) {
			this.message = e, this.data = t && typeof t == "object" ? t : {}, this.stack = "";
		}
		function h(e) {
			if (process.env.NODE_ENV !== "production") var n = {}, r = 0;
			function a(a, o, c, l, u, f, p) {
				if (l ||= d, f ||= c, p !== i) {
					if (t) {
						var h = /* @__PURE__ */ Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types");
						throw h.name = "Invariant Violation", h;
					}
					if (process.env.NODE_ENV !== "production" && typeof console < "u") {
						var g = l + ":" + c;
						!n[g] && r < 3 && (s("You are manually calling a React.PropTypes validation function for the `" + f + "` prop on `" + l + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."), n[g] = !0, r++);
					}
				}
				return o[c] == null ? a ? o[c] === null ? new m("The " + u + " `" + f + "` is marked as required in `" + l + "`, but its value is `null`.") : new m("The " + u + " `" + f + "` is marked as required in `" + l + "`, but its value is `undefined`.") : null : e(o, c, l, u, f);
			}
			var o = a.bind(null, !1);
			return o.isRequired = a.bind(null, !0), o;
		}
		function g(e) {
			return h(function(t, n, r, i, a, o) {
				var s = t[n];
				if (y(s) !== e) {
					var c = b(s);
					return new m("Invalid " + i + " `" + a + "` of type `" + c + "` supplied to `" + r + "`, expected `" + e + "`.", { expectedType: e });
				}
				return null;
			});
		}
		function _(e, t, n, r, i) {
			return new m((e || "React class") + ": " + t + " type `" + n + "." + r + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + i + "`.");
		}
		function v(t) {
			switch (typeof t) {
				case "number":
				case "string":
				case "undefined": return !0;
				case "boolean": return !t;
				case "object":
					if (Array.isArray(t)) return t.every(v);
					if (t === null || e(t)) return !0;
					var n = u(t);
					if (n) {
						var r = n.call(t), i;
						if (n !== t.entries) {
							for (; !(i = r.next()).done;) if (!v(i.value)) return !1;
						} else for (; !(i = r.next()).done;) {
							var a = i.value;
							if (a && !v(a[1])) return !1;
						}
					} else return !1;
					return !0;
				default: return !1;
			}
		}
		function y(e) {
			var t = typeof e;
			return Array.isArray(e) ? "array" : e instanceof RegExp ? "object" : t === "symbol" || e && (e["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && e instanceof Symbol) ? "symbol" : t;
		}
		function b(e) {
			if (e == null) return "" + e;
			var t = y(e);
			if (t === "object") {
				if (e instanceof Date) return "date";
				if (e instanceof RegExp) return "regexp";
			}
			return t;
		}
		function x(e) {
			var t = b(e);
			switch (t) {
				case "array":
				case "object": return "an " + t;
				case "boolean":
				case "date":
				case "regexp": return "a " + t;
				default: return t;
			}
		}
		return m.prototype = Error.prototype, f.checkPropTypes = o, f.resetWarningCache = o.resetWarningCache, f.PropTypes = f, f;
	};
})), 
// node_modules/prop-types/factoryWithThrowingShims.js
w = /* @__PURE__ */ t(((e, t) => {
	var n = b();
	function r() {}
	function i() {}
	i.resetWarningCache = r, t.exports = function() {
		function e(e, t, r, i, a, o) {
			if (o !== n) {
				var s = /* @__PURE__ */ Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
				throw s.name = "Invariant Violation", s;
			}
		}
		e.isRequired = e;
		function t() {
			return e;
		}
		var a = {
			array: e,
			bigint: e,
			bool: e,
			func: e,
			number: e,
			object: e,
			string: e,
			symbol: e,
			any: e,
			arrayOf: t,
			element: e,
			elementType: e,
			instanceOf: t,
			node: e,
			objectOf: t,
			oneOf: t,
			oneOfType: t,
			shape: t,
			exact: t,
			checkPropTypes: i,
			resetWarningCache: r
		};
		return a.PropTypes = a, a;
	};
})), 
// node_modules/prop-types/index.js
r = /* @__PURE__ */ t(((e, t) => {
	if (process.env.NODE_ENV !== "production") {
		var n = v();
		t.exports = C()(n.isElement, !0);
	} else t.exports = w()();
})), 
// node_modules/react/cjs/react-jsx-runtime.production.js
E = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// builtin:esm-external-require-react
D = /* @__PURE__ */ t(((e, t) => {
	t.exports = Object.prototype.hasOwnProperty.call(p, "module.exports") ? p["module.exports"] : { ...p };
})), 
// node_modules/react/cjs/react-jsx-runtime.development.js
O = /* @__PURE__ */ t(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === T ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case p: return "Fragment";
				case h: return "Profiler";
				case m: return "StrictMode";
				case y: return "Suspense";
				case b: return "SuspenseList";
				case C: return "Activity";
				case w: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case f: return "Portal";
				case _: return e.displayName || "Context";
				case g: return (e._context.displayName || "Context") + ".Consumer";
				case v:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
				case x: return (n = e.displayName || null) === null ? t(e.type) || "Memo" : n;
				case S:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === p) return "<>";
			if (typeof e == "object" && e && e.$$typeof === S) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			return Error("react-stack-top-frame");
		}
		function o() {
			var e = t(this.type);
			return M[e] || (M[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), (e = this.props.ref) === void 0 ? null : e;
		}
		function s(e, n, i, a, s, l) {
			var u = n.children;
			if (u !== void 0) {
				if (a) {
					if (k(u)) {
						for (a = 0; a < u.length; a++) c(u[a]);
						Object.freeze && Object.freeze(u);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else c(u);
			}
			if (O.call(n, "key")) {
				u = t(e);
				var f = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				a = 0 < f.length ? "{key: someKey, " + f.join(": ..., ") + ": ...}" : "{key: someKey}", F[u + a] || (f = 0 < f.length ? "{" + f.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", a, u, f, u), F[u + a] = !0);
			}
			if (u = null, i !== void 0 && (r(i), u = "" + i), function(e) {
				if (O.call(e, "key")) {
					var t = Object.getOwnPropertyDescriptor(e, "key").get;
					if (t && t.isReactWarning) return !1;
				}
				return e.key !== void 0;
			}(n) && (r(n.key), u = "" + n.key), "key" in n) for (var p in i = {}, n) p !== "key" && (i[p] = n[p]);
			else i = n;
			return u && function(e, t) {
				function n() {
					j || (j = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
				}
				n.isReactWarning = !0, Object.defineProperty(e, "key", {
					get: n,
					configurable: !0
				});
			}(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), function(e, t, n, r, i, a) {
				var s = n.ref;
				return e = {
					$$typeof: d,
					type: e,
					key: t,
					props: n,
					_owner: r
				}, (s === void 0 ? null : s) === null ? Object.defineProperty(e, "ref", {
					enumerable: !1,
					value: null
				}) : Object.defineProperty(e, "ref", {
					enumerable: !1,
					get: o
				}), e._store = {}, Object.defineProperty(e._store, "validated", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: 0
				}), Object.defineProperty(e, "_debugInfo", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: null
				}), Object.defineProperty(e, "_debugStack", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: i
				}), Object.defineProperty(e, "_debugTask", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: a
				}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
			}(e, u, i, function() {
				var e = E.A;
				return e === null ? null : e.getOwner();
			}(), s, l);
		}
		function c(e) {
			l(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === S && (e._payload.status === "fulfilled" ? l(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function l(e) {
			return typeof e == "object" && !!e && e.$$typeof === d;
		}
		var u = D(), d = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), _ = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), b = Symbol.for("react.suspense_list"), x = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), C = Symbol.for("react.activity"), w = Symbol.for("react.view_transition"), T = Symbol.for("react.client.reference"), E = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = Object.prototype.hasOwnProperty, k = Array.isArray, A = console.createTask ? console.createTask : function() {
			return null;
		};
		u = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var j, M = {}, N = u.react_stack_bottom_frame.bind(u, a)(), P = A(i(a)), F = {};
		e.Fragment = p, e.jsx = function(e, t, n) {
			var r = 1e4 > E.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = N;
			return s(e, t, n, !1, o, r ? A(i(e)) : P);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > E.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = N;
			return s(e, t, n, !0, o, r ? A(i(e)) : P);
		};
	})();
})), 
// node_modules/react/jsx-runtime.js
k = /* @__PURE__ */ t(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? E() : O();
})), 
// src/js/Alert.jsx
A = /* @__PURE__ */ n(r(), 1), j = k();
function M({ className: e = "", children: t, type: n = null, ...r }) {
	if (!t) return null;
	let i = "formosa-alert";
	return n && (i += ` formosa-alert--${n}`), e && (i += ` ${e}`), /* @__PURE__ */ j.jsx("div", {
		"aria-live": "polite",
		className: i,
		role: "alert",
		...r,
		children: t
	});
}
M.propTypes = {
	children: A.default.node.isRequired,
	className: A.default.string,
	type: A.default.string
};
// src/js/Helpers/JsonApiDeserialize.js
var N = (e, t, n, r) => {
	if (r && t === r.id && n === r.type) {
		let e = {
			id: r.id,
			type: r.type
		};
		return Object.hasOwn(r, "attributes") && (e.attributes = r.attributes), Object.hasOwn(r, "meta") && (e.meta = r.meta), e;
	}
	return e.find((e) => e.id === t && e.type === n);
}, P = (e, t = [], n = [], r = null) => {
	if (!e) return e;
	let i = {
		id: e.id,
		type: e.type,
		...e.attributes
	};
	if (Object.hasOwn(e, "relationships")) {
		let a;
		Object.keys(e.relationships).forEach((o) => {
			i[o] = e.relationships[o].data, Array.isArray(i[o]) ? i[o].forEach((e, s) => {
				a = N(n, e.id, e.type, r), (a ||= N(t, e.id, e.type, r)) && (i[o][s] = P(a, t, n, r));
			}) : i[o] !== null && (a = N(n, i[o].id, i[o].type, r), a ||= N(t, i[o].id, i[o].type, r)) && (i[o] = P(a, t, n, r));
		});
	}
	return Object.hasOwn(e, "meta") && (i.meta = e.meta), i;
}, F = (e) => {
	if (Array.isArray(e.data)) {
		let t = [];
		return e.data.forEach((n) => {
			t.push(P(n, e.data, e.included, null));
		}), Object.hasOwn(e, "meta") ? {
			data: t,
			meta: e.meta
		} : t;
	}
	return P(e.data, [], e.included, e.data);
}, 
// src/js/Helpers/Config.js
I = class {
	static init(e = {}) {
		window.FORMOSA_CONFIG = { apiPrefix: e.apiPrefix || "" };
	}
	static get(e) {
		return e ? window.FORMOSA_CONFIG[e] : window.FORMOSA_CONFIG;
	}
	static set(e, t) {
		window.FORMOSA_CONFIG[e] = t;
	}
}, 
// node_modules/react-promise-tracker/lib/tinyEmmiter.js
L = /* @__PURE__ */ t(((e) => {
	function t(e, t) {
		(t == null || t > e.length) && (t = e.length);
		for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
		return r;
	}
	Object.defineProperty(e, "__esModule", { value: !0 }), e.Emitter = void 0, e.Emitter = /*#__PURE__*/ function() {
		function e() {
			if (!(this instanceof e)) throw TypeError("Cannot call a class as a function");
		}
		return function(e, t, n) {
			return t && function(e, t) {
				for (var n = 0; n < t.length; n++) {
					var r = t[n];
					r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
				}
			}(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
		}(e, [
			{
				key: "emit",
				value: function(e) {
					if (!e) return this;
					var n = [...arguments].slice(1), r = function(e, n) {
						var r = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
						if (!r) {
							if (Array.isArray(e) || (r = function(e, n) {
								if (e) {
									if (typeof e == "string") return t(e, n);
									var r = Object.prototype.toString.call(e).slice(8, -1);
									if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
									if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return t(e, n);
								}
							}(e))) {
								r && (e = r);
								var i = 0, a = function() {};
								return {
									s: a,
									n: function() {
										return i >= e.length ? { done: !0 } : {
											done: !1,
											value: e[i++]
										};
									},
									e: function(e) {
										throw e;
									},
									f: a
								};
							}
							throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
						}
						var o = !0, s = !1, c;
						return {
							s: function() {
								r = r.call(e);
							},
							n: function() {
								var e = r.next();
								return o = e.done, e;
							},
							e: function(e) {
								s = !0, c = e;
							},
							f: function() {
								try {
									!o && r.return != null && r.return();
								} finally {
									if (s) throw c;
								}
							}
						};
					}(this._e(e)), i;
					try {
						for (r.s(); !(i = r.n()).done;) {
							var a = i.value;
							a.apply(a.ctx, [].concat(n)), a.off_event == 1 && this.off(e, a);
						}
					} catch (e) {
						r.e(e);
					} finally {
						r.f();
					}
					return this;
				}
			},
			{
				key: "on",
				value: function(e, t, n) {
					return e && (t.ctx = n, this._e(e).push(t)), this;
				}
			},
			{
				key: "once",
				value: function(e, t, n) {
					return e ? (t.ctx = n, t.off_event = !0, this.on(e, t)) : this;
				}
			},
			{
				key: "off",
				value: function(e, t) {
					if (!e || !this[e]) return this;
					var n = this._e(e);
					return t ? this[e] = n.filter(function(e) {
						return e != t;
					}) : delete this[e], this;
				}
			},
			{
				key: "_e",
				value: function(e) {
					return this[e] || (this[e] = []);
				}
			}
		]), e;
	}();
})), 
// node_modules/react-promise-tracker/lib/constants.js
ee = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.defaultArea = void 0, e.defaultArea = "default-area";
})), 
// node_modules/react-promise-tracker/lib/trackPromise.js
R = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.trackPromise = e.promiseCounterUpdateEventId = e.manuallyResetPromiseCounter = e.manuallyIncrementPromiseCounter = e.manuallyDecrementPromiseCounter = e.getCounter = e.emitter = void 0;
	var t = L(), n = ee(), r = new t.Emitter();
	e.emitter = r;
	var i = "promise-counter-update";
	e.promiseCounterUpdateEventId = i;
	var a = function(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}({}, n.defaultArea, 0);
	e.getCounter = function(e) {
		return a[e];
	}, e.trackPromise = function(e, t) {
		t ||= n.defaultArea, o(t);
		var r = function() {
			return l(t);
		};
		return e.then(r, r), e;
	};
	var o = function(e) {
		s(e);
		var t = c(e);
		r.emit(i, t, e);
	}, s = function(e) {
		a[e] ? a[e]++ : a[e] = 1;
	}, c = function(e) {
		return a[e] > 0;
	}, l = function(e) {
		a[e] > 0 && u(e);
		var t = c(e);
		r.emit(i, t, e);
	}, u = function(e) {
		a[e]--;
	};
	e.manuallyResetPromiseCounter = function(e) {
		e ||= n.defaultArea, a[e] = 0, r.emit(i, !1, e);
	}, e.manuallyDecrementPromiseCounter = function(e) {
		e ||= n.defaultArea, l(e);
	}, e.manuallyIncrementPromiseCounter = function(e) {
		e ||= n.defaultArea, o(e);
	};
})), 
// node_modules/react-promise-tracker/lib/setupConfig.js
z = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.setupConfig = e.defaultConfig = void 0;
	var t = ee();
	e.defaultConfig = {
		area: t.defaultArea,
		delay: 0
	}, e.setupConfig = function(e) {
		return {
			area: !e || !e.area ? t.defaultArea : e.area,
			delay: !e || !e.delay ? 0 : e.delay
		};
	};
})), 
// node_modules/react-promise-tracker/lib/trackerHoc.js
B = /* @__PURE__ */ t(((e) => {
	function t(e) {
		"@babel/helpers - typeof";
		return t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
			return typeof e;
		} : function(e) {
			return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
		}, t(e);
	}
	Object.defineProperty(e, "__esModule", { value: !0 }), e.promiseTrackerHoc = void 0;
	var n = function(e, n) {
		if (e && e.__esModule) return e;
		if (e === null || t(e) !== "object" && typeof e != "function") return { default: e };
		var r = a(n);
		if (r && r.has(e)) return r.get(e);
		var i = {}, o = Object.defineProperty && Object.getOwnPropertyDescriptor;
		for (var s in e) if (s !== "default" && Object.prototype.hasOwnProperty.call(e, s)) {
			var c = o ? Object.getOwnPropertyDescriptor(e, s) : null;
			c && (c.get || c.set) ? Object.defineProperty(i, s, c) : i[s] = e[s];
		}
		return i.default = e, r && r.set(e, i), i;
	}(D()), r = R(), i = z();
	function a(e) {
		if (typeof WeakMap != "function") return null;
		var t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
		return (a = function(e) {
			return e ? n : t;
		})(e);
	}
	function o() {
		return (o = Object.assign ? Object.assign.bind() : function(e) {
			for (var t = 1; t < arguments.length; t++) {
				var n = arguments[t];
				for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
			}
			return e;
		}).apply(this, arguments);
	}
	function s(e, t) {
		return s = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
			return e.__proto__ = t, e;
		}, s(e, t);
	}
	function c(e) {
		if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return e;
	}
	function l(e) {
		return l = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
			return e.__proto__ || Object.getPrototypeOf(e);
		}, l(e);
	}
	e.promiseTrackerHoc = function(e) {
		return /*#__PURE__*/ function(a) {
			if (typeof a != "function" && a !== null) throw TypeError("Super expression must either be null or a function");
			d.prototype = Object.create(a && a.prototype, { constructor: {
				value: d,
				writable: !0,
				configurable: !0
			} }), Object.defineProperty(d, "prototype", { writable: !1 }), a && s(d, a);
			var u = function(e) {
				var n = function() {
					if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
					if (typeof Proxy == "function") return !0;
					try {
						return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0;
					} catch {
						return !1;
					}
				}();
				return function() {
					var r = l(e), i;
					if (n) {
						var a = l(this).constructor;
						i = Reflect.construct(r, arguments, a);
					} else i = r.apply(this, arguments);
					return function(e, n) {
						if (n && (t(n) === "object" || typeof n == "function")) return n;
						if (n !== void 0) throw TypeError("Derived constructors may only return object or undefined");
						return c(e);
					}(this, i);
				};
			}(d);
			function d(e) {
				var t;
				return function(e, t) {
					if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
				}(this, d), t = u.call(this, e), t.state = {
					promiseInProgress: !1,
					internalPromiseInProgress: !1,
					config: (0, i.setupConfig)(e.config)
				}, t.notifyPromiseInProgress = t.notifyPromiseInProgress.bind(c(t)), t.updateProgress = t.updateProgress.bind(c(t)), t.subscribeToCounterUpdate = t.subscribeToCounterUpdate.bind(c(t)), t;
			}
			return function(e, t, n) {
				return t && function(e, t) {
					for (var n = 0; n < t.length; n++) {
						var r = t[n];
						r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
					}
				}(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
			}(d, [
				{
					key: "notifyPromiseInProgress",
					value: function() {
						var e = this;
						this.state.config.delay === 0 ? this.setState({ promiseInProgress: !0 }) : setTimeout(function() {
							var t = (0, r.getCounter)(e.state.config.area) > 0;
							e.setState({ promiseInProgress: t });
						}, this.state.config.delay);
					}
				},
				{
					key: "updateProgress",
					value: function(e, t) {
						this.setState({ internalPromiseInProgress: e }, t), e ? this.notifyPromiseInProgress() : this.setState({ promiseInProgress: !1 });
					}
				},
				{
					key: "subscribeToCounterUpdate",
					value: function() {
						var e = this;
						r.emitter.on(r.promiseCounterUpdateEventId, function(t, n) {
							e.state.config.area === n && e.updateProgress(t);
						});
					}
				},
				{
					key: "componentDidMount",
					value: function() {
						this.updateProgress((0, r.getCounter)(this.state.config.area) > 0, this.subscribeToCounterUpdate);
					}
				},
				{
					key: "componentWillUnmount",
					value: function() {
						r.emitter.off(r.promiseCounterUpdateEventId);
					}
				},
				{
					key: "render",
					value: function() {
						return /*#__PURE__*/ n.default.createElement(e, o({}, this.props, {
							config: this.state.config,
							promiseInProgress: this.state.promiseInProgress
						}));
					}
				}
			]), d;
		}(n.Component);
	};
})), 
// node_modules/react-promise-tracker/lib/trackerHook.js
te = /* @__PURE__ */ t(((e) => {
	var t;
	Object.defineProperty(e, "__esModule", { value: !0 }), e.usePromiseTracker = void 0;
	var n = (t = D()) && t.__esModule ? t : { default: t }, r = R(), i = z();
	function a(e, t) {
		return function(e) {
			if (Array.isArray(e)) return e;
		}(e) || function(e, t) {
			var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
			if (n != null) {
				var r = [], i = !0, a = !1, o, s;
				try {
					for (n = n.call(e); !(i = (o = n.next()).done) && (r.push(o.value), !(t && r.length === t)); i = !0);
				} catch (e) {
					a = !0, s = e;
				} finally {
					try {
						!i && n.return != null && n.return();
					} finally {
						if (a) throw s;
					}
				}
				return r;
			}
		}(e, t) || function(e, t) {
			if (e) {
				if (typeof e == "string") return o(e, t);
				var n = Object.prototype.toString.call(e).slice(8, -1);
				if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
				if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return o(e, t);
			}
		}(e, t) || function() {
			throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
		}();
	}
	function o(e, t) {
		(t == null || t > e.length) && (t = e.length);
		for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
		return r;
	}
	e.usePromiseTracker = function() {
		var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : i.defaultConfig, t = n.default.useRef(!1);
		n.default.useEffect(function() {
			return t.current = !0, function() {
				return t.current = !1;
			};
		}, []);
		var o = a(n.default.useState((0, i.setupConfig)(e)), 1)[0];
		n.default.useEffect(function() {
			t.current && o && o.area && (0, r.getCounter)(o.area) > 0 && (l(!0), f(!0));
		}, [o]);
		var s = a(n.default.useState(!1), 2), c = s[0], l = s[1], u = a(n.default.useState(!1), 2), d = u[0], f = u[1], p = n.default.useRef(c), m = function() {
			!o || !o.delay || o.delay === 0 ? f(!0) : setTimeout(function() {
				t.current && p.current && f(!0);
			}, o.delay);
		}, h = function(e, n) {
			t.current && o.area === n && (l(e), p.current = e, e ? m() : f(!1));
		};
		return n.default.useEffect(function() {
			return p.current = c, r.emitter.on(r.promiseCounterUpdateEventId, h), function() {
				return r.emitter.off(r.promiseCounterUpdateEventId, h);
			};
		}, []), { promiseInProgress: d };
	};
})), 
// src/js/Helpers/Api.js
ne = (/* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), Object.defineProperty(e, "manuallyDecrementPromiseCounter", {
		enumerable: !0,
		get: function() {
			return t.manuallyDecrementPromiseCounter;
		}
	}), Object.defineProperty(e, "manuallyIncrementPromiseCounter", {
		enumerable: !0,
		get: function() {
			return t.manuallyIncrementPromiseCounter;
		}
	}), Object.defineProperty(e, "manuallyResetPromiseCounter", {
		enumerable: !0,
		get: function() {
			return t.manuallyResetPromiseCounter;
		}
	}), Object.defineProperty(e, "promiseTrackerHoc", {
		enumerable: !0,
		get: function() {
			return n.promiseTrackerHoc;
		}
	}), Object.defineProperty(e, "trackPromise", {
		enumerable: !0,
		get: function() {
			return t.trackPromise;
		}
	}), Object.defineProperty(e, "usePromiseTracker", {
		enumerable: !0,
		get: function() {
			return r.usePromiseTracker;
		}
	});
	var t = R(), n = B(), r = te();
})))(), re = class e {
	static instance() {
		let t = {};
		return (n, r) => (Object.hasOwn(t, n) || (t[n] = e.get(n, r)), t[n]);
	}
	static get(t, n = !0) {
		return e.request("GET", t, null, n);
	}
	static delete(t, n = !0) {
		return e.request("DELETE", t, null, n);
	}
	static post(t, n, r = !0) {
		return e.request("POST", t, n, r);
	}
	static put(t, n, r = !0) {
		return e.request("PUT", t, n, r);
	}
	static request(t, n, r = null, i = !0) {
		let a = {
			method: t,
			headers: {
				Accept: "application/json",
				"X-Requested-With": "XMLHttpRequest"
			}
		};
		typeof r == "string" && (a.headers["Content-Type"] = "application/json"), e.getToken() && (a.headers.Authorization = `Bearer ${e.getToken()}`), r && (a.body = r);
		let o = I.get("apiPrefix"), s = n;
		o && !n.startsWith("http") && (s = `${o.replace(/\/$/, "")}/${n.replace(/^\//, "")}`);
		let c = new CustomEvent("formosaApiRequest", {
			cancelable: !0,
			detail: {
				url: s,
				options: a
			}
		});
		if (!document.dispatchEvent(c)) return Promise.resolve();
		let l = fetch(s, a).then((e) => e.ok ? e.status === 204 ? {} : e.json() : e.json().catch((e) => {
			throw e instanceof SyntaxError ? {
				errors: [{
					title: "Unable to connect to the server. Please try again later.",
					status: "500",
					detail: "The server returned invalid JSON."
				}],
				status: 500
			} : e;
		}).then((t) => {
			throw t.status = e.status, t;
		})).then((e) => Object.hasOwn(e, "data") ? F(e) : e);
		return i ? (0, ne.trackPromise)(l) : l;
	}
	static getToken() {
		return window.FORMOSA_TOKEN;
	}
	static setToken(e) {
		window.FORMOSA_TOKEN = e;
	}
	static deserialize(e) {
		return Object.hasOwn(e, "data") ? F(e) : e;
	}
}, 
// src/svg/check.svg?react
V = (e) => /* @__PURE__ */ j.jsx("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 8 8",
	...e,
	children: /* @__PURE__ */ j.jsx("path", { d: "M6.41 1l-.69.72L2.94 4.5l-.81-.78L1.41 3 0 4.41l.72.72 1.5 1.5.69.72.72-.72 3.5-3.5.72-.72L6.41 1z" })
}), 
// src/js/FormContext.jsx
H = e.createContext({
	alertClass: "",
	alertText: "",
	errors: {},
	files: {},
	originalRow: {},
	row: {},
	response: null,
	setRow: null,
	toastClass: "",
	toastText: "",
	uuid: null
});
// src/js/Error.jsx
function ie({ id: e = null, name: t = "" }) {
	let { formState: n } = h(H), r = n && Object.hasOwn(n.errors, t), i = {};
	return t && (i["data-name"] = t), (e || t) && (i.id = `${e || t}-error`), /* @__PURE__ */ j.jsx("div", {
		className: "formosa-field__error",
		...i,
		children: r ? n.errors[t].map((e) => /* @__PURE__ */ j.jsx("div", { children: e }, e)) : null
	});
}
ie.propTypes = {
	id: A.default.string,
	name: A.default.string
};
// node_modules/get-value/dist/index.mjs
var ae = Object.defineProperty, U = (e, t) => ae(e, "name", {
	value: t,
	configurable: !0
}), oe = /* @__PURE__ */ U((e) => typeof e == "object" && !!e, "isObject"), se = /* @__PURE__ */ U((e, t, n) => typeof n.join == "function" ? n.join(e) : e[0] + t + e[1], "join"), ce = /* @__PURE__ */ U((e, t, n) => typeof n.split == "function" ? n.split(e) : e.split(t), "split"), le = /* @__PURE__ */ U((e, t = {}, n) => typeof n?.isValid != "function" || n.isValid(e, t), "isValid"), ue = /* @__PURE__ */ U((e) => oe(e) || typeof e == "function", "isValidObject"), W = /* @__PURE__ */ U((e, t, n = {}) => {
	if (oe(n) || (n = { default: n }), !ue(e)) return n.default === void 0 ? e : n.default;
	typeof t == "number" && (t = String(t));
	let r = Array.isArray(t), i = typeof t == "string", a = n.separator || ".", o = n.joinChar || (typeof a == "string" ? a : ".");
	if (!i && !r) return e;
	let s = e[t];
	if (s === void 0 && typeof e.get == "function" && (s = e.get(t)), s !== void 0) return le(t, e, n) ? s : n.default;
	let c = r ? t : ce(t, a, n), l = c.length, u = 0;
	do {
		let t = c[u];
		for (typeof t != "string" && (t = String(t)); t && t.slice(-1) === "\\";) t = se([t.slice(0, -1), c[++u] || ""], o, n);
		if ((s = e[t]) === void 0 && typeof e.get == "function" && (s = e.get(t)), s !== void 0) {
			if (!le(t, e, n)) return n.default;
			e = s;
		} else {
			let r = !1, i = u + 1;
			for (; i < l;) if (t = se([t, c[i++]], o, n), (s = e[t]) === void 0 && typeof e.get == "function" && (s = e.get(t)), r = s !== void 0) {
				if (!le(t, e, n)) return n.default;
				e = s, u = i - 1;
				break;
			}
			if (!r) return n.default;
		}
	} while (++u < l && ue(e));
	return u === l ? e : n.default;
}, "getValue"), 
// src/js/Helpers/Options.js
G = (e, t, n = null) => {
	if (!e) return [];
	let r = [];
	return Array.isArray(e) ? e.forEach((e) => {
		typeof e == "string" ? r.push({
			label: e,
			value: e
		}) : r.push({
			...e,
			label: typeof t == "function" ? t(e) : W(e, t),
			value: typeof n == "function" ? n(e) : W(e, n)
		});
	}) : Object.keys(e).forEach((i) => {
		let a = e[i];
		typeof i == "string" ? r.push({
			label: a,
			value: i
		}) : r.push({
			...a,
			label: typeof t == "function" ? t(a) : W(a, t),
			value: typeof n == "function" ? n(a) : W(a, n)
		});
	}), r;
}, de = (e) => e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ & /g, "-and-").replace(/<[^>]+>/g, "").replace(/['’.]/g, "").replace(/[^a-z0-9-]+/g, "-").replace(/^-+/, "").replace(/-+$/, "").replace(/--+/g, "-"), et = (e, t, n) => {
	n = n.toLowerCase();
	let r = n.replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&");
	return e = e.filter((e) => (W(e, t).toString().toLowerCase() || "").match(RegExp(`(^|[^a-z])${r}`))), n = de(n), e = e.sort((e, r) => {
		let i = de(W(e, t).toString()), a = de(W(r, t).toString()), o = i.indexOf(n) === 0, s = a.indexOf(n) === 0;
		return o && s || !o && !s ? i.localeCompare(a) : o && !s ? -1 : 1;
	});
}, 
// src/svg/x.svg?react
tt = (e) => /* @__PURE__ */ j.jsx("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 8 8",
	...e,
	children: /* @__PURE__ */ j.jsx("path", { d: "M1.41 0L0 1.41l.72.72L2.5 3.94.72 5.72 0 6.41l1.41 1.44.72-.72 1.81-1.81 1.78 1.81.69.72 1.44-1.44-.72-.69-1.81-1.78 1.81-1.81.72-.72L6.41 0l-.69.72L3.94 2.5 2.13.72 1.41 0z" })
});
// src/js/Input/Autocomplete.jsx
function K({ afterAdd: e = null, afterChange: t = null, clearable: n = !0, clearButtonAttributes: r = null, clearButtonClassName: i = "", clearIconAttributes: s = null, clearIconHeight: c = 12, clearIconWidth: l = 12, clearText: u = "Clear", disabled: d = !1, id: f = "", inputAttributes: p = null, inputClassName: m = "", labelFn: g = null, labelKey: _ = "name", loadingText: v = "Loading...", max: y = null, name: b = "", optionButtonAttributes: x = null, optionButtonClassName: S = "", optionLabelFn: C = null, optionListAttributes: w = null, optionListClassName: E = "", optionListItemAttributes: D = null, optionListItemClassName: O = "", options: k = null, placeholder: A = "Search", readOnly: M = !1, removeButtonAttributes: N = null, removeButtonClassName: P = "", removeIconAttributes: F = null, removeIconHeight: I = 12, removeIconWidth: L = 12, removeText: ee = "Remove", setValue: R = null, showLoading: z = !1, url: B = null, value: te = null, valueKey: ne = null, valueListItemAttributes: V = null, wrapperAttributes: ie = null, wrapperClassName: ae = "", ...U }) {
	let { formState: oe, setValues: se } = h(H), ce = a(null), le = a(null), ue = a(null), de = a(null), [K, nt] = o(""), [rt, it] = o(!1), [q, J] = o(0), [at, ot] = o(k ? G(k, _, ne) : []), [st, ct] = o(z || !!B), [lt, ut] = o(""), dt = re.instance();
	if (T(() => {
		B && dt(B, !1).catch((e) => {
			Object.hasOwn(e, "errors") && (ut(e.errors.map((e) => e.title).join(" ")), ct(!1));
		}).then((e) => {
			e && (ot(G(e, _, ne)), ct(!1));
		});
	}, [B]), T(() => {
		ot(k ? G(k, _, ne) : []);
	}, [k]), T(() => {
		ct(z);
	}, [z]), st) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-spinner",
		role: "status",
		children: v
	});
	if (lt) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-field__error",
		children: lt
	});
	let Y = null;
	if (R === null) {
		if (oe === void 0) throw Error("<Autocomplete> component must be inside a <Form> component.");
		Y = W(oe.row, b);
	} else Y = te;
	Y == null || Y === "" ? Y = null : y === 1 && !Array.isArray(Y) && (Y = [Y]);
	let en = Y ? Y.length : 0, X = [];
	K && (X = et(at, "label", K), X = X.filter((e) => !((e) => Y ? Y.findIndex((t) => typeof t == "object" ? JSON.stringify(t) === JSON.stringify(e.value) : t === e.value) > -1 : !1)(e)));
	let tn = () => {
		le.current && le.current.focus();
	}, Z = (n) => {
		let r;
		r = y === 1 ? n : Y ? [...Y, n] : [n];
		let i = { target: ue.current };
		R ? R(r, i) : se(i, b, r, t), it(!1), nt(""), tn(), e && e();
	}, nn = (e) => {
		let n = [];
		if (Y && (n = [...Y]), y === 1) n = "";
		else {
			let t = n.indexOf(e);
			t > -1 && n.splice(t, 1);
		}
		let r = { target: ue.current };
		R ? R(n, r) : se(r, b, n, t), tn();
	}, rn = (e) => {
		nt(e.target.value);
	}, an = () => {
		J(0), it(K.length > 0);
	}, Q = (e) => {
		let t = e.target.value;
		e.key === "Enter" && t && X.length > 0 ? e.preventDefault() : e.key === "Backspace" && !K && en > 0 && nn(Y[en - 1]);
	}, on = (e) => {
		let t = e.target.value;
		e.key === "Enter" && t && X.length > 0 ? (e.preventDefault(), Z(X[q].value)) : e.key === "ArrowDown" ? q >= X.length - 1 ? J(0) : J(q + 1) : e.key === "ArrowUp" ? J(q > 0 ? q - 1 : X.length - 1) : e.key === "Escape" ? it(!1) : (J(0), it(t.length > 0));
	}, sn = (e) => {
		let t = e.target.getAttribute("data-value");
		e.target.getAttribute("data-json") === "true" && (t = JSON.parse(t)), Z(t);
	}, cn = (e) => {
		let t = e.target;
		for (; t && t.tagName.toUpperCase() !== "BUTTON";) t = t.parentNode;
		nn(Y[t.getAttribute("data-index")]);
	}, ln = () => {
		let e = [], n = { target: ue.current };
		R ? R(e, n) : se(n, b, e, t), nt(""), tn();
	}, un = n && y !== 1 && en > 0 && !d && !M, dn = ["formosa-autocomplete"];
	un && dn.push("formosa-autocomplete--clearable"), dn = dn.join(" ");
	let er = !d && !M && (y === null || en < y), tr = {};
	return (f || b) && (tr.id = `${f || b}-wrapper`), /* @__PURE__ */ j.jsxs("div", {
		className: `${dn} ${ae}`.trim(),
		"data-value": JSON.stringify(y === 1 && en > 0 ? Y[0] : Y),
		...tr,
		...ie,
		children: [
			/* @__PURE__ */ j.jsxs("ul", {
				className: "formosa-autocomplete__values",
				children: [Y ? Y.map((e, t) => {
					let n = e, r = !1;
					typeof n == "object" && (n = JSON.stringify(n), r = !0);
					let i = at.find((e) => r ? JSON.stringify(e.value) === n : e.value === n), a = "";
					g ? a = g(i || e) : i && Object.hasOwn(i, "label") && (a = i.label);
					let o = {};
					typeof V == "function" ? o = V(i) : V && typeof V == "object" && (o = V);
					let s = {};
					typeof N == "function" ? s = N(i) : N && typeof N == "object" && (s = N);
					let c = {};
					return typeof F == "function" ? c = F(i) : F && typeof F == "object" && (c = F), /* @__PURE__ */ j.jsxs("li", {
						className: "formosa-autocomplete__value formosa-autocomplete__value--item",
						...o,
						children: [a, !d && !M && /* @__PURE__ */ j.jsxs("button", {
							className: `formosa-autocomplete__value__remove ${P}`.trim(),
							"data-index": t,
							onClick: cn,
							ref: de,
							type: "button",
							...s,
							children: [/* @__PURE__ */ j.jsx(tt, {
								"aria-hidden": "true",
								height: I,
								width: L,
								...c
							}), ee]
						})]
					}, n);
				}) : null, er ? /* @__PURE__ */ j.jsx("li", {
					className: "formosa-autocomplete__value formosa-autocomplete__value--input",
					children: /* @__PURE__ */ j.jsx("input", {
						...p,
						autoComplete: "off",
						className: `formosa-field__input formosa-autocomplete__input ${m}`.trim(),
						id: f || b,
						onChange: rn,
						onFocus: an,
						onKeyDown: Q,
						onKeyUp: on,
						placeholder: A,
						ref: le,
						type: "text",
						value: K
					})
				}) : null]
			}),
			rt && X.length > 0 ? /* @__PURE__ */ j.jsx("ul", {
				className: `formosa-autocomplete__options ${E}`.trim(),
				...w,
				children: X.map((e, t) => {
					let n = ["formosa-autocomplete__option"];
					q === t && n.push("formosa-autocomplete__option--highlighted"), n = n.join(" ");
					let r = e.value, i = !1;
					typeof r == "object" && (i = !0, r = JSON.stringify(r));
					let a = "";
					C ? a = C(e) : e && Object.hasOwn(e, "label") && (a = e.label);
					let o = {};
					typeof D == "function" ? o = D(e) : D && typeof D == "object" && (o = D);
					let s = {};
					return typeof x == "function" ? s = x(e) : x && typeof x == "object" && (s = x), /* @__PURE__ */ j.jsx("li", {
						className: `${n} ${O}`.trim(),
						...o,
						children: /* @__PURE__ */ j.jsx("button", {
							className: `formosa-autocomplete__option__button ${S}`.trim(),
							"data-json": i,
							"data-value": r,
							onClick: sn,
							type: "button",
							...s,
							children: a
						})
					}, r);
				})
			}) : null,
			un ? /* @__PURE__ */ j.jsx("div", { children: /* @__PURE__ */ j.jsxs("button", {
				className: `formosa-autocomplete__clear ${i}`.trim(),
				onClick: ln,
				ref: ce,
				type: "button",
				...r,
				children: [/* @__PURE__ */ j.jsx(tt, {
					"aria-hidden": "true",
					height: c,
					width: l,
					...s
				}), u]
			}) }) : null,
			/* @__PURE__ */ j.jsx("input", {
				...U,
				name: b,
				ref: ue,
				type: "hidden",
				value: K
			})
		]
	});
}
// src/js/Input/Checkbox.jsx
function nt({ afterChange: e = null, className: t = "", iconAttributes: n = null, iconClassName: r = "", iconHeight: i = 16, iconWidth: a = 16, id: o = null, name: s = "", setValue: c = null, value: l = null, ...u }) {
	let { formState: d, setValues: f } = h(H), p;
	if (c === null) {
		if (d === void 0) throw Error("<Checkbox> component must be inside a <Form> component.");
		p = !!W(d.row, s);
	} else p = l;
	let m = (t) => {
		let n = t.target.checked;
		c ? c(n, t) : f(t, s, n, e);
	}, g = {};
	return (o || s) && (g.id = o || s), s && (g.name = s), /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("input", {
		checked: p,
		className: `formosa-field__input formosa-field__input--checkbox ${t}`.trim(),
		onChange: m,
		type: "checkbox",
		...g,
		...u
	}), /* @__PURE__ */ j.jsx(V, {
		"aria-hidden": "true",
		className: `formosa-icon--check ${r}`.trim(),
		height: i,
		width: a,
		...n
	})] });
}
// src/js/Input/CheckboxList.jsx
function rt({ afterChange: e = null, className: t = "", disabled: n = !1, fieldsetAttributes: r = null, fieldsetClassName: i = "", iconAttributes: a = null, iconClassName: s = "", iconHeight: c = 16, iconWidth: l = 16, inputAttributes: u = null, itemAttributes: d = null, itemClassName: f = "", itemLabelAttributes: p = null, itemLabelClassName: m = "", itemSpanAttributes: g = null, itemSpanClassName: _ = "", labelKey: v = "name", legend: y = "", loadingText: b = "Loading...", name: x = "", options: S = null, readOnly: C = !1, setValue: w = null, showLoading: E = !1, url: D = null, value: O = null, valueKey: k = null, ...A }) {
	let { formState: M, setValues: N } = h(H), [P, F] = o(S ? G(S, v, k) : []), [I, L] = o(E || !!D), [ee, R] = o(""), z = re.instance();
	if (T(() => {
		D && z(D, !1).catch((e) => {
			Object.hasOwn(e, "errors") && (R(e.errors.map((e) => e.title).join(" ")), L(!1));
		}).then((e) => {
			e && (F(G(e, v, k)), L(!1));
		});
	}, [D]), T(() => {
		F(S ? G(S, v, k) : []);
	}, [S]), T(() => {
		L(E);
	}, [E]), I) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-spinner",
		role: "status",
		children: b
	});
	if (ee) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-field__error",
		children: ee
	});
	let B = [];
	if (w === null) {
		if (M === void 0) throw Error("<CheckboxList> component must be inside a <Form> component.");
		B = W(M.row, x);
	} else B = O;
	(B == null || B === "") && (B = []);
	let te = B.map((e) => typeof e == "object" ? JSON.stringify(e) : e), ne = (t) => {
		let n = [...B], r = t.target.value;
		if (t.target.checked) t.target.getAttribute("data-json") === "true" && (r = JSON.parse(r)), n.push(r);
		else {
			let e = te.indexOf(r);
			e > -1 && n.splice(e, 1);
		}
		w ? w(n, t) : N(t, x, n, e);
	};
	return /* @__PURE__ */ j.jsxs("fieldset", {
		className: `formosa-radio ${i}`.trim(),
		...r,
		children: [/* @__PURE__ */ j.jsx("legend", {
			className: "formosa-radio__legend",
			children: y
		}), P.map((e) => {
			let r = e.value, i = !1;
			typeof r == "object" && (i = !0, r = JSON.stringify(r));
			let o = te.includes(r), h = {};
			typeof d == "function" ? h = d(e) : d && typeof d == "object" && (h = d);
			let v = {};
			typeof p == "function" ? v = p(e) : p && typeof p == "object" && (v = p);
			let y = {};
			typeof u == "function" ? y = u(e) : u && typeof u == "object" && (y = u), i && (y["data-json"] = !0), x && (y.name = `${x}[]`);
			let b = {};
			typeof a == "function" ? b = a(e) : a && typeof a == "object" && (b = a);
			let S = {};
			return typeof g == "function" ? S = g(e) : g && typeof g == "object" && (S = g), /* @__PURE__ */ j.jsx("div", {
				className: `formosa-radio__item ${f}`.trim(),
				...h,
				children: /* @__PURE__ */ j.jsxs("label", {
					className: `formosa-radio__label${o ? " formosa-radio__label--checked" : ""} ${m}`.trim(),
					...v,
					children: [
						/* @__PURE__ */ j.jsx("input", {
							"aria-label": e.label,
							checked: o,
							className: `formosa-field__input formosa-field__input--checkbox ${t}`.trim(),
							disabled: n,
							onChange: ne,
							readOnly: C,
							value: r,
							...y,
							...A,
							type: "checkbox"
						}),
						/* @__PURE__ */ j.jsx(V, {
							"aria-hidden": "true",
							className: `formosa-icon--check ${s}`.trim(),
							height: c,
							width: l,
							...b
						}),
						/* @__PURE__ */ j.jsx("span", {
							"aria-hidden": "true",
							className: `formosa-radio__span ${_}`.trim(),
							...S,
							children: e.label
						})
					]
				})
			}, r);
		})]
	});
}
// src/js/Input/File.jsx
function it({ afterChange: e = null, buttonAttributes: t = null, buttonClassName: n = "", className: r = "", disabled: i = !1, emptyText: s = "No file selected.", id: c = "", imageAttributes: l = null, imageClassName: u = "", imageHeight: d = 100, imagePrefix: f = "", imagePreview: p = !1, inputWrapperAttributes: m = null, inputWrapperClassName: g = "", linkAttributes: _ = null, linkClassName: v = "", linkImage: y = !1, multiple: b = !1, name: x = "", readOnly: S = !1, removeText: C = "Remove", required: w = !1, setValue: E = null, value: D = null, wrapperAttributes: O = null, wrapperClassName: k = "", ...A }) {
	let { formState: M, setValues: N } = h(H), P = a(null), F = "";
	if (E === null) {
		if (M === void 0) throw Error("<File> component must be inside a <Form> component.");
		F = W(M.row, x);
	} else F = D;
	F ??= "";
	let I = b ? F.length > 0 : !!F, L = (e) => {
		if (e instanceof FileList) {
			let t = e.length, n = [], r = 0;
			for (; r < t; r += 1) n.push(e.item(r).name);
			return n.join(", ");
		}
		return Array.isArray(e) ? e.join(", ") : typeof e == "object" ? e.name : e;
	}, ee = (e) => {
		let t = [];
		if (e instanceof FileList) {
			let n = e.length, r = 0;
			for (; r < n; r += 1) t.push(URL.createObjectURL(e.item(r)));
		} else if (Array.isArray(e)) return e.map((e) => `${f}${e}`);
		else typeof e == "object" ? t.push(URL.createObjectURL(e)) : typeof e == "string" && t.push(`${f}${e}`);
		return t;
	}, [R, z] = o(L(F)), [B, te] = o(ee(F));
	T(() => {
		z(L(F)), te(ee(F));
	}, [F]);
	let ne = (t) => {
		let n = b ? t.target.files : t.target.files.item(0);
		z(L(n)), p && te(ee(n)), E ? E(n, t) : N(t, x, n, e, n);
	}, re = (t) => {
		z(""), E ? E("", t) : N(t, x, "", e, ""), P.current.focus();
	}, V = g;
	I && !i && !S && (V += " formosa-prefix");
	let ie = {};
	(c || x) && (ie.id = c || x);
	let ae = {};
	x && (ae.name = x);
	let U = {};
	return (c || x) && (U.id = `${c || x}-remove`), /* @__PURE__ */ j.jsxs(j.Fragment, { children: [I && p ? B.map((e) => {
		let t = /* @__PURE__ */ j.jsx("img", {
			alt: "",
			className: `formosa-file-image ${u}`.trim(),
			height: d,
			src: e,
			...l
		}, e);
		return y ? /* @__PURE__ */ j.jsx("a", {
			className: `formosa-file-link ${v}`.trim(),
			href: e,
			..._,
			children: t
		}, e) : t;
	}) : null, /* @__PURE__ */ j.jsxs("div", {
		className: `formosa-file-wrapper ${k}`.trim(),
		...O,
		children: [/* @__PURE__ */ j.jsxs("div", {
			className: `formosa-file-input-wrapper ${V}`.trim(),
			...m,
			children: [/* @__PURE__ */ j.jsx("div", {
				className: `formosa-file-name${R ? "" : " formosa-file-name--empty"}`,
				id: `${c || x}-name`,
				children: R || s
			}), !S && /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsx("input", {
				className: `formosa-field__input formosa-field__input--file ${r}`.trim(),
				disabled: i,
				multiple: b,
				onChange: ne,
				ref: P,
				type: "file",
				...ie,
				...A
			}), /* @__PURE__ */ j.jsx("input", {
				disabled: i,
				required: w,
				type: "hidden",
				value: F,
				...ae
			})] })]
		}), I && !i && !S ? /* @__PURE__ */ j.jsx("button", {
			className: `formosa-button formosa-button--remove-file formosa-postfix ${n}`.trim(),
			onClick: re,
			type: "button",
			...U,
			...t,
			children: C
		}) : null]
	})] });
}
// src/js/ConditionalWrapper.jsx
function q({ children: e, condition: t = !1, ...n }) {
	return t ? /* @__PURE__ */ j.jsx("div", {
		...n,
		children: e
	}) : e;
}
// src/js/Input.jsx
function J({ afterChange: e = null, className: t = "", id: n = null, name: r = "", setValue: i = null, suffix: a = "", type: o = "text", value: s = null, ...c }) {
	let { formState: l, setValues: u } = h(H), d = "";
	if (i === null) {
		if (l === void 0) throw Error("<Input> component must be inside a <Form> component.");
		o !== "file" && (d = W(l.row, r), d ??= "");
	} else d = s;
	let f = (t) => {
		let n = t.target.value;
		i ? i(n, t) : u(t, r, n, e);
	}, p = {};
	return (n || r) && (p.id = n || r), r && (p.name = r), /* @__PURE__ */ j.jsxs(q, {
		className: "formosa-suffix-container",
		condition: a,
		children: [/* @__PURE__ */ j.jsx("input", {
			className: `formosa-field__input ${t}`.trim(),
			onChange: f,
			type: o,
			value: d,
			...p,
			...c
		}), a ? /* @__PURE__ */ j.jsx("span", {
			className: "formosa-suffix",
			children: a
		}) : null]
	});
}
// src/js/Input/Password.jsx
function at({ buttonAttributes: e = null, buttonClassName: t = "", className: n = "", hideAria: r = "Hide Password", hideText: i = "Hide", showAria: a = "Show Password", showText: s = "Show", wrapperAttributes: c = null, wrapperClassName: l = "", ...u }) {
	let [d, f] = o("password"), p = () => {
		f(d === "password" ? "text" : "password");
	};
	return /* @__PURE__ */ j.jsxs("div", {
		className: `formosa-password-wrapper ${l}`.trim(),
		...c,
		children: [/* @__PURE__ */ j.jsx(J, {
			className: `formosa-field__input--password formosa-prefix ${n}`.trim(),
			spellCheck: "false",
			...u,
			type: d
		}), /* @__PURE__ */ j.jsx("button", {
			"aria-controls": u.id || u.name,
			"aria-label": d === "password" ? a : r,
			className: `formosa-button formosa-button--toggle-password formosa-postfix ${t}`.trim(),
			onClick: p,
			type: "button",
			...e,
			children: d === "password" ? s : i
		})]
	});
}
// src/js/Input/Radio.jsx
function ot({ afterChange: e = null, className: t = "", fieldsetAttributes: n = null, fieldsetClassName: r = "", inputAttributes: i = null, itemAttributes: a = null, itemClassName: s = "", itemLabelAttributes: c = null, itemLabelClassName: l = "", itemSpanAttributes: u = null, itemSpanClassName: d = "", labelKey: f = "name", legend: p = "", loadingText: m = "Loading...", name: g = "", options: _ = null, required: v = !1, setValue: y = null, showLoading: b = !1, url: x = null, value: S = null, valueKey: C = null, ...w }) {
	let { formState: E, setValues: D } = h(H), [O, k] = o(_ ? G(_, f, C) : []), [A, M] = o(b || !!x), [N, P] = o(""), F = re.instance();
	if (T(() => {
		x && F(x, !1).catch((e) => {
			Object.hasOwn(e, "errors") && (P(e.errors.map((e) => e.title).join(" ")), M(!1));
		}).then((e) => {
			e && (k(G(e, f, C)), M(!1));
		});
	}, [x]), T(() => {
		k(_ ? G(_, f, C) : []);
	}, [_]), T(() => {
		M(b);
	}, [b]), A) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-spinner",
		role: "status",
		children: m
	});
	if (N) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-field__error",
		children: N
	});
	let I;
	if (y === null) {
		if (E === void 0) throw Error("<Radio> component must be inside a <Form> component.");
		I = W(E.row, g);
	} else I = S;
	typeof (I ??= "") == "object" && (I = JSON.stringify(I));
	let L = (t) => {
		let n = t.target.value;
		t.target.getAttribute("data-json") === "true" && (n = JSON.parse(n)), y ? y(n, t) : D(t, g, n, e);
	};
	return /* @__PURE__ */ j.jsxs("fieldset", {
		className: `formosa-radio ${r}`.trim(),
		...n,
		children: [/* @__PURE__ */ j.jsx("legend", {
			className: "formosa-radio__legend",
			children: p
		}), O.map((e) => {
			let n = e.value, r = !1;
			typeof n == "object" && (r = !0, n = JSON.stringify(n));
			let o = I === n, f = {};
			typeof a == "function" ? f = a(e) : a && typeof a == "object" && (f = a);
			let p = {};
			typeof c == "function" ? p = c(e) : c && typeof c == "object" && (p = c);
			let m = {};
			typeof i == "function" ? m = i(e) : i && typeof i == "object" && (m = i), r && (m["data-json"] = !0), g && (m.name = g);
			let h = {};
			return typeof u == "function" ? h = u(e) : u && typeof u == "object" && (h = u), /* @__PURE__ */ j.jsx("div", {
				className: `formosa-radio__item ${s}`.trim(),
				...f,
				children: /* @__PURE__ */ j.jsxs("label", {
					className: `formosa-radio__label${o ? " formosa-radio__label--checked" : ""} ${l}`.trim(),
					...p,
					children: [/* @__PURE__ */ j.jsx("input", {
						"aria-label": e.label,
						checked: o,
						className: `formosa-field__input formosa-radio__input ${t}`.trim(),
						onChange: L,
						required: v,
						type: "radio",
						value: n,
						...m,
						...w
					}), /* @__PURE__ */ j.jsx("span", {
						"aria-hidden": "true",
						className: `formosa-radio__span ${d}`.trim(),
						...h,
						children: e.label
					})]
				})
			}, n);
		})]
	});
}
K.propTypes = {
	afterAdd: A.default.func,
	afterChange: A.default.func,
	clearButtonAttributes: A.default.object,
	clearButtonClassName: A.default.string,
	clearIconAttributes: A.default.object,
	clearIconHeight: A.default.number,
	clearIconWidth: A.default.number,
	clearText: A.default.string,
	clearable: A.default.bool,
	disabled: A.default.bool,
	id: A.default.string,
	inputAttributes: A.default.object,
	inputClassName: A.default.string,
	labelFn: A.default.func,
	labelKey: A.default.oneOfType([A.default.func, A.default.string]),
	loadingText: A.default.string,
	max: A.default.number,
	name: A.default.string,
	optionButtonAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	optionButtonClassName: A.default.string,
	optionLabelFn: A.default.func,
	optionListAttributes: A.default.object,
	optionListClassName: A.default.string,
	optionListItemAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	optionListItemClassName: A.default.string,
	options: A.default.oneOfType([A.default.array, A.default.object]),
	placeholder: A.default.string,
	readOnly: A.default.bool,
	removeButtonAttributes: A.default.object,
	removeButtonClassName: A.default.string,
	removeIconAttributes: A.default.object,
	removeIconHeight: A.default.number,
	removeIconWidth: A.default.number,
	removeText: A.default.string,
	setValue: A.default.func,
	showLoading: A.default.bool,
	url: A.default.string,
	value: A.default.oneOfType([
		A.default.arrayOf(A.default.number),
		A.default.arrayOf(A.default.object),
		A.default.arrayOf(A.default.string),
		A.default.number,
		A.default.object,
		A.default.string
	]),
	valueKey: A.default.oneOfType([A.default.func, A.default.string]),
	valueListItemAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	wrapperAttributes: A.default.object,
	wrapperClassName: A.default.string
}, nt.propTypes = {
	afterChange: A.default.func,
	className: A.default.string,
	iconAttributes: A.default.object,
	iconClassName: A.default.string,
	iconHeight: A.default.number,
	iconWidth: A.default.number,
	id: A.default.string,
	name: A.default.string,
	setValue: A.default.func,
	value: A.default.bool
}, rt.propTypes = {
	afterChange: A.default.func,
	className: A.default.string,
	disabled: A.default.bool,
	fieldsetAttributes: A.default.object,
	fieldsetClassName: A.default.string,
	iconAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	iconClassName: A.default.string,
	iconHeight: A.default.number,
	iconWidth: A.default.number,
	inputAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemClassName: A.default.string,
	itemLabelAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemLabelClassName: A.default.string,
	itemSpanAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemSpanClassName: A.default.string,
	labelKey: A.default.oneOfType([A.default.func, A.default.string]),
	legend: A.default.string,
	loadingText: A.default.string,
	name: A.default.string,
	options: A.default.oneOfType([A.default.array, A.default.object]),
	readOnly: A.default.bool,
	setValue: A.default.func,
	showLoading: A.default.bool,
	url: A.default.string,
	value: A.default.oneOfType([
		A.default.arrayOf(A.default.number),
		A.default.arrayOf(A.default.object),
		A.default.arrayOf(A.default.string)
	]),
	valueKey: A.default.oneOfType([A.default.func, A.default.string])
}, it.propTypes = {
	afterChange: A.default.func,
	buttonAttributes: A.default.object,
	buttonClassName: A.default.string,
	className: A.default.string,
	disabled: A.default.bool,
	emptyText: A.default.string,
	id: A.default.string,
	imageAttributes: A.default.object,
	imageClassName: A.default.string,
	imageHeight: A.default.number,
	imagePrefix: A.default.string,
	imagePreview: A.default.bool,
	inputWrapperAttributes: A.default.object,
	inputWrapperClassName: A.default.string,
	linkAttributes: A.default.object,
	linkClassName: A.default.string,
	linkImage: A.default.bool,
	multiple: A.default.bool,
	name: A.default.string,
	readOnly: A.default.bool,
	removeText: A.default.string,
	required: A.default.bool,
	setValue: A.default.func,
	value: A.default.oneOfType([
		A.default.array,
		A.default.object,
		A.default.string
	]),
	wrapperAttributes: A.default.object,
	wrapperClassName: A.default.string
}, q.propTypes = {
	children: A.default.node.isRequired,
	condition: A.default.any
}, J.propTypes = {
	afterChange: A.default.func,
	className: A.default.string,
	id: A.default.string,
	name: A.default.string,
	setValue: A.default.func,
	suffix: A.default.string,
	type: A.default.string,
	value: A.default.oneOfType([A.default.number, A.default.string])
}, at.propTypes = {
	buttonAttributes: A.default.object,
	buttonClassName: A.default.string,
	className: A.default.string,
	hideAria: A.default.string,
	hideText: A.default.string,
	showAria: A.default.string,
	showText: A.default.string,
	wrapperAttributes: A.default.object,
	wrapperClassName: A.default.string
}, ot.propTypes = {
	afterChange: A.default.func,
	className: A.default.string,
	fieldsetAttributes: A.default.object,
	fieldsetClassName: A.default.string,
	inputAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemClassName: A.default.string,
	itemLabelAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemLabelClassName: A.default.string,
	itemSpanAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	itemSpanClassName: A.default.string,
	label: A.default.string,
	labelKey: A.default.oneOfType([A.default.func, A.default.string]),
	legend: A.default.string,
	loadingText: A.default.string,
	name: A.default.string,
	options: A.default.oneOfType([A.default.array, A.default.object]),
	required: A.default.bool,
	setValue: A.default.func,
	showLoading: A.default.bool,
	url: A.default.string,
	value: A.default.oneOfType([
		A.default.number,
		A.default.object,
		A.default.string
	]),
	valueKey: A.default.oneOfType([A.default.func, A.default.string])
};
// src/svg/search.svg?react
var st = (e) => /* @__PURE__ */ j.jsx("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 8 8",
	...e,
	children: /* @__PURE__ */ j.jsx("path", { d: "M3.5 0C1.57 0 0 1.57 0 3.5S1.57 7 3.5 7c.59 0 1.17-.14 1.66-.41a1 1 0 00.13.13l1 1a1.02 1.02 0 101.44-1.44l-1-1a1 1 0 00-.16-.13c.27-.49.44-1.06.44-1.66 0-1.93-1.57-3.5-3.5-3.5zm0 1C4.89 1 6 2.11 6 3.5c0 .66-.24 1.27-.66 1.72l-.03.03a1 1 0 00-.13.13c-.44.4-1.04.63-1.69.63-1.39 0-2.5-1.11-2.5-2.5s1.11-2.5 2.5-2.5z" })
});
// src/js/Input/Search.jsx
function ct({ className: e = "", iconAttributes: t = null, iconClassName: n = "", iconHeight: r = 16, iconWidth: i = 16, wrapperAttributes: a = null, wrapperClassName: o = "", ...s }) {
	return /* @__PURE__ */ j.jsxs("div", {
		className: `formosa-search-wrapper ${o}`.trim(),
		...a,
		children: [/* @__PURE__ */ j.jsx(J, {
			className: `formosa-field__input--search ${e}`.trim(),
			...s
		}), /* @__PURE__ */ j.jsx(st, {
			"aria-hidden": "true",
			className: `formosa-icon--search ${n}`.trim(),
			height: r,
			width: i,
			...t
		})]
	});
}
ct.propTypes = {
	className: A.default.string,
	iconAttributes: A.default.object,
	iconClassName: A.default.string,
	iconHeight: A.default.number,
	iconWidth: A.default.number,
	wrapperAttributes: A.default.object,
	wrapperClassName: A.default.string
};
// src/svg/caret.svg?react
var lt = (e) => /* @__PURE__ */ j.jsx("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 8 8",
	...e,
	children: /* @__PURE__ */ j.jsx("path", { d: "M0 2l4 4 4-4H0z" })
});
// src/js/Input/Select.jsx
function ut({ afterChange: e = null, className: t = "", hideBlank: n = !1, iconAttributes: r = null, iconClassName: i = "", iconHeight: a = 16, iconWidth: s = 16, id: c = null, labelKey: l = "name", loadingText: u = "Loading...", multiple: d = !1, name: f = "", optionAttributes: p = null, options: m = null, setValue: g = null, showLoading: _ = !1, url: v = null, value: y = null, valueKey: b = null, wrapperAttributes: x = null, wrapperClassName: S = "", ...C }) {
	let { formState: w, setValues: E } = h(H), [D, O] = o(m ? G(m, l, b) : []), [k, A] = o(_ || !!v), [M, N] = o(""), P = re.instance(), F;
	if (T(() => {
		v && P(v, !1).catch((e) => {
			Object.hasOwn(e, "errors") && (N(e.errors.map((e) => e.title).join(" ")), A(!1));
		}).then((e) => {
			e && (O(G(e, l, b)), A(!1));
		});
	}, [v]), T(() => {
		O(m ? G(m, l, b) : []);
	}, [m]), T(() => {
		A(_);
	}, [_]), k) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-spinner",
		role: "status",
		children: u
	});
	if (M) return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-field__error",
		children: M
	});
	if (g === null) {
		if (w === void 0) throw Error("<Select> component must be inside a <Form> component.");
		F = W(w.row, f);
	} else F = y;
	typeof (F ??= d ? [] : "") == "object" && !d && (F = JSON.stringify(F));
	let I = (t) => {
		let n;
		d ? n = Array.from(t.target.options).filter((e) => e.selected).map((e) => e.value) : (n = t.target.value, t.target.querySelector(`[value="${n.replace(/"/g, "\\\"")}"]`).getAttribute("data-json") === "true" && (n = JSON.parse(n))), g ? g(n, t) : E(t, f, n, e);
	}, L = {};
	return (c || f) && (L.id = c || f), f && (L.name = f), d && (L.multiple = !0), /* @__PURE__ */ j.jsxs("div", {
		className: `formosa-select-wrapper ${S}`.trim(),
		...x,
		children: [/* @__PURE__ */ j.jsxs("select", {
			className: `formosa-field__input formosa-field__input--select ${t}`.trim(),
			onChange: I,
			value: F,
			...L,
			...C,
			children: [!n && !d && /* @__PURE__ */ j.jsx("option", { value: "" }), D.map((e) => {
				let t = e.value, n = !1;
				typeof t == "object" && (n = !0, t = JSON.stringify(t));
				let r = {};
				return typeof p == "function" ? r = p(e) : p && typeof p == "object" && (r = p), n && (r["data-json"] = !0), /* @__PURE__ */ j.jsx("option", {
					value: t,
					...r,
					children: e.label
				}, t);
			})]
		}), !d && /* @__PURE__ */ j.jsx(lt, {
			"aria-hidden": "true",
			className: `formosa-icon--caret ${i}`.trim(),
			height: a,
			width: s,
			...r
		})]
	});
}
// src/js/Input/Textarea.jsx
function dt({ afterChange: e = null, className: t = "", id: n = null, name: r = "", setValue: i = null, value: a = null, ...o }) {
	let { formState: s, setValues: c } = h(H), l;
	if (i === null) {
		if (s === void 0) throw Error("<Textarea> component must be inside a <Form> component.");
		l = W(s.row, r);
	} else l = a;
	l ??= "";
	let u = (t) => {
		let n = t.target.value;
		i ? i(n, t) : c(t, r, n, e);
	}, d = {};
	return (n || r) && (d.id = n || r), r && (d.name = r), /* @__PURE__ */ j.jsx("textarea", {
		className: `formosa-field__input formosa-field__input--textarea ${t}`.trim(),
		onChange: u,
		value: l,
		...d,
		...o
	});
}
ut.propTypes = {
	afterChange: A.default.func,
	className: A.default.string,
	hideBlank: A.default.bool,
	iconAttributes: A.default.object,
	iconClassName: A.default.string,
	iconHeight: A.default.number,
	iconWidth: A.default.number,
	id: A.default.string,
	labelKey: A.default.oneOfType([A.default.func, A.default.string]),
	loadingText: A.default.string,
	multiple: A.default.bool,
	name: A.default.string,
	optionAttributes: A.default.oneOfType([A.default.func, A.default.object]),
	options: A.default.oneOfType([A.default.array, A.default.object]),
	setValue: A.default.func,
	showLoading: A.default.bool,
	url: A.default.string,
	value: A.default.oneOfType([
		A.default.number,
		A.default.object,
		A.default.string
	]),
	valueKey: A.default.oneOfType([A.default.func, A.default.string]),
	wrapperAttributes: A.default.object,
	wrapperClassName: A.default.string
}, dt.propTypes = {
	afterChange: A.default.func,
	className: A.default.string,
	id: A.default.string,
	name: A.default.string,
	setValue: A.default.func,
	value: A.default.string
};
// src/js/FieldInput.jsx
var Y = (e, t) => t || (e === "select" ? ut : e === "textarea" ? dt : e === "radio" ? ot : e === "checkbox" ? nt : e === "password" ? at : e === "search" ? ct : e === "autocomplete" ? K : e === "file" ? it : e === "checkbox-list" ? rt : J);
// src/js/ExportableInput.jsx
function en({ component: e = null, type: t = "text", ...n }) {
	let r = Y(t, e);
	return /* @__PURE__ */ j.jsx(r, {
		type: t,
		...n
	});
}
// src/js/Label.jsx
function X({ className: e = "", htmlFor: t = "", label: n = "", note: r = "", required: i = !1, type: a = "", ...o }) {
	let s = "formosa-label";
	i && (s += " formosa-label--required");
	let c = "formosa-label-wrapper";
	a === "checkbox" && (c += " formosa-label-wrapper--checkbox");
	let l = ["radio", "checkbox-list"].includes(a), u = {};
	return t && !l && (u.htmlFor = t), l && (u["aria-hidden"] = !0), /* @__PURE__ */ j.jsxs("div", {
		className: c,
		children: [/* @__PURE__ */ j.jsx("label", {
			className: `${s} ${e}`.trim(),
			...u,
			...o,
			children: n
		}), r ? /* @__PURE__ */ j.jsx("span", {
			className: "formosa-label__note",
			children: r
		}) : null]
	});
}
// src/js/Field.jsx
function tn({ component: e = null, disabled: t = !1, id: n = null, inputInnerWrapperAttributes: r = {}, inputInnerWrapperClassName: i = "", inputWrapperAttributes: a = {}, inputWrapperClassName: o = "", label: s = "", labelAttributes: c = {}, labelClassName: l = "", labelNote: u = "", labelPosition: d = "before", name: f = "", note: p = "", prefix: m = null, postfix: g = null, readOnly: _ = !1, required: v = !1, suffix: y = "", type: b = "text", wrapperAttributes: x = {}, wrapperClassName: S = "", ...C }) {
	let { formState: w } = h(H), T = { ...C };
	n && (T.id = n), f && (T.name = f), t && (T.disabled = t), _ && (T.readOnly = _), v && (T.required = v), y && (T.suffix = y), b && (T.type = b, _ && b === "number" && (T.type = "text"), ["radio", "checkbox-list"].includes(b) && !T.legend && (T.legend = s));
	let E = Y(b, e), D = /* @__PURE__ */ j.jsx(E, { ...T });
	if (b === "hidden") return D;
	let O = n || f, k = /* @__PURE__ */ j.jsx(X, {
		className: l,
		htmlFor: O,
		label: s,
		note: u,
		required: v,
		type: b,
		...c
	}), A = w && f && Object.hasOwn(w.errors, f), M = O.replace(/[^a-z0-9_-]/gi, ""), N = ["formosa-field"];
	M && N.push(`formosa-field--${M}`), S && N.push(S), A && N.push("formosa-field--has-error"), t && N.push("formosa-field--disabled"), _ && N.push("formosa-field--read-only"), m && N.push("formosa-field--has-prefix"), g && N.push("formosa-field--has-postfix"), d === "after" && N.push("formosa-field--label-after");
	let P = ["formosa-input-wrapper", `formosa-input-wrapper--${b}`];
	o && P.push(o), y && P.push("formosa-field--has-suffix");
	let F = ["formosa-input-inner-wrapper"];
	return i && F.push(i), /* @__PURE__ */ j.jsxs("div", {
		className: N.join(" "),
		...x,
		children: [
			s && d === "before" ? k : null,
			s && d === "after" ? /* @__PURE__ */ j.jsx("div", { className: "formosa-label-wrapper" }) : null,
			/* @__PURE__ */ j.jsxs("div", {
				className: P.join(" "),
				...a,
				children: [/* @__PURE__ */ j.jsxs(q, {
					className: F.join(" "),
					condition: !!m || !!g,
					...r,
					children: [
						m,
						D,
						s && d === "after" ? k : null,
						p ? /* @__PURE__ */ j.jsx("div", {
							className: "formosa-field__note",
							children: p
						}) : null,
						g
					]
				}), w && w.showInlineErrors ? /* @__PURE__ */ j.jsx(ie, {
					id: n,
					name: f
				}) : null]
			})
		]
	});
}
en.propTypes = {
	component: A.default.func,
	type: A.default.string
}, X.propTypes = {
	className: A.default.string,
	htmlFor: A.default.string,
	label: A.default.string,
	note: A.default.string,
	required: A.default.bool,
	type: A.default.string
}, tn.propTypes = {
	component: A.default.func,
	disabled: A.default.bool,
	id: A.default.string,
	inputInnerWrapperAttributes: A.default.object,
	inputInnerWrapperClassName: A.default.string,
	inputWrapperAttributes: A.default.object,
	inputWrapperClassName: A.default.string,
	label: A.default.string,
	labelAttributes: A.default.object,
	labelClassName: A.default.string,
	labelNote: A.default.string,
	labelPosition: A.default.string,
	name: A.default.string,
	note: A.default.oneOfType([
		A.default.func,
		A.default.object,
		A.default.string
	]),
	postfix: A.default.node,
	prefix: A.default.node,
	readOnly: A.default.bool,
	required: A.default.bool,
	suffix: A.default.string,
	type: A.default.string,
	wrapperAttributes: A.default.object,
	wrapperClassName: A.default.string
};
// src/js/FormosaContext.jsx
var Z = e.createContext({
	toasts: {},
	showWarningPrompt: !0,
	addToast: () => {},
	removeToast: () => {},
	disableWarningPrompt: () => {},
	enableWarningPrompt: () => {}
}), 
// node_modules/is-primitive/index.js
nn = /* @__PURE__ */ t(((e, t) => {
	t.exports = function(e) {
		return typeof e == "object" ? e === null : typeof e != "function";
	};
})), 
// node_modules/isobject/index.js
rn = /* @__PURE__ */ t(((e, t) => {
	t.exports = function(e) {
		return typeof e == "object" && !!e && Array.isArray(e) === !1;
	};
})), 
// node_modules/is-plain-object/index.js
an = /* @__PURE__ */ t(((e, t) => {
	var n = rn();
	function r(e) {
		return n(e) === !0 && Object.prototype.toString.call(e) === "[object Object]";
	}
	t.exports = function(e) {
		var t, n;
		return !(r(e) === !1 || typeof (t = e.constructor) != "function" || (n = t.prototype, r(n) === !1) || n.hasOwnProperty("isPrototypeOf") === !1);
	};
})), 
// src/js/Helpers/JsonApi.js
Q = /* @__PURE__ */ n((/* @__PURE__ */ t(((e, t) => {
	var { deleteProperty: n } = Reflect, r = nn(), i = an(), a = (e) => typeof e == "object" && !!e || typeof e == "function", o = (e) => {
		if (!r(e)) throw TypeError("Object keys must be strings or symbols");
		if (e === "__proto__" || e === "constructor" || e === "prototype") throw Error(`Cannot set unsafe key: "${e}"`);
	}, s = (e, t) => {
		if (typeof e != "string" || !t) return e;
		let n = e + ";";
		return t.arrays !== void 0 && (n += `arrays=${t.arrays};`), t.separator !== void 0 && (n += `separator=${t.separator};`), t.split !== void 0 && (n += `split=${t.split};`), t.merge !== void 0 && (n += `merge=${t.merge};`), t.preservePaths !== void 0 && (n += `preservePaths=${t.preservePaths};`), n;
	}, c = (e, t, n) => {
		let r = ((e) => Array.isArray(e) ? e.flat().map(String).join(",") : e)(t ? s(e, t) : e);
		o(r);
		let i = f.cache.get(r) || n();
		return f.cache.set(r, i), i;
	}, l = (e, t = {}) => {
		let n = t.separator || ".", r = n !== "/" && t.preservePaths;
		if (typeof e == "string" && r !== !1 && /\//.test(e)) return [e];
		let i = [], a = "", o = (e) => {
			let t;
			e.trim() !== "" && Number.isInteger(t = Number(e)) ? i.push(t) : i.push(e);
		};
		for (let t = 0; t < e.length; t++) {
			let r = e[t];
			r === "\\" ? a += e[++t] : r === n ? (o(a), a = "") : a += r;
		}
		return a && o(a), i;
	}, u = (e, t) => t && typeof t.split == "function" ? t.split(e) : typeof e == "symbol" ? [e] : Array.isArray(e) ? e : c(e, t, () => l(e, t)), d = (e, t, r, a) => {
		if (o(t), r === void 0) n(e, t);
		else if (a && a.merge) {
			let n = a.merge === "function" ? a.merge : Object.assign;
			e[t] = n && i(e[t]) && i(r) ? n(e[t], r) : r;
		} else e[t] = r;
		return e;
	}, f = (e, t, n, r) => {
		if (!t || !a(e)) return e;
		let i = u(t, r), s = e;
		for (let e = 0; e < i.length; e++) {
			let t = i[e], c = i[e + 1];
			if (o(t), c === void 0) {
				d(s, t, n, r);
				break;
			}
			typeof c == "number" && !Array.isArray(s[t]) ? s = s[t] = [] : (a(s[t]) || (s[t] = {}), s = s[t]);
		}
		return e;
	};
	f.split = u, f.cache = /* @__PURE__ */ new Map(), f.clear = () => {
		f.cache = /* @__PURE__ */ new Map();
	}, t.exports = f;
})))(), 1), on = (e) => ({
	id: e.id,
	type: e.type
}), sn = (e) => {
	let t = Object.keys(e.attributes).length > 0;
	t || delete e.attributes;
	let n = Object.keys(e.relationships).length > 0;
	return n || delete e.relationships, !t && !n && !e.id.startsWith("temp-") ? null : e;
}, cn = (e, t) => {
	let n = [];
	return e.forEach((e) => {
		if (e.startsWith(`${t}.`)) {
			let t = e.split(".");
			t.shift(), n.push(t.join("."));
		}
	}), n;
}, ln = (e, t, n) => {
	let r = [], i = on(e);
	i.attributes = {}, i.relationships = {}, Object.keys(e).forEach((a) => {
		if (a !== "id" && a !== "type" && Object.hasOwn(n, a)) {
			if (t.includes(a)) {
				if (Array.isArray(e[a])) {
					let o = [];
					e[a].forEach((e, i) => {
						if (n[a][i] !== void 0) {
							let o = un(e, cn(t, a), n[a][i]);
							r = r.concat(o);
						}
						o.push(on(e));
					}), (0, Q.default)(i.relationships, a, { data: o });
				} else {
					let o = un(e[a], cn(t, a), n[a]), s = o.shift();
					r = r.concat(o), (0, Q.default)(i.relationships, a, { data: s });
				}
			} else (0, Q.default)(i.attributes, a, e[a]);
		}
	});
	let a = sn(i);
	return a !== null && r.unshift(a), r;
}, un = (e, t, n) => e.id.startsWith("temp-") ? ln(e, t, n) : n === void 0 ? [] : Object.keys(n).length <= 0 ? [on(e)] : ln(e, t, n), dn = (e) => {
	let t = {};
	return e.forEach((e) => {
		let n = [];
		e.split(".").forEach((e) => {
			n.push(e), W(t, n.join(".")) === void 0 && (0, Q.default)(t, n.join("."), {});
		});
	}), t;
}, er = (e, t, n) => {
	let r = [];
	if (t.length <= 0) return r;
	let i = dn(t);
	return Object.keys(i).forEach((t) => {
		if (Object.hasOwn(e.relationships, t)) {
			if (Array.isArray(e.relationships[t].data)) Object.keys(e.relationships[t].data).forEach((a) => {
				let o = e.relationships[t].data[a];
				if (o) {
					let e = un(o, cn(n, t), i[t][a]);
					r = r.concat(e);
				}
			});
			else {
				let a = e.relationships[t].data;
				if (a) {
					let e = un(a, cn(n, t), i[t]);
					r = r.concat(e);
				}
			}
		}
	}), r.filter((e) => Object.keys(e).length > 2);
}, tr = (e, t) => {
	if (Object.hasOwn(e, t)) return delete e[t];
	let n = t.split("."), r = n.pop(), i = e;
	return n.forEach((e) => {
		i = i[e];
	}), delete i[r];
}, nr = (e, t, n = "") => (Object.entries(e).forEach((e) => {
	let [r, i] = e, a = n ? `${n}[${r}]` : r;
	typeof i == "object" ? t = nr(i, t, a) : t.append(a, JSON.stringify(i));
}), t), rr = (e, t, n, r, i, a, o = null, s = null) => {
	let c = null;
	if (e === "PUT" || e === "POST") {
		let l = {
			type: t,
			attributes: {},
			relationships: {},
			meta: {}
		};
		e === "PUT" && n && (l.id = n);
		let u = { ...r.row };
		s && (u = s(u));
		let d = Object.keys(r.files);
		(e === "PUT" ? i : Object.keys(r.row)).forEach((e) => {
			let t = e.replace(/\..+$/, "");
			a.includes(t) ? l.relationships[t] = { data: W(u, t) } : a.includes(e) ? l.relationships[e] = { data: W(u, t) } : e.startsWith("meta.") ? (0, Q.default)(l, e, W(u, e)) : e === "meta" ? l.meta = u.meta : d.includes(e) ? tr(l.attributes, e) : (0, Q.default)(l.attributes, e, W(u, e));
		}), c = { data: l };
		let f = er(l, i, a);
		f.length > 0 && (c.included = f), Object.keys(l.relationships).forEach((e) => {
			typeof l.relationships[e].data == "string" && (l.relationships[e].data === "" ? l.relationships[e].data = null : l.relationships[e].data = JSON.parse(l.relationships[e].data)), l.relationships[e].data && (l.relationships[e].data = ((e) => Array.isArray(e) ? e.map((e) => on(e)) : on(e))(l.relationships[e].data));
		}), o && (c = o(c, r.row)), Object.keys(l.attributes).length <= 0 && delete l.attributes, Object.keys(l.meta).length <= 0 && delete l.meta, Object.keys(l.relationships).length <= 0 && delete l.relationships;
		let p = d.filter((e) => r.files[e] !== !1);
		if (p.length > 0) {
			let e = nr(c, new FormData());
			e.append("meta[files]", JSON.stringify(p)), p.forEach((t) => {
				Object.prototype.toString.call(r.files[t]) === "[object FileList]" ? Array.from(r.files[t]).forEach((n, r) => {
					e.append(`${t}[${r}]`, n);
				}) : e.append(t, r.files[t]);
			}), c = e;
		}
	}
	return c;
}, 
// node_modules/uuid/dist/stringify.js
$ = [];
for (let e = 0; e < 256; ++e) $.push((e + 256).toString(16).slice(1));
function ir(e, t = 0) {
	return ($[e[t + 0]] + $[e[t + 1]] + $[e[t + 2]] + $[e[t + 3]] + "-" + $[e[t + 4]] + $[e[t + 5]] + "-" + $[e[t + 6]] + $[e[t + 7]] + "-" + $[e[t + 8]] + $[e[t + 9]] + "-" + $[e[t + 10]] + $[e[t + 11]] + $[e[t + 12]] + $[e[t + 13]] + $[e[t + 14]] + $[e[t + 15]]).toLowerCase();
}
// node_modules/uuid/dist/rng.js
var ar = /* @__PURE__ */ new Uint8Array(16);
// node_modules/uuid/dist/v4.js
function or(e, t, n) {
	return !t && !e && crypto.randomUUID ? crypto.randomUUID() : function(e, t, n) {
		e ||= {};
		let r = e.random ?? e.rng?.() ?? crypto.getRandomValues(ar);
		if (r.length < 16) throw Error("Random bytes length must be >= 16");
		if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
			if ((n ||= 0) < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
			for (let e = 0; e < 16; ++e) t[n + e] = r[e];
			return t;
		}
		return ir(r);
	}(e, t, n);
}
// src/js/FormInner.jsx
function sr({ afterNoSubmit: e = null, beforeSubmit: t = null, children: n = null, clearOnSubmit: r = !1, defaultRow: i = {}, errorMessageText: a = "", errorToastText: o = "", filterBody: s = null, filterValues: c = null, htmlId: l = "", id: u = "", method: d = null, params: f = "", path: p = null, preventEmptyRequest: m = !1, preventEmptyRequestText: g = "No changes to save.", relationshipNames: _ = [], showMessage: v = !0, successMessageText: y = "", successToastText: b = "", ...x }) {
	let { formState: S, setFormState: C, getDirtyKeys: w } = h(H), { addToast: T } = h(Z);
	return d && p && !Object.hasOwn(x, "onSubmit") && (x.onSubmit = (n) => {
		n.preventDefault();
		let l = w();
		if (m && l.length <= 0) {
			g && T(g), e && e();
			return;
		}
		if (t && !t(n)) return;
		let h = p;
		u && (h = `${p}/${u}`), f && (h += `?${f}`);
		let v = rr(d, p, u, S, l, _, s, c);
		C({
			...S,
			alertClass: "",
			alertText: "",
			errors: {},
			response: null,
			toastClass: "",
			toastText: ""
		});
		let x = v instanceof FormData ? v : JSON.stringify(v);
		re.request(d, h, x).catch((e) => {
			let t = typeof a == "function" ? a(e) : a, n = typeof o == "function" ? o(e) : o;
			if (!t && !n && e.name === "TypeError" && (t = "Error connecting to server."), !Object.hasOwn(e, "errors") || !Array.isArray(e.errors)) throw C({
				...S,
				alertClass: "error",
				alertText: t,
				response: e,
				toastClass: "error",
				toastText: n,
				uuid: or()
			}), e;
			let r = {}, i;
			e.errors.forEach((e) => {
				if (Object.hasOwn(e, "source")) {
					if (i = e.source.pointer.replace("/data/attributes/", ""), i = i.replace("/data/meta/", "meta."), i.startsWith("/included/")) {
						let e = i.replace(/^\/included\/(\d+)\/.+$/g, "$1"), t = v.included[parseInt(e, 10)];
						i = i.replace(/^\/included\/(\d+)\//g, `included.${t.type}.${t.id}.`);
					}
					i = i.replace(/\//g, "."), document.querySelector(`[data-name="${i}"].formosa-field__error`) || (i = "");
				} else i = "";
				Object.hasOwn(r, i) || (r[i] = []), r[i].push(e.title);
			}), C({
				...S,
				alertClass: "error",
				alertText: t,
				errors: r,
				response: e,
				toastClass: "error",
				toastText: n,
				uuid: or()
			});
		}).then((e) => {
			if (!e) return;
			let t = {
				...S,
				alertClass: "success",
				alertText: typeof y == "function" ? y(e) : y,
				errors: {},
				response: e,
				toastClass: "success",
				toastText: typeof b == "function" ? b(e) : b,
				uuid: or()
			};
			r ? (t.originalRow = JSON.parse(JSON.stringify(i)), t.row = JSON.parse(JSON.stringify(i)), S.setRow && S.setRow(t.row)) : t.originalRow = JSON.parse(JSON.stringify(S.row)), C(t);
		});
	}), l && (x.id = l), /* @__PURE__ */ j.jsxs("form", {
		...x,
		children: [v && S.alertText ? /* @__PURE__ */ j.jsx(M, {
			type: S.alertClass,
			children: S.alertText
		}) : null, n]
	});
}
// src/js/Form.jsx
function cr({ afterSubmitFailure: e = null, afterSubmitSuccess: t = null, children: n = null, row: r = {}, setRow: a = null, showInlineErrors: s = !0, ...c }) {
	let { addToast: l } = h(Z), [u, d] = o({
		alertClass: "",
		alertText: "",
		errors: {},
		files: {},
		originalRow: JSON.parse(JSON.stringify(r)),
		row: r,
		response: null,
		setOriginalValue: (e, t, n, r) => {
			let i = { ...e.originalRow };
			(0, Q.default)(i, n, r), t({
				...e,
				originalRow: JSON.parse(JSON.stringify(i))
			});
		},
		setRow: a,
		showInlineErrors: s,
		toastClass: "",
		toastText: "",
		uuid: null
	});
	T(() => {
		JSON.stringify(r) !== JSON.stringify(u.row) && d({
			...u,
			row: r
		});
	}), T(() => {
		u.uuid && (u.toastText && l(u.toastText, u.toastClass), u.alertClass === "success" && t ? t(u.response, u, d) : u.alertClass === "error" && e && e(u.response, u, d));
	}, [u.uuid]);
	let f = (e, t) => {
		let n = [];
		return Object.keys(e).forEach((r) => {
			let i = W(t, r), a = W(e, r);
			if (Array.isArray(i) || Array.isArray(a)) {
				let e;
				Object.keys(a).forEach((t) => {
					let o = i ? i.findIndex((e) => e.id === a[t].id) : -1;
					e = f(a[t], o > -1 ? i[o] : {}), e = e.map((e) => `${r}.${t}.${e}`), n = n.concat(e);
				});
			}
			typeof i != "string" && (i = JSON.stringify(i)), typeof a != "string" && (a = JSON.stringify(a)), a !== i && n.push(r);
		}), n;
	}, p = (e, t, n, r = null, i = null) => {
		let a = { ...u.row };
		if ((0, Q.default)(a, t, n), r) {
			let t = r(e, a, n);
			Object.keys(t).forEach((e) => {
				(0, Q.default)(a, e, t[e]);
			});
		}
		let o = {
			...u,
			row: a
		};
		i !== null && (0, Q.default)(o, `files.${t}`, i), d(o), u.setRow && u.setRow(a);
	}, m = i(() => ({
		formState: u,
		setFormState: d,
		clearAlert: () => d({
			...u,
			alertText: "",
			alertClass: ""
		}),
		clearErrors: () => d({
			...u,
			errors: {}
		}),
		getDirtyKeys: () => f(u.row, u.originalRow),
		setValues: p
	}), [u]);
	return /* @__PURE__ */ j.jsx(H.Provider, {
		value: m,
		children: /* @__PURE__ */ j.jsx(sr, {
			...c,
			children: n
		})
	});
}
// src/js/FormAlert.jsx
function lr({ ...e }) {
	let { formState: t } = h(H);
	return t.alertText ? /* @__PURE__ */ j.jsx(M, {
		type: t.alertClass,
		...e,
		children: t.alertText
	}) : null;
}
// src/js/Spinner.jsx
function ur({ loadingText: e = "Loading..." }) {
	let { promiseInProgress: t } = (0, ne.usePromiseTracker)();
	return t ? /* @__PURE__ */ j.jsx("div", {
		className: "formosa-spinner formosa-spinner--fullscreen",
		role: "status",
		children: e
	}) : null;
}
// src/js/Toast.jsx
function dr({ className: e = "", id: t, milliseconds: n, text: r }) {
	let { removeToast: i } = h(Z);
	return /* @__PURE__ */ j.jsxs("div", {
		"aria-live": "polite",
		className: `formosa-toast ${e}`.trim(),
		role: "alert",
		style: { animationDuration: `${n}ms` },
		children: [/* @__PURE__ */ j.jsx("div", {
			className: "formosa-toast__text",
			children: r
		}), /* @__PURE__ */ j.jsxs("button", {
			className: "formosa-toast__close",
			onClick: () => i(t),
			type: "button",
			children: [/* @__PURE__ */ j.jsx(tt, {
				"aria-hidden": "true",
				className: "formosa-toast__close-icon",
				height: 12,
				width: 12
			}), "Close"]
		})]
	});
}
// src/js/ToastContainer.jsx
function ei() {
	let { toasts: e } = h(Z);
	return /* @__PURE__ */ j.jsx("div", {
		className: "formosa-toast-container",
		children: Object.keys(e).map((t) => /* @__PURE__ */ j.jsx(dr, {
			className: e[t].className,
			id: t,
			milliseconds: e[t].milliseconds,
			text: e[t].text
		}, t))
	});
}
// src/js/FormContainer.jsx
function ti({ children: e, loadingText: t = "Loading..." }) {
	let [n, r] = o(!0), [a, s] = o({}), c = (e) => {
		let t = { ...a };
		Object.hasOwn(a, e) && (delete t[e], s(t));
	}, l = (e, t = "", n = 5e3) => {
		let r = (/* @__PURE__ */ new Date()).getTime(), i = {
			className: t ? `formosa-toast--${t}` : "",
			text: e,
			milliseconds: n
		}, o = {
			...a,
			[r]: i
		};
		s(o), setTimeout(() => {
			c(r);
		}, n);
	}, u = () => {
		r(!1);
	}, d = () => {
		r(!0);
	}, f = i(() => ({
		toasts: a,
		showWarningPrompt: n,
		addToast: l,
		removeToast: c,
		disableWarningPrompt: u,
		enableWarningPrompt: d
	}), [a, n]);
	return /* @__PURE__ */ j.jsxs(Z.Provider, {
		value: f,
		children: [
			e,
			/* @__PURE__ */ j.jsx(ur, { loadingText: t }),
			/* @__PURE__ */ j.jsx(ei, {})
		]
	});
}
// src/js/Submit.jsx
function ni({ className: e = "", label: t = "Submit", prefix: n = null, postfix: r = null, ...i }) {
	return /* @__PURE__ */ j.jsxs("div", {
		className: "formosa-field formosa-field--submit",
		children: [/* @__PURE__ */ j.jsx("div", { className: "formosa-label-wrapper formosa-label-wrapper--submit" }), /* @__PURE__ */ j.jsxs("div", {
			className: "formosa-input-wrapper formosa-input-wrapper--submit",
			children: [
				n,
				/* @__PURE__ */ j.jsx("button", {
					className: `formosa-button formosa-button--submit ${e}`.trim(),
					type: "submit",
					...i,
					children: t
				}),
				r
			]
		})]
	});
}
sr.propTypes = {
	afterNoSubmit: A.default.func,
	beforeSubmit: A.default.func,
	children: A.default.node,
	clearOnSubmit: A.default.bool,
	defaultRow: A.default.object,
	errorMessageText: A.default.oneOfType([A.default.func, A.default.string]),
	errorToastText: A.default.oneOfType([A.default.func, A.default.string]),
	filterBody: A.default.func,
	filterValues: A.default.func,
	htmlId: A.default.string,
	id: A.default.string,
	method: A.default.string,
	params: A.default.string,
	path: A.default.string,
	preventEmptyRequest: A.default.bool,
	preventEmptyRequestText: A.default.oneOfType([A.default.bool, A.default.string]),
	relationshipNames: A.default.array,
	showMessage: A.default.bool,
	successMessageText: A.default.oneOfType([A.default.func, A.default.string]),
	successToastText: A.default.oneOfType([A.default.func, A.default.string])
}, cr.propTypes = {
	afterSubmitFailure: A.default.func,
	afterSubmitSuccess: A.default.func,
	children: A.default.node,
	row: A.default.object,
	setRow: A.default.func,
	showInlineErrors: A.default.bool
}, ur.propTypes = { loadingText: A.default.string }, dr.propTypes = {
	className: A.default.string,
	id: A.default.string.isRequired,
	milliseconds: A.default.number.isRequired,
	text: A.default.string.isRequired
}, ti.propTypes = {
	children: A.default.node.isRequired,
	loadingText: A.default.string
}, ni.propTypes = {
	className: A.default.string,
	label: A.default.string,
	postfix: A.default.node,
	prefix: A.default.node
};
export { M as Alert, re as Api, V as CheckIcon, ie as Error, tn as Field, cr as Form, lr as FormAlert, ti as FormContainer, H as FormContext, I as FormosaConfig, Z as FormosaContext, en as Input, X as Label, ni as Submit };
