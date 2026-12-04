// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = {};
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, u = (n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), d = /* @__PURE__ */ s(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ee(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var A = /\/+/g;
	function j(e, t) {
		return typeof e == "object" && e && e.key != null ? ee("" + e.key) : t.toString(36);
	}
	function te(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function ne(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ne(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + j(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(A, "$&/") + "/"), ne(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(A, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + j(a, u), c += ne(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + j(a, u++), c += ne(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ne(te(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function re(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ne(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ie(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ae = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function oe(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, ae);
		} catch (e) {
			ae(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function M(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else oe(M.bind(null, e));
	}
	var se = {
		map: re,
		forEach: function(e, t, n) {
			re(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return re(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return re(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = se, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = M, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ie
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = oe, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), f = /* @__PURE__ */ s(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ s(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && A(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && A(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), ee = k.port2;
		k.port1.onmessage = D, O = function() {
			ee.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function A(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, A(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), m = /* @__PURE__ */ s(((e, t) => {
	t.exports = p();
})), h = /* @__PURE__ */ s(((e) => {
	var t = f();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), g = /* @__PURE__ */ s(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ s(((e) => {
	var t = m(), n = f(), r = g();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function p(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = h(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var x = null, S = null;
	function C(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function w(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function T(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function E(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var D = Object.assign, O = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), te = Symbol.for("react.profiler"), ne = Symbol.for("react.consumer"), re = Symbol.for("react.context"), ie = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), oe = Symbol.for("react.suspense_list"), M = Symbol.for("react.memo"), se = Symbol.for("react.lazy"), ce = Symbol.for("react.activity"), le = Symbol.for("react.legacy_hidden"), ue = Symbol.for("react.memo_cache_sentinel"), de = Symbol.for("react.view_transition"), fe = Symbol.for("react.recoverable"), pe = Symbol.iterator;
	function me(e) {
		return typeof e != "object" || !e ? null : (e = pe && e[pe] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var he = Symbol.for("react.client.reference");
	function ge(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === he ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case A: return "Fragment";
			case te: return "Profiler";
			case j: return "StrictMode";
			case ae: return "Suspense";
			case oe: return "SuspenseList";
			case ce: return "Activity";
			case de: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ee: return "Portal";
			case re: return e.displayName || "Context";
			case ne: return (e._context.displayName || "Context") + ".Consumer";
			case ie:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case M: return t = e.displayName || null, t === null ? ge(e.type) || "Memo" : t;
			case se:
				t = e._payload, e = e._init;
				try {
					return ge(e(t));
				} catch {}
		}
		return null;
	}
	var _e = Array.isArray, N = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ye = [], be = -1;
	function xe(e) {
		return { current: e };
	}
	function Se(e) {
		0 > be || (e.current = ye[be], ye[be] = null, be--);
	}
	function F(e, t) {
		be++, ye[be] = e.current, e.current = t;
	}
	var Ce = xe(null), we = xe(null), Te = xe(null), Ee = xe(null);
	function De(e, t) {
		switch (F(Te, t), F(we, e), F(Ce, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? pp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = pp(t), e = mp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Se(Ce), F(Ce, e);
	}
	function Oe() {
		Se(Ce), Se(we), Se(Te);
	}
	function ke(e) {
		var t = e.memoizedState;
		t !== null && (lh._currentValue = t.memoizedState, F(Ee, e)), t = Ce.current;
		var n = mp(t, e.type);
		t !== n && (F(we, e), F(Ce, n));
	}
	function Ae(e) {
		we.current === e && (Se(Ce), Se(we)), Ee.current === e && (Se(Ee), lh._currentValue = ve);
	}
	var je, Me;
	function Ne(e) {
		if (je === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			je = t && t[1] || "", Me = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + je + e + Me;
	}
	var Pe = !1;
	function Fe(e, t) {
		if (!e || Pe) return "";
		Pe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Pe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ne(n) : "";
	}
	function Ie(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ne(e.type);
			case 16: return Ne("Lazy");
			case 13: return e.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
			case 19: return Ne("SuspenseList");
			case 0:
			case 15: return Fe(e.type, !1);
			case 11: return Fe(e.type.render, !1);
			case 1: return Fe(e.type, !0);
			case 31: return Ne("Activity");
			case 30: return Ne("ViewTransition");
			default: return "";
		}
	}
	function Le(e) {
		try {
			var t = "", n = null;
			do
				t += Ie(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Re = Object.prototype.hasOwnProperty, ze = t.unstable_scheduleCallback, Be = t.unstable_cancelCallback, Ve = t.unstable_shouldYield, He = t.unstable_requestPaint, Ue = t.unstable_now, We = t.unstable_getCurrentPriorityLevel, Ge = t.unstable_ImmediatePriority, Ke = t.unstable_UserBlockingPriority, qe = t.unstable_NormalPriority, Je = t.unstable_LowPriority, Ye = t.unstable_IdlePriority, Xe = t.log, Ze = t.unstable_setDisableYieldValue, Qe = null, $e = null;
	function et(e) {
		if (typeof Xe == "function" && Ze(e), $e && typeof $e.setStrictMode == "function") try {
			$e.setStrictMode(Qe, e);
		} catch {}
	}
	var tt = Math.clz32 ? Math.clz32 : it, nt = Math.log, rt = Math.LN2;
	function it(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (nt(e) / rt | 0) | 0;
	}
	var at = 256, ot = 262144, st = 4194304;
	function ct(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function lt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ct(n))) : i = ct(o) : i = ct(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ct(n))) : i = ct(o)) : i = ct(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function ut(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function dt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - tt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ft(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function pt() {
		var e = st;
		return st <<= 1, !(st & 62914560) && (st = 4194304), e;
	}
	function mt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ht(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function gt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - tt(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && _t(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function _t(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - tt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function vt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - tt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function yt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : bt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function bt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function xt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function St() {
		var e = P.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Th(e.type)) : e;
	}
	function Ct(e, t) {
		var n = P.p;
		try {
			return P.p = e, t();
		} finally {
			P.p = n;
		}
	}
	var wt = Math.random().toString(36).slice(2), Tt = "__reactFiber$" + wt, Et = "__reactProps$" + wt, Dt = "__reactContainer$" + wt, Ot = "__reactEvents$" + wt, kt = "__reactListeners$" + wt, At = "__reactHandles$" + wt, jt = "__reactResources$" + wt, Mt = "__reactMarker$" + wt, Nt = "__reactLoad$" + wt;
	function Pt(e) {
		delete e[Tt], delete e[Et], delete e[kt], delete e[At];
	}
	function Ft(e) {
		var t;
		if (t = e[Tt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Dt] || n[Tt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = hm(e); e !== null;) {
					if (n = e[Tt]) return n;
					e = hm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function It(e) {
		if (e = e[Tt] || e[Dt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Lt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Rt(e) {
		var t = e[jt];
		return t ||= e[jt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function zt(e) {
		e[Mt] = !0;
	}
	function Bt(e) {
		e[Nt] = void 0;
	}
	var Vt = /* @__PURE__ */ new Set(), Ht = {};
	function Ut(e, t) {
		Wt(e, t), Wt(e + "Capture", t);
	}
	function Wt(e, t) {
		for (Ht[e] = t, e = 0; e < t.length; e++) Vt.add(t[e]);
	}
	var Gt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Kt = {}, qt = {};
	function Jt(e) {
		return Re.call(qt, e) ? !0 : Re.call(Kt, e) ? !1 : Gt.test(e) ? qt[e] = !0 : (Kt[e] = !0, !1);
	}
	var I = !1;
	function Yt() {
		var e = I;
		return I = !1, e;
	}
	function Xt(e, t, n) {
		if (Jt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Zt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Qt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function $t(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function en(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function tn(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function nn(e) {
		if (!e._valueTracker) {
			var t = en(e) ? "checked" : "value";
			e._valueTracker = tn(e, t, "" + e[t]);
		}
	}
	function rn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = en(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var an = /[\n"\\]/g;
	function on(e) {
		return e.replace(an, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function sn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + $t(t)) : e.value !== "" + $t(t) && (e.value = "" + $t(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ln(e, $t(n)) : o === "number" && e.value == t ? ln(e, $t(e.value)) : ln(e, $t(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + $t(s) : e.removeAttribute("name");
	}
	function cn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				nn(e);
				return;
			}
			n = n == null ? "" : "" + $t(n), t = t == null ? n : "" + $t(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), nn(e);
	}
	function ln(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function un(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + $t(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function dn(e, t, n) {
		t != null && (t = "" + $t(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + $t(n);
	}
	function fn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (_e(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = $t(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), nn(e);
	}
	function pn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var mn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function hn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || mn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function gn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", I = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (hn(e, a, r), I = !0);
		} else for (var o in t) t.hasOwnProperty(o) && hn(e, o, t[o]);
	}
	function _n(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var vn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), yn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function bn(e) {
		return yn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function xn() {}
	var Sn = null;
	function Cn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var wn = null, Tn = null;
	function En(e) {
		var t = It(e);
		if (t && (e = t.stateNode)) {
			var n = e[Et] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (sn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + on("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Et] || null;
								if (!a) throw Error(i(90));
								sn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && rn(r);
					}
					break a;
				case "textarea":
					dn(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && un(e, !!n.multiple, t, !1);
			}
		}
	}
	var Dn = !1;
	function On(e, t, n) {
		if (Dn) return e(t, n);
		Dn = !0;
		try {
			return e(t);
		} finally {
			if (Dn = !1, (wn !== null || Tn !== null) && (Bd(), wn && (t = wn, e = Tn, Tn = wn = null, En(t), e))) for (t = 0; t < e.length; t++) En(e[t]);
		}
	}
	function kn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Et] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var An = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, jn = !1;
	if (An) try {
		var Mn = {};
		Object.defineProperty(Mn, "passive", { get: function() {
			jn = !0;
		} }), window.addEventListener("test", Mn, Mn), window.removeEventListener("test", Mn, Mn);
	} catch {
		jn = !1;
	}
	var Nn = null, Pn = null, Fn = null;
	function In() {
		if (Fn) return Fn;
		var e, t = Pn, n = t.length, r, i = "value" in Nn ? Nn.value : Nn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Fn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Ln(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Rn() {
		return !0;
	}
	function zn() {
		return !1;
	}
	function Bn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Rn : zn, this.isPropagationStopped = zn, this;
		}
		return D(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Rn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Rn);
			},
			persist: function() {},
			isPersistent: Rn
		}), t;
	}
	var Vn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Hn = Bn(Vn), Un = D({}, Vn, {
		view: 0,
		detail: 0
	}), Wn = Bn(Un), Gn, Kn, qn, Jn = D({}, Un, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ar,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== qn && (qn && e.type === "mousemove" ? (Gn = e.screenX - qn.screenX, Kn = e.screenY - qn.screenY) : Kn = Gn = 0, qn = e), Gn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Kn;
		}
	}), Yn = Bn(Jn), Xn = Bn(D({}, Jn, { dataTransfer: 0 })), Zn = Bn(D({}, Un, { relatedTarget: 0 })), Qn = Bn(D({}, Vn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), $n = Bn(D({}, Vn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), er = Bn(D({}, Vn, { data: 0 })), tr = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, nr = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, rr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ir(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = rr[e]) ? !!t[e] : !1;
	}
	function ar() {
		return ir;
	}
	var or = Bn(D({}, Un, {
		key: function(e) {
			if (e.key) {
				var t = tr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Ln(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nr[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ar,
		charCode: function(e) {
			return e.type === "keypress" ? Ln(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Ln(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), sr = Bn(D({}, Jn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), cr = Bn(D({}, Vn, { submitter: 0 })), lr = Bn(D({}, Un, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ar
	})), ur = Bn(D({}, Vn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), dr = Bn(D({}, Jn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), fr = Bn(D({}, Vn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), pr = [
		9,
		13,
		27,
		32
	], mr = An && "CompositionEvent" in window, hr = null;
	An && "documentMode" in document && (hr = document.documentMode);
	var gr = An && "TextEvent" in window && !hr, _r = An && (!mr || hr && 8 < hr && 11 >= hr), vr = " ", yr = !1;
	function br(e, t) {
		switch (e) {
			case "keyup": return pr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function xr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Sr = !1;
	function Cr(e, t) {
		switch (e) {
			case "compositionend": return xr(t);
			case "keypress": return t.which === 32 ? (yr = !0, vr) : null;
			case "textInput": return e = t.data, e === vr && yr ? null : e;
			default: return null;
		}
	}
	function wr(e, t) {
		if (Sr) return e === "compositionend" || !mr && br(e, t) ? (e = In(), Fn = Pn = Nn = null, Sr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return _r && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Tr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Er(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Tr[e.type] : t === "textarea";
	}
	function Dr(e, t, n, r) {
		wn ? Tn ? Tn.push(r) : Tn = [r] : wn = r, t = Xf(t, "onChange"), 0 < t.length && (n = new Hn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Or = null, kr = null;
	function Ar(e) {
		Uf(e, 0);
	}
	function jr(e) {
		if (rn(Lt(e))) return e;
	}
	function Mr(e, t) {
		if (e === "change") return t;
	}
	var Nr = !1;
	if (An) {
		var Pr;
		if (An) {
			var Fr = "oninput" in document;
			if (!Fr) {
				var Ir = document.createElement("div");
				Ir.setAttribute("oninput", "return;"), Fr = typeof Ir.oninput == "function";
			}
			Pr = Fr;
		} else Pr = !1;
		Nr = Pr && (!document.documentMode || 9 < document.documentMode);
	}
	function Lr() {
		Or && (Or.detachEvent("onpropertychange", Rr), kr = Or = null);
	}
	function Rr(e) {
		if (e.propertyName === "value" && jr(kr)) {
			var t = [];
			Dr(t, kr, e, Cn(e)), On(Ar, t);
		}
	}
	function zr(e, t, n) {
		e === "focusin" ? (Lr(), Or = t, kr = n, Or.attachEvent("onpropertychange", Rr)) : e === "focusout" && Lr();
	}
	function Br(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return jr(kr);
	}
	function Vr(e, t) {
		if (e === "click") return jr(t);
	}
	function Hr(e, t) {
		if (e === "input" || e === "change") return jr(t);
	}
	function Ur(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Wr = typeof Object.is == "function" ? Object.is : Ur;
	function Gr(e, t) {
		if (Wr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Re.call(t, i) || !Wr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Kr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function qr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Jr(e, t) {
		var n = qr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = qr(n);
		}
	}
	function Yr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Yr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Xr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Kr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Kr(e.document);
		}
		return t;
	}
	function Zr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Qr = An && "documentMode" in document && 11 >= document.documentMode, $r = null, ei = null, ti = null, ni = !1;
	function ri(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ni || $r == null || $r !== Kr(r) || (r = $r, "selectionStart" in r && Zr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ti && Gr(ti, r) || (ti = r, r = Xf(ei, "onSelect"), 0 < r.length && (t = new Hn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = $r)));
	}
	function ii(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ai = {
		animationend: ii("Animation", "AnimationEnd"),
		animationiteration: ii("Animation", "AnimationIteration"),
		animationstart: ii("Animation", "AnimationStart"),
		transitionrun: ii("Transition", "TransitionRun"),
		transitionstart: ii("Transition", "TransitionStart"),
		transitioncancel: ii("Transition", "TransitionCancel"),
		transitionend: ii("Transition", "TransitionEnd")
	}, oi = {}, si = {};
	An && (si = document.createElement("div").style, "AnimationEvent" in window || (delete ai.animationend.animation, delete ai.animationiteration.animation, delete ai.animationstart.animation), "TransitionEvent" in window || delete ai.transitionend.transition);
	function ci(e) {
		if (oi[e]) return oi[e];
		if (!ai[e]) return e;
		var t = ai[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in si) return oi[e] = t[n];
		return e;
	}
	var li = ci("animationend"), ui = ci("animationiteration"), di = ci("animationstart"), fi = ci("transitionrun"), pi = ci("transitionstart"), mi = ci("transitioncancel"), hi = ci("transitionend"), gi = /* @__PURE__ */ new Map(), _i = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	_i.push("scrollEnd");
	function vi(e, t) {
		gi.set(e, t), Ut(t, [e]);
	}
	var yi = 0;
	function bi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = xd.identifierPrefix;
		var n = yi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function xi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = kd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Si(e, t) {
		return e = xi(e), t = xi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var Ci = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, wi = [], Ti = 0, Ei = 0;
	function Di() {
		for (var e = Ti, t = Ei = Ti = 0; t < e;) {
			var n = wi[t];
			wi[t++] = null;
			var r = wi[t];
			wi[t++] = null;
			var i = wi[t];
			wi[t++] = null;
			var a = wi[t];
			if (wi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ji(n, i, a);
		}
	}
	function Oi(e, t, n, r) {
		wi[Ti++] = e, wi[Ti++] = t, wi[Ti++] = n, wi[Ti++] = r, Ei |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function ki(e, t, n, r) {
		return Oi(e, t, n, r), Mi(e);
	}
	function Ai(e, t) {
		return Oi(e, null, null, t), Mi(e);
	}
	function ji(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - tt(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Mi(e) {
		if (50 < Ad) throw Ad = 0, jd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Ni = {};
	function Pi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Fi(e, t, n, r) {
		return new Pi(e, t, n, r);
	}
	function Ii(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Li(e, t) {
		var n = e.alternate;
		return n === null ? (n = Fi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ri(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function zi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ii(r) && (s = 1);
		else if (typeof r == "string") s = Ym(e, n, Ce.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case ce: return e = Fi(31, n, t, a), e.elementType = ce, e.lanes = o, e;
			case A: return Bi(n.children, a, o, t);
			case j:
				s = 8, a |= 24;
				break;
			case te: return e = Fi(12, n, t, a | 2), e.elementType = te, e.lanes = o, e;
			case ae: return e = Fi(13, n, t, a), e.elementType = ae, e.lanes = o, e;
			case oe: return e = Fi(19, n, t, a), e.elementType = oe, e.lanes = o, e;
			case le:
			case de: return e = a | 32, e = Fi(30, n, t, e), e.elementType = de, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case re:
						s = 10;
						break a;
					case ne:
						s = 9;
						break a;
					case ie:
						s = 11;
						break a;
					case M:
						s = 14;
						break a;
					case se:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Fi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Bi(e, t, n, r) {
		return e = Fi(7, e, r, t), e.lanes = n, e;
	}
	function Vi(e, t, n) {
		return e = Fi(6, e, null, t), e.lanes = n, e;
	}
	function Hi(e) {
		var t = Fi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ui(e, t, n) {
		return t = Fi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Wi = /* @__PURE__ */ new WeakMap();
	function Gi(e, t) {
		if (typeof e == "object" && e) {
			var n = Wi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Le(t)
			}, Wi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Le(t)
		};
	}
	var Ki = [], qi = 0, Ji = null, Yi = 0, Xi = [], Zi = 0, Qi = null, $i = 1, ea = "";
	function ta(e, t) {
		Ki[qi++] = Yi, Ki[qi++] = Ji, Ji = e, Yi = t;
	}
	function na(e, t, n) {
		Xi[Zi++] = $i, Xi[Zi++] = ea, Xi[Zi++] = Qi, Qi = e;
		var r = $i;
		e = ea;
		var i = 32 - tt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - tt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, $i = 1 << 32 - tt(t) + i | n << i | r, ea = a + e;
		} else $i = 1 << a | n << i | r, ea = e;
	}
	function ra(e) {
		e.return !== null && (ta(e, 1), na(e, 1, 0));
	}
	function ia(e) {
		for (; e === Ji;) Ji = Ki[--qi], Ki[qi] = null, Yi = Ki[--qi], Ki[qi] = null;
		for (; e === Qi;) Qi = Xi[--Zi], Xi[Zi] = null, ea = Xi[--Zi], Xi[Zi] = null, $i = Xi[--Zi], Xi[Zi] = null;
	}
	function aa(e, t) {
		Xi[Zi++] = $i, Xi[Zi++] = ea, Xi[Zi++] = Qi, $i = t.id, ea = t.overflow, Qi = e;
	}
	var oa = null, L = null, R = !1, sa = null, ca = !1, la = Error(i(519));
	function ua(e) {
		throw ga(Gi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), la;
	}
	function da(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Tt] = e, t[Et] = r, n) {
			case "dialog":
				X("cancel", t), X("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				X("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Vf.length; n++) X(Vf[n], t);
				break;
			case "source":
				X("error", t);
				break;
			case "img":
			case "image":
			case "link":
				X("error", t), X("load", t);
				break;
			case "details":
				X("toggle", t);
				break;
			case "input":
				X("invalid", t), cn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				X("invalid", t);
				break;
			case "textarea": X("invalid", t), fn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || np(t.textContent, n) ? (r.popover != null && (X("beforetoggle", t), X("toggle", t)), r.onScroll != null && X("scroll", t), r.onScrollEnd != null && X("scrollend", t), r.onClick != null && (t.onclick = xn), t = !0) : t = !1, t || ua(e, !0);
	}
	function fa(e) {
		for (oa = e.return; oa;) switch (oa.tag) {
			case 5:
			case 31:
			case 13:
				ca = !1;
				return;
			case 27:
			case 3:
				ca = !0;
				return;
			default: oa = oa.return;
		}
	}
	function pa(e) {
		if (e !== oa) return !1;
		if (!R) return fa(e), R = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || gp(e.type, e.memoizedProps)), n = !n), n && L && ua(e), fa(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			L = mm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			L = mm(e);
		} else t === 27 ? (t = L, Tp(e.type) ? (e = pm, pm = null, L = e) : L = t) : L = oa ? fm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ma() {
		L = oa = null, R = !1;
	}
	function ha() {
		var e = sa;
		return e !== null && (pd === null ? pd = e : pd.push.apply(pd, e), sa = null), e;
	}
	function ga(e) {
		sa === null ? sa = [e] : sa.push(e);
	}
	var _a = xe(null), va = null, ya = null;
	function ba(e, t, n) {
		F(_a, t._currentValue), t._currentValue = n;
	}
	function xa(e) {
		e._currentValue = _a.current, Se(_a);
	}
	function Sa(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ca(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Sa(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Sa(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Sa(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function wa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Wr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ee.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [lh] : e.push(lh));
			}
			a = a.return;
		}
		return e !== null && Ca(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Ta(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Wr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ea(e) {
		va = e, ya = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Da(e) {
		return ka(va, e);
	}
	function Oa(e, t) {
		return va === null && Ea(e), ka(e, t);
	}
	function ka(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ya === null) {
			if (e === null) throw Error(i(308));
			ya = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ya = ya.next = t;
		return n;
	}
	var Aa = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ja = t.unstable_scheduleCallback, Ma = t.unstable_NormalPriority, Na = {
		$$typeof: re,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Pa() {
		return {
			controller: new Aa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Fa(e) {
		e.refCount--, e.refCount === 0 && ja(Ma, function() {
			e.controller.abort();
		});
	}
	function Ia(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var La = null;
	function Ra(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var za = null, Ba = 0, Va = 0, Ha = null;
	function Ua(e, t) {
		if (za === null) {
			var n = za = [];
			Ba = 0, Va = If(), Ha = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ba++, t.then(Wa, Wa), t;
	}
	function Wa() {
		if (--Ba === 0 && (La = null, za !== null)) {
			Ha !== null && (Ha.status = "fulfilled");
			var e = za;
			za = null, Va = 0, Ha = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ga(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ka = N.S;
	N.S = function(e, t) {
		if (gd = Ue(), typeof t == "object" && t && typeof t.then == "function" && Ua(e, t), La !== null) for (var n = Sf; n !== null;) Ia(n, La), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = Sf; r !== null;) Ia(r, n), r = r.next;
			if (Va !== 0) {
				r = La, r === null && (r = La = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ka !== null && Ka(e, t);
	};
	var qa = xe(null);
	function Ja() {
		var e = qa.current;
		return e === null ? ed.pooledCache : e;
	}
	function Ya(e, t) {
		t === null ? F(qa, qa.current) : F(qa, t.pool);
	}
	function Xa() {
		var e = Ja();
		return e === null ? null : {
			parent: Na._currentValue,
			pool: e
		};
	}
	var Za = Error(i(460)), Qa = Error(i(474)), $a = Error(i(542)), eo = { then: function() {} };
	function to(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function no(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(xn, xn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, oo(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(xn, xn);
				else {
					if (e = ed, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, oo(e), e;
				}
				throw io = t, Za;
		}
	}
	function ro(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (io = e, Za) : e;
		}
	}
	var io = null;
	function ao() {
		if (io === null) throw Error(i(459));
		var e = io;
		return io = null, e;
	}
	function oo(e) {
		if (e === Za || e === $a) throw Error(i(483));
	}
	var so = null, co = 0;
	function lo(e) {
		var t = co;
		return co += 1, so === null && (so = []), no(so, e, t);
	}
	function uo(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function fo(e, t) {
		throw t.$$typeof === O ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function po(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Li(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Vi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === A ? (e = d(e, t, n.props.children, r, n.key), uo(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === se && ro(i) === t.type) ? (t = a(t, n.props), uo(t, n), t.return = e, t) : (t = zi(n.type, n.key, n.props, null, e.mode, r), uo(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ui(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Bi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Vi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = zi(t.type, t.key, t.props, null, e.mode, n), uo(n, t), n.return = e, n;
					case ee: return t = Ui(t, e.mode, n), t.return = e, t;
					case se: return t = ro(t), f(e, t, n);
				}
				if (_e(t) || me(t)) return t = Bi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, lo(t), n);
				if (t.$$typeof === re) return f(e, Oa(e, t), n);
				fo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case k: return n.key === i ? l(e, t, n, r) : null;
					case ee: return n.key === i ? u(e, t, n, r) : null;
					case se: return n = ro(n), p(e, t, n, r);
				}
				if (_e(n) || me(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, lo(n), r);
				if (n.$$typeof === re) return p(e, t, Oa(e, n), r);
				fo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ee: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case se: return r = ro(r), m(e, t, n, r, i);
				}
				if (_e(r) || me(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, lo(r), i);
				if (r.$$typeof === re) return m(e, t, n, Oa(t, r), i);
				fo(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), R && ta(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return R && ta(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), R && ta(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), R && ta(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return R && ta(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), R && ta(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === A && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case k:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === A) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), uo(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === se && ro(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), uo(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === A ? (c = Bi(o.props.children, e.mode, c, o.key), uo(c, o), c.return = e, e = c) : (c = zi(o.type, o.key, o.props, null, e.mode, c), uo(c, o), c.return = e, e = c);
						}
						return s(e);
					case ee:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ui(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case se: return o = ro(o), _(e, r, o, c);
				}
				if (_e(o)) return h(e, r, o, c);
				if (me(o)) {
					if (l = me(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, lo(o), c);
				if (o.$$typeof === re) return _(e, r, Oa(e, o), c);
				fo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Vi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				co = 0;
				var i = _(e, t, n, r);
				return so = null, i;
			} catch (t) {
				if (t === Za || t === $a) throw t;
				var a = Fi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var mo = po(!0), ho = po(!1), go = !1;
	function _o(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function vo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function yo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function bo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Mi(e), ji(e, null, n), t;
		}
		return Oi(e, r, t, n), Mi(e);
	}
	function xo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, vt(e, n);
		}
	}
	function So(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Co = !1;
	function wo() {
		if (Co) {
			var e = Ha;
			if (e !== null) throw e;
		}
	}
	function To(e, t, n, r) {
		Co = !1;
		var i = e.updateQueue;
		go = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (J & f) === f : (r & f) === f) {
					f !== 0 && f === Va && (Co = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break a;
								d = D({}, d, f);
								break a;
							case 2: go = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), sd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Eo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Do(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Eo(n[e], t);
	}
	var Oo = xe(null), ko = xe(0);
	function Ao(e, t) {
		e = ad, F(ko, e), F(Oo, t), ad = e | t.baseLanes;
	}
	function jo() {
		F(ko, ad), F(Oo, Oo.current);
	}
	function Mo() {
		ad = ko.current, Se(Oo), Se(ko);
	}
	var No = xe(null), Po = null;
	function Fo(e) {
		var t = e.alternate;
		F(B, B.current & 1), F(No, e), Po === null && (t === null || Oo.current !== null || t.memoizedState !== null) && (Po = e);
	}
	function Io(e) {
		F(B, B.current), F(No, e), Po === null && (Po = e);
	}
	function Lo(e) {
		e.tag === 22 ? (F(B, B.current), F(No, e), Po === null && (Po = e)) : Ro();
	}
	function Ro() {
		F(B, B.current), F(No, No.current);
	}
	function z(e) {
		Se(No), Po === e && (Po = null), Se(B);
	}
	var B = xe(0);
	function zo(e, t) {
		F(No, No.current), F(B, t);
	}
	function Bo(e) {
		Se(B), Se(No), Po === e && (Po = null);
	}
	function Vo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || lm(n) || um(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Ho = 0, V = null, Uo = null, Wo = null, Go = !1, Ko = !1, qo = !1, Jo = 0, Yo = 0, Xo = null, Zo = 0;
	function Qo() {
		throw Error(i(321));
	}
	function $o(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Wr(e[n], t[n])) return !1;
		return !0;
	}
	function es(e, t, n, r, i, a) {
		return Ho = a, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? gc : _c, qo = !1, a = n(r, i), qo = !1, Ko && (a = ns(t, n, r, i)), ts(e), a;
	}
	function ts(e) {
		N.H = hc;
		var t = Uo !== null && Uo.next !== null;
		if (Ho = 0, Wo = Uo = V = null, Go = !1, Yo = 0, Xo = null, t) throw Error(i(300));
		e === null || Pc || (e = e.dependencies, e !== null && Ta(e) && (Pc = !0));
	}
	function ns(e, t, n, r) {
		V = e;
		var a = 0;
		do {
			if (Ko && (Xo = null), Yo = 0, Ko = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Wo = Uo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			N.H = vc, o = t(n, r);
		} while (Ko);
		return o;
	}
	function rs() {
		var e = N.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ls(t) : t, e = e.useState()[0], (Uo === null ? null : Uo.memoizedState) !== e && (V.flags |= 1024), t;
	}
	function is() {
		var e = Jo !== 0;
		return Jo = 0, e;
	}
	function as(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function os(e) {
		if (Go) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Go = !1;
		}
		Ho = 0, Wo = Uo = V = null, Ko = !1, Yo = Jo = 0, Xo = null;
	}
	function H() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Wo === null ? V.memoizedState = Wo = e : Wo = Wo.next = e, Wo;
	}
	function ss() {
		if (Uo === null) {
			var e = V.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Uo.next;
		var t = Wo === null ? V.memoizedState : Wo.next;
		if (t !== null) Wo = t, Uo = e;
		else {
			if (e === null) throw V.alternate === null ? Error(i(467)) : Error(i(310));
			Uo = e, e = {
				memoizedState: Uo.memoizedState,
				baseState: Uo.baseState,
				baseQueue: Uo.baseQueue,
				queue: Uo.queue,
				next: null
			}, Wo === null ? V.memoizedState = Wo = e : Wo = Wo.next = e;
		}
		return Wo;
	}
	function cs() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ls(e) {
		var t = Yo;
		return Yo += 1, Xo === null && (Xo = []), e = no(Xo, e, t), t = V, (Wo === null ? t.memoizedState : Wo.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? gc : _c), e;
	}
	function us(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ls(e);
			if (e.$$typeof === fe) return;
			if (e.$$typeof === re) return Da(e);
		}
		throw Error(i(438, String(e)));
	}
	function ds(e) {
		var t = null, n = V.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = V.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = cs(), V.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ue;
		return t.index++, n;
	}
	function fs(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ps(e) {
		return ms(ss(), Uo, e);
	}
	function ms(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Ho & f) === f : (J & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Va && (d = !0);
					else if ((Ho & p) === p) {
						u = u.next, p === Va && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, V.lanes |= p, sd |= p;
					f = u.action, qo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, V.lanes |= f, sd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Wr(o, e.memoizedState) && (Pc = !0, d && (n = Ha, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function hs(e) {
		var t = ss(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Wr(o, t.memoizedState) || (Pc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function gs(e, t, n) {
		var r = V, a = ss(), o = R;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Wr((Uo || a).memoizedState, n);
		if (s && (a.memoizedState = n, Pc = !0), a = a.queue, Vs(ys.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Wo !== null && !!(Wo.memoizedState.tag & 1), Is(e ? 9 : 8, { destroy: void 0 }, vs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, ed === null) throw Error(i(349));
			o || Ho & 127 || _s(r, t, n);
		}
		return n;
	}
	function _s(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = V.updateQueue, t === null ? (t = cs(), V.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function vs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, bs(t) && xs(e);
	}
	function ys(e, t, n) {
		return n(function() {
			bs(t) && xs(e);
		});
	}
	function bs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Wr(e, n);
		} catch {
			return !0;
		}
	}
	function xs(e) {
		var t = Ai(e, 2);
		t !== null && Fd(t, e, 2);
	}
	function Ss(e) {
		var t = H();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), qo) {
				et(!0);
				try {
					n();
				} finally {
					et(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: fs,
			lastRenderedState: e
		}, t;
	}
	function Cs(e, t, n, r) {
		return e.baseState = n, ms(e, Uo, typeof r == "function" ? r : fs);
	}
	function ws(e, t, n, r, a) {
		if (fc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			N.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ts(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ts(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = N.T, o = {};
			o.types = a === null ? null : a.types, N.T = o;
			try {
				var s = n(i, r), c = N.S;
				c !== null && c(o, s), Es(e, t, s);
			} catch (n) {
				Os(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), N.T = a;
			}
		} else try {
			a = n(i, r), Es(e, t, a);
		} catch (n) {
			Os(e, t, n);
		}
	}
	function Es(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Ds(e, t, n);
		}, function(n) {
			return Os(e, t, n);
		}) : Ds(e, t, n);
	}
	function Ds(e, t, n) {
		t.status = "fulfilled", t.value = n, ks(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ts(e, n)));
	}
	function Os(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, ks(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function ks(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function As(e, t) {
		return t;
	}
	function js(e, t) {
		if (R) {
			var n = ed.formState;
			if (n !== null) {
				a: {
					var r = V;
					if (R) {
						if (L) {
							b: {
								for (var i = L, a = ca; i.nodeType !== 8;) if (!a || (i = fm(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								L = fm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						ua(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = H(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: As,
			lastRenderedState: t
		}, n.queue = r, n = lc.bind(null, V, r), r.dispatch = n, r = Ss(!1), a = dc.bind(null, V, !1, r.queue), r = H(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ws.bind(null, V, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ms(e) {
		return Ns(ss(), Uo, e);
	}
	function Ns(e, t, n) {
		if (t = ms(e, t, As)[0], e = ps(fs)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ls(t);
		} catch (e) {
			throw e === Za ? $a : e;
		}
		else r = t;
		t = ss();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (V.flags |= 2048, Is(9, { destroy: void 0 }, Ps.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ps(e, t) {
		e.action = t;
	}
	function Fs(e) {
		var t = ss(), n = Uo;
		if (n !== null) return Ns(t, n, e);
		ss(), t = t.memoizedState, n = ss();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Is(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = V.updateQueue, t === null && (t = cs(), V.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Ls() {
		return ss().memoizedState;
	}
	function Rs(e, t, n, r) {
		var i = H();
		V.flags |= e, i.memoizedState = Is(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function zs(e, t, n, r) {
		var i = ss();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Uo !== null && r !== null && $o(r, Uo.memoizedState.deps) ? i.memoizedState = Is(t, a, n, r) : (V.flags |= e, i.memoizedState = Is(1 | t, a, n, r));
	}
	function Bs(e, t) {
		Rs(8390656, 8, e, t);
	}
	function Vs(e, t) {
		zs(2048, 8, e, t);
	}
	function Hs(e) {
		V.flags |= 4;
		var t = V.updateQueue;
		if (t === null) t = cs(), V.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Us(e) {
		var t = ss().memoizedState;
		return Hs({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ws(e, t) {
		return zs(4, 2, e, t);
	}
	function Gs(e, t) {
		return zs(4, 4, e, t);
	}
	function Ks(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function qs(e, t, n) {
		n = n == null ? null : n.concat([e]), zs(4, 4, Ks.bind(null, t, e), n);
	}
	function Js() {}
	function Ys(e, t) {
		var n = ss();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && $o(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Xs(e, t) {
		var n = ss();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && $o(t, r[1])) return r[0];
		if (r = e(), qo) {
			et(!0);
			try {
				e();
			} finally {
				et(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Zs(e, t, n) {
		return n === void 0 || Ho & 1073741824 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Nd(), V.lanes |= e, sd |= e, n);
	}
	function Qs(e, t, n, r) {
		return Wr(n, t) ? n : Oo.current === null ? !(Ho & 106) || Ho & 1073741824 && !(J & 261930) ? (Pc = !0, e.memoizedState = n) : (e = Nd(), V.lanes |= e, sd |= e, t) : (e = Zs(e, n, r), Wr(e, t) || (Pc = !0), e);
	}
	function $s(e, t, n, r, i) {
		var a = P.p;
		P.p = a !== 0 && 8 > a ? a : 8;
		var o = N.T, s = {};
		s.types = o === null ? null : o.types, N.T = s, dc(e, !1, t, n);
		try {
			var c = i(), l = N.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? uc(e, t, Ga(c, r), Md(e)) : uc(e, t, r, Md(e));
		} catch (n) {
			uc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Md());
		} finally {
			P.p = a, o !== null && s.types !== null && (o.types = s.types), N.T = o;
		}
	}
	function ec() {}
	function tc(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = nc(e).queue;
		$s(e, a, t, ve, n === null ? ec : function() {
			return rc(e), n(r);
		});
	}
	function nc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ve,
			baseState: ve,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: fs,
				lastRenderedState: ve
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: fs,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function rc(e) {
		var t = nc(e);
		t.next === null && (t = e.alternate.memoizedState), uc(e, t.next.queue, {}, Md());
	}
	function ic() {
		return Da(lh);
	}
	function ac() {
		return ss().memoizedState;
	}
	function oc() {
		return ss().memoizedState;
	}
	function sc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Md();
					e = yo(n);
					var r = bo(t, e, n);
					r !== null && (Fd(r, t, n), xo(r, t, n)), t = { cache: Pa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function cc(e, t, n) {
		var r = Md();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, fc(e) ? pc(t, n) : (n = ki(e, t, n, r), n !== null && (Fd(n, e, r), mc(n, t, r)));
	}
	function lc(e, t, n) {
		uc(e, t, n, Md());
	}
	function uc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (fc(e)) pc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Wr(s, o)) return Oi(e, t, i, 0), ed === null && Di(), !1;
			} catch {}
			if (n = ki(e, t, i, r), n !== null) return Fd(n, e, r), mc(n, t, r), !0;
		}
		return !1;
	}
	function dc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: If(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, fc(e)) {
			if (t) throw Error(i(479));
		} else t = ki(e, n, r, 2), t !== null && Fd(t, e, 2);
	}
	function fc(e) {
		var t = e.alternate;
		return e === V || t !== null && t === V;
	}
	function pc(e, t) {
		Ko = Go = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function mc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, vt(e, n);
		}
	}
	var hc = {
		readContext: Da,
		use: us,
		useCallback: Qo,
		useContext: Qo,
		useEffect: Qo,
		useImperativeHandle: Qo,
		useLayoutEffect: Qo,
		useInsertionEffect: Qo,
		useMemo: Qo,
		useReducer: Qo,
		useRef: Qo,
		useState: Qo,
		useDebugValue: Qo,
		useDeferredValue: Qo,
		useTransition: Qo,
		useSyncExternalStore: Qo,
		useId: Qo,
		useHostTransitionStatus: Qo,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: Qo,
		useMemoCache: Qo,
		useCacheRefresh: Qo,
		useEffectEvent: Qo
	}, gc = {
		readContext: Da,
		use: us,
		useCallback: function(e, t) {
			return H().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Da,
		useEffect: Bs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Rs(4194308, 4, Ks.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Rs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Rs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = H();
			t = t === void 0 ? null : t;
			var r = e();
			if (qo) {
				et(!0);
				try {
					e();
				} finally {
					et(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = H();
			if (n !== void 0) {
				var i = n(t);
				if (qo) {
					et(!0);
					try {
						n(t);
					} finally {
						et(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = cc.bind(null, V, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = H();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ss(e);
			var t = e.queue, n = lc.bind(null, V, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Js,
		useDeferredValue: function(e, t) {
			return Zs(H(), e, t);
		},
		useTransition: function() {
			var e = Ss(!1);
			return e = $s.bind(null, V, e.queue, !0, !1), H().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = V, a = H();
			if (R) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), ed === null) throw Error(i(349));
				J & 127 || _s(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Bs(ys.bind(null, r, o, e), [e]), r.flags |= 2048, Is(9, { destroy: void 0 }, vs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = H(), t = ed.identifierPrefix;
			if (R) {
				var n = ea, r = $i;
				n = (r & ~(1 << 32 - tt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Jo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Zo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: ic,
		useFormState: js,
		useActionState: js,
		useOptimistic: function(e) {
			var t = H();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = dc.bind(null, V, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ds,
		useCacheRefresh: function() {
			return H().memoizedState = sc.bind(null, V);
		},
		useEffectEvent: function(e) {
			var t = H(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, _c = {
		readContext: Da,
		use: us,
		useCallback: Ys,
		useContext: Da,
		useEffect: Vs,
		useImperativeHandle: qs,
		useInsertionEffect: Ws,
		useLayoutEffect: Gs,
		useMemo: Xs,
		useReducer: ps,
		useRef: Ls,
		useState: function() {
			return ps(fs);
		},
		useDebugValue: Js,
		useDeferredValue: function(e, t) {
			return Qs(ss(), Uo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ps(fs)[0], t = ss().memoizedState;
			return [typeof e == "boolean" ? e : ls(e), t];
		},
		useSyncExternalStore: gs,
		useId: ac,
		useHostTransitionStatus: ic,
		useFormState: Ms,
		useActionState: Ms,
		useOptimistic: function(e, t) {
			return Cs(ss(), Uo, e, t);
		},
		useMemoCache: ds,
		useCacheRefresh: oc,
		useEffectEvent: Us
	}, vc = {
		readContext: Da,
		use: us,
		useCallback: Ys,
		useContext: Da,
		useEffect: Vs,
		useImperativeHandle: qs,
		useInsertionEffect: Ws,
		useLayoutEffect: Gs,
		useMemo: Xs,
		useReducer: hs,
		useRef: Ls,
		useState: function() {
			return hs(fs);
		},
		useDebugValue: Js,
		useDeferredValue: function(e, t) {
			var n = ss();
			return Uo === null ? Zs(n, e, t) : Qs(n, Uo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = hs(fs)[0], t = ss().memoizedState;
			return [typeof e == "boolean" ? e : ls(e), t];
		},
		useSyncExternalStore: gs,
		useId: ac,
		useHostTransitionStatus: ic,
		useFormState: Fs,
		useActionState: Fs,
		useOptimistic: function(e, t) {
			var n = ss();
			return Uo === null ? (n.baseState = e, [e, n.queue.dispatch]) : Cs(n, Uo, e, t);
		},
		useMemoCache: ds,
		useCacheRefresh: oc,
		useEffectEvent: Us
	};
	function yc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var bc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = yo(r);
			i.payload = t, n != null && (i.callback = n), t = bo(e, i, r), t !== null && (Fd(t, e, r), xo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = yo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = bo(e, i, r), t !== null && (Fd(t, e, r), xo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Md(), r = yo(n);
			r.tag = 2, t != null && (r.callback = t), t = bo(e, r, n), t !== null && (Fd(t, e, n), xo(t, e, n));
		}
	};
	function xc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, r) || !Gr(i, a) : !0;
	}
	function Sc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && bc.enqueueReplaceState(t, t.state, null);
	}
	function Cc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function wc(e) {
		Ci(e);
	}
	function Tc(e) {
		console.error(e);
	}
	function Ec(e) {
		Ci(e);
	}
	function Dc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Oc(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function kc(e, t, n) {
		return n = yo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Dc(e, t);
		}, n;
	}
	function Ac(e) {
		return e = yo(e), e.tag = 3, e;
	}
	function jc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Oc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Oc(t, n, r), typeof i != "function" && (yd === null ? yd = /* @__PURE__ */ new Set([this]) : yd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Mc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && wa(t, n, a, !0), n = No.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Po === null ? qd() : n.alternate === null && od === 0 && (od = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === eo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), gf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === eo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), gf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return gf(e, r, a), qd(), !1;
		}
		if (R) return t = No.current, t === null ? (r !== la && (t = Error(i(423), { cause: r }), ga(Gi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Gi(r, n), a = kc(e.stateNode, r, a), So(e, a), od !== 4 && (od = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== la && (e = Error(i(422), { cause: r }), ga(Gi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Gi(o, n), fd === null ? fd = [o] : fd.push(o), od !== 4 && (od = 2), t === null) return !0;
		r = Gi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = kc(n.stateNode, r, e), So(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (yd === null || !yd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Ac(a), jc(a, e, n, r), So(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Nc = Error(i(461)), Pc = !1;
	function Fc(e, t, n, r) {
		t.child = e === null ? ho(t, null, n, r) : mo(t, e.child, n, r);
	}
	function Ic(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ea(t), r = es(e, t, n, o, a, i), s = is(), e !== null && !Pc ? (as(e, t, i), ll(e, t, i)) : (R && s && ra(t), t.flags |= 1, Fc(e, t, r, i), t.child);
	}
	function Lc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ii(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Rc(e, t, a, r, i)) : (e = zi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ul(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Gr : n, n(o, r) && e.ref === t.ref) return ll(e, t, i);
		}
		return t.flags |= 1, e = Li(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Rc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Gr(a, r) && e.ref === t.ref) {
				if (Pc = !1, t.pendingProps = r = a, ul(e, i)) e.flags & 131072 && (Pc = !0);
				else return t.lanes = e.lanes, ll(e, t, i);
			}
		}
		return Kc(e, t, n, r, i);
	}
	function zc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Vc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ya(t, a === null ? null : a.cachePool), a === null ? jo() : Ao(t, a), Lo(t);
			else return r = t.lanes = 536870912, Vc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ya(t, null), jo(), Ro()) : (Ya(t, a.cachePool), Ao(t, a), Ro(), t.memoizedState = null);
		return Fc(e, t, i, n), t.child;
	}
	function Bc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Vc(e, t, n, r, i) {
		var a = Ja();
		return a = a === null ? null : {
			parent: Na._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ya(t, null), jo(), Lo(t), e !== null && wa(e, t, r, !0), t.childLanes = i, null;
	}
	function Hc(e, t) {
		return t = tl({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Uc(e, t, n) {
		return mo(t, e.child, null, n), e = Hc(t, t.pendingProps), e.flags |= 2, z(t), t.memoizedState = null, e;
	}
	function Wc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (R) {
				if (r.mode === "hidden") return e = Hc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Bc(null, e);
				if (Io(t), (e = L) ? (e = cm(e, ca), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Qi === null ? null : {
						id: $i,
						overflow: ea
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Hi(e), n.return = t, t.child = n, oa = t, L = null)) : e = null, e === null) throw ua(t);
				return t.lanes = 536870912, null;
			}
			return Hc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Io(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Uc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Pc || wa(e, t, n, !1), a = (n & e.childLanes) !== 0, Pc || a) {
				if (Oo.current === null) {
					if (r = ed, r !== null && (s = yt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ai(e, s), Fd(r, e, s), Nc;
					qd();
				}
				t = Uc(e, t, n);
			} else e = o.treeContext, L = fm(s.nextSibling), oa = t, R = !0, sa = null, ca = !1, e !== null && aa(t, e), t = Hc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = Li(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Gc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Kc(e, t, n, r, i) {
		return Ea(t), n = es(e, t, n, r, void 0, i), r = is(), e !== null && !Pc ? (as(e, t, i), ll(e, t, i)) : (R && r && ra(t), t.flags |= 1, Fc(e, t, n, i), t.child);
	}
	function qc(e, t, n, r, i, a) {
		return Ea(t), t.updateQueue = null, n = ns(t, r, n, i), ts(e), r = is(), e !== null && !Pc ? (as(e, t, a), ll(e, t, a)) : (R && r && ra(t), t.flags |= 1, Fc(e, t, n, a), t.child);
	}
	function Jc(e, t, n, r, i) {
		if (Ea(t), t.stateNode === null) {
			var a = Ni, o = n.contextType;
			typeof o == "object" && o && (a = Da(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = bc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, _o(t), o = n.contextType, a.context = typeof o == "object" && o ? Da(o) : Ni, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (yc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && bc.enqueueReplaceState(a, a.state, null), To(t, r, a, i), wo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Cc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Ni, typeof u == "object" && u && (o = Da(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Sc(t, a, r, o), go = !1;
			var f = t.memoizedState;
			a.state = f, To(t, r, a, i), wo(), l = t.memoizedState, s || f !== l || go ? (typeof d == "function" && (yc(t, n, d, r), l = t.memoizedState), (c = go || xc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, vo(e, t), o = t.memoizedProps, u = Cc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Ni, typeof l == "object" && l && (c = Da(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Sc(t, a, r, c), go = !1, f = t.memoizedState, a.state = f, To(t, r, a, i), wo();
			var p = t.memoizedState;
			o !== d || f !== p || go || e !== null && e.dependencies !== null && Ta(e.dependencies) ? (typeof s == "function" && (yc(t, n, s, r), p = t.memoizedState), (u = go || xc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ta(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Gc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = mo(t, e.child, null, i), t.child = mo(t, null, n, i)) : Fc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ll(e, t, i), e;
	}
	function Yc(e, t, n, r) {
		return ma(), t.flags |= 256, Fc(e, t, n, r), t.child;
	}
	var Xc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Zc(e) {
		return {
			baseLanes: e,
			cachePool: Xa()
		};
	}
	function Qc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ud), e;
	}
	function $c(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(B.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (R) {
				if (i ? Fo(t) : Ro(), (e = L) ? (e = cm(e, ca), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Qi === null ? null : {
						id: $i,
						overflow: ea
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Hi(e), n.return = t, t.child = n, oa = t, L = null)) : e = null, e === null) throw ua(t);
				return t.lanes = um(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Ro(), i = t.mode, a = tl({
				mode: "hidden",
				children: a
			}, i), r = Bi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Zc(n), r.childLanes = Qc(e, o, n), t.memoizedState = Xc, Bc(null, r)) : (Fo(t), el(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return rl(e, t, a, o, r, c, s, n);
		}
		return i ? (Ro(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Li(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = Bi(i, a, n, null), i.flags |= 2) : i = Li(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Bc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Zc(n) : (a = i.cachePool, a === null ? a = Xa() : (s = Na._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Qc(e, o, n), t.memoizedState = Xc, Bc(e.child, r)) : (Fo(t), n = e.child, e = n.sibling, n = Li(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function el(e, t) {
		return t = tl({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function tl(e, t) {
		return e = Fi(22, e, null, t), e.lanes = 0, e;
	}
	function nl(e, t, n) {
		return mo(t, e.child, null, n), e = el(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function rl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Fo(t), t.flags &= -257, nl(e, t, c)) : t.memoizedState === null ? (Ro(), o = a.fallback, s = t.mode, a = tl({
			mode: "visible",
			children: a.children
		}, s), o = Bi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, mo(t, e.child, null, c), a = t.child, a.memoizedState = Zc(c), a.childLanes = Qc(e, r, c), t.memoizedState = Xc, Bc(null, a)) : (Ro(), t.child = e.child, t.flags |= 128, null);
		if (Fo(t), um(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, ga({
				value: a,
				source: null,
				stack: null
			})), nl(e, t, c);
		}
		if (Pc || wa(e, t, c, !1), r = (c & e.childLanes) !== 0, Pc || r) {
			if (Oo.current !== null) return nl(e, t, c);
			if (r = ed, r !== null && (a = yt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ai(e, a), Fd(r, e, a), Nc;
			return lm(o) || qd(), nl(e, t, c);
		}
		return lm(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, L = fm(o.nextSibling), oa = t, R = !0, sa = null, ca = !1, e !== null && aa(t, e), t = el(t, a.children), t.flags |= 134221824, t);
	}
	function il(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Sa(e.return, t, n);
	}
	function U(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Vo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function al(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function ol(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function sl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = B.current;
		if (t.flags & 128) return zo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, zo(t, o), i === "backwards" && e !== null ? (ol(e), Fc(e, t, r, n), ol(e)) : Fc(e, t, r, n), r = R ? Yi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && il(e, n, t);
			else if (e.tag === 19) il(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = U(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ol(t)), al(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Vo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				al(t, !0, n, null, a, r);
				break;
			case "together":
				al(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = U(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), al(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function cl(e, t, n) {
		var r = t.pendingProps;
		return ba(t, t.type, r.value), Fc(e, t, r.children, n), t.child;
	}
	function ll(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), sd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (wa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Li(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Li(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ul(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ta(e)));
	}
	function dl(e, t, n) {
		switch (t.tag) {
			case 3:
				De(t, t.stateNode.containerInfo), ba(t, Na, e.memoizedState.cache), ma();
				break;
			case 27:
			case 5:
				ke(t);
				break;
			case 4:
				De(t, t.stateNode.containerInfo);
				break;
			case 10:
				ba(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Io(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Fo(t), t.flags |= 128, null;
					r = wa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? $c(e, t, n) : (Fo(t), e = ll(e, t, n), e === null ? null : e.sibling);
				}
				Fo(t);
				break;
			case 19:
				if (t.flags & 128) return sl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (wa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return sl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), zo(t, B.current), r) break;
				return null;
			case 22: return t.lanes = 0, zc(e, t, n, t.pendingProps);
			case 24: ba(t, Na, e.memoizedState.cache);
		}
		return ll(e, t, n);
	}
	function fl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Pc = !0;
			else {
				if (!ul(e, n) && !(t.flags & 128)) return Pc = !1, dl(e, t, n);
				Pc = !!(e.flags & 131072);
			}
		} else Pc = !1, R && t.flags & 1048576 && na(t, Yi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = ro(t.elementType), t.type = e, typeof e == "function") Ii(e) ? (r = Cc(e, r), t.tag = 1, t = Jc(null, t, e, r, n)) : (t.tag = 0, t = Kc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ie) {
								t.tag = 11, t = Ic(null, t, e, r, n);
								break a;
							}
							if (a === M) {
								t.tag = 14, t = Lc(null, t, e, r, n);
								break a;
							}
							if (a === re) {
								t.tag = 10, t.type = e, t = cl(null, t, n);
								break a;
							}
						}
						throw t = ge(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Kc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Cc(r, t.pendingProps), Jc(e, t, r, a, n);
			case 3:
				a: {
					if (De(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, vo(e, t), To(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ba(t, Na, r), r !== o.cache && Ca(t, [Na], n, !0), wo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Yc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Gi(Error(i(424)), t), ga(a), t = Yc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (L = fm(e.firstChild), oa = t, R = !0, sa = null, ca = !0, n = ho(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (ma(), r === a) {
							t = ll(e, t, n);
							break a;
						}
						Fc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Gc(e, t), e === null ? (n = Im(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : R || (t.stateNode = hp(t.type, t.pendingProps, Te.current, t)) : t.memoizedState = Im(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ke(t), e === null && R && (r = t.stateNode = vm(t.type, t.pendingProps, Te.current), oa = t, ca = !0, a = L, Tp(t.type) ? (pm = a, L = fm(r.firstChild)) : L = a), Fc(e, t, t.pendingProps.children, n), Gc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && R && ((a = r = L) && (r = om(r, t.type, t.pendingProps, ca), r === null ? a = !1 : (t.stateNode = r, oa = t, L = fm(r.firstChild), ca = !1, a = !0)), a || ua(t)), ke(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, gp(a, o) ? r = null : s !== null && gp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = es(e, t, rs, null, null, n), lh._currentValue = a), Gc(e, t), Fc(e, t, r, n), t.child;
			case 6: return e === null && R && ((e = n = L) && (n = sm(n, t.pendingProps, ca), n === null ? e = !1 : (t.stateNode = n, oa = t, L = null, e = !0)), e || ua(t)), null;
			case 13: return $c(e, t, n);
			case 4: return De(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = mo(t, null, r, n) : Fc(e, t, r, n), t.child;
			case 11: return Ic(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Gc(e, t), Fc(e, t, r, n), t.child;
			case 8: return Fc(e, t, t.pendingProps.children, n), t.child;
			case 12: return Fc(e, t, t.pendingProps.children, n), t.child;
			case 10: return cl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Ea(t), a = Da(a), r = r(a), t.flags |= 1, Fc(e, t, r, n), t.child;
			case 14: return Lc(e, t, t.type, t.pendingProps, n);
			case 15: return Rc(e, t, t.type, t.pendingProps, n);
			case 19: return sl(e, t, n);
			case 31: return Wc(e, t, n);
			case 22: return zc(e, t, n, t.pendingProps);
			case 24: return Ea(t), r = Da(Na), e === null ? (a = Ja(), a === null && (a = ed, o = Pa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, _o(t), ba(t, Na, a)) : ((e.lanes & n) !== 0 && (vo(e, t), To(t, null, null, n), wo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ba(t, Na, r), r !== a.cache && Ca(t, [Na], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ba(t, Na, r))), Fc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : R && ra(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Gc(e, t), Fc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function pl(e) {
		e.flags |= 4;
	}
	function ml(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Xm(t, r) : Xm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Wd()) e.flags |= 8192;
				else throw io = eo, Qa;
			}
		} else e.flags &= -16777217;
	}
	function hl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Zm(t)) {
			if (Wd()) e.flags |= 8192;
			else throw io = eo, Qa;
		}
	}
	function gl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : pt(), e.lanes |= t, dd |= t);
	}
	function _l(e, t) {
		if (!R) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function vl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function yl(e, t, n) {
		var r = t.pendingProps;
		switch (ia(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return vl(t), null;
			case 1: return vl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), xa(Na), Oe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (pa(t) ? pl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ha())), vl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (pl(t), o === null ? (vl(t), ml(t, a, null, r, n)) : (vl(t), hl(t, o))) : o ? o === e.memoizedState ? (vl(t), t.flags &= -16777217) : (pl(t), vl(t), hl(t, o)) : (e = e.memoizedProps, e !== r && pl(t), vl(t), ml(t, a, e, r, n)), null;
			case 27:
				if (Ae(t), n = Te.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return vl(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ce.current, pa(t) ? da(t, e) : (e = vm(a, r, n), t.stateNode = e, pl(t));
				}
				return vl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ae(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return vl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ce.current, pa(t)) da(t, o);
					else {
						var s = fp(Te.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Tt] = t, o[Et] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (ap(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && pl(t);
					}
				}
				return vl(t), t.subtreeFlags &= -33554433, ml(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Te.current, pa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = oa, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Tt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || np(e.nodeValue, n)), e || ua(t, !0);
					} else e = fp(e).createTextNode(r), e[Tt] = t, t.stateNode = e;
				}
				return vl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = pa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Tt] = t;
						} else ma(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						vl(t), e = !1;
					} else n = ha(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (z(t), t) : (z(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return vl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = pa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Tt] = t;
						} else ma(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						vl(t), a = !1;
					} else a = ha(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (z(t), t) : (z(t), null);
				}
				return z(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gl(t, t.updateQueue), vl(t), null);
			case 4: return Oe(), e === null && Kf(t.stateNode.containerInfo), t.flags |= 67108864, vl(t), null;
			case 10: return xa(t.type), vl(t), null;
			case 19:
				if (Bo(t), r = t.memoizedState, r === null) return vl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) _l(r, !1);
					else {
						if (od !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Vo(e), o !== null) {
								for (t.flags |= 128, _l(r, !1), e = o.updateQueue, t.updateQueue = e, gl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ri(n, e), n = n.sibling;
								return zo(t, B.current & 1 | 2), R && ta(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ue() > _d && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Vo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, gl(t, e), _l(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !R) return vl(t), null;
						} else 2 * Ue() - r.renderingStartTime > _d && n !== 536870912 && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					a: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break a;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ue(), e.sibling = null, o = B.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || R ? zo(t, o) : (n = o, F(No, t), F(B, n), Po === null && (Po = t)), R && ta(t, r.treeForkCount), e;
				}
				return vl(t), null;
			case 22:
			case 23: return z(t), Mo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (vl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : vl(t), n = t.updateQueue, n !== null && gl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Se(qa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), xa(Na), vl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, vl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function bl(e, t) {
		switch (ia(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return xa(Na), Oe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ae(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (z(t), t.alternate === null) throw Error(i(340));
					ma();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (z(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ma();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Bo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Oe(), null;
			case 10: return xa(t.type), null;
			case 22:
			case 23: return z(t), Mo(), e !== null && Se(qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return xa(Na), null;
			case 25: return null;
			default: return null;
		}
	}
	function xl(e, t) {
		switch (ia(t), t.tag) {
			case 3:
				xa(Na), Oe();
				break;
			case 26:
			case 27:
			case 5:
				Ae(t);
				break;
			case 4:
				Oe();
				break;
			case 31:
				t.memoizedState !== null && z(t);
				break;
			case 13:
				z(t);
				break;
			case 19:
				Bo(t);
				break;
			case 10:
				xa(t.type);
				break;
			case 22:
			case 23:
				z(t), Mo(), e !== null && Se(qa);
				break;
			case 24: xa(Na);
		}
	}
	function Sl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			hf(t, t.return, e);
		}
	}
	function Cl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								hf(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			hf(t, t.return, e);
		}
	}
	function wl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Do(t, n);
			} catch (t) {
				hf(e, e.return, t);
			}
		}
	}
	function Tl(e, t, n) {
		n.props = Cc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			hf(e, t, n);
		}
	}
	function El(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = bi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Lp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Rp(e);
							p(e.child, !1, tm, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			hf(e, t, n);
		}
	}
	function Dl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				hf(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				hf(e, t, n);
			}
			else n.current = null;
		}
	}
	function Ol(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) rm(e.stateNode, t[n]);
	}
	function kl(e) {
		for (var t = e.return; t !== null && (Ml(t) && rm(e.stateNode, t.stateNode), !jl(t));) t = t.return;
	}
	function Al(e) {
		for (var t = e.return; t !== null && (Ml(t) && im(e.stateNode, t.stateNode), !jl(t));) t = t.return;
	}
	function jl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Ml(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Nl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			hf(e, e.return, t);
		}
	}
	function Pl(e, t, n) {
		try {
			var r = e.stateNode;
			sp(r, e.type, n, t), r[Et] = t;
		} catch (t) {
			hf(e, e.return, t);
		}
	}
	function Fl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Tp(e.type) || e.tag === 4;
	}
	function Il(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Fl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Tp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = xn)), Ol(e, r), I = !0;
		else if (i !== 4 && (i === 27 && (Ol(e, r), r = null, Tp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Ol(e, r), I = !0;
		else if (i !== 4 && (i === 27 && (Ol(e, r), r = null, Tp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Rl(e, t, n, r), e = e.sibling; e !== null;) Rl(e, t, n, r), e = e.sibling;
	}
	function zl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			ap(t, r, n), t[Tt] = e, t[Et] = n;
		} catch (t) {
			hf(e, e.return, t);
		}
	}
	var Bl = !1, Vl = null;
	function Hl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Bl = !0);
	}
	var Ul = null;
	function Wl() {
		var e = Ul;
		return Ul = null, e;
	}
	var Gl = 0;
	function Kl(e, t, n, r, i) {
		return Gl = 0, ql(e.child, t, n, r, i);
	}
	function ql(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = jp(o);
					r.push(s), s.view && (a = !0);
				} else a || jp(o).view && (a = !0);
				Bl = !0, Op(o, Gl === 0 ? t : t + "_" + Gl, n), Gl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || ql(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Jl(e, t) {
		for (; e !== null;) e.tag === 5 ? kp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Jl(e.child, t), e = e.sibling;
	}
	function Yl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Yl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = Si(t.default, t.share), t !== "none" && (Kl(e, n, t, null, !1) || Jl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Xl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = bi(r, n), a = Si(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Yl(e) : Kl(e, i, a, null, !1) ? (Yl(e), n.paired || t || Pd(e, r.onEnter)) : Jl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Xl(e, t), e = e.sibling;
		else Yl(e);
	}
	function Zl(e) {
		if (Vl !== null && Vl.size !== 0) {
			var t = Vl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Si(n.default, n.share);
								if (a !== "none" && (Kl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Pd(e, n.onShare)) : Jl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Zl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Ql(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = bi(t, e.stateNode), r = Vl === null ? void 0 : Vl.get(n), i = Si(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Kl(e, n, i, null, !1) ? r === void 0 ? Pd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Vl.delete(n), Pd(e, t.onShare)) : Jl(e.child, !1)), Vl !== null && Zl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ql(e), e = e.sibling;
		else Vl !== null && Zl(e);
	}
	function $l(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = bi(t, e.stateNode);
				t = Si(t.default, t.update), e.flags &= -5, t !== "none" && Kl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && $l(e);
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Jl(e.child, !1));
				}
				eu(e);
			}
			e = e.sibling;
		}
	}
	function tu(e) {
		if (e.tag === 30) e.stateNode.paired = null, Jl(e.child, !1), eu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) tu(e), e = e.sibling;
		else eu(e);
	}
	function nu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Jl(e.child, !1) : e.subtreeFlags & 33554432 && nu(e), e = e.sibling;
	}
	function ru(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Gl < a.length) {
					var l = a[Gl], u = jp(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Op(c, Gl === 0 ? n : n + "_" + Gl, i), s && e.flags & 4 || (Ul === null && (Ul = []), Ul.push(c, Gl === 0 ? r : r + "_" + Gl, t.memoizedProps)), Gl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ru(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function iu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = bi(n, r), a = Si(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Mp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Gl = 0, i = ru(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Pd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && iu(e, t);
			e = e.sibling;
		}
	}
	var au = !1, W = !1, ou = !1, su = !1, cu = typeof WeakSet == "function" ? WeakSet : Set, lu = null, uu = !1, du = !1, fu = !1, pu = !1;
	function mu(e, t, n) {
		if (e = e.containerInfo, up = vh, e = Xr(e), Zr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (dp = {
			focusedElem: e,
			selectionRange: r
		}, vh = !1, n = (n & 335544064) === n, lu = t, t = n ? 9270 : 1024; lu !== null;) {
			if (e = lu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Ql(r[a]);
			if (e.alternate === null && e.flags & 2) n && Hl(e), hu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Ql(r), hu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Hl(e), hu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, lu = r) : (n && $l(e), hu(n));
			}
		}
		Vl = null;
	}
	function hu(e) {
		for (; lu !== null;) {
			var t = lu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Cc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							hf(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) am(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								am(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = bi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = Si(a.default, a.update), a !== "none" && Kl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, lu = r;
				break;
			}
			lu = t.return;
		}
	}
	function gu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Iu(e, n), r & 4 && Sl(5, n);
				break;
			case 1:
				if (Iu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						hf(n, n.return, e);
					}
					else {
						var i = Cc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							hf(n, n.return, e);
						}
					}
				}
				r & 64 && wl(n), r & 512 && El(n, n.return);
				break;
			case 3:
				if (Iu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Do(e, t);
					} catch (e) {
						hf(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && zl(n);
			case 26:
			case 5:
				Iu(e, n), t === null && r & 4 && Nl(n), r & 512 && El(n, n.return);
				break;
			case 12:
				Iu(e, n);
				break;
			case 31:
				Iu(e, n), r & 4 && Tu(e, n);
				break;
			case 13:
				Iu(e, n), r & 4 && Eu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = yf.bind(null, n), dm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || au, !r) {
					var a = t !== null && t.memoizedState !== null || W;
					t = au, i = W, au = r, (W = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Ru(e, n, r)) : Iu(e, n), au = t, W = i;
				}
				break;
			case 30:
				Iu(e, n), r & 512 && El(n, n.return);
				break;
			case 7: r & 512 && El(n, n.return);
			default: Iu(e, n);
		}
	}
	function _u(e, t) {
		for (e = e.child; e !== null;) vu(e, t), e = e.sibling;
	}
	function vu(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					hf(e, e.return, t);
				}
				yu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, I = !0;
				} catch (t) {
					hf(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Dp(s, !0) : Dp(e.stateNode, !1);
				} catch (t) {
					hf(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && _u(e, t);
				break;
			default: _u(e, t);
		}
	}
	function yu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						vu(n, r);
						break a;
					case 22:
						n.memoizedState === null && yu(n, r);
						break a;
					default: yu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function bu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, bu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Pt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var xu = null, Su = !1;
	function Cu(e, t, n) {
		for (n = n.child; n !== null;) wu(e, t, n), n = n.sibling;
	}
	function wu(e, t, n) {
		if ($e && typeof $e.onCommitFiberUnmount == "function") try {
			$e.onCommitFiberUnmount(Qe, n);
		} catch {}
		switch (n.tag) {
			case 26:
				W || Dl(n, t), Cu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !W && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				W || Dl(n, t), Al(n);
				var r = xu, i = Su;
				Tp(n.type) && (xu = n.stateNode, Su = !1), Cu(e, t, n), ym(n.stateNode, n.type, n.memoizedProps), xu = r, Su = i;
				break;
			case 5: W || Dl(n, t), Al(n);
			case 6:
				if (n.tag === 6 && Al(n), r = xu, i = Su, xu = null, Cu(e, t, n), xu = r, Su = i, xu !== null) {
					if (Su) try {
						(xu.nodeType === 9 ? xu.body : xu.nodeName === "HTML" ? xu.ownerDocument.body : xu).removeChild(n.stateNode), I = !0;
					} catch (e) {
						hf(n, t, e);
					}
					else try {
						xu.removeChild(n.stateNode), I = !0;
					} catch (e) {
						hf(n, t, e);
					}
				}
				break;
			case 18:
				xu !== null && (Su ? (e = xu, Ep(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Wh(e)) : Ep(xu, n.stateNode));
				break;
			case 4:
				r = xu, i = Su, xu = n.stateNode.containerInfo, Su = !0, Cu(e, t, n), xu = r, Su = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Cl(2, n, t), W || Cl(4, n, t), Cu(e, t, n);
				break;
			case 1:
				W || (Dl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Tl(n, t, r)), Cu(e, t, n);
				break;
			case 21:
				Cu(e, t, n);
				break;
			case 22:
				W = (r = W) || n.memoizedState !== null, Cu(e, t, n), W = r;
				break;
			case 30:
				Dl(n, t), Cu(e, t, n);
				break;
			case 7:
				W || Dl(n, t), Cu(e, t, n);
				break;
			default: Cu(e, t, n);
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Wh(e);
			} catch (e) {
				hf(t, t.return, e);
			}
		}
	}
	function Eu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Wh(e);
		} catch (e) {
			hf(t, t.return, e);
		}
	}
	function Du(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new cu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new cu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Ou(e, t) {
		var n = Du(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = bf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ku(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Tp(l.type)) {
							xu = l.stateNode, Su = !1;
							break a;
						}
						break;
					case 5:
						xu = l.stateNode, Su = !1;
						break a;
					case 3:
					case 4:
						xu = l.stateNode.containerInfo, Su = !0;
						break a;
				}
				l = l.return;
			}
			if (xu === null) throw Error(i(160));
			wu(s, c, o), xu = null, Su = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ju(t, e, n), t = t.sibling;
	}
	var Au = null;
	function ju(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				ku(t, e, n), Mu(e), a & 4 && (Cl(3, e, e.return), Sl(3, e), Cl(5, e, e.return));
				break;
			case 1:
				ku(t, e, n), Mu(e), a & 512 && (W || r === null || Dl(r, r.return)), a & 64 && au && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Au, ku(t, e, n), Mu(e), a & 512 && (W || r === null || Dl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (au) e.stateNode = hp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Mt] || r[Tt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), ap(r, t, n), r[Tt] = e, zt(r), t = r;
												break a;
											case "link":
												if (o = qm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), ap(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = qm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), ap(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Tt] = e, zt(r), t = r;
									}
									e.stateNode = t;
								}
							} else au || Jm(o, e.type, e.stateNode);
						} else e.stateNode = Um(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Pl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || W || t.parentNode.removeChild(t)) : a.count--, n === null ? au || Jm(o, e.type, e.stateNode) : Um(o, n, e.memoizedProps));
				}
				break;
			case 27:
				ku(t, e, n), Mu(e), a & 512 && (W || r === null || Dl(r, r.return)), r !== null && a & 4 && Pl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = ou, ou = !1, ku(t, e, n), ou = o, Mu(e), a & 512 && (W || r === null || Dl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						pn(t, ""), I = !0;
					} catch (t) {
						hf(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Pl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (su = !0);
				break;
			case 6:
				if (ku(t, e, n), Mu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, I = !0;
					} catch (t) {
						hf(e, e.return, t);
					}
				}
				break;
			case 3:
				if (I = !1, Km = null, o = Au, Au = Cm(t.containerInfo), ku(t, e, n), Au = o, Mu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Wh(t.containerInfo);
				} catch (t) {
					hf(e, e.return, t);
				}
				su && (su = !1, Nu(e)), I = !1;
				break;
			case 4:
				a = ou, ou = au, r = Yt(), o = Au, Au = Cm(e.stateNode.containerInfo), ku(t, e, n), Mu(e), Au = o, I && du && (fu = !0), I = r, ou = a;
				break;
			case 12:
				ku(t, e, n), Mu(e);
				break;
			case 31:
				ku(t, e, n), Mu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ou(e, t)));
				break;
			case 13:
				ku(t, e, n), Mu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (hd = Ue()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ou(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = au, l = W, u = ou;
				au = c || o, ou = u || o, W = l || s, ku(t, e, n), W = l, ou = u, au = c, Mu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || au || W || (t = s || W, n = au, r = W, au = o || au, W = t, Lu(e, 2), au = n, W = r), !o && ou || _u(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ou(e, n))));
				break;
			case 19:
				ku(t, e, n), Mu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ou(e, t)));
				break;
			case 30:
				a & 512 && (W || r === null || Dl(r, r.return)), a = Yt(), o = du, s = (n & 335544064) === n, c = e.memoizedProps, du = s && Si(c.default, c.update) !== "none", ku(t, e, n), Mu(e), s && r !== null && I && (e.flags |= 4), du = o, I = a;
				break;
			case 21: break;
			case 7: a & 512 && (W || r === null || Dl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: ku(t, e, n), Mu(e);
		}
	}
	function Mu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Fl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Ml(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (jl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Rl(e, Il(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (pn(l, ""), n.flags &= -33), Rl(e, Il(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Ll(e, Il(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				hf(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Nu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Nu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, vh = !0, t.reset(), vh = !1), e = e.sibling;
		}
	}
	function Pu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Fu(t, e), t = t.sibling;
		else iu(t, !1);
	}
	function Fu(e, t) {
		var n = e.alternate;
		if (n === null) Xl(e, !1);
		else switch (e.tag) {
			case 3:
				if (pu = uu = !1, Wl(), Pu(t, e), !uu && !fu) {
					if (e = Ul, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						kp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), pu = !0;
				}
				Ul = null;
				break;
			case 5:
				Pu(t, e);
				break;
			case 4:
				r = uu, uu = !1, Pu(t, e), uu && (fu = !0), uu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Pu(t, e) : Xl(e, !1));
				break;
			case 30:
				r = uu, i = Wl(), uu = !1, Pu(t, e), uu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = bi(a, o), o = bi(n.memoizedProps, o);
				var s = Si(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Gl = 0, t = ru(e, n, t, o, s, a, !0), Gl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Pd(e, e.memoizedProps.onUpdate), Ul = i) : i !== null && (i.push.apply(i, Ul), Ul = i), uu = e.flags & 32 ? !0 : r;
				break;
			default: Pu(t, e);
		}
	}
	function Iu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) gu(e, t.alternate, t), t = t.sibling;
	}
	function Lu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Cl(4, n, n.return), Lu(n, r);
					break;
				case 1:
					Dl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Tl(n, n.return, i), Lu(n, r);
					break;
				case 27: r & 2 && ym(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Dl(n, n.return), n.tag !== 5 && n.tag !== 27 || Al(n), Lu(n, r);
					break;
				case 6:
					Al(n);
					break;
				case 26:
					Dl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || W || i.parentNode.removeChild(i), Lu(n, r);
					break;
				case 22:
					n.memoizedState === null && Lu(n, r);
					break;
				case 30:
					Dl(n, n.return), Lu(n, r);
					break;
				case 7: Dl(n, n.return);
				default: Lu(n, r);
			}
			e = e.sibling;
		}
	}
	function Ru(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ru(i, a, n), Sl(4, a);
					break;
				case 1:
					if (Ru(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						hf(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Eo(l[i], c);
						} catch (e) {
							hf(r, r.return, e);
						}
					}
					s && o & 64 && wl(a), El(a, a.return);
					break;
				case 27: n & 2 && zl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || kl(a), Ru(i, a, n), s && r === null && o & 4 && Nl(a), El(a, a.return);
					break;
				case 6:
					kl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || au || Jm(Cm(c.ownerDocument), a.type, c), Ru(i, a, n), s && r === null && o & 4 && Nl(a), El(a, a.return);
					break;
				case 12:
					Ru(i, a, n);
					break;
				case 31:
					Ru(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 13:
					Ru(i, a, n), s && o & 4 && Eu(i, a);
					break;
				case 22:
					a.memoizedState === null && Ru(i, a, n), El(a, a.return);
					break;
				case 30:
					Ru(i, a, n), El(a, a.return);
					break;
				case 7: El(a, a.return);
				default: Ru(i, a, n);
			}
			t = t.sibling;
		}
	}
	function zu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Fa(n));
	}
	function Bu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Fa(e));
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Hu(e, t, n, r), t = t.sibling;
		else i && nu(t);
	}
	function Hu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && tu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Vu(e, t, n, r), a & 2048 && Sl(9, t);
				break;
			case 1:
				Vu(e, t, n, r);
				break;
			case 3:
				Vu(e, t, n, r), i && pu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Fa(a)));
				break;
			case 12:
				if (a & 2048) {
					Vu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						hf(t, t.return, e);
					}
				} else Vu(e, t, n, r);
				break;
			case 31:
				Vu(e, t, n, r);
				break;
			case 13:
				Vu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && tu(t), o._visibility & 2 ? Vu(e, t, n, r) : (o._visibility |= 2, Uu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && tu(s), o._visibility & 2 ? Vu(e, t, n, r) : G(e, t)), a & 2048 && zu(s, t);
				break;
			case 24:
				Vu(e, t, n, r), a & 2048 && Bu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Jl(a.child, !0), Jl(t.child, !0))), Vu(e, t, n, r);
				break;
			default: Vu(e, t, n, r);
		}
	}
	function Uu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Uu(a, o, s, c, i), Sl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Uu(a, o, s, c, i)) : u._visibility & 2 ? Uu(a, o, s, c, i) : G(a, o), i && l & 2048 && zu(o.alternate, o);
					break;
				case 24:
					Uu(a, o, s, c, i), i && l & 2048 && Bu(o.alternate, o);
					break;
				default: Uu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function G(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					G(n, r), i & 2048 && zu(r.alternate, r);
					break;
				case 24:
					G(n, r), i & 2048 && Bu(r.alternate, r);
					break;
				default: G(n, r);
			}
			t = t.sibling;
		}
	}
	var Wu = 8192;
	function Gu(e, t, n) {
		if (e.subtreeFlags & Wu) for (e = e.child; e !== null;) Ku(e, t, n), e = e.sibling;
	}
	function Ku(e, t, n) {
		switch (e.tag) {
			case 26:
				Gu(e, t, n), e.flags & Wu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && $m(n, e)) : eh(n, Au, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Gu(e, t, n), e.flags & Wu && (e = e.stateNode, (t & 335544128) === t && $m(n, e));
				break;
			case 3:
			case 4:
				var r = Au;
				Au = Cm(e.stateNode.containerInfo), Gu(e, t, n), Au = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wu, Wu = 16777216, Gu(e, t, n), Wu = r) : Gu(e, t, n));
				break;
			case 30:
				if ((e.flags & Wu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Vl === null && (Vl = /* @__PURE__ */ new Map()), Vl.set(r, i);
				}
				Gu(e, t, n);
				break;
			default: Gu(e, t, n);
		}
	}
	function qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ju(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				lu = r, Zu(r, e);
			}
			qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yu(e), e = e.sibling;
	}
	function Yu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e), e.flags & 2048 && Cl(9, e, e.return);
				break;
			case 3:
				Ju(e);
				break;
			case 12:
				Ju(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xu(e)) : Ju(e);
				break;
			default: Ju(e);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				lu = r, Zu(r, e);
			}
			qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Cl(8, t, t.return), Xu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xu(t));
					break;
				default: Xu(t);
			}
			e = e.sibling;
		}
	}
	function Zu(e, t) {
		for (; lu !== null;) {
			var n = lu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Cl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Fa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, lu = r;
			else a: for (n = e; lu !== null;) {
				r = lu;
				var i = r.sibling, a = r.return;
				if (bu(r), r === n) {
					lu = null;
					break a;
				}
				if (i !== null) {
					i.return = a, lu = i;
					break a;
				}
				lu = a;
			}
		}
	}
	var Qu = {
		getCacheForType: function(e) {
			var t = Da(Na), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Da(Na).controller.signal;
		}
	}, $u = typeof WeakMap == "function" ? WeakMap : Map, K = 0, ed = null, q = null, J = 0, Y = 0, td = null, nd = !1, rd = !1, id = !1, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = 0, fd = null, pd = null, md = !1, hd = 0, gd = 0, _d = Infinity, vd = null, yd = null, bd = 0, xd = null, Sd = null, Cd = 0, wd = 0, Td = null, Ed = null, Dd = null, Od = null, kd = null, Ad = 0, jd = null;
	function Md() {
		return K & 2 && J !== 0 ? J & -J : N.T === null ? St() : If();
	}
	function Nd() {
		if (ud === 0) {
			if (!(J & 536870912) || R) {
				var e = ot;
				ot <<= 1, !(ot & 3932160) && (ot = 262144), ud = e;
			} else ud = 536870912;
		}
		return e = No.current, e !== null && (e.flags |= 32), ud;
	}
	function Pd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Lp(bi(e.memoizedProps, n))), Od === null && (Od = []), Od.push(t.bind(null, r));
		}
	}
	function Fd(e, t, n) {
		(e === ed && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (Hd(e, 0), zd(e, J, ud, !1)), ht(e, n), K & 2 && e === ed || (e === ed && (!(K & 2) && (cd |= n), od === 4 && zd(e, J, ud, !1)), Of(e));
	}
	function Id(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || ut(e, t), a = r ? Xd(e, t) : Jd(e, t, !0), o = r;
		do {
			if (a === 0) {
				rd && !r && zd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Rd(n)) a = Jd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = fd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Hd(c, s).flags |= 256), s = Jd(c, s, !1), s !== 2 && s !== 6) {
								if (id && !l) {
									c.errorRecoveryDisabledLanes |= o, cd |= o, a = 4;
									break a;
								}
								o = pd, pd = a, o !== null && (pd === null ? pd = o : pd.push.apply(pd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Hd(e, 0), zd(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							zd(r, t, ud, !nd);
							break a;
						case 2:
							pd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = hd + 300 - Ue(), 10 < a)) {
						if (zd(r, t, ud, !nd), lt(r, 0, !0) !== 0) break a;
						Cd = t, r.timeoutHandle = yp(Ld.bind(null, r, n, pd, vd, md, t, ud, cd, dd, nd, o, "Throttled", -0, 0), a);
						break a;
					}
					Ld(r, n, pd, vd, md, t, ud, cd, dd, nd, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Of(e);
	}
	function Ld(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: xn
		}, Vl = null, Ku(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = ih.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? hd - Ue() : (a & 4194048) === a ? gd - Ue() : 0, m = nh(d, m), m !== null) ? (Cd = a, e.cancelPendingCommit = m(rf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), zd(e, a, o, !l)) : rf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Rd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Wr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function zd(e, t, n, r) {
		t = dt(e, t), t &= ~ld, t &= ~cd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - tt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && _t(e, n, t);
	}
	function Bd() {
		return K & 6 ? !0 : (kf(0, !1), !1);
	}
	function Vd() {
		if (q !== null) {
			if (Y === 0) var e = q.return;
			else e = q, ya = va = null, os(e), so = null, co = 0, e = q;
			for (; e !== null;) xl(e.alternate, e), e = e.return;
			q = null;
		}
	}
	function Hd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, bp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cd = 0, Vd(), ed = e, q = n = Li(e.current, null), J = t, Y = 0, td = null, nd = !1, rd = ut(e, t), id = !1, dd = ud = ld = cd = sd = od = 0, pd = fd = null, md = !1, ad = dt(e, t), Di(), n;
	}
	function Ud(e, t) {
		V = null, N.H = hc, t === Za || t === $a ? (t = ao(), Y = 3) : t === Qa ? (t = ao(), Y = 4) : Y = t === Nc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, td = t, q === null && (od = 1, Dc(e, Gi(t, e.current)));
	}
	function Wd() {
		var e = No.current;
		return e === null ? !0 : (J & 4194048) === J ? Po === null : (J & 62914560) === J || J & 536870912 ? e === Po : !1;
	}
	function Gd() {
		var e = N.H;
		return N.H = hc, e === null ? hc : e;
	}
	function Kd() {
		var e = N.A;
		return N.A = Qu, e;
	}
	function qd() {
		od = 4, nd || (J & 4194048) !== J && No.current !== null || (rd = !0), !(sd & 134217727) && !(cd & 134217727) || ed === null || zd(ed, J, ud, !1);
	}
	function Jd(e, t, n) {
		var r = K;
		K |= 2;
		var i = Gd(), a = Kd();
		(ed !== e || J !== t) && (vd = null, Hd(e, t)), t = !1;
		var o = od;
		a: do
			try {
				if (Y !== 0 && q !== null) {
					var s = q, c = td;
					switch (Y) {
						case 8:
							Vd(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							No.current === null && (t = !0);
							var l = Y;
							if (Y = 0, td = null, ef(e, s, c, l), n && rd) {
								o = 0;
								break a;
							}
							break;
						default: l = Y, Y = 0, td = null, ef(e, s, c, l);
					}
				}
				Yd(), o = od;
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ya = va = null, K = r, N.H = i, N.A = a, q === null && (ed = null, J = 0, Di()), o;
	}
	function Yd() {
		for (; q !== null;) Qd(q);
	}
	function Xd(e, t) {
		var n = K;
		K |= 2;
		var r = Gd(), a = Kd();
		ed !== e || J !== t ? (vd = null, _d = Ue() + 500, Hd(e, t)) : rd = ut(e, t);
		a: do
			try {
				if (Y !== 0 && q !== null) {
					t = q;
					var o = td;
					b: switch (Y) {
						case 1:
							Y = 0, td = null, ef(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (to(o)) {
								Y = 0, td = null, $d(t);
								break;
							}
							t = function() {
								Y !== 2 && Y !== 9 || ed !== e || (Y = 7), Of(e);
							}, o.then(t, t);
							break a;
						case 3:
							Y = 7;
							break a;
						case 4:
							Y = 5;
							break a;
						case 7:
							to(o) ? (Y = 0, td = null, $d(t)) : (Y = 0, td = null, ef(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (q.tag) {
								case 26: s = q.memoizedState;
								case 5:
								case 27:
									var c = q;
									if (s ? Zm(s) : c.stateNode.complete) {
										Y = 0, td = null;
										var l = c.sibling;
										if (l !== null) q = l;
										else {
											var u = c.return;
											u === null ? q = null : (q = u, tf(u));
										}
										break b;
									}
							}
							Y = 0, td = null, ef(e, t, o, 5);
							break;
						case 6:
							Y = 0, td = null, ef(e, t, o, 6);
							break;
						case 8:
							Vd(), od = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Zd();
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return ya = va = null, N.H = r, N.A = a, K = n, q === null ? (ed = null, J = 0, Di(), od) : 0;
	}
	function Zd() {
		for (; q !== null && !Ve();) Qd(q);
	}
	function Qd(e) {
		var t = fl(e.alternate, e, ad);
		e.memoizedProps = e.pendingProps, t === null ? tf(e) : q = t;
	}
	function $d(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = qc(n, t, t.pendingProps, t.type, void 0, J);
				break;
			case 11:
				t = qc(n, t, t.pendingProps, t.type.render, t.ref, J);
				break;
			case 5:
				os(t);
				var r = t;
				r === oa && (R ? (fa(r), r.tag === 5 && r.stateNode != null && (L = r.stateNode)) : (fa(r), R = !0));
			default: xl(n, t), t = q = Ri(t, ad), t = fl(n, t, ad);
		}
		e.memoizedProps = e.pendingProps, t === null ? tf(e) : q = t;
	}
	function ef(e, t, n, r) {
		ya = va = null, os(t), so = null, co = 0;
		var i = t.return;
		try {
			if (Mc(e, i, t, n, J)) {
				od = 1, Dc(e, Gi(n, e.current)), q = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw q = i, t;
			od = 1, Dc(e, Gi(n, e.current)), q = null;
			return;
		}
		t.flags & 32768 ? (R || r === 1 ? e = !0 : rd || J & 536870912 ? e = !1 : (nd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = No.current, r !== null && r.tag === 13 && (r.flags |= 16384))), nf(t, e)) : tf(t);
	}
	function tf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				nf(t, nd);
				return;
			}
			e = t.return;
			var n = yl(t.alternate, t, ad);
			if (n !== null) {
				q = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				q = t;
				return;
			}
			q = t = e;
		} while (t !== null);
		od === 0 && (od = 5);
	}
	function nf(e, t) {
		do {
			var n = bl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, q = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				q = e;
				return;
			}
			q = e = n;
		} while (e !== null);
		od = 6, q = null;
	}
	function rf(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			ff();
		while (bd !== 0);
		if (K & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === ed && (q = ed = null, J = 0), Sd = t, xd = e, Cd = n, Td = a, Ed = r, af(e, t, n, s, c, l, f);
		}
	}
	function af(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (wd = s, s |= Ei, gt(e, n, s, r, i, a), Od = null, (n & 335544064) === n ? (kd = Ra(e), r = 10262) : (kd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, xf(qe, function() {
			return pf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Bl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = N.T, N.T = null, i = P.p, P.p = 2, a = K, K |= 4;
			try {
				mu(e, t, n);
			} finally {
				K = a, P.p = i, N.T = r;
			}
		}
		bd = 1, Bl ? Dd = Fp(o, e.containerInfo, kd, cf, lf, sf, uf, pf, of, null, null) : (cf(), lf(), uf());
	}
	function of(e) {
		if (bd !== 0) {
			var t = xd.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function sf() {
		bd === 3 && (bd = 0, Fu(Sd, xd), bd = 4);
	}
	function cf() {
		if (bd === 1) {
			bd = 0;
			var e = xd, t = Sd, n = Cd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = N.T, N.T = null;
				var i = P.p;
				P.p = 2;
				var a = K;
				K |= 4;
				try {
					du = fu = !1, ju(t, e, n), n = dp;
					var o = Xr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Yr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Zr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Jr(s, h), v = Jr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					vh = !!up, dp = up = null;
				} finally {
					K = a, P.p = i, N.T = r;
				}
			}
			e.current = t, bd = 2;
		}
	}
	function lf() {
		if (bd === 2) {
			bd = 0;
			var e = xd, t = Sd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = N.T, N.T = null;
				var r = P.p;
				P.p = 2;
				var i = K;
				K |= 4;
				try {
					gu(e, t.alternate, t);
				} finally {
					K = i, P.p = r, N.T = n;
				}
			}
			bd = 3;
		}
	}
	function uf() {
		if (bd === 4 || bd === 3) {
			bd = 0;
			var e = Dd;
			Dd = null, He();
			var t = xd, n = Sd, r = Cd, i = Ed, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? bd = 5 : (bd = 0, Sd = xd = null, df(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (yd = null), xt(r), n = n.stateNode, $e && typeof $e.onCommitFiberRoot == "function") try {
				$e.onCommitFiberRoot(Qe, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = N.T, a = P.p, P.p = 2, N.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					N.T = n, P.p = a;
				}
			}
			if (i = Od, o = kd, kd = null, i !== null && (Od = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Cd & 3 && ff(), Of(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === jd ? Ad++ : (Ad = 0, jd = t) : (Ad = 0, jd = null), kf(0, !1);
		}
	}
	function df(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Fa(t)));
	}
	function ff() {
		return Dd !== null && (Dd.skipTransition(), Dd = null), cf(), lf(), uf(), pf();
	}
	function pf() {
		if (bd !== 5) return !1;
		var e = xd, t = wd;
		wd = 0;
		var n = xt(Cd), r = N.T, a = P.p;
		try {
			P.p = 32 > n ? 32 : n, N.T = null, n = Td, Td = null;
			var o = xd, s = Cd;
			if (bd = 0, Sd = xd = null, Cd = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, Yu(o.current), Hu(o, o.current, s, n), K = c, kf(0, !1), $e && typeof $e.onPostCommitFiberRoot == "function") try {
				$e.onPostCommitFiberRoot(Qe, o);
			} catch {}
			return !0;
		} finally {
			P.p = a, N.T = r, df(e, t);
		}
	}
	function mf(e, t, n) {
		t = Gi(n, t), t = kc(e.stateNode, t, 2), e = bo(e, t, 2), e !== null && (ht(e, 2), Of(e));
	}
	function hf(e, t, n) {
		if (e.tag === 3) mf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				mf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yd === null || !yd.has(r))) {
					e = Gi(n, e), n = Ac(2), r = bo(t, n, 2), r !== null && (jc(n, r, t, e), ht(r, 2), Of(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function gf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $u();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (id = !0, i.add(n), e = _f.bind(null, e, t, n), t.then(e, e));
	}
	function _f(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, ed === e && (J & n) === n && (od === 4 || od === 3 && (J & 62914560) === J && 300 > Ue() - hd ? K & 2 ? ld |= n : Hd(e, 0) : ld |= n, dd === J && (dd = 0)), Of(e);
	}
	function vf(e, t) {
		t === 0 && (t = pt()), e = Ai(e, t), e !== null && (ht(e, t), Of(e));
	}
	function yf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), vf(e, n);
	}
	function bf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), vf(e, n);
	}
	function xf(e, t) {
		return ze(e, t);
	}
	var Sf = null, Cf = null, wf = !1, Tf = !1, Ef = !1, Df = 0;
	function Of(e) {
		e !== Cf && e.next === null && (Cf === null ? Sf = Cf = e : Cf = Cf.next = e), Tf = !0, wf || (wf = !0, Ff());
	}
	function kf(e, t) {
		if (!Ef && Tf) {
			Ef = !0;
			do
				for (var n = !1, r = Sf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - tt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Pf(r, a));
						} else a = J, a = lt(r, r === ed ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || ut(r, a) || (n = !0, Pf(r, a));
					}
					r = r.next;
				}
			while (n);
			Ef = !1;
		}
	}
	function Af() {
		jf();
	}
	function jf() {
		Tf = wf = !1;
		var e = 0;
		Df !== 0 && vp() && (e = Df);
		for (var t = Ue(), n = null, r = Sf; r !== null;) {
			var i = r.next, a = Mf(r, t);
			a === 0 ? (r.next = null, n === null ? Sf = i : n.next = i, i === null && (Cf = n)) : (n = r, (e !== 0 || a & 3) && (Tf = !0)), r = i;
		}
		bd !== 0 && bd !== 5 || kf(e, !1), Df !== 0 && (Df = 0);
	}
	function Mf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - tt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ft(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = ed, n = J, n = lt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Be(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || ut(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Be(r), xt(n)) {
				case 2:
				case 8:
					n = Ke;
					break;
				case 32:
					n = qe;
					break;
				case 268435456:
					n = Ye;
					break;
				default: n = qe;
			}
			return r = Nf.bind(null, e), n = ze(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Be(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Nf(e, t) {
		if (bd !== 0 && bd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (ff() && e.callbackNode !== n) return null;
		var r = J;
		return r = lt(e, e === ed ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Id(e, r, t), Mf(e, Ue()), e.callbackNode != null && e.callbackNode === n ? Nf.bind(null, e) : null);
	}
	function Pf(e, t) {
		if (ff()) return null;
		Id(e, t, !0);
	}
	function Ff() {
		Cp(function() {
			K & 6 ? ze(Ge, Af) : jf();
		});
	}
	function If() {
		if (Df === 0) {
			var e = Va;
			e === 0 && (e = at, at <<= 1, !(at & 261888) && (at = 256)), Df = e;
		}
		return Df;
	}
	function Lf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : bn(e);
	}
	function Rf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Lf((i[Et] || null).action), o = r.submitter;
			o && (t = (t = o[Et] || null) ? Lf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Hn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Df !== 0) {
								var e = new FormData(i, o);
								tc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), tc(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var zf = 0; zf < _i.length; zf++) {
		var Bf = _i[zf];
		vi(Bf.toLowerCase(), "on" + (Bf[0].toUpperCase() + Bf.slice(1)));
	}
	vi(li, "onAnimationEnd"), vi(ui, "onAnimationIteration"), vi(di, "onAnimationStart"), vi("dblclick", "onDoubleClick"), vi("focusin", "onFocus"), vi("focusout", "onBlur"), vi(fi, "onTransitionRun"), vi(pi, "onTransitionStart"), vi(mi, "onTransitionCancel"), vi(hi, "onTransitionEnd"), Wt("onMouseEnter", ["mouseout", "mouseover"]), Wt("onMouseLeave", ["mouseout", "mouseover"]), Wt("onPointerEnter", ["pointerout", "pointerover"]), Wt("onPointerLeave", ["pointerout", "pointerover"]), Ut("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Ut("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Ut("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Ut("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Ut("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Ut("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Vf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Hf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vf));
	function Uf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Ci(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Ci(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function X(e, t) {
		var n = t[Ot];
		n === void 0 && (n = t[Ot] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (qf(t, e, 2, !1), n.add(r));
	}
	function Wf(e, t, n) {
		var r = 0;
		t && (r |= 4), qf(n, e, r, t);
	}
	var Gf = "_reactListening" + Math.random().toString(36).slice(2);
	function Kf(e) {
		if (!e[Gf]) {
			e[Gf] = !0, Vt.forEach(function(t) {
				t !== "selectionchange" && (Hf.has(t) || Wf(t, !1, e), Wf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Gf] || (t[Gf] = !0, Wf("selectionchange", !1, t));
		}
	}
	function qf(e, t, n, r) {
		switch (Th(t)) {
			case 2:
				var i = yh;
				break;
			case 8:
				i = bh;
				break;
			default: i = xh;
		}
		n = i.bind(null, t, n, e), i = void 0, !jn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Jf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ft(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		On(function() {
			var r = a, i = Cn(n), s = [];
			a: {
				var c = gi.get(e);
				if (c !== void 0) {
					var l = Hn, u = e;
					switch (e) {
						case "keypress": if (Ln(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = or;
							break;
						case "focusin":
							u = "focus", l = Zn;
							break;
						case "focusout":
							u = "blur", l = Zn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Zn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Yn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Xn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = lr;
							break;
						case li:
						case ui:
						case di:
							l = Qn;
							break;
						case hi:
							l = ur;
							break;
						case "scroll":
						case "scrollend":
							l = Wn;
							break;
						case "wheel":
							l = dr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = $n;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = sr;
							break;
						case "submit":
							l = cr;
							break;
						case "toggle":
						case "beforetoggle": l = fr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = kn(m, p), g != null && d.push(Yf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== Sn && (u = n.relatedTarget || n.fromElement) && (Ft(u) || u[Dt])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ft(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Yn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = sr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Lt(c), h = l == null ? u : Lt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ft(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? E(c, l, Zf) : null, c !== null && Qf(s, u, c, d, !1), l !== null && f !== null && Qf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? Lt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Mr;
					else if (Er(c)) {
						if (Nr) _ = Hr;
						else {
							_ = Br;
							var v = zr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && _n(r.elementType) && (_ = Mr) : _ = Vr;
					if (_ &&= _(e, r)) {
						Dr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Lt(r) : window, e) {
					case "focusin":
						(Er(v) || v.contentEditable === "true") && ($r = v, ei = r, ti = null);
						break;
					case "focusout":
						ti = ei = $r = null;
						break;
					case "mousedown":
						ni = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ni = !1, ri(s, n, i);
						break;
					case "selectionchange": if (Qr) break;
					case "keydown":
					case "keyup": ri(s, n, i);
				}
				var y;
				if (mr) b: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break b;
						case "compositionend":
							b = "onCompositionEnd";
							break b;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break b;
					}
					b = void 0;
				}
				else Sr ? br(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (_r && n.locale !== "ko" && (Sr || b !== "onCompositionStart" ? b === "onCompositionEnd" && Sr && (y = In()) : (Nn = i, Pn = "value" in Nn ? Nn.value : Nn.textContent, Sr = !0)), v = Xf(r, b), 0 < v.length && (b = new er(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = xr(n), y !== null && (b.data = y)))), (y = gr ? Cr(e, n) : wr(e, n)) && (b = Xf(r, "onBeforeInput"), 0 < b.length && (v = new er("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Rf(s, e, r, n, i);
			}
			Uf(s, t);
		});
	}
	function Yf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Xf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = kn(e, n), i != null && r.unshift(Yf(e, i, a)), i = kn(e, t), i != null && r.push(Yf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Zf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Qf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = kn(n, a), l != null && o.unshift(Yf(n, l, c))) : i || (l = kn(n, a), l != null && o.push(Yf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var $f = /\r\n?/g, ep = /\u0000|\uFFFD/g;
	function tp(e) {
		return (typeof e == "string" ? e : "" + e).replace($f, "\n").replace(ep, "");
	}
	function np(e, t) {
		return t = tp(t), tp(e) === t;
	}
	function rp(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || pn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && pn(e, "" + r);
				else return;
				break;
			case "className":
				Zt(e, "class", r);
				break;
			case "tabIndex":
				Zt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Zt(e, n, r);
				break;
			case "style":
				gn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Zt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = bn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && rp(e, t, "name", a.name, a, null), rp(e, t, "formEncType", a.formEncType, a, null), rp(e, t, "formMethod", a.formMethod, a, null), rp(e, t, "formTarget", a.formTarget, a, null)) : (rp(e, t, "encType", a.encType, a, null), rp(e, t, "method", a.method, a, null), rp(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = bn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = xn);
				return;
			case "onScroll":
				r != null && X("scroll", e);
				return;
			case "onScrollEnd":
				r != null && X("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = bn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				X("beforetoggle", e), X("toggle", e), Xt(e, "popover", r);
				break;
			case "xlinkActuate":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Qt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Qt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Xt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = vn.get(n) || n, Xt(e, n, r);
			else return;
		}
		I = !0;
	}
	function ip(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				gn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") pn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") pn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && X("scroll", e);
				return;
			case "onScrollEnd":
				r != null && X("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = xn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!Ht.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Et] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					I = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Xt(e, n, r);
				}
				return;
		}
		I = !0;
	}
	function ap(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				X("error", e), X("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: rp(e, t, o, s, n, null);
					}
				}
				a && rp(e, t, "srcSet", n.srcSet, n, null), r && rp(e, t, "src", n.src, n, null);
				return;
			case "input":
				X("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: rp(e, t, r, d, n, null);
					}
				}
				cn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in X("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: rp(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && un(e, !!r, n, !0) : un(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in X("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: rp(e, t, s, c, n, null);
				}
				fn(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: rp(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				X("beforetoggle", e), X("toggle", e), X("cancel", e), X("close", e);
				break;
			case "iframe":
			case "object":
				X("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Vf.length; r++) X(Vf[r], e);
				break;
			case "image":
				X("error", e), X("load", e);
				break;
			case "details":
				X("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": X("error", e), X("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: rp(e, t, u, r, n, null);
				}
				return;
			default: if (_n(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && ip(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && rp(e, t, c, r, n, null));
	}
	var op = {};
	function sp(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || rp(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (I = !0), o = m;
							break;
						case "name":
							m !== f && (I = !0), a = m;
							break;
						case "checked":
							m !== f && (I = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (I = !0), d = m;
							break;
						case "value":
							m !== f && (I = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (I = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && rp(e, t, p, m, r, f);
					}
				}
				sn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || rp(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (I = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (I = !0), c = o;
						break;
					case "multiple": o !== l && (I = !0), s = o;
					default: o !== l && rp(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? un(e, !!n, n ? [] : "", !1) : un(e, !!n, t, !0)) : un(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: rp(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (I = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (I = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && rp(e, t, s, a, r, o);
				}
				dn(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: rp(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (I = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: rp(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && rp(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: rp(e, t, u, p, r, m);
				}
				return;
			default: if (_n(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && ip(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || ip(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && rp(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || rp(e, t, f, p, r, m);
	}
	function cp(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function lp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && cp(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && cp(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var up = null, dp = null;
	function fp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function pp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function mp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function hp(e, t, n, r) {
		return n = fp(n).createElement(e), n[Tt] = r, n[Et] = t, ap(n, e, t), zt(n), n;
	}
	function gp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var _p = null;
	function vp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== _p && (_p = e, !0) : (_p = null, !1);
	}
	var yp = typeof setTimeout == "function" ? setTimeout : void 0, bp = typeof clearTimeout == "function" ? clearTimeout : void 0, xp = typeof Promise == "function" ? Promise : void 0, Sp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : yp, Cp = typeof queueMicrotask == "function" ? queueMicrotask : xp === void 0 ? yp : function(e) {
		return xp.resolve(null).then(e).catch(wp);
	};
	function wp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Tp(e) {
		return e === "head";
	}
	function Ep(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Wh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") bm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, bm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Mt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && bm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Wh(t);
	}
	function Dp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Op(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function kp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Ap(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function jp(e) {
		return Ap(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Mp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Ap(t, n, e);
	}
	function Np(e) {
		return e.documentElement.clientHeight;
	}
	function Pp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Fp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Np(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Qm(f), u > th) {
									s.length = o;
									break;
								}
								f = new Promise(Pp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Ip(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Ip.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Ip.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Ip.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Lp(e) {
		return {
			name: e,
			group: new Ip("group", e),
			imagePair: new Ip("image-pair", e),
			old: new Ip("old", e),
			new: new Ip("new", e)
		};
	}
	function Rp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Rp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Up(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Vp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), p(this._fragmentFiber.child, !1, zp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function zp(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Rp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Up(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Vp(i.optionsOrUseCapture), p(this._fragmentFiber.child, !1, Bp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Bp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Vp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Hp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Up(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Hp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Hp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Rp.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Vp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Vp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Rp.prototype.focus = function(e) {
		p(this._fragmentFiber.child, !0, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag !== 6 && (e = b(e), gm(e, t));
	}
	Rp.prototype.focusLast = function(e) {
		var t = [];
		p(this._fragmentFiber.child, !0, Gp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Wp(t[n], e); n--);
	};
	function Gp(e, t) {
		return t.push(e), !1;
	}
	Rp.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = b(e), e = fp(e).activeElement, e !== null && p(this._fragmentFiber.child, !1, Kp, e, void 0, void 0));
	};
	function Kp(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Rp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, qp, e, void 0, void 0);
	};
	function qp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Rp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), p(this._fragmentFiber.child, !1, Jp, e, void 0, void 0);
			for (var n = t = 0; n < Yp.length; n++) {
				var r = Yp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Yp[t++] = r;
			}
			Yp.length = t;
		}
	};
	function Jp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Yp = [], Xp = !1;
	function Zp(e, t, n) {
		Yp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Xp || (Xp = !0, _m(function() {
			Xp = !1;
			var e = Yp;
			Yp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Rp.prototype.getClientRects = function() {
		var e = [];
		return p(this._fragmentFiber.child, !1, Qp, e, void 0, void 0), e;
	};
	function Qp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Rp.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Rp.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		p(this._fragmentFiber.child, !1, Gp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				a: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break a;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || $p(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function $p(e, t, n, r, i) {
		var a = Ft(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) a: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break a;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			a: {
				for (a = t, t = h(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break a;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = E(n, a, T), t === null ? t = !1 : (p(t, !0, C, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = E(r, a, T), t === null ? t = !1 : (p(t, !0, w, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function em(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Rp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		p(this._fragmentFiber.child, !1, Gp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), em(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), em(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function tm(e, t) {
		return e = b(e), nm(e, t), !1;
	}
	function nm(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function rm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Vp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Yp.length; i++) {
				var a = Yp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Yp[r++] = a);
			}
			Yp.length = r, n.observe(e);
		}), nm(e, t));
	}
	function im(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Vp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Zp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function am(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					am(n), Pt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function om(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Mt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = fm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function sm(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = fm(e.nextSibling), e === null)) return null;
		return e;
	}
	function cm(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = fm(e.nextSibling), e === null)) return null;
		return e;
	}
	function lm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function um(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function dm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function fm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var pm = null;
	function mm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return fm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function hm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function gm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function _m(e) {
		Sp(function() {
			Sp(function(t) {
				return e(t);
			});
		});
	}
	function vm(e, t, n) {
		switch (t = fp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function ym(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && rp(e, t, r, null, op, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === xn && (e.onclick = null), Pt(e);
	}
	function bm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Pt(e);
	}
	var xm = /* @__PURE__ */ new Map(), Sm = /* @__PURE__ */ new Set();
	function Cm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var wm = P.d;
	P.d = {
		f: Tm,
		r: Em,
		D: km,
		C: Am,
		L: jm,
		m: Mm,
		X: Pm,
		S: Nm,
		M: Fm
	};
	function Tm() {
		var e = wm.f(), t = Bd();
		return e || t;
	}
	function Em(e) {
		var t = It(e);
		t !== null && t.tag === 5 && t.type === "form" ? rc(t) : wm.r(e);
	}
	var Dm = typeof document > "u" ? null : document;
	function Om(e, t, n) {
		var r = Dm;
		if (r && typeof t == "string" && t) {
			var i = on(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Sm.has(i) || (Sm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), ap(t, "link", e), zt(t), r.head.appendChild(t)));
		}
	}
	function km(e) {
		wm.D(e), Om("dns-prefetch", e, null);
	}
	function Am(e, t) {
		wm.C(e, t), Om("preconnect", e, t);
	}
	function jm(e, t, n) {
		wm.L(e, t, n);
		var r = Dm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + on(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + on(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + on(n.imageSizes) + "\"]")) : i += "[href=\"" + on(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Lm(e);
					break;
				case "script": a = Vm(e);
			}
			if (!(xm.has(a) || (e = D({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), xm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Rm(a)) || t === "script" && r.querySelector(Hm(a))))) {
				var o = r.createElement("link");
				ap(o, "link", e), t === "style" && (o[Nt] = !0, o.onload = o.onerror = function() {
					Bt(o);
				}), zt(o), r.head.appendChild(o);
			}
		}
	}
	function Mm(e, t) {
		wm.m(e, t);
		var n = Dm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + on(r) + "\"][href=\"" + on(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Vm(e);
			}
			if (!xm.has(a) && (e = D({
				rel: "modulepreload",
				href: e
			}, t), xm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Hm(a))) return;
				}
				r = n.createElement("link"), ap(r, "link", e), zt(r), n.head.appendChild(r);
			}
		}
	}
	function Nm(e, t, n) {
		wm.S(e, t, n);
		var r = Dm;
		if (r && e) {
			var i = Rt(r).hoistableStyles, a = Lm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Rm(a))) s.loading = 5;
				else {
					e = D({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = xm.get(a)) && Wm(e, n);
					var c = o = r.createElement("link");
					zt(c), ap(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Z(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Pm(e, t) {
		wm.X(e, t);
		var n = Dm;
		if (n && e) {
			var r = Rt(n).hoistableScripts, i = Vm(e), a = r.get(i);
			a || (a = n.querySelector(Hm(i)), a || (e = D({
				src: e,
				async: !0
			}, t), (t = xm.get(i)) && Gm(e, t), a = n.createElement("script"), zt(a), ap(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Fm(e, t) {
		wm.M(e, t);
		var n = Dm;
		if (n && e) {
			var r = Rt(n).hoistableScripts, i = Vm(e), a = r.get(i);
			a || (a = n.querySelector(Hm(i)), a || (e = D({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = xm.get(i)) && Gm(e, t), a = n.createElement("script"), zt(a), ap(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Im(e, t, n, r) {
		var a = (a = Te.current) ? Cm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Lm(n.href), t = Rt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Lm(n.href);
					var o = Rt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Rm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = xm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, xm.set(e, o)), Bm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Vm(n), t = Rt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Lm(e) {
		return "href=\"" + on(e) + "\"";
	}
	function Rm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function zm(e) {
		return D({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Bm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Nt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Nt] = !0, t.onload = t.onerror = Bt.bind(null, t), ap(t, "link", n), zt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Vm(e) {
		return "[src=\"" + on(e) + "\"]";
	}
	function Hm(e) {
		return "script[async]" + e;
	}
	function Um(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + on(n.href) + "\"]");
				if (r) return t.instance = r, zt(r), r;
				var a = D({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), zt(r), ap(r, "style", a), Z(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Lm(n.href);
				var o = e.querySelector(Rm(a));
				if (o) return t.state.loading |= 4, t.instance = o, zt(o), o;
				r = zm(n), (a = xm.get(a)) && Wm(r, a), o = (e.ownerDocument || e).createElement("link"), zt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), ap(o, "link", r), t.state.loading |= 4, Z(o, n.precedence, e), t.instance = o;
			case "script": return o = Vm(n.src), (a = e.querySelector(Hm(o))) ? (t.instance = a, zt(a), a) : (r = n, (a = xm.get(o)) && (r = D({}, n), Gm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), zt(a), ap(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Z(r, n.precedence, e));
		return t.instance;
	}
	function Z(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Wm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Gm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Km = null;
	function qm(e, t, n) {
		if (Km === null) {
			var r = /* @__PURE__ */ new Map(), i = Km = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Km, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Mt] || a[Tt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Jm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Ym(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Xm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Zm(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Qm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function $m(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Qm(t), e.suspenseyImages.push(t)), e = ah.bind(e), t.decode().then(e, e));
	}
	function eh(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Lm(r.href), a = t.querySelector(Rm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = ih.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, zt(a);
					return;
				}
				a = t.ownerDocument || t, r = zm(r), (i = xm.get(i)) && Wm(r, i), a = a.createElement("link"), zt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), ap(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = ih.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var th = 0;
	function nh(e, t) {
		return e.stylesheets && e.count === 0 && sh(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && sh(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && th === 0 && (th = 62500 * lp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && sh(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > th ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function rh(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) sh(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function ih() {
		this.count--, rh(this);
	}
	function ah() {
		this.imgCount--, rh(this);
	}
	var oh = null;
	function sh(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, oh = /* @__PURE__ */ new Map(), t.forEach(ch, e), oh = null, ih.call(e));
	}
	function ch(e, t) {
		if (!(t.state.loading & 4)) {
			var n = oh.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), oh.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = ih.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var lh = {
		$$typeof: re,
		Provider: null,
		Consumer: null,
		_currentValue: ve,
		_currentValue2: ve,
		_threadCount: 0
	};
	function uh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = mt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mt(0), this.hiddenUpdates = mt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function dh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new uh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Fi(3, null, null, t), e.current = a, a.stateNode = e, t = Pa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, _o(a), e;
	}
	function fh(e) {
		return e ? (e = Ni, e) : Ni;
	}
	function ph(e, t, n, r, i, a) {
		i = fh(i), r.context === null ? r.context = i : r.pendingContext = i, r = yo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = bo(e, r, t), n !== null && (Fd(n, e, t), xo(n, e, t));
	}
	function mh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function hh(e, t) {
		mh(e, t), (e = e.alternate) && mh(e, t);
	}
	function gh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ai(e, 67108864);
			t !== null && Fd(t, e, 67108864), hh(e, 67108864);
		}
	}
	function _h(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Md();
			t = bt(t);
			var n = Ai(e, t);
			n !== null && Fd(n, e, t), hh(e, t);
		}
	}
	var vh = !0;
	function yh(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 2, xh(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function bh(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 8, xh(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function xh(e, t, n, r) {
		if (vh) {
			var i = Sh(r);
			if (i === null) Jf(e, t, r, Ch, n), Ph(e, r);
			else if (Ih(i, e, t, n, r)) r.stopPropagation();
			else if (Ph(e, r), t & 4 && -1 < Nh.indexOf(e)) {
				for (; i !== null;) {
					var a = It(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ct(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - tt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Of(a), !(K & 6) && (_d = Ue() + 500, kf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ai(a, 2), s !== null && Fd(s, a, 2), Bd(), hh(a, 2);
					}
					if (a = Sh(r), a === null && Jf(e, t, r, Ch, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Jf(e, t, r, null, n);
		}
	}
	function Sh(e) {
		return e = Cn(e), wh(e);
	}
	var Ch = null;
	function wh(e) {
		if (Ch = null, e = Ft(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Ch = e, null;
	}
	function Th(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (We()) {
				case Ge: return 2;
				case Ke: return 8;
				case qe:
				case Je: return 32;
				case Ye: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Eh = !1, Dh = null, Oh = null, kh = null, Ah = /* @__PURE__ */ new Map(), jh = /* @__PURE__ */ new Map(), Mh = [], Nh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Ph(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Dh = null;
				break;
			case "dragenter":
			case "dragleave":
				Oh = null;
				break;
			case "mouseover":
			case "mouseout":
				kh = null;
				break;
			case "pointerover":
			case "pointerout":
				Ah.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": jh.delete(t.pointerId);
		}
	}
	function Fh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = It(t), t !== null && gh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ih(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Dh = Fh(Dh, e, t, n, r, i), !0;
			case "dragenter": return Oh = Fh(Oh, e, t, n, r, i), !0;
			case "mouseover": return kh = Fh(kh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Ah.set(a, Fh(Ah.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, jh.set(a, Fh(jh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Lh(e) {
		var t = Ft(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, Ct(e.priority, function() {
							_h(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, Ct(e.priority, function() {
							_h(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Rh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = Sh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Sn = r, n.target.dispatchEvent(r), Sn = null;
			} else return t = It(n), t !== null && gh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function zh(e, t, n) {
		Rh(e) && n.delete(t);
	}
	function Bh() {
		Eh = !1, Dh !== null && Rh(Dh) && (Dh = null), Oh !== null && Rh(Oh) && (Oh = null), kh !== null && Rh(kh) && (kh = null), Ah.forEach(zh), jh.forEach(zh);
	}
	function Vh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Eh || (Eh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Bh)));
	}
	var Hh = null;
	function Uh(e) {
		Hh !== e && (Hh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Hh === e && (Hh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (wh(r || n) === null) continue;
					break;
				}
				var a = It(n);
				a !== null && (e.splice(t, 3), t -= 3, tc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Wh(e) {
		function t(t) {
			return Vh(t, e);
		}
		Dh !== null && Vh(Dh, e), Oh !== null && Vh(Oh, e), kh !== null && Vh(kh, e), Ah.forEach(t), jh.forEach(t);
		for (var n = 0; n < Mh.length; n++) {
			var r = Mh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Mh.length && (n = Mh[0], n.blockedOn === null);) Lh(n), n.blockedOn === null && Mh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Et] || null;
			if (typeof a == "function") o || Uh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Et] || null) s = o.formAction;
					else if (wh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Uh(n);
			}
		}
	}
	function Gh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Kh(e) {
		this._internalRoot = e;
	}
	qh.prototype.render = Kh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		ph(n, Md(), e, t, null, null);
	}, qh.prototype.unmount = Kh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			ph(e.current, 2, null, e, null, null), Bd(), t[Dt] = null;
		}
	};
	function qh(e) {
		this._internalRoot = e;
	}
	qh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = St();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Mh.length && t !== 0 && t < Mh[n].priority; n++);
			Mh.splice(n, 0, e), n === 0 && Lh(e);
		}
	};
	var Jh = n.version;
	if (Jh !== "19.3.1") throw Error(i(527, Jh, "19.3.1"));
	P.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Yh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: N,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Xh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Xh.isDisabled && Xh.supportsFiber) try {
			Qe = Xh.inject(Yh), $e = Xh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = wc, s = Tc, c = Ec;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = dh(e, 1, !1, null, null, n, r, null, o, s, c, Gh), e[Dt] = t.current, Kf(e), new Kh(t);
	};
})), v = /* @__PURE__ */ s(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = _();
})), y, b, x = o((() => {
	y = /* @__PURE__ */ u(f(), 1), b = typeof window < "u" ? y.useLayoutEffect : y.useEffect;
}));
// node_modules/@stylexjs/stylex/lib/es/stylex.mjs
function S() {
	if (T) return w;
	T = 1, Object.defineProperty(w, "__esModule", { value: !0 }), w.styleq = void 0;
	var e = /* @__PURE__ */ new WeakMap(), t = "$$css";
	function n(n) {
		var r, i, a;
		return n != null && (r = n.disableCache === !0, i = n.disableMix === !0, a = n.transform), function() {
			for (var n = [], o = "", s = null, c = "", l = r ? null : e, u = Array(arguments.length), d = 0; d < arguments.length; d++) u[d] = arguments[d];
			for (; u.length > 0;) {
				var f = u.pop();
				if (f != null && f !== !1) {
					if (Array.isArray(f)) for (var p = 0; p < f.length; p++) u.push(f[p]);
					else {
						var m = a == null ? f : a(f);
						if (m.$$css != null) {
							var h = "";
							if (l != null && l.has(m)) {
								var g = l.get(m);
								g != null && (h = g[0], c = g[2], n.push.apply(n, g[1]), l = g[3]);
							} else {
								var _ = [];
								for (var v in m) {
									var y = m[v];
									if (v === t) {
										var b = m[v];
										b !== !0 && (c = c ? b + "; " + c : b);
									} else typeof y == "string" || y === null ? n.includes(v) || (n.push(v), l != null && _.push(v), typeof y == "string" && (h += h ? " " + y : y)) : console.error(`styleq: ${v} typeof ${String(y)} is not "string" or "null".`);
								}
								if (l != null) {
									var x = /* @__PURE__ */ new WeakMap();
									l.set(m, [
										h,
										_,
										c,
										x
									]), l = x;
								}
							}
							h && (o = o ? h + " " + o : h);
						} else if (i) s ??= {}, s = Object.assign({}, m, s);
						else {
							var S = null;
							for (var C in m) {
								var w = m[C];
								w !== void 0 && (n.includes(C) || (w != null && (s ??= {}, S ??= {}, S[C] = w), n.push(C), l = null));
							}
							S != null && (s = Object.assign(S, s));
						}
					}
				}
			}
			return [
				o,
				s,
				c
			];
		};
	}
	var r = w.styleq = n();
	return r.factory = n, w;
}
function C(...e) {
	let [t, n, r] = E.styleq(e), i = {};
	return t != null && t !== "" && (i.className = t), n != null && Object.keys(n).length > 0 && (i.style = n), r != null && r !== "" && (i["data-style-src"] = r), i;
}
var w, T, E, D = o((() => {
	w = {}, E = /*@__PURE__*/ S(), Object.freeze({});
})), O, k, ee, A, j, te, ne, re, ie, ae, oe, M = o((() => {
	O = {
		"--color-accent": "light-dark(#0064E0, #0171E3)",
		"--color-accent-muted": "light-dark(#0082FB33, #0082FB3F)",
		"--color-on-accent": "light-dark(#FFFFFF, #FFFFFF)",
		"--color-neutral": "light-dark(rgba(5, 54, 89, 0.1), rgba(223, 226, 229, 0.2))",
		"--color-background-surface": "light-dark(#FFFFFF, #1F1F22)",
		"--color-background-body": "light-dark(#F1F4F7, #111112)",
		"--color-overlay": "light-dark(#01122866, #11111299)",
		"--color-overlay-hover": "light-dark(#0536590C, #FFFFFF0C)",
		"--color-overlay-pressed": "light-dark(#05365919, #FFFFFF19)",
		"--color-background-muted": "light-dark(#0536590C, #1111127F)",
		"--color-text-primary": "light-dark(#0A1317, #DFE2E5)",
		"--color-text-secondary": "light-dark(#4E606F, #AAAFB5)",
		"--color-text-disabled": "light-dark(#A4B0BC, #6F747C)",
		"--color-text-accent": "light-dark(#0064E0, #3E9EFB)",
		"--color-on-dark": "light-dark(#FFFFFF, #FFFFFF)",
		"--color-on-light": "light-dark(#000000, #000000)",
		"--color-icon-accent": "light-dark(#0064E0, #2694FE)",
		"--color-icon-primary": "light-dark(#0A1317, #DFE2E5)",
		"--color-icon-secondary": "light-dark(#4E606F, #AAAFB5)",
		"--color-icon-disabled": "light-dark(#A4B0BC, #6F747C)",
		"--color-background-card": "light-dark(#FFFFFF, #1F1F22)",
		"--color-background-popover": "light-dark(#FFFFFF, #28292C)",
		"--color-background-inverted": "light-dark(#0A1317, #FFFFFF)",
		"--color-background-error-inverted": "light-dark(#AA071E, #E3193B)",
		"--color-info": "light-dark(#0064E0, #0064E0)",
		"--color-info-muted": "light-dark(#0082FB33, #0082FB3F)",
		"--color-on-info": "light-dark(#FFFFFF, #FFFFFF)",
		"--color-success": "light-dark(#0D8626, #0D8626)",
		"--color-success-muted": "light-dark(#0B991F33, #0B991F3F)",
		"--color-on-success": "light-dark(#FFFFFF, #FFFFFF)",
		"--color-error": "light-dark(#E3193B, #F5394F)",
		"--color-error-muted": "light-dark(#E3193B33, #F5394F3F)",
		"--color-on-error": "light-dark(#FFFFFF, #0A1317)",
		"--color-warning": "light-dark(#E9AF08, #F2C00B)",
		"--color-warning-muted": "light-dark(#E2A40033, #E2A4003F)",
		"--color-on-warning": "light-dark(#0A1317, #0A1317)",
		"--color-text-info": "var(--color-text-blue)",
		"--color-text-success": "var(--color-text-green)",
		"--color-text-warning": "var(--color-text-yellow)",
		"--color-text-error": "var(--color-text-red)",
		"--color-icon-info": "var(--color-text-info)",
		"--color-icon-success": "var(--color-text-success)",
		"--color-icon-warning": "var(--color-text-warning)",
		"--color-icon-error": "var(--color-text-error)",
		"--color-border-info": "var(--color-text-info)",
		"--color-border-success": "var(--color-text-success)",
		"--color-border-warning": "var(--color-text-warning)",
		"--color-border-error": "var(--color-text-error)",
		"--color-on-info-muted": "var(--color-text-blue)",
		"--color-on-success-muted": "var(--color-text-green)",
		"--color-on-warning-muted": "var(--color-text-yellow)",
		"--color-on-error-muted": "var(--color-text-red)",
		"--color-border": "light-dark(#05365919, #F2F4F619)",
		"--color-border-emphasized": "light-dark(#CCD3DB, #494D53)",
		"--color-skeleton": "light-dark(#CCD3DB, #5A5E66)",
		"--color-track": "light-dark(#CCD3DB, #5A5E66)",
		"--color-shadow": "light-dark(rgba(5, 54, 89, 0.1), rgba(0, 0, 0, 0.3))",
		"--color-tint-hover": "light-dark(black, white)",
		"--color-background-blue": "light-dark(#0171E333, #0171E333)",
		"--color-border-blue": "light-dark(#0064E0, #2694FE)",
		"--color-icon-blue": "light-dark(#0064E0, #2694FE)",
		"--color-text-blue": "light-dark(#042F97, #AFD7FF)",
		"--color-background-cyan": "light-dark(#03A7D733, #03A7D733)",
		"--color-border-cyan": "light-dark(#089DD0, #0171A4)",
		"--color-icon-cyan": "light-dark(#00ACC1, #26C6DA)",
		"--color-text-cyan": "light-dark(#014975, #A1EEF9)",
		"--color-background-gray": "light-dark(#0A131733, #666A724C)",
		"--color-border-gray": "light-dark(#647685, #748695)",
		"--color-icon-gray": "light-dark(#4E606F, #AAAFB5)",
		"--color-text-gray": "light-dark(#0A1317, #E7EAED)",
		"--color-background-green": "light-dark(#24BB5E33, #24BB5E33)",
		"--color-border-green": "light-dark(#0D8626, #0B991F)",
		"--color-icon-green": "light-dark(#0D8626, #26A756)",
		"--color-text-green": "light-dark(#09441F, #A5F690)",
		"--color-background-orange": "light-dark(#F2790233, #F2790233)",
		"--color-border-orange": "light-dark(#EB6E00, #B34A01)",
		"--color-icon-orange": "light-dark(#E9690B, #FB8C00)",
		"--color-text-orange": "light-dark(#6B2203, #FDB876)",
		"--color-background-pink": "light-dark(#E638B333, #E638B333)",
		"--color-border-pink": "light-dark(#F351C0, #C02294)",
		"--color-icon-pink": "light-dark(#C2185B, #EC407A)",
		"--color-text-pink": "light-dark(#650053, #FEADE3)",
		"--color-background-purple": "light-dark(#7952FF33, #7952FF33)",
		"--color-border-purple": "light-dark(#9081FF, #7340FE)",
		"--color-icon-purple": "light-dark(#5B08D8, #7952FF)",
		"--color-text-purple": "light-dark(#3E0697, #B3B0FE)",
		"--color-background-red": "light-dark(#E3193B33, #E3193B33)",
		"--color-border-red": "light-dark(#E3193B, #F5394F)",
		"--color-icon-red": "light-dark(#D31130, #E3193B)",
		"--color-text-red": "light-dark(#7B0210, #FFB2B8)",
		"--color-background-teal": "light-dark(#0DB7AF33, #0DB7AF33)",
		"--color-border-teal": "light-dark(#08A3A3, #08767D)",
		"--color-icon-teal": "light-dark(#009688, #26A69A)",
		"--color-text-teal": "light-dark(#083943, #40DCCD)",
		"--color-background-yellow": "light-dark(#E2A40033, #E2A40033)",
		"--color-border-yellow": "light-dark(#C58600, #B47700)",
		"--color-icon-yellow": "light-dark(#FBC02D, #FFEE58)",
		"--color-text-yellow": "light-dark(#753F07, #FBCE03)"
	}, k = {
		"--color-accent": "var(--color-accent)",
		"--color-accent-muted": "var(--color-accent-muted)",
		"--color-on-accent": "var(--color-on-accent)",
		"--color-neutral": "var(--color-neutral)",
		"--color-background-surface": "var(--color-background-surface)",
		"--color-background-body": "var(--color-background-body)",
		"--color-overlay": "var(--color-overlay)",
		"--color-overlay-hover": "var(--color-overlay-hover)",
		"--color-overlay-pressed": "var(--color-overlay-pressed)",
		"--color-background-muted": "var(--color-background-muted)",
		"--color-text-primary": "var(--color-text-primary)",
		"--color-text-secondary": "var(--color-text-secondary)",
		"--color-text-disabled": "var(--color-text-disabled)",
		"--color-text-accent": "var(--color-text-accent)",
		"--color-on-dark": "var(--color-on-dark)",
		"--color-on-light": "var(--color-on-light)",
		"--color-icon-accent": "var(--color-icon-accent)",
		"--color-icon-primary": "var(--color-icon-primary)",
		"--color-icon-secondary": "var(--color-icon-secondary)",
		"--color-icon-disabled": "var(--color-icon-disabled)",
		"--color-background-card": "var(--color-background-card)",
		"--color-background-popover": "var(--color-background-popover)",
		"--color-background-inverted": "var(--color-background-inverted)",
		"--color-background-error-inverted": "var(--color-background-error-inverted)",
		"--color-info": "var(--color-info)",
		"--color-info-muted": "var(--color-info-muted)",
		"--color-on-info": "var(--color-on-info)",
		"--color-success": "var(--color-success)",
		"--color-success-muted": "var(--color-success-muted)",
		"--color-on-success": "var(--color-on-success)",
		"--color-error": "var(--color-error)",
		"--color-error-muted": "var(--color-error-muted)",
		"--color-on-error": "var(--color-on-error)",
		"--color-warning": "var(--color-warning)",
		"--color-warning-muted": "var(--color-warning-muted)",
		"--color-on-warning": "var(--color-on-warning)",
		"--color-text-info": "var(--color-text-info)",
		"--color-text-success": "var(--color-text-success)",
		"--color-text-warning": "var(--color-text-warning)",
		"--color-text-error": "var(--color-text-error)",
		"--color-icon-info": "var(--color-icon-info)",
		"--color-icon-success": "var(--color-icon-success)",
		"--color-icon-warning": "var(--color-icon-warning)",
		"--color-icon-error": "var(--color-icon-error)",
		"--color-border-info": "var(--color-border-info)",
		"--color-border-success": "var(--color-border-success)",
		"--color-border-warning": "var(--color-border-warning)",
		"--color-border-error": "var(--color-border-error)",
		"--color-on-info-muted": "var(--color-on-info-muted)",
		"--color-on-success-muted": "var(--color-on-success-muted)",
		"--color-on-warning-muted": "var(--color-on-warning-muted)",
		"--color-on-error-muted": "var(--color-on-error-muted)",
		"--color-border": "var(--color-border)",
		"--color-border-emphasized": "var(--color-border-emphasized)",
		"--color-skeleton": "var(--color-skeleton)",
		"--color-track": "var(--color-track)",
		"--color-shadow": "var(--color-shadow)",
		"--color-tint-hover": "var(--color-tint-hover)",
		"--color-background-blue": "var(--color-background-blue)",
		"--color-border-blue": "var(--color-border-blue)",
		"--color-icon-blue": "var(--color-icon-blue)",
		"--color-text-blue": "var(--color-text-blue)",
		"--color-background-cyan": "var(--color-background-cyan)",
		"--color-border-cyan": "var(--color-border-cyan)",
		"--color-icon-cyan": "var(--color-icon-cyan)",
		"--color-text-cyan": "var(--color-text-cyan)",
		"--color-background-gray": "var(--color-background-gray)",
		"--color-border-gray": "var(--color-border-gray)",
		"--color-icon-gray": "var(--color-icon-gray)",
		"--color-text-gray": "var(--color-text-gray)",
		"--color-background-green": "var(--color-background-green)",
		"--color-border-green": "var(--color-border-green)",
		"--color-icon-green": "var(--color-icon-green)",
		"--color-text-green": "var(--color-text-green)",
		"--color-background-orange": "var(--color-background-orange)",
		"--color-border-orange": "var(--color-border-orange)",
		"--color-icon-orange": "var(--color-icon-orange)",
		"--color-text-orange": "var(--color-text-orange)",
		"--color-background-pink": "var(--color-background-pink)",
		"--color-border-pink": "var(--color-border-pink)",
		"--color-icon-pink": "var(--color-icon-pink)",
		"--color-text-pink": "var(--color-text-pink)",
		"--color-background-purple": "var(--color-background-purple)",
		"--color-border-purple": "var(--color-border-purple)",
		"--color-icon-purple": "var(--color-icon-purple)",
		"--color-text-purple": "var(--color-text-purple)",
		"--color-background-red": "var(--color-background-red)",
		"--color-border-red": "var(--color-border-red)",
		"--color-icon-red": "var(--color-icon-red)",
		"--color-text-red": "var(--color-text-red)",
		"--color-background-teal": "var(--color-background-teal)",
		"--color-border-teal": "var(--color-border-teal)",
		"--color-icon-teal": "var(--color-icon-teal)",
		"--color-text-teal": "var(--color-text-teal)",
		"--color-background-yellow": "var(--color-background-yellow)",
		"--color-border-yellow": "var(--color-border-yellow)",
		"--color-icon-yellow": "var(--color-icon-yellow)",
		"--color-text-yellow": "var(--color-text-yellow)",
		__varGroupHash__: "xj0fimd"
	}, ee = {
		"--spacing-0": "var(--spacing-0)",
		"--spacing-0-5": "var(--spacing-0-5)",
		"--spacing-1": "var(--spacing-1)",
		"--spacing-1-5": "var(--spacing-1-5)",
		"--spacing-2": "var(--spacing-2)",
		"--spacing-3": "var(--spacing-3)",
		"--spacing-4": "var(--spacing-4)",
		"--spacing-5": "var(--spacing-5)",
		"--spacing-6": "var(--spacing-6)",
		"--spacing-7": "var(--spacing-7)",
		"--spacing-8": "var(--spacing-8)",
		"--spacing-9": "var(--spacing-9)",
		"--spacing-10": "var(--spacing-10)",
		"--spacing-11": "var(--spacing-11)",
		"--spacing-12": "var(--spacing-12)",
		__varGroupHash__: "x1kvdh9l"
	}, A = {
		"--border-width": "var(--border-width)",
		__varGroupHash__: "xafi2nm"
	}, j = {
		"--focus-outline-width": "var(--focus-outline-width)",
		"--focus-outline-style": "var(--focus-outline-style)",
		"--focus-outline-color": "var(--focus-outline-color)",
		"--focus-outline-offset": "var(--focus-outline-offset)",
		__varGroupHash__: "xzxs3qz"
	}, te = {
		"--duration-fast-min": "130ms",
		"--duration-fast": "175ms",
		"--duration-fast-max": "230ms",
		"--duration-medium-min": "310ms",
		"--duration-medium": "410ms",
		"--duration-medium-max": "550ms",
		"--duration-slow-min": "730ms",
		"--duration-slow": "975ms",
		"--duration-slow-max": "1300ms",
		"--duration-exit": "var(--duration-fast)"
	}, ne = {
		"--duration-fast-min": "var(--duration-fast-min)",
		"--duration-fast": "var(--duration-fast)",
		"--duration-fast-max": "var(--duration-fast-max)",
		"--duration-medium-min": "var(--duration-medium-min)",
		"--duration-medium": "var(--duration-medium)",
		"--duration-medium-max": "var(--duration-medium-max)",
		"--duration-slow-min": "var(--duration-slow-min)",
		"--duration-slow": "var(--duration-slow)",
		"--duration-slow-max": "var(--duration-slow-max)",
		"--duration-exit": "var(--duration-exit)",
		__varGroupHash__: "x14lkjui"
	}, re = {
		"--ease-standard": "cubic-bezier(0.24, 1, 0.4, 1)",
		"--ease-entrance": "cubic-bezier(0.24, 1, 0.4, 1)",
		"--ease-move": "cubic-bezier(0.24, 1, 0.4, 1)",
		"--ease-exit": "cubic-bezier(0.3, 0, 0.6, 0.6)"
	}, ie = {
		"--ease-standard": "var(--ease-standard)",
		"--ease-entrance": "var(--ease-entrance)",
		"--ease-move": "var(--ease-move)",
		"--ease-exit": "var(--ease-exit)",
		__varGroupHash__: "xf09i69"
	}, ae = {
		"--font-size-4xs": "0.375rem",
		"--font-size-3xs": "0.4375rem",
		"--font-size-2xs": "0.5rem",
		"--font-size-xs": "0.625rem",
		"--font-size-sm": "0.75rem",
		"--font-size-base": "0.875rem",
		"--font-size-lg": "1.0625rem",
		"--font-size-xl": "1.25rem",
		"--font-size-2xl": "1.5rem",
		"--font-size-3xl": "1.8125rem",
		"--font-size-4xl": "2.1875rem",
		"--font-size-5xl": "2.625rem"
	}, oe = {
		"--text-heading-1-size": "var(--font-size-2xl)",
		"--text-heading-1-weight": "var(--font-weight-semibold)",
		"--text-heading-1-leading": "1.3333",
		"--text-heading-2-size": "var(--font-size-xl)",
		"--text-heading-2-weight": "var(--font-weight-semibold)",
		"--text-heading-2-leading": "1.4",
		"--text-heading-3-size": "var(--font-size-lg)",
		"--text-heading-3-weight": "var(--font-weight-semibold)",
		"--text-heading-3-leading": "1.4118",
		"--text-heading-4-size": "var(--font-size-base)",
		"--text-heading-4-weight": "var(--font-weight-semibold)",
		"--text-heading-4-leading": "1.4286",
		"--text-heading-5-size": "var(--font-size-sm)",
		"--text-heading-5-weight": "var(--font-weight-semibold)",
		"--text-heading-5-leading": "1.6667",
		"--text-heading-6-size": "var(--font-size-xs)",
		"--text-heading-6-weight": "var(--font-weight-semibold)",
		"--text-heading-6-leading": "1.6",
		"--text-body-size": "var(--font-size-base)",
		"--text-body-weight": "var(--font-weight-normal)",
		"--text-body-leading": "1.4286",
		"--text-large-size": "var(--font-size-lg)",
		"--text-large-weight": "var(--font-weight-semibold)",
		"--text-large-leading": "1.4118",
		"--text-label-size": "var(--font-size-base)",
		"--text-label-weight": "var(--font-weight-medium)",
		"--text-label-leading": "1.4286",
		"--text-code-size": "var(--font-size-base)",
		"--text-code-weight": "var(--font-weight-normal)",
		"--text-code-leading": "1.4286",
		"--text-supporting-size": "var(--font-size-sm)",
		"--text-supporting-weight": "var(--font-weight-normal)",
		"--text-supporting-leading": "1.6667",
		"--text-display-1-size": "var(--font-size-5xl)",
		"--text-display-1-weight": "var(--font-weight-normal)",
		"--text-display-1-leading": "1.2381",
		"--text-display-2-size": "var(--font-size-4xl)",
		"--text-display-2-weight": "var(--font-weight-normal)",
		"--text-display-2-leading": "1.2571",
		"--text-display-3-size": "var(--font-size-3xl)",
		"--text-display-3-weight": "var(--font-weight-normal)",
		"--text-display-3-leading": "1.2414"
	};
}));
// node_modules/@astryxdesign/core/dist/theme/mergeComponents.js
function se(e, t) {
	if (!e && !t) return;
	if (!e) return t;
	if (!t) return e;
	let n = {};
	for (let [t, r] of Object.entries(e)) n[t] = { ...r };
	for (let [e, r] of Object.entries(t)) if (!n[e]) n[e] = { ...r };
	else for (let [t, i] of Object.entries(r)) n[e][t] = {
		...n[e][t],
		...i
	};
	return n;
}
var ce = o((() => {}));
// node_modules/@astryxdesign/core/dist/theme/expandTypeScale.js
function le(e, t, n) {
	return Math.round(e * t ** +n);
}
function ue(e) {
	return `${Math.round(e / 16 * 1e4) / 1e4}rem`;
}
function de(e) {
	return e < 20 ? 1.5 : e < 32 ? 1.4 : 1.25;
}
function fe(e) {
	let t = e * de(e), n = Math.max(Math.round(t / 4) * 4, Math.ceil((e + 4) / 4) * 4);
	return Math.round(n / e * 1e4) / 1e4;
}
function pe(e) {
	let { base: t, ratio: n, weights: r } = e, i = {}, a = {
		...N,
		...r?.heading
	}, o = {
		...P,
		...r?.text
	};
	for (let e = -5; e <= 6; e++) {
		let r = le(t, n, e);
		i[he[e]] = ue(r);
	}
	for (let [e, r] of Object.entries(ge)) {
		let o = Number(e), s = fe(le(t, n, r));
		i[`--text-heading-${o}-size`] = `var(${he[r]})`, i[`--text-heading-${o}-weight`] = a[o], i[`--text-heading-${o}-leading`] = `${s}`;
	}
	for (let [e, r] of Object.entries(_e)) {
		let a = fe(le(t, n, r));
		i[`--text-${e}-size`] = `var(${he[r]})`, i[`--text-${e}-weight`] = o[e], i[`--text-${e}-leading`] = `${a}`;
	}
	return i;
}
function me(e) {
	let t = {}, n = {};
	for (let e of [
		1,
		2,
		3,
		4,
		5,
		6
	]) n[`level:${e}`] = {
		fontFamily: "var(--font-family-heading)",
		fontSize: `var(--text-heading-${e}-size)`,
		fontWeight: `var(--text-heading-${e}-weight)`,
		lineHeight: `var(--text-heading-${e}-leading)`
	};
	for (let e of [
		"display-1",
		"display-2",
		"display-3"
	]) n[`type:${e}`] = {
		fontFamily: "var(--font-family-heading)",
		fontSize: `var(--text-${e}-size)`,
		lineHeight: `var(--text-${e}-leading)`
	};
	t.heading = n;
	let r = {};
	for (let e of [
		"body",
		"large",
		"label",
		"code",
		"supporting",
		"display-1",
		"display-2",
		"display-3"
	]) r[`type:${e}`] = {
		fontFamily: ve[e],
		fontSize: `var(--text-${e}-size)`,
		lineHeight: `var(--text-${e}-leading)`
	};
	return t.text = r, t;
}
var he, ge, _e, N, P, ve, ye = o((() => {
	he = {
		[-5]: "--font-size-4xs",
		[-4]: "--font-size-3xs",
		[-3]: "--font-size-2xs",
		[-2]: "--font-size-xs",
		[-1]: "--font-size-sm",
		0: "--font-size-base",
		1: "--font-size-lg",
		2: "--font-size-xl",
		3: "--font-size-2xl",
		4: "--font-size-3xl",
		5: "--font-size-4xl",
		6: "--font-size-5xl"
	}, ge = {
		1: 3,
		2: 2,
		3: 1,
		4: 0,
		5: -1,
		6: -2
	}, _e = {
		body: 0,
		large: 1,
		label: 0,
		code: 0,
		supporting: -1,
		"display-1": 6,
		"display-2": 5,
		"display-3": 4
	}, N = {
		1: "var(--font-weight-semibold)",
		2: "var(--font-weight-semibold)",
		3: "var(--font-weight-semibold)",
		4: "var(--font-weight-semibold)",
		5: "var(--font-weight-semibold)",
		6: "var(--font-weight-semibold)"
	}, P = {
		body: "var(--font-weight-normal)",
		large: "var(--font-weight-semibold)",
		label: "var(--font-weight-medium)",
		code: "var(--font-weight-normal)",
		supporting: "var(--font-weight-normal)",
		"display-1": "var(--font-weight-normal)",
		"display-2": "var(--font-weight-normal)",
		"display-3": "var(--font-weight-normal)"
	}, ve = {
		body: "var(--font-family-body)",
		large: "var(--font-family-body)",
		label: "var(--font-family-body)",
		code: "var(--font-family-code)",
		supporting: "var(--font-family-body)",
		"display-1": "var(--font-family-heading)",
		"display-2": "var(--font-family-heading)",
		"display-3": "var(--font-family-heading)"
	};
}));
// node_modules/@astryxdesign/core/dist/theme/expandMotionScale.js
function be(e) {
	return Math.round(e / 5) * 5;
}
function xe(e) {
	let { fast: t, medium: n, slow: r, ratio: i, easing: a } = e, o = {
		"--duration-fast-min": `${be(t * i)}ms`,
		"--duration-fast": `${be(t)}ms`,
		"--duration-fast-max": `${be(t / i)}ms`,
		"--duration-medium-min": `${be(n * i)}ms`,
		"--duration-medium": `${be(n)}ms`,
		"--duration-medium-max": `${be(n / i)}ms`
	};
	return r != null && (o["--duration-slow-min"] = `${be(r * i)}ms`, o["--duration-slow"] = `${be(r)}ms`, o["--duration-slow-max"] = `${be(r / i)}ms`), a && (o["--ease-standard"] = a), o;
}
var Se = o((() => {}));
// node_modules/@astryxdesign/core/dist/theme/motionKnobs.js
function F(e) {
	let t = typeof e?.tempo == "number" && Number.isFinite(e.tempo);
	return {
		tempo: t ? Math.min(Ce.max, Math.max(Ce.min, e.tempo)) : 1,
		character: e?.character != null && we.includes(e.character) ? e.character : "standard",
		reducedMotion: "system",
		tempoIsSet: t
	};
}
var Ce, we, Te = o((() => {
	Ce = {
		min: .75,
		max: 1.5
	}, we = [
		"crisp",
		"standard",
		"expressive"
	];
}));
// node_modules/@astryxdesign/core/dist/theme/tokenReferences.js
function Ee(e) {
	let t = 0, n = null, r = !1;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (n !== null) r ? r = !1 : a === "\\" ? r = !0 : a === n && (n = null);
		else if (a === "\"" || a === "'") n = a;
		else if (a === "(") t++;
		else if (a === ")") t = Math.max(0, t - 1);
		else if (a === "," && t === 0) return [e.slice(0, i).trim(), e.slice(i + 1).trim()];
	}
	return null;
}
function De(e, t) {
	let n = 0;
	for (let r = t; r < e.length; r++) {
		let t = e[r];
		if (t === "(") n++;
		else if (t === ")" && (n--, n === 0)) return r;
	}
	return -1;
}
function Oe(e, t = (e) => e) {
	let n = {}, r = (t, n) => {
		let a = t.indexOf("var(");
		if (a === -1) return t;
		let o = a + 3, s = De(t, o);
		if (s === -1) return t;
		let c = t.slice(o + 1, s), l = Ee(c), u = (l ? l[0] : c).trim(), d = l ? l[1] : null, f;
		n.has(u) ? f = t.slice(a, s + 1) : u in e ? (n.add(u), f = i(u, n), n.delete(u)) : f = d === null ? t.slice(a, s + 1) : r(d.trim(), n);
		let p = r(t.slice(s + 1), n);
		return t.slice(0, a) + f + p;
	}, i = (i, a) => {
		if (i in n) return n[i];
		let o = e[i];
		if (o === void 0) return "";
		let s = t(o.includes("var(") ? r(o, a) : o);
		return n[i] = s, s;
	};
	for (let t of Object.keys(e)) i(t, /* @__PURE__ */ new Set());
	return n;
}
var ke = o((() => {}));
// node_modules/@astryxdesign/core/dist/theme/themeMotion.js
function Ae(e) {
	return F(e);
}
function je(e) {
	return "fast" in e && "medium" in e && "ratio" in e;
}
function Me(e) {
	return Number.parseFloat(e);
}
function Ne(e) {
	let t = {};
	for (let [n, r] of ze) t[n] = `${Math.round(Me(r) * e)}ms`;
	return t;
}
function Pe(e) {
	return e.replace(/^--duration-/, "--_astryx-pre-tempo-duration-");
}
function Fe(e) {
	let t = Ae(e), n = {};
	if (t.tempoIsSet) {
		Object.assign(n, Ne(t.tempo));
		for (let [e, t] of ze) n[Pe(e)] = t;
		n[Le] = String(t.tempo);
	}
	if (je(e)) {
		let r = xe(e);
		if (Object.assign(n, r), t.tempoIsSet) for (let [e, t] of Object.entries(r)) e.startsWith("--duration-") && (n[Pe(e)] = t);
	}
	let r = je(e) && e.easing != null ? e.easing : null, i = Ie[t.character] ?? (e.character == null ? r : r ?? re["--ease-standard"]);
	return i != null && (n["--ease-entrance"] = i, n["--ease-move"] = i), n;
}
var Ie, Le, Re, ze, Be = o((() => {
	Se(), Te(), M(), Ie = {
		crisp: "cubic-bezier(0, 0, 0.2, 1)",
		standard: null,
		expressive: "cubic-bezier(0.3, 1.2, 0.5, 1)"
	}, Le = "--_astryx-motion-tempo", Re = "--_astryx-reduced-motion", ze = Object.entries(te).filter(([, e]) => !e.startsWith("var("));
}));
// node_modules/@astryxdesign/core/dist/theme/expandRadiusScale.js
function Ve(e) {
	let { base: t, multiplier: n } = e;
	return {
		"--radius-none": "0px",
		"--radius-inner": `${Math.round(t * 1 * n)}px`,
		"--radius-element": `${Math.round(t * 2 * n)}px`,
		"--radius-container": `${Math.round(t * 3 * n)}px`,
		"--radius-page": `${Math.round(t * 7 * n)}px`,
		"--radius-chat": `${Math.round(t * 7 * n)}px`,
		"--radius-full": "9999px"
	};
}
var He = o((() => {}));
// node_modules/@astryxdesign/core/dist/utils/color.js
function Ue(e) {
	return e.split("").map((e) => e + e).join("");
}
function We(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, ""), n = t.length === 3 || t.length === 4 ? Ue(t) : t;
	return n.length !== 6 && n.length !== 8 || !/^[0-9a-fA-F]+$/.test(n) ? null : {
		r: parseInt(n.slice(0, 2), 16),
		g: parseInt(n.slice(2, 4), 16),
		b: parseInt(n.slice(4, 6), 16),
		a: n.length === 8 ? parseInt(n.slice(6, 8), 16) / 255 : 1
	};
}
function Ge(e) {
	let t = e.indexOf("(");
	if (t === -1 || !e.trim().endsWith(")")) return null;
	let n = e.slice(t + 1, e.lastIndexOf(")")).replace(/\//g, " ").split(/[\s,]+/).map((e) => e.trim()).filter(Boolean);
	if (n.length < 3) return null;
	let r = (e) => {
		let t = e.endsWith("%") ? parseFloat(e) / 100 * 255 : parseFloat(e);
		return Ye(t, 0, 255);
	}, i = r(n[0]), a = r(n[1]), o = r(n[2]);
	if ([
		i,
		a,
		o
	].some(Number.isNaN)) return null;
	let s = 1;
	if (n.length >= 4) {
		let e = n[3];
		if (s = e.endsWith("%") ? parseFloat(e) / 100 : parseFloat(e), Number.isNaN(s)) return null;
		s = Ye(s, 0, 1);
	}
	return {
		r: i,
		g: a,
		b: o,
		a: s
	};
}
function Ke(e) {
	let t = e.trim(), n = t.toLowerCase();
	return Object.hasOwn(Je, n) ? { ...Je[n] } : t.startsWith("#") ? We(t) : /^rgba?\(/i.test(t) ? Ge(t) : null;
}
function qe(e, t, n) {
	let r = (e) => Ye(Math.round(e), 0, 255).toString(16).padStart(2, "0").toUpperCase();
	return `#${r(e)}${r(t)}${r(n)}`;
}
var Je, Ye, Xe = o((() => {
	Je = {
		transparent: {
			r: 0,
			g: 0,
			b: 0,
			a: 0
		},
		black: {
			r: 0,
			g: 0,
			b: 0,
			a: 1
		},
		white: {
			r: 255,
			g: 255,
			b: 255,
			a: 1
		}
	}, Ye = (e, t, n) => Math.max(t, Math.min(n, e));
}));
// node_modules/@astryxdesign/core/dist/theme/contrast.js
function Ze(e) {
	let t = (e) => {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * t(e.r) + .7152 * t(e.g) + .0722 * t(e.b);
}
function Qe(e, t) {
	let n = e.a;
	return {
		r: e.r * n + t.r * (1 - n),
		g: e.g * n + t.g * (1 - n),
		b: e.b * n + t.b * (1 - n),
		a: 1
	};
}
function $e(e, t) {
	if (typeof e != "string") return e;
	let n = Ke(e);
	if (n === null) throw TypeError(`contrastRatio: could not parse ${t} "${e}"`);
	return n;
}
function et(e, t) {
	let n = $e(t, "background");
	if (n.a < 1) throw TypeError("contrastRatio: background must be opaque — composite it over its backdrop first");
	let r = $e(e, "foreground");
	r.a < 1 && (r = Qe(r, n));
	let i = Ze(r), a = Ze(n), o = Math.max(i, a), s = Math.min(i, a);
	return (o + .05) / (s + .05);
}
var tt = o((() => {
	Xe();
}));
// node_modules/@astryxdesign/core/dist/theme/hct.js
function nt(e) {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}
function rt(e) {
	let t = e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055;
	return Math.round(Math.min(255, Math.max(0, t * 255)));
}
function it(e, t, n) {
	return [
		.4124564 * e + .3575761 * t + .1804375 * n,
		.2126729 * e + .7151522 * t + .072175 * n,
		.0193339 * e + .119192 * t + .9503041 * n
	];
}
function at(e, t, n) {
	return [
		3.2404542 * e - 1.5371385 * t - .4985314 * n,
		-.969266 * e + 1.8760108 * t + .041556 * n,
		.0556434 * e - .2040259 * t + 1.0572252 * n
	];
}
function ot(e) {
	let t = 6 / 29;
	return e > t * t * t ? Math.cbrt(e) : e / (3 * t * t) + 4 / 29;
}
function st(e) {
	let t = 6 / 29;
	return e > t ? e * e * e : 3 * t * t * (e - 4 / 29);
}
function ct(e, t, n) {
	let r = ot(e / vt[0]), i = ot(t / vt[1]), a = ot(n / vt[2]);
	return [
		116 * i - 16,
		500 * (r - i),
		200 * (i - a)
	];
}
function lt(e, t, n) {
	let r = (e + 16) / 116, i = t / 500 + r, a = r - n / 200;
	return [
		st(i) * vt[0],
		st(r) * vt[1],
		st(a) * vt[2]
	];
}
function ut(e) {
	return st((e + 16) / 116);
}
function dt(e) {
	let t = We(e);
	return t === null ? [
		0,
		0,
		0
	] : [
		t.r,
		t.g,
		t.b
	];
}
function ft(e) {
	let [t, n, r] = dt(e), [i, a, o] = it(nt(t), nt(n), nt(r)), [s, c, l] = ct(i, a, o), u = Math.atan2(l, c) * 180 / Math.PI;
	u < 0 && (u += 360);
	let d = Math.sqrt(c * c + l * l);
	return {
		hue: u,
		chroma: d,
		tone: Math.max(0, Math.min(100, s))
	};
}
function pt(e) {
	let { hue: t, chroma: n, tone: r } = e;
	if (r <= 0) return "#000000";
	if (r >= 100) return "#FFFFFF";
	if (n < .5) {
		let e = mt(r);
		return qe(e, e, e);
	}
	let i = 0, a = n, o = "#000000";
	for (let e = 0; e < 16; e++) {
		let e = (i + a) / 2, n = ht(t, e, r);
		n === null ? a = e : (o = n, i = e);
	}
	return o;
}
function mt(e) {
	return rt(ut(e));
}
function ht(e, t, n) {
	let r = e * Math.PI / 180, [i, a, o] = lt(n, Math.cos(r) * t, Math.sin(r) * t), [s, c, l] = at(i, a, o), u = rt(s), d = rt(c), f = rt(l), p = nt(u), m = nt(d), h = nt(f), g = .02;
	return Math.abs(p - s) > g || Math.abs(m - c) > g || Math.abs(h - l) > g || u < 0 || u > 255 || d < 0 || d > 255 || f < 0 || f > 255 ? null : qe(u, d, f);
}
function gt(e, t) {
	let n = {};
	for (let r of yt) n[r] = pt({
		hue: e,
		chroma: t,
		tone: r
	});
	return n;
}
function _t(e, t) {
	return e + Math.round(t * 255).toString(16).padStart(2, "0").toUpperCase();
}
var vt, yt, bt = o((() => {
	Xe(), vt = [
		.95047,
		1,
		1.08883
	], yt = [
		0,
		5,
		10,
		20,
		30,
		40,
		50,
		60,
		70,
		80,
		90,
		95,
		99,
		100
	];
}));
// node_modules/@astryxdesign/core/dist/theme/expandColorScale.js
function xt(e, t) {
	return `light-dark(${e}, ${t})`;
}
function St(e) {
	return `color-mix(in srgb, var(--color-accent) ${e * 100}%, transparent)`;
}
function Ct(e, t, n, r, i, a) {
	let o = n, s = pt({
		hue: e,
		chroma: t,
		tone: o
	});
	for (; et(s, i) < a && o + r >= 0 && o + r <= 100;) o += r, s = pt({
		hue: e,
		chroma: t,
		tone: o
	});
	return s;
}
function wt(e) {
	let { accent: t, neutralStyle: n = "cool", contrast: r = "standard" } = e, [i, a] = Array.isArray(t) ? t : [t, t], o = ft(i ?? Dt), s = a === i, c = s ? o : ft(a ?? Dt), l = Tt[n] ?? 5, u = Et[n] ?? 8, d = gt(o.hue, Math.max(o.chroma, 48)), f = gt(o.hue, l), p = gt(o.hue, u), m = s ? d : gt(c.hue, Math.max(c.chroma, 48)), h = s ? f : gt(c.hue, l), g = s ? p : gt(c.hue, u), _ = r === "high", v = _ ? 0 : 10, y = _ ? 99 : 90, b = _ ? 20 : 30, x = _ ? 80 : 70, S = _ ? .2 : .1, C = _ ? 50 : 70, w = _ ? 50 : 30, T = xt(Ct(o.hue, u, C, -1, f[99], Ot), Ct(c.hue, u, w, 1, h[10], Ot));
	return {
		...t == null ? null : {
			"--color-accent": xt(d[40], m[80]),
			"--color-accent-muted": xt(St(.2), St(.25)),
			"--color-on-accent": xt(d[100], m[20])
		},
		"--color-neutral": xt(_t(f[10], .1), _t(h[90], .2)),
		"--color-background-surface": xt(f[99], h[10]),
		"--color-background-body": xt(f[95], h[5]),
		"--color-overlay": xt(_t(f[10], .4), _t(h[10], .6)),
		"--color-overlay-hover": xt(_t(f[10], .05), _t(h[100], .05)),
		"--color-overlay-pressed": xt(_t(f[10], .1), _t(h[100], .1)),
		"--color-background-muted": xt(_t(f[10], .05), _t(h[10], .5)),
		"--color-text-primary": xt(f[v], h[y]),
		"--color-text-secondary": xt(p[b], g[x]),
		"--color-text-disabled": xt(p[60], g[40]),
		"--color-text-accent": "var(--color-accent)",
		"--color-icon-accent": "var(--color-accent)",
		"--color-icon-primary": xt(f[v], h[y]),
		"--color-icon-secondary": xt(p[b], g[x]),
		"--color-icon-disabled": xt(p[60], g[40]),
		"--color-background-card": xt(f[99], h[10]),
		"--color-background-popover": xt(f[99], h[20]),
		"--color-background-inverted": xt(f[10], h[99]),
		"--color-border": xt(_t(f[10], S), _t(h[95], S)),
		"--color-border-emphasized": T,
		"--color-skeleton": xt(p[70], g[30]),
		"--color-track": xt(p[70], g[30]),
		"--color-shadow": xt(_t(f[0], .1), _t(h[0], .3)),
		"--color-tint-hover": xt("black", "white")
	};
}
var Tt, Et, Dt, Ot, kt = o((() => {
	tt(), bt(), Tt = {
		warm: 7,
		cool: 5,
		neutral: 3
	}, Et = {
		warm: 10,
		cool: 8,
		neutral: 6
	}, Dt = "#0064E0", Ot = 3;
}));
// node_modules/@astryxdesign/core/dist/theme/resolveThemeValues.js
function At(e, { strict: t = !1 } = {}) {
	if (typeof e == "string") return e;
	if (Array.isArray(e) && e.length === 2 && typeof e[0] == "string" && typeof e[1] == "string") return `light-dark(${e[0]}, ${e[1]})`;
	if (t) throw Error("Theme token values must be CSS strings or [light, dark] string tuples.");
	return Array.isArray(e) ? `light-dark(${e[0]}, ${e[1]})` : e;
}
function jt(e) {
	return {
		normal: "var(--font-weight-normal)",
		medium: "var(--font-weight-medium)",
		semibold: "var(--font-weight-semibold)",
		bold: "var(--font-weight-bold)"
	}[e] ?? e;
}
function Mt(e, t) {
	if (!e) return;
	let n = e.includes(" ") ? `"${e}"` : e;
	return t ? `${n}, ${t}` : n;
}
function Nt(e) {
	if (!e.scale) return;
	let t = {}, n = e.heading;
	if (n?.weights) for (let [e, r] of Object.entries(n.weights)) r && (t[Number(e)] = jt(r));
	let r = n?.weight ? jt(n.weight) : void 0;
	if (r) for (let e = 1; e <= 6; e++) e in t || (t[e] = r);
	let i = {};
	return e.body?.weight && (i.body = jt(e.body.weight)), e.code?.weight && (i.code = jt(e.code.weight)), {
		base: e.scale.base,
		ratio: e.scale.ratio,
		weights: {
			...Object.keys(t).length > 0 ? { heading: t } : {},
			...Object.keys(i).length > 0 ? { text: i } : {}
		}
	};
}
function Pt(e) {
	let t = {}, n = Mt(e.body?.family, e.body?.fallbacks), r = Mt(e.heading?.family, e.heading?.fallbacks) ?? n, i = Mt(e.code?.family, e.code?.fallbacks);
	return n && (t["--font-family-body"] = n), r && (t["--font-family-heading"] = r), i && (t["--font-family-code"] = i), t;
}
function Ft(e, t, { strictTokens: n = !1, inheritedCharacter: r, standardBeneath: i } = {}) {
	let a = { ...t?.tokens }, o = e.typography, s = o ? Nt(o) : void 0;
	if (e.color && Object.assign(a, wt(e.color)), s && Object.assign(a, pe(s)), e.radius && Object.assign(a, Ve(e.radius)), e.motion) {
		let t = Fe(e.motion);
		Object.assign(a, t);
		let n = !1;
		for (let [e, r] of Object.entries(t)) {
			let i = Pe(e);
			i !== e && (n = !0, i in t || (a[i] = r));
		}
		n && !("--_astryx-motion-tempo" in t) && (a[Le] = "1");
	}
	if (o && Object.assign(a, Pt(o)), e.syntax) for (let [t, n] of Object.entries(e.syntax.tokens)) a["--color-syntax-" + t] = n;
	if (e.tokens) {
		let t = e.tokens;
		for (let [r, i] of Object.entries(e.tokens)) if (i !== void 0) {
			a[r] = At(i, { strict: n });
			let e = Pe(r);
			e !== r && t[e] === void 0 && (a[e] = a[r]);
		}
	}
	let c = e.tokens ?? {}, l = e.motion != null && "character" in e.motion ? e.motion.character : void 0, u = l ?? r;
	if (l === "standard" || c["--ease-standard"] !== void 0 && (u === void 0 || u === "standard")) {
		let e = a["--ease-standard"] ?? i ?? re["--ease-standard"];
		for (let t of ["--ease-entrance", "--ease-move"]) c[t] === void 0 && (a[t] = e);
	}
	let d = e.components;
	return s && (d = se(me(s), e.components)), t?.components && (d = se(t.components, d)), {
		tokens: a,
		components: d
	};
}
var It = o((() => {
	ye(), Be(), He(), M(), kt(), ce();
}));
// node_modules/@astryxdesign/core/dist/theme/localTokens.js
function Lt(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function Rt(e, t) {
	if (typeof e == "string") return e;
	if (Array.isArray(e) && e.length === 2 && typeof e[0] == "string" && typeof e[1] == "string") return `light-dark(${e[0]}, ${e[1]})`;
	throw Error(`${t} must be a CSS string or a [light, dark] string tuple.`);
}
function zt(e, t) {
	if (typeof e == "string") {
		Ut.lastIndex = 0;
		for (let n = Ut.exec(e); n; n = Ut.exec(e)) t.add(n[1]);
	} else if (Array.isArray(e)) for (let n of e) zt(n, t);
	else if (e && typeof e == "object") for (let n of Object.values(e)) zt(n, t);
}
function Bt(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let [t, n] of Object.entries(e)) {
		let i = /* @__PURE__ */ new Set();
		zt(n, i), r.set(t, [...i].filter((t) => Lt(e, t)));
	}
	let i = (e, t) => {
		let n = [e], i = new Set(n), a = (o) => {
			for (let s of r.get(o) ?? []) if (t.has(s)) {
				if (s === e) return n.push(e), !0;
				if (!i.has(s)) {
					if (n.push(s), i.add(s), a(s)) return !0;
					i.delete(s), n.pop();
				}
			}
			return !1;
		};
		return a(e), n;
	}, a = 0, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = [], l = /* @__PURE__ */ new Set(), u = (e) => {
		let d = a++;
		o.set(e, d), s.set(e, d), c.push(e), l.add(e);
		for (let t of r.get(e) ?? []) o.has(t) ? l.has(t) && s.set(e, Math.min(s.get(e) ?? d, o.get(t) ?? 0)) : (u(t), s.set(e, Math.min(s.get(e) ?? d, s.get(t) ?? 0)));
		if (s.get(e) !== d) return;
		let f = [], p;
		do
			p = c.pop() ?? e, l.delete(p), f.push(p);
		while (p !== e);
		if (!(f.length > 1 || (r.get(f[0]) ?? []).includes(f[0])) || n && !f.some((e) => n.has(e))) return;
		let m = f.find((e) => n?.has(e)) ?? f[0], h = i(m, new Set(f)).join(" -> ");
		throw Error(`${t ? `${t}: ` : ""}Theme token cycle detected: ${h}.`);
	};
	for (let t of Object.keys(e)) o.has(t) || u(t);
}
function Vt(e, t, n, r) {
	let i = `defineTheme("${e}").adaptations.rules[${t}].value.localTokens`;
	if (n === void 0) return;
	if (typeof n != "object" || !n || Array.isArray(n)) throw Error(`${i} must be a token map.`);
	let a = {};
	for (let [e, t] of Object.entries(n)) {
		if (!r || !Lt(r, e)) throw Error(`${i}["${e}"] cannot enroll a theme-local token. Declare it in the root theme or an exact enrolled base first.`);
		a[e] = Rt(t, `${i}["${e}"]`);
	}
	return Object.keys(a).length > 0 ? a : void 0;
}
var Ht, Ut, Wt = o((() => {
	Ht = String.raw`(?:[-_a-zA-Z0-9]|\P{ASCII}|\\(?:[0-9a-fA-F]{1,6}[ \t\r\n\f]?|[^\r\n\f]))`, RegExp(`^--${Ht}*$`, "u"), Ut = RegExp(`var\\(\\s*(--${Ht}*)(?=\\s*(?:,|\\)))`, "giu");
}));
// node_modules/@astryxdesign/core/dist/theme/themeAdaptations.js
function Gt(e = _n) {
	let t = `(width < ${e.md}px)`, n = `(height < ${vn}px)`;
	return Object.freeze({
		widthBelow: e.md,
		heightBelow: vn,
		query: `${t}, ${n}`,
		coarsePointerQuery: `${t} and (pointer: coarse), ${n} and (pointer: coarse)`
	});
}
function Kt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function qt(e, t) {
	if (!Kt(e)) throw Error(`${t} must be an object.`);
}
function Jt(e, t, n) {
	for (let r of Object.keys(e)) if (!t.has(r)) throw Error(`${n}.${r} is not supported.`);
}
function I(e) {
	if (Array.isArray(e)) {
		let t = [];
		for (let n of e) t.push(I(n));
		return t;
	}
	return Kt(e) ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, I(t)])) : e;
}
function Yt(e, t) {
	qt(e, t), Jt(e, yn, t);
	let n = {};
	for (let r of gn) {
		let i = e[r];
		if (i !== void 0) {
			if (typeof i != "number" || !Number.isFinite(i) || i <= 0) throw Error(`${t}.${r} must be a finite positive number of CSS pixels.`);
			n[r] = i;
		}
	}
	return n;
}
function Xt(e, t) {
	let n = Yt(e, t);
	for (let e of gn) if (n[e] === void 0) throw Error(`${t}.${e} is missing from the effective breakpoint map.`);
	return n;
}
function Zt(e, t) {
	let n;
	for (let r of gn) {
		if (n !== void 0 && e[r] <= e[n]) throw Error(`${t} must be strictly increasing: ${r} (${e[r]}) is not above ${n} (${e[n]}).`);
		n = r;
	}
}
function Qt(e, t) {
	qt(e, t), Jt(e, Sn, t);
	let n = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
	if (Object.keys(n).length === 0) throw Error(`${t} must contain at least one condition.`);
	let r = I(n);
	if (r.width !== void 0) {
		if (qt(r.width, `${t}.width`), Jt(r.width, Cn, `${t}.width`), r.width.from === void 0 && r.width.below === void 0) throw Error(`${t}.width must contain \`from\`, \`below\`, or both.`);
		for (let e of ["from", "below"]) {
			let n = r.width[e];
			if (n !== void 0 && (typeof n != "string" || !yn.has(n))) throw Error(`${t}.width.${e} must be one of ${gn.join(", ")}.`);
		}
	}
	if (r.pointer !== void 0 && r.pointer !== "coarse" && r.pointer !== "fine") throw Error(`${t}.pointer must be 'coarse' or 'fine'.`);
	if (r.contrast !== void 0 && r.contrast !== "more" && r.contrast !== "less" && r.contrast !== "no-preference") throw Error(`${t}.contrast must be 'more', 'less', or 'no-preference'.`);
	if (r.motion !== void 0 && r.motion !== "reduce" && r.motion !== "no-preference") throw Error(`${t}.motion must be 'reduce' or 'no-preference'.`);
	return r;
}
function $t(e, t) {
	qt(e, t), Jt(e, wn, t);
	for (let n of wn) {
		let r = e[n];
		if (r !== void 0 && !Kt(r)) throw Error(`${t}.${n} must be an object.`);
	}
	return I(e);
}
function en(e, t) {
	if (qt(e, t), Jt(e, xn, t), !Object.prototype.hasOwnProperty.call(e, "when")) throw Error(`${t}.when is required.`);
	if (!Object.prototype.hasOwnProperty.call(e, "value")) throw Error(`${t}.value is required.`);
	return {
		when: Qt(e.when, `${t}.when`),
		value: $t(e.value, `${t}.value`)
	};
}
function tn(e, t) {
	if (!Array.isArray(e)) throw Error(`${t} must be an array of {when, value} objects.`);
	for (let n = 0; n < e.length; n++) if (!Object.prototype.hasOwnProperty.call(e, n)) throw Error(`${t}[${n}] must be present.`);
	return e.map((e, n) => en(e, `${t}[${n}]`));
}
function nn(e, t, n) {
	let r = `defineTheme("${e}").adaptations`, i = { ..._n }, a = [];
	t !== void 0 && (qt(t, `defineTheme("${e}").extends.__adaptations`), Jt(t, /* @__PURE__ */ new Set(["widthBreakpoints", "rules"]), `defineTheme("${e}").extends.__adaptations`), i = Xt(t.widthBreakpoints, `defineTheme("${e}").extends.__adaptations.widthBreakpoints`), a = tn(t.rules, `defineTheme("${e}").extends.__adaptations.rules`));
	let o = {}, s = [];
	n !== void 0 && (qt(n, r), Jt(n, bn, r), n.widthBreakpoints !== void 0 && (o = Yt(n.widthBreakpoints, `${r}.widthBreakpoints`)), n.rules !== void 0 && (s = tn(n.rules, `${r}.rules`)));
	let c = {
		...i,
		...o
	};
	return Zt(c, `${r}.widthBreakpoints`), {
		widthBreakpoints: c,
		rules: [...a, ...s]
	};
}
function rn(e, t) {
	return e ? t ? {
		...e,
		...t,
		weights: e.weights || t.weights ? {
			...e.weights,
			...t.weights
		} : void 0
	} : e : t;
}
function an(e, t) {
	if (typeof e != "number" || !Number.isFinite(e)) throw Error(`${t} must be a finite number.`);
}
function on(e, t, n) {
	let r = t.scale !== void 0 || [
		t.body,
		t.heading,
		t.code
	].some((e) => e?.weight !== void 0 || e?.weights !== void 0), i = r ? e?.scale : void 0;
	if (t.scale !== void 0) {
		let r = t.scale.base ?? e?.scale?.base, a = t.scale.ratio ?? e?.scale?.ratio;
		if (r === void 0 || a === void 0) throw Error(`${n}.scale must supply both \`base\` and \`ratio\` unless the missing field exists on the effective root typography axis.`);
		an(r, `${n}.scale.base`), an(a, `${n}.scale.ratio`), i = {
			base: r,
			ratio: a
		};
	} else if (r && i === void 0) throw Error(`${n} sets typography weights without an effective root scale. Supply \`scale.base\` and \`scale.ratio\` in the same rule.`);
	return {
		...i ? { scale: i } : {},
		body: rn(e?.body, t.body),
		heading: rn(e?.heading, t.heading),
		code: rn(e?.code, t.code)
	};
}
function sn(e, t, n) {
	let r = t.base ?? e?.base, i = t.multiplier ?? e?.multiplier;
	if (r === void 0 || i === void 0) throw Error(`${n} must supply both \`base\` and \`multiplier\` unless the missing field exists on the effective root radius axis.`);
	return an(r, `${n}.base`), an(i, `${n}.multiplier`), {
		base: r,
		multiplier: i
	};
}
function cn(e, t, n) {
	if (t.reducedMotion !== void 0) throw Error(`${n}.reducedMotion is a theme-wide setting: set it on the theme's own motion, not in an adaptation rule.`);
	let r = t.tempo ?? e?.tempo, i = t.character ?? e?.character, a = {
		...r === void 0 ? {} : { tempo: r },
		...i === void 0 ? {} : { character: i }
	};
	a.tempo !== void 0 && an(a.tempo, `${n}.tempo`);
	let o = e != null && "fast" in e ? e : {};
	if (t.fast === void 0 && t.medium === void 0 && t.ratio === void 0 && t.slow === void 0 && t.easing === void 0 && !("fast" in o)) return a;
	let s = t.fast ?? o.fast, c = t.medium ?? o.medium, l = t.ratio ?? o.ratio;
	if (s === void 0 || c === void 0 || l === void 0) throw Error(`${n} must supply \`fast\`, \`medium\`, and \`ratio\` unless each missing field exists on the effective root motion axis.`);
	an(s, `${n}.fast`), an(c, `${n}.medium`), an(l, `${n}.ratio`);
	let u = t.slow ?? o.slow;
	u !== void 0 && an(u, `${n}.slow`);
	let d = t.easing ?? o.easing;
	return {
		fast: s,
		medium: c,
		ratio: l,
		...u === void 0 ? {} : { slow: u },
		...d === void 0 ? {} : { easing: d },
		...a
	};
}
function ln(e, t, n, r) {
	let i = `defineTheme("${e}").adaptations.rules[${t}].value`;
	return {
		typography: n.typography ? on(r.typography, n.typography, `${i}.typography`) : void 0,
		color: n.color ? {
			...r.color,
			...n.color
		} : void 0,
		radius: n.radius ? sn(r.radius, n.radius, `${i}.radius`) : void 0,
		motion: n.motion ? cn(r.motion, n.motion, `${i}.motion`) : void 0,
		tokens: n.tokens,
		components: n.components
	};
}
function un(e, t) {
	if (typeof e == "string") {
		if (/\b(?:NaN|undefined)\b/.test(e)) throw Error(`${t} resolved to the invalid CSS value "${e}".`);
	} else if (Kt(e)) for (let [n, r] of Object.entries(e)) un(r, `${t}.${n}`);
	else throw Error(`${t} must resolve to a concrete CSS string.`);
}
function dn(e, t, n, r) {
	let i = `defineTheme("${e}").adaptations.rules[${t}].when`, a = [];
	if (n.width) {
		let e = n.width.from, t = n.width.below;
		if (e !== void 0 && t !== void 0 && r[e] >= r[t]) throw Error(`${i}.width must resolve to \`from < below\`; ${e} is ${r[e]}px and ${t} is ${r[t]}px.`);
		e !== void 0 && a.push(`(width >= ${r[e]}px)`), t !== void 0 && a.push(`(width < ${r[t]}px)`);
	}
	if (n.pointer !== void 0 && a.push(`(pointer: ${n.pointer})`), n.contrast !== void 0 && a.push(`(prefers-contrast: ${n.contrast})`), n.motion !== void 0 && a.push(`(prefers-reduced-motion: ${n.motion})`), a.length === 0) throw Error(`${i} must contain at least one concrete condition.`);
	return a.join(" and ");
}
function fn(e, t, n) {
	let r = e.width?.from;
	if (r !== void 0 && n.width < t[r]) return !1;
	let i = e.width?.below;
	return !(i !== void 0 && n.width >= t[i] || e.pointer !== void 0 && e.pointer !== n.pointer || e.contrast !== void 0 && e.contrast !== n.contrast || e.motion !== void 0 && e.motion !== n.motion);
}
function pn(e, t, n, r, i) {
	let a = i.flatMap((e, t) => Object.keys(e.tokens).length > 0 || e.localTokens && Object.keys(e.localTokens).length > 0 ? [t] : []);
	if (a.length === 0) return;
	let o = [0, ...gn.map((e) => t[e])], s = /* @__PURE__ */ new Set();
	for (let c of o) for (let o of Tn.pointer) for (let l of Tn.contrast) for (let u of Tn.motion) {
		let d = {
			width: c,
			pointer: o,
			contrast: l,
			motion: u
		}, f = a.filter((e) => fn(i[e].when, t, d));
		if (f.length === 0) continue;
		let p = f.join(",");
		if (s.has(p)) continue;
		s.add(p);
		let m = {
			...n,
			...r
		}, h = /* @__PURE__ */ new Set();
		for (let e of f) {
			let t = i[e];
			Object.assign(m, t.tokens, t.localTokens);
			for (let e of Object.keys(t.tokens)) h.add(e);
			for (let e of Object.keys(t.localTokens ?? {})) h.add(e);
		}
		let g = f.join(", "), _ = f.map((e) => i[e].query).join("; ");
		Bt(m, `defineTheme("${e}").adaptations ${f.length === 1 ? "rule" : "overlapping rules"} [${g}] (${_})`, h);
	}
}
function mn(e, t, n) {
	if (!e || !t) return e;
	let r = {};
	for (let [i, a] of Object.entries(e)) for (let [e, o] of Object.entries(a)) {
		let a = Object.fromEntries(Object.entries(o).filter(([r]) => t[i]?.[e]?.[r] === void 0 || Object.hasOwn(n?.[i]?.[e] ?? {}, r)));
		Object.keys(a).length > 0 && ((r[i] ??= {})[e] = a);
	}
	return Object.keys(r).length > 0 ? r : void 0;
}
function hn(e, t, n, r, i, a) {
	if (t.rules.length === 0) return;
	let o = t.rules.map((o, s) => {
		let c = ln(e, s, o.value, n), l = Ft(c, void 0, {
			strictTokens: !0,
			inheritedCharacter: n.motion?.character,
			standardBeneath: r["--ease-standard"]
		});
		for (let [t, n] of Object.entries(l.tokens)) un(n, `defineTheme("${e}").adaptations.rules[${s}].value.tokens["${t}"]`);
		l.components && un(l.components, `defineTheme("${e}").adaptations.rules[${s}].value.components`);
		for (let t of Object.keys(o.value.tokens ?? {})) if (i && Object.prototype.hasOwnProperty.call(i, t)) throw Error(`defineTheme("${e}").adaptations.rules[${s}].value.tokens["${t}"] matches an enrolled theme-local declaration; write it through value.localTokens instead.`);
		let u = Vt(e, s, o.value.localTokens, i);
		return {
			when: o.when,
			query: dn(e, s, o.when, t.widthBreakpoints),
			tokens: l.tokens,
			localTokens: u,
			components: c.typography?.scale ? mn(l.components, a, o.value.components) : l.components
		};
	});
	return pn(e, t.widthBreakpoints, r, i, o), o;
}
var gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En = o((() => {
	It(), Wt(), gn = [
		"sm",
		"md",
		"lg",
		"xl",
		"2xl"
	], _n = Object.freeze({
		sm: 640,
		md: 768,
		lg: 1024,
		xl: 1280,
		"2xl": 1536
	}), vn = 500, Gt(), yn = new Set(gn), bn = /* @__PURE__ */ new Set(["widthBreakpoints", "rules"]), xn = /* @__PURE__ */ new Set(["when", "value"]), Sn = /* @__PURE__ */ new Set([
		"width",
		"pointer",
		"contrast",
		"motion"
	]), Cn = /* @__PURE__ */ new Set(["from", "below"]), wn = /* @__PURE__ */ new Set([
		"typography",
		"color",
		"radius",
		"motion",
		"tokens",
		"localTokens",
		"components"
	]), Tn = {
		pointer: [
			"coarse",
			"fine",
			"none"
		],
		contrast: [
			"more",
			"less",
			"no-preference",
			"custom"
		],
		motion: ["reduce", "no-preference"]
	};
}));
// node_modules/@astryxdesign/core/dist/utils/sharedRealm.js
function Dn(e, t) {
	return Symbol.for(`@astryxdesign/core/${e}/v${t}`);
}
function On(e, t, n = () => !0) {
	let r = globalThis;
	if (Object.hasOwn(r, e)) {
		let i = r[e];
		return n(i) ? i : t();
	}
	let i = t();
	return r[e] = i, i;
}
function kn(e, t, n) {
	return On(Dn(e, t), n);
}
function An(e, t) {
	return kn(e, t, () => /* @__PURE__ */ new WeakMap());
}
function jn(e, t) {
	return kn(e, t, () => /* @__PURE__ */ new WeakSet());
}
var Mn = o((() => {}));
// node_modules/@astryxdesign/core/dist/utils/sharedForReact.js
function Nn(e, t, n) {
	let r = On(Dn(`react/${e}`, t), () => /* @__PURE__ */ new WeakMap(), (e) => e instanceof WeakMap);
	if (r.has(Pn.createElement)) return r.get(Pn.createElement);
	let i = n();
	return r.set(Pn.createElement, i), i;
}
var Pn, Fn = o((() => {
	Pn = /* @__PURE__ */ u(f(), 1), Mn();
}));
// node_modules/@astryxdesign/core/dist/theme/themeRegistry.js
function In(e) {
	Rn.set(e.name, e);
}
function Ln(e) {
	return e == null || e === "" ? null : Rn.get(e) ?? null;
}
var Rn, zn = o((() => {
	Fn(), Rn = Nn("theme/theme-registry/themes", 1, () => /* @__PURE__ */ new Map());
}));
// node_modules/@astryxdesign/core/dist/naming.js
function Bn(e) {
	return `${Wn}-${e}`;
}
function Vn(e) {
	return `data-${Gn}-${e}`;
}
function Hn(e) {
	return `--${Kn}-${e}`;
}
var Un, Wn, Gn, Kn, qn = o((() => {
	Un = "astryx", Wn = Un, Gn = Un, Kn = Un;
}));
// node_modules/@astryxdesign/core/dist/utils/themeProps.js
function Jn(e) {
	return `data-${e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
}
function Yn(e) {
	return Bn(e);
}
function Xn(e) {
	let t = {};
	if (e) for (let [n, r] of Object.entries(e)) r != null && (t[Jn(n)] = String(r));
	return t;
}
function Zn(e, t) {
	return {
		className: Yn(e),
		...Xn(t)
	};
}
var Qn = o((() => {
	qn();
}));
// node_modules/@astryxdesign/core/dist/utils/parseStyleKey.js
function $n(e) {
	let t = "";
	for (let n of e) {
		let e = n.codePointAt(0) ?? 0;
		t += n === "\"" || n === "\\" || e < 32 || e === 127 ? `\\${(e === 0 ? 65533 : e).toString(16)} ` : n;
	}
	return t;
}
function er(e) {
	return e === "base" ? "" : e.split("+").map((e) => {
		let t = e.indexOf(":"), n = t === -1 ? e : e.slice(0, t), r = t === -1 ? e : e.slice(t + 1);
		return `[${Jn(n)}="${$n(r)}"]`;
	}).join("");
}
var tr = o((() => {
	Qn();
}));
// node_modules/@astryxdesign/core/dist/theme/derivedVarRegistry.js
function nr(e, t) {
	let n = rr[e];
	return n ? n.filter((e) => e.property === t) : [];
}
var rr, ir = o((() => {
	rr = {
		avatar: [{
			property: "borderRadius",
			vars: ["--_avatar-radius"]
		}],
		banner: [{
			property: "borderRadius",
			vars: ["--_banner-radius"]
		}],
		"bottom-sheet": [{
			property: "padding",
			expand: "container"
		}],
		button: [{
			property: "borderRadius",
			vars: ["--_button-radius"]
		}],
		card: [{
			property: "borderRadius",
			vars: ["--_card-radius"]
		}, {
			property: "padding",
			expand: "container"
		}],
		"chat-composer": [{
			property: "borderRadius",
			vars: ["--_chat-composer-radius"]
		}, {
			property: "padding",
			vars: ["--_chat-composer-padding"]
		}],
		dialog: [{
			property: "borderRadius",
			vars: ["--_dialog-radius"]
		}, {
			property: "padding",
			expand: "container"
		}],
		drawer: [{
			property: "padding",
			expand: "container"
		}],
		"context-menu": [{
			property: "borderRadius",
			vars: ["--_dropdown-menu-radius"]
		}, {
			property: "padding",
			vars: ["--_dropdown-menu-padding"]
		}],
		"dropdown-menu": [{
			property: "borderRadius",
			vars: ["--_dropdown-menu-radius"]
		}, {
			property: "padding",
			vars: ["--_dropdown-menu-padding"]
		}],
		field: [{
			property: "borderRadius",
			vars: ["--_field-radius"]
		}],
		"hover-card": [{
			property: "borderRadius",
			vars: ["--_hovercard-radius"]
		}],
		icon: [{
			property: "width",
			vars: ["--_icon-width"],
			replaces: !0
		}, {
			property: "height",
			vars: ["--_icon-height"],
			replaces: !0
		}],
		item: [{
			property: "paddingInline",
			vars: ["--_item-inset-inline"]
		}],
		"number-input": [{
			property: "padding",
			expand: "container"
		}, {
			property: "borderRadius",
			vars: ["--_field-radius"]
		}],
		popover: [{
			property: "borderRadius",
			vars: ["--_popover-radius"]
		}],
		"progress-bar-mark": [{
			property: "width",
			vars: ["--_progressbar-mark-width"],
			replaces: !0
		}, {
			property: "height",
			vars: ["--_progressbar-mark-height"],
			replaces: !0
		}],
		section: [{
			property: "padding",
			expand: "container"
		}],
		"segmented-control": [{
			property: "borderRadius",
			vars: ["--_segmented-control-radius"]
		}, {
			property: "padding",
			vars: ["--_segmented-control-padding"]
		}],
		"text-area": [{
			property: "paddingInline",
			vars: ["--_textarea-inline-padding"],
			replaces: !0
		}]
	};
}));
// node_modules/@astryxdesign/core/dist/theme/statusColor.js
function ar(e, t) {
	let n = e.a;
	return {
		r: e.r * n + t.r * (1 - n),
		g: e.g * n + t.g * (1 - n),
		b: e.b * n + t.b * (1 - n),
		a: 1
	};
}
function or({ r: e, g: t, b: n }) {
	return .2126 * hr(e) + .7152 * hr(t) + .0722 * hr(n);
}
function sr(e, t) {
	let n = t.a < 1 ? ar(t, {
		r: 255,
		g: 255,
		b: 255,
		a: 1
	}) : t, r = or(e.a < 1 ? ar(e, n) : e), i = or(n);
	return (Math.max(r, i) + .05) / (Math.min(r, i) + .05);
}
function cr({ r: e, g: t, b: n }) {
	let r = hr(e), i = hr(t), a = hr(n), o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a), l = .2104542553 * o + .793617785 * s - .0040720468 * c, u = 1.9779984951 * o - 2.428592205 * s + .4505937099 * c, d = .0259040371 * o + .7827717662 * s - .808675766 * c;
	return {
		l,
		c: Math.hypot(u, d),
		h: Math.atan2(d, u)
	};
}
function lr({ l: e, c: t, h: n }) {
	let r = t * Math.cos(n), i = t * Math.sin(n), a = (e + .3963377774 * r + .2158037573 * i) ** 3, o = (e - .1055613458 * r - .0638541728 * i) ** 3, s = (e - .0894841775 * r - 1.291485548 * i) ** 3;
	return [
		4.0767416621 * a - 3.3077115913 * o + .2309699292 * s,
		-1.2684380046 * a + 2.6097574011 * o - .3413193965 * s,
		-.0041960863 * a - .7034186147 * o + 1.707614701 * s
	];
}
function ur(e) {
	let t = e.c;
	for (let n = 0; n < 40; n++) {
		let n = lr({
			...e,
			c: t
		});
		if (n.every((e) => e >= -1e-4 && e <= 1.0001)) {
			let [e, t, r] = n.map((e) => gr(Math.min(1, Math.max(0, e))));
			return {
				r: e,
				g: t,
				b: r,
				a: 1
			};
		}
		t *= .9;
	}
	let [n, r, i] = lr({
		...e,
		c: 0
	}).map((e) => gr(Math.min(1, Math.max(0, e))));
	return {
		r: n,
		g: r,
		b: i,
		a: 1
	};
}
function dr(e) {
	let { l: t, c: n } = cr(e);
	return n >= .03 && t >= _r[0] && t <= _r[1];
}
function fr(e, t, n) {
	let r = (e) => t.every((t) => sr(e, t) >= n), i = {
		...e,
		a: 1
	};
	if (r(i)) return i;
	let a = t.reduce((e, t) => e + or(t), 0) / t.length, o = cr(i), s = a > .18, c = s ? 0 : o.l, l = s ? o.l : 1, u = (e) => ur({
		...o,
		l: e
	}), d = u(+!s);
	if (!r(d)) return null;
	for (let e = 0; e < 32; e++) {
		let e = (c + l) / 2, t = r(u(e));
		s ? t ? c = e : l = e : t ? l = e : c = e;
	}
	let f = u(s ? c : l);
	return r(f) ? f : d;
}
function pr(e) {
	return e === void 0 ? null : Ke(e);
}
function mr(e) {
	let t = qe(e.r, e.g, e.b);
	return e.a >= 1 ? t : `${t}${Math.round(e.a * 255).toString(16).padStart(2, "0").toUpperCase()}`;
}
var hr, gr, _r, vr = o((() => {
	Xe(), hr = (e) => {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, gr = (e) => (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055) * 255, _r = [.2, .95];
}));
// node_modules/@astryxdesign/core/dist/theme/statusRoleDerivation.js
function yr(e) {
	return `--color-${e}`;
}
function br(e) {
	let t = [], n = 0, r = "";
	for (let i of e) i === "(" && n++, i === ")" && n--, i === "," && n === 0 ? (t.push(r.trim()), r = "") : r += i;
	return t.push(r.trim()), t;
}
function xr(e, t, n, r = /* @__PURE__ */ new Set()) {
	if (!r.has(t)) return Sr(e, e[t] ?? O[t], n, /* @__PURE__ */ new Set([...r, t]));
}
function Sr(e, t, n, r) {
	if (Array.isArray(t)) return Sr(e, t[n === "light" ? 0 : 1], n, r);
	if (typeof t != "string") return;
	let i = t.trim();
	if (/^light-dark\(/i.test(i) && i.endsWith(")")) {
		let [t, a] = br(i.slice(i.indexOf("(") + 1, -1));
		return Sr(e, n === "light" ? t : a, n, r);
	}
	let a = /^var\(\s*(--[\w-]+)\s*(?:,(.*))?\)$/s.exec(i);
	return a ? xr(e, a[1], n, r) ?? (a[2] ? Sr(e, a[2], n, r) : void 0) : i;
}
function Cr(e) {
	let t = /* @__PURE__ */ new Set([...Object.keys(O), ...Object.keys(e)]), n = (n) => {
		let r = {};
		for (let i of t) {
			let t = xr(e, i, n);
			t !== void 0 && (r[i] = t);
		}
		return r;
	};
	return {
		light: n("light"),
		dark: n("dark")
	};
}
function wr() {
	return Pr ??= Cr(Nr), Pr;
}
function Tr(e, t, n) {
	let r = pr(t[yr(e)]);
	if (r !== null && dr(r)) return {
		...r,
		a: 1
	};
	let i = pr(wr()[n][yr(e)]);
	return i === null ? null : {
		...i,
		a: 1
	};
}
function Er(e, t) {
	return e.a < 1 ? ar(e, t) : e;
}
function Dr(e, t, n) {
	let r = pr(t[yr(e)]), i = Tr(e, t, n), a = pr(t["--color-background-surface"]), o = pr(t["--color-background-card"]), s = pr(t[`--color-${e}-muted`]), c = pr(t["--color-on-dark"]), l = pr(t["--color-on-light"]);
	if (r === null || i === null || a === null || o === null || s === null || c === null || l === null) return null;
	let u = Er(a, {
		r: 255,
		g: 255,
		b: 255,
		a: 1
	}), d = Er(o, u), f = Er(r, u), p = {}, m = Er(c, f), h = Er(l, f), g = sr(m, f) >= sr(h, f) ? m : h, _ = {
		r: 255,
		g: 255,
		b: 255,
		a: 1
	}, v = {
		r: 0,
		g: 0,
		b: 0,
		a: 1
	};
	p.on = sr(g, f) >= Ar ? g : sr(_, f) >= sr(v, f) ? _ : v;
	let y = fr(i, [u, d], jr);
	y !== null && (p.text = y);
	let b = fr(i, [ar(s.a < 1 ? s : {
		...s,
		a: 1
	}, u)], jr);
	return b !== null && (p.onMuted = b), p;
}
function Or(e, t = {}) {
	let n = new Set(Object.keys(e)), r = n.has("--color-background-surface") || n.has("--color-background-card"), i = n.has("--color-on-dark") || n.has("--color-on-light"), a = Cr({
		...t,
		...e
	}), o = [];
	for (let e of kr) {
		let t = n.has(yr(e)), s = n.has(`--color-${e}-muted`), c = {
			on: t || i,
			text: t || r,
			onMuted: t || s || r
		};
		if (!c.on && !c.text && !c.onMuted) continue;
		let l = Mr.map((t) => Dr(e, a[t], t));
		if (!l.some((e) => e === null)) for (let t of Object.keys(Fr)) {
			let r = Fr[t](e);
			if (!c[t] || n.has(r)) continue;
			let [i, a] = l.map((e) => e?.[t]);
			i !== void 0 && a !== void 0 && o.push([r, `light-dark(${mr(i)}, ${mr(a)})`]);
		}
	}
	return o;
}
var kr, Ar, jr, Mr, Nr, Pr, Fr, Ir = o((() => {
	M(), vr(), kr = [
		"info",
		"success",
		"warning",
		"error"
	], Ar = 4.5, jr = 4.58, Mr = ["light", "dark"], Nr = {}, Fr = {
		on: (e) => `--color-on-${e}`,
		text: (e) => `--color-text-${e}`,
		onMuted: (e) => `--color-on-${e}-muted`
	};
}));
// node_modules/@astryxdesign/core/dist/theme/declarationBoundary.js
function Lr(e) {
	return e === "\n" || e === "\r" || e === "\f";
}
function Rr(e) {
	return e === " " || e === "	" || Lr(e);
}
function zr(e) {
	return /^[0-9a-fA-F]$/.test(e);
}
function Br(e) {
	return /^[A-Za-z_]$/.test(e) || e.charCodeAt(0) >= 128;
}
function Vr(e) {
	return Br(e) || /^[0-9-]$/.test(e);
}
function Hr(e) {
	let t = e.replace(/\r\n?|\f/g, "\n").replace(/\0/g, "�"), n = "";
	for (let e = 0; e < t.length; e++) {
		let r = t.charCodeAt(e);
		if (r >= 55296 && r <= 56319) {
			let r = t.charCodeAt(e + 1);
			r >= 56320 && r <= 57343 ? (n += t[e] + t[e + 1], e++) : n += "�";
		} else n += r >= 56320 && r <= 57343 ? "�" : t[e];
	}
	return n;
}
function Ur(e, t) {
	return e[t] === "\\" && t + 1 < e.length && !Lr(e[t + 1]);
}
function Wr(e, t) {
	let n = e[t];
	if (n === "-") {
		let n = e[t + 1];
		return n !== void 0 && (n === "-" || Br(n) || Ur(e, t + 1));
	}
	return n === "\\" ? Ur(e, t) : n !== void 0 && Br(n);
}
function Gr(e, t) {
	if (zr(e[t])) {
		let n = t;
		for (; n < e.length && n - t < 6 && zr(e[n]);) n++;
		return n < e.length && Rr(e[n]) && n++, n;
	}
	return t + ((e.codePointAt(t) ?? 0) > 65535 ? 2 : 1);
}
function Kr(e, t) {
	let n = "", r = t;
	for (; r < e.length;) {
		let t = e[r];
		if (Vr(t)) n += t, r++;
		else if (Ur(e, r)) {
			let t = Gr(e, r + 1);
			if (zr(e[r + 1])) {
				let i = e.slice(r + 1, t).trim(), a = parseInt(i, 16);
				n += a === 0 || a > 1114111 || a >= 55296 && a <= 57343 ? "�" : String.fromCodePoint(a);
			} else n += e.slice(r + 1, t);
			r = t;
		} else break;
	}
	return {
		end: r,
		name: n
	};
}
function qr(e, t) {
	let n = e[t], r = t + 1;
	for (; r < e.length;) {
		let t = e[r];
		if (t === n) return { end: r + 1 };
		if (Lr(t)) return { reason: "a newline inside a quoted string makes a bad string" };
		if (t === "\\") {
			if (r + 1 >= e.length) break;
			r = Lr(e[r + 1]) ? r + 2 : Gr(e, r + 1);
		} else r++;
	}
	return { reason: `an unclosed ${n} string would swallow the rest of the rule` };
}
function Jr(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e[n];
		if (t === ")") return { end: n + 1 };
		if (Rr(t)) {
			for (; n < e.length && Rr(e[n]);) n++;
			if (n >= e.length) break;
			return e[n] === ")" ? { end: n + 1 } : { reason: "whitespace inside an unquoted url() makes a bad url" };
		}
		if (ri.test(t)) return { reason: "a non-printable character inside url() makes a bad url" };
		if (t === "\"" || t === "'" || t === "(") return { reason: `"${t}" inside an unquoted url() makes a bad url; quote the URL instead` };
		if (t === "\\") {
			if (!Ur(e, n)) return { reason: "a stray backslash inside url() makes a bad url" };
			n = Gr(e, n + 1);
		} else n++;
	}
	return { reason: "an unclosed url( would swallow the rest of the rule" };
}
function Yr(e) {
	let t = Hr(e), n = [], r = 0;
	for (; r < t.length;) {
		let e = t[r];
		if (e === "/" && t[r + 1] === "*") {
			let e = t.indexOf("*/", r + 2);
			if (e === -1) return "an unclosed /* comment would swallow the rest of the rule";
			r = e + 2;
		} else if (e === "\"" || e === "'") {
			let e = qr(t, r);
			if ("reason" in e) return e.reason;
			r = e.end;
		} else if (Wr(t, r)) {
			let e = Kr(t, r);
			if (r = e.end, t[r] === "(" && e.name.toLowerCase() === "url") {
				let e = r + 1;
				for (; e < t.length && Rr(t[e]);) e++;
				if (t[e] === "\"" || t[e] === "'") {
					n.push(")"), r += 1;
					continue;
				}
				let i = Jr(t, e);
				if ("reason" in i) return i.reason;
				r = i.end;
			}
		} else if (e === "\\") {
			if (r + 1 >= t.length) return "a trailing backslash would escape the declaration terminator";
			r = Lr(t[r + 1]) ? r + 1 : Gr(t, r + 1);
		} else if (e === "(" || e === "[" || e === "{") {
			if (e === "{" && n.length === 0) return "an unquoted \"{\" would open a nested block";
			n.push(ii[e]), r++;
		} else if (e === ")" || e === "]" || e === "}") {
			if (n.length === 0) return e === "}" ? "an unquoted \"}\" would close the rule" : `an unbalanced "${e}" has nothing to close`;
			let t = n.pop();
			if (t !== e) return `"${e}" does not close the open "${t === ")" ? "(" : t === "]" ? "[" : "{"}"`;
			r++;
		} else {
			if (e === ";" && n.length === 0) return "an unquoted \";\" would end the declaration";
			r++;
		}
	}
	if (n.length > 0) {
		let e = n[n.length - 1];
		return `an unclosed "${e === ")" ? "(" : e === "]" ? "[" : "{"}" would swallow the rest of the rule`;
	}
	return null;
}
function Xr(e, t) {
	let n = t;
	for (;;) {
		for (; n < e.length && Rr(e[n]);) n++;
		if (e[n] !== "/" || e[n + 1] !== "*") return n;
		let t = e.indexOf("*/", n + 2);
		if (t === -1) return e.length;
		n = t + 2;
	}
}
function Zr(e, t) {
	let n = Xr(e, t + 1);
	if (!Wr(e, n)) return null;
	let r = Kr(e, n);
	if (!r.name.startsWith("--")) return null;
	let i = Xr(e, r.end);
	return e[i] === "," || e[i] === ")" ? r.name : null;
}
function Qr(e, t) {
	let n = e[t], r = e[t + 1], i = e[t + 2];
	return n === "+" || n === "-" ? /^[0-9]$/.test(r ?? "") || r === "." && /^[0-9]$/.test(i ?? "") : /^[0-9]$/.test(n ?? "") || n === "." && /^[0-9]$/.test(r ?? "");
}
function $r(e, t) {
	let n = t;
	for ((e[n] === "+" || e[n] === "-") && n++; /^[0-9]$/.test(e[n] ?? "");) n++;
	if (e[n] === "." && /^[0-9]$/.test(e[n + 1] ?? "")) for (n += 2; /^[0-9]$/.test(e[n] ?? "");) n++;
	if ((e[n] === "e" || e[n] === "E") && (/^[0-9]$/.test(e[n + 1] ?? "") || (e[n + 1] === "+" || e[n + 1] === "-") && /^[0-9]$/.test(e[n + 2] ?? ""))) for (n++, (e[n] === "+" || e[n] === "-") && n++; /^[0-9]$/.test(e[n] ?? "");) n++;
	return n;
}
function ei(e) {
	let t = ai.get(e);
	if (t !== void 0) return t;
	let n = Yr(e);
	if (n !== null) {
		let t = {
			reason: n,
			references: [],
			important: !1,
			singleVarReference: null
		};
		return ai.size >= oi && ai.clear(), ai.set(e, t), t;
	}
	let r = Hr(e), i = [], a = [], o = [], s = [], c = 0, l = (e) => {
		a.length === 0 && (c++, s.length === 0 && s.push(e), o.push(e), o.length > 2 && o.shift());
	}, u = 0;
	for (; u < r.length;) {
		let e = r[u];
		if (Rr(e)) u++;
		else if (e === "/" && r[u + 1] === "*") u = r.indexOf("*/", u + 2) + 2;
		else if (e === "\"" || e === "'") {
			l({
				type: "other",
				value: e
			});
			let t = qr(r, u);
			u = "end" in t ? t.end : r.length;
		} else {
			if (e === "#") {
				let e = u + 1;
				if (Vr(r[e]) || Ur(r, e)) {
					l({
						type: "other",
						value: "#"
					}), u = Kr(r, e).end;
					continue;
				}
			}
			if (e === "@" && Wr(r, u + 1)) l({
				type: "other",
				value: "@"
			}), u = Kr(r, u + 1).end;
			else if (Qr(r, u)) l({
				type: "other",
				value: e
			}), u = $r(r, u), Wr(r, u) ? u = Kr(r, u).end : r[u] === "%" && u++;
			else if (Wr(r, u)) {
				let e = Kr(r, u);
				u = e.end;
				let t = r[u] === "(", n = t && e.name.toLowerCase() === "var" ? Zr(r, u) : null;
				if (l(n === null ? {
					type: t ? "other" : "ident",
					value: e.name
				} : {
					type: "var-function",
					value: e.name,
					reference: n
				}), t) {
					if (n !== null && i.push(n), e.name.toLowerCase() === "url") {
						let e = u + 1;
						for (; e < r.length && Rr(r[e]);) e++;
						if (r[e] !== "\"" && r[e] !== "'") {
							let t = Jr(r, e);
							u = "end" in t ? t.end : r.length;
							continue;
						}
					}
					a.push(")"), u++;
				}
			} else e === "(" || e === "[" || e === "{" ? (l({
				type: "other",
				value: e
			}), a.push(ii[e]), u++) : e === ")" || e === "]" || e === "}" ? (a.pop(), u++) : (l(e === "!" ? {
				type: "delim",
				value: e
			} : {
				type: "other",
				value: e
			}), u++);
		}
	}
	let d = o.at(-2), f = o.at(-1), p = d?.type === "delim" && d.value === "!" && f?.type === "ident" && f.value.toLowerCase() === "important", m = s[0], h = {
		reason: null,
		references: i,
		important: p,
		singleVarReference: c - (p ? 2 : 0) == 1 && m?.type === "var-function" ? m.reference ?? null : null
	};
	return ai.size >= oi && ai.clear(), ai.set(e, h), h;
}
function ti(e) {
	let t = Hr(e);
	if (t.length === 0 || !Wr(t, 0)) return null;
	let n = Kr(t, 0);
	return n.end === t.length ? n.name : null;
}
function ni(e) {
	let t = Hr(e);
	if (t.length === 0 || !Wr(t, 0)) return "a property name must be a CSS identifier";
	let { end: n } = Kr(t, 0);
	return n === t.length ? null : `a property name must be one CSS identifier; "${t[n]}" cannot appear in one`;
}
var ri, ii, ai, oi, si = o((() => {
	ri = /[\x01-\x08\x0b\x0e-\x1f\x7f]/, ii = {
		"(": ")",
		"[": "]",
		"{": "}"
	}, ai = /* @__PURE__ */ new Map(), oi = 4096;
})), ci, li = o((() => {
	ci = {
		largeTitle: [
			31,
			32,
			33,
			34,
			36,
			38,
			40,
			44,
			48,
			52,
			56,
			60
		],
		title1: [
			25,
			26,
			27,
			28,
			30,
			32,
			34,
			38,
			43,
			48,
			53,
			58
		],
		title2: [
			19,
			20,
			21,
			22,
			24,
			26,
			28,
			34,
			39,
			44,
			50,
			56
		],
		title3: [
			17,
			18,
			19,
			20,
			22,
			24,
			26,
			31,
			37,
			43,
			49,
			55
		],
		body: [
			14,
			15,
			16,
			17,
			19,
			21,
			23,
			28,
			33,
			40,
			47,
			53
		],
		footnote: [
			12,
			12,
			12,
			13,
			15,
			17,
			19,
			23,
			27,
			33,
			38,
			44
		],
		caption1: [
			11,
			11,
			11,
			12,
			14,
			16,
			18,
			22,
			26,
			32,
			37,
			43
		],
		caption2: [
			11,
			11,
			11,
			11,
			13,
			15,
			17,
			20,
			24,
			29,
			34,
			40
		]
	};
}));
// node_modules/@astryxdesign/core/dist/privateAttributes/textSizeProbe.stylex.js
function ui(e) {
	e.setAttribute(di, "");
}
var di, fi = o((() => {
	di = "data-astryx-text-size-probe";
}));
// node_modules/@astryxdesign/core/dist/utils/sharedResizeObserver.js
function pi() {
	return typeof ResizeObserver > "u" ? null : (_i ||= new ResizeObserver((e) => {
		for (let t of e) {
			let e = vi.get(t.target);
			if (e) for (let n of [...e.keys()]) n(t);
		}
	}), _i);
}
function mi(e) {
	return vi.has(e);
}
function hi(e, t) {
	let n = vi.get(e);
	n ? n.set(t, (n.get(t) ?? 0) + 1) : vi.set(e, /* @__PURE__ */ new Map([[t, 1]])), pi()?.observe(e), t({ target: e });
	let r = !0;
	return () => {
		r && (r = !1, gi(e, t));
	};
}
function gi(e, t) {
	let n = vi.get(e);
	if (t != null) {
		let e = n?.get(t);
		if (n == null || e == null) return;
		if (e > 1) {
			n.set(t, e - 1);
			return;
		}
		if (n.delete(t), n.size > 0) return;
	}
	vi.delete(e), _i && (_i.unobserve(e), vi.size === 0 && (_i.disconnect(), _i = null));
}
var _i, vi, yi = o((() => {
	_i = null, vi = /* @__PURE__ */ new Map();
}));
// node_modules/@astryxdesign/core/dist/theme/dynamicType.js
function bi(e) {
	return ci.body.findIndex((t) => Math.abs(t - e) < .5);
}
function xi(e) {
	return `--_dynamic-type-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`;
}
function Si(e) {
	return String(Number(e.toFixed(4)));
}
function Ci(e) {
	return e < 0 || e === Fi ? "" : Ti((t) => Si(ci[t][e] / ci[t][Fi]));
}
function wi() {
	return Ti(() => Ri);
}
function Ti(e) {
	let t = (e) => e.map(([e, t]) => `  ${e}: ${t};`).join("\n");
	return `@layer astryx-base {\n:root {\n${t(Di(ae))}\n}\n}\n:root {\n${t(Li.map((t) => [xi(t), e(t)]))}\n}`;
}
function Ei(e) {
	return `--_scaled-${e.slice(2)}`;
}
function Di(e) {
	let t = Object.keys(Ii), n = (t) => {
		let [n, r] = Ai(t && e[t] || "");
		return Oi(n) ? {
			value: n,
			important: r
		} : null;
	};
	return t.flatMap((r, i) => {
		let a = n(r);
		if (a === null) return [];
		let { value: o, important: s } = a, c = `calc(${o} * var(${xi(Ii[r])}, 1))`, l = t[i + 1], u = n(l), d = c;
		if (l !== void 0 && (e[l] === void 0 || u)) {
			let e = ji(o), t = u && ji(u.value);
			d = e !== null && t != null && e <= t ? `min(${c}, var(${Ei(l)}))` : `min(${c}, max(var(${Ei(l)}, ${o}), ${o}))`;
		}
		return [[Ei(r), d], [r, `var(${Ei(r)})${s}`]];
	});
}
function Oi(e) {
	return /\d[a-z]/i.test(e) && !/var\(|%|\d(?:em|ex|ch|ic|cap|lh)\b/i.test(e);
}
function ki(e) {
	let t = new Map(Di(Object.fromEntries(e))), n = new Map(zi);
	return e.flatMap(([e, r]) => {
		let i = t.get(e);
		if (i !== void 0) {
			let n = Ei(e);
			return [[n, t.get(n) ?? ""], [e, i]];
		}
		let [a, o] = Ai(r), s = n.get(e);
		return [[e, s !== void 0 && Oi(a) ? `calc(${a} * var(${xi(Ii[s])}, 1))${o}` : r]];
	});
}
function Ai(e) {
	let t = /\s*!\s*important\s*$/i.exec(e);
	return t ? [e.slice(0, t.index), " !important"] : [e, ""];
}
function ji(e) {
	let t = /^(-?\d*\.?\d+)(px|rem)$/.exec(e?.trim() ?? "");
	return t == null ? null : Number(t[1]) * (t[2] === "rem" ? 16 : 1);
}
function Mi(e) {
	let t = Bi.get(e);
	if (t == null) {
		let n = Ni(e);
		if (n == null) return;
		t = {
			holders: 0,
			stop: n
		}, Bi.set(e, t);
	}
	t.holders += 1;
	let n = t, r = !1;
	return () => {
		r || (r = !0, --n.holders, n.holders === 0 && (Bi.delete(e), n.stop()));
	};
}
function Ni(e) {
	let t = e.defaultView;
	if (t == null || typeof t.CSSStyleSheet != "function" || !Array.isArray(e.adoptedStyleSheets)) return;
	if (!t.CSS?.supports?.("font", "-apple-system-body")) return Pi(e, t);
	let n = e.createElement("span");
	n.setAttribute("aria-hidden", "true"), ui(n), n.style.cssText = "position:fixed;inset:0 auto auto 0;inline-size:1em;block-size:1em;visibility:hidden;pointer-events:none;font:-apple-system-body", (e.body ?? e.documentElement).append(n);
	let r = new t.CSSStyleSheet();
	e.adoptedStyleSheets = [...e.adoptedStyleSheets, r];
	let i = hi(n, () => r.replaceSync(Ci(bi(Number.parseFloat(t.getComputedStyle(n).fontSize)))));
	return () => {
		i(), n.remove(), e.adoptedStyleSheets = e.adoptedStyleSheets.filter((e) => e !== r);
	};
}
function Pi(e, t) {
	if (e.querySelector("meta[name=\"text-scale\"][content=\"scale\" i]") != null) return;
	let n = new t.CSSStyleSheet();
	return n.replaceSync(wi()), e.adoptedStyleSheets = [...e.adoptedStyleSheets, n], () => {
		e.adoptedStyleSheets = e.adoptedStyleSheets.filter((e) => e !== n);
	};
}
var Fi, Ii, Li, Ri, zi, Bi, Vi = o((() => {
	li(), fi(), yi(), M(), Fi = 3, Ii = {
		"--font-size-4xs": "caption2",
		"--font-size-3xs": "caption2",
		"--font-size-2xs": "caption2",
		"--font-size-xs": "caption1",
		"--font-size-sm": "footnote",
		"--font-size-base": "body",
		"--font-size-lg": "title3",
		"--font-size-xl": "title2",
		"--font-size-2xl": "title1",
		"--font-size-3xl": "title1",
		"--font-size-4xl": "largeTitle",
		"--font-size-5xl": "largeTitle"
	}, Li = Object.keys(ci).filter((e) => Object.values(Ii).includes(e)), Ri = "env(preferred-text-scale, 1)", zi = Object.entries(oe).flatMap(([e, t]) => {
		let n = /^var\((--font-size-[a-z0-9]+)\)$/.exec(t)?.[1];
		return e.endsWith("-size") && n !== void 0 && n in Ii ? [[e, n]] : [];
	}), Bi = /* @__PURE__ */ new WeakMap();
})), Hi, Ui, Wi, Gi = o((() => {
	Hi = "[data-astryx-press=\"on\"]", Ui = "[data-astryx-pressable]", Wi = `:is(${Hi}, ${Hi} :where(:not(${Ui}, ${Hi} ${Ui} *)), :where(:not(${Ui})):has(${Hi}))`;
}));
// node_modules/@astryxdesign/core/dist/theme/generateThemeRules.js
function Ki(e) {
	return `[data-${Gn}-theme="${e}"]`;
}
function qi(e) {
	return `[data-${Gn}-media="${e}"]`;
}
function Ji(e, t) {
	return `.${Wn}-${e}${t}`;
}
function Yi(e, t, n) {
	let r = Ji(e, t);
	return n ? `:is(${qi(n)}) :is(${r})` : r;
}
function Xi(e, t) {
	let n = [], r = 0, i = 0;
	for (let t = 0; t < e.length; t++) {
		let a = e[t];
		a === "(" ? r++ : a === ")" ? r = Math.max(0, r - 1) : a === "," && r === 0 && (n.push(e.slice(i, t).trim()), i = t + 1);
	}
	n.push(e.slice(i).trim());
	let a = Qi(t);
	return n.map((e) => `${e}${a}`).join(", ");
}
function Zi(e, t, n) {
	if (!new RegExp(Ka.source).test(t)) return [`  ${Xi(e, t)} {\n${n}\n  }`];
	let r = t.replace(Ka, Wi);
	return [`  @media not all and ${Ga} {\n  ${Xi(e, t)} {\n${n}\n  }\n  }`, `  @media ${Ga} {\n  ${Xi(e, r)} {\n${n}\n  }\n  }`];
}
function Qi(e) {
	if (!/^:hover(?![-\w])/.test(e) || e.includes("[aria-disabled")) return e;
	let t = e.indexOf("::");
	return t === -1 ? e + Wa : e.slice(0, t) + Wa + e.slice(t);
}
function $i(e) {
	return e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
function ea(e) {
	let t = {};
	for (let [n, r] of e) switch (Ja[n] ?? n) {
		case "padding": {
			let e = r.trim().split(/\s+/);
			e.length === 1 ? (t.blockStart = e[0], t.blockEnd = e[0], t.inline = e[0]) : e.length === 2 ? (t.blockStart = e[0], t.blockEnd = e[0], t.inline = e[1]) : e.length >= 3 && (t.blockStart = e[0], t.inline = e[1], t.blockEnd = e[2]);
			break;
		}
		case "paddingBlock": {
			let e = r.trim().split(/\s+/);
			t.blockStart = e[0], t.blockEnd = e[1] ?? e[0];
			break;
		}
		case "paddingInline": {
			let e = r.trim().split(/\s+/);
			e.length === 1 ? t.inline = e[0] : (t.inlineStart = e[0], t.inlineEnd = e[1]);
			break;
		}
		case "paddingBlockStart":
			t.blockStart = r;
			break;
		case "paddingBlockEnd":
			t.blockEnd = r;
			break;
		case "paddingInlineStart":
			t.inlineStart = r;
			break;
		case "paddingInlineEnd": t.inlineEnd = r;
	}
	return t;
}
function ta(e, t, n = !1) {
	let r = Hn(`${e}-padding`), i = [], a = t.inlineStart ?? t.inline, o = t.inlineEnd ?? t.inline;
	if (a != null && o != null && a === o && t.blockStart != null && t.blockEnd != null && a === t.blockStart && t.blockStart === t.blockEnd ? i.push([r, a ?? ""]) : (t.inlineStart != null || t.inlineEnd != null ? (a != null && i.push([`${r}-inline-start`, a]), o != null && i.push([`${r}-inline-end`, o])) : t.inline != null && i.push([`${r}-inline`, t.inline]), t.blockStart != null && i.push([`${r}-block-start`, t.blockStart]), t.blockEnd != null && i.push([`${r}-block-end`, t.blockEnd])), n) {
		let e = new Set(i.map(([e]) => e)), t = e.has(r) ? [
			`${r}-inline`,
			`${r}-inline-start`,
			`${r}-inline-end`,
			`${r}-block-start`,
			`${r}-block-end`
		] : e.has(`${r}-inline`) ? [`${r}-inline-start`, `${r}-inline-end`] : [];
		for (let n of t) e.has(n) || i.push([n, "initial"]);
	}
	return i;
}
function na(e) {
	return e ? (t) => e.push(t) : Xa;
}
function ra(e) {
	let t = JSON.stringify(e);
	return t.length > 80 ? `${t.slice(0, 77)}..."` : t;
}
function ia(e, t, n, r, i) {
	e(`dropped "${t}" in ${r}: ${i} (value: ${ra(n)})`);
}
function aa(e, t, n, r) {
	let i = ni(e) ?? Yr(t);
	return i === null || (ia(r, e, t, n, i), !1);
}
function oa(e, t, n, r = (e) => e) {
	let i = [];
	for (let [a, o] of e) {
		let e = L(o), s = r(a);
		aa(s, e, t, n) && i.push(`    ${s}: ${e};`);
	}
	return i.join("\n");
}
function L(e) {
	return typeof e == "string" ? e : String(e);
}
function R(e, ...t) {
	for (let n of t) for (let [t, r] of Object.entries(n ?? {})) {
		let n = ti(t), i = L(r), a = ei(i);
		n !== null && a.reason === null && (!e.important.has(n) || a.important) && (e.values[n] = i, a.important ? e.important.add(n) : e.important.delete(n));
	}
}
function sa(...e) {
	let t = {
		values: {},
		important: /* @__PURE__ */ new Set()
	};
	return R(t, ...e), t;
}
function ca(e, t, n) {
	let r = [...ei(n).references], i = /* @__PURE__ */ new Set();
	for (; r.length > 0;) {
		let n = r.pop();
		if (n !== void 0) {
			if (n === t) return !0;
			if (!i.has(n) && Object.prototype.hasOwnProperty.call(e, n)) {
				i.add(n);
				for (let i of ei(L(e[n])).references) (i === t || Object.prototype.hasOwnProperty.call(e, i)) && r.push(i);
			}
		}
	}
	return !1;
}
function la(e, t, n, r, i) {
	let a = e.width?.from;
	if (a !== void 0 && t < to[a]) return !1;
	let o = e.width?.below;
	return o !== void 0 && t >= to[o] ? !1 : (e.pointer === void 0 || e.pointer === n) && (e.contrast === void 0 || e.contrast === r) && (e.motion === void 0 || e.motion === i);
}
function ua(e) {
	let t = no.get(e);
	if (t !== void 0) return t;
	let n = /* @__PURE__ */ new Map();
	for (let t = 0; t <= 5; t++) for (let r of [
		"coarse",
		"fine",
		"none"
	]) for (let i of [
		"more",
		"less",
		"no-preference",
		"custom"
	]) for (let a of ["reduce", "no-preference"]) {
		let o = e.flatMap((e, n) => la(e.when, t, r, i, a) ? [n] : []);
		n.set(o.join(","), o);
	}
	let r = [...n.values()];
	return no.set(e, r), r;
}
function da(e, t, n, r, i, a = []) {
	let o = sa(e, Object.fromEntries(n), t);
	for (let e of i) {
		let t = r[e];
		R(o, t.tokens, Object.fromEntries(a[e] ?? []), t.localTokens);
	}
	for (let e of i) R(o, Object.fromEntries(ma(r[e].tokens)));
	return o.values;
}
function fa(e) {
	return !("__adaptations" in e) && !("__adaptationRules" in e) ? [] : Pa(e);
}
function pa(e, t = {}, n = []) {
	let r = Or(e, t), i = sa(e, Object.fromEntries(r), t).values, a = ua(n).map((i) => ({
		indexes: i,
		values: da(e, t, r, n, i)
	}));
	for (let [e, t] of Za) {
		let n = `var(${t})`;
		if (!(i[e] !== void 0 || i[t] === void 0 && !r.some(([e]) => e === t)) && a.every(({ values: t }) => t[e] !== void 0 || !ca(t, e, n))) {
			r.push([e, n]);
			for (let { values: t } of a) t[e] === void 0 && (t[e] = n);
		}
	}
	return r.sort(([e], [t]) => (eo.get(e) ?? 0) - (eo.get(t) ?? 0));
}
function ma(e) {
	let t = sa(e).values;
	return Za.flatMap(([e]) => {
		let n = t[e];
		return n === void 0 ? [] : [[e, L(n)]];
	});
}
function ha(e, t) {
	return ei(L(e)).singleVarReference === t;
}
function ga(e, t) {
	let n = Qa.get(e);
	return n !== void 0 && ha(t, n) ? t : "inherit";
}
function _a(e, t, n, r) {
	let i = n.map(() => []), a = sa(e, Object.fromEntries(r), t).values, o = ua(n).map((a) => ({
		indexes: a,
		values: da(e, t, r, n, a, i)
	}));
	for (let [r, s] of n.entries()) {
		let n = sa(s.tokens, s.localTokens).values;
		if (Object.keys(n).some((e) => $a.test(e))) {
			let o = new Map(Or({
				...e,
				...s.tokens
			}, {
				...t,
				...s.localTokens
			}));
			for (let [e, t] of o) n[e] === void 0 && a[e] !== t && i[r].push([e, t]);
		}
		let c = new Map(i[r]), l = {
			...n,
			...Object.fromEntries(c)
		};
		for (let [e, t] of Za) {
			let s = `var(${t})`, u = a[e];
			if (c.has(e) || n[e] !== void 0 || l[t] === void 0 && !i[r].some(([e]) => e === t) || u !== void 0) continue;
			let d = o.filter(({ indexes: e }) => e.includes(r));
			if (d.every(({ values: t }) => t[e] !== void 0 || !ca(t, e, s))) {
				i[r].push([e, s]);
				for (let { values: t } of d) t[e] === void 0 && (t[e] = s);
			}
		}
	}
	return i;
}
function va(e, t, n, r, i) {
	let a = [], o = sa(t, Object.fromEntries(i), n).values, s = new Set(Or(t, n).map(([e]) => e)), c = sa(e).values, l = r.map((e) => new Map(ma(e.tokens))), u = ua(r).map((e) => ({
		indexes: e,
		values: { ...c }
	})), d = (e, t, n) => {
		let r = sa({ [e]: t });
		for (let t of n) {
			let n = l[t].get(e);
			n !== void 0 && R(r, { [e]: ga(e, n) });
		}
		return L(r.values[e]);
	};
	for (let [e, t] of Za) {
		let n = `var(${t})`, r = o[e];
		if (c[e] !== void 0 || c[t] === void 0 && !a.some(([e]) => e === t) || r !== void 0 && !ha(r, t) && !s.has(e)) continue;
		let i = u.map(({ indexes: t, values: r }) => ({
			values: r,
			candidate: d(e, n, t)
		}));
		if (i.every(({ values: t, candidate: n }) => t[e] === n || !ca(t, e, n))) {
			a.push([e, n]);
			for (let { values: t, candidate: n } of i) t[e] = n;
		}
	}
	let f = new Set(kr.filter((e) => c[`--color-${e}`] !== void 0 && c[`--color-on-${e}`] === void 0).map((e) => `--color-on-${e}`));
	if (f.size > 0) for (let [r, i] of Or({
		...t,
		...e
	}, n)) f.has(r) && o[r] !== i && a.push([r, i]);
	return a;
}
function ya(e, t, n, r = Object.entries(e.tokens)) {
	let i = [oa(ki(r), `${t}tokens`, n), oa(Object.entries(e.localTokens ?? {}), `${t}localTokens`, n)].filter((e) => e.length > 0).join("\n");
	return r.length > 0 || Object.keys(e.localTokens ?? {}).length > 0 ? `  :scope {\n${i}\n  }` : null;
}
function ba(e, t, n) {
	return `${e}components.${t}[${JSON.stringify(n)}]`;
}
function xa(e) {
	return Object.entries(e ?? {}).map(([e, t]) => [
		e,
		typeof t,
		L(t)
	]);
}
function Sa(e, t) {
	return JSON.stringify([
		xa(e.tokens),
		xa(e.localTokens),
		t.map((e) => [
			e.query,
			e.when,
			xa(e.tokens),
			xa(e.localTokens),
			e.components
		])
	]);
}
function Ca(e) {
	let t = Pa(e), n = Sa(e, t), r = ro.get(e);
	if (r?.signature === n) return r.context;
	let i = {
		theme: e,
		rules: t,
		rootAliases: pa(e.tokens, e.localTokens, t)
	};
	return ro.set(e, {
		signature: n,
		context: i
	}), i;
}
function wa(e) {
	return io?.theme === e ? io : Ca(e);
}
function Ta(e) {
	return e.adaptationAliases ??= _a(e.theme.tokens, e.theme.localTokens, e.rules, e.rootAliases), e.adaptationAliases;
}
function Ea(e, t) {
	let n = [], r = na(t), i = (e) => `var(${e})`, a = io?.theme === e ? io : void 0, o = a?.rules ?? fa(e), s = a?.rootAliases ?? pa(e.tokens, e.localTokens, o), c = ya(e, "", r, [...Object.entries(e.tokens), ...s]);
	return c !== null && n.push(c), e.tokens["--font-family-body"] && n.push("  :scope {\n    font-family: var(--font-family-body);\n  }"), e.components && ka(e.components, n, { sink: r }), Aa(i, n), ja(e.components || {}, n), Ma(e.components || {}, n), Da(e.components || {}, n), n;
}
function Da(e, t, { surface: n, inheritedComponents: r, forceAll: i = !1, authoredOnly: a = !1 } = {}) {
	let o = e.heading, s = o && typeof o == "object" && !Array.isArray(o) ? o : void 0;
	if (!s && !i) return;
	let c = r?.heading, l = c && typeof c == "object" ? c : void 0;
	for (let [e, r] of Object.entries(ao)) {
		let i = `weight:${e}`, o = s ? Oa(s, i) : void 0;
		if (a && o === void 0) continue;
		let c = l ? Oa(l, i) : void 0, u = o ?? c ?? r, d = Yi("heading", er(i), n);
		t.push(`  ${d} { font-weight: ${u}; }`);
	}
}
function Oa(e, t) {
	let n = e[t];
	if (typeof n != "object" || !n || Array.isArray(n)) return;
	let r = n.fontWeight;
	return typeof r == "string" && Yr(r) === null ? r : void 0;
}
function ka(e, t, { resetInheritedPaddingSpecificity: n = !1, surface: r, sink: i = Xa, location: a = "" } = {}) {
	for (let [o, s] of Object.entries(e)) for (let [e, c] of Object.entries(s)) {
		let s = Object.entries(c);
		if (s.length === 0) continue;
		let l = Yi(o, er(e), r), u = ba(a, o, e), d = [], f = [];
		for (let [e, t] of s) e.startsWith(":") && typeof t == "object" ? f.push([e, t]) : aa($i(e), `${t}`, u, i) && d.push([e, t]);
		let p = d, m = [], h = !1, g = /* @__PURE__ */ new Set();
		for (let [e, t] of d) {
			let n = nr(o, e), r = qa.has(e) && e !== "padding" ? nr(o, "padding") : [];
			for (let i of [...n, ...r]) if (i.expand === "container" && qa.has(e) && (h = !0), i.replaces && g.add(e), i.vars) for (let e of i.vars) m.push([e, t]);
			e in Ja && nr(o, "padding").some((e) => e.expand === "container") && (h = !0);
		}
		if (h) {
			let e = d.filter(([e]) => Ya.has(e)), t = d.filter(([e]) => !Ya.has(e)), r = ta(o, ea(e), n);
			p = [...t, ...r];
		}
		if (g.size > 0 && (p = p.filter(([e]) => !g.has(e))), m.length > 0 && (p = [...p, ...m]), p.length > 0) {
			let e = oa(p, u, i, $i);
			t.push(`  ${l} {\n${e}\n  }`);
		}
		for (let [e, n] of f) {
			let r = Object.entries(n);
			if (r.length > 0) {
				let n = oa(r, `${u}[${JSON.stringify(e)}]`, i, $i);
				t.push(...Zi(l, e, n));
			}
		}
	}
}
function Aa(e, t) {
	t.push("  :where(h1, h2, h3, h4, h5, h6) {\n    font-family: var(--font-family-heading);\n    color: var(--color-text-primary);\n  }");
	for (let n = 1; n <= 6; n++) t.push(`  :where(h${n}) {
    font-size: ${e(`--text-heading-${n}-size`)};
    font-weight: ${e(`--text-heading-${n}-weight`)};
    line-height: ${e(`--text-heading-${n}-leading`)};
  }`);
	t.push(`  :where(p) {
    font-family: var(--font-family-body);
    font-size: ${e("--text-body-size")};
    font-weight: ${e("--text-body-weight")};
    line-height: ${e("--text-body-leading")};
    color: var(--color-text-primary);
  }`), t.push(`  :where(small) {
    font-size: ${e("--text-supporting-size")};
    font-weight: ${e("--text-supporting-weight")};
    line-height: ${e("--text-supporting-leading")};
    color: var(--color-text-secondary);
  }`), t.push(`  :where(code, pre) {
    font-family: var(--font-family-code);
    font-size: ${e("--text-code-size")};
    line-height: ${e("--text-code-leading")};
  }`), t.push("  :where(hr) {\n    border: none;\n    border-top: 1px solid var(--color-border);\n  }");
}
function ja(e, t, n) {
	let r = {
		primary: "var(--color-text-primary)",
		secondary: "var(--color-text-secondary)",
		disabled: "var(--color-text-disabled)",
		placeholder: "var(--color-text-secondary)",
		accent: "var(--color-text-accent)",
		inherit: "inherit"
	}, i = "text" in e, a = "heading" in e, o = "link" in e;
	if (i || a || o) for (let [e, s] of Object.entries(r)) i && t.push(`  ${Yi("text", er(`color:${e}`), n)} { color: ${s}; }`), a && t.push(`  ${Yi("heading", er(`color:${e}`), n)} { color: ${s}; }`), o && t.push(`  ${Yi("link", er(`color:${e}`), n)} { color: ${s}; }`);
}
function Ma(e, t, n) {
	if ("text" in e) for (let [e, r] of Object.entries(oo)) {
		let i = er(`size:${e}`);
		t.push(`  ${Yi("text", i, n)} { font-size: ${r}; }`);
	}
}
function Na(e, t) {
	let n = Ea(e, t), r = [], i = [];
	for (let e of n) e.trimStart().startsWith(":where(") ? r.push(e) : i.push(e);
	return {
		component: i,
		prose: r
	};
}
function Pa(e) {
	let t = e.__adaptations === void 0 ? void 0 : nn(e.name, e.__adaptations, void 0);
	return Array.isArray(e.__adaptationRules) ? e.__adaptationRules : t === void 0 ? [] : hn(e.name, t, e.__axes ?? {}, e.tokens, e.localTokens, e.components) ?? [];
}
function Fa(e, t) {
	let n = [], r = Ki(e.name), i = na(t), { rules: a, rootAliases: o } = wa(e), s = /* @__PURE__ */ new Map();
	for (let t of ["dark", "light"]) {
		let r = t === "dark" ? e.__onDark : e.__onLight;
		if (!r) continue;
		let c = t === "dark" ? "onDark." : "onLight.", l = va(r.tokens, e.tokens, e.localTokens, a, o);
		s.set(t, l);
		let u = [...Object.entries(r.tokens), ...l];
		if (u.length > 0) {
			let e = oa(ki(u), `${c}tokens`, i);
			n.push(`  ${qi(t)} {\n${e}\n  }`);
		}
		r.components && (ka(r.components, n, {
			resetInheritedPaddingSpecificity: !0,
			surface: t,
			sink: i,
			location: c
		}), ja(r.components, n, t), Ma(r.components, n, t), Da(r.components, n, {
			surface: t,
			inheritedComponents: e.components
		}));
	}
	let c = [];
	for (let [t, n] of a.entries()) {
		let a = ma(n.tokens);
		if (a.length === 0) continue;
		let o = [];
		for (let n of ["dark", "light"]) {
			if (!(n === "dark" ? e.__onDark : e.__onLight)) continue;
			let r = new Set((s.get(n) ?? []).map(([e]) => e)), c = a.filter(([e]) => r.has(e)).map(([e, t]) => [e, ga(e, t)]);
			if (c.length === 0) continue;
			let l = oa(c, `adaptations[${t}].on${n}.statusRoles.`, i);
			o.push(`  ${qi(n)} {\n${l}\n  }`);
		}
		o.length > 0 && c.push(Ra(n.query, o, r));
	}
	if (n.length === 0 && c.length === 0) return "";
	let l = [];
	if (n.length > 0) {
		let e = n.join("\n\n");
		l.push(`@scope (${r}) to (${Ua}) {\n${e}\n}`);
	}
	return l.push(...c), l.join("\n\n");
}
function Ia(e, t, n, r) {
	let i = [], a = ya(e, t, n, [...Object.entries(e.tokens), ...r]);
	return a !== null && i.push(a), e.components && (ka(e.components, i, {
		resetInheritedPaddingSpecificity: !0,
		sink: n,
		location: t
	}), ja(e.components, i), Ma(e.components, i)), i;
}
function La(e) {
	let t = e?.heading;
	return typeof t == "object" && !!t && !Array.isArray(t);
}
function Ra(e, t, n) {
	return `@media ${e} {\n  @scope (${n}) to (${Ua}) {\n${t.map(Ba).join("\n\n")}\n  }\n}`;
}
function za(e, t) {
	let n = na(t), r = wa(e), { rules: i } = r;
	if (i.length === 0) return {
		prose: "",
		component: ""
	};
	let a = Ki(e.name), o = [], s = i.some((e) => La(e.components)), c = Ta(r);
	for (let [e, t] of i.entries()) {
		let r = Ia(t, `adaptations[${e}].`, n, c[e]);
		r.length !== 0 && o.push(Ra(t.query, r, a));
	}
	for (let [e, t] of i.entries()) {
		let r = ma(t.tokens);
		if (r.length === 0) continue;
		let i = ya({ tokens: {} }, `adaptations[${e}].statusRoles.`, n, r);
		i !== null && o.push(Ra(t.query, [i], a));
	}
	if (s) {
		let t = [];
		Da(e.components ?? {}, t, { forceAll: !0 }), o.push(`@scope (${a}) to (${Ua}) {\n${t.join("\n\n")}\n}`);
		for (let e of i) {
			let t = [];
			Da(e.components ?? {}, t, { authoredOnly: !0 }), t.length > 0 && o.push(Ra(e.query, t, a));
		}
	}
	return {
		prose: "",
		component: o.join("\n\n")
	};
}
function Ba(e) {
	return `  ${e}`;
}
function Va(e, t) {
	if (io?.theme === e) return Ha(e, t);
	let n = io;
	io = Ca(e);
	try {
		return Ha(e, t);
	} finally {
		io = n;
	}
}
function Ha(e, t) {
	let { component: n, prose: r } = Na(e, t), i = Ki(e.name), a = Ua, o = "";
	r.length > 0 && (o = `@scope (${i}) to (${a}) {\n${r.join("\n\n")}\n}`);
	let s = "";
	n.length > 0 && (s = `@scope (${i}) to (${a}) {\n${n.join("\n\n")}\n}`);
	let c = za(e, t);
	c.component && (s = s ? `${s}\n\n${c.component}` : c.component);
	let l = Fa(e, t);
	return l && (s = s ? `${s}\n\n${l}` : l), {
		prose: o,
		component: s
	};
}
var Ua, Wa, Ga, Ka, qa, Ja, Ya, Xa, Za, Qa, $a, eo, to, no, ro, io, ao, oo, so = o((() => {
	En(), tr(), ir(), Ir(), qn(), si(), Vi(), Gi(), Ua = `[data-${Gn}-theme]`, Wa = ":where(:not(:disabled,[aria-disabled=\"true\"]))", Ga = "(pointer: coarse)", Ka = /:active(?![-\w])/g, qa = /* @__PURE__ */ new Set([
		"padding",
		"paddingBlock",
		"paddingInline",
		"paddingBlockStart",
		"paddingBlockEnd",
		"paddingInlineStart",
		"paddingInlineEnd"
	]), Ja = {
		paddingTop: "paddingBlockStart",
		paddingBottom: "paddingBlockEnd"
	}, Ya = /* @__PURE__ */ new Set([...qa, ...Object.keys(Ja)]), Xa = (e) => {
		console.warn(`[astryx theme] ${e}`);
	}, Za = [
		["--color-text-info", "--color-text-blue"],
		["--color-text-success", "--color-text-green"],
		["--color-text-warning", "--color-text-yellow"],
		["--color-text-error", "--color-text-red"],
		["--color-on-info-muted", "--color-text-blue"],
		["--color-on-success-muted", "--color-text-green"],
		["--color-on-warning-muted", "--color-text-yellow"],
		["--color-on-error-muted", "--color-text-red"],
		["--color-icon-info", "--color-text-info"],
		["--color-icon-success", "--color-text-success"],
		["--color-icon-warning", "--color-text-warning"],
		["--color-icon-error", "--color-text-error"],
		["--color-border-info", "--color-text-info"],
		["--color-border-success", "--color-text-success"],
		["--color-border-warning", "--color-text-warning"],
		["--color-border-error", "--color-text-error"],
		["--duration-exit", "--duration-fast"]
	], Qa = new Map(Za), $a = /^--color-(?:info|success|warning|error|on-|background-surface|background-card)/, eo = new Map(Za.map(([e], t) => [e, t])), to = {
		sm: 1,
		md: 2,
		lg: 3,
		xl: 4,
		"2xl": 5
	}, no = /* @__PURE__ */ new WeakMap(), ro = /* @__PURE__ */ new WeakMap(), ao = {
		normal: "var(--font-weight-normal)",
		medium: "var(--font-weight-medium)",
		semibold: "var(--font-weight-semibold)",
		bold: "var(--font-weight-bold)"
	}, oo = {
		"4xs": "var(--font-size-4xs)",
		"3xs": "var(--font-size-3xs)",
		"2xs": "var(--font-size-2xs)",
		xsm: "var(--font-size-xs)",
		sm: "var(--font-size-sm)",
		base: "var(--font-size-base)",
		lg: "var(--font-size-lg)",
		xl: "var(--font-size-xl)",
		"2xl": "var(--font-size-2xl)",
		"3xl": "var(--font-size-3xl)",
		"4xl": "var(--font-size-4xl)"
	};
})), co = o((() => {
	so();
})), lo, uo = o((() => {
	lo = "(pointer: coarse)";
}));
// node_modules/@astryxdesign/core/dist/utils/coarsePointer.js
function fo(e) {
	return po(e, lo);
}
function po(e, t) {
	return typeof e?.matchMedia == "function" && e.matchMedia(t).matches;
}
function mo(e, t, n) {
	if (typeof e?.matchMedia != "function") return () => {};
	let r = e.matchMedia(t), i = () => n(r.matches);
	return typeof r.addEventListener == "function" ? (r.addEventListener("change", i), () => r.removeEventListener("change", i)) : (r.addListener(i), () => r.removeListener(i));
}
function ho(e, t) {
	return mo(e, lo, t);
}
var go = o((() => {
	uo();
}));
// node_modules/@astryxdesign/core/dist/utils/sharedContext.js
function _o(e, t, n) {
	let r = On(Dn(`context/${e}`, t), () => /* @__PURE__ */ new WeakMap(), (e) => e instanceof WeakMap), i = r.get(vo.createContext);
	if (i != null) return i;
	let a = /*#__PURE__*/ (0, vo.createContext)(n);
	return a.displayName = e, r.set(vo.createContext, a), a;
}
var vo, yo = o((() => {
	vo = /* @__PURE__ */ u(f(), 1), Mn();
}));
// node_modules/@astryxdesign/core/dist/theme/useTheme.js
function bo() {
	return typeof document > "u" ? null : document.documentElement.getAttribute(Vn("theme"));
}
function xo() {
	return null;
}
function So() {
	return null;
}
function Co() {
	for (let e of Ao) e();
}
function wo(e) {
	return Ao.add(e), Ao.size === 1 && typeof MutationObserver < "u" && (jo = new MutationObserver(Co), jo.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [Vn("theme")]
	})), () => {
		Ao.delete(e), Ao.size === 0 && jo && (jo.disconnect(), jo = null);
	};
}
function To() {
	return () => {};
}
function Eo(e) {
	return (0, Oo.useSyncExternalStore)(e ? To : wo, e ? So : bo, xo);
}
function Do() {
	let e = (0, Oo.use)(ko), t = Eo(e != null);
	return e?.theme.name ?? t;
}
var Oo, ko, Ao, jo, Mo = o((() => {
	Oo = /* @__PURE__ */ u(f(), 1), qn(), yo(), ko = _o("ThemeContext", 1, null), ko.displayName = "ThemeContext", Ao = /* @__PURE__ */ new Set(), jo = null;
}));
// node_modules/@astryxdesign/core/dist/utils/devWarning.js
function No() {
	return (e, t, n = t) => {};
}
// node_modules/@astryxdesign/core/dist/privateAttributes/reducedMotion.stylex.js
var Po = "data-astryx-reduced-motion";
function Fo(e) {
	return e ? { [Po]: "" } : {};
}
function Io(e, t) {
	t ? e.setAttribute(Po, "") : e.removeAttribute(Po);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var Lo = /* @__PURE__ */ s(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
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
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), Ro = /* @__PURE__ */ s(((e, t) => {
	t.exports = Lo();
})), z = /* @__PURE__ */ u(f(), 1);
x(), D(), co(), zn(), qn(), Vi(), Mo(), Be(), yo();
var B = Ro(), zo = {
	base: {
		k1xSpc: "xjp7ctv",
		kMwMTN: "x1tgivj0",
		kMv6JI: "x9ynric",
		$$css: !0
	},
	light: {
		kQNsl9: "x19aimcq",
		$$css: !0
	},
	dark: {
		kQNsl9: "xntwwlm",
		$$css: !0
	},
	system: {
		kQNsl9: "x108lcm5",
		$$css: !0
	},
	reducedMotion: {
		"--_astryx-reduced-motion": "x1e3mt4b",
		$$css: !0
	}
}, Bo = _o("ThemeNestingContext", 1, !1);
Bo.displayName = "ThemeNestingContext";
var Vo = /* @__PURE__ */ new Map(), Ho = "@layer reset, astryx-base, astryx-theme;";
function V(e, t) {
	let { prose: n, component: r } = Va(e), i = [];
	if (n) {
		let r = document.createElement("style");
		r.setAttribute(Vn("theme-prose"), e.name), r.setAttribute(Vn("id"), t), r.textContent = `${Ho}\n@layer reset {\n${n}\n}`, document.head.appendChild(r), i.push(r);
	}
	if (r) {
		let n = document.createElement("style");
		n.setAttribute(Vn("theme"), e.name), n.setAttribute(Vn("id"), t), n.textContent = `${Ho}\n@layer astryx-theme {\n${r}\n}`, document.head.appendChild(n), i.push(n);
	}
	return i;
}
function Uo(e, t, n) {
	for (let t of e.styles) t.remove();
	e.theme = t, e.styles = V(t, n);
}
function Wo(e) {
	let t = (0, z.useId)(), [n] = (0, z.useState)(() => ({}));
	(0, z.useInsertionEffect)(() => {
		if (e.__built) return;
		let r = `astryx-theme-${e.name}`, i = Vo.get(r);
		i ?? (`${e.name}`, `${e.name}${e.name}${e.name}${e.name}`, i = {
			users: /* @__PURE__ */ new Map(),
			owner: n,
			formerOwner: null,
			theme: e,
			styles: V(e, t)
		}, Vo.set(r, i)), i.users.set(n, {
			theme: e,
			id: t
		}), i.formerOwner === n && (i.owner = n, i.formerOwner = null, i.theme !== e && Uo(i, e, t));
		let a = i;
		return () => {
			if (a.users.delete(n), a.users.size === 0) {
				for (let e of a.styles) e.remove();
				Vo.delete(r);
				return;
			}
			if (a.owner !== n) return;
			let [e, t] = [...a.users][0];
			a.owner = e, a.formerOwner = n, t.theme !== a.theme && Uo(a, t.theme, t.id);
		};
	}, [
		e,
		t,
		n
	]);
}
function Go(e, t, n, r) {
	b(() => {
		if (!e && typeof document < "u") return t === "light" || t === "dark" ? document.documentElement.setAttribute("data-theme", t) : document.documentElement.removeAttribute("data-theme"), document.documentElement.setAttribute(Vn("theme"), n), Io(document.documentElement, r), r ? document.documentElement.style.setProperty(Re, "1") : document.documentElement.style.removeProperty(Re), () => {
			document.documentElement.removeAttribute("data-theme"), document.documentElement.removeAttribute(Vn("theme")), Io(document.documentElement, !1), document.documentElement.style.removeProperty(Re);
		};
	}, [
		e,
		t,
		n,
		r
	]);
}
function Ko(e) {
	b(() => {
		if (!(e || typeof document > "u")) return Mi(document);
	}, [e]);
}
function qo({ theme: e, mode: t = "system", children: n }) {
	let r = (0, z.use)(Bo);
	In(e), Wo(e);
	let i = Ae(e.__axes?.motion).reducedMotion === "always";
	Go(r, t, e.name, i), Ko(r);
	let a = t === "dark" ? zo.dark : t === "light" ? zo.light : zo.system, o = (0, z.useMemo)(() => ({
		theme: e,
		mode: t
	}), [e, t]);
	return /*#__PURE__*/ (0, B.jsx)(ko, {
		value: o,
		children: /*#__PURE__*/ (0, B.jsx)(Bo, {
			value: !0,
			children: /*#__PURE__*/ (0, B.jsx)("div", {
				...C(zo.base, a, i && zo.reducedMotion),
				"data-astryx-theme": e.name,
				...Fo(i),
				"data-theme": t === "system" ? void 0 : t,
				children: n
			})
		})
	});
}
qo.displayName = "Theme";
// node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var Jo = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function Yo(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: Jo(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var Xo = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, Zo = (e) => {
	let t = Xo(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Qo = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), $o = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function es(e) {
	return e != null;
}
function ts(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? $o.width, a = e.size ?? e.height ?? $o.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? Qo(...c) : Qo("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? $o["stroke-width"]) * Number(e.size ?? e.width ?? $o.width) / Number(t.size ?? t.width ?? $o.width) : t.strokeWidth ?? $o["stroke-width"];
	return [
		"svg",
		{
			...Object.entries($o).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && es(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && es(t.width) && { [r("width")]: t.width },
			..."height" in t && es(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function ns(e, t = {}) {
	return ts(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var rs = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, is = (0, z.createContext)({}), as = () => (0, z.useContext)(is), os = (0, z.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = as() ?? {}, y = !!c || rs(d), [b, x, S = []] = ns(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: Qo(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return (0, z.createElement)(b, {
		ref: f,
		...x
	}, [...S.map(([e, t]) => (0, z.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function H(e, t = [], n = []) {
	let r = typeof e == "string" ? Yo(e, t, n) : e, i = (0, z.forwardRef)(({ className: e, ...t }, n) => (0, z.createElement)(os, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = Zo(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-down.mjs
var ss = {
	name: "arrow-down",
	size: 24,
	node: [["path", {
		d: "M12 5v14",
		key: "s699le"
	}], ["path", {
		d: "m19 12-7 7-7-7",
		key: "1idqje"
	}]]
};
ss.node;
var cs = H(ss), ls = {
	name: "arrow-up-down",
	size: 24,
	node: [
		["path", {
			d: "m21 16-4 4-4-4",
			key: "f6ql7i"
		}],
		["path", {
			d: "M17 20V4",
			key: "1ejh1v"
		}],
		["path", {
			d: "m3 8 4-4 4 4",
			key: "11wl7u"
		}],
		["path", {
			d: "M7 4v16",
			key: "1glfcx"
		}]
	]
};
ls.node;
var us = H(ls), ds = {
	name: "arrow-up",
	size: 24,
	node: [["path", {
		d: "m5 12 7-7 7 7",
		key: "hav0vg"
	}], ["path", {
		d: "M12 19V5",
		key: "x0mq9r"
	}]]
};
ds.node;
var fs = H(ds), ps = {
	name: "calendar",
	size: 24,
	node: [
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}]
	]
};
ps.node;
var ms = H(ps), hs = {
	name: "check-check",
	size: 24,
	node: [["path", {
		d: "M18 6 7 17l-5-5",
		key: "116fxf"
	}], ["path", {
		d: "m22 10-7.5 7.5L13 16",
		key: "ke71qq"
	}]]
};
hs.node;
var gs = H(hs), _s = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
_s.node;
var vs = H(_s), ys = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
ys.node;
var bs = H(ys), xs = {
	name: "chevron-left",
	size: 24,
	node: [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]]
};
xs.node;
var Ss = H(xs), Cs = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
Cs.node;
var ws = H(Cs), Ts = {
	name: "chevrons-left",
	size: 24,
	node: [["path", {
		d: "m11 17-5-5 5-5",
		key: "13zhaf"
	}], ["path", {
		d: "m18 17-5-5 5-5",
		key: "h8a8et"
	}]]
};
Ts.node;
var Es = H(Ts), Ds = {
	name: "chevrons-right",
	size: 24,
	node: [["path", {
		d: "m6 17 5-5-5-5",
		key: "xnjwq"
	}], ["path", {
		d: "m13 17 5-5-5-5",
		key: "17xmmf"
	}]]
};
Ds.node;
var Os = H(Ds), ks = {
	name: "circle-check-big",
	size: 24,
	node: [["path", {
		d: "M21.801 10A10 10 0 1 1 17 3.335",
		key: "yps3ct"
	}], ["path", {
		d: "m9 11 3 3L22 4",
		key: "1pflzl"
	}]],
	aliases: ["check-circle"]
};
ks.node;
var As = H(ks), js = {
	name: "circle-x",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "m15 9-6 6",
			key: "1uzhvr"
		}],
		["path", {
			d: "m9 9 6 6",
			key: "z0biqf"
		}]
	],
	aliases: ["x-circle"]
};
js.node;
var Ms = H(js), Ns = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6l4 2",
		key: "mmk7yg"
	}]]
};
Ns.node;
var Ps = H(Ns), Fs = {
	name: "columns-2",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}], ["path", {
		d: "M12 3v18",
		key: "108xh3"
	}]],
	aliases: ["columns"]
};
Fs.node;
var Is = H(Fs), Ls = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]]
};
Ls.node;
var Rs = H(Ls), zs = {
	name: "ellipsis",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "1",
			key: "41hilf"
		}],
		["circle", {
			cx: "19",
			cy: "12",
			r: "1",
			key: "1wjl8i"
		}],
		["circle", {
			cx: "5",
			cy: "12",
			r: "1",
			key: "1pcz8c"
		}]
	],
	aliases: ["more-horizontal"]
};
zs.node;
var Bs = H(zs), Vs = {
	name: "external-link",
	size: 24,
	node: [
		["path", {
			d: "M15 3h6v6",
			key: "1q9fwt"
		}],
		["path", {
			d: "M10 14 21 3",
			key: "gplh6r"
		}],
		["path", {
			d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
			key: "a6xqqp"
		}]
	]
};
Vs.node;
var Hs = H(Vs), Us = {
	name: "eye-off",
	size: 24,
	node: [
		["path", {
			d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
			key: "ct8e1f"
		}],
		["path", {
			d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
			key: "151rxh"
		}],
		["path", {
			d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
			key: "13bj9a"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]
};
Us.node;
var Ws = H(Us), Gs = {
	name: "funnel",
	size: 24,
	node: [["path", {
		d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
		key: "sc7q7i"
	}]],
	aliases: ["filter"]
};
Gs.node;
var Ks = H(Gs), qs = {
	name: "info",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 16v-4",
			key: "1dtifu"
		}],
		["path", {
			d: "M12 8h.01",
			key: "e9boi3"
		}]
	]
};
qs.node;
var Js = H(qs), Ys = {
	name: "menu",
	size: 24,
	node: [
		["path", {
			d: "M4 5h16",
			key: "1tepv9"
		}],
		["path", {
			d: "M4 12h16",
			key: "1lakjw"
		}],
		["path", {
			d: "M4 19h16",
			key: "1djgab"
		}]
	]
};
Ys.node;
var Xs = H(Ys), Zs = {
	name: "mic",
	size: 24,
	node: [
		["path", {
			d: "M12 19v3",
			key: "npa21l"
		}],
		["path", {
			d: "M19 10v2a7 7 0 0 1-14 0v-2",
			key: "1vc78b"
		}],
		["rect", {
			x: "9",
			y: "2",
			width: "6",
			height: "13",
			rx: "3",
			key: "s6n7sd"
		}]
	]
};
Zs.node;
var Qs = H(Zs), $s = {
	name: "search",
	size: 24,
	node: [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]
};
$s.node;
var ec = H($s), tc = {
	name: "square",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}]]
};
tc.node;
var nc = H(tc), rc = {
	name: "triangle-exclamation-point",
	size: 24,
	node: [
		["path", {
			d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
			key: "wmoenq"
		}],
		["path", {
			d: "M12 9v4",
			key: "juzpu7"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["alert-triangle", "triangle-alert"]
};
rc.node;
var ic = H(rc), ac = {
	name: "upload",
	size: 24,
	node: [
		["path", {
			d: "M12 3v12",
			key: "1x0j5s"
		}],
		["path", {
			d: "m17 8-5-5-5 5",
			key: "7q97r8"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}]
	]
};
ac.node;
var oc = H(ac), sc = {
	name: "wrench",
	size: 24,
	node: [["path", {
		d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
		key: "1ngwbx"
	}]]
};
sc.node;
var cc = H(sc), lc = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
lc.node;
var uc = H(lc), dc = g(), fc = v(), pc = {
	size: "1em",
	"aria-hidden": !0
}, mc = {
	name: "neutral",
	__built: !0,
	tokens: {
		"--font-size-4xs": "0.375rem",
		"--font-size-3xs": "0.4375rem",
		"--font-size-2xs": "0.5rem",
		"--font-size-xs": "0.625rem",
		"--font-size-sm": "0.75rem",
		"--font-size-base": "0.875rem",
		"--font-size-lg": "1.0625rem",
		"--font-size-xl": "1.25rem",
		"--font-size-2xl": "1.5rem",
		"--font-size-3xl": "1.8125rem",
		"--font-size-4xl": "2.1875rem",
		"--font-size-5xl": "2.625rem",
		"--text-heading-1-size": "var(--font-size-2xl)",
		"--text-heading-1-weight": "var(--font-weight-semibold)",
		"--text-heading-1-leading": "1.3333",
		"--text-heading-2-size": "var(--font-size-xl)",
		"--text-heading-2-weight": "var(--font-weight-semibold)",
		"--text-heading-2-leading": "1.4",
		"--text-heading-3-size": "var(--font-size-lg)",
		"--text-heading-3-weight": "var(--font-weight-bold)",
		"--text-heading-3-leading": "1.4118",
		"--text-heading-4-size": "var(--font-size-base)",
		"--text-heading-4-weight": "var(--font-weight-bold)",
		"--text-heading-4-leading": "1.4286",
		"--text-heading-5-size": "var(--font-size-sm)",
		"--text-heading-5-weight": "var(--font-weight-semibold)",
		"--text-heading-5-leading": "1.6667",
		"--text-heading-6-size": "var(--font-size-xs)",
		"--text-heading-6-weight": "var(--font-weight-semibold)",
		"--text-heading-6-leading": "1.6",
		"--text-body-size": "var(--font-size-base)",
		"--text-body-weight": "var(--font-weight-normal)",
		"--text-body-leading": "1.4286",
		"--text-large-size": "var(--font-size-lg)",
		"--text-large-weight": "var(--font-weight-semibold)",
		"--text-large-leading": "1.4118",
		"--text-label-size": "var(--font-size-base)",
		"--text-label-weight": "var(--font-weight-medium)",
		"--text-label-leading": "1.4286",
		"--text-code-size": "var(--font-size-base)",
		"--text-code-weight": "var(--font-weight-normal)",
		"--text-code-leading": "1.4286",
		"--text-supporting-size": "var(--font-size-sm)",
		"--text-supporting-weight": "var(--font-weight-normal)",
		"--text-supporting-leading": "1.6667",
		"--text-display-1-size": "var(--font-size-5xl)",
		"--text-display-1-weight": "var(--font-weight-normal)",
		"--text-display-1-leading": "1.2381",
		"--text-display-2-size": "var(--font-size-4xl)",
		"--text-display-2-weight": "var(--font-weight-normal)",
		"--text-display-2-leading": "1.2571",
		"--text-display-3-size": "var(--font-size-3xl)",
		"--text-display-3-weight": "var(--font-weight-normal)",
		"--text-display-3-leading": "1.3793",
		"--duration-fast-min": "95ms",
		"--duration-fast": "125ms",
		"--duration-fast-max": "165ms",
		"--duration-medium-min": "225ms",
		"--duration-medium": "300ms",
		"--duration-medium-max": "400ms",
		"--duration-slow-min": "525ms",
		"--duration-slow": "700ms",
		"--duration-slow-max": "935ms",
		"--_astryx-pre-tempo-duration-fast-min": "95ms",
		"--_astryx-pre-tempo-duration-fast": "125ms",
		"--_astryx-pre-tempo-duration-fast-max": "165ms",
		"--_astryx-pre-tempo-duration-medium-min": "225ms",
		"--_astryx-pre-tempo-duration-medium": "300ms",
		"--_astryx-pre-tempo-duration-medium-max": "400ms",
		"--_astryx-pre-tempo-duration-slow-min": "525ms",
		"--_astryx-pre-tempo-duration-slow": "700ms",
		"--_astryx-pre-tempo-duration-slow-max": "935ms",
		"--_astryx-motion-tempo": "1",
		"--font-family-body": "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
		"--font-family-heading": "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
		"--font-family-code": "ui-monospace, \"SF Mono\", Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
		"--color-syntax-keyword": "light-dark(#6b187c, #efa8ff)",
		"--color-syntax-string": "light-dark(#0b5615, #a4d6a3)",
		"--color-syntax-comment": "light-dark(#525252, #b9b9b9)",
		"--color-syntax-number": "light-dark(#733100, #ffb37e)",
		"--color-syntax-function": "light-dark(#00458c, #a1caff)",
		"--color-syntax-type": "light-dark(#6b187c, #efa8ff)",
		"--color-syntax-variable": "light-dark(#111111, #e2e2e2)",
		"--color-syntax-operator": "light-dark(#525252, #b9b9b9)",
		"--color-syntax-constant": "light-dark(#733100, #ffb37e)",
		"--color-syntax-tag": "light-dark(#8a0011, #ffaea7)",
		"--color-syntax-attribute": "light-dark(#584400, #eec448)",
		"--color-syntax-property": "light-dark(#005348, #90d7c8)",
		"--color-syntax-punctuation": "light-dark(#525252, #b9b9b9)",
		"--color-syntax-background": "light-dark(#ffffff, #111111)",
		"--color-syntax-added": "color-mix(in srgb, var(--color-success-muted) 25%, transparent)",
		"--color-syntax-removed": "color-mix(in srgb, var(--color-error-muted) 25%, transparent)",
		"--color-syntax-diff-header": "transparent",
		"--color-syntax-added-marker": "var(--color-syntax-punctuation)",
		"--color-syntax-removed-marker": "var(--color-syntax-punctuation)",
		"--color-background-surface": "light-dark(#ffffff, #262626)",
		"--color-background-body": "light-dark(#f1f1f1, #1b1b1b)",
		"--color-background-card": "light-dark(#ffffff, #1b1b1b)",
		"--color-background-popover": "light-dark(#ffffff, #1b1b1b)",
		"--color-background-muted": "light-dark(#f1f1f1, #1b1b1b)",
		"--color-accent": "light-dark(#1b1b1b, #f1f1f1)",
		"--color-accent-muted": "light-dark(#d4d4d4, #474747)",
		"--color-neutral": "light-dark(#0000000F, #ffffff1A)",
		"--color-overlay": "light-dark(#00000080, #000000CC)",
		"--color-overlay-hover": "light-dark(#0000000D, #ffffff0D)",
		"--color-overlay-pressed": "light-dark(#0000001A, #ffffff1A)",
		"--color-text-primary": "light-dark(#000000, #ffffff)",
		"--color-text-secondary": "light-dark(#474747, #9e9e9e)",
		"--color-text-disabled": "light-dark(#919191, #525252)",
		"--color-text-accent": "light-dark(#1b1b1b, #f1f1f1)",
		"--color-on-dark": "#ffffff",
		"--color-on-light": "#111111",
		"--color-on-accent": "light-dark(#ffffff, #111111)",
		"--color-on-success": "light-dark(#ffffff, #111111)",
		"--color-on-error": "light-dark(#ffffff, #111111)",
		"--color-on-warning": "#111111",
		"--color-info": "light-dark(#0074e2, #6d9cfe)",
		"--color-info-muted": "light-dark(#b9d7ff, #88bcff3D)",
		"--color-on-info": "light-dark(#ffffff, #111111)",
		"--color-text-info": "light-dark(#0067ce, #a1caff)",
		"--color-text-success": "light-dark(#2f7d33, #90ca90)",
		"--color-text-warning": "light-dark(#836700, #eec448)",
		"--color-text-error": "light-dark(#c0262c, #ffaea7)",
		"--color-on-info-muted": "light-dark(#003978, #a1caff)",
		"--color-on-success-muted": "light-dark(#00490b, #90ca90)",
		"--color-on-warning-muted": "light-dark(#4b3900, #eec448)",
		"--color-on-error-muted": "light-dark(#76000c, #ffaea7)",
		"--color-icon-accent": "light-dark(#1b1b1b, #f1f1f1)",
		"--color-icon-primary": "light-dark(#000000, #ffffff)",
		"--color-icon-secondary": "light-dark(#6a6a6a, #9e9e9e)",
		"--color-icon-disabled": "light-dark(#919191, #525252)",
		"--color-success": "light-dark(#198100, #64af4c)",
		"--color-warning": "#ffce2f",
		"--color-error": "light-dark(#c9303a, #ff705d)",
		"--color-success-muted": "light-dark(#bce0bb, #90ca903D)",
		"--color-error-muted": "light-dark(#ffc4be, #ff98903D)",
		"--color-warning-muted": "light-dark(#fae19e, #e2b6233D)",
		"--color-border": "light-dark(#00000014, #ffffff1A)",
		"--color-border-emphasized": "light-dark(#d4d4d4, #525252)",
		"--color-skeleton": "light-dark(#f1f1f1, #525252)",
		"--color-shadow": "light-dark(#0000001A, #0000004D)",
		"--color-tint-hover": "light-dark(#000000, #ffffff)",
		"--color-background-red": "light-dark(#ffc4be, #5b2b28)",
		"--color-border-red": "light-dark(#ffaea7, #fa6762)",
		"--color-icon-red": "light-dark(#76000c, #ff9890)",
		"--color-text-red": "light-dark(#76000c, #ffaea7)",
		"--color-background-orange": "light-dark(#ffc7a1, #503424)",
		"--color-border-orange": "light-dark(#ffc7a1, #df843f)",
		"--color-icon-orange": "light-dark(#622700, #ff9e55)",
		"--color-text-orange": "light-dark(#622700, #ffb37e)",
		"--color-background-yellow": "light-dark(#fae19e, #453a1c)",
		"--color-border-yellow": "light-dark(#e3c36c, #c29900)",
		"--color-icon-yellow": "light-dark(#4b3900, #e2b623)",
		"--color-text-yellow": "light-dark(#4b3900, #eec448)",
		"--color-background-green": "light-dark(#bce0bb, #2b422b)",
		"--color-border-green": "light-dark(#aad4a9, #6ab26b)",
		"--color-icon-green": "light-dark(#00490b, #90ca90)",
		"--color-text-green": "light-dark(#00490b, #90ca90)",
		"--color-background-teal": "light-dark(#a9e2d6, #28413c)",
		"--color-border-teal": "light-dark(#90d7c8, #4fb1a0)",
		"--color-icon-teal": "light-dark(#00463d, #81c9bb)",
		"--color-text-teal": "light-dark(#00463d, #90d7c8)",
		"--color-background-cyan": "light-dark(#9ae2f4, #274046)",
		"--color-border-cyan": "light-dark(#85d5e9, #49adc4)",
		"--color-icon-cyan": "light-dark(#004351, #71c7dd)",
		"--color-text-cyan": "light-dark(#004351, #85d5e9)",
		"--color-background-blue": "light-dark(#b9d7ff, #253c5a)",
		"--color-border-blue": "light-dark(#a1caff, #5aa0f8)",
		"--color-icon-blue": "light-dark(#003978, #88bcff)",
		"--color-text-blue": "light-dark(#003978, #a1caff)",
		"--color-background-purple": "light-dark(#f7d5ff, #4a2f51)",
		"--color-border-purple": "light-dark(#f3bfff, #d885eb)",
		"--color-icon-purple": "light-dark(#5c0e6c, #e496f6)",
		"--color-text-purple": "light-dark(#5c0e6c, #eaacf8)",
		"--color-background-pink": "light-dark(#ffc0d7, #572b3d)",
		"--color-border-pink": "light-dark(#ffc0d7, #fc78b1)",
		"--color-icon-pink": "light-dark(#70003f, #fd92bd)",
		"--color-text-pink": "light-dark(#70003f, #ffa9ca)",
		"--color-background-gray": "light-dark(#e2e2e2, #303030)",
		"--color-border-gray": "light-dark(#d4d4d4, #262626)",
		"--color-icon-gray": "light-dark(#474747, #9e9e9e)",
		"--color-text-gray": "light-dark(#1b1b1b, #d4d4d4)",
		"--radius-none": "0px",
		"--radius-inner": "0.375rem",
		"--radius-element": "0.625rem",
		"--radius-container": "0.75rem",
		"--radius-page": "1.75rem",
		"--radius-full": "9999px",
		"--shadow-low": "0 2px 4px light-dark(oklch(0 0 0 / 5%), oklch(0 0 0 / 25%)), 0 4px 8px light-dark(oklch(0 0 0 / 10%), oklch(0 0 0 / 40%)), inset 0 0 0 1px light-dark(transparent, oklch(1 0 0 / 8%))",
		"--shadow-med": "0 2px 4px light-dark(oklch(0 0 0 / 5%), oklch(0 0 0 / 35%)), 0 4px 12px light-dark(oklch(0 0 0 / 10%), oklch(0 0 0 / 50%)), inset 0 0 0 1px light-dark(transparent, oklch(1 0 0 / 12%))",
		"--shadow-high": "0 4px 6px light-dark(oklch(0 0 0 / 10%), oklch(0 0 0 / 50%)), 0 12px 24px light-dark(oklch(0 0 0 / 15%), oklch(0 0 0 / 70%)), inset 0 0 0 1px light-dark(transparent, oklch(1 0 0 / 15%))",
		"--shadow-inset-hover": "inset 0px 0px 0px 2px #0074e24D",
		"--shadow-inset-selected": "inset 0px 0px 0px 2px #0074e280",
		"--shadow-inset-success": "inset 0px 0px 0px 2px #2f7d334D",
		"--shadow-inset-warning": "inset 0px 0px 0px 2px #f8d36a4D",
		"--shadow-inset-error": "inset 0px 0px 0px 2px #de47454D"
	},
	localTokens: { "--astryx-theme-neutral-color-status-fill-accent": "light-dark(#0074e2, #6d9cfe)" },
	__localTokenOwners: { "--astryx-theme-neutral-color-status-fill-accent": "neutral" },
	__localTokenLineage: ["neutral"],
	components: {
		heading: {
			"level:1": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-heading-1-size)",
				fontWeight: "var(--text-heading-1-weight)",
				lineHeight: "var(--text-heading-1-leading)"
			},
			"level:2": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-heading-2-size)",
				fontWeight: "var(--text-heading-2-weight)",
				lineHeight: "var(--text-heading-2-leading)"
			},
			"level:3": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-heading-3-size)",
				fontWeight: "var(--text-heading-3-weight)",
				lineHeight: "var(--text-heading-3-leading)"
			},
			"level:4": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-heading-4-size)",
				fontWeight: "var(--text-heading-4-weight)",
				lineHeight: "var(--text-heading-4-leading)"
			},
			"level:5": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-heading-5-size)",
				fontWeight: "var(--text-heading-5-weight)",
				lineHeight: "var(--text-heading-5-leading)"
			},
			"level:6": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-heading-6-size)",
				fontWeight: "var(--text-heading-6-weight)",
				lineHeight: "var(--text-heading-6-leading)"
			},
			"type:display-1": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-display-1-size)",
				lineHeight: "var(--text-display-1-leading)"
			},
			"type:display-2": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-display-2-size)",
				lineHeight: "var(--text-display-2-leading)"
			},
			"type:display-3": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-display-3-size)",
				lineHeight: "var(--text-display-3-leading)"
			}
		},
		text: {
			"type:body": {
				fontFamily: "var(--font-family-body)",
				fontSize: "var(--text-body-size)",
				lineHeight: "var(--text-body-leading)"
			},
			"type:large": {
				fontFamily: "var(--font-family-body)",
				fontSize: "var(--text-large-size)",
				lineHeight: "var(--text-large-leading)"
			},
			"type:label": {
				fontFamily: "var(--font-family-body)",
				fontSize: "var(--text-label-size)",
				lineHeight: "var(--text-label-leading)"
			},
			"type:code": {
				fontFamily: "var(--font-family-code)",
				fontSize: "var(--text-code-size)",
				lineHeight: "var(--text-code-leading)"
			},
			"type:supporting": {
				fontFamily: "var(--font-family-body)",
				fontSize: "var(--text-supporting-size)",
				lineHeight: "var(--text-supporting-leading)"
			},
			"type:display-1": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-display-1-size)",
				lineHeight: "var(--text-display-1-leading)"
			},
			"type:display-2": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-display-2-size)",
				lineHeight: "var(--text-display-2-leading)"
			},
			"type:display-3": {
				fontFamily: "var(--font-family-heading)",
				fontSize: "var(--text-display-3-size)",
				lineHeight: "var(--text-display-3-leading)"
			}
		},
		item: { selected: { "--color-text-secondary": "light-dark(#474747, #c6c6c6)" } },
		"tree-list-item": { selected: { "--color-text-secondary": "light-dark(#474747, #c6c6c6)" } },
		"file-input": { "mode:dropzone": { "--color-text-secondary": "light-dark(#474747, #c6c6c6)" } },
		citation: { "variant:number": { "--color-text-secondary": "light-dark(#474747, #c6c6c6)" } },
		button: { "variant:destructive": {
			backgroundColor: "var(--color-error-muted)",
			color: "var(--color-on-error-muted)"
		} },
		badge: {
			"variant:neutral": {
				backgroundColor: "var(--color-background-gray)",
				color: "var(--color-text-gray)"
			},
			"variant:red": {
				backgroundColor: "var(--color-background-red)",
				color: "var(--color-text-red)"
			},
			"variant:orange": {
				backgroundColor: "var(--color-background-orange)",
				color: "var(--color-text-orange)"
			},
			"variant:yellow": {
				backgroundColor: "var(--color-background-yellow)",
				color: "var(--color-text-yellow)"
			},
			"variant:green": {
				backgroundColor: "var(--color-background-green)",
				color: "var(--color-text-green)"
			},
			"variant:teal": {
				backgroundColor: "var(--color-background-teal)",
				color: "var(--color-text-teal)"
			},
			"variant:cyan": {
				backgroundColor: "var(--color-background-cyan)",
				color: "var(--color-text-cyan)"
			},
			"variant:blue": {
				backgroundColor: "var(--color-background-blue)",
				color: "var(--color-text-blue)"
			},
			"variant:purple": {
				backgroundColor: "var(--color-background-purple)",
				color: "var(--color-text-purple)"
			},
			"variant:pink": {
				backgroundColor: "var(--color-background-pink)",
				color: "var(--color-text-pink)"
			},
			"variant:gray": {
				backgroundColor: "var(--color-background-gray)",
				color: "var(--color-text-gray)"
			}
		},
		"segmented-control": { base: { padding: "var(--spacing-1)" } },
		"segmented-control-item": {
			base: { "--color-text-secondary": "light-dark(#474747, #c6c6c6)" },
			"size:sm": { height: "calc(var(--size-element-sm) - 8px)" },
			"size:md": { height: "calc(var(--size-element-md) - 8px)" },
			"size:lg": { height: "calc(var(--size-element-lg) - 8px)" },
			selected: { boxShadow: "none" }
		},
		switch: { base: { "--color-background-gray": "var(--color-border-emphasized)" } },
		"progress-bar": { base: { "--color-background-muted": "var(--color-border-emphasized)" } },
		card: { base: { padding: "var(--spacing-3)" } },
		section: { base: { padding: "var(--spacing-3)" } }
	},
	__onDark: { tokens: {
		"color-scheme": "dark",
		"--color-text-primary": "var(--color-on-dark)",
		"--color-icon-primary": "var(--color-on-dark)",
		"--color-accent": "var(--color-on-dark)"
	} },
	__onLight: { tokens: {
		"color-scheme": "light",
		"--color-text-primary": "var(--color-on-light)",
		"--color-icon-primary": "var(--color-on-light)",
		"--color-accent": "var(--color-on-light)"
	} },
	__adaptations: {
		widthBreakpoints: {
			sm: 640,
			md: 768,
			lg: 1024,
			xl: 1280,
			"2xl": 1536
		},
		rules: [{
			when: {
				pointer: "coarse",
				width: { below: "lg" }
			},
			value: { typography: { scale: {
				base: 16,
				ratio: 1.1736
			} } }
		}]
	},
	__axes: {
		typography: {
			scale: {
				base: 14,
				ratio: 1.2
			},
			body: {
				family: "Figtree",
				fallbacks: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
			},
			heading: {
				family: "Figtree",
				fallbacks: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
				weights: {
					3: "bold",
					4: "bold"
				}
			},
			code: {
				family: "ui-monospace",
				fallbacks: "\"SF Mono\", Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
			}
		},
		motion: {
			fast: 125,
			medium: 300,
			slow: 700,
			ratio: .75
		}
	},
	icons: {
		close: /* @__PURE__ */ (0, B.jsx)(uc, { ...pc }),
		chevronDown: /* @__PURE__ */ (0, B.jsx)(bs, { ...pc }),
		chevronLeft: /* @__PURE__ */ (0, B.jsx)(Ss, { ...pc }),
		chevronRight: /* @__PURE__ */ (0, B.jsx)(ws, { ...pc }),
		chevronsLeft: /* @__PURE__ */ (0, B.jsx)(Es, { ...pc }),
		chevronsRight: /* @__PURE__ */ (0, B.jsx)(Os, { ...pc }),
		check: /* @__PURE__ */ (0, B.jsx)(vs, { ...pc }),
		success: /* @__PURE__ */ (0, B.jsx)(As, { ...pc }),
		error: /* @__PURE__ */ (0, B.jsx)(Ms, { ...pc }),
		warning: /* @__PURE__ */ (0, B.jsx)(ic, { ...pc }),
		info: /* @__PURE__ */ (0, B.jsx)(Js, { ...pc }),
		calendar: /* @__PURE__ */ (0, B.jsx)(ms, { ...pc }),
		clock: /* @__PURE__ */ (0, B.jsx)(Ps, { ...pc }),
		externalLink: /* @__PURE__ */ (0, B.jsx)(Hs, { ...pc }),
		menu: /* @__PURE__ */ (0, B.jsx)(Xs, { ...pc }),
		moreHorizontal: /* @__PURE__ */ (0, B.jsx)(Bs, { ...pc }),
		search: /* @__PURE__ */ (0, B.jsx)(ec, { ...pc }),
		upload: /* @__PURE__ */ (0, B.jsx)(oc, { ...pc }),
		arrowUp: /* @__PURE__ */ (0, B.jsx)(fs, { ...pc }),
		arrowDown: /* @__PURE__ */ (0, B.jsx)(cs, { ...pc }),
		arrowsUpDown: /* @__PURE__ */ (0, B.jsx)(us, { ...pc }),
		funnel: /* @__PURE__ */ (0, B.jsx)(Ks, { ...pc }),
		eyeSlash: /* @__PURE__ */ (0, B.jsx)(Ws, { ...pc }),
		viewColumns: /* @__PURE__ */ (0, B.jsx)(Is, { ...pc }),
		copy: /* @__PURE__ */ (0, B.jsx)(Rs, { ...pc }),
		checkDouble: /* @__PURE__ */ (0, B.jsx)(gs, { ...pc }),
		wrench: /* @__PURE__ */ (0, B.jsx)(cc, { ...pc }),
		stop: /* @__PURE__ */ (0, B.jsx)(nc, { ...pc }),
		microphone: /* @__PURE__ */ (0, B.jsx)(Qs, { ...pc })
	}
};
// node_modules/@formatjs/fast-memoize/index.js
function hc(e, t) {
	let n = t && t.cache ? t.cache : Tc, r = t && t.serializer ? t.serializer : Cc;
	return (t && t.strategy ? t.strategy : bc)(e, {
		cache: n,
		serializer: r
	});
}
function gc(e) {
	return e == null || typeof e == "number" || typeof e == "boolean";
}
function _c(e, t, n, r) {
	let i = gc(r) ? r : n(r), a = t.get(i);
	return a === void 0 && (a = e.call(this, r), t.set(i, a)), a;
}
function vc(e, t, n) {
	let r = Array.prototype.slice.call(arguments, 3), i = n(r), a = t.get(i);
	return a === void 0 && (a = e.apply(this, r), t.set(i, a)), a;
}
function yc(e, t, n, r, i) {
	return n.bind(t, e, r, i);
}
function bc(e, t) {
	let n = e.length === 1 ? _c : vc;
	return yc(e, this, n, t.cache.create(), t.serializer);
}
function xc(e, t) {
	return yc(e, this, vc, t.cache.create(), t.serializer);
}
function Sc(e, t) {
	return yc(e, this, _c, t.cache.create(), t.serializer);
}
var Cc = function() {
	return JSON.stringify(arguments);
}, wc = class {
	constructor() {
		this.cache = Object.create(null);
	}
	get(e) {
		return this.cache[e];
	}
	set(e, t) {
		this.cache[e] = t;
	}
}, Tc = { create: function() {
	return new wc();
} }, Ec = {
	variadic: xc,
	monadic: Sc
}, Dc = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Oc(e) {
	let t = {};
	return e.replace(Dc, (e) => {
		let n = e.length;
		switch (e[0]) {
			case "G":
				t.era = n === 4 ? "long" : n === 5 ? "narrow" : "short";
				break;
			case "y":
				t.year = n === 2 ? "2-digit" : "numeric";
				break;
			case "Y":
			case "u":
			case "U":
			case "r": throw RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
			case "q":
			case "Q": throw RangeError("`q/Q` (quarter) patterns are not supported");
			case "M":
			case "L":
				t.month = [
					"numeric",
					"2-digit",
					"short",
					"long",
					"narrow"
				][n - 1];
				break;
			case "w":
			case "W": throw RangeError("`w/W` (week) patterns are not supported");
			case "d":
				t.day = ["numeric", "2-digit"][n - 1];
				break;
			case "D":
			case "F":
			case "g": throw RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
			case "E":
				t.weekday = n === 4 ? "long" : n === 5 ? "narrow" : "short";
				break;
			case "e":
				if (n < 4) throw RangeError("`e..eee` (weekday) patterns are not supported");
				t.weekday = [
					"short",
					"long",
					"narrow",
					"short"
				][n - 3];
				break;
			case "c":
				if (n < 4) throw RangeError("`c..ccc` (weekday) patterns are not supported");
				t.weekday = [
					"short",
					"long",
					"narrow",
					"short"
				][n - 3];
				break;
			case "a":
				t.hour12 = !0;
				break;
			case "b":
			case "B": throw RangeError("`b/B` (period) patterns are not supported, use `a` instead");
			case "h":
				t.hourCycle = "h12", t.hour = ["numeric", "2-digit"][n - 1];
				break;
			case "H":
				t.hourCycle = "h23", t.hour = ["numeric", "2-digit"][n - 1];
				break;
			case "K":
				t.hourCycle = "h11", t.hour = ["numeric", "2-digit"][n - 1];
				break;
			case "k":
				t.hourCycle = "h24", t.hour = ["numeric", "2-digit"][n - 1];
				break;
			case "j":
			case "J":
			case "C": throw RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
			case "m":
				t.minute = ["numeric", "2-digit"][n - 1];
				break;
			case "s":
				t.second = ["numeric", "2-digit"][n - 1];
				break;
			case "S":
			case "A": throw RangeError("`S/A` (second) patterns are not supported, use `s` instead");
			case "z":
				t.timeZoneName = n < 4 ? "short" : "long";
				break;
			case "Z":
			case "O":
			case "v":
			case "V":
			case "X":
			case "x": throw RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
		}
		return "";
	}), t;
}
var kc = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function Ac(e) {
	if (e.length === 0) throw Error("Number skeleton cannot be empty");
	let t = e.split(kc).filter((e) => e.length > 0), n = [];
	for (let e of t) {
		let t = e.split("/");
		if (t.length === 0) throw Error("Invalid number skeleton");
		let [r, ...i] = t;
		for (let e of i) if (e.length === 0) throw Error("Invalid number skeleton");
		n.push({
			stem: r,
			options: i
		});
	}
	return n;
}
function jc(e) {
	return e.replace(/^(.*?)-/, "");
}
var Mc = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, Nc = /^(@+)?(\+|#+)?[rs]?$/g, Pc = /(\*)(0+)|(#+)(0+)|(0+)/g, Fc = /^(0+)$/;
function Ic(e) {
	let t = {};
	return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(Nc, function(e, n, r) {
		return typeof r == "string" ? r === "+" ? t.minimumSignificantDigits = n.length : n[0] === "#" ? t.maximumSignificantDigits = n.length : (t.minimumSignificantDigits = n.length, t.maximumSignificantDigits = n.length + (typeof r == "string" ? r.length : 0)) : (t.minimumSignificantDigits = n.length, t.maximumSignificantDigits = n.length), "";
	}), t;
}
function Lc(e) {
	switch (e) {
		case "sign-auto": return { signDisplay: "auto" };
		case "sign-accounting":
		case "()": return { currencySign: "accounting" };
		case "sign-always":
		case "+!": return { signDisplay: "always" };
		case "sign-accounting-always":
		case "()!": return {
			signDisplay: "always",
			currencySign: "accounting"
		};
		case "sign-except-zero":
		case "+?": return { signDisplay: "exceptZero" };
		case "sign-accounting-except-zero":
		case "()?": return {
			signDisplay: "exceptZero",
			currencySign: "accounting"
		};
		case "sign-never":
		case "+_": return { signDisplay: "never" };
	}
}
function Rc(e) {
	let t;
	if (e[0] === "E" && e[1] === "E" ? (t = { notation: "engineering" }, e = e.slice(2)) : e[0] === "E" && (t = { notation: "scientific" }, e = e.slice(1)), t) {
		let n = e.slice(0, 2);
		if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Fc.test(e)) throw Error("Malformed concise eng/scientific notation");
		t.minimumIntegerDigits = e.length;
	}
	return t;
}
function zc(e) {
	return Lc(e) || {};
}
function Bc(e) {
	let t = {};
	for (let n of e) {
		switch (n.stem) {
			case "percent":
			case "%":
				t.style = "percent";
				continue;
			case "%x100":
				t.style = "percent", t.scale = 100;
				continue;
			case "currency":
				t.style = "currency", t.currency = n.options[0];
				continue;
			case "group-off":
			case ",_":
				t.useGrouping = !1;
				continue;
			case "precision-integer":
			case ".":
				t.maximumFractionDigits = 0;
				continue;
			case "measure-unit":
			case "unit":
				t.style = "unit", t.unit = jc(n.options[0]);
				continue;
			case "compact-short":
			case "K":
				t.notation = "compact", t.compactDisplay = "short";
				continue;
			case "compact-long":
			case "KK":
				t.notation = "compact", t.compactDisplay = "long";
				continue;
			case "scientific":
				t = {
					...t,
					notation: "scientific",
					...n.options.reduce((e, t) => ({
						...e,
						...zc(t)
					}), {})
				};
				continue;
			case "engineering":
				t = {
					...t,
					notation: "engineering",
					...n.options.reduce((e, t) => ({
						...e,
						...zc(t)
					}), {})
				};
				continue;
			case "notation-simple":
				t.notation = "standard";
				continue;
			case "unit-width-narrow":
				t.currencyDisplay = "narrowSymbol", t.unitDisplay = "narrow";
				continue;
			case "unit-width-short":
				t.currencyDisplay = "code", t.unitDisplay = "short";
				continue;
			case "unit-width-full-name":
				t.currencyDisplay = "name", t.unitDisplay = "long";
				continue;
			case "unit-width-iso-code":
				t.currencyDisplay = "symbol";
				continue;
			case "scale":
				t.scale = parseFloat(n.options[0]);
				continue;
			case "rounding-mode-floor":
				t.roundingMode = "floor";
				continue;
			case "rounding-mode-ceiling":
				t.roundingMode = "ceil";
				continue;
			case "rounding-mode-down":
				t.roundingMode = "trunc";
				continue;
			case "rounding-mode-up":
				t.roundingMode = "expand";
				continue;
			case "rounding-mode-half-even":
				t.roundingMode = "halfEven";
				continue;
			case "rounding-mode-half-down":
				t.roundingMode = "halfTrunc";
				continue;
			case "rounding-mode-half-up":
				t.roundingMode = "halfExpand";
				continue;
			case "integer-width":
				if (n.options.length > 1) throw RangeError("integer-width stems only accept a single optional option");
				n.options[0].replace(Pc, function(e, n, r, i, a, o) {
					if (n) t.minimumIntegerDigits = r.length;
					else if (i && a) throw Error("We currently do not support maximum integer digits");
					else if (o) throw Error("We currently do not support exact integer digits");
					return "";
				});
				continue;
		}
		if (Fc.test(n.stem)) {
			t.minimumIntegerDigits = n.stem.length;
			continue;
		}
		if (Mc.test(n.stem)) {
			if (n.options.length > 1) throw RangeError("Fraction-precision stems only accept a single optional option");
			n.stem.replace(Mc, function(e, n, r, i, a, o) {
				return r === "*" ? t.minimumFractionDigits = n.length : i && i[0] === "#" ? t.maximumFractionDigits = i.length : a && o ? (t.minimumFractionDigits = a.length, t.maximumFractionDigits = a.length + o.length) : (t.minimumFractionDigits = n.length, t.maximumFractionDigits = n.length), "";
			});
			let e = n.options[0];
			e === "w" ? t = {
				...t,
				trailingZeroDisplay: "stripIfInteger"
			} : e && (t = {
				...t,
				...Ic(e)
			});
			continue;
		}
		if (Nc.test(n.stem)) {
			t = {
				...t,
				...Ic(n.stem)
			};
			continue;
		}
		let e = Lc(n.stem);
		e && (t = {
			...t,
			...e
		});
		let r = Rc(n.stem);
		r && (t = {
			...t,
			...r
		});
	}
	return t;
}
// node_modules/@formatjs/icu-messageformat-parser/index.js
var Vc = /* @__PURE__ */ function(e) {
	return e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG", e;
}({});
function Hc(e) {
	return e.type === 0;
}
function Uc(e) {
	return e.type === 1;
}
function Wc(e) {
	return e.type === 2;
}
function Gc(e) {
	return e.type === 3;
}
function Kc(e) {
	return e.type === 4;
}
function qc(e) {
	return e.type === 5;
}
function Jc(e) {
	return e.type === 6;
}
function Yc(e) {
	return e.type === 7;
}
function Xc(e) {
	return e.type === 8;
}
function Zc(e) {
	return !!(e && typeof e == "object" && e.type === 0);
}
function Qc(e) {
	return !!(e && typeof e == "object" && e.type === 1);
}
var $c = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, el = {
	"001": ["H", "h"],
	419: [
		"h",
		"H",
		"hB",
		"hb"
	],
	AC: [
		"H",
		"h",
		"hb",
		"hB"
	],
	AD: ["H", "hB"],
	AE: [
		"h",
		"hB",
		"hb",
		"H"
	],
	AF: [
		"H",
		"hb",
		"hB",
		"h"
	],
	AG: [
		"h",
		"hb",
		"H",
		"hB"
	],
	AI: [
		"H",
		"h",
		"hb",
		"hB"
	],
	AL: [
		"h",
		"H",
		"hB"
	],
	AM: ["H", "hB"],
	AO: ["H", "hB"],
	AR: [
		"h",
		"H",
		"hB",
		"hb"
	],
	AS: ["h", "H"],
	AT: ["H", "hB"],
	AU: [
		"h",
		"hb",
		"H",
		"hB"
	],
	AW: ["H", "hB"],
	AX: ["H"],
	AZ: [
		"H",
		"hB",
		"h"
	],
	BA: [
		"H",
		"hB",
		"h"
	],
	BB: [
		"h",
		"hb",
		"H",
		"hB"
	],
	BD: [
		"h",
		"hB",
		"H"
	],
	BE: ["H", "hB"],
	BF: ["H", "hB"],
	BG: [
		"H",
		"hB",
		"h"
	],
	BH: [
		"h",
		"hB",
		"hb",
		"H"
	],
	BI: ["H", "h"],
	BJ: ["H", "hB"],
	BL: ["H", "hB"],
	BM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	BN: [
		"hb",
		"hB",
		"h",
		"H"
	],
	BO: [
		"h",
		"H",
		"hB",
		"hb"
	],
	BQ: ["H"],
	BR: ["H", "hB"],
	BS: [
		"h",
		"hb",
		"H",
		"hB"
	],
	BT: ["h", "H"],
	BW: [
		"H",
		"h",
		"hb",
		"hB"
	],
	BY: ["H", "h"],
	BZ: [
		"H",
		"h",
		"hb",
		"hB"
	],
	CA: [
		"h",
		"hb",
		"H",
		"hB"
	],
	CC: [
		"H",
		"h",
		"hb",
		"hB"
	],
	CD: ["hB", "H"],
	CF: [
		"H",
		"h",
		"hB"
	],
	CG: ["H", "hB"],
	CH: [
		"H",
		"hB",
		"h"
	],
	CI: ["H", "hB"],
	CK: [
		"H",
		"h",
		"hb",
		"hB"
	],
	CL: [
		"h",
		"H",
		"hB",
		"hb"
	],
	CM: [
		"H",
		"h",
		"hB"
	],
	CN: [
		"H",
		"hB",
		"hb",
		"h"
	],
	CO: [
		"h",
		"H",
		"hB",
		"hb"
	],
	CP: ["H"],
	CR: [
		"h",
		"H",
		"hB",
		"hb"
	],
	CU: [
		"h",
		"H",
		"hB",
		"hb"
	],
	CV: ["H", "hB"],
	CW: ["H", "hB"],
	CX: [
		"H",
		"h",
		"hb",
		"hB"
	],
	CY: [
		"h",
		"H",
		"hb",
		"hB"
	],
	CZ: ["H"],
	DE: ["H", "hB"],
	DG: [
		"H",
		"h",
		"hb",
		"hB"
	],
	DJ: ["h", "H"],
	DK: ["H"],
	DM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	DO: [
		"h",
		"H",
		"hB",
		"hb"
	],
	DZ: [
		"h",
		"hB",
		"hb",
		"H"
	],
	EA: [
		"H",
		"h",
		"hB",
		"hb"
	],
	EC: [
		"h",
		"H",
		"hB",
		"hb"
	],
	EE: ["H", "hB"],
	EG: [
		"h",
		"hB",
		"hb",
		"H"
	],
	EH: [
		"h",
		"hB",
		"hb",
		"H"
	],
	ER: ["h", "H"],
	ES: [
		"H",
		"hB",
		"h",
		"hb"
	],
	ET: [
		"hB",
		"hb",
		"h",
		"H"
	],
	FI: ["H"],
	FJ: [
		"h",
		"hb",
		"H",
		"hB"
	],
	FK: [
		"H",
		"h",
		"hb",
		"hB"
	],
	FM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	FO: ["H", "h"],
	FR: ["H", "hB"],
	GA: ["H", "hB"],
	GB: [
		"H",
		"h",
		"hb",
		"hB"
	],
	GD: [
		"h",
		"hb",
		"H",
		"hB"
	],
	GE: [
		"H",
		"hB",
		"h"
	],
	GF: ["H", "hB"],
	GG: [
		"H",
		"h",
		"hb",
		"hB"
	],
	GH: ["h", "H"],
	GI: [
		"H",
		"h",
		"hb",
		"hB"
	],
	GL: ["H", "h"],
	GM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	GN: ["H", "hB"],
	GP: ["H", "hB"],
	GQ: [
		"H",
		"hB",
		"h",
		"hb"
	],
	GR: [
		"h",
		"H",
		"hb",
		"hB"
	],
	GS: [
		"H",
		"h",
		"hb",
		"hB"
	],
	GT: [
		"h",
		"H",
		"hB",
		"hb"
	],
	GU: [
		"h",
		"hb",
		"H",
		"hB"
	],
	GW: ["H", "hB"],
	GY: [
		"h",
		"hb",
		"H",
		"hB"
	],
	HK: [
		"h",
		"hB",
		"hb",
		"H"
	],
	HN: [
		"h",
		"H",
		"hB",
		"hb"
	],
	HR: ["H", "hB"],
	HU: ["H", "h"],
	IC: [
		"H",
		"h",
		"hB",
		"hb"
	],
	ID: ["H"],
	IE: [
		"H",
		"h",
		"hb",
		"hB"
	],
	IL: ["H", "hB"],
	IM: [
		"H",
		"h",
		"hb",
		"hB"
	],
	IN: ["h", "H"],
	IO: [
		"H",
		"h",
		"hb",
		"hB"
	],
	IQ: [
		"h",
		"hB",
		"hb",
		"H"
	],
	IR: ["hB", "H"],
	IS: ["H"],
	IT: ["H", "hB"],
	JE: [
		"H",
		"h",
		"hb",
		"hB"
	],
	JM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	JO: [
		"h",
		"hB",
		"hb",
		"H"
	],
	JP: [
		"H",
		"K",
		"h"
	],
	KE: [
		"hB",
		"hb",
		"H",
		"h"
	],
	KG: [
		"H",
		"h",
		"hB",
		"hb"
	],
	KH: [
		"hB",
		"h",
		"H",
		"hb"
	],
	KI: [
		"h",
		"hb",
		"H",
		"hB"
	],
	KM: [
		"H",
		"h",
		"hB",
		"hb"
	],
	KN: [
		"h",
		"hb",
		"H",
		"hB"
	],
	KP: [
		"h",
		"H",
		"hB",
		"hb"
	],
	KR: [
		"h",
		"H",
		"hB",
		"hb"
	],
	KW: [
		"h",
		"hB",
		"hb",
		"H"
	],
	KY: [
		"h",
		"hb",
		"H",
		"hB"
	],
	KZ: ["H", "hB"],
	LA: [
		"H",
		"hb",
		"hB",
		"h"
	],
	LB: [
		"h",
		"hB",
		"hb",
		"H"
	],
	LC: [
		"h",
		"hb",
		"H",
		"hB"
	],
	LI: [
		"H",
		"hB",
		"h"
	],
	LK: [
		"H",
		"h",
		"hB",
		"hb"
	],
	LR: [
		"h",
		"hb",
		"H",
		"hB"
	],
	LS: ["h", "H"],
	LT: [
		"H",
		"h",
		"hb",
		"hB"
	],
	LU: [
		"H",
		"h",
		"hB"
	],
	LV: [
		"H",
		"hB",
		"hb",
		"h"
	],
	LY: [
		"h",
		"hB",
		"hb",
		"H"
	],
	MA: [
		"H",
		"h",
		"hB",
		"hb"
	],
	MC: ["H", "hB"],
	MD: ["H", "hB"],
	ME: [
		"H",
		"hB",
		"h"
	],
	MF: ["H", "hB"],
	MG: ["H", "h"],
	MH: [
		"h",
		"hb",
		"H",
		"hB"
	],
	MK: [
		"H",
		"h",
		"hb",
		"hB"
	],
	ML: ["H"],
	MM: [
		"hB",
		"hb",
		"H",
		"h"
	],
	MN: [
		"H",
		"h",
		"hb",
		"hB"
	],
	MO: [
		"h",
		"hB",
		"hb",
		"H"
	],
	MP: [
		"h",
		"hb",
		"H",
		"hB"
	],
	MQ: ["H", "hB"],
	MR: [
		"h",
		"hB",
		"hb",
		"H"
	],
	MS: [
		"H",
		"h",
		"hb",
		"hB"
	],
	MT: ["H", "h"],
	MU: ["H", "h"],
	MV: ["H", "h"],
	MW: [
		"h",
		"hb",
		"H",
		"hB"
	],
	MX: [
		"h",
		"H",
		"hB",
		"hb"
	],
	MY: [
		"hb",
		"hB",
		"h",
		"H"
	],
	MZ: ["H", "hB"],
	NA: [
		"h",
		"H",
		"hB",
		"hb"
	],
	NC: ["H", "hB"],
	NE: ["H"],
	NF: [
		"H",
		"h",
		"hb",
		"hB"
	],
	NG: [
		"H",
		"h",
		"hb",
		"hB"
	],
	NI: [
		"h",
		"H",
		"hB",
		"hb"
	],
	NL: ["H", "hB"],
	NO: ["H", "h"],
	NP: [
		"H",
		"h",
		"hB"
	],
	NR: [
		"H",
		"h",
		"hb",
		"hB"
	],
	NU: [
		"H",
		"h",
		"hb",
		"hB"
	],
	NZ: [
		"h",
		"hb",
		"H",
		"hB"
	],
	OM: [
		"h",
		"hB",
		"hb",
		"H"
	],
	PA: [
		"h",
		"H",
		"hB",
		"hb"
	],
	PE: [
		"h",
		"H",
		"hB",
		"hb"
	],
	PF: [
		"H",
		"h",
		"hB"
	],
	PG: ["h", "H"],
	PH: [
		"h",
		"hB",
		"hb",
		"H"
	],
	PK: [
		"h",
		"hB",
		"H"
	],
	PL: ["H", "h"],
	PM: ["H", "hB"],
	PN: [
		"H",
		"h",
		"hb",
		"hB"
	],
	PR: [
		"h",
		"H",
		"hB",
		"hb"
	],
	PS: [
		"h",
		"hB",
		"hb",
		"H"
	],
	PT: ["H", "hB"],
	PW: ["h", "H"],
	PY: [
		"h",
		"H",
		"hB",
		"hb"
	],
	QA: [
		"h",
		"hB",
		"hb",
		"H"
	],
	RE: ["H", "hB"],
	RO: ["H", "hB"],
	RS: [
		"H",
		"hB",
		"h"
	],
	RU: ["H"],
	RW: ["H", "h"],
	SA: [
		"h",
		"hB",
		"hb",
		"H"
	],
	SB: [
		"h",
		"hb",
		"H",
		"hB"
	],
	SC: [
		"H",
		"h",
		"hB"
	],
	SD: [
		"h",
		"hB",
		"hb",
		"H"
	],
	SE: ["H"],
	SG: [
		"h",
		"hb",
		"H",
		"hB"
	],
	SH: [
		"H",
		"h",
		"hb",
		"hB"
	],
	SI: ["H", "hB"],
	SJ: ["H"],
	SK: ["H"],
	SL: [
		"h",
		"hb",
		"H",
		"hB"
	],
	SM: [
		"H",
		"h",
		"hB"
	],
	SN: [
		"H",
		"h",
		"hB"
	],
	SO: ["h", "H"],
	SR: ["H", "hB"],
	SS: [
		"h",
		"hb",
		"H",
		"hB"
	],
	ST: ["H", "hB"],
	SV: [
		"h",
		"H",
		"hB",
		"hb"
	],
	SX: [
		"H",
		"h",
		"hb",
		"hB"
	],
	SY: [
		"h",
		"hB",
		"hb",
		"H"
	],
	SZ: [
		"h",
		"hb",
		"H",
		"hB"
	],
	TA: [
		"H",
		"h",
		"hb",
		"hB"
	],
	TC: [
		"h",
		"hb",
		"H",
		"hB"
	],
	TD: [
		"h",
		"H",
		"hB"
	],
	TF: [
		"H",
		"h",
		"hB"
	],
	TG: ["H", "hB"],
	TH: ["H", "h"],
	TJ: ["H", "h"],
	TL: [
		"H",
		"hB",
		"hb",
		"h"
	],
	TM: ["H", "h"],
	TN: [
		"h",
		"hB",
		"hb",
		"H"
	],
	TO: ["h", "H"],
	TR: ["H", "hB"],
	TT: [
		"h",
		"hb",
		"H",
		"hB"
	],
	TW: [
		"hB",
		"hb",
		"h",
		"H"
	],
	TZ: [
		"hB",
		"hb",
		"H",
		"h"
	],
	UA: [
		"H",
		"hB",
		"h"
	],
	UG: [
		"hB",
		"hb",
		"H",
		"h"
	],
	UM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	US: [
		"h",
		"hb",
		"H",
		"hB"
	],
	UY: [
		"h",
		"H",
		"hB",
		"hb"
	],
	UZ: [
		"H",
		"hB",
		"h"
	],
	VA: [
		"H",
		"h",
		"hB"
	],
	VC: [
		"h",
		"hb",
		"H",
		"hB"
	],
	VE: [
		"h",
		"H",
		"hB",
		"hb"
	],
	VG: [
		"h",
		"hb",
		"H",
		"hB"
	],
	VI: [
		"h",
		"hb",
		"H",
		"hB"
	],
	VN: ["H", "h"],
	VU: ["h", "H"],
	WF: ["H", "hB"],
	WS: ["h", "H"],
	XK: [
		"H",
		"hB",
		"h"
	],
	YE: [
		"h",
		"hB",
		"hb",
		"H"
	],
	YT: ["H", "hB"],
	ZA: [
		"H",
		"h",
		"hb",
		"hB"
	],
	ZM: [
		"h",
		"hb",
		"H",
		"hB"
	],
	ZW: ["H", "h"],
	"af-ZA": [
		"H",
		"h",
		"hB",
		"hb"
	],
	"ar-001": [
		"h",
		"hB",
		"hb",
		"H"
	],
	"ca-ES": [
		"H",
		"h",
		"hB"
	],
	"en-001": [
		"h",
		"hb",
		"H",
		"hB"
	],
	"en-HK": [
		"h",
		"hb",
		"H",
		"hB"
	],
	"en-IL": [
		"H",
		"h",
		"hb",
		"hB"
	],
	"en-MY": [
		"h",
		"hb",
		"H",
		"hB"
	],
	"es-BR": [
		"H",
		"h",
		"hB",
		"hb"
	],
	"es-ES": [
		"H",
		"h",
		"hB",
		"hb"
	],
	"es-GQ": [
		"H",
		"h",
		"hB",
		"hb"
	],
	"fr-CA": [
		"H",
		"h",
		"hB"
	],
	"gl-ES": [
		"H",
		"h",
		"hB"
	],
	"gu-IN": [
		"hB",
		"hb",
		"h",
		"H"
	],
	"hi-IN": [
		"hB",
		"h",
		"H"
	],
	"it-CH": [
		"H",
		"h",
		"hB"
	],
	"it-IT": [
		"H",
		"h",
		"hB"
	],
	"kn-IN": [
		"hB",
		"h",
		"H"
	],
	"ku-SY": ["H", "hB"],
	"ml-IN": [
		"hB",
		"h",
		"H"
	],
	"mr-IN": [
		"hB",
		"hb",
		"h",
		"H"
	],
	"pa-IN": [
		"hB",
		"hb",
		"h",
		"H"
	],
	"ta-IN": [
		"hB",
		"h",
		"hb",
		"H"
	],
	"te-IN": [
		"hB",
		"h",
		"H"
	],
	"zu-ZA": [
		"H",
		"hB",
		"hb",
		"h"
	]
};
function tl(e, t) {
	let n = "";
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		if (i === "j") {
			let a = 0;
			for (; r + 1 < e.length && e.charAt(r + 1) === i;) a++, r++;
			let o = 1 + (a & 1), s = a < 2 ? 1 : 3 + (a >> 1), c = nl(t);
			for ((c == "H" || c == "k") && (s = 0); s-- > 0;) n += "a";
			for (; o-- > 0;) n = c + n;
		} else n += i === "J" ? "H" : i;
	}
	return n;
}
function nl(e) {
	let t = e.hourCycle;
	if (t === void 0) {
		let n = e;
		t = n.getHourCycles?.()[0] ?? n.hourCycles?.[0];
	}
	if (t) switch (t) {
		case "h24": return "k";
		case "h23": return "H";
		case "h12": return "h";
		case "h11": return "K";
		default: throw Error("Invalid hourCycle");
	}
	let n = e.language, r;
	return n !== "root" && (r = e.maximize().region), (el[`${n}-${r}`] || el[r || ""] || el[n || ""] || el[`${n}-001`] || el["001"])[0].charAt(0);
}
var rl = RegExp(`^${$c.source}*`), il = RegExp(`${$c.source}*$`);
function U(e, t) {
	return {
		start: e,
		end: t
	};
}
var al = !!Object.fromEntries, ol = !!String.prototype.trimStart, sl = !!String.prototype.trimEnd, cl = al ? Object.fromEntries : function(e) {
	let t = {};
	for (let [n, r] of e) t[n] = r;
	return t;
}, ll = ol ? function(e) {
	return e.trimStart();
} : function(e) {
	return e.replace(rl, "");
}, ul = sl ? function(e) {
	return e.trimEnd();
} : function(e) {
	return e.replace(il, "");
}, dl = /* @__PURE__ */ RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
function fl(e, t) {
	return dl.lastIndex = t, dl.exec(e)[1] ?? "";
}
function pl(e) {
	if (e.length === 0) return null;
	let t = 1, n = 1;
	for (let r = 0; r < e.length;) {
		let i = e.charCodeAt(r);
		switch (i) {
			case 35:
			case 39:
			case 60:
			case 123:
			case 125: return null;
		}
		if (i === 10) t++, n = 1, r++;
		else if (n++, i >= 55296 && i <= 56319 && r + 1 < e.length) {
			let t = e.charCodeAt(r + 1);
			r += t >= 56320 && t <= 57343 ? 2 : 1;
		} else r++;
	}
	return {
		offset: e.length,
		line: t,
		column: n
	};
}
var ml = class {
	constructor(e, t = {}) {
		this.message = e, this.position = {
			offset: 0,
			line: 1,
			column: 1
		}, this.ignoreTag = !!t.ignoreTag, this.locale = t.locale, this.requiresOtherClause = !!t.requiresOtherClause, this.shouldParseSkeletons = !!t.shouldParseSkeletons;
	}
	parse() {
		if (this.offset() !== 0) throw Error("parser can only be used once");
		if (this.message.length > 0) {
			let e = this.message.charCodeAt(0);
			if (e !== 35 && e !== 39 && e !== 60 && e !== 123 && e !== 125) {
				let e = pl(this.message);
				if (e) {
					let t = this.clonePosition();
					return this.position = e, {
						val: [{
							type: 0,
							value: this.message,
							location: U(t, this.clonePosition())
						}],
						err: null
					};
				}
			}
		}
		return this.parseMessage(0, "", !1);
	}
	parseMessage(e, t, n) {
		let r = [];
		for (; !this.isEOF();) {
			let i = this.char();
			if (i === 123) {
				let t = this.parseArgument(e, n);
				if (t.err) return t;
				r.push(t.val);
			} else if (i === 125 && e > 0) break;
			else if (i === 35 && (t === "plural" || t === "selectordinal")) {
				let e = this.clonePosition();
				this.bump(), r.push({
					type: 7,
					location: U(e, this.clonePosition())
				});
			} else if (i === 60 && !this.ignoreTag && this.peek() === 47) {
				if (n) break;
				return this.error(26, U(this.clonePosition(), this.clonePosition()));
			} else if (i === 60 && !this.ignoreTag && hl(this.peek() || 0)) {
				let n = this.parseTag(e, t);
				if (n.err) return n;
				r.push(n.val);
			} else {
				let n = this.parseLiteral(e, t);
				if (n.err) return n;
				r.push(n.val);
			}
		}
		return {
			val: r,
			err: null
		};
	}
	parseTag(e, t) {
		let n = this.clonePosition();
		this.bump();
		let r = this.parseTagName();
		if (this.bumpSpace(), this.bumpIf("/>")) return {
			val: {
				type: 0,
				value: `<${r}/>`,
				location: U(n, this.clonePosition())
			},
			err: null
		};
		if (this.bumpIf(">")) {
			let i = this.parseMessage(e + 1, t, !0);
			if (i.err) return i;
			let a = i.val, o = this.clonePosition();
			if (this.bumpIf("</")) {
				if (this.isEOF() || !hl(this.char())) return this.error(23, U(o, this.clonePosition()));
				let e = this.clonePosition();
				return r === this.parseTagName() ? (this.bumpSpace(), this.bumpIf(">") ? {
					val: {
						type: 8,
						value: r,
						children: a,
						location: U(n, this.clonePosition())
					},
					err: null
				} : this.error(23, U(o, this.clonePosition()))) : this.error(26, U(e, this.clonePosition()));
			}
			return this.error(27, U(n, this.clonePosition()));
		}
		return this.error(23, U(n, this.clonePosition()));
	}
	parseTagName() {
		let e = this.offset();
		for (this.bump(); !this.isEOF() && _l(this.char());) this.bump();
		return this.message.slice(e, this.offset());
	}
	parseLiteral(e, t) {
		let n = this.clonePosition(), r = "";
		for (;;) {
			let n = this.tryParseQuote(t);
			if (n) {
				r += n;
				continue;
			}
			let i = this.tryParseUnquoted(e, t);
			if (i) {
				r += i;
				continue;
			}
			let a = this.tryParseLeftAngleBracket();
			if (a) r += a;
			else break;
		}
		let i = U(n, this.clonePosition());
		return {
			val: {
				type: 0,
				value: r,
				location: i
			},
			err: null
		};
	}
	tryParseLeftAngleBracket() {
		return !this.isEOF() && this.char() === 60 && (this.ignoreTag || !gl(this.peek() || 0)) ? (this.bump(), "<") : null;
	}
	tryParseQuote(e) {
		if (this.isEOF() || this.char() !== 39) return null;
		switch (this.peek()) {
			case 39: return this.bump(), this.bump(), "'";
			case 123:
			case 60:
			case 62:
			case 125: break;
			case 35:
				if (e === "plural" || e === "selectordinal") break;
				return null;
			default: return null;
		}
		this.bump();
		let t = [this.char()];
		for (this.bump(); !this.isEOF();) {
			let e = this.char();
			if (e === 39) {
				if (this.peek() === 39) t.push(39), this.bump();
				else {
					this.bump();
					break;
				}
			} else t.push(e);
			this.bump();
		}
		return String.fromCodePoint(...t);
	}
	tryParseUnquoted(e, t) {
		if (this.isEOF()) return null;
		let n = this.char();
		return n === 60 || n === 123 || n === 35 && (t === "plural" || t === "selectordinal") || n === 125 && e > 0 ? null : (this.bump(), String.fromCodePoint(n));
	}
	parseArgument(e, t) {
		let n = this.clonePosition();
		if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(1, U(n, this.clonePosition()));
		if (this.char() === 125) return this.bump(), this.error(2, U(n, this.clonePosition()));
		let r = this.parseIdentifierIfPossible().value;
		if (!r) return this.error(3, U(n, this.clonePosition()));
		if (this.bumpSpace(), this.isEOF()) return this.error(1, U(n, this.clonePosition()));
		switch (this.char()) {
			case 125: return this.bump(), {
				val: {
					type: 1,
					value: r,
					location: U(n, this.clonePosition())
				},
				err: null
			};
			case 44: return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(1, U(n, this.clonePosition())) : this.parseArgumentOptions(e, t, r, n);
			default: return this.error(3, U(n, this.clonePosition()));
		}
	}
	parseIdentifierIfPossible() {
		let e = this.clonePosition(), t = this.offset(), n = fl(this.message, t), r = t + n.length;
		return this.bumpTo(r), {
			value: n,
			location: U(e, this.clonePosition())
		};
	}
	parseArgumentOptions(e, t, n, r) {
		let i = this.clonePosition(), a = this.parseIdentifierIfPossible().value, o = this.clonePosition();
		switch (a) {
			case "": return this.error(4, U(i, o));
			case "number":
			case "date":
			case "time": {
				this.bumpSpace();
				let e = null;
				if (this.bumpIf(",")) {
					this.bumpSpace();
					let t = this.clonePosition(), n = this.parseSimpleArgStyleIfPossible();
					if (n.err) return n;
					let r = ul(n.val);
					if (r.length === 0) return this.error(6, U(this.clonePosition(), this.clonePosition()));
					e = {
						style: r,
						styleLocation: U(t, this.clonePosition())
					};
				}
				let t = this.tryParseArgumentClose(r);
				if (t.err) return t;
				let i = U(r, this.clonePosition());
				if (e && e.style.startsWith("::")) {
					let t = ll(e.style.slice(2));
					if (a === "number") {
						let r = this.parseNumberSkeletonFromString(t, e.styleLocation);
						return r.err ? r : {
							val: {
								type: 2,
								value: n,
								location: i,
								style: r.val
							},
							err: null
						};
					}
					{
						if (t.length === 0) return this.error(10, i);
						let r = t;
						this.locale && (r = tl(t, this.locale));
						let o = {
							type: 1,
							pattern: r,
							location: e.styleLocation,
							parsedOptions: this.shouldParseSkeletons ? Oc(r) : {}
						};
						return {
							val: {
								type: a === "date" ? 3 : 4,
								value: n,
								location: i,
								style: o
							},
							err: null
						};
					}
				}
				return {
					val: {
						type: a === "number" ? 2 : a === "date" ? 3 : 4,
						value: n,
						location: i,
						style: e?.style ?? null
					},
					err: null
				};
			}
			case "plural":
			case "selectordinal":
			case "select": {
				let i = this.clonePosition();
				if (this.bumpSpace(), !this.bumpIf(",")) return this.error(12, U(i, { ...i }));
				this.bumpSpace();
				let o = this.parseIdentifierIfPossible(), s = 0;
				if (a !== "select" && o.value === "offset") {
					if (!this.bumpIf(":")) return this.error(13, U(this.clonePosition(), this.clonePosition()));
					this.bumpSpace();
					let e = this.tryParseDecimalInteger(13, 14);
					if (e.err) return e;
					this.bumpSpace(), o = this.parseIdentifierIfPossible(), s = e.val;
				}
				let c = this.tryParsePluralOrSelectOptions(e, a, t, o);
				if (c.err) return c;
				let l = this.tryParseArgumentClose(r);
				if (l.err) return l;
				let u = U(r, this.clonePosition());
				return a === "select" ? {
					val: {
						type: 5,
						value: n,
						options: cl(c.val),
						location: u
					},
					err: null
				} : {
					val: {
						type: 6,
						value: n,
						options: cl(c.val),
						offset: s,
						pluralType: a === "plural" ? "cardinal" : "ordinal",
						location: u
					},
					err: null
				};
			}
			default: return this.error(5, U(i, o));
		}
	}
	tryParseArgumentClose(e) {
		return this.isEOF() || this.char() !== 125 ? this.error(1, U(e, this.clonePosition())) : (this.bump(), {
			val: !0,
			err: null
		});
	}
	parseSimpleArgStyleIfPossible() {
		let e = 0, t = this.clonePosition();
		for (; !this.isEOF();) switch (this.char()) {
			case 39: {
				this.bump();
				let e = this.clonePosition();
				if (!this.bumpUntil("'")) return this.error(11, U(e, this.clonePosition()));
				this.bump();
				break;
			}
			case 123:
				e += 1, this.bump();
				break;
			case 125:
				if (e > 0) --e;
				else return {
					val: this.message.slice(t.offset, this.offset()),
					err: null
				};
				break;
			default: this.bump();
		}
		return {
			val: this.message.slice(t.offset, this.offset()),
			err: null
		};
	}
	parseNumberSkeletonFromString(e, t) {
		let n = [];
		try {
			n = Ac(e);
		} catch {
			return this.error(7, t);
		}
		return {
			val: {
				type: 0,
				tokens: n,
				location: t,
				parsedOptions: this.shouldParseSkeletons ? Bc(n) : {}
			},
			err: null
		};
	}
	tryParsePluralOrSelectOptions(e, t, n, r) {
		let i = !1, a = [], o = /* @__PURE__ */ new Set(), { value: s, location: c } = r;
		for (;;) {
			if (s.length === 0) {
				let e = this.clonePosition();
				if (t !== "select" && this.bumpIf("=")) {
					let t = this.tryParseDecimalInteger(16, 19);
					if (t.err) return t;
					c = U(e, this.clonePosition()), s = this.message.slice(e.offset, this.offset());
				} else break;
			}
			if (o.has(s)) return this.error(t === "select" ? 21 : 20, c);
			s === "other" && (i = !0), this.bumpSpace();
			let r = this.clonePosition();
			if (!this.bumpIf("{")) return this.error(t === "select" ? 17 : 18, U(this.clonePosition(), this.clonePosition()));
			let l = this.parseMessage(e + 1, t, n);
			if (l.err) return l;
			let u = this.tryParseArgumentClose(r);
			if (u.err) return u;
			a.push([s, {
				value: l.val,
				location: U(r, this.clonePosition())
			}]), o.add(s), this.bumpSpace(), {value: s, location: c} = this.parseIdentifierIfPossible();
		}
		return a.length === 0 ? this.error(t === "select" ? 15 : 16, U(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !i ? this.error(22, U(this.clonePosition(), this.clonePosition())) : {
			val: a,
			err: null
		};
	}
	tryParseDecimalInteger(e, t) {
		let n = 1, r = this.clonePosition();
		this.bumpIf("+") || this.bumpIf("-") && (n = -1);
		let i = !1, a = 0;
		for (; !this.isEOF();) {
			let e = this.char();
			if (e >= 48 && e <= 57) i = !0, a = a * 10 + (e - 48), this.bump();
			else break;
		}
		let o = U(r, this.clonePosition());
		return i ? (a *= n, Number.isSafeInteger(a) ? {
			val: a,
			err: null
		} : this.error(t, o)) : this.error(e, o);
	}
	offset() {
		return this.position.offset;
	}
	isEOF() {
		return this.offset() === this.message.length;
	}
	clonePosition() {
		return {
			offset: this.position.offset,
			line: this.position.line,
			column: this.position.column
		};
	}
	char() {
		let e = this.position.offset;
		if (e >= this.message.length) throw Error("out of bound");
		let t = this.message.codePointAt(e);
		if (t === void 0) throw Error(`Offset ${e} is at invalid UTF-16 code unit boundary`);
		return t;
	}
	error(e, t) {
		return {
			val: null,
			err: {
				kind: e,
				message: this.message,
				location: t
			}
		};
	}
	bump() {
		if (this.isEOF()) return;
		let e = this.char();
		e === 10 ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += e < 65536 ? 1 : 2);
	}
	bumpIf(e) {
		if (this.message.startsWith(e, this.offset())) {
			for (let t = 0; t < e.length; t++) this.bump();
			return !0;
		}
		return !1;
	}
	bumpUntil(e) {
		let t = this.offset(), n = this.message.indexOf(e, t);
		return n >= 0 ? (this.bumpTo(n), !0) : (this.bumpTo(this.message.length), !1);
	}
	bumpTo(e) {
		if (this.offset() > e) throw Error(`targetOffset ${e} must be greater than or equal to the current offset ${this.offset()}`);
		for (e = Math.min(e, this.message.length);;) {
			let t = this.offset();
			if (t === e) break;
			if (t > e) throw Error(`targetOffset ${e} is at invalid UTF-16 code unit boundary`);
			if (this.bump(), this.isEOF()) break;
		}
	}
	bumpSpace() {
		for (; !this.isEOF() && vl(this.char());) this.bump();
	}
	peek() {
		if (this.isEOF()) return null;
		let e = this.char(), t = this.offset();
		return this.message.charCodeAt(t + (e >= 65536 ? 2 : 1)) ?? null;
	}
};
function hl(e) {
	return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function gl(e) {
	return hl(e) || e === 47;
}
function _l(e) {
	return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function vl(e) {
	return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function yl(e) {
	e.forEach((e) => {
		if (delete e.location, qc(e) || Jc(e)) for (let t in e.options) delete e.options[t].location, yl(e.options[t].value);
		else Wc(e) && Zc(e.style) || (Gc(e) || Kc(e)) && Qc(e.style) ? delete e.style.location : Xc(e) && yl(e.children);
	});
}
function bl(e, t = {}) {
	t = {
		shouldParseSkeletons: !0,
		requiresOtherClause: !0,
		...t
	};
	let n = new ml(e, t).parse();
	if (n.err) {
		let e = SyntaxError(Vc[n.err.kind]);
		throw e.location = n.err.location, e.originalMessage = n.err.message, e;
	}
	return t?.captureLocation || yl(n.val), n.val;
}
// node_modules/intl-messageformat/index.js
var xl = class extends Error {
	constructor(e, t, n) {
		super(e), this.code = t, this.originalMessage = n;
	}
	toString() {
		return `[formatjs Error: ${this.code}] ${this.message}`;
	}
}, Sl = class extends xl {
	constructor(e, t, n, r) {
		super(`Invalid values for "${e}": "${t}". Options are "${Object.keys(n).join("\", \"")}"`, "INVALID_VALUE", r);
	}
}, Cl = class extends xl {
	constructor(e, t, n) {
		super(`Value for "${e}" must be of type ${t}`, "INVALID_VALUE", n);
	}
}, wl = class extends xl {
	constructor(e, t) {
		super(`The intl string context variable "${e}" was not provided to the string "${t}"`, "MISSING_VALUE", t);
	}
};
function Tl(e) {
	return e.length < 2 ? e : e.reduce((e, t) => {
		let n = e[e.length - 1];
		return !n || n.type !== 0 || t.type !== 0 ? e.push(t) : n.value += t.value, e;
	}, []);
}
function El(e) {
	return typeof e == "function";
}
function Dl(e, t, n, r, i, a, o) {
	if (e.length === 1 && Hc(e[0])) return [{
		type: 0,
		value: e[0].value
	}];
	let s = [];
	for (let c of e) {
		if (Hc(c)) {
			s.push({
				type: 0,
				value: c.value
			});
			continue;
		}
		if (Yc(c)) {
			typeof a == "number" && s.push({
				type: 0,
				value: n.getNumberFormat(t).format(a)
			});
			continue;
		}
		let { value: e } = c;
		if (!(i && e in i)) throw new wl(e, o);
		let l = i[e];
		if (Uc(c)) l && typeof l != "string" && typeof l != "number" && typeof l != "bigint" || (l = typeof l == "string" || typeof l == "number" || typeof l == "bigint" ? String(l) : ""), s.push({
			type: typeof l == "string" ? 0 : 1,
			value: l
		});
		else if (Gc(c)) {
			let e = typeof c.style == "string" ? r.date[c.style] : Qc(c.style) ? c.style.parsedOptions : void 0;
			s.push({
				type: 0,
				value: n.getDateTimeFormat(t, e).format(l)
			});
		} else if (Kc(c)) {
			let e = typeof c.style == "string" ? r.time[c.style] : Qc(c.style) ? c.style.parsedOptions : r.time.medium;
			s.push({
				type: 0,
				value: n.getDateTimeFormat(t, e).format(l)
			});
		} else if (Wc(c)) {
			let e = typeof c.style == "string" ? r.number[c.style] : Zc(c.style) ? c.style.parsedOptions : void 0;
			if (e && e.scale) {
				let t = e.scale || 1;
				if (typeof l == "bigint") {
					if (!Number.isInteger(t)) throw TypeError(`Cannot apply fractional scale ${t} to bigint value. Scale must be an integer when formatting bigint.`);
					l *= BigInt(t);
				} else l *= t;
			}
			s.push({
				type: 0,
				value: n.getNumberFormat(t, e).format(l)
			});
		} else {
			if (Xc(c)) {
				let { children: e, value: l } = c, u = i[l];
				if (!El(u)) throw new Cl(l, "function", o);
				let d = u(Dl(e, t, n, r, i, a).map((e) => e.value));
				Array.isArray(d) || (d = [d]), s.push(...d.map((e) => ({
					type: typeof e == "string" ? 0 : 1,
					value: e
				})));
			}
			if (qc(c)) {
				let e = l, a = (Object.prototype.hasOwnProperty.call(c.options, e) ? c.options[e] : void 0) || c.options.other;
				if (!a) throw new Sl(c.value, l, Object.keys(c.options), o);
				s.push(...Dl(a.value, t, n, r, i));
			} else if (Jc(c)) {
				let e = `=${l}`, a = Object.prototype.hasOwnProperty.call(c.options, e) ? c.options[e] : void 0;
				if (!a) {
					if (!Intl.PluralRules) throw new xl("Intl.PluralRules is not available in this environment.\nTry polyfilling it using \"@formatjs/intl-pluralrules\"\n", "MISSING_INTL_API", o);
					let e = typeof l == "bigint" ? Number(l) : l, r = n.getPluralRules(t, { type: c.pluralType }).select(e - (c.offset || 0));
					a = (Object.prototype.hasOwnProperty.call(c.options, r) ? c.options[r] : void 0) || c.options.other;
				}
				if (!a) throw new Sl(c.value, l, Object.keys(c.options), o);
				let u = typeof l == "bigint" ? Number(l) : l;
				s.push(...Dl(a.value, t, n, r, i, u - (c.offset || 0)));
			}
		}
	}
	return Tl(s);
}
function Ol(e, t) {
	return t ? {
		...e,
		...t,
		...Object.keys(e).reduce((n, r) => (n[r] = {
			...e[r],
			...t[r]
		}, n), {})
	} : e;
}
function kl(e, t) {
	return t ? Object.keys(e).reduce((n, r) => (n[r] = Ol(e[r], t[r]), n), { ...e }) : e;
}
function Al(e) {
	return { create() {
		return {
			get(t) {
				return e[t];
			},
			set(t, n) {
				e[t] = n;
			}
		};
	} };
}
function jl(e = {
	number: {},
	dateTime: {},
	pluralRules: {}
}) {
	return {
		getNumberFormat: hc((...e) => new Intl.NumberFormat(...e), {
			cache: Al(e.number),
			strategy: Ec.variadic
		}),
		getDateTimeFormat: hc((...e) => new Intl.DateTimeFormat(...e), {
			cache: Al(e.dateTime),
			strategy: Ec.variadic
		}),
		getPluralRules: hc((...e) => new Intl.PluralRules(...e), {
			cache: Al(e.pluralRules),
			strategy: Ec.variadic
		})
	};
}
var Ml = class e {
	constructor(t, n = e.defaultLocale, r, i) {
		if (this.formatterCache = {
			number: {},
			dateTime: {},
			pluralRules: {}
		}, this.format = (e) => {
			let t = this.formatToParts(e);
			if (t.length === 1) return t[0].value;
			let n = t.reduce((e, t) => (!e.length || t.type !== 0 || typeof e[e.length - 1] != "string" ? e.push(t.value) : e[e.length - 1] += t.value, e), []);
			return n.length <= 1 ? n[0] || "" : n;
		}, this.formatToParts = (e) => Dl(this.ast, this.locales, this.formatters, this.formats, e, void 0, this.message), this.resolvedOptions = () => ({ locale: this.resolvedLocale?.toString() || Intl.NumberFormat.supportedLocalesOf(this.locales)[0] }), this.getAst = () => this.ast, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
			if (this.message = t, !e.__parse) throw TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
			let { ...n } = i || {};
			this.ast = e.__parse(t, {
				...n,
				locale: this.resolvedLocale
			});
		} else this.ast = t;
		if (!Array.isArray(this.ast)) throw TypeError("A message must be provided as a String or AST.");
		this.formats = kl(e.formats, r), this.formatters = i && i.formatters || jl(this.formatterCache);
	}
	static {
		this.memoizedDefaultLocale = null;
	}
	static get defaultLocale() {
		return e.memoizedDefaultLocale ||= new Intl.NumberFormat().resolvedOptions().locale, e.memoizedDefaultLocale;
	}
	static {
		this.resolveLocale = (e) => {
			if (Intl.Locale === void 0) return;
			let t = Intl.NumberFormat.supportedLocalesOf(e);
			return t.length > 0 ? new Intl.Locale(t[0]) : new Intl.Locale(typeof e == "string" ? e : e[0]);
		};
	}
	static {
		this.__parse = bl;
	}
	static {
		this.formats = {
			number: {
				integer: { maximumFractionDigits: 0 },
				currency: { style: "currency" },
				percent: { style: "percent" }
			},
			date: {
				short: {
					month: "numeric",
					day: "numeric",
					year: "2-digit"
				},
				medium: {
					month: "short",
					day: "numeric",
					year: "numeric"
				},
				long: {
					month: "long",
					day: "numeric",
					year: "numeric"
				},
				full: {
					weekday: "long",
					month: "long",
					day: "numeric",
					year: "numeric"
				}
			},
			time: {
				short: {
					hour: "numeric",
					minute: "numeric"
				},
				medium: {
					hour: "numeric",
					minute: "numeric",
					second: "numeric"
				},
				long: {
					hour: "numeric",
					minute: "numeric",
					second: "numeric",
					timeZoneName: "short"
				},
				full: {
					hour: "numeric",
					minute: "numeric",
					second: "numeric",
					timeZoneName: "short"
				}
			}
		};
	}
};
// node_modules/@astryxdesign/core/dist/i18n/englishFallback.js
Mn();
var Nl = On(Dn("i18n/english-fallback", 1), () => ({})), Pl = Nl;
function Fl(e) {
	Object.assign(Nl, e);
}
// node_modules/@astryxdesign/core/dist/i18n/resolve.js
var Il = /* @__PURE__ */ new Map();
function Ll(e, t) {
	let n = `${t}::${e}`, r = Il.get(n);
	return r === void 0 && (r = new Ml(e, t), Il.set(n, r)), r;
}
function Rl(e) {
	let t;
	try {
		t = new Intl.Locale(e).baseName;
	} catch {
		t = e;
	}
	let n = t.split("-"), r = [];
	for (let e = n.length; e > 0; e--) r.push(n.slice(0, e).join("-"));
	return r;
}
function zl(e, t, n) {
	let r = {}, i = Rl(e);
	if (n !== void 0) {
		for (let e of i) if (n[e]) for (let [t, i] of Object.entries(n[e])) r[t] === void 0 && i !== null && (r[t] = i);
	}
	for (let e of i) if (t[e]) for (let [n, i] of Object.entries(t[e])) {
		let e = typeof i == "string" ? i : i?.defaultMessage;
		r[n] === void 0 && e != null && (r[n] = e);
	}
	return r;
}
function Bl(e, t, n, r = Pl) {
	let i = zl(e, t, n);
	return (t, n) => {
		let a = i[t] ?? r[t];
		return a === void 0 ? (`${e}${t}`, `${t}${e}`, t) : n === void 0 ? a : Ll(a, e).format(n);
	};
}
// node_modules/@astryxdesign/core/dist/i18n/InternationalizationContext.js
yo();
var Vl = _o("InternationalizationContext", 1, {
	locale: "en",
	direction: "ltr",
	messages: {},
	translate: Bl("en", {})
});
Vl.displayName = "InternationalizationContext";
// node_modules/@astryxdesign/core/dist/i18n/getLocaleDirection.js
function Hl(e) {
	try {
		let t = new Intl.Locale(e);
		return (typeof t.getTextInfo == "function" ? t.getTextInfo() : t.textInfo)?.direction === "rtl" ? "rtl" : "ltr";
	} catch {
		return "ltr";
	}
}
// node_modules/@astryxdesign/core/dist/utils/calendarSystem.js
var Ul = {
	gregory: !0,
	iso8601: !0,
	buddhist: !0,
	roc: !0,
	japanese: !0,
	persian: !0,
	indian: !0,
	hebrew: !0,
	chinese: !0,
	dangi: !0,
	coptic: !0,
	ethiopic: !0,
	ethioaa: !0,
	"islamic-civil": !0,
	"islamic-tbla": !0,
	"islamic-umalqura": !0
};
Object.keys(Ul);
function Wl(e) {
	return Object.hasOwn(Ul, e);
}
// node_modules/@astryxdesign/core/dist/i18n/useCalendarSystem.js
function Gl(e, t) {
	return Wl(e) ? e : (`${e}`, `${e}`, "gregory");
}
// node_modules/@astryxdesign/core/dist/i18n/InternationalizationProvider.js
var Kl = "InternationalizationProvider";
function ql(e) {
	return Object.values(e).some((e) => Object.values(e).some((e) => typeof e == "string")) ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Object.fromEntries(Object.entries(t).map(([e, t]) => [e, typeof t == "string" ? { defaultMessage: t } : t]))])) : e;
}
function Jl({ locale: e, messages: t, overrides: n, dir: r, calendar: i, children: a }) {
	let o = r ?? Hl(e), s = (0, z.useMemo)(() => i == null ? "gregory" : Gl(i, Kl), [i]), c = (0, z.useMemo)(() => {
		let r = t ?? {};
		return {
			locale: e,
			direction: o,
			calendar: s,
			messages: ql(r),
			overrides: n,
			translate: Bl(e, r, n)
		};
	}, [
		e,
		o,
		s,
		t,
		n
	]);
	return /*#__PURE__*/ (0, B.jsx)(Vl, {
		value: c,
		children: a
	});
}
Jl.displayName = "InternationalizationProvider";
// node_modules/@astryxdesign/core/locales/ru-RU.json
var Yl = {
	"@astryx.pagination.label": {
		defaultMessage: "Постраничная навигация",
		description: "Aria label for the pagination navigation region."
	},
	"@astryx.pagination.previous": {
		defaultMessage: "Перейти на предыдущую страницу",
		description: "Aria label for the previous-page button."
	},
	"@astryx.pagination.next": {
		defaultMessage: "Перейти на следующую страницу",
		description: "Aria label for the next-page button."
	},
	"@astryx.pagination.previousBy": {
		defaultMessage: "Назад на {step, number} {step, plural, one {страницу} few {страницы} many {страниц} other {страницы}}",
		description: "Aria label for the previous button when it advances more than one page per click (the `step` prop > 1). `step` is the number of pages skipped."
	},
	"@astryx.pagination.nextBy": {
		defaultMessage: "Вперёд на {step, number} {step, plural, one {страницу} few {страницы} many {страниц} other {страницы}}",
		description: "Aria label for the next button when it advances more than one page per click (the `step` prop > 1). `step` is the number of pages skipped."
	},
	"@astryx.pagination.first": {
		defaultMessage: "Перейти на первую страницу",
		description: "Aria label for the first-page button (« double chevron) in the input pagination variant."
	},
	"@astryx.pagination.last": {
		defaultMessage: "Перейти на последнюю страницу",
		description: "Aria label for the last-page button (» double chevron) in the input pagination variant."
	},
	"@astryx.pagination.goToPage": {
		defaultMessage: "Перейти на страницу {page, number}",
		description: "Aria label for an individual page-number button. `page` is 1-based."
	},
	"@astryx.pagination.goToPageInput": {
		defaultMessage: "Перейти на страницу",
		description: "Aria label for the editable page/row number box in the input pagination variant. No number — the box holds the value itself."
	},
	"@astryx.pagination.pageLabel": {
		defaultMessage: "Страница",
		description: "Visible label before the editable box in the input pagination variant. Example: \"Page [ 1 ] / 10\"."
	},
	"@astryx.pagination.ofTotalPages": {
		defaultMessage: "/ {total, number}",
		description: "Visible total shown after the editable box in the input pagination variant. Example: the \"/ 10\" in \"Page [ 1 ] / 10\"."
	},
	"@astryx.pagination.pageIndicators": {
		defaultMessage: "Индикаторы страниц",
		description: "Aria label for the dots-variant page-indicator group."
	},
	"@astryx.pagination.itemsPerPage": {
		defaultMessage: "Элементов на странице",
		description: "Label for the page-size selector."
	},
	"@astryx.pagination.count": {
		defaultMessage: "{from, number}–{to, number} из {total, number}",
		description: "Visible range-of-total text on a pagination bar. Example: \"1–20 of 347\"; the en-dash is translator's choice."
	},
	"@astryx.pagination.pageOfTotal": {
		defaultMessage: "Страница {current, number} из {total, number}",
		description: "Visible \"Page X of Y\" text on the compact pagination variant; also announced by screen readers. Keep short — sits in a compact toolbar."
	},
	"@astryx.pagination.pageAnnounce": {
		defaultMessage: "Страница {current, number}",
		description: "Screen-reader announcement when a page changes and total is unknown."
	},
	"@astryx.powersearch.editor.field": {
		defaultMessage: "Поле",
		description: "Noun form-label above the field-picker dropdown in the PowerSearch filter-builder popover (which data column to filter on). Not an action."
	},
	"@astryx.powersearch.editor.operator": {
		defaultMessage: "Оператор",
		description: "Noun form-label above the operator dropdown in the PowerSearch filter-builder popover. Refers to a comparison verb (\"is\", \"contains\"), not a math or phone operator."
	},
	"@astryx.powersearch.editor.addFilter": {
		defaultMessage: "+ Добавить фильтр",
		description: "Button label inside a group in the PowerSearch filter-builder; adds another filter row (e.g. \"Status = Active\"). The leading \"+ \" is a plus-sign character."
	},
	"@astryx.powersearch.editor.removeFilter": {
		defaultMessage: "Удалить фильтр",
		description: "Screen-reader-only label on the \"×\" icon button next to a filter row in the PowerSearch editor; removes that row. Imperative verb."
	},
	"@astryx.powersearch.editor.groupOperator": {
		defaultMessage: "Оператор группы",
		description: "Screen-reader-only label for the AND/OR toggle that combines sibling filters inside a filter group. Sighted users see just \"AND\" or \"OR\"."
	},
	"@astryx.powersearch.editor.group": {
		defaultMessage: "Группа",
		description: "Fallback noun label shown on a nested filter-group chip when no AND/OR combining operator has been chosen. Use the noun (\"a cluster\"), not the verb \"to group\"."
	},
	"@astryx.powersearch.editor.delete": {
		defaultMessage: "Удалить",
		description: "Button label inside the PowerSearch filter-editor popover; deletes the currently-edited filter row. Imperative verb form."
	},
	"@astryx.powersearch.editor.cancel": {
		defaultMessage: "Отмена",
		description: "Button label inside the PowerSearch filter-editor popover; closes the popover and discards pending edits. Imperative verb form."
	},
	"@astryx.powersearch.editor.apply": {
		defaultMessage: "Применить",
		description: "Primary button label inside the PowerSearch filter-editor popover; confirms the edited filter. Imperative verb; consumers may override to \"Save\"."
	},
	"@astryx.powersearch.valueEditor.value": {
		defaultMessage: "Значение",
		description: "Noun form-label above a single free-text/number input in the PowerSearch value editor (e.g. the \"acme\" in `Name contains acme`). Not a verb or \"worth\"."
	},
	"@astryx.powersearch.valueEditor.values": {
		defaultMessage: "Значения",
		description: "Plural noun form-label above a multi-value chip input in the PowerSearch value editor. Should match its singular counterpart `Value` in your language."
	},
	"@astryx.powersearch.valueEditor.time": {
		defaultMessage: "Время",
		description: "Noun form-label above a time-of-day (HH:MM) picker in the PowerSearch value editor. Clock time, not duration or era."
	},
	"@astryx.powersearch.valueEditor.date": {
		defaultMessage: "Дата",
		description: "Noun form-label above a calendar-date picker in the PowerSearch value editor. Calendar date, not romantic date or fruit."
	},
	"@astryx.powersearch.valueEditor.relativeDate": {
		defaultMessage: "Относительная дата",
		description: "Label for the relative-date selector (e.g. \"Last 7 days\") in the PowerSearch value editor."
	},
	"@astryx.powersearch.valueEditor.startDate": {
		defaultMessage: "Дата начала",
		description: "Noun form-label above the start-of-range date picker in the PowerSearch value editor. Pairs with `End date` — keep the two parallel in your language."
	},
	"@astryx.powersearch.valueEditor.endDate": {
		defaultMessage: "Дата окончания",
		description: "Noun form-label above the end-of-range date picker in the PowerSearch value editor. Pairs with `Start date` — keep the two parallel."
	},
	"@astryx.powersearch.valueEditor.entities": {
		defaultMessage: "Сущности",
		description: "\"Entities\" is jargon — plural noun form-label above an entity picker (people, teams, projects). Prefer a natural collective like \"items\" if your language has no equivalent."
	},
	"@astryx.powersearch.valueEditor.searchPlaceholder": {
		defaultMessage: "Поиск…",
		description: "Placeholder inside the search input in the PowerSearch entity/typeahead picker. Imperative verb; trailing `…` is one character."
	},
	"@astryx.powersearch.valueEditor.enterValuePlaceholder": {
		defaultMessage: "Введите значение…",
		description: "Placeholder inside a free-text single-value input in the PowerSearch value editor. Imperative verb; trailing `…` is one character."
	},
	"@astryx.powersearch.valueEditor.addValuesPlaceholder": {
		defaultMessage: "Добавьте значения…",
		description: "Placeholder inside a multi-value chip input where the user types items and presses Enter to add each as a chip. Imperative verb; trailing `…` is one character."
	},
	"@astryx.powersearch.valueEditor.enterNumberPlaceholder": {
		defaultMessage: "Введите число…",
		description: "Placeholder inside a numeric input in the PowerSearch value editor. Imperative verb; trailing `…` is one character."
	},
	"@astryx.powersearch.valueEditor.selectValuesPlaceholder": {
		defaultMessage: "Выберите значения…",
		description: "Placeholder on a dropdown for choosing values from a fixed enum list in the PowerSearch value editor. Imperative verb (user selects, not types)."
	},
	"@astryx.powersearch.operator.contains": {
		defaultMessage: "содержит",
		description: "PowerSearch string operator, rendered inline as `<field> contains <value>` (e.g. `Name contains acme`). Lowercase verb form."
	},
	"@astryx.powersearch.operator.notContains": {
		defaultMessage: "не содержит",
		description: "PowerSearch negated string operator. Example: `Name does not contain test`. Lowercase; pairs with `contains`."
	},
	"@astryx.powersearch.operator.startsWith": {
		defaultMessage: "начинается с",
		description: "PowerSearch string prefix operator. Example: `Email starts with admin@`. Lowercase."
	},
	"@astryx.powersearch.operator.notStartsWith": {
		defaultMessage: "не начинается с",
		description: "PowerSearch negated prefix operator. Example: `Email does not start with test`. Lowercase; pairs with `starts with`."
	},
	"@astryx.powersearch.operator.endsWith": {
		defaultMessage: "заканчивается на",
		description: "PowerSearch string suffix operator. Example: `Email ends with @meta.com`. Lowercase."
	},
	"@astryx.powersearch.operator.notEndsWith": {
		defaultMessage: "не заканчивается на",
		description: "PowerSearch negated suffix operator. Example: `Email does not end with @gmail.com`. Lowercase; pairs with `ends with`."
	},
	"@astryx.powersearch.operator.is": {
		defaultMessage: "равно",
		description: "PowerSearch equality operator for strings/enums. Example: `Status is Active`. Separate from `operator.equals` (numbers) — translations may diverge."
	},
	"@astryx.powersearch.operator.isNot": {
		defaultMessage: "не равно",
		description: "PowerSearch inequality operator for strings/enums. Example: `Status is not Draft`. Pairs with `is`; separate from `operator.notEquals`."
	},
	"@astryx.powersearch.operator.equals": {
		defaultMessage: "равно",
		description: "PowerSearch numeric equality operator. Example: `Age is 30`. Ships same English \"is\" as `operator.is` but is separate so numbers may diverge (e.g. \"equals\")."
	},
	"@astryx.powersearch.operator.notEquals": {
		defaultMessage: "не равно",
		description: "PowerSearch numeric inequality operator. Example: `Count is not 0`. Same divergence option as `operator.equals`."
	},
	"@astryx.powersearch.operator.greaterThan": {
		defaultMessage: "больше чем",
		description: "PowerSearch numeric operator, strictly greater than. Example: `Age is greater than 18`. Lowercase."
	},
	"@astryx.powersearch.operator.lessThan": {
		defaultMessage: "меньше чем",
		description: "PowerSearch numeric operator, strictly less than. Example: `Priority is less than 5`. Lowercase."
	},
	"@astryx.powersearch.operator.greaterThanOrEqual": {
		defaultMessage: "больше или равно",
		description: "PowerSearch numeric operator, ≥. Example: `Age is greater than or equal to 21`. A shorter form (e.g. \"≥\") is fine if idiomatic."
	},
	"@astryx.powersearch.operator.lessThanOrEqual": {
		defaultMessage: "меньше или равно",
		description: "PowerSearch numeric operator, ≤. Example: `Priority is less than or equal to 3`. A shorter form is fine if idiomatic."
	},
	"@astryx.powersearch.operator.before": {
		defaultMessage: "раньше",
		description: "PowerSearch date operator, strictly earlier. Example: `Created is before 2024-01-01`. Temporal, not spatial."
	},
	"@astryx.powersearch.operator.after": {
		defaultMessage: "позже",
		description: "PowerSearch date operator, strictly later. Example: `Updated is after 2024-06-01`. Temporal."
	},
	"@astryx.powersearch.operator.between": {
		defaultMessage: "между",
		description: "PowerSearch date operator, inclusive range. Example: `Created is between 2024-01-01 and 2024-06-30`. The `and <end>` portion is composed separately."
	},
	"@astryx.powersearch.operator.isTrue": {
		defaultMessage: "истина",
		description: "PowerSearch boolean operator: matches truthy. Example: `Is admin is true`. Pairs with `is false`; field may be affirmative or a yes/no question."
	},
	"@astryx.powersearch.operator.isFalse": {
		defaultMessage: "ложь",
		description: "PowerSearch boolean operator: matches falsy. Example: `Is admin is false`. Pairs with `is true`."
	},
	"@astryx.powersearch.operator.isAnyOf": {
		defaultMessage: "любое из",
		description: "PowerSearch list operator: value is in the set. Example: `Status is any of [Active, Paused, Draft]`. The value list is composed separately; pairs with `is none of`."
	},
	"@astryx.powersearch.operator.isNoneOf": {
		defaultMessage: "ни одно из",
		description: "PowerSearch negated list operator: value not in the set. Example: `Status is none of [Archived, Deleted]`. Pairs with `is any of`."
	},
	"@astryx.powersearch.valueEditor.itemsCount": {
		defaultMessage: "{count, number} {count, plural, one {элемент} few {элемента} many {элементов} other {элемента}}",
		description: "Overflow summary on a compact filter chip when the list of selected items is too long. Example: `3 items` or `1 item`."
	},
	"@astryx.powersearch.valueEditor.entitiesCount": {
		defaultMessage: "{count, number} {count, plural, one {сущность} few {сущности} many {сущностей} other {сущности}}",
		description: "Overflow summary on a compact filter chip when the list of selected entities is too long. Example: `5 entities` or `1 entity`. Pair with `itemsCount` translation."
	},
	"@astryx.powersearch.valueEditor.dateRange": {
		defaultMessage: "диапазон дат",
		description: "Fallback lowercase noun rendered inline in a filter chip when a date-range value can't be formatted (e.g. `Created is between date range`). Keep lowercase."
	},
	"@astryx.powersearch.valueEditor.filtersCount": {
		defaultMessage: "{count, number} {count, plural, one {фильтр} few {фильтра} many {фильтров} other {фильтра}}",
		description: "Summary inside a filter chip when the value is a nested set of filters. Example: `3 filters` or `1 filter`."
	},
	"@astryx.powersearch.resultCount": {
		defaultMessage: "{count, number} {count, plural, one {результат} few {результата} many {результатов} other {результата}}",
		description: "Live result-count text next to the PowerSearch input, announced to screen readers on change. Example: `12 results`, `1 result`; keep compact."
	},
	"@astryx.alertDialog.cancel": {
		defaultMessage: "Отмена",
		description: "Button label on the secondary/dismiss button of an AlertDialog (modal confirmation). Imperative verb; consumers usually override with task-specific text."
	},
	"@astryx.appShell.mobileNavigation": {
		defaultMessage: "Мобильная навигация",
		description: "Screen-reader-only accessible name for the mobile-only navigation region on small viewports. \"Mobile\" = phone/tablet (small screen), not \"movable\"."
	},
	"@astryx.appShell.skipToContent": {
		defaultMessage: "Перейти к содержимому",
		description: "Text of the skip link — the first focusable element on the page, visible only while keyboard-focused. Activating it jumps focus past the navigation to the main content area. Imperative verb; keep short."
	},
	"@astryx.avatar.nameWithStatus": {
		defaultMessage: "{name}, {status}",
		description: "Screen-reader accessible name for an Avatar showing a status indicator; composes the person's name with the status label, e.g. \"Jane Doe, Online\". {name} = the avatar's name/alt text, {status} = the status dot's label. Adjust separator and order per locale."
	},
	"@astryx.avatarGroup.label": {
		defaultMessage: "Аватары",
		description: "Screen-reader-only fallback name for a horizontal cluster of user avatar images. Plural noun; consumers usually override with \"Team members\", \"Attendees\", etc."
	},
	"@astryx.avatarGroup.keyboardHint": {
		defaultMessage: "Используйте стрелки для перемещения между аватарами",
		description: "Screen-reader-only instruction attached (via aria-describedby) to a group of interactive avatars that share a single Tab stop. Tells keyboard users the Left/Right arrow keys move focus between the avatars. Only announced when the group has interactive (link/button) avatars."
	},
	"@astryx.avatarGroup.overflow": {
		defaultMessage: "ещё {count, number}",
		description: "Accessible name for the \"+N\" overflow indicator at the end of an AvatarGroup — announces how many additional avatars are not shown. Example: `5 more`. The visible \"+N\" text is unaffected; this is the aria-label only."
	},
	"@astryx.banner.dismiss": {
		defaultMessage: "Закрыть",
		description: "\"Dismiss\" = close/hide this notification (not \"reject a person\"). Tooltip on the small X button on a Banner, and its aria label when the banner's title is not plain text."
	},
	"@astryx.banner.dismissTitled": {
		defaultMessage: "{dismiss} {title}",
		description: "Aria label on the small X button on a Banner, naming which banner it closes so stacked banners are distinguishable. `{dismiss}` is the already-translated tooltip text from `banner.dismiss`; keep it verbatim in the message so visible and accessible labels match. `{title}` is the banner's own title text — example: `Dismiss Upload failed`. Reorder the placeholders freely."
	},
	"@astryx.calendar.previousMonth": {
		defaultMessage: "Предыдущий месяц",
		description: "Screen-reader-only label on the left-arrow button in a Calendar's month header (navigates one month back). Pairs with `calendar.nextMonth`."
	},
	"@astryx.calendar.nextMonth": {
		defaultMessage: "Следующий месяц",
		description: "Screen-reader-only label on the right-arrow button in a Calendar's month header (navigates one month forward). Pairs with `calendar.previousMonth`."
	},
	"@astryx.calendar.daySelected": {
		defaultMessage: "{date}, выбрано",
		description: "Accessible name for the Calendar day button that is the current single-mode selection. `{date}` is the localized full date, e.g. \"Thursday, January 15, 2026\". The trailing state word tells screen-reader users the focused day is selected."
	},
	"@astryx.calendar.dayRangeStart": {
		defaultMessage: "{date}, начало диапазона",
		description: "Accessible name for the Calendar day button that begins the selected date range (or the first pick of an in-progress range). `{date}` is the localized full date."
	},
	"@astryx.calendar.dayRangeEnd": {
		defaultMessage: "{date}, конец диапазона",
		description: "Accessible name for the Calendar day button that ends the selected date range. `{date}` is the localized full date. Pairs with `calendar.dayRangeStart`."
	},
	"@astryx.calendar.dayRangeStartAndEnd": {
		defaultMessage: "{date}, начало и конец диапазона",
		description: "Accessible name for a Calendar day button that both begins and ends a completed one-day range. `{date}` is the localized full date."
	},
	"@astryx.calendar.dayInRange": {
		defaultMessage: "{date}, в диапазоне",
		description: "Accessible name for a Calendar day button strictly inside the selected date range (not an endpoint). `{date}` is the localized full date."
	},
	"@astryx.calendar.rangeStartAnnounce": {
		defaultMessage: "Дата начала {date}. Выберите дату окончания.",
		description: "Screen-reader announcement after the first pick of a Calendar range selection. `{date}` is the localized full date. Prompts the user that a second pick completes the range."
	},
	"@astryx.calendar.rangeCompleteAnnounce": {
		defaultMessage: "Выбранный диапазон: с {start} по {end}.",
		description: "Screen-reader announcement after the second pick completes a Calendar range selection. `{start}` and `{end}` are localized full dates in chronological order."
	},
	"@astryx.calendar.rangeClearedAnnounce": {
		defaultMessage: "Дата начала {date} очищена. Выберите дату начала.",
		description: "Screen-reader announcement when the user clicks the in-progress range start again, which clears it instead of completing a zero-length range. `{date}` is the localized full date."
	},
	"@astryx.carousel.label": {
		defaultMessage: "Карусель",
		description: "Screen-reader-only fallback name for a horizontally-scrolling row of items. If \"carousel\" is unfamiliar in your locale, prefer the standard term (e.g. \"slider\")."
	},
	"@astryx.carousel.scrollLeft": {
		defaultMessage: "Прокрутить влево",
		description: "Screen-reader-only label on the left arrow button in a Carousel. Pairs with `carousel.scrollRight`; in RTL locales, coordinate the two so left/right match layout."
	},
	"@astryx.carousel.scrollRight": {
		defaultMessage: "Прокрутить вправо",
		description: "Screen-reader-only label on the right arrow button in a Carousel. Pairs with `carousel.scrollLeft`; same RTL note."
	},
	"@astryx.carousel.slideLabel": {
		defaultMessage: "Слайд {current, number} из {total, number}",
		description: "Screen-reader accessible name for one slide in a Carousel, giving its position. `current` is the 1-based slide number; `total` is the slide count."
	},
	"@astryx.chart.label": {
		defaultMessage: "Диаграмма",
		description: "Generic screen-reader name for a Chart with no primary series and no consumer-supplied title. Noun (a data visualization), not a verb."
	},
	"@astryx.chart.labelWithSeries": {
		defaultMessage: "Диаграмма: {series} по {xKey}",
		description: "Generated screen-reader name for a Chart without a consumer-supplied title. `{series}` is a locale-formatted list of series labels; `{xKey}` is the consumer's horizontal data-field name."
	},
	"@astryx.chart.dataTableCaption": {
		defaultMessage: "Данные: {label}",
		description: "Screen-reader-only caption for the small-data table that mirrors a Chart. `{label}` is the Chart's resolved accessible name."
	},
	"@astryx.chartLegend.label": {
		defaultMessage: "Легенда диаграммы",
		description: "Screen-reader-only accessible name for the list of series labels and swatches rendered by ChartLegend."
	},
	"@astryx.chat.status.sending": {
		defaultMessage: "Отправка",
		description: "Chat send-status caption under an outgoing message while it is being transmitted. Part of the set sending → sent → delivered → read (or failed) — keep tense/aspect consistent."
	},
	"@astryx.chat.status.sent": {
		defaultMessage: "Отправлено",
		description: "Chat send-status caption shown once the message reaches the server. Part of the set sending → **sent** → delivered → read (or failed) — keep tense consistent."
	},
	"@astryx.chat.status.delivered": {
		defaultMessage: "Доставлено",
		description: "Chat send-status caption shown once the recipient's device received the message. Part of the set sending → sent → **delivered** → read (or failed)."
	},
	"@astryx.chat.status.read": {
		defaultMessage: "Прочитано",
		description: "Chat send-status caption shown once the recipient opened the message. English past-participle (\"has been read\", /rɛd/), not the present verb — part of the set sending → sent → delivered → **read**."
	},
	"@astryx.chat.status.failed": {
		defaultMessage: "Ошибка",
		description: "Chat send-status caption shown when the send attempt errored. Part of the set — the terminal failure branch, orthogonal to the sent → delivered → read success track."
	},
	"@astryx.chat.messageAriaLabel": {
		defaultMessage: "Сообщение {status}",
		description: "Screen-reader-only accessible name for a chat message row. `{status}` interpolates the localized status word (e.g. `Message sent`, `Message delivered`) — reorder if needed."
	},
	"@astryx.chat.pastedText.expand": {
		defaultMessage: "Развернуть",
		description: "Button label on a chip in the chat composer representing a long pasted text block; clicking reveals full content. \"Expand\" here means reveal more, not grow physically."
	},
	"@astryx.checkboxList.item.checkbox": {
		defaultMessage: "Флажок",
		description: "Localized hidden text used internally when a rich visible label names the checkbox through aria-labelledby. It does not become the computed name; callers must provide aria-label when rich content has no text."
	},
	"@astryx.commandPalette.emptySearch": {
		defaultMessage: "Ничего не найдено",
		description: "Fallback empty-state text inside a CommandPalette when the user's query has no matches. Very short (2 words); neutral tone."
	},
	"@astryx.commandPalette.emptyBootstrap": {
		defaultMessage: "Введите запрос для поиска",
		description: "Onboarding empty-state text shown inside a CommandPalette on first open, before the user has typed anything. Imperative sentence fragment."
	},
	"@astryx.commandPalette.resultCount": {
		defaultMessage: "{count, number} {count, plural, one {результат} few {результата} many {результатов} other {результата}}",
		description: "Screen-reader-only announcement of how many commands match the CommandPalette query as the user types. Example: `12 results`, `1 result`; keep compact."
	},
	"@astryx.commandPalette.noResultsFor": {
		defaultMessage: "Ничего не найдено по запросу {query}",
		description: "Not read by any component: CommandPalette announces its rendered empty-search message (`emptySearchText`) instead. Formerly the screen-reader-only announcement when a query matched nothing; `{query}` was the user's verbatim search text."
	},
	"@astryx.commandPalette.loading": {
		defaultMessage: "Загрузка",
		description: "Screen-reader-only announcement that a CommandPalette search has started and results are being fetched. Present-progressive form; matches the visible spinner."
	},
	"@astryx.dateRangeInput.presetDateRanges": {
		defaultMessage: "Предустановленные диапазоны дат",
		description: "Screen-reader-only accessible name for the sidebar of quick-pick preset ranges inside a DateRangeInput popover (e.g. \"Last 7 days\", \"This month\")."
	},
	"@astryx.dateTimeInput.timePlaceholder": {
		defaultMessage: "Выберите время",
		description: "Grey placeholder inside the empty time-of-day slot in a DateTimeInput. \"Time\" = clock time (HH:MM), not duration."
	},
	"@astryx.dialog.close": {
		defaultMessage: "Закрыть",
		description: "\"Close\" = shut/dismiss the dialog, not \"nearby\" (English homograph). Aria label AND tooltip on the X at the top-right of a Dialog."
	},
	"@astryx.dropdownMenu.label": {
		defaultMessage: "Меню",
		description: "Screen-reader-only fallback name for a dropdown menu popover. Very generic; consumers usually override. Noun (\"a menu\"), not the imperative."
	},
	"@astryx.dropdownMenu.back": {
		defaultMessage: "Назад",
		description: "Button label that returns from a nested action list to its parent inside a DropdownMenu bottom sheet. Imperative navigation action."
	},
	"@astryx.lightbox.close": {
		defaultMessage: "Закрыть",
		description: "\"Close\" = shut/dismiss (not \"nearby\"). Screen-reader-only label on the X button that dismisses a Lightbox."
	},
	"@astryx.lightbox.previous": {
		defaultMessage: "Назад",
		description: "Screen-reader-only label on the left-arrow button in a Lightbox (navigates to previous media item). Pairs with `lightbox.next`."
	},
	"@astryx.lightbox.next": {
		defaultMessage: "Далее",
		description: "Screen-reader-only label on the right-arrow button in a Lightbox (navigates to next media item). Pairs with `lightbox.previous`."
	},
	"@astryx.chatTypingIndicator.one": {
		defaultMessage: "{name} печатает…",
		description: "Politely announced status naming the single person currently typing in a chat. `name` is a display name supplied by the app. Present-progressive form; the trailing ellipsis is the single … character."
	},
	"@astryx.chatTypingIndicator.many": {
		defaultMessage: "{names} печатают…",
		description: "Politely announced status when more than one person is typing in a chat. `names` is already joined for the locale by Intl.ListFormat, so translations must not add their own conjunction — place `{names}` where the joined list belongs."
	},
	"@astryx.chatTypingIndicator.others": {
		defaultMessage: "{count, number} {count, plural, one {другой участник} few {других участника} many {других участников} other {другого участника}}",
		description: "Overflow element for the chat typing status when three or more people type: the first name is shown and the rest collapse into this phrase, which is then joined to the name by Intl.ListFormat. Renders as the last list item, e.g. \"Ana and 2 others\"."
	},
	"@astryx.listInput.emptyTitle": {
		defaultMessage: "Пока не добавлено ни одного элемента: {itemName}",
		description: "EmptyState title shown inside a lab ListInput when its collection has no records. `{itemName}` is the consumer's singular noun for one record (e.g. \"guest\"); the source appends a literal \"s\" to pluralize it, which only works for regular English plurals. If your language cannot pluralize an interpolated noun this way, rephrase around `{itemName}` instead (e.g. \"No {itemName} added yet\")."
	},
	"@astryx.listInput.emptyDescription": {
		defaultMessage: "Для начала добавьте элемент «{itemName}».",
		description: "EmptyState supporting text shown inside a lab ListInput when its collection has no records. `{itemName}` is the consumer's singular noun for one record (e.g. \"guest\")."
	},
	"@astryx.listInput.addItem": {
		defaultMessage: "Добавить {itemName}",
		description: "Accessible label on the button that appends a new record to a lab ListInput. `{itemName}` is the consumer's singular noun for one record (e.g. \"guest\")."
	},
	"@astryx.listInput.removeItem": {
		defaultMessage: "Удалить {itemName} {position, number}",
		description: "Accessible label and tooltip on the button that deletes one record from a lab ListInput. `{itemName}` is the consumer's singular noun for one record; `{position}` is its 1-based row number (e.g. \"Remove guest 2\")."
	},
	"@astryx.listInput.removeUnavailable": {
		defaultMessage: "Удаление недоступно, пока список отключён",
		description: "Tooltip shown on the Remove button when the ListInput is disabled or loading, explaining why the action cannot be performed."
	},
	"@astryx.listInput.reorderItem": {
		defaultMessage: "Изменить порядок: {itemName} {position, number}",
		description: "Accessible label on the drag-handle button that reorders one record in a lab ListInput. `{itemName}` is the consumer's singular noun for one record; `{position}` is its 1-based row number (e.g. \"Reorder guest 2\")."
	},
	"@astryx.listInput.fieldLabelWithPosition": {
		defaultMessage: "{header}, {itemName} {position, number} из {total, number}",
		description: "Accessible name for a field inside a lab ListInput row after the first row, disambiguating repeated column labels. `{header}` is the column's own label (e.g. \"Name\"); `{itemName}` is the consumer's singular noun for one record; `{position}`/`{total}` are the row's 1-based index and the total row count (e.g. \"Name, guest 2 of 3\")."
	},
	"@astryx.listInput.reorderInstructions": {
		defaultMessage: "Используйте Arrow Up или Arrow Down, чтобы переместить этот элемент на одну позицию. Нажмите Space или Enter, чтобы захватить его для расширенного изменения порядка с клавиатуры.",
		description: "Visually-hidden instructions describing how to use a lab ListInput row's keyboard reorder handle, referenced via aria-describedby from every reorder button."
	},
	"@astryx.listInput.announceAdded": {
		defaultMessage: "Добавлено: {itemName} {position, number}.",
		description: "Screen-reader-only live announcement after a new record is appended to a lab ListInput. `{itemName}` is the consumer's singular noun for one record; `{position}` is the new record's 1-based row number."
	},
	"@astryx.listInput.announceRemoved": {
		defaultMessage: "Удалено: {itemName} {position, number}.",
		description: "Screen-reader-only live announcement after a record is deleted from a lab ListInput. `{itemName}` is the consumer's singular noun for one record; `{position}` is the removed record's former 1-based row number."
	},
	"@astryx.listInput.announceGrabbed": {
		defaultMessage: "Элемент «{itemName}» {position, number} захвачен. Используйте стрелки для перемещения, Space или Enter — чтобы отпустить, Escape — чтобы отменить.",
		description: "Screen-reader-only live announcement when a lab ListInput record's keyboard reorder handle enters extended \"lift\" mode. `{itemName}` is the consumer's singular noun for one record; `{position}` is its 1-based row number."
	},
	"@astryx.listInput.announceMovedToPosition": {
		defaultMessage: "Элемент «{itemName}» перемещён на позицию {position, number} из {total, number}.",
		description: "Screen-reader-only live announcement each time a lab ListInput record's reorder position changes (arrow-key step, keyboard lift-mode preview, or pointer drag). `{itemName}` is the consumer's singular noun for one record; `{position}`/`{total}` are the record's new 1-based position and the total row count."
	},
	"@astryx.listInput.announceReorderCancelled": {
		defaultMessage: "Изменение порядка отменено.",
		description: "Screen-reader-only live announcement when a lab ListInput reorder in progress is cancelled (Escape key, blur, or the collection becoming disabled/loading mid-drag)."
	},
	"@astryx.listInput.announceReturnedToPosition": {
		defaultMessage: "Элемент «{itemName}» возвращён на позицию {position, number}.",
		description: "Screen-reader-only live announcement when a lab ListInput reorder is committed without the record's position actually changing. `{itemName}` is the consumer's singular noun for one record; `{position}` is its unchanged 1-based row number."
	},
	"@astryx.listInput.announceDropped": {
		defaultMessage: "Элемент «{itemName}» отпущен на позиции {position, number} из {total, number}.",
		description: "Screen-reader-only live announcement when a lab ListInput reorder is committed with the record's position actually changing. `{itemName}` is the consumer's singular noun for one record; `{position}`/`{total}` are its new 1-based position and the total row count."
	},
	"@astryx.listInput.announceAlreadyAtBoundary": {
		defaultMessage: "{itemName} уже {boundary, select, first {в начале списка} last {в конце списка} other {}}.",
		description: "Screen-reader-only live announcement when an arrow-key reorder attempt has no effect because the record is already at that end of the list. `{itemName}` is the consumer's singular noun for one record; `{boundary}` is always exactly \"first\" or \"last\"."
	},
	"@astryx.markdown.taskList": {
		defaultMessage: "Список задач",
		description: "Screen-reader-only accessible name for a GitHub-flavored Markdown task list (rendered from `- [ ] item` / `- [x] done` syntax)."
	},
	"@astryx.markdown.table": {
		defaultMessage: "Таблица",
		description: "Screen-reader-only accessible name for a table rendered inside a Markdown block. Noun (\"a table\"), not the verb. Separate from `@astryx.table.label` — translations may diverge."
	},
	"@astryx.mobileNav.closeNavigation": {
		defaultMessage: "Закрыть навигацию",
		description: "Screen-reader-only label on the X/close button that dismisses the MobileNav overlay. Pairs with `mobileNav.toggle.open`."
	},
	"@astryx.multiSelector.selectAll": {
		defaultMessage: "Выбрать все",
		description: "Label on the checkbox/toggle at the top of a MultiSelector dropdown that selects every option. \"All\" is a determiner here (as in \"all the options\"), not the pronoun."
	},
	"@astryx.multiSelector.searchPlaceholder": {
		defaultMessage: "Поиск…",
		description: "Placeholder inside the search input at the top of a MultiSelector's dropdown panel. Imperative verb; trailing `…` is one character."
	},
	"@astryx.multiSelector.searchOptions": {
		defaultMessage: "Параметры поиска",
		description: "Screen-reader-only accessible name for that same search input inside a MultiSelector."
	},
	"@astryx.multiSelector.empty": {
		defaultMessage: "Нет вариантов",
		description: "Shown in a MultiSelector's dropdown panel when it was given no options at all, and announced in a polite live region on open. Very short (2 words); neutral tone, not error-y."
	},
	"@astryx.multiSelector.selectAllPartiallySelected": {
		defaultMessage: "{label}, выбрано частично",
		description: "Accessible name for the MultiSelector select-all option while only some options are selected. `{label}` is the visible select-all label (e.g. \"Select all\"). ARIA forbids aria-selected=\"mixed\" on options, so the indeterminate state is conveyed through the name instead. \"Partially\" = some but not all."
	},
	"@astryx.popover.close": {
		defaultMessage: "Закрыть всплывающее окно",
		description: "\"Close\" = shut/dismiss, not \"nearby\". Screen-reader-only label on the close button inside a Popover."
	},
	"@astryx.selector.searchPlaceholder": {
		defaultMessage: "Поиск…",
		description: "Placeholder inside the search input at the top of a Selector's dropdown panel (for filtering options). Imperative verb; trailing `…` is one character."
	},
	"@astryx.selector.searchOptions": {
		defaultMessage: "Параметры поиска",
		description: "\"Options\" = the list of choices in the dropdown. Screen-reader-only accessible name for the search input inside a Selector."
	},
	"@astryx.selector.empty": {
		defaultMessage: "Нет вариантов",
		description: "Shown in a Selector's dropdown panel when it was given no options at all, and announced in a polite live region on open. Very short (2 words); neutral tone, not error-y."
	},
	"@astryx.sideNav.label": {
		defaultMessage: "Боковая навигация",
		description: "Screen-reader-only accessible name for the primary vertical sidebar nav (usually on the left)."
	},
	"@astryx.sideNav.resizeSidebar": {
		defaultMessage: "Изменить размер боковой панели",
		description: "Screen-reader-only label on the vertical drag handle at the right edge of the SideNav that lets the user resize the sidebar's width."
	},
	"@astryx.sideNav.heading.openMenu": {
		defaultMessage: "{heading}, Открыть меню",
		description: "Screen-reader-only label on the `⋯` overflow-menu button embedded in a SideNav section heading. Same string as `topNav.heading.openMenu` — translations may share."
	},
	"@astryx.tabList.label": {
		defaultMessage: "Вкладки",
		description: "Screen-reader-only fallback name for a horizontal tab bar. Plural noun; \"Tabs\" here = UI tab panels, not browser tabs or the Tab key."
	},
	"@astryx.table.label": {
		defaultMessage: "Таблица",
		description: "Fallback screen-reader-only accessible name for a data-table region when the consumer provides none. Noun (\"a table\"), not the verb \"to table\"."
	},
	"@astryx.table.noData": {
		defaultMessage: "Нет данных",
		description: "Fallback empty-state text in the table body when there are zero rows. Neutral tone (not error-y); consumers commonly override with something specific like \"No results\"."
	},
	"@astryx.table.filter.allPlaceholder": {
		defaultMessage: "Все",
		description: "Placeholder on a per-column filter dropdown when nothing is selected, meaning \"no filter — all rows match\". Determiner form (as in \"all values\"), not the pronoun."
	},
	"@astryx.table.filter.reset": {
		defaultMessage: "Сбросить",
		description: "Button label inside a table's filter panel/popover; clears pending filter values back to defaults. Imperative verb."
	},
	"@astryx.table.filter.apply": {
		defaultMessage: "Применить",
		description: "Primary button label inside a table's filter panel/popover; commits pending filter values. Imperative verb; pairs with `Reset`."
	},
	"@astryx.table.rowStatus.columnHeader": {
		defaultMessage: "Статус строки",
		description: "Screen-reader-only column header for the narrow status-indicator gutter a Table gains from useTableRowStatus. Sighted users see a blank gutter; assistive tech announces this as the column name."
	},
	"@astryx.table.selection.selectAllRows": {
		defaultMessage: "Выбрать все строки",
		description: "Aria label for the \"select all rows\" checkbox in a Table header."
	},
	"@astryx.table.selection.selectRow": {
		defaultMessage: "Выбрать строку",
		description: "Aria label for the \"select row\" checkbox on a Table row."
	},
	"@astryx.table.selection.selectRowNamed": {
		defaultMessage: "Выбрать {label}",
		description: "Aria label for a Table row's selection checkbox when a per-row label is available (via getRowLabel). `label` is the row's human-readable identity, e.g. \"Alice\"."
	},
	"@astryx.table.sort.ascending": {
		defaultMessage: "Сортировать по возрастанию",
		description: "Screen-reader-only label on a column header button that will sort the column ascending. Part of a set with `sort.descending` and `sort.clear` — keep parallel."
	},
	"@astryx.table.sort.descending": {
		defaultMessage: "Сортировать по убыванию",
		description: "Screen-reader-only label on a column header button that will sort the column descending. Part of a set with `sort.ascending` and `sort.clear`."
	},
	"@astryx.table.sort.clear": {
		defaultMessage: "Сбросить сортировку",
		description: "Screen-reader-only label on a column header button that will remove the current sort. \"Clear\" here means remove, not transparent. Part of the sort set."
	},
	"@astryx.toast.dismiss": {
		defaultMessage: "Закрыть уведомление",
		description: "Screen-reader-only label on the X button of a Toast (transient notification popup). Distinct from `banner.dismiss` (persistent banner)."
	},
	"@astryx.toast.viewport": {
		defaultMessage: "Уведомления",
		description: "Screen-reader-only accessible name for the invisible landmark region hosting the stack of Toast popups (usually pinned to a screen corner)."
	},
	"@astryx.tokenizer.clearAll": {
		defaultMessage: "Очистить все",
		description: "Label on the \"×\" button that removes every token/chip from a Tokenizer input. Imperative verb + determiner \"all\"; short."
	},
	"@astryx.topNav.heading.openMenu": {
		defaultMessage: "{hasHeading, select, true {{heading}, } other {}}Открыть меню",
		description: "Screen-reader-only label on the `⋯` overflow button in a TopNav section heading. Kept separate from `sideNav.heading.openMenu` so translations may diverge."
	},
	"@astryx.topNav.landmarkLabel": {
		defaultMessage: "Верхняя навигация",
		description: "Default accessible name (aria-label) for the <nav> landmark rendered by TopNav when no label is provided."
	},
	"@astryx.treeList.toggleChildren": {
		defaultMessage: "Развернуть или свернуть дочерние элементы",
		description: "\"Children\" = child nodes in the tree, not human children. Screen-reader-only label on the chevron next to a TreeList item that has children — toggles the sub-list."
	},
	"@astryx.typeahead.emptySearchResults": {
		defaultMessage: "Ничего не найдено",
		description: "Fallback empty-state message inside a Typeahead's suggestion popover when the current query has no matches. Neutral tone (not error-y)."
	},
	"@astryx.typeahead.loading": {
		defaultMessage: "Загрузка",
		description: "Screen-reader-only name for a spinner shown inside a Typeahead dropdown while suggestions are being fetched. Present-progressive form."
	},
	"@astryx.typeahead.searchResults": {
		defaultMessage: "Результаты поиска",
		description: "Screen-reader-only accessible name for the list of suggestions inside a Typeahead dropdown."
	},
	"@astryx.typeahead.clearSelection": {
		defaultMessage: "Очистить выбор",
		description: "\"Selection\" = the chosen value (not highlighted text). Screen-reader-only label on the X that clears the currently-selected value from a Typeahead."
	},
	"@astryx.breadcrumbs.label": {
		defaultMessage: "Хлебные крошки",
		description: "Screen-reader-only fallback name for the breadcrumb trail (e.g. `Home > Section > Page`). Singular in English per ARIA convention; plural is fine if natural in your locale."
	},
	"@astryx.chat.composer.placeholder": {
		defaultMessage: "Введите сообщение…",
		description: "Grey placeholder text inside the empty chat composer textarea. Imperative verb; trailing `…` is one character."
	},
	"@astryx.chat.composerDrawer.label": {
		defaultMessage: "Элементы",
		description: "Fallback aria label for the ChatComposerDrawer — a horizontal list of attachment/tool chips. Consumers usually override with \"Attachments\", \"Tools\", etc."
	},
	"@astryx.chat.composerInput.label": {
		defaultMessage: "Поле ввода сообщения",
		description: "Screen-reader-only accessible name for the chat composer textarea. Reorder freely if your language uses one word for \"message field\"."
	},
	"@astryx.chat.speechRecognition.noSpeechDetected": {
		defaultMessage: "Речь не обнаружена.",
		description: "Full-sentence error shown inline in the chat composer after voice input captured silence. Soft-error tone (not alarming); keep terminal period."
	},
	"@astryx.commandPalette.label": {
		defaultMessage: "Командная палитра",
		description: "Screen-reader-only fallback name for a keyboard-driven command menu (usually opened with Cmd/Ctrl-K). If unfamiliar, prefer a natural equivalent like \"quick actions\"."
	},
	"@astryx.commandPalette.input.placeholder": {
		defaultMessage: "Поиск…",
		description: "Grey placeholder inside the CommandPalette's search input. Imperative verb; trailing `…` is one character."
	},
	"@astryx.commandPalette.list.label": {
		defaultMessage: "Команды",
		description: "\"Command\" = an app action a user can invoke (metaphor from CLI), not a Unix command. Screen-reader-only name for the matching-commands list."
	},
	"@astryx.contextMenu.label": {
		defaultMessage: "Контекстное меню",
		description: "Screen-reader-only fallback name for the right-click / long-press popup menu. \"Context\" = context-specific to the activated element, not linguistic context."
	},
	"@astryx.dateInput.placeholder": {
		defaultMessage: "Выберите дату",
		description: "Grey placeholder inside an empty DateInput field. \"Date\" = calendar date, not romantic or fruit. Imperative verb."
	},
	"@astryx.dateInput.dialogLabel": {
		defaultMessage: "Выбор даты",
		description: "Screen-reader-only accessible name for the popover dialog opened from a DateInput's calendar toggle. Imperative verb + noun."
	},
	"@astryx.dateInput.closeCalendar": {
		defaultMessage: "Закрыть календарь",
		description: "Screen-reader-only label on the X inside the DateInput calendar popover (dismisses the popover). Distinct from `dateInput.toggleCalendarClose`, which labels the outer toggle."
	},
	"@astryx.dateInput.openCalendar": {
		defaultMessage: "Открыть календарь",
		description: "Aria label for the DateInput / DateRangeInput / DateTimeInput calendar toggle button when the popover is closed."
	},
	"@astryx.dateInput.toggleCalendarClose": {
		defaultMessage: "Закрыть календарь",
		description: "Aria label for the DateInput / DateRangeInput / DateTimeInput calendar toggle button when the popover is open. Distinct from closeCalendar (which labels the X inside the popover) so translators can differentiate the toggle vs the close-X UI."
	},
	"@astryx.dateInput.clear": {
		defaultMessage: "Очистить {label}",
		description: "Aria label for the clear-value button in DateInput / DateRangeInput / DateTimeInput. `{label}` is the field's own label so screen readers announce e.g. 'Clear Start date'."
	},
	"@astryx.dateInput.invalidDate": {
		defaultMessage: "Некорректная дата",
		description: "Screen-reader-only live-region alert in DateInput / DateTimeInput when the typed date cannot be parsed. The field silently reverts on blur, so this is the only rejection feedback a screen-reader user gets."
	},
	"@astryx.dateInput.resetPicking": {
		defaultMessage: "Сбросить",
		description: "Ghost button in the mobile date picker's header, at the trailing corner beside the month arrows. Removes the chosen date AND returns the calendar to the current month — it undoes the picking done so far and puts the picker back to how it opens, so prefer a word covering both, not one that only means emptying a field. Not cancel: the picker stays open afterwards and nothing is dismissed. Keep it short; it shares one line with the month title and two arrows."
	},
	"@astryx.dateInput.savePicking": {
		defaultMessage: "Сохранить",
		description: "Full-width primary button that closes the mobile date picker, on the calendar. The date is already committed by the tap that chose it, so this only dismisses — but it is worded as saving because that is how the action reads to someone finishing a form. Use the word your platform uses for accepting and closing a sheet."
	},
	"@astryx.dateInput.doneChoosingMonth": {
		defaultMessage: "Готово",
		description: "Full-width button under the month and year wheels in the mobile date picker. It does NOT close the picker — it returns to the calendar, having set the month. Word it as finishing this step, not as finishing the whole task; the calendar's own button is the one that closes."
	},
	"@astryx.dateInput.chooseMonthYear": {
		defaultMessage: "{monthYear}, выбрать месяц и год",
		description: "Accessible name for the mobile date picker's header button, which swaps the calendar for month and year wheels. {monthYear} is the currently shown month and year, already localized (e.g. \"March 2026\"). The whole label is one string so the separator and word order can change per locale."
	},
	"@astryx.dateInput.monthWheel": {
		defaultMessage: "Месяц",
		description: "Accessible name for the scrollable month column in the mobile date picker. Single word; a calendar month, not a duration."
	},
	"@astryx.dateInput.yearWheel": {
		defaultMessage: "Год",
		description: "Accessible name for the scrollable year column in the mobile date picker. Single word; a calendar year, not a duration."
	},
	"@astryx.dateTimeInput.timeHint12h": {
		defaultMessage: "например, 2:30 PM",
		description: "Placeholder hint shown in the DateTimeInput time field when focused and empty with 12-hour format. Gives an example of expected input format."
	},
	"@astryx.dateTimeInput.timeHint24h": {
		defaultMessage: "например, 14:30",
		description: "Placeholder hint shown in the DateTimeInput time field when focused and empty with 24-hour format. Gives an example of expected input format."
	},
	"@astryx.dateTimeInput.timeSuffix": {
		defaultMessage: "время: {label}",
		description: "Screen-reader-only accessible name for the time-of-day slot in a DateTimeInput. Example: `Start date time`; reorder freely (e.g. \"time of {label}\")."
	},
	"@astryx.dateTimeInput.timeOptionsLabel": {
		defaultMessage: "{label}: варианты",
		description: "Screen-reader-only accessible name for the list of preset times that drops down from a DateTimeInput's time slot. `{label}` is the accessible name of the time field itself, already ending in the word for time — example: `Meeting time options`. Plural: the list holds every selectable time."
	},
	"@astryx.dateRangeInput.placeholder": {
		defaultMessage: "Выберите диапазон дат",
		description: "Grey placeholder inside an empty DateRangeInput field. Represents picking a start–end date pair. Imperative verb."
	},
	"@astryx.dateRangeInput.dialogLabel": {
		defaultMessage: "Выбор диапазона дат",
		description: "Screen-reader-only accessible name for the popover dialog opened from a DateRangeInput. Imperative verb + noun phrase."
	},
	"@astryx.dateTimeInput.placeholder": {
		defaultMessage: "Выберите дату",
		description: "Grey placeholder inside an empty DateTimeInput field. Note: the English says only \"date\" though the field is date+time — do not add \"and time\" unless natural."
	},
	"@astryx.dateTimeInput.dialogLabel": {
		defaultMessage: "Выбор даты и времени",
		description: "Screen-reader-only accessible name for the DateTimeInput picker dialog. On desktop this labels the date calendar popover inside the date+time field; on touch devices it labels the full Date/Time bottom sheet."
	},
	"@astryx.dateTimeInput.pickerMode": {
		defaultMessage: "Раздел даты и времени",
		description: "Screen-reader-only label for the segmented Date/Time switch at the top of the mobile DateTimeInput bottom sheet."
	},
	"@astryx.dateTimeInput.dateTab": {
		defaultMessage: "Дата",
		description: "Visible label for the Date segment in the mobile DateTimeInput bottom sheet."
	},
	"@astryx.dateTimeInput.timeTab": {
		defaultMessage: "Время",
		description: "Visible label for the Time segment in the mobile DateTimeInput bottom sheet."
	},
	"@astryx.dateTimeInput.openTimePicker": {
		defaultMessage: "Открыть {label}",
		description: "Aria label for the clock button in the mobile DateTimeInput closed time segment. `{label}` is the accessible name of the time input, for example `Meeting time`."
	},
	"@astryx.dateTimeInput.saveDatePicking": {
		defaultMessage: "Сохранить дату",
		description: "Primary button at the bottom of the Date panel in the mobile DateTimeInput bottom sheet. It does not close the sheet; it accepts the date step and moves to the Time panel. Use sentence case in English and title case only when appropriate for the locale."
	},
	"@astryx.dateTimeInput.hourWheel": {
		defaultMessage: "Час",
		description: "Accessible name for the hour wheel in the mobile DateTimeInput bottom sheet."
	},
	"@astryx.dateTimeInput.minuteWheel": {
		defaultMessage: "Минута",
		description: "Accessible name for the minute wheel in the mobile DateTimeInput bottom sheet."
	},
	"@astryx.dateTimeInput.secondWheel": {
		defaultMessage: "Секунда",
		description: "Accessible name for the optional seconds wheel in the mobile DateTimeInput bottom sheet."
	},
	"@astryx.dateTimeInput.meridiemWheel": {
		defaultMessage: "AM/PM",
		description: "Accessible name for the AM/PM wheel in the mobile DateTimeInput bottom sheet when using 12-hour time."
	},
	"@astryx.dateTimeInput.meridiemAM": {
		defaultMessage: "AM",
		description: "Label for the morning half of the AM/PM wheel in the mobile DateTimeInput bottom sheet. Use the locale's concise ante-meridiem marker."
	},
	"@astryx.dateTimeInput.meridiemPM": {
		defaultMessage: "PM",
		description: "Label for the afternoon/evening half of the AM/PM wheel in the mobile DateTimeInput bottom sheet. Use the locale's concise post-meridiem marker."
	},
	"@astryx.link.newTab": {
		defaultMessage: "(откроется в новой вкладке)",
		description: "Visually-hidden (screen-reader-only) suffix appended to a Link's accessible name when it opens in a new tab. Example: `Documentation (opens in new tab)`."
	},
	"@astryx.mobileNav.toggle.open": {
		defaultMessage: "Открыть навигацию",
		description: "Screen-reader-only label on the hamburger button that opens the MobileNav overlay (rendered when the overlay is closed). Pairs with `mobileNav.closeNavigation`."
	},
	"@astryx.moreMenu.label": {
		defaultMessage: "Дополнительные параметры",
		description: "Screen-reader-only name for the small `⋯` (three-dots) overflow button that opens a menu of additional actions. Very short — sits on a tiny icon button."
	},
	"@astryx.multiSelector.selectPlaceholder": {
		defaultMessage: "Выберите…",
		description: "Placeholder on an empty MultiSelector trigger button. Same English as `selector.placeholder` but a separate key — plural phrasing like \"Choose items…\" is fine."
	},
	"@astryx.outline.label": {
		defaultMessage: "Оглавление",
		description: "Screen-reader-only fallback name for a page's outline / table-of-contents sidebar (list of in-page headings). Rendered as `aria-label` on a `<nav>` landmark."
	},
	"@astryx.powersearch.label": {
		defaultMessage: "Поиск",
		description: "Screen-reader-only accessible name for the PowerSearch input (a filter-builder). The visible placeholder is separate; noun form often reads better than the verb."
	},
	"@astryx.powersearch.placeholder": {
		defaultMessage: "Поиск…",
		description: "Grey placeholder text inside the empty PowerSearch input. Imperative verb; trailing `…` is one character."
	},
	"@astryx.resizable.collapsed": {
		defaultMessage: "Свёрнуто",
		description: "aria-valuetext for the Resizable drag handle (role=separator) while its panel is collapsed to zero size. Replaces the numeric value announcement, since the numeric value is clamped to the minimum while collapsed. Adjective describing the panel state, not a verb/command."
	},
	"@astryx.resizable.handle.label": {
		defaultMessage: "Маркер изменения размера",
		description: "Screen-reader-only accessible name for the small draggable divider between two Resizable panels (users drag it to change the split ratio)."
	},
	"@astryx.selector.placeholder": {
		defaultMessage: "Выберите…",
		description: "Placeholder text on an empty Selector trigger button (a dropdown). Imperative verb; trailing `…` is one character. Very short — appears on the button face."
	},
	"@astryx.sideNav.heading.dialogLabel": {
		defaultMessage: "Меню навигации",
		description: "Screen-reader-only accessible name for the dropdown dialog opened from a SideNavHeading's overflow menu."
	},
	"@astryx.table.pagination.label": {
		defaultMessage: "Постраничная навигация таблицы",
		description: "Screen-reader-only accessible name for a table's pagination `<nav>` (rendered below and/or above the table per the plugin's position config). Kept separate from `@astryx.pagination.label` so translations may diverge. When position='both', this string is interpolated as the {label} value into `@astryx.table.pagination.labelAbove`/`labelBelow` — keep it compatible with those suffix templates."
	},
	"@astryx.table.pagination.labelAbove": {
		defaultMessage: "{label} (сверху)",
		description: "Accessible name for the pagination `<nav>` rendered above the table when position='both' renders two navs. `label` is the resolved base label (default \"Table pagination\" or consumer-supplied); the suffix keeps the two same-type landmarks distinguishable."
	},
	"@astryx.table.pagination.labelBelow": {
		defaultMessage: "{label} (снизу)",
		description: "Accessible name for the pagination `<nav>` rendered below the table when position='both' renders two navs. `label` is the resolved base label (default \"Table pagination\" or consumer-supplied); the suffix keeps the two same-type landmarks distinguishable."
	},
	"@astryx.timeInput.placeholder": {
		defaultMessage: "Выберите время",
		description: "\"Time\" = clock time (HH:MM), not duration or era. Grey placeholder inside an empty TimeInput field; imperative verb."
	},
	"@astryx.timeInput.invalidTime": {
		defaultMessage: "Некорректное время",
		description: "Screen-reader-only live-region alert in TimeInput / DateTimeInput when the typed time cannot be parsed. \"Time\" = clock time (HH:MM). The field silently reverts on blur, so this is the only rejection feedback a screen-reader user gets."
	},
	"@astryx.timeInput.openPicker": {
		defaultMessage: "Открыть {label}",
		description: "Aria label for the clock button that opens TimeInput's browser/OS time picker. `{label}` is the field label, for example `Start time`."
	},
	"@astryx.topNav.heading.dialogLabel": {
		defaultMessage: "Меню навигации",
		description: "Screen-reader-only accessible name for the dropdown dialog opened from a TopNavHeading's overflow menu. Kept separate from the SideNav sibling."
	},
	"@astryx.typeahead.searchPlaceholder": {
		defaultMessage: "Поиск…",
		description: "Placeholder inside an empty Typeahead input (a search field that suggests results as the user types). Imperative verb; trailing `…` is one character."
	},
	"@astryx.banner.collapse": {
		defaultMessage: "Свернуть",
		description: "\"Collapse\" = fold up, not crumble. Aria label AND tooltip on the Banner expand/collapse toggle when currently expanded. Pairs with `banner.expand`."
	},
	"@astryx.banner.expand": {
		defaultMessage: "Развернуть",
		description: "\"Expand\" = reveal more, not grow physically. Aria label AND tooltip on the same toggle when currently collapsed. Pairs with `banner.collapse`."
	},
	"@astryx.button.loading": {
		defaultMessage: "Загрузка",
		description: "Screen-reader-only live-region announcement while a Button is in its loading state (spinner shown, action in flight). Progressive sense (\"work in progress\"), not a noun. Kept separate from `typeahead.loading` — translations may diverge."
	},
	"@astryx.spinner.loading": {
		defaultMessage: "Загрузка",
		description: "Screen-reader-only default name for a standalone Spinner's role=\"status\" element, used when the consumer supplies neither `aria-label` nor a visible string label. Present-progressive form. Kept separate from `button.loading` and `typeahead.loading` — translations may diverge."
	},
	"@astryx.chatComposerDrawer.expand": {
		defaultMessage: "Развернуть {label}",
		description: "Screen-reader-only label on the ChatComposerDrawer toggle when the drawer is collapsed. `{label}` is the drawer's visible name — example: `Expand Attachments`. Pairs with `collapse`."
	},
	"@astryx.chatComposerDrawer.collapse": {
		defaultMessage: "Свернуть {label}",
		description: "Screen-reader-only label on the ChatComposerDrawer toggle when the drawer is expanded. Example: `Collapse Attachments`. Pairs with `expand`."
	},
	"@astryx.chatDictationButton.startDictation": {
		defaultMessage: "Начать диктовку",
		description: "Accessible label for the microphone button when idle (not listening)."
	},
	"@astryx.chatDictationButton.stopDictation": {
		defaultMessage: "Остановить диктовку",
		description: "Accessible label for the microphone button when actively listening."
	},
	"@astryx.chatLayout.newMessages": {
		defaultMessage: "Новые сообщения",
		description: "Text on a floating pill at the bottom of a chat viewport when unseen messages arrive below the fold; clicking scrolls to bottom. Keep short — narrow pill."
	},
	"@astryx.chatLayoutScrollButton.scrollToBottom": {
		defaultMessage: "Прокрутить вниз",
		description: "Visible tooltip AND screen-reader label for a small down-arrow button that scrolls the chat viewport to its latest message."
	},
	"@astryx.chatMessage.messageFrom": {
		defaultMessage: "Сообщение от {sender}",
		description: "Screen-reader-only accessible name for a chat message when the sender name isn't visible. Example: `Message from Sarah`, `Message from Bot` — reorder freely."
	},
	"@astryx.chatSendButton.stop": {
		defaultMessage: "Стоп",
		description: "Button label that replaces `Send` on the chat send button while an AI response is streaming; clicking aborts generation. Short — appears on a small button."
	},
	"@astryx.chatSendButton.send": {
		defaultMessage: "Отправить",
		description: "Primary button label on the chat submit button (paperplane icon). Imperative verb; pairs with `Stop`. Very short."
	},
	"@astryx.chatToolCalls.error": {
		defaultMessage: "Ошибка: {message}",
		description: "Screen-reader text for a tool call that failed. {message} is the error detail."
	},
	"@astryx.chatToolCalls.status.pending": {
		defaultMessage: "Ожидание",
		description: "Screen-reader-only status label for a tool call that is waiting to begin."
	},
	"@astryx.chatToolCalls.status.running": {
		defaultMessage: "Выполняется",
		description: "Screen-reader-only status label for a tool call that is currently running."
	},
	"@astryx.chatToolCalls.status.complete": {
		defaultMessage: "Завершено",
		description: "Screen-reader-only status label for a tool call that completed successfully."
	},
	"@astryx.chatToolCalls.status.error": {
		defaultMessage: "Ошибка",
		description: "Screen-reader-only status label for a failed tool call when no error detail is supplied."
	},
	"@astryx.chatToolCalls.groupLabel": {
		defaultMessage: "{count} вызовов инструментов",
		description: "Summary label shown in the group header when multiple tool calls are expanded. {count} is the number of calls."
	},
	"@astryx.chatTriggerMenu.suggestions": {
		defaultMessage: "Предложения",
		description: "Screen-reader-only fallback label for the popover listbox opened by a trigger character (`@`, `/`) in the chat composer when the trigger provides no specific label."
	},
	"@astryx.citation.label": {
		defaultMessage: "Источник {number}: {title}",
		description: "Screen-reader-only accessible name for a Citation chip (a small numbered link to a source). Example: `Citation 1: OpenAI research paper`. Reorder freely."
	},
	"@astryx.codeBlock.copied": {
		defaultMessage: "Скопировано",
		description: "Screen-reader-only label on the CodeBlock copy button for ~2s after a successful copy. Past-participle (\"has been copied\"); pairs with `codeBlock.copyCode`."
	},
	"@astryx.codeBlock.copyCode": {
		defaultMessage: "Копировать код",
		description: "\"Code\" = source code. Aria label AND tooltip on the CodeBlock copy button in its default state. Pairs with `codeBlock.copied` (post-click state)."
	},
	"@astryx.codeBlock.code": {
		defaultMessage: "Код",
		description: "Screen-reader-only fallback name for a code-snippet scroll container when the code's language is unknown. \"Code\" = source code, not secret code or code of conduct."
	},
	"@astryx.field.optional": {
		defaultMessage: "Необязательно",
		description: "Visible indicator shown next to a form field's label when the field is optional (isOptional). Mutually exclusive with the required indicator. Very short — appears inline after the label text."
	},
	"@astryx.field.required": {
		defaultMessage: "Обязательно",
		description: "Visible indicator shown next to a form field's label when the field must be filled in (isRequired). Mutually exclusive with the optional indicator. Very short — appears inline after the label text."
	},
	"@astryx.fileInput.clearLabel": {
		defaultMessage: "Очистить {label}",
		description: "Screen-reader-only label on the X that removes the selected file from a FileInput. Example: `Clear Attachment`, `Clear Résumé`."
	},
	"@astryx.fileInput.dropHint": {
		defaultMessage: "Перетащите файлы сюда",
		description: "Text shown in the dropzone area when a user is dragging files over the FileInput."
	},
	"@astryx.fileInput.errorInvalidType": {
		defaultMessage: "Тип файла «{fileName}» не поддерживается",
		description: "Validation error shown when a selected file does not match the accepted types."
	},
	"@astryx.fileInput.errorMaxFiles": {
		defaultMessage: "Можно выбрать не более {maxFiles} файлов",
		description: "Validation error shown when the number of selected files exceeds the maximum."
	},
	"@astryx.fileInput.errorMaxSize": {
		defaultMessage: "Размер файла «{fileName}» превышает ограничение {maxSize}",
		description: "Validation error shown when a selected file exceeds the maximum size. {maxSize} is a formatted size string like \"2.0 MB\"."
	},
	"@astryx.fileInput.fileSelected": {
		defaultMessage: "Выбран 1 файл: {fileName}",
		description: "Live-region announcement when a single file is successfully selected."
	},
	"@astryx.fileInput.filesSelected": {
		defaultMessage: "Выбрано файлов: {count}",
		description: "Live-region announcement when multiple files are successfully selected."
	},
	"@astryx.fileInput.placeholder": {
		defaultMessage: "Выберите файл",
		description: "Default placeholder text shown when no file is selected in a single-file FileInput."
	},
	"@astryx.fileInput.placeholderMultiple": {
		defaultMessage: "Выберите файлы",
		description: "Default placeholder text shown when no files are selected in a multi-file FileInput."
	},
	"@astryx.fileInput.required": {
		defaultMessage: "Обязательно",
		description: "Screen-reader-only description on the FileInput trigger indicating the field must be filled in. Mirrors the visible `Required` indicator next to the field label; conveyed via description because aria-required is not supported on role=\"button\"."
	},
	"@astryx.fileInput.triggerWithFiles": {
		defaultMessage: "{label}, {fileNames}",
		description: "Accessible name for a FileInput trigger that has files attached, composing the field label with the selected filenames. Example: `Attachments, report.pdf, notes.txt`."
	},
	"@astryx.keyboardHint.toNavigate": {
		defaultMessage: "для навигации",
		description: "Trailing text in the keyboard-hint badge, shown after arrow-key icons — reads as `← → to navigate`. Lowercase sentence fragment completing the visual phrase; the badge is aria-hidden, so this is for sighted users only."
	},
	"@astryx.lightbox.mediaViewer": {
		defaultMessage: "Просмотр медиа",
		description: "Screen-reader-only fallback name for the Lightbox dialog when the current media item has no alt text. Should rarely render — consumers should provide alt."
	},
	"@astryx.lightbox.zoom": {
		defaultMessage: "Масштаб",
		description: "Screen-reader-only label on the Lightbox image acting as a zoom toggle button (aria-pressed reflects zoomed state). Verb (\"to zoom\"), very short."
	},
	"@astryx.lightbox.zoomedIn": {
		defaultMessage: "Увеличено, используйте стрелки для перемещения",
		description: "Polite screen-reader announcement after zooming into a Lightbox image, including a hint that arrow keys pan while zoomed. Pairs with `lightbox.zoomedOut`."
	},
	"@astryx.lightbox.zoomedOut": {
		defaultMessage: "Уменьшено",
		description: "Polite screen-reader announcement after zooming back out of a Lightbox image. Pairs with `lightbox.zoomedIn`."
	},
	"@astryx.metadataList.showMore": {
		defaultMessage: "Показать больше",
		description: "Button label under a MetadataList that reveals items hidden beyond the configured maximum. Toggles with `metadataList.showLess` — keep the pair parallel in your language."
	},
	"@astryx.metadataList.showLess": {
		defaultMessage: "Показать меньше",
		description: "Button label under a MetadataList that re-hides the extra items revealed by `metadataList.showMore`. Keep the pair parallel."
	},
	"@astryx.mobileNav.navigation": {
		defaultMessage: "Навигация",
		description: "Screen-reader-only fallback name for the MobileNav overlay dialog when no explicit label was passed."
	},
	"@astryx.multiSelector.clearAll": {
		defaultMessage: "Очистить все {label}",
		description: "Screen-reader-only label on the X that clears every selected value from a MultiSelector. Example: `Clear all Countries`. `{label}` is typically already plural in English."
	},
	"@astryx.input.readOnly": {
		defaultMessage: "Только для чтения",
		description: "Screen-reader-only description appended to a read-only form control when the platform does not expose aria-readonly for that control's host element. Short state label, not an instruction."
	},
	"@astryx.input.statusButton.error": {
		defaultMessage: "Сведения об ошибке",
		description: "Accessible name for the focusable status icon button inside an input when statusVariant is 'tooltip' and the status type is error. Activating or focusing the button reveals the error message in a tooltip. Keep it short — it labels an icon-only button."
	},
	"@astryx.input.statusButton.warning": {
		defaultMessage: "Сведения о предупреждении",
		description: "Accessible name for the focusable status icon button inside an input when statusVariant is 'tooltip' and the status type is warning. Activating or focusing the button reveals the warning message in a tooltip."
	},
	"@astryx.input.statusButton.success": {
		defaultMessage: "Сведения об успешном выполнении",
		description: "Accessible name for the focusable status icon button inside an input when statusVariant is 'tooltip' and the status type is success. Activating or focusing the button reveals the success message in a tooltip."
	},
	"@astryx.numberInput.clearLabel": {
		defaultMessage: "Очистить {label}",
		description: "Screen-reader-only label on the X that clears the value from a NumberInput. Example: `Clear Age`, `Clear Quantity`."
	},
	"@astryx.numberInput.decrementLabel": {
		defaultMessage: "Уменьшить {label}",
		description: "Accessible label for the NumberInput button that decreases the value by one configured step. Example: `Decrement Quantity`."
	},
	"@astryx.numberInput.incrementLabel": {
		defaultMessage: "Увеличить {label}",
		description: "Accessible label for the NumberInput button that increases the value by one configured step. Example: `Increment Quantity`."
	},
	"@astryx.selector.clearLabel": {
		defaultMessage: "Очистить {label}",
		description: "Screen-reader-only label on the X that clears the selected value from a Selector. `{label}` is the selector's visible label — example: `Clear Country`."
	},
	"@astryx.sideNavCollapseButton.expandSidebar": {
		defaultMessage: "Развернуть боковую панель",
		description: "Aria label AND tooltip on the SideNav collapse/expand toggle when the sidebar is currently collapsed (clicking expands it). Pairs with `collapseSidebar`."
	},
	"@astryx.sideNavCollapseButton.collapseSidebar": {
		defaultMessage: "Свернуть боковую панель",
		description: "Aria label AND tooltip on the same toggle when the sidebar is currently expanded (clicking collapses it). Pairs with `expandSidebar`."
	},
	"@astryx.sideNavItem.expand": {
		defaultMessage: "Развернуть {label}",
		description: "Screen-reader-only label on the chevron next to a SideNav item with children when the group is collapsed. Example: `Expand Settings`. Pairs with `sideNavItem.collapse`."
	},
	"@astryx.sideNavItem.collapse": {
		defaultMessage: "Свернуть {label}",
		description: "Screen-reader-only label on the same chevron when the group is expanded. Example: `Collapse Settings`. Pairs with `sideNavItem.expand`."
	},
	"@astryx.sideNavItem.submenuLabel": {
		defaultMessage: "Подменю: {label}",
		description: "Accessible name for the flyout dialog that opens from a collapsed (icon-only) SideNav item to show its sub-items. {label} is the parent item's label. Example: `Settings submenu`."
	},
	"@astryx.tableFiltering.filterByColumn": {
		defaultMessage: "Фильтровать {header}",
		description: "Triple-use string on per-column filter controls: visible label, placeholder, AND aria label. `{header}` is the column header — example: `Filter Name`. Keep short."
	},
	"@astryx.tableGroupedRows.expandGroup": {
		defaultMessage: "Развернуть группу {groupKey}",
		description: "Screen-reader-only label on the chevron next to a grouped table's group header when collapsed. Example: `Expand group Q1 2024`. Pairs with `collapseGroup`."
	},
	"@astryx.tableGroupedRows.collapseGroup": {
		defaultMessage: "Свернуть группу {groupKey}",
		description: "Screen-reader-only label on the same chevron when the group is expanded. Example: `Collapse group Q1 2024`. Pairs with `expandGroup`."
	},
	"@astryx.tableRowExpansion.collapseRow": {
		defaultMessage: "Свернуть строку",
		description: "Screen-reader-only label on the row-expand chevron when the row is currently expanded. Part of the four-way expand/collapse set."
	},
	"@astryx.tableRowExpansion.expandRow": {
		defaultMessage: "Развернуть строку",
		description: "Screen-reader-only label on the row-expand chevron when the row is currently collapsed. Part of a four-way set with `collapseRow`, `expandAllRows`, `collapseAllRows`."
	},
	"@astryx.tableRowExpansion.columnHeader": {
		defaultMessage: "Развёртывание строки",
		description: "Screen-reader-only header for the leading column that holds the per-row expand/collapse chevrons. The column shows no visible label."
	},
	"@astryx.tableRowExpansion.collapseAllRows": {
		defaultMessage: "Свернуть все строки",
		description: "Screen-reader-only label on the same header button when every row is expanded. Part of the four-way set."
	},
	"@astryx.tableRowExpansion.expandAllRows": {
		defaultMessage: "Развернуть все строки",
		description: "Screen-reader-only label on the header expand-all/collapse-all button when at least one row is collapsed (clicking expands every expandable row). Part of the four-way set."
	},
	"@astryx.stepper.label": {
		defaultMessage: "Ход выполнения",
		description: "Screen-reader-only fallback name for the Stepper's ordered list of steps, describing the sequence as a whole (e.g. `Progress`). Used as the aria-label when the consumer does not pass a `label`. Singular per ARIA convention."
	},
	"@astryx.stepper.previousStep": {
		defaultMessage: "Предыдущий шаг",
		description: "Accessible name and tooltip for the button that moves a Stepper back one step. Only rendered when the stepper is narrow enough that step labels have collapsed, and only when the stepper is navigable at all."
	},
	"@astryx.stepper.nextStep": {
		defaultMessage: "Следующий шаг",
		description: "Accessible name and tooltip for the button that moves a Stepper forward one step. Counterpart to `stepper.previousStep`; keep the two parallel."
	},
	"@astryx.step.goToStep": {
		defaultMessage: "Перейти к шагу {stepNumber, number}: {label}",
		description: "Accessible name for a clickable step in the Stepper. {stepNumber} is the 1-based position, {label} is the step's visible label."
	},
	"@astryx.step.goToStepWithStatus": {
		defaultMessage: "Перейти к шагу {stepNumber, number}: {label}, {status}",
		description: "Accessible name for a clickable Stepper step that also carries a status. {status} is one of the translated `step.status.*` words (completed/warning/error). Keep the pattern parallel to `step.goToStep`."
	},
	"@astryx.step.optional": {
		defaultMessage: "Необязательно",
		description: "Visible indicator appended after a Stepper step's label when the step is optional (isOptional). Very short; appears inline after the label text."
	},
	"@astryx.step.status.completed": {
		defaultMessage: "завершено",
		description: "Screen-reader-only status word rendered next to a Stepper step label when the step is done (either progress-completed or status=success). Lowercase adjective; it is read mid-sentence after the step label."
	},
	"@astryx.step.status.warning": {
		defaultMessage: "предупреждение",
		description: "Screen-reader-only status word rendered next to a Stepper step label when status=warning. Lowercase noun/adjective; read mid-sentence after the step label."
	},
	"@astryx.step.status.error": {
		defaultMessage: "ошибка",
		description: "Screen-reader-only status word rendered next to a Stepper step label when status=error. Lowercase noun; read mid-sentence after the step label."
	},
	"@astryx.tableTree.collapseRow": {
		defaultMessage: "Свернуть строку",
		description: "Aria label for the Table tree-data expander chevron when the row is currently expanded."
	},
	"@astryx.tableTree.expandRow": {
		defaultMessage: "Развернуть строку",
		description: "Aria label for the Table tree-data expander chevron when the row is currently collapsed."
	},
	"@astryx.tableTree.collapseAllRows": {
		defaultMessage: "Свернуть все строки",
		description: "Aria label for the Table tree-data header toggle when all rows are expanded and clicking it collapses them."
	},
	"@astryx.tableTree.expandAllRows": {
		defaultMessage: "Развернуть все строки",
		description: "Aria label for the Table tree-data header toggle when rows are collapsed and clicking it expands them."
	},
	"@astryx.textArea.charactersRemaining": {
		defaultMessage: "осталось {count, number} {count, plural, one {символ} few {символа} many {символов} other {символа}}",
		description: "Screen-reader-only announcement of how many characters the user can still type before hitting a TextArea's maxLength. Announced politely as the count nears the limit. `{count}` is the number remaining — example: `12 characters remaining`."
	},
	"@astryx.textArea.charactersOverLimit": {
		defaultMessage: "{count, number} {count, plural, one {символ} few {символа} many {символов} other {символа}} сверх лимита",
		description: "Screen-reader-only assertive announcement when the user has typed past a TextArea's maxLength. `{count}` is how many characters over — example: `3 characters over the limit`."
	},
	"@astryx.textInput.clearLabel": {
		defaultMessage: "Очистить {label}",
		description: "Screen-reader-only label on the X that clears the value from a TextInput. Example: `Clear Email`, `Clear Name`."
	},
	"@astryx.thumbnail.remove": {
		defaultMessage: "Удалить {accessibleName}",
		description: "Screen-reader-only label on the \"×\" on a Thumbnail (image preview chip). `{accessibleName}` is the thumbnail's name — example: `Remove profile.jpg`."
	},
	"@astryx.thumbnail.open": {
		defaultMessage: "Открыть {accessibleName}",
		description: "\"Open\" = launch/reveal (not \"unfold\" or the adjective). Screen-reader-only name on a clickable Thumbnail — example: `Open Sunset photo`."
	},
	"@astryx.thumbnail.fallbackName": {
		defaultMessage: "Миниатюра",
		description: "Generic screen-reader name for a Thumbnail (image preview) that has no `alt` or `label`. Last-resort fallback so the control is never nameless; prefer a real name via `alt` or `label`."
	},
	"@astryx.timeInput.clearLabel": {
		defaultMessage: "Очистить {label}",
		description: "Screen-reader-only label on the X that clears the value from a TimeInput. Example: `Clear Start time`."
	},
	"@astryx.timestamp.copyValue": {
		defaultMessage: "Копировать {value}",
		description: "Aria label on a Timestamp copyable-hover-card row's copy button, in its default state. `value` is the formatted instant that row shows (e.g. `Copy February 19, 2026 at 5:00:00 PM UTC`). Imperative verb. Pairs with `timestamp.copied` (post-click state)."
	},
	"@astryx.timestamp.copy": {
		defaultMessage: "Копировать",
		description: "Short label shown in the tooltip on a Timestamp copyable-hover-card row's copy button (hover/focus), in its default state. Imperative verb. Pairs with `timestamp.copied` (post-click state). The full `copyValue` string remains the button's aria-label for assistive tech."
	},
	"@astryx.timestamp.copied": {
		defaultMessage: "Скопировано",
		description: "Aria label on a Timestamp copy button for ~1.5s after a successful copy, and the text announced to a polite live region. Past-participle (\"has been copied\"); pairs with `timestamp.copyValue`."
	},
	"@astryx.timestamp.detailsLabel": {
		defaultMessage: "Сведения о метке времени",
		description: "Accessible name for the Timestamp copyable hover card popup, which lists the instant in the configured time zones/formats with a copy button per row."
	},
	"@astryx.token.remove": {
		defaultMessage: "Удалить {label}",
		description: "Screen-reader-only label on the \"×\" on an individual Token/chip. Example: `Remove John Smith`, `Remove Active`. Imperative verb."
	},
	"@astryx.commandPalette.footer.navigate": {
		defaultMessage: "Навигация",
		description: "Keyboard hint in the CommandPalette footer, paired with up/down arrow key icons. Tells users arrow keys move between items."
	},
	"@astryx.commandPalette.footer.select": {
		defaultMessage: "Выбрать",
		description: "Keyboard hint in the CommandPalette footer, paired with the Enter key icon. Tells users Enter activates the highlighted item."
	},
	"@astryx.commandPalette.footer.close": {
		defaultMessage: "Закрыть",
		description: "Keyboard hint in the CommandPalette footer, paired with the Escape key icon. Tells users Escape dismisses the palette."
	},
	"@astryx.multiSelector.selectionCleared": {
		defaultMessage: "Выбор очищен",
		description: "Polite screen-reader announcement after the last selected option in a MultiSelector is deselected. Live-region text, never shown on screen; past participle (\"has been cleared\")."
	},
	"@astryx.multiSelector.allSelected": {
		defaultMessage: "Выбрано всё",
		description: "Polite screen-reader announcement after every option in a MultiSelector becomes selected. Live-region text, never shown on screen; \"all\" is a determiner (as in \"all the options\")."
	},
	"@astryx.multiSelector.selectionCount": {
		defaultMessage: "Выбрано {count, number} из {total, number}",
		description: "Polite screen-reader announcement of how many MultiSelector options are selected out of the total, spoken after each toggle. Live-region text, never shown on screen; example: `3 of 12 selected`."
	},
	"@astryx.multiSelector.emptySearchResults": {
		defaultMessage: "Ничего не найдено",
		description: "Shown in a MultiSelector's dropdown panel when the search query matches no options, and announced in a polite live region at the same time. Short; neutral tone (not error-y)."
	},
	"@astryx.multiSelector.resultCount": {
		defaultMessage: "{count, number} {count, plural, one {результат} few {результата} many {результатов} other {результата}}",
		description: "Polite screen-reader announcement of how many MultiSelector options match the search query, spoken as the user types. Live-region text, never shown on screen; example: `1 result`, `12 results`."
	},
	"@astryx.selector.emptySearchResults": {
		defaultMessage: "Ничего не найдено",
		description: "Shown in a Selector's dropdown panel when the search query matches no options, and announced in a polite live region at the same time. Short; neutral tone (not error-y)."
	},
	"@astryx.selector.resultCount": {
		defaultMessage: "{count, number} {count, plural, one {результат} few {результата} many {результатов} other {результата}}",
		description: "Polite screen-reader announcement of how many Selector options match the search query, spoken as the user types. Live-region text, never shown on screen; example: `1 result`, `12 results`."
	},
	"@astryx.typeahead.resultCount": {
		defaultMessage: "{count, number} {count, plural, one {результат} few {результата} many {результатов} other {результата}}",
		description: "Polite screen-reader announcement of how many suggestions a Typeahead search returned. Live-region text, never shown on screen; example: `1 result`, `12 results`."
	},
	"@astryx.tokenizer.tokenAdded": {
		defaultMessage: "Добавлено: {label}",
		description: "Polite screen-reader announcement after a token is added to a Tokenizer, either picked from the suggestions or newly created. Live-region text, never shown on screen; `{label}` is the token's visible text."
	},
	"@astryx.tokenizer.tokenRemoved": {
		defaultMessage: "Удалено: {label}",
		description: "Polite screen-reader announcement after a token is removed from a Tokenizer, by its × button or by Backspace. Live-region text, never shown on screen; `{label}` is the token's visible text."
	},
	"@astryx.lightbox.imagePosition": {
		defaultMessage: "Изображение {index, number} из {total, number}",
		description: "Polite screen-reader announcement when a Lightbox moves to a media item that has no alt text. Live-region text, never shown on screen; `{index}` is 1-based, example: `Image 3 of 12`."
	},
	"@astryx.lightbox.mediaPosition": {
		defaultMessage: "{alt}, {index, number} из {total, number}",
		description: "Polite screen-reader announcement when a Lightbox moves to a media item that has alt text, composing that alt with the item's position. Live-region text, never shown on screen; example: `Sunset over the bay, 3 of 12`."
	},
	"@astryx.transferList.selectedLabel": {
		defaultMessage: "Выбранные",
		description: "Default heading above the right-hand panel of a lab TransferList, which holds the options the user has chosen. Consumers usually override this with a domain noun (e.g. \"Shown columns\")."
	},
	"@astryx.transferList.availableLabel": {
		defaultMessage: "Доступные",
		description: "Default heading above the left-hand panel of a lab TransferList, which holds the options not yet chosen. Consumers usually override this with a domain noun (e.g. \"Hidden columns\")."
	},
	"@astryx.transferList.ungroupedLabel": {
		defaultMessage: "Прочее",
		description: "Heading for the bucket of available options that have no `group` set, shown only when some options are grouped and some are not so the ungrouped ones still have a heading."
	},
	"@astryx.transferList.searchPlaceholder": {
		defaultMessage: "Поиск…",
		description: "Placeholder in the single search field that filters both panels of a lab TransferList. Same English as `selector.searchPlaceholder` but a separate key so it can be phrased for two lists."
	},
	"@astryx.transferList.searchLabel": {
		defaultMessage: "Поиск: {label}",
		description: "Screen-reader-only label on the search field of a lab TransferList, naming what is being searched. `{label}` is the component's own label (e.g. \"Search Table columns\")."
	},
	"@astryx.transferList.selectedEmpty": {
		defaultMessage: "Нет выбранных вариантов",
		description: "Message shown inside the selected panel of a lab TransferList when the user has chosen nothing yet."
	},
	"@astryx.transferList.availableEmpty": {
		defaultMessage: "Нет доступных вариантов",
		description: "Message shown inside the available panel of a lab TransferList when every option has already been moved to the selected panel."
	},
	"@astryx.transferList.noResults": {
		defaultMessage: "Ничего не найдено",
		description: "Message shown inside either panel of a lab TransferList when the search query matches nothing in that panel."
	},
	"@astryx.transferList.clear": {
		defaultMessage: "Очистить",
		description: "Label on the bulk action in a lab TransferList's selected-panel header that removes every option that is allowed to be removed. Locked options stay."
	},
	"@astryx.transferList.addAll": {
		defaultMessage: "Добавить все",
		description: "Label on the bulk action in a lab TransferList's available-panel header that moves every remaining option into the selected panel."
	},
	"@astryx.transferList.addOption": {
		defaultMessage: "Добавить {label}",
		description: "Accessible label on the per-row + button that moves one option into the selected panel of a lab TransferList. `{label}` is that option's visible text (e.g. \"Add Owner\")."
	},
	"@astryx.transferList.removeOption": {
		defaultMessage: "Удалить {label}",
		description: "Accessible label on the per-row × button that moves one option out of the selected panel of a lab TransferList. `{label}` is that option's visible text (e.g. \"Remove Name\")."
	},
	"@astryx.transferList.reorderOption": {
		defaultMessage: "Изменить порядок: {label}",
		description: "Accessible label on the per-row drag handle that reorders one option within the selected panel of a lab TransferList. `{label}` is that option's visible text (e.g. \"Reorder Name\")."
	},
	"@astryx.transferList.transferDisabled": {
		defaultMessage: "{label} нельзя переместить",
		description: "Default tooltip explaining why a locked option in a lab TransferList cannot be transferred between panels. `{label}` is the option's visible text. Consumers may override per option."
	},
	"@astryx.transferList.reorderDisabled": {
		defaultMessage: "Нельзя изменить порядок: {label}",
		description: "Default tooltip explaining why a locked option in a lab TransferList cannot be moved within the selected panel. `{label}` is the option's visible text. Consumers may override per option."
	},
	"@astryx.transferList.reorderInstructions": {
		defaultMessage: "Нажмите Space или Enter, чтобы захватить элемент. Используйте Arrow Up, Arrow Down, Home или End, чтобы переместить его. Нажмите Space или Enter, чтобы отпустить, или Escape, чтобы отменить.",
		description: "Screen-reader-only instructions describing the keyboard reorder contract, referenced by every drag handle in a lab TransferList. Never shown on screen. Name the actual keys your locale's users press."
	},
	"@astryx.transferList.announceAdded": {
		defaultMessage: "{label} добавлено. Выбрано {count, number} {count, plural, one {элемент} few {элемента} many {элементов} other {элемента}}.",
		description: "Polite screen-reader announcement after one option moves into the selected panel of a lab TransferList. Live-region text, never shown on screen; `{label}` is the option's visible text and `{count}` is the new selected total."
	},
	"@astryx.transferList.announceRemoved": {
		defaultMessage: "{label} удалено. Выбрано {count, number} {count, plural, one {элемент} few {элемента} many {элементов} other {элемента}}.",
		description: "Polite screen-reader announcement after one option moves out of the selected panel of a lab TransferList. Live-region text, never shown on screen; `{label}` is the option's visible text and `{count}` is the new selected total."
	},
	"@astryx.transferList.announceBulkAdded": {
		defaultMessage: "Добавлено {count, number} {count, plural, one {элемент} few {элемента} many {элементов} other {элемента}}.",
		description: "Polite screen-reader announcement after the Add all bulk action in a lab TransferList. Live-region text, never shown on screen; `{count}` is how many options moved."
	},
	"@astryx.transferList.announceBulkRemoved": {
		defaultMessage: "Удалено {count, number} {count, plural, one {элемент} few {элемента} many {элементов} other {элемента}}.",
		description: "Polite screen-reader announcement after the Clear bulk action in a lab TransferList. Live-region text, never shown on screen; `{count}` is how many options moved."
	},
	"@astryx.transferList.announceGrabbed": {
		defaultMessage: "Элемент «{label}» захвачен, позиция {position, number} из {total, number}. Используйте стрелки для перемещения, Space или Enter — чтобы отпустить, Escape — чтобы отменить.",
		description: "Polite screen-reader announcement when a lab TransferList row enters keyboard reorder mode. Live-region text, never shown on screen; `{position}` is 1-based within the selected panel."
	},
	"@astryx.transferList.announceMoveCancelled": {
		defaultMessage: "Перемещение «{label}» отменено.",
		description: "Polite screen-reader announcement when a lab TransferList reorder is abandoned with Escape or a cancelled pointer drag, restoring the original order. Live-region text, never shown on screen."
	},
	"@astryx.transferList.announceDropped": {
		defaultMessage: "Элемент «{label}» отпущен на позиции {position, number} из {total, number}.",
		description: "Polite screen-reader announcement when a lab TransferList reorder commits at a new position. Live-region text, never shown on screen; `{position}` is 1-based within the selected panel."
	},
	"@astryx.transferList.announceReturned": {
		defaultMessage: "Элемент «{label}» возвращён на позицию {position, number}.",
		description: "Polite screen-reader announcement when a lab TransferList pointer drag ends where it began, so the order did not change. Live-region text, never shown on screen; `{position}` is 1-based."
	},
	"@astryx.transferList.announceMovedToPosition": {
		defaultMessage: "{label}, позиция {position, number} из {total, number}.",
		description: "Polite screen-reader announcement after each arrow-key step of an in-progress lab TransferList reorder. Live-region text, never shown on screen; `{position}` is 1-based within the selected panel."
	},
	"@astryx.transferList.announceSearchResults": {
		defaultMessage: "Найдено {count, number} {count, plural, one {элемент} few {элемента} many {элементов} other {элемента}}.",
		description: "Polite screen-reader announcement of how many options a lab TransferList search matched across both panels. Live-region text, never shown on screen."
	},
	"@astryx.transferListSelector.apply": {
		defaultMessage: "Применить",
		description: "Label on the button that commits the staged draft of a lab TransferListSelector and closes it. Only rendered in staged commit mode."
	},
	"@astryx.transferListSelector.cancel": {
		defaultMessage: "Отмена",
		description: "Label on the button that discards the staged draft of a lab TransferListSelector and closes it. Only rendered in staged commit mode."
	},
	"@astryx.transferListSelector.triggerLabel": {
		defaultMessage: "Выбрано: {count, number}",
		description: "Default summary on the closed trigger of a lab TransferListSelector, stating how many options are currently chosen. Consumers usually override this with a domain phrase (e.g. \"7 columns\")."
	}
}, Xl, Zl = o((() => {
	yo(), Xl = _o("TooltipPresentInterestContext", 1, null), Xl.displayName = "TooltipPresentInterestContext";
}));
// node_modules/@astryxdesign/core/dist/utils/triggerFocus.js
function Ql(e) {
	return e.hasAttribute("tabindex") ? e.tabIndex >= 0 : [
		"A",
		"BUTTON",
		"INPUT",
		"SELECT",
		"TEXTAREA"
	].includes(e.tagName) ? !e.disabled : e.isContentEditable;
}
function $l(e, t) {
	return eu(e.target, e.currentTarget, t);
}
function eu(e, t, n) {
	return n === "always" || n !== "never" && t != null && (e === t || Ql(t));
}
function tu() {
	let e = !1;
	return {
		focusIn(t, n) {
			return e = $l(t, n), e;
		},
		focusOut(t, n) {
			return !e && !$l(t, n) ? !1 : (e = !1, !0);
		}
	};
}
var nu = o((() => {}));
// node_modules/@astryxdesign/core/dist/Layer/layerScopedContext.js
function ru(e, t, n) {
	let r = _o(e, t, n);
	return cu.has(r) || cu.set(r, (e) => /*#__PURE__*/ (0, W.jsx)(r, {
		value: n,
		children: e
	})), r;
}
function iu({ children: e }) {
	let [t] = (0, au.useState)(() => [...cu.values()]);
	return t.reduceRight((e, t) => t(e), e);
}
var au, W, ou, su, cu, lu = o((() => {
	au = /* @__PURE__ */ u(f(), 1), yo(), Mn(), W = Ro(), ou = On(Dn("layer-scoped-context-resets", 2), () => /* @__PURE__ */ new WeakMap(), (e) => e instanceof WeakMap), su = ou.get(au.createContext), su ?? (su = /* @__PURE__ */ new Map(), ou.set(au.createContext, su)), cu = su;
}));
// node_modules/@astryxdesign/core/dist/privateAttributes/layerRoot.stylex.js
function uu(e) {
	return e.hasAttribute(du);
}
var du, fu, pu = o((() => {
	du = "data-astryx-layer-root", fu = { [du]: "" };
}));
// node_modules/@astryxdesign/core/dist/Layer/layerClickBoundary.js
function mu(e) {
	e.isPropagationStopped = _u;
}
function hu(e = {}) {
	let t = {};
	for (let n of gu) {
		let r = e[n];
		t[n] = typeof r == "function" ? (e) => {
			r(e), mu(e);
		} : mu;
	}
	return {
		...t,
		...fu
	};
}
var gu, _u, vu = o((() => {
	pu(), gu = [
		"onClick",
		"onAuxClick",
		"onDoubleClick",
		"onContextMenu",
		"onMouseDown",
		"onMouseUp",
		"onMouseMove",
		"onMouseOver",
		"onMouseOut",
		"onPointerDown",
		"onPointerUp",
		"onPointerMove",
		"onPointerOver",
		"onPointerOut",
		"onPointerCancel",
		"onGotPointerCapture",
		"onLostPointerCapture",
		"onTouchStart",
		"onTouchMove",
		"onTouchEnd",
		"onTouchCancel"
	], _u = () => !0;
}));
// node_modules/@astryxdesign/core/dist/Layer/anchorName.js
function yu(e) {
	return (e.style.anchorName ?? "").split(",").map((e) => e.trim()).filter(Boolean);
}
function bu(e, t) {
	e.style.anchorName = t.join(", ");
}
function xu(e, t) {
	let n = yu(e);
	n.includes(t) || (n.push(t), bu(e, n));
}
function Su(e, t) {
	let n = yu(e);
	n.includes(t) && bu(e, n.filter((e) => e !== t));
}
var Cu = o((() => {}));
// node_modules/@astryxdesign/core/dist/utils/inputStream.js
function wu(e, t, n, { cancels: r = !1, first: i = !1 } = {}) {
	let a = ku.get(e);
	a ?? (a = /* @__PURE__ */ new Map(), ku.set(e, a));
	let o = a.get(t);
	o ?? (o = {
		subscribers: [],
		native: null
	}, a.set(t, o));
	let s = {
		listener: n,
		cancels: r,
		isFirst: i
	}, c = i ? o.subscribers.findIndex((e) => !e.isFirst) : -1;
	c === -1 ? o.subscribers.push(s) : o.subscribers.splice(c, 0, s), Tu(e, t, o);
	let l = !0;
	return () => {
		if (!l) return;
		l = !1;
		let n = ku.get(e)?.get(t);
		if (n == null) return;
		let r = n.subscribers.indexOf(s);
		r !== -1 && n.subscribers.splice(r, 1), Tu(e, t, n), n.subscribers.length === 0 && (ku.get(e)?.delete(t), (t === "pointerup" || t === "pointercancel") && Mu.delete(e));
	};
}
function Tu(e, t, n) {
	let r = n.subscribers.length === 0 ? null : n.subscribers.some((e) => e.cancels), i = n.native;
	if (i != null && i.cancels === r || (i != null && (e.removeEventListener(t, i.listener, { capture: !0 }), n.native = null), r == null)) return;
	let a = (t) => Eu(e, n, t);
	e.addEventListener(t, a, {
		capture: !0,
		passive: !r
	}), n.native = {
		listener: a,
		cancels: r
	};
}
function Eu(e, t, n) {
	let { pointerType: r, clientX: i, clientY: a } = n;
	typeof r == "string" && r !== "" && Au.set(e, r), r === "mouse" && typeof i == "number" && typeof a == "number" && ju.set(e, {
		x: i,
		y: a
	}), (r === "touch" || r === "pen") && Du(e, n);
	for (let e of [...t.subscribers]) if (t.subscribers.includes(e)) try {
		if (e.listener(n) === !0 && e.isFirst) return;
	} catch (e) {
		Ou(e);
	}
}
function Du(e, t) {
	let { pointerId: n, clientX: r, clientY: i } = t;
	if (typeof n != "number") return;
	let a = Mu.get(e);
	t.type === "pointerup" || t.type === "pointercancel" ? a?.delete(n) : (t.type === "pointerdown" || t.type === "pointermove" && a?.has(n) === !0) && typeof r == "number" && typeof i == "number" && (a ?? (a = /* @__PURE__ */ new Map(), Mu.set(e, a)), a.set(n, {
		x: r,
		y: i
	}));
}
function Ou(e) {
	typeof globalThis.reportError == "function" ? globalThis.reportError(e) : queueMicrotask(() => {
		throw e;
	});
}
var ku, Au, ju, Mu, Nu = o((() => {
	Mn(), {streams: ku, lastPointerTypes: Au, lastMousePoints: ju, downPresses: Mu} = On(Dn("input-stream", 1), () => ({
		streams: /* @__PURE__ */ new WeakMap(),
		lastPointerTypes: /* @__PURE__ */ new WeakMap(),
		lastMousePoints: /* @__PURE__ */ new WeakMap(),
		downPresses: /* @__PURE__ */ new WeakMap()
	}));
}));
// node_modules/@astryxdesign/core/dist/Layer/gestureCounter.js
function Pu() {
	G.gesture += 1;
}
function Fu(e) {
	Pu(), G.pressPointerId = e.pointerId;
	let t = e.view ?? document.defaultView;
	if (G.unsubscribePress != null || t == null) return;
	let n = [
		wu(t, "pointerup", Iu, { first: !0 }),
		wu(t, "pointercancel", Iu, { first: !0 }),
		wu(t, "contextmenu", Lu, { first: !0 })
	];
	G.unsubscribePress = () => {
		for (let e of n) e();
	};
}
function Iu() {
	G.pressPointerId = null, G.unsubscribePress?.(), G.unsubscribePress = null;
}
function Lu() {
	G.contextMenuGesture = G.gesture;
}
function Ru() {
	G.clickedGesture = G.gesture;
}
function zu() {
	if (G.isListening || typeof document > "u") return;
	G.isListening = !0;
	let e = document.defaultView;
	e != null && wu(e, "pointerdown", Fu, { first: !0 }), document.addEventListener("keydown", Pu, !0), document.addEventListener("click", Ru, !0);
}
function Bu() {
	return zu(), G.gesture;
}
function Vu() {
	return zu(), G.clickedGesture === G.gesture;
}
function Hu(e, { releaseTarget: t = null, onRelease: n } = {}) {
	zu();
	let r = G.pressPointerId, i = e.ownerDocument.defaultView;
	if (r === null || i == null || G.claimedPress !== null && G.claimedPress.layer === e && G.claimedPress.pointerId === r && G.claimedPress.gesture === G.gesture) return;
	let a = {
		layer: e,
		pointerId: r,
		gesture: G.gesture
	};
	G.claimedPress = a;
	let o = (n) => {
		try {
			if (n !== null) {
				n.setPointerCapture(r);
				return;
			}
			for (let n of [e, t]) n?.hasPointerCapture(r) === !0 && n.releasePointerCapture(r);
		} catch {}
	};
	o(t ?? e);
	let s = null, c = () => {
		let t = [];
		try {
			t = [...e.querySelectorAll(":popover-open")];
		} catch {}
		return [e, ...t].map((e) => e.getBoundingClientRect());
	}, l = (e, t) => (s ??= c(), s.some((n) => e >= n.left && e < n.right && t >= n.top && t < n.bottom)), u = null, d = (e, n) => (u ??= t?.getBoundingClientRect() ?? null, u !== null && e >= u.left && e < u.right && n >= u.top && n < u.bottom), f = () => {
		s = null, u = null;
	}, p = (n) => {
		if (n.pointerId === r) {
			let { clientX: r, clientY: i } = n;
			l(r, i) ? o(null) : t !== null && d(r, i) ? o(t) : o(e);
		}
	}, m = [], h = () => {
		for (let e of m) e();
		m.length = 0, G.claimedPress === a && (G.claimedPress = null);
	}, g = (n) => {
		n.pointerId === r && n.target !== e && n.target !== t && h();
	}, _ = (e) => {
		e.pointerId === r && (h(), e.type === "pointerup" && n?.());
	}, v = (t) => {
		t.target === e && t.newState === "closed" ? (o(null), h()) : f();
	};
	e.addEventListener("toggle", v, !0), m.push(wu(i, "pointermove", p), wu(i, "gotpointercapture", g), wu(i, "pointerup", _), wu(i, "pointercancel", _), wu(i, "scroll", f), wu(i, "resize", f), () => e.removeEventListener("toggle", v, !0));
}
function Uu(e) {
	zu(), G.contextMenuGesture === G.gesture && Hu(e);
}
var G, Wu = o((() => {
	Nu(), Mn(), G = kn("layer/gesture-counter/state", 1, () => ({
		gesture: 0,
		clickedGesture: null,
		contextMenuGesture: null,
		pressPointerId: null,
		claimedPress: null,
		isListening: !1,
		unsubscribePress: null
	}));
}));
// node_modules/@astryxdesign/core/dist/privateAttributes/layerPortalBoundary.stylex.js
function Gu(e) {
	return e.getAttribute(Ku) === qu;
}
var Ku, qu, Ju = o((() => {
	Ku = "data-astryx-layer-portal-boundary", qu = "external";
}));
// node_modules/@astryxdesign/core/dist/Layer/layerHost.js
function Yu(e) {
	if (!e) return null;
	let t = null, n = !1, r = e;
	for (; r;) {
		let e = r.tagName.toLowerCase();
		if (e === "dialog") break;
		uu(r) && (n = !0), Xu.has(e) ? (t = r, n = !1) : t !== null && Gu(r) && !n && (t = r), r = r.parentElement;
	}
	return t?.parentElement ?? null;
}
var Xu, Zu = o((() => {
	Ju(), pu(), Xu = /* @__PURE__ */ new Set(/* @__PURE__ */ "p.h1.h2.h3.h4.h5.h6.dt.pre.legend.data.dfn.meter.output.progress.option.optgroup.table.thead.tbody.tfoot.tr.colgroup.ul.ol.menu.dl.select.datalist.picture.hgroup.ruby.rt.rp.a.button.label.summary.span.em.strong.b.i.u.s.small.mark.code.kbd.samp.var.sub.sup.abbr.cite.q.time.bdi.bdo.ins.del".split("."));
})), Qu, $u = o((() => {
	Qu = { reset: {
		kMv6JI: "x9ynric",
		kGuDYH: "xjm74w1",
		k63SB2: "xxovm9e",
		kLWn49: "xw6l6zx",
		kKX8nH: "x1j61x8r",
		k9WMMc: "x1yc453h",
		kJI5tL: "x7ssn7h",
		kTHuQy: "xzugeeo",
		kP9fke: "x6mezaz",
		kb6lSQ: "x1i21sxh",
		k4JVr9: "xp3md9m",
		kKMj4B: "x19pm5ym",
		khDVqt: "xeaf4i8",
		kTgw9: "x1lldw8n",
		kHjlTd: "x1h4wwuj",
		kE4Cay: "xxydokm",
		$$css: !0
	} };
})), K, ed = o((() => {
	K = { reset: {
		"--step-connector-gap": "x1qkaldv",
		"--_astryx-text-overflow-wrap": "x1c9qq8g",
		$$css: !0
	} };
})), q, J = o((() => {
	q = {
		gutterBlockStart: "calc(max(var(--spacing-4), env(safe-area-inset-top, 0px)) + var(--astryx-layer-inset-block-start, 0px))",
		gutterBlockEnd: "calc(max(var(--spacing-4), env(safe-area-inset-bottom, 0px)) + var(--astryx-layer-inset-block-end, 0px))",
		gutterInline: "calc(max(var(--spacing-4), env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px)) + max(var(--astryx-layer-inset-inline-start, 0px), var(--astryx-layer-inset-inline-end, 0px)))",
		gutterBlock: "calc(max(var(--spacing-4), env(safe-area-inset-top, 0px), env(safe-area-inset-bottom, 0px)) + max(var(--astryx-layer-inset-block-start, 0px), var(--astryx-layer-inset-block-end, 0px)))",
		gutterBlockFallback: "calc(var(--spacing-4) + max(var(--astryx-layer-inset-block-start, 0px), var(--astryx-layer-inset-block-end, 0px)))",
		gutterBlockStartFallback: "calc(var(--spacing-4) + var(--astryx-layer-inset-block-start, 0px))",
		gutterBlockEndFallback: "calc(var(--spacing-4) + var(--astryx-layer-inset-block-end, 0px))",
		gutterInlineFallback: "calc(var(--spacing-4) + max(var(--astryx-layer-inset-inline-start, 0px), var(--astryx-layer-inset-inline-end, 0px)))",
		maxInlineSize: "calc(100vi - calc(max(var(--spacing-4), env(safe-area-inset-left, 0px)) + var(--astryx-layer-inset-inline-start, 0px)) - calc(max(var(--spacing-4), env(safe-area-inset-right, 0px)) + var(--astryx-layer-inset-inline-end, 0px)))",
		maxInlineSizeFallback: "calc(100vw - var(--spacing-4) - var(--spacing-4) - var(--astryx-layer-inset-inline-start, 0px) - var(--astryx-layer-inset-inline-end, 0px))",
		maxBlockSize: "min(calc(100dvb - calc(max(var(--spacing-4), env(safe-area-inset-top, 0px)) + var(--astryx-layer-inset-block-start, 0px)) - calc(max(var(--spacing-4), env(safe-area-inset-bottom, 0px)) + var(--astryx-layer-inset-block-end, 0px))), var(--_layer-keyboard-max-block-size, 100dvb))",
		maxBlockSizeFallback: "min(calc(100vh - var(--spacing-4) - var(--spacing-4) - var(--astryx-layer-inset-block-start, 0px) - var(--astryx-layer-inset-block-end, 0px)), var(--_layer-keyboard-max-block-size, 100vh))"
	};
}));
// node_modules/@astryxdesign/core/dist/utils/nodeType.js
function Y(e) {
	return typeof e == "object" && !!e && typeof e.nodeType == "number";
}
function td(e) {
	return Y(e) && e.nodeType === 1;
}
function nd(e) {
	return Y(e) && e.nodeType === 9;
}
function rd(e) {
	return Y(e) && e.nodeType === 11 && "host" in e;
}
function id(e) {
	return td(e) && e.namespaceURI === "http://www.w3.org/1999/xhtml";
}
var ad = o((() => {}));
// node_modules/@astryxdesign/core/dist/utils/layoutViewport.js
function od(e) {
	let t = e.visualViewport, n = t?.width ?? 0;
	if (t == null || !(n > 0)) return e.innerHeight - sd(e);
	let r = t.scale;
	return (Math.abs(e.innerWidth - n) < Math.abs(e.innerWidth - n * r) ? e.innerHeight * r : e.innerHeight) - sd(e);
}
function sd(e) {
	let t = e.document.documentElement, n = e.innerHeight - t.clientHeight;
	return !(n > 0) || t.scrollWidth <= t.clientWidth ? 0 : Math.min(n, cd(e.document));
}
function cd(e) {
	let t = e.defaultView?.devicePixelRatio ?? 1, n = ud.get(e);
	if (n != null && n.devicePixelRatio === t) return n.thickness;
	let r = ld(e);
	return ud.set(e, {
		devicePixelRatio: t,
		thickness: r
	}), r;
}
function ld(e) {
	let t = e.createElement("div");
	t.style.position = "absolute", t.style.top = "-200px", t.style.width = "100px", t.style.height = "100px", t.style.overflow = "scroll", t.style.visibility = "hidden", (e.body ?? e.documentElement).append(t);
	let n = t.offsetHeight - t.clientHeight;
	return t.remove(), n;
}
var ud, dd = o((() => {
	ud = /* @__PURE__ */ new WeakMap();
}));
// node_modules/@astryxdesign/core/dist/utils/pressGesture.js
function fd(e, t, n) {
	return Math.hypot(t - e.originX, n - e.originY) > 10;
}
function pd(e, t, n, r) {
	return {
		gesture: {
			...e,
			phase: t
		},
		paint: n,
		timer: r
	};
}
function md(e, t) {
	if (t.kind === "down") return t.delayed === !1 ? {
		gesture: {
			originX: t.x,
			originY: t.y,
			phase: "pressed"
		},
		paint: "on",
		timer: null
	} : {
		gesture: {
			originX: t.x,
			originY: t.y,
			phase: "armed"
		},
		paint: "none",
		timer: "onset"
	};
	if (t.kind === "buttonDown") return {
		gesture: {
			originX: 0,
			originY: 0,
			phase: "buttonHeld"
		},
		paint: "on",
		timer: null
	};
	switch (e.phase) {
		case "armed": return t.kind === "move" ? fd(e, t.x, t.y) ? pd(e, "dead", "none", null) : {
			gesture: e,
			paint: "none",
			timer: null
		} : t.kind === "cancel" ? pd(e, "dead", "none", null) : t.kind === "onset" ? pd(e, "pressed", "on", null) : t.kind === "up" ? pd(e, "flash", "on", "flash") : {
			gesture: e,
			paint: "none",
			timer: null
		};
		case "pressed": return t.kind === "move" && !fd(e, t.x, t.y) ? {
			gesture: e,
			paint: "on",
			timer: null
		} : t.kind === "move" || t.kind === "cancel" ? pd(e, "dead", "none", null) : t.kind === "up" ? pd(e, "fading", "fading", "fade") : {
			gesture: e,
			paint: "on",
			timer: null
		};
		case "buttonHeld": return t.kind === "up" ? pd(e, "fading", "fading", "fade") : t.kind === "cancel" ? pd(e, "dead", "none", null) : {
			gesture: e,
			paint: "on",
			timer: null
		};
		case "flash": return t.kind === "flashEnd" ? pd(e, "fading", "fading", "fade") : {
			gesture: e,
			paint: "on",
			timer: null
		};
		case "fading": return t.kind === "fadeEnd" ? {
			gesture: _d,
			paint: "none",
			timer: null
		} : {
			gesture: e,
			paint: "fading",
			timer: null
		};
		case "dead": return t.kind === "up" ? {
			gesture: _d,
			paint: "none",
			timer: null
		} : {
			gesture: e,
			paint: "none",
			timer: null
		};
		case "idle": return {
			gesture: _d,
			paint: "none",
			timer: null
		};
	}
}
function hd() {
	return _d;
}
var gd, _d, vd = o((() => {
	ke(), M(), gd = Number.parseFloat(Oe(te)["--duration-exit"]), _d = {
		originX: 0,
		originY: 0,
		phase: "idle"
	};
}));
// node_modules/@astryxdesign/core/dist/utils/flatTree.js
function yd(e) {
	return e.assignedSlot ?? (e.parentNode == null ? null : rd(e.parentNode) ? e.parentNode.host : e.parentNode);
}
function bd(e, t) {
	for (let n = t; n != null; n = yd(n)) if (n === e) return !0;
	return !1;
}
var xd = o((() => {
	ad();
}));
// node_modules/@astryxdesign/core/dist/keyboard/keyboardHeight.js
function Sd(e) {
	return e.visualViewport != null && e.self === e.top;
}
function Cd(e) {
	let t = e.visualViewport;
	if (t == null || !Sd(e)) return 0;
	let n = od(e) - t.height * (t.scale ?? 1);
	return n > 1 ? Math.round(n * 100) / 100 : 0;
}
function wd(e) {
	let t = Ld.get(e);
	return t ?? (t = {
		height: 0,
		listeners: /* @__PURE__ */ new Set(),
		focusListeners: /* @__PURE__ */ new Set(),
		detach: null,
		detachFocus: null
	}, Ld.set(e, t)), t;
}
function Td(e) {
	return "virtualKeyboard" in e.navigator;
}
function Ed(e, t, n) {
	return n > 1 && n < t - 1 && Td(e) && po(e, Nd);
}
function Dd(e, t) {
	let n = e.visualViewport;
	t.height = Cd(e);
	let r = null, i = 0, a = 0, o = (e, n) => {
		t.height = e;
		let r = {
			type: "viewport",
			height: e,
			timeStamp: n
		};
		for (let e of [...t.listeners]) e(r);
	}, s = (n) => {
		let s = Cd(e);
		if (Ed(e, t.height, s)) {
			if (r != null && Math.abs(s - i) < 1) return;
			let t = e.performance.now();
			r == null ? a = t + Fd : clearTimeout(r), i = s, r = setTimeout(() => {
				r = null, o(Cd(e), e.performance.now());
			}, Math.min(Pd, a - t));
		} else r != null && (clearTimeout(r), r = null), o(s, n.timeStamp);
	};
	n?.addEventListener("resize", s), n?.addEventListener("scroll", s);
	let c = wu(e, "resize", (e) => {
		Y(e.target) || s(e);
	});
	return () => {
		r != null && (clearTimeout(r), r = null), n?.removeEventListener("resize", s), n?.removeEventListener("scroll", s), c();
	};
}
function Od(e, t) {
	let n = (e) => {
		let n = {
			type: e.type === "focusin" ? "focusin" : "focusout",
			height: t.height,
			timeStamp: e.timeStamp,
			target: e.target,
			relatedTarget: e.relatedTarget
		};
		for (let e of [...t.focusListeners]) e(n);
	}, r = wu(e, "focusin", n), i = wu(e, "focusout", n);
	return () => {
		r(), i();
	};
}
function kd(e, t, { focus: n = !1 } = {}) {
	let r = wd(e);
	return r.listeners.add(t), r.detach ??= Dd(e, r), n && (r.focusListeners.add(t), r.detachFocus ??= Od(e, r)), () => {
		r.listeners.delete(t), n && (r.focusListeners.delete(t), r.focusListeners.size === 0 && r.detachFocus != null && (r.detachFocus(), r.detachFocus = null)), r.listeners.size === 0 && r.detach != null && (r.detach(), r.detach = null);
	};
}
function Ad(e) {
	let t = Ld.get(e);
	return t?.detach == null ? Cd(e) : t.height;
}
function jd(e) {
	if (!id(e) || e.getAttribute("inputmode") === "none") return !1;
	if (e.localName === "textarea") {
		let t = e;
		return !t.disabled && !t.readOnly;
	}
	if (e.localName === "input") {
		let t = e;
		return !t.disabled && !t.readOnly && !Id.has((t.getAttribute("type") ?? "text").toLowerCase());
	}
	return e.matches("[contenteditable]:not([contenteditable=\"false\"])");
}
function Md(e, t) {
	if (!td(e)) return null;
	let n = e.closest("input, textarea, [contenteditable]:not([contenteditable=\"false\"])");
	if (t.contains(n) && jd(n)) return n;
	let r = e.closest("label"), i = id(r) ? r.control : null;
	return t.contains(i) && jd(i) ? i : null;
}
var Nd, Pd, Fd, Id, Ld, Rd = o((() => {
	go(), Nu(), ad(), dd(), Mn(), Nd = "(prefers-reduced-motion: reduce)", Pd = 300, Fd = 1e3, Id = /* @__PURE__ */ new Set([
		"button",
		"checkbox",
		"color",
		"file",
		"hidden",
		"image",
		"radio",
		"range",
		"reset",
		"submit"
	]), Ld = An("keyboard/keyboard-height/stores", 1), An("keyboard/keyboard-height/focus-takeovers", 1), An("keyboard/keyboard-height/touch-start-watches", 1);
})), zd, Bd = o((() => {
	zd = {
		showMs: 267,
		showCurve: [
			.1,
			0,
			0,
			1
		],
		showReportLagMs: 25,
		hideMs: 167,
		hideCurve: [
			.3,
			.1,
			.2,
			.9
		],
		hideAfterBlurMs: 16,
		hideReportLagMs: 33
	};
}));
// node_modules/@astryxdesign/core/dist/motion/bezier.js
function Vd([e, t, n, r]) {
	let i = 3 * e, a = 3 * (n - e) - i, o = 1 - i - a, s = 3 * t, c = 3 * (r - t) - s, l = 1 - s - c, u = (e) => ((o * e + a) * e + i) * e, d = (e) => ((l * e + c) * e + s) * e, f = (e) => (3 * o * e + 2 * a) * e + i, p = (e) => {
		let t = e;
		for (let n = 0; n < 8; n++) {
			let n = u(t) - e;
			if (Math.abs(n) < 1e-7) return t;
			let r = f(t);
			if (Math.abs(r) < 1e-6) break;
			t -= n / r;
		}
		let n = 0, r = 1;
		t = e;
		for (let i = 0; i < 60; i++) {
			let i = u(t);
			if (Math.abs(i - e) < 1e-7) break;
			i < e ? n = t : r = t, t = (n + r) / 2;
		}
		return t;
	};
	return (e) => e <= 0 ? 0 : e >= 1 ? 1 : d(p(e));
}
var Hd = o((() => {}));
// node_modules/@astryxdesign/core/dist/keyboard/keyboardModel.js
function Ud(e = 0) {
	let t = {
		kind: "change",
		from: e,
		to: e,
		start: -Infinity,
		velocity: 0,
		animated: !1,
		predicted: !1,
		curve: null
	}, n = null, r = (e, t, n) => {
		let r = n.durationMs / 1e3, i = Vd(n.points), a = (n) => e + (t - e) * i(Math.min(1, Math.max(0, n / r)));
		return {
			value: a,
			velocity: (e) => {
				if (e >= r) return 0;
				let t = Math.max(0, e - .001), n = Math.min(r, e + .001);
				return (a(n) - a(t)) / (n - t);
			}
		};
	}, i = {
		durationMs: zd.showMs,
		points: zd.showCurve
	}, a = {
		durationMs: zd.hideMs,
		points: zd.hideCurve
	}, o = () => t.curve == null ? 0 : t.curve.durationMs, s = e, c = (e) => e < t.start ? t.from : n == null || e >= t.start + o() ? t.to : n.value((e - t.start) / 1e3), l = (e) => e <= t.start ? t.velocity : n == null || e >= t.start + o() ? 0 : n.velocity((e - t.start) / 1e3), u = (e, o, u, { animated: d = !0, predicted: f = !1 } = {}) => {
		let p = Math.max(u, t.start), m = c(p), h = d ? l(p) : 0, g = d ? o > m ? i : a : null;
		return t = {
			kind: e,
			from: m,
			to: o,
			start: p,
			velocity: h,
			animated: d,
			predicted: f,
			curve: g
		}, n = g != null && Math.abs(o - m) + Math.abs(h) > 0 ? r(m, o, g) : null, o > Wd && (s = o), t;
	}, d = () => (t.predicted && (t = {
		...t,
		predicted: !1
	}), null);
	return {
		get inset() {
			return t.to;
		},
		get transition() {
			return t;
		},
		presentation: c,
		velocity: l,
		report(e, n) {
			if (e == null) return null;
			let r = t.to;
			if (Math.abs(e - r) < Wd) return d();
			if (e <= Wd) return u("hide", 0, n - zd.hideReportLagMs);
			if (r <= Wd) {
				let t = s > e + Wd;
				return u("show", t ? s : e, n - zd.showReportLagMs, { predicted: t });
			}
			return u("change", e, n, { animated: !1 });
		},
		blurred(e) {
			return t.to <= Wd ? null : u("hide", 0, e + zd.hideAfterBlurMs, { predicted: !0 });
		},
		focused(e) {
			return t.kind !== "hide" || !t.predicted ? null : u("show", s, Math.max(e, t.start), { predicted: !0 });
		},
		verify(e, n) {
			return !t.predicted || e == null || n < t.start + o() ? null : Math.abs(e - t.to) < Wd ? d() : u(e > t.to ? "show" : "hide", e, n);
		}
	};
}
var Wd, Gd = o((() => {
	Bd(), Hd(), Wd = .5;
}));
// node_modules/@astryxdesign/core/dist/keyboard/keyboardLayoutGuide.js
function Kd(e) {
	return Td(e) ? "chromium" : null;
}
function qd(e) {
	let t = e instanceof Element ? e : null;
	return jd(t) || t instanceof HTMLSelectElement && !t.disabled;
}
function Jd(e) {
	let t = e;
	return t == null || t.nodeType !== 1 ? !1 : t.tagName === "SELECT" || t.tagName === "INPUT" && ef.has(t.type);
}
function Yd(e) {
	return e.tagName === "IFRAME" || e.tagName === "FRAME" || e.tagName === "OBJECT" || e.tagName === "EMBED" || e.shadowRoot != null || e.tagName.includes("-");
}
function Xd(e) {
	let t = tf.get(e);
	return t ?? (t = Zd(e), tf.set(e, t)), t;
}
function Zd(e) {
	let t = /* @__PURE__ */ new Set(), n = Kd(e), r = Ud(Ad(e)), i = null, a = null, o = (e) => qd(e) && !(n === "chromium" && Jd(e)), s = () => {
		let t = e.document.activeElement;
		return r.transition.kind === "hide" && r.transition.predicted && !o(t) && !(t != null && Yd(t));
	}, c = (e) => {
		if (e != null) {
			e.predicted && l(e);
			for (let n of [...t]) n(e);
		}
	}, l = (t) => {
		i != null && clearTimeout(i);
		let n = t.start + (t.curve?.durationMs ?? 0) + Qd;
		i = setTimeout(() => {
			i = null;
			let t = Ad(e);
			t != null && t > .5 && s() || c(r.verify(t, e.performance.now()));
		}, Math.max(0, n - e.performance.now()));
	}, u = () => {
		n = Kd(e), r = Ud(Ad(e));
		let t = -Infinity, a = null, l = (i, l) => {
			a != null && (clearTimeout(a), a = null);
			let u = t + $d;
			return n === "chromium" && i < .5 && r.inset >= .5 && l < u && o(e.document.activeElement) ? (a = setTimeout(() => {
				a = null, c(r.report(Ad(e), u));
			}, u - l), null) : i > .5 && s() ? null : r.report(i, l);
		}, u = kd(e, (e) => {
			e.type === "viewport" ? c(l(e.height, e.timeStamp)) : e.type === "focusin" ? o(e.target) && (t = e.timeStamp, c(r.focused(e.timeStamp))) : o(e.target) && !o(e.relatedTarget) && c(r.blurred(e.timeStamp));
		}, { focus: !0 });
		return () => {
			u(), a != null && (clearTimeout(a), a = null), i != null && (clearTimeout(i), i = null);
		};
	};
	return {
		get profile() {
			return n;
		},
		get inset() {
			return r.inset;
		},
		get transition() {
			return r.transition;
		},
		presentation(t = e.performance.now()) {
			return r.presentation(t);
		},
		subscribe(e) {
			return t.add(e), a ??= u(), () => {
				t.delete(e), t.size === 0 && a != null && (a(), a = null);
			};
		}
	};
}
var Qd, $d, ef, tf, nf = o((() => {
	Rd(), Gd(), Mn(), Qd = 150, $d = 150, ef = /* @__PURE__ */ new Set([
		"date",
		"datetime-local",
		"month",
		"time",
		"week"
	]), tf = An("keyboard/keyboard-layout-guide/guides", 1);
}));
// node_modules/@astryxdesign/core/dist/motion/roles.js
function rf(e, t) {
	let n = t.trim();
	if (n === "") return null;
	if (e === "spring") {
		let e = sf.exec(n);
		if (e == null) return null;
		let t = Number(e[1]), r = Number(e[2]);
		return t > 0 && r > -1 && r < 1 ? {
			duration: t,
			bounce: r
		} : null;
	}
	if (e === "duration") {
		let e = cf.exec(n);
		if (e == null) return null;
		let t = Number(e[1]) * (e[2] === "s" ? 1e3 : 1);
		return t >= 0 ? t : null;
	}
	let r = lf.exec(n);
	if (r == null) return null;
	let i = [
		r[1],
		r[2],
		r[3],
		r[4]
	].map(Number);
	return i[0] >= 0 && i[0] <= 1 && i[2] >= 0 && i[2] <= 1 ? i : null;
}
function af(e) {
	let t = e.trim();
	return uf[t] ?? rf("curve", t);
}
var of, sf, cf, lf, uf, df = o((() => {
	of = "(-?(?:\\d+\\.?\\d*|\\.\\d+)(?:e-?\\d+)?)", sf = RegExp(`^${of}s\\s+${of}$`), cf = RegExp(`^${of}(ms|s)$`), lf = RegExp(`^cubic-bezier\\(\\s*${of}\\s*,\\s*${of}\\s*,\\s*${of}\\s*,\\s*${of}\\s*\\)$`), uf = {
		linear: [
			0,
			0,
			1,
			1
		],
		ease: [
			.25,
			.1,
			.25,
			1
		],
		"ease-in": [
			.42,
			0,
			1,
			1
		],
		"ease-out": [
			0,
			0,
			.58,
			1
		],
		"ease-in-out": [
			.42,
			0,
			.58,
			1
		]
	};
})), ff, pf, mf, hf, gf, _f = o((() => {
	ff = {
		highlightInMs: 0,
		flashMs: 100,
		highlightOutMs: 200,
		highlightOutCurve: [
			0,
			0,
			.2,
			1
		],
		scrollBrakeMs: 150,
		buttonReleaseMs: 250
	}, pf = {
		durationMs: 200,
		curve: [
			.42,
			0,
			.58,
			1
		]
	}, {durationMs: mf, curve: hf} = pf, gf = {
		press: ff,
		curves: {
			viewChange: [
				.25,
				.1,
				.25,
				1
			],
			move: hf,
			exit: [
				.42,
				0,
				1,
				1
			],
			entrance: [
				0,
				0,
				.58,
				1
			]
		},
		navigationBarHideShowMs: 200,
		keyboardNotificationMs: 383.3,
		stateChangeMs: 250,
		reducedMotionCrossFadeMs: mf
	};
}));
// node_modules/@astryxdesign/core/dist/Layer/layerKeyboardClearance.js
function vf(e, t, n) {
	if (n <= 0) return null;
	let r = t - n - 10;
	return e.bottom <= r ? null : Math.max(0, r - e.top);
}
var yf, bf = o((() => {
	yf = "data-layer-anchored";
}));
// node_modules/@astryxdesign/core/dist/Layer/settledBox.js
function xf(e) {
	return Mf.some((t) => {
		let n = e.getPropertyValue(t);
		return n !== "" && n !== "none";
	});
}
function Sf(e) {
	return e !== "" && e !== "none";
}
function Cf(e, t) {
	return [
		e[0] * t[0] + e[2] * t[1],
		e[1] * t[0] + e[3] * t[1],
		e[0] * t[2] + e[2] * t[3],
		e[1] * t[2] + e[3] * t[3],
		e[0] * t[4] + e[2] * t[5] + e[4],
		e[1] * t[4] + e[3] * t[5] + e[5]
	];
}
function wf(e) {
	let t = e.getPropertyValue("translate"), n = e.getPropertyValue("rotate"), r = e.getPropertyValue("scale"), i = e.getPropertyValue("transform"), a = Nf;
	if (Sf(t)) {
		let [e = "0", n = "0", r] = t.split(" ");
		if (r != null || !t.split(" ").every((e) => e.endsWith("px"))) return null;
		a = Cf(a, [
			1,
			0,
			0,
			1,
			parseFloat(e),
			parseFloat(n)
		]);
	}
	if (Sf(n)) {
		if (!/^-?[\d.]+deg$/.test(n)) return null;
		let e = parseFloat(n) * Math.PI / 180, t = Math.cos(e), r = Math.sin(e);
		a = Cf(a, [
			t,
			r,
			-r,
			t,
			0,
			0
		]);
	}
	if (Sf(r)) {
		let [e = "1", t = e, n] = r.split(" ");
		if (n != null) return null;
		a = Cf(a, [
			parseFloat(e),
			0,
			0,
			parseFloat(t),
			0,
			0
		]);
	}
	if (Sf(i)) {
		let e = /^matrix\(([^)]*)\)$/.exec(i)?.[1].split(",").map((e) => parseFloat(e));
		if (e?.length !== 6 || e.some((e) => Number.isNaN(e))) return null;
		a = Cf(a, e);
	}
	return a;
}
function Tf([e, t, n, r]) {
	return t === 0 && n === 0 && e !== 0 && r !== 0;
}
function Ef(e) {
	return (e.currentCSSZoom ?? 1) === 1 && !(e.getAnimations?.() ?? []).some((e) => e.pending);
}
function Df(e) {
	let t = (t) => parseFloat(e.getPropertyValue(t)) || 0, n = e.getPropertyValue("box-sizing") !== "border-box", r = (e) => n ? e.reduce((e, n) => e + t(`padding-${n}`) + t(`border-${n}-width`), 0) : 0;
	return {
		width: t("width") + r(["left", "right"]),
		height: t("height") + r(["top", "bottom"])
	};
}
function Of(e, t, [n, , , r]) {
	let { width: i, height: a } = Df(t);
	if (!(i > 0) || !(a > 0)) return !1;
	let o = Math.abs(e.width - i * Math.abs(n)) + Math.abs(e.height - a * Math.abs(r)), s = Math.abs(e.width - i) + Math.abs(e.height - a);
	return o + If < s;
}
function kf(e) {
	let t = Math.round(e * Pf) / Pf;
	return Math.abs(t - e) < Ff ? t : e;
}
function Af(e, t, n, r) {
	let [i, a, o, s, c, l] = r, u = Tf(r), d = u ? e.width / Math.abs(i) : t.offsetWidth, f = u ? e.height / Math.abs(s) : t.offsetHeight;
	if (!u && d <= 0) return e;
	let [p = 0, m = 0] = n.getPropertyValue("transform-origin").split(" ").map((e) => parseFloat(e)), h = d / 2 - p, g = f / 2 - m, _ = i * h + o * g + c, v = a * h + s * g + l, y = e.left + e.width / 2 - _ - p, b = e.top + e.height / 2 - v - m;
	if (!u) return new DOMRect(y, b, d, f);
	let x = kf(y), S = kf(b);
	return new DOMRect(x, S, kf(y + d) - x, kf(b + f) - S);
}
function jf(e) {
	let t = e.ownerDocument.defaultView, n = t?.getComputedStyle(e);
	if (n == null || !xf(n)) return e.getBoundingClientRect();
	let r = wf(n);
	if (r != null && Tf(r) && Ef(e)) {
		let t = e.getBoundingClientRect();
		if (Of(t, n, r)) return Af(t, e, n, r);
	}
	let i = n.getPropertyValue("transition-property").split(",").map((e) => e.trim()), a = n.getPropertyValue("transition-duration").split(",").map(parseFloat);
	if (i.some((e, t) => (e === "all" || Mf.includes(e)) && (a[t % a.length] ?? 0) > 0)) {
		let t = e.getBoundingClientRect();
		return r == null ? t : Af(t, e, n, r);
	}
	let o = Mf.map((t) => [
		t,
		e.style.getPropertyValue(t),
		e.style.getPropertyPriority(t)
	]);
	for (let t of Mf) e.style.setProperty(t, "none", "important");
	let s = e.getBoundingClientRect(), c = t?.getComputedStyle(e), l = c != null && xf(c) ? wf(c) : null, u = c != null && l != null ? Af(s, e, c, l) : s;
	for (let [t, n, r] of o) n === "" ? e.style.removeProperty(t) : e.style.setProperty(t, n, r);
	return u;
}
var Mf, Nf, Pf, Ff, If, Lf = o((() => {
	Mf = [
		"transform",
		"translate",
		"scale",
		"rotate"
	], Nf = [
		1,
		0,
		0,
		1,
		0,
		0
	], Pf = 64, Ff = 1 / 2048, If = 1 / 32;
}));
// node_modules/@astryxdesign/core/dist/utils/browserClickWait.js
function Rf(e, { onClicked: t, onNoClick: n }) {
	let r = e.ownerDocument.defaultView;
	if (r == null) {
		let e = !1;
		return queueMicrotask(() => {
			e || n();
		}), () => {
			e = !0;
		};
	}
	let i = !1, a = null, o = null, s = null, c = () => {
		i = !0, s?.(), s = null, o != null && (r.clearTimeout(o), o = null);
	};
	return s = wu(r, "click", (n) => {
		!i && n.isTrusted && e.contains(n.target) && (c(), a = r.setTimeout(() => {
			a = null, t(n.defaultPrevented);
		}, 0));
	}), o = r.setTimeout(() => {
		i || (c(), n());
	}, 300), () => {
		c(), a != null && (r.clearTimeout(a), a = null);
	};
}
var zf = o((() => {
	Nu();
}));
// node_modules/@astryxdesign/core/dist/Layer/useLayerKeyboardClearance.js
function Bf(e, t) {
	let n = e.ownerDocument.defaultView;
	for (let r = t.parentElement; r != null; r = r === e ? null : r.parentElement) {
		let e = n?.getComputedStyle(r).overflowY;
		if (r.scrollHeight > r.clientHeight + 1 && (e === "auto" || e === "scroll")) {
			let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
			n.bottom > e.bottom ? r.scrollTop += n.bottom - e.bottom : n.top < e.top && (r.scrollTop -= e.top - n.top);
			return;
		}
	}
}
function Vf(e) {
	return e == null ? null : {
		insetBlockStart: -e,
		insetBlockEnd: e
	};
}
function Hf(e, t) {
	let [n, r] = (0, Uf.useState)(null), [i, a] = (0, Uf.useState)(null), [o, s] = (0, Uf.useState)(null), c = (0, Uf.useRef)(null), l = (0, Uf.useRef)(null), u = (0, Uf.useRef)(null), d = (0, Uf.useRef)(null);
	b(() => {
		let n = t.current, i = n?.ownerDocument.defaultView;
		if (!e || n == null || i == null) return;
		let o = i, f = !1, p = Xd(i), m = n, h = 0, g = () => {
			h += 1;
		}, _ = () => {
			let e = t.current;
			return e == null || e === m ? !1 : (m.removeEventListener("pointerdown", ee, !0), m.removeEventListener("touchstart", g, { capture: !0 }), m.removeEventListener("wheel", g, { capture: !0 }), m = e, m.addEventListener("pointerdown", ee, !0), m.addEventListener("touchstart", g, {
				capture: !0,
				passive: !0
			}), m.addEventListener("wheel", g, {
				capture: !0,
				passive: !0
			}), !0);
		}, v = (e, t = u.current, n = null) => {
			f || c.current === e && u.current === t && l.current === n || (c.current = e, u.current = t, l.current = n, (0, dc.flushSync)(() => {
				r(e), s(t), a(n);
			}), _());
		}, y = (e) => {
			let t = e > 0 ? e + 10 : 0, n = Math.max(t, u.current ?? 0);
			if (v(null, n > 0 ? n : null), e <= 0) return !1;
			let r = od(i), a = jf(m), o = vf(a, r, e);
			if (o == null) return !1;
			v(o);
			let s = jf(m);
			if (s.top > a.top + 1 && Math.abs(s.bottom - a.bottom) > 1) {
				v(o, u.current, s.top - a.top);
				let t = jf(m);
				if (Math.abs(t.top - a.top) > 1) {
					v(o);
					let t = vf(s, r, e);
					t != null && v(t);
				}
			}
			let c = r - e - 10;
			return jf(m).bottom > c + 1 ? (v(null), !1) : !0;
		}, b = (e) => {
			if (_(), !m.hasAttribute("data-layer-anchored")) {
				v(null, null);
				return;
			}
			if (!y(e)) return;
			let t = m.ownerDocument.activeElement;
			if (t != null && t !== m && m.contains(t)) {
				let e = h;
				i.requestAnimationFrame(() => i.requestAnimationFrame(() => {
					!f && h === e && Bf(m, t);
				}));
			}
		}, x = null, S = () => {
			x != null && (i.clearTimeout(x), x = null);
		}, C = /* @__PURE__ */ new Set(), w = null, T = null, E = null, D = () => {
			let e = [wu(o, "pointerup", A), wu(o, "pointercancel", A)];
			E = () => {
				for (let t of e) t();
			};
		}, O = () => {
			E?.(), E = null;
		}, k = () => {
			T?.(), T = null, C.clear(), O();
			let e = w;
			w = null, e?.();
		};
		function ee(e) {
			g(), C.size === 0 && D(), C.add(e.pointerId);
		}
		function A(e) {
			C.has(e.pointerId) && (e.type === "pointercancel" ? k() : T ??= Rf(m, {
				onClicked: k,
				onNoClick: k
			}));
		}
		m.addEventListener("pointerdown", ee, !0), m.addEventListener("touchstart", g, {
			capture: !0,
			passive: !0
		}), m.addEventListener("wheel", g, {
			capture: !0,
			passive: !0
		});
		let j = p.subscribe((e) => {
			if (S(), e.animated && e.to > e.from) {
				let t = e.start + (p.profile === "chromium" && e.curve != null ? e.curve.durationMs : gf.keyboardNotificationMs);
				x = i.setTimeout(() => {
					x = null, b(e.to);
				}, Math.max(0, t - i.performance.now()));
			} else C.size > 0 ? w = () => b(e.to) : b(e.to);
		});
		Ad(i) > 0 && i.queueMicrotask(() => {
			f || b(Ad(i));
		});
		let te = null;
		return d.current = () => {
			!_() || te != null || Ad(i) <= 0 || (te = i.requestAnimationFrame(() => {
				te = null, f || x != null || (C.size > 0 ? w = () => b(Ad(i)) : b(Ad(i)));
			}));
		}, () => {
			f = !0, d.current = null, te != null && i.cancelAnimationFrame(te), j(), S(), T?.(), m.removeEventListener("pointerdown", ee, !0), m.removeEventListener("touchstart", g, { capture: !0 }), m.removeEventListener("wheel", g, { capture: !0 }), O(), c.current != null && (c.current = null, r(null)), l.current != null && (l.current = null, a(null)), u.current != null && (u.current = null, s(null));
		};
	}, [e, t]);
	let f = (0, Uf.useCallback)(() => {
		d.current?.();
	}, []);
	return {
		cap: e ? n : null,
		lift: e ? i : null,
		inset: e ? o : null,
		followLayerElement: f
	};
}
var Uf, X = o((() => {
	Uf = /* @__PURE__ */ u(f(), 1), x(), nf(), Rd(), _f(), bf(), Lf(), zf(), Nu(), dd();
})), Wf = o((() => {
	X();
}));
// node_modules/@astryxdesign/core/dist/Layer/layerEntranceSide.js
function Gf(e, t) {
	if (e.width <= 0 || e.height <= 0) return null;
	let n = t.left + t.width / 2, r = t.top + t.height / 2, i = Zf(n - e.left, e.width), a = Zf(r - e.top, e.height);
	if (i > 0 && i < e.width && a > 0 && a < e.height) return {
		x: 0,
		y: 0,
		originX: i,
		originY: a
	};
	let o = (e.left + e.width / 2 - n) / ((e.width + t.width) / 2), s = (e.top + e.height / 2 - r) / ((e.height + t.height) / 2);
	if (Math.abs(s) >= Math.abs(o)) {
		let t = s > 0;
		return {
			x: 0,
			y: t ? -1 : 1,
			originX: i,
			originY: t ? 0 : e.height
		};
	}
	let c = o > 0;
	return {
		x: c ? -1 : 1,
		y: 0,
		originX: c ? 0 : e.width,
		originY: a
	};
}
function Kf(e, t) {
	let n = t.getBoundingClientRect();
	return Gf(jf(e), n);
}
function qf(e, t) {
	e.style.setProperty(Jf, t == null ? "initial" : String(t.x)), e.style.setProperty(Yf, t == null ? "initial" : String(t.y)), e.style.setProperty(Xf, t == null ? "initial" : `${Qf(t.originX)} ${Qf(t.originY)}`);
}
var Jf, Yf, Xf, Zf, Qf, $f = o((() => {
	Lf(), Jf = "--_astryx-layer-enter-x", Yf = "--_astryx-layer-enter-y", Xf = "--_astryx-layer-enter-origin", Zf = (e, t) => Math.min(t, Math.max(0, e)), Qf = (e) => `${Math.round(e * 1e3) / 1e3}px`;
}));
// node_modules/@astryxdesign/core/dist/Layer/layerInset.js
function ep(e) {
	return typeof e == "number" ? `${e}px` : e;
}
function tp(e) {
	let t = {};
	if (e) for (let [n, r] of np) {
		let i = e[n];
		i != null && i !== "" && (t[r] = ep(i));
	}
	return t;
}
var np, rp = o((() => {
	np = [
		["blockStart", "--astryx-layer-inset-block-start"],
		["blockEnd", "--astryx-layer-inset-block-end"],
		["inlineStart", "--astryx-layer-inset-inline-start"],
		["inlineEnd", "--astryx-layer-inset-inline-end"]
	];
}));
// node_modules/@astryxdesign/core/dist/Layer/layerSlideRules.js
function ip(e, t, n) {
	return `--astryx-layer-slide-${e}-${t}-${n}`;
}
function ap(e, t, n) {
	return `${e}:${t};${e}:${n};`;
}
function op(e) {
	return ap(e, q.gutterBlockFallback, q.gutterBlock);
}
function sp(e) {
	return ap(e, q.gutterInlineFallback, q.gutterInline);
}
function cp(e) {
	switch (e) {
		case "above": return "self-block-start span-all";
		case "below": return "self-block-end span-all";
		case "start": return "self-inline-start span-all";
		case "end": return "self-inline-end span-all";
	}
}
function lp(e) {
	switch (e) {
		case "above": return `margin-block-end:${Cp};${op("margin-block-start")}`;
		case "below": return `margin-block-start:${Cp};${op("margin-block-end")}`;
		case "start": return `margin-inline-end:${Cp};${sp("margin-inline-start")}`;
		case "end": return `margin-inline-start:${Cp};${sp("margin-inline-end")}`;
	}
}
function up(e) {
	return e === "above" || e === "below" ? `${sp("margin-inline-start")}${sp("margin-inline-end")}inset-inline-start:0;inset-inline-end:0;` : `${op("margin-block-start")}${op("margin-block-end")}inset-block-start:0;inset-block-end:0;`;
}
function dp(e, t, n) {
	let r = n === "same" ? e : wp[e];
	return `@position-try ${ip(e, t, n)}{position-area:${cp(r)};${lp(r)}${up(r)}}`;
}
function fp(e) {
	return e === "above" || e === "start" ? "unsafe self-end" : "unsafe self-start";
}
function pp(e) {
	return `--astryx-layer-beside-${e}`;
}
function mp(e) {
	return `--astryx-layer-fit-${e}`;
}
function hp(e) {
	return `@position-try ${pp(e)}{position-area:${cp(e)};${lp(e)}${up(e)}inline-size:max-content;align-self:normal;justify-self:${fp(e)};}`;
}
function gp(e) {
	return `calc(100% - ${Cp} - ${e})`;
}
function _p(e, t) {
	return `calc((${e} - anchor-size(block)) / 2 - ${Cp} - ${t} - 1px)`;
}
function vp(e) {
	let t = (e, t) => `max(${gp(t)}, ${_p(e, t)})`, n = ap("block-size", t("100vh", q.gutterBlockFallback), t("100dvb", q.gutterBlock));
	return `@position-try ${mp(e)}{position-area:${cp(e)};${lp(e)}${up(e)}${n}align-self:${fp(e)};}`;
}
function yp(e) {
	if (e !== "above" && e !== "below") return "";
	let t = e === "above" ? "below" : "above";
	return `flip-block, ${pp("end")}, ${pp("start")}, ${mp(e)}, ${mp(t)}`;
}
function bp() {
	return [
		...Tp.flatMap((e) => Ep.flatMap((t) => [dp(e, t, "same"), dp(e, t, "opposite")])),
		hp("end"),
		hp("start"),
		vp("above"),
		vp("below")
	].join("");
}
function xp(e) {
	if (e.getElementById("astryx-layer-slide-rules")) return;
	let t = e.createElement("style");
	t.id = Dp, t.textContent = bp(), e.head.appendChild(t);
}
var Sp, Cp, wp, Tp, Ep, Dp, Op = o((() => {
	J(), Sp = "--_astryx-layer-clearance", Cp = `var(${Sp}, 0px)`, wp = {
		above: "below",
		below: "above",
		start: "end",
		end: "start"
	}, Tp = [
		"above",
		"below",
		"start",
		"end"
	], Ep = [
		"start",
		"center",
		"end"
	], Dp = "astryx-layer-slide-rules";
}));
// node_modules/@astryxdesign/core/dist/Layer/popoverOperations.js
function kp(e, t, n) {
	e.set(t, Math.max(0, (e.get(t) ?? 0) + n));
}
function Ap(e) {
	return (Rp.get(e) ?? 0) > 0 || (zp.get(e) ?? 0) > 0;
}
function jp(e) {
	!Ap(e) && Bp.has(e) && queueMicrotask(() => Mp(e));
}
function Mp(e) {
	if (Ap(e)) return;
	let t = Bp.get(e);
	if (t != null) {
		Bp.delete(e);
		for (let e of t) queueMicrotask(e);
	}
}
function Np(e, t) {
	kp(Rp, e, 1);
	try {
		t();
	} finally {
		kp(Rp, e, -1), jp(e);
	}
}
function Pp(e) {
	return (Rp.get(e) ?? 0) > 0;
}
function Fp(e) {
	return (zp.get(e) ?? 0) > 0;
}
function Ip(e) {
	if (Vp.has(e)) return;
	Vp.add(e);
	let t = e.ownerDocument;
	kp(zp, t, 1);
	let n = t.defaultView ?? globalThis, r = null, i = !1, a = () => {
		i || (i = !0, e.removeEventListener("toggle", a), r != null && (n.clearTimeout(r), r = null), Vp.delete(e), kp(zp, t, -1), jp(t));
	};
	e.addEventListener("toggle", a), r = n.setTimeout(a, 0);
}
function Lp(e, t) {
	if (!Ap(e)) {
		t();
		return;
	}
	let n = Bp.get(e);
	n == null ? Bp.set(e, [t]) : n.push(t);
}
var Rp, zp, Bp, Vp, Hp = o((() => {
	Mn(), Rp = An("layer/popover-operations/own-operations-by-document", 1), zp = An("layer/popover-operations/browser-hides-by-document", 1), Bp = An("layer/popover-operations/settled-callbacks-by-document", 1), Vp = jn("layer/popover-operations/browser-hides-in-flight", 1);
}));
// node_modules/@astryxdesign/core/dist/motion/carryAnimations.js
function Up(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n = Object.getPrototypeOf(e); n != null && n !== Object.prototype; n = Object.getPrototypeOf(n)) for (let [e, r] of Object.entries(Object.getOwnPropertyDescriptors(n))) r.set != null && t.add(e);
	return [...t];
}
function Wp(e) {
	return typeof CSSNumericValue < "u" && e instanceof CSSNumericValue ? e.toString() : typeof e == "object" && e && Object.getPrototypeOf(e) === Object.prototype ? Object.entries(e).map(([e, t]) => `${e}:${Wp(t) ?? String(t)}`).join(";") : null;
}
function Gp(e, t) {
	if (e === t) return !1;
	let n = Wp(e);
	return n == null || n !== Wp(t);
}
function Kp(e) {
	let t = e.effect, n = {};
	for (let t of Up(e)) n[t] = e[t];
	let r = {};
	if (t != null) for (let e of Up(t)) r[e] = t[e];
	return {
		animation: e,
		name: e.animationName ?? "",
		target: t?.target ?? null,
		pseudoElement: t?.pseudoElement ?? null,
		values: n,
		effectValues: r,
		timing: t?.getTiming() ?? null,
		keyframes: t?.getKeyframes() ?? null,
		playState: e.playState,
		replaceState: e.replaceState
	};
}
function qp(e, t, n) {
	e[t] = n;
}
function Jp(e, t) {
	for (let n of Up(e)) n in t.effectValues && Gp(t.effectValues[n], e[n]) && qp(e, n, t.effectValues[n]);
	if (t.timing != null) {
		let n = e.getTiming(), r = {};
		for (let [e, i] of Object.entries(t.timing)) Gp(i, n[e]) && (r[e] = i);
		Object.keys(r).length > 0 && e.updateTiming(r);
	}
	t.keyframes != null && JSON.stringify(t.keyframes) !== JSON.stringify(e.getKeyframes()) && e.setKeyframes(t.keyframes);
}
function Yp(e, t) {
	let n = () => {
		t.startTime != null && e.playState !== "idle" && (e.startTime = t.startTime);
	};
	t.startTime == null ? t.ready.then(n, () => void 0) : n();
}
function Xp(e, t) {
	let n = e.effect;
	n != null && Jp(n, t);
	let r = e;
	for (let n of [
		"timeline",
		"rangeStart",
		"rangeEnd"
	]) n in t.values && Gp(t.values[n], r[n]) && qp(e, n, t.values[n]);
	for (let n of Up(e)) !nm.has(n) && n in t.values && Gp(t.values[n], r[n]) && qp(e, n, t.values[n]);
	t.replaceState === "persisted" && e.replaceState !== "persisted" && e.persist();
	let i = t.values.playbackRate;
	typeof i == "number" && i !== e.playbackRate && (e.playbackRate = i), t.playState === "paused" && e.playState !== "paused" ? e.pause() : t.playState !== "paused" && e.playState === "paused" && e.play();
	let a = t.values.startTime, o = t.values.currentTime;
	t.playState === "finished" ? e.finish() : a == null ? o != null && (e.currentTime = o, t.playState === "running" && Yp(e, t.animation)) : e.startTime = a;
}
function Zp(e) {
	e.target != null && e.keyframes != null && Xp(e.target.animate(e.keyframes, { pseudoElement: e.pseudoElement ?? void 0 }), e);
}
function Qp(e) {
	return typeof CSSTransition < "u" && e instanceof CSSTransition;
}
function $p(e) {
	return typeof CSSAnimation < "u" && e instanceof CSSAnimation;
}
function em(e) {
	let t = e.effect?.getComputedTiming().endTime;
	t != null && Number.isFinite(Number(t)) && e.playbackRate !== 0 && e.finish();
}
function tm(e, t, n) {
	let r = e.getAnimations({ subtree: !0 }), i = new Set(r), a = [];
	for (let e of t) i.has(e.animation) || (Qp(e.animation) ? Zp(e) : a.push(e));
	let o = r.filter((e) => ($p(e) || Qp(e)) && !n.has(e)), s = [];
	for (let e of o) {
		let t = e.effect, n = e.animationName ?? "", r = a.findIndex((e) => e.name === n && e.target === (t?.target ?? null) && e.pseudoElement === (t?.pseudoElement ?? null));
		r === -1 ? s.push(e) : Xp(e, a.splice(r, 1)[0]);
	}
	for (let e of s) {
		let t = e.animationName ?? "", n = a.findIndex((e) => e.name === t);
		n === -1 ? em(e) : Xp(e, a.splice(n, 1)[0]);
	}
}
var nm, rm = o((() => {
	nm = /* @__PURE__ */ new Set([
		"effect",
		"timeline",
		"rangeStart",
		"rangeEnd",
		"playbackRate",
		"startTime",
		"currentTime"
	]);
}));
// node_modules/@astryxdesign/core/dist/Layer/preserveAnimations.js
function im(e, t) {
	if (typeof e.getAnimations != "function") {
		t();
		return;
	}
	let n = e.getAnimations({ subtree: !0 }), r = n.map(Kp);
	t(), tm(e, r, new Set(n));
}
var am = o((() => {
	rm();
}));
// node_modules/@astryxdesign/core/dist/Layer/LayerContext.js
function om() {
	return (0, sm.use)(cm);
}
var sm, cm, lm = o((() => {
	sm = /* @__PURE__ */ u(f(), 1), yo(), cm = _o("LayerContext", 1, null), cm.displayName = "LayerContext";
})), um, dm = o((() => {
	um = { reset: {
		"--container-padding-inline-start": "xrhngw9",
		"--container-padding-inline-end": "xjsfl84",
		"--container-padding-block-start": "x1047aw6",
		"--container-padding-block-end": "xax9j7h",
		"--container-corner-start-start": "xcfde6v",
		"--container-corner-start-end": "x1os27km",
		"--container-corner-end-start": "x102ry9",
		"--container-corner-end-end": "x1q2p8vm",
		"--layout-padding-outer-x": "xdt8ak2",
		"--layout-padding-outer-y": "x1rs4lu4",
		"--layout-padding-own-outer-x": "x1vii845",
		"--layout-padding-own-outer-y": "xojybgt",
		"--layout-padding-inner-x": "x1qfll2g",
		"--layout-padding-inner-y": "xyvxpqs",
		"--_section-padding-propagated": "x1f17rg1",
		$$css: !0
	} };
}));
// node_modules/@astryxdesign/core/dist/utils/sharedMutationObserver.js
function fm(e) {
	return JSON.stringify([
		e.attributes === !0,
		e.attributeFilter == null ? null : [...e.attributeFilter].sort(),
		e.attributeOldValue === !0,
		e.characterData === !0,
		e.childList === !0,
		e.subtree === !0
	]);
}
function pm(e) {
	let t = /* @__PURE__ */ new Map(), n = e.subtree === !0, r = (e) => {
		let r = /* @__PURE__ */ new Map();
		for (let i of e) {
			let e = /* @__PURE__ */ new Set();
			if (!n) t.get(i.target)?.forEach((t) => e.add(t));
			else for (let n = i.target; n; n = n.parentNode) t.get(n)?.forEach((t) => e.add(t));
			e.forEach((e) => {
				let t = r.get(e);
				t ? t.push(i) : r.set(e, [i]);
			});
		}
		r.forEach((e, t) => t(e));
	};
	return {
		observer: new MutationObserver(r),
		callbacks: t,
		deliver: r
	};
}
function mm(e, t, n) {
	if (typeof MutationObserver > "u") return () => {};
	let r = fm(t), i = vm.get(r);
	i ?? (i = pm(t), vm.set(r, i));
	let { observer: a, callbacks: o } = i, s = o.get(e);
	s ? s.add(n) : (o.set(e, /* @__PURE__ */ new Set([n])), a.observe(e, t));
	let c = !0;
	return () => {
		if (!c) return;
		c = !1;
		let t = o.get(e);
		t?.delete(n), t?.size === 0 && o.delete(e), o.size === 0 && vm.get(r)?.observer === a && (a.disconnect(), vm.delete(r));
	};
}
function hm(e, t) {
	return mm(e, _m, t);
}
function gm(e) {
	let t = vm.get(fm(e)), n = t?.observer.takeRecords() ?? [];
	t != null && n.length > 0 && t.deliver(n);
}
var _m, vm, ym = o((() => {
	_m = {
		characterData: !0,
		childList: !0,
		subtree: !0
	}, vm = /* @__PURE__ */ new Map();
}));
// node_modules/@astryxdesign/core/dist/Layer/useLayer.js
function bm(e) {
	return typeof e == "number" ? `${e}px` : e;
}
function xm(e) {
	im(e, () => {
		let t = e.style.display;
		e.style.display = "none", e.getBoundingClientRect(), e.style.display = t;
	});
}
function Sm(e) {
	return e.playState === "running" && e.effect?.getComputedTiming().endTime !== Infinity;
}
function Cm(e) {
	return e == null || typeof e.getAnimations != "function" ? [] : e.getAnimations({ subtree: !0 }).filter(Sm);
}
function wm(e) {
	let t = e.ownerDocument.defaultView?.getComputedStyle(e);
	if (t == null) return !1;
	let n = (e) => t.getPropertyValue(e).split(",").map((e) => e.trim()), r = n("transition-behavior"), i = n("transition-duration").map(parseFloat), a = n("transition-delay").map(parseFloat);
	return n("transition-property").some((e, t) => {
		let n = r[t % r.length], o = i[t % i.length] || 0, s = a[t % a.length] || 0;
		return (e === "all" || e === "display") && n === "allow-discrete" && o + Math.max(0, s) > 0;
	});
}
function Tm(e) {
	return (e.ownerDocument.defaultView?.getComputedStyle(e))?.getPropertyValue("animation-name").trim() || "none";
}
function Em({ layer: e, anchor: t }, n) {
	if (e.width <= 0 || e.height <= 0) return !1;
	let r = e.left < t.right && t.left < e.right && e.top < t.bottom && t.top < e.bottom, i = t.bottom > 0 && t.top < n;
	return r || i && (e.top < 0 || e.bottom > n);
}
function Dm(e, t) {
	if (t == null) return null;
	let n = t.getBoundingClientRect(), r = e.ownerDocument.documentElement.clientHeight, i = {
		anchor: n,
		layer: jf(e)
	};
	return Em(i, r) ? (xm(e), null) : i;
}
function Om(e, t, n) {
	t == null || !e.hasAttribute("data-layer-anchored") ? qf(e, null) : qf(e, n == null ? Kf(e, t) : Gf(n.layer, n.anchor));
}
function km(e) {
	let t = [];
	for (let n = e; n; n = yd(n)) {
		let e = n.getRootNode();
		rd(e) && !t.includes(e) && t.push(e);
	}
	return t;
}
function Am(e, t, n) {
	let r = null, i = null, a = () => {
		r !== null && (e.cancelAnimationFrame(r), r = null), i !== null && (e.clearTimeout(i), i = null);
	}, o = () => {
		a(), r = e.requestAnimationFrame(() => {
			r = null, i = e.setTimeout(() => {
				i = null, r = e.requestAnimationFrame(() => {
					r = null, n();
				});
			});
		});
	}, s = e.onscrollend !== void 0, c = (e) => bd(e.target, t), l = (t) => {
		c(t) && (a(), s || (i = e.setTimeout(() => {
			i = null, o();
		}, Zm)));
	}, u = (e) => {
		c(e) && o();
	}, d = [wu(e, "scroll", l)];
	s && d.push(wu(e, "scrollend", u));
	let f = {
		capture: !0,
		passive: !0
	}, p = km(t);
	for (let e of p) e.addEventListener("scroll", l, f), s && e.addEventListener("scrollend", u, f);
	return () => {
		for (let e of d) e();
		for (let e of p) e.removeEventListener("scroll", l, f), e.removeEventListener("scrollend", u, f);
		a();
	};
}
function jm(e, t, n) {
	let r = e.ownerDocument.defaultView;
	if (!r) return () => {};
	let i = () => {
		n() && Dm(e, t);
	}, a = null;
	if (typeof ResizeObserver < "u") {
		a = new ResizeObserver(i), a.observe(e);
		for (let t of Array.from(e.children)) a.observe(t);
		a.observe(t);
	}
	r.addEventListener("resize", i);
	let o = Am(r, t, i);
	return () => {
		a?.disconnect(), o(), r.removeEventListener("resize", i);
	};
}
function Mm(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function Nm(e) {
	if (e.getClientRects().length === 0) return !1;
	let t = e.closest("dialog");
	return t == null || t.open || Mm(t);
}
function Pm(e, t) {
	if (typeof document.getAnimations != "function") return t(), () => {};
	let n = !1, r = requestAnimationFrame(() => {
		if (n) return;
		let r = document.getAnimations().filter((t) => {
			let n = t.effect instanceof KeyframeEffect ? t.effect.target : null;
			return !(n instanceof Node) || !(n === e || n.contains(e)) || t.timeline !== document.timeline ? !1 : Sm(t);
		});
		r.length === 0 ? t() : Promise.all(r.map(async (e) => e.finished.catch(() => {}))).then(() => {
			n || t();
		});
	});
	return () => {
		n = !0, cancelAnimationFrame(r);
	};
}
function Fm() {
	let e = null, t = /* @__PURE__ */ new Set();
	return {
		get: () => e,
		set: (n) => {
			if (n !== e) {
				e = n;
				for (let e of t) e();
			}
		},
		subscribe: (e) => (t.add(e), () => {
			t.delete(e);
		})
	};
}
function Im({ mountStore: e, renderLayer: t, sentinelRef: n }) {
	let r = (0, Z.useSyncExternalStore)(e.subscribe, e.get, Qm), i = /*#__PURE__*/ (0, Gm.jsx)("template", { ref: n });
	if (r === null) return /*#__PURE__*/ (0, Gm.jsx)(Gm.Fragment, { children: i });
	let a = t(r);
	return /*#__PURE__*/ (0, Gm.jsxs)(Gm.Fragment, { children: [i, r.portalTarget ? /*#__PURE__*/ (0, Wm.createPortal)(a, r.portalTarget) : a] });
}
function Lm(e, t) {
	let n = e.ownerDocument.defaultView;
	if (!n) return {};
	let r = n.getComputedStyle(e), i = n.getComputedStyle(t);
	return {
		...r.direction !== i.direction && { direction: r.direction },
		...r.writingMode !== i.writingMode && { writingMode: r.writingMode }
	};
}
function Rm(e = "above", t = "center") {
	if (e === "above" || e === "below") {
		let n = e === "above" ? "self-block-start" : "self-block-end";
		return t === "start" ? `${n} span-self-inline-end` : t === "end" ? `${n} span-self-inline-start` : n;
	}
	let n = e === "start" ? "self-inline-start" : "self-inline-end";
	return t === "start" ? `${n} span-self-block-end` : t === "end" ? `${n} span-self-block-start` : n;
}
function zm(e = "above", t = "center") {
	let n = "flip-block, flip-inline, flip-block flip-inline", r = `${ip(e, t, "same")}, ${ip(e, t, "opposite")}`;
	if (t !== "center") return `${n}, ${r}`;
	if (e === "above" || e === "below") {
		let [t, i] = e === "above" ? ["top", "bottom"] : ["bottom", "top"];
		return `${n}, ${t} span-left, ${t} span-right, ${i} span-left, ${i} span-right, ${r}`;
	}
	let [i, a] = e === "start" ? ["left", "right"] : ["right", "left"];
	return `${n}, ${i} span-top, ${i} span-bottom, ${a} span-top, ${a} span-bottom, ${r}`;
}
function Bm(e, t, n) {
	if (n || t === "center") return {};
	let r = t === "start" ? "unsafe self-start" : "unsafe self-end";
	return e === "above" || e === "below" ? { justifySelf: r } : { alignSelf: r };
}
function Vm(e, t) {
	return e === "above" || e === "below" ? t === "start" ? [Xm.gutterInlineEnd] : t === "end" ? [Xm.gutterInlineStart] : [Xm.gutterInlineStart, Xm.gutterInlineEnd] : t === "start" ? [Xm.gutterBlockEnd] : t === "end" ? [Xm.gutterBlockStart] : [Xm.gutterBlockStart, Xm.gutterBlockEnd];
}
function Hm(e) {
	let { mode: t, onShow: n, onHide: r, lightDismiss: i = !1 } = e, a = t === "context" ? e.lazyMount ?? !1 : !1, o = a && t === "context" ? e.keepsMountAfterShow ?? !1 : !1, s = t === "context" ? e.keepsAnchorClear ?? !1 : !1, c = t === "context" ? e.watchesOutsidePans : void 0, l = t === "context" ? e.writesEntranceSide ?? !1 : !1, u = (0, Z.useRef)(void 0);
	u.current = t === "context" ? e.onCloseStart : void 0;
	let d = (0, Z.useId)(), f = `--astryx-layer-${d.replace(/:/g, "")}`, [p, m] = (0, Z.useState)(!1), [h, g] = (0, Z.useState)(!0), _ = (0, Z.useRef)(!0), v = (0, Z.useCallback)((e) => {
		_.current !== e && (_.current = e, g(e));
	}, []), y = om()?.inset, x = (0, Z.useRef)(null), S = (0, Z.useRef)(null), w = (0, Z.useRef)(null), T = (0, Z.useRef)(null), E = (0, Z.useRef)(null), D = (0, Z.useRef)(null), [O] = (0, Z.useState)(Fm), [k, ee] = (0, Z.useState)(0), A = (0, Z.useRef)(!1), j = (0, Z.useRef)(!1), te = (0, Z.useRef)(null), ne = (0, Z.useRef)(!1), re = (0, Z.useCallback)((e) => {
		let t = {};
		te.current = t;
		let n = () => {
			if (te.current !== t) return;
			te.current = null;
			let e = w.current;
			!j.current && e != null && Su(e, f);
		}, r = ne.current ? Cm(e) : [];
		r.length === 0 ? n() : Promise.all(r.map(async (e) => e.finished.catch(() => void 0))).then(n);
	}, [f]), ie = (0, Z.useRef)(null), ae = (0, Z.useRef)(null), oe = (0, Z.useRef)(null), M = (0, Z.useCallback)(() => {
		oe.current?.(), oe.current = null;
	}, []), se = (0, Z.useCallback)(() => {
		let e = Bu();
		return ie.current === e;
	}, []), ce = (0, Z.useCallback)((e) => {
		if (typeof e.showPopover == "function") {
			let t = e.ownerDocument, n = Fp(t);
			try {
				Np(t, () => {
					let t = w.current, n = t?.ownerDocument.defaultView;
					e.showPopover({ source: n != null && t instanceof n.HTMLElement ? t : void 0 });
				});
			} catch (e) {
				if (n && e?.name === "InvalidStateError") return !1;
				throw e;
			}
		} else e.style.display = "block";
		return S.current = e, !0;
	}, []), le = (0, Z.useCallback)((e) => {
		if (t !== "context") return !0;
		let n = D.current;
		if (n === null) return !1;
		let r = n.portalTarget ?? E.current?.parentElement ?? null;
		return e.parentElement === r;
	}, [t]), ue = (0, Z.useCallback)(() => {
		if (t !== "context") return;
		let e = E.current, n = e?.parentElement ?? null;
		if (!e || !n) return;
		xp(e.ownerDocument);
		let r = Yu(n), i = A.current || j.current, a = {
			portalTarget: r,
			portalStyle: r == null ? {} : i ? Lm(e, r) : null
		}, o = D.current !== null;
		D.current = a, O.set(a), o && ee((e) => e + 1);
	}, [t, O]), de = (0, Z.useCallback)((e) => {
		let t = D.current, n = E.current;
		if (t === null || t.portalTarget === null || t.portalStyle !== null || n === null) return;
		let r = Lm(n, t.portalTarget);
		r.direction != null && e.style.direction === "" && (e.style.direction = r.direction), r.writingMode != null && e.style.writingMode === "" && (e.style.writingMode = r.writingMode);
		let i = {
			...t,
			portalStyle: r
		};
		D.current = i, O.set(i);
	}, [O]), fe = (0, Z.useCallback)(() => {
		t === "context" && a && !o && (D.current = null, O.set(null));
	}, [
		t,
		a,
		o,
		O
	]), pe = (0, Z.useCallback)(() => {
		if (se()) return;
		let e = x.current, t = e && le(e) ? e : null;
		if (!t) A.current = !0, ue();
		else if (!j.current) {
			let e = () => {
				A.current = !0, Lp(t.ownerDocument, () => {
					A.current && (A.current = !1, ye.current());
				});
			};
			if (Pp(t.ownerDocument)) {
				e();
				return;
			}
			let r = wm(t), a = Tm(t);
			de(t);
			let o = w.current;
			if (o != null && xu(o, f), !ce(t)) {
				o != null && te.current == null && Su(o, f), e();
				return;
			}
			let u = a !== "none" && a !== Tm(t);
			ne.current = r || u, i && (Uu(t), c != null && (M(), oe.current = c(t)));
			let d = s ? Dm(t, w.current) : null;
			l || Om(t, w.current, d), j.current = !0, m(!0), n?.();
		}
	}, [
		f,
		n,
		s,
		l,
		i,
		c,
		M,
		ue,
		de,
		ce,
		le,
		se
	]), me = (0, Z.useRef)(null), he = (0, Z.useRef)(null), ge = (0, Z.useRef)(null), _e = (0, Z.useCallback)(() => {
		me.current?.(), me.current = null, he.current = null, ge.current &&= (ge.current.cancelled = !0, null);
	}, []), N = (0, Z.useCallback)(() => {
		me.current = null, he.current = null;
	}, []), P = (0, Z.useCallback)(() => {
		_e();
		let e = t === "context" ? w.current : null;
		if (!e || Nm(e) || typeof ResizeObserver > "u" || typeof document.getAnimations != "function") {
			pe();
			return;
		}
		let n = e, r = e.closest("dialog"), i = () => {}, a = !1, o = () => {}, s = () => {}, c = () => {
			o(), d?.disconnect(), s(), r?.removeEventListener("toggle", u);
		}, l = () => {
			a = !0, c(), i = Pm(e, () => {
				N(), pe();
			});
		};
		function u() {
			!a && Nm(n) && l();
		}
		let d = typeof IntersectionObserver > "u" ? null : new IntersectionObserver(u);
		o = hi(e, u), a ? c() : (d?.observe(e), r && (s = mm(r, {
			attributes: !0,
			attributeFilter: ["open"]
		}, u), r.addEventListener("toggle", u))), me.current = () => {
			a = !0, c(), i();
		}, he.current = e;
	}, [
		t,
		pe,
		_e,
		N
	]), ve = (0, Z.useCallback)(() => {
		if (_e(), A.current = !1, j.current) {
			let e = x.current;
			u.current?.(), S.current = null, j.current = !1, M(), e && (typeof e.hidePopover == "function" ? Np(e.ownerDocument, () => {
				e.hidePopover();
			}) : e.style.display = "none"), m(!1), r?.();
		}
		re(x.current), fe();
	}, [
		r,
		fe,
		re,
		_e,
		M
	]), ye = (0, Z.useRef)(P);
	ye.current = P;
	let be = (0, Z.useRef)(null), xe = (0, Z.useCallback)((e) => {
		if (!e) {
			let e = w.current;
			if (!e) return;
			let t = {
				element: e,
				cancelled: !1
			};
			T.current = t, queueMicrotask(() => {
				t.cancelled || w.current !== e || (Su(e, f), w.current = null, he.current === e && _e(), s && j.current && (be.current?.(), be.current = null));
			});
			return;
		}
		T.current?.element === e && (T.current.cancelled = !0, T.current = null), w.current && w.current !== e && Su(w.current, f), e && (j.current || te.current != null) && xu(e, f);
		let t = w.current;
		if (w.current = e, s && j.current && e !== t) {
			be.current?.(), be.current = null;
			let t = x.current;
			t && (be.current = jm(t, e, () => x.current === t && w.current === e), Dm(t, e));
		}
		let n = he.current;
		if (n && n !== e) {
			_e();
			let t = { cancelled: !1 };
			ge.current = t, queueMicrotask(() => {
				t.cancelled || (ge.current = null, w.current === e && !j.current && ye.current());
			});
		}
	}, [
		f,
		_e,
		s
	]), Se = (0, Z.useCallback)((e) => {
		if (ae.current?.(), Vu()) return;
		ie.current = Bu();
		let t = e.defaultView, n = null, r = () => {
			ie.current = null, e.removeEventListener("click", i, !0), n !== null && (t?.clearTimeout(n), n = null), ae.current === r && (ae.current = null);
		}, i = () => {
			e.removeEventListener("click", i, !0), t ? n = t.setTimeout(() => {
				n = null, ae.current === r && r();
			}, 0) : r();
		};
		e.addEventListener("click", i, !0), ae.current = r;
	}, []);
	(0, Z.useEffect)(() => (Bu(), () => {
		ae.current?.(), me.current?.(), M();
	}), [M]);
	let F = (0, Z.useCallback)((e) => {
		let t = e, n = e.currentTarget;
		if (t.newState !== "closed" || n == null) return;
		if (j.current) {
			Ip(n), u.current?.();
			return;
		}
		let r = w.current;
		r != null && yu(r).includes(f) && !ne.current && (te.current = null, Su(r, f));
	}, [f]), Ce = (0, Z.useCallback)((e) => {
		e.newState === "closed" && j.current && (S.current = null, j.current = !1, M(), Se(e.currentTarget?.ownerDocument ?? document), re(e.currentTarget), m(!1), r?.(), fe());
	}, [
		r,
		fe,
		Se,
		re,
		M
	]), we = (0, Z.useRef)(null), Te = (0, Z.useRef)(null), Ee = (0, Z.useCallback)((e, t) => {
		we.current && Te.current && (we.current !== e || Te.current !== t) && (we.current.removeEventListener("toggle", Te.current), we.current.removeEventListener("beforetoggle", F), we.current = null, Te.current = null), e && we.current !== e && (e.addEventListener("toggle", t), e.addEventListener("beforetoggle", F), we.current = e, Te.current = t);
	}, [F]), { cap: De, lift: Oe, inset: ke, followLayerElement: Ae } = Hf(p && t === "context", x), je = (0, Z.useCallback)((e) => {
		if (x.current = e, Ee(e, Ce), e && A.current) A.current = !1, P();
		else if (e && j.current && S.current !== e && le(e)) {
			if (Ae(), ce(e)) {
				let t = s ? Dm(e, w.current) : null;
				Om(e, w.current, t);
			} else Lp(e.ownerDocument, () => {
				let t = x.current;
				if (j.current && t === e && S.current !== e && ce(e)) {
					let t = s ? Dm(e, w.current) : null;
					Om(e, w.current, t);
				}
			});
		}
	}, [
		Ce,
		Ee,
		P,
		ce,
		le,
		s,
		Ae
	]), Me = (0, Z.useCallback)((e) => {
		E.current = e, e && (!a || A.current || j.current || o && D.current != null) && ue();
	}, [
		a,
		o,
		ue
	]);
	(0, Z.useEffect)(() => (x.current && Ee(x.current, Ce), () => {
		we.current && Te.current && (we.current.removeEventListener("toggle", Te.current), we.current.removeEventListener("beforetoggle", F), we.current = null, Te.current = null);
	}), [
		Ce,
		Ee,
		F
	]), b(() => {
		if (!p || t !== "context") return;
		let e = w.current;
		if (!e) return;
		let n = e.ownerDocument.defaultView;
		if (n) {
			let t = e.getBoundingClientRect(), r = t.bottom >= 0 && t.right >= 0 && t.top <= n.innerHeight && t.left <= n.innerWidth;
			v(r);
		}
		if (typeof IntersectionObserver > "u") return;
		let r = new IntersectionObserver((e) => {
			let t = e[e.length - 1];
			t && v(t.isIntersecting);
		});
		return r.observe(e), () => r.disconnect();
	}, [
		p,
		t,
		v
	]), b(() => {
		if (!s || !p || t !== "context") return;
		let e = x.current, n = w.current;
		if (e && n) return be.current?.(), be.current = jm(e, n, () => x.current === e && w.current === n), () => {
			be.current?.(), be.current = null;
		};
	}, [
		s,
		p,
		t,
		k
	]);
	let Ne = (0, Z.useCallback)((e, t) => {
		let { placement: n = "above", alignment: r = "center", positioning: a = "anchor", offset: o, role: c, "aria-label": l, xstyle: u, className: p, style: m, as: g = "div", onMouseEnter: _, onMouseLeave: v } = t || {}, b = zm(n, r), x = s && a === "anchor" ? yp(n) : "", S = a === "custom" ? { positionAnchor: f } : {
			positionAnchor: f,
			positionArea: Rm(n, r),
			positionTryFallbacks: x || b,
			...x ? { alignSelf: fp(n) } : {},
			...Bm(n, r, h)
		}, w = o ? bm(o) : null, T = a === "anchor" && w != null ? { [Sp]: w } : {}, E = a === "anchor" ? w == null ? n === "above" ? Xm.farAbove : n === "below" ? Xm.farBelow : n === "start" ? Xm.farStart : Xm.farEnd : n === "above" ? Xm.placementAbove(w) : n === "below" ? Xm.placementBelow(w) : n === "start" ? Xm.placementStart(w) : Xm.placementEnd(w) : null, D = a === "anchor" ? [Xm.viewportFit, ...Vm(n, r)] : null, k = C(Qu.reset, K.reset, Xm.base, um.reset, Xm.keyboardCap(De == null ? "100vh" : `${De}px`, De == null ? "visible" : "auto", ke == null ? "initial" : `${ke}px`), s && Xm.scrollsOnOverflow, D, E, u), ee = p ? `${p} ${k.className ?? ""}` : k.className;
		return /*#__PURE__*/ (0, Gm.jsx)(Im, {
			mountStore: O,
			renderLayer: (t) => /*#__PURE__*/ (0, Gm.jsx)(g, {
				ref: je,
				id: d,
				...a === "anchor" ? { [yf]: "" } : {},
				role: c,
				"aria-label": l,
				popover: i ? "auto" : "manual",
				className: ee,
				style: {
					...k.style,
					...S,
					...Vf(Oe),
					...T,
					...tp(y),
					...t.portalStyle,
					...m
				},
				onMouseEnter: _,
				onMouseLeave: v,
				...hu(),
				children: /*#__PURE__*/ (0, Gm.jsx)(iu, { children: e })
			}),
			sentinelRef: Me
		});
	}, [
		f,
		y,
		d,
		h,
		s,
		De,
		ke,
		Oe,
		i,
		O,
		je,
		Me
	]), Pe = (0, Z.useCallback)((e, t) => {
		let { x: n, y: r, xstyle: a, className: o, style: s } = t, c = {
			top: r,
			left: n
		}, l = C(Qu.reset, K.reset, Xm.base, um.reset, Xm.keyboardCap("100vh", "visible", "initial"), Xm.fixed, a), u = o ? `${o} ${l.className ?? ""}` : l.className;
		return /*#__PURE__*/ (0, Gm.jsx)("div", {
			ref: je,
			id: d,
			popover: i ? "auto" : "manual",
			className: u,
			style: {
				...l.style,
				...c,
				...s
			},
			...hu(),
			children: /*#__PURE__*/ (0, Gm.jsx)(iu, { children: e })
		});
	}, [
		je,
		d,
		i
	]), Fe = (0, Z.useMemo)(() => ({
		ref: xe,
		anchorId: f,
		show: P,
		hide: ve,
		isOpen: p,
		id: d,
		render: Ne
	}), [
		xe,
		f,
		P,
		ve,
		p,
		d,
		Ne
	]), Ie = (0, Z.useMemo)(() => ({
		ref: void 0,
		show: P,
		hide: ve,
		isOpen: p,
		id: d,
		render: Pe
	}), [
		P,
		ve,
		p,
		d,
		Pe
	]);
	return t === "context" ? Fe : Ie;
}
function Um(e) {
	return Hm(e);
}
var Z, Wm, Gm, Km, qm, Jm, Ym, Xm, Zm, Qm, $m = o((() => {
	Z = /* @__PURE__ */ u(f(), 1), D(), Wm = g(), lu(), vu(), Cu(), Wu(), Zu(), $u(), ed(), Wf(), $f(), bf(), Lf(), rp(), Op(), Hp(), am(), lm(), x(), dm(), yi(), ym(), xd(), ad(), Nu(), Gm = Ro(), Km = {
		keoZOQ: "x1vhfslr",
		k1K539: "x119uzjn",
		$$css: !0
	}, qm = {
		keoZOQ: "x1lhixnp",
		k1K539: "xlm3tn6",
		$$css: !0
	}, Jm = {
		k71WvV: "xa3ewmy",
		$$css: !0
	}, Ym = {
		keTefX: "x1cytvie",
		$$css: !0
	}, Xm = {
		keyboardCap: (e, t, n) => [{
			"--_layer-keyboard-max-block-size": e == null ? e : "x1ex41ac",
			"--_layer-keyboard-overflow": t == null ? t : "xypflj0",
			"--_layer-keyboard-inset-block-end": n == null ? n : "xihxjaz",
			$$css: !0
		}, {
			"--x---_layer-keyboard-max-block-size": e ?? void 0,
			"--x---_layer-keyboard-overflow": t ?? void 0,
			"--x---_layer-keyboard-inset-block-end": n ?? void 0
		}],
		scrollsOnOverflow: {
			kORKVm: "x1odjw0f",
			$$css: !0
		},
		base: {
			keoZOQ: "xdj266r",
			k1K539: "xat24cr",
			keTefX: "x1lziwak",
			k71WvV: "x14z9mp",
			kLKAdn: "xexx8yu",
			kGO01o: "x18d9i69",
			kZCmMZ: "x1c1uobl",
			kwRFfy: "xyri2b",
			kMzoRj: "xc342km",
			ksu8eU: "xng3xce",
			kVQacm: "x1rea2x4",
			kWkggS: "xjbqb8w",
			$$css: !0
		},
		fixed: {
			kVAEAm: "xixxii4",
			$$css: !0
		},
		placementBelow: (e) => [Km, { "--x-marginBlockStart": ((e) => typeof e == "number" ? e + "px" : e ?? void 0)(e) }],
		placementAbove: (e) => [qm, { "--x-marginBlockEnd": ((e) => typeof e == "number" ? e + "px" : e ?? void 0)(e) }],
		placementEnd: (e) => [
			Jm,
			{
				keTefX: e == null ? e : "x4lel18",
				$$css: !0
			},
			{ "--x-marginInlineStart": ((e) => typeof e == "number" ? e + "px" : e ?? void 0)(e) }
		],
		placementStart: (e) => [
			Ym,
			{
				k71WvV: e == null ? e : "x1c9tiao",
				$$css: !0
			},
			{ "--x-marginInlineEnd": ((e) => typeof e == "number" ? e + "px" : e ?? void 0)(e) }
		],
		farBelow: {
			k1K539: "x119uzjn",
			$$css: !0
		},
		farAbove: {
			keoZOQ: "x1lhixnp",
			$$css: !0
		},
		farEnd: {
			k71WvV: "xa3ewmy",
			$$css: !0
		},
		farStart: {
			keTefX: "x1cytvie",
			$$css: !0
		},
		viewportFit: {
			kB7OPa: "x9f619",
			ks0D6T: "xc0b1yq",
			kskxy: "x3v4n1",
			$$css: !0
		},
		gutterInlineEnd: {
			k71WvV: "x144kxal",
			$$css: !0
		},
		gutterInlineStart: {
			keTefX: "xpdk1p0",
			$$css: !0
		},
		gutterBlockEnd: {
			k1K539: "x3z50q0",
			$$css: !0
		},
		gutterBlockStart: {
			keoZOQ: "x1j6tnbc",
			$$css: !0
		}
	}, Zm = 150, Qm = () => null;
}));
// node_modules/@astryxdesign/core/dist/utils/scrollView.js
function eh(e) {
	let t = e.trim().split(/\s+/);
	return t.includes("auto") || t.includes("manipulation") ? {
		x: !0,
		y: !0
	} : t.includes("none") ? {
		x: !1,
		y: !1
	} : {
		x: t.some((e) => e === "pan-x" || e === "pan-left" || e === "pan-right"),
		y: t.some((e) => e === "pan-y" || e === "pan-up" || e === "pan-down")
	};
}
function th(e, t) {
	let n = e.defaultView;
	if (n == null) return "hidden";
	for (let r of [e.documentElement, e.body]) {
		if (r == null) continue;
		let e = n.getComputedStyle(r), i = t === "x" ? e.overflowX : e.overflowY;
		if (i === "hidden" || i === "clip") return "hidden";
	}
	return "auto";
}
function nh(e, t) {
	return t === "y" ? e.scrollHeight - e.clientHeight > ah : e.scrollWidth - e.clientWidth > ah;
}
function rh(e, { readsTouchAction: t = !0 } = {}) {
	let n = e.ownerDocument, r = n.defaultView;
	if (r == null) return !1;
	let i = n.scrollingElement ?? n.documentElement, a = !0, o = !0;
	for (let s = e; s != null;) {
		if (td(s)) {
			let e = r.getComputedStyle(s);
			if (t) {
				let t = eh(e.touchAction || "auto");
				a &&= t.x, o &&= t.y;
			}
			if (s === i || s === n.documentElement) break;
			if (o && ih.has(e.overflowY) && nh(s, "y") || a && ih.has(e.overflowX) && nh(s, "x")) return !0;
			if (e.position === "fixed") return !1;
		}
		s = yd(s);
	}
	return o && ih.has(th(n, "y")) && nh(i, "y") || a && ih.has(th(n, "x")) && nh(i, "x");
}
var ih, ah, oh = o((() => {
	xd(), ad(), ih = /* @__PURE__ */ new Set([
		"auto",
		"scroll",
		"overlay"
	]), ah = 1;
}));
// node_modules/@astryxdesign/core/dist/Layer/outsidePress.js
function sh(e) {
	ch.set(e, (ch.get(e) ?? 0) + 1);
}
var ch, lh = o((() => {
	f(), Mn(), ch = An("layer/outside-press/outside-dismissals", 1);
}));
// node_modules/@astryxdesign/core/dist/Layer/layerSurfacePress.js
function uh(e) {
	if (e == null) return;
	fh.add(e);
	let t = e.parentElement;
	t?.hasAttribute("popover") && fh.add(t);
}
function dh(e) {
	return fh.has(e);
}
var fh, ph = o((() => {
	Mn(), fh = jn("layer/layer-surface-press/surfaces", 1);
}));
// node_modules/@astryxdesign/core/dist/utils/safeUrl.js
function mh(e) {
	return e.replace(/[\x00-\x1f\x7f]/g, "").trim();
}
function hh(e) {
	return e.toLowerCase().replace(/^([a-z][a-z\d+.-]*:) +/, "$1");
}
function gh(e) {
	let t = mh(e), n = hh(t);
	return n.startsWith("javascript:") || n.startsWith("vbscript:") || n.startsWith("data:text/html") ? null : t;
}
function _h(e) {
	return gh(e) !== null;
}
function vh(e) {
	if (e == null) return !0;
	if (typeof e == "string") return _h(e);
	if (typeof e != "object") return !1;
	let { pathname: t, href: n, protocol: r, host: i, hostname: a } = e;
	for (let e of [
		t,
		n,
		r,
		i,
		a
	]) if (e != null && typeof e != "string") return !1;
	if (typeof t == "string" && !_h(t) || typeof n == "string" && !_h(n)) return !1;
	if (typeof r == "string" && r !== "") {
		let e = mh(r), n = e.endsWith(":") ? e : `${e}:`;
		if (!_h(n) || !_h(`${n}${i || a || ""}${typeof t == "string" ? t : ""}`)) return !1;
	}
	return !0;
}
var yh = o((() => {})), bh, xh = o((() => {
	bh = "data-astryx-menu-press";
})), Sh, Ch = o((() => {
	Sh = {
		duration: "200ms",
		easing: "cubic-bezier(0.42, 0, 0.58, 1)"
	};
}));
// node_modules/@astryxdesign/core/dist/motion/themeTiming.js
function wh(e) {
	return rf("duration", e.transitionDuration.split(",")[0] ?? "");
}
function Th(e) {
	return e.transitionTimingFunction.split(/,(?![^(]*\))/)[0] ?? "";
}
function Eh(e) {
	return af(Th(e));
}
function Dh(e, { duration: t, easing: n }) {
	let r = t == null ? null : rf("duration", t), i = n == null ? null : af(n), a = e.ownerDocument, o = a.defaultView, s = t != null && r == null, c = n != null && i == null;
	if (o == null || !s && !c) return {
		ms: r,
		points: i
	};
	let l = a.createElement("span");
	l.style.setProperty("display", "none", "important");
	let u = (e, t) => (l.style.setProperty(e, t, "important"), l.style.getPropertyValue(e) !== ""), d = s && u("transition-duration", t), f = c && u("transition-timing-function", n);
	(a.body ?? a.documentElement).append(l);
	try {
		let e = o.getComputedStyle(l);
		return {
			ms: d ? wh(e) : r,
			points: f ? Eh(e) : i
		};
	} finally {
		l.remove();
	}
}
function Oh(e, t) {
	let n = e.getPropertyValue(t).trim();
	if (n !== "") return n;
	let r = {};
	for (let [t, n] of Object.entries(Ah)) r[t] = e.getPropertyValue(t).trim() || n;
	return Oe(r)[t] ?? "";
}
function kh(e, { duration: t, easing: n }) {
	let r = e.ownerDocument.defaultView?.getComputedStyle(e);
	return r == null ? {
		ms: null,
		points: null
	} : Dh(e, {
		duration: t == null ? void 0 : Oh(r, t),
		easing: n == null ? void 0 : Oh(r, n)
	});
}
var Ah, jh = o((() => {
	df(), ke(), Ah = {
		"--duration-fast-min": "130ms",
		"--duration-fast": "175ms",
		"--duration-fast-max": "230ms",
		"--duration-medium-min": "310ms",
		"--duration-medium": "410ms",
		"--duration-medium-max": "550ms",
		"--duration-slow-min": "730ms",
		"--duration-slow": "975ms",
		"--duration-slow-max": "1300ms",
		"--duration-exit": "var(--duration-fast)",
		"--ease-standard": "cubic-bezier(0.24, 1, 0.4, 1)",
		"--ease-entrance": "cubic-bezier(0.24, 1, 0.4, 1)",
		"--ease-move": "cubic-bezier(0.24, 1, 0.4, 1)",
		"--ease-exit": "cubic-bezier(0.3, 0, 0.6, 0.6)"
	};
}));
// node_modules/@astryxdesign/core/dist/utils/inputAge.js
function Mh(e) {
	return (Y(e) ? (nd(e) ? e : e.ownerDocument)?.defaultView : e?.view)?.performance ?? (typeof performance > "u" ? null : performance);
}
function Nh(e, t) {
	if (!(t == null || !Number.isFinite(t) || t <= 0)) return e != null && Math.abs(Date.now() - t) < Math.abs(e.now() - t) ? e.now() - (Date.now() - t) : t;
}
function Ph(e, t) {
	let n = Mh(t), r = Nh(n, e);
	return n == null || r == null ? 0 : Math.max(0, n.now() - r);
}
var Fh = o((() => {
	ad();
})), Ih = o((() => {
	f(), uo();
}));
// node_modules/@astryxdesign/core/dist/privateAttributes/pressBox.stylex.js
function Lh(e) {
	return Array.from(e.querySelectorAll(`[${Rh}]`)).filter((t) => t.closest(zh) === e);
}
var Rh, zh, Bh = o((() => {
	Rh = "data-astryx-press-box", zh = "[data-astryx-pressable]";
}));
// node_modules/@astryxdesign/core/dist/utils/isApplePlatform.js
function Vh() {
	if (typeof navigator > "u") return !1;
	let e = "userAgentData" in navigator ? navigator.userAgentData : null;
	if (e && typeof e == "object" && "platform" in e) {
		let t = e.platform, n = typeof t == "string" ? t.trim() : "";
		if (n !== "" && n.toLowerCase() !== "unknown") return /mac/i.test(n);
	}
	return /Mac|iPhone|iPad|iPod/.test(navigator.platform ?? "");
}
var Hh = o((() => {}));
// node_modules/@astryxdesign/core/dist/utils/primaryClick.js
function Uh(e) {
	return e.button === 0 && !(e.ctrlKey && Vh());
}
var Wh = o((() => {
	Hh();
}));
// node_modules/@astryxdesign/core/dist/privateAttributes/pressHoldsDrag.stylex.js
function Gh(e) {
	return e.hasAttribute(Kh);
}
var Kh, qh = o((() => {
	Kh = "data-astryx-press-holds-drag";
}));
// node_modules/@astryxdesign/core/dist/privateAttributes/pressGroupItem.stylex.js
function Jh(e) {
	return { [Xh]: e.join(" ") };
}
function Yh(e, t = null) {
	let n = e.closest(`[${Xh}]`);
	return n == null ? !1 : t == null || (n.getAttribute(Xh) ?? "").split(" ").includes(t);
}
var Xh, Zh = o((() => {
	Xh = "data-astryx-press-group-item";
}));
// node_modules/@astryxdesign/core/dist/utils/pressFeedback.js
function Qh(e) {
	let t = Wg;
	Wg = null, t?.end(e);
}
function $h(e) {
	let t = kh(e, { duration: "--duration-exit" }).ms ?? gd, n = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, r = rf("duration", Sh.duration);
	return n && r != null ? Math.min(t, r) : t;
}
function eg(e) {
	return typeof e.getAnimations == "function" ? e.getAnimations({ subtree: !0 }).filter((t) => {
		let n = t.effect, r = n?.target ?? null;
		return n == null || r == null || !("animationName" in t) || r !== e && r.closest("[data-astryx-pressable]") !== e || !Number.isFinite(Number(n.getComputedTiming().endTime)) ? !1 : t.playState !== "finished";
	}) : [];
}
function tg(e, t, n) {
	let r = !0, i = setTimeout(() => {
		let t = eg(e);
		t.length === 0 ? n() : Promise.allSettled(t.map(async (e) => e.finished)).then(() => {
			r && n();
		});
	}, t);
	return () => {
		r = !1, clearTimeout(i);
	};
}
function ng(e, t) {
	t === "none" ? e.removeAttribute(Rg) : e.getAttribute("data-astryx-press") !== t && e.setAttribute(Rg, t);
}
function rg(e) {
	e.live?.timer != null && (e.live.timer(), e.live.timer = null);
}
function ig(e, t, n = 0) {
	let r = e.live;
	if (r == null) return;
	let i = t.gesture.phase !== r.gesture.phase;
	if ((t.timer != null || i) && rg(e), r.gesture = t.gesture, ng(r.element, t.paint), t.gesture.phase === "idle") e.live = null;
	else if (t.timer != null) {
		let i = t.timer, a = () => {
			e.live != null && (e.live.timer = null), ig(e, md(e.live?.gesture ?? hd(), { kind: $g[i] }));
		};
		if (i === "fade") r.timer = tg(r.element, $h(r.element), a);
		else {
			let e = i === "onset" ? Math.max(0, Qg.onset - n) : Qg[i], t = setTimeout(a, e);
			r.timer = () => clearTimeout(t);
		}
	}
}
function ag(e) {
	if (!(e instanceof Element)) return null;
	let t = e.closest(`[${Lg}]`);
	return !(t instanceof HTMLElement) || t.matches(Bg) ? null : t;
}
function og(e) {
	return Date.now() - Jg >= 150 ? !1 : Yg instanceof Node && Yg.contains(e);
}
function sg(e) {
	e.live?.gesture.phase === "dead" && (rg(e), e.live = null);
}
function cg(e) {
	let t = e.live;
	t != null && (rg(e), t.element.removeAttribute(Rg), e.live = null, e === Kg && Fg(!1));
}
function lg(e) {
	Ug.live?.element === e && cg(Ug), Kg.live?.element === e && cg(Kg);
}
function ug(e, t) {
	e.live?.element === t && cg(e);
}
function dg() {
	return typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function fg(e) {
	let t = ag(e);
	return t != null && pg(t);
}
function pg(e) {
	return Lh(e).length > 0;
}
function mg(e, t) {
	let n = ag(e);
	return n == null || n.closest(Hg) != null || t != null && Yh(n, "mouse") || t == null && n !== e ? null : n;
}
function hg(e, t) {
	cg(Kg);
	let n = mg(e, t);
	n != null && (ug(Ug, n), Kg.live = {
		element: n,
		gesture: hd(),
		pointerId: t,
		timer: null
	}, Fg(t == null), ig(Kg, md(Kg.live.gesture, { kind: "buttonDown" })));
}
function gg(e) {
	return pg(e) && !dg() && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function _g() {
	Fg(!1), Kg.live != null && (gg(Kg.live.element) ? vg() : ig(Kg, md(Kg.live.gesture, { kind: "up" })));
}
function vg() {
	Fg(!1), Kg.live != null && (ig(Kg, md(Kg.live.gesture, { kind: "cancel" })), sg(Kg));
}
function yg(e) {
	if (e.pointerType === "mouse") {
		(dg() ? e.button === 0 : Uh(e) && fg(e.target)) && hg(e.target, e.pointerId);
		return;
	}
	if (e.pointerType === "pen" && !Uh(e) && fg(e.target)) return;
	if (Mg(), Qh(!1), Ug.live != null) {
		if (Ug.live.gesture.phase !== "fading" && Ug.live.gesture.phase !== "flash") {
			cg(Ug);
			return;
		}
		cg(Ug);
	}
	let t = ag(e.target), n = e.pointerType === "pen" && t != null && pg(t), r = t != null && !n && og(t);
	if (Xg = Date.now(), Zg = e.target instanceof Node ? e.target : null, t == null || Yh(t, e.pointerType)) return;
	let i = Gg?.start(t, e.target) ?? null, a = r ? null : {
		element: t,
		gesture: hd(),
		pointerId: e.pointerId,
		timer: null
	};
	i != null && (Wg = {
		pointerId: e.pointerId,
		live: a,
		end: i
	}), a != null && (ug(Kg, t), Ug.live = a, ig(Ug, md(a.gesture, {
		kind: "down",
		x: e.clientX,
		y: e.clientY,
		delayed: !n && rh(t)
	}), Ph(e.timeStamp, e)));
}
function bg(e) {
	let t = Ug.live;
	t == null || t.pointerId != null && e.pointerId !== t.pointerId || Gh(t.element) || ig(Ug, md(t.gesture, {
		kind: "move",
		x: e.clientX,
		y: e.clientY
	}));
}
function xg(e) {
	if (e.pointerType === "mouse") {
		Kg.live != null && Kg.live.pointerId === e.pointerId && _g();
		return;
	}
	if (Xg = Date.now(), e.target instanceof Node && (Zg = e.target), Wg != null && Wg.pointerId === e.pointerId) {
		let e = Wg.live;
		Qh(e != null && Ug.live === e && e.gesture.phase !== "dead");
	}
	let t = Ug.live;
	if (t == null || t.pointerId != null && e.pointerId !== t.pointerId) return;
	let n = e.pointerType === "pen" && gg(t.element) ? "cancel" : "up";
	ig(Ug, md(t.gesture, { kind: n })), sg(Ug);
}
function Sg(e) {
	let t = e;
	if (t?.pointerType === "mouse") {
		Kg.live != null && Kg.live.pointerId === t.pointerId && vg();
		return;
	}
	t?.pointerId != null && Wg?.pointerId === t.pointerId && Qh(!1);
	let n = Ug.live;
	n != null && (ig(Ug, md(n.gesture, { kind: "cancel" })), sg(Ug));
}
function Cg() {
	Sg(), vg();
}
function wg(e) {
	let t = e.target instanceof Node ? e.target : document;
	Date.now() - Xg < 3e3 && Zg != null && t.contains(Zg) && (Jg = Date.now(), Yg = t);
	let n = Ug.live;
	n != null && (t === document || t.contains(n.element)) && Sg();
}
function Tg(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement && Vg.has(e.type);
}
function Eg(e) {
	return e instanceof Element && Yh(e);
}
function Dg(e) {
	e.key !== " " || e.repeat || e.isComposing || e.defaultPrevented || !Tg(e.target) || !(dg() || Eg(e.target)) || hg(e.target, null);
}
function Og(e) {
	e.key === " " && Kg.live != null && Kg.live.pointerId == null && _g();
}
function kg() {
	Kg.live != null && Kg.live.pointerId == null && _g();
}
function Ag() {
	document.visibilityState === "hidden" && (Qh(!1), cg(Ug), cg(Kg));
}
function jg(e) {
	e !== (t_ != null) && (e ? t_ = wu(window, "touchcancel", Sg) : (t_?.(), t_ = null));
}
function Mg() {
	n_ ?? (n_ = ho(window, jg), jg(fo(window)));
}
function Ng() {
	e_ = [
		wu(window, "pointerdown", yg),
		wu(window, "pointermove", bg),
		wu(window, "pointerup", xg),
		wu(window, "pointercancel", Sg),
		wu(window, "dragstart", Cg),
		wu(window, "scroll", wg),
		wu(window, "visibilitychange", Ag)
	], window.addEventListener("keydown", Dg, i_);
}
function Pg() {
	Qh(!1), Gg?.endWaits();
	for (let e of e_.splice(0)) e();
	n_?.(), n_ = null, jg(!1), window.removeEventListener("keydown", Dg), Fg(!1);
}
function Fg(e) {
	e !== a_ && (a_ = e, e ? (window.addEventListener("keyup", Og, i_), window.addEventListener("blur", kg, r_)) : (window.removeEventListener("keyup", Og), window.removeEventListener("blur", kg, r_)));
}
function Ig() {
	if (typeof window > "u") return () => void 0;
	qg === 0 && Ng(), qg += 1;
	let e = !1;
	return () => {
		e || (e = !0, --qg, qg > 0 || (Pg(), cg(Ug), cg(Kg), Jg = 0, Yg = null, Xg = 0, Zg = null));
	};
}
var Lg, Rg, zg, Bg, Vg, Hg, Ug, Wg, Gg, Kg, qg, Jg, Yg, Xg, Zg, Qg, $g, e_, t_, n_, r_, i_, a_, o_ = o((() => {
	xh(), vd(), go(), Ch(), df(), jh(), Nu(), oh(), Fh(), Ih(), Bh(), Wh(), qh(), Zh(), Lg = "data-astryx-pressable", Rg = "data-astryx-press", zg = { [Lg]: "" }, Bg = ":disabled, [aria-disabled=\"true\"]", Vg = /* @__PURE__ */ new Set([
		"button",
		"image",
		"reset",
		"submit"
	]), Hg = `[${bh}]`, Ug = { live: null }, Wg = null, Gg = null, Kg = { live: null }, qg = 0, Jg = 0, Yg = null, Xg = 0, Zg = null, Qg = {
		fade: gd,
		flash: 100,
		onset: 150
	}, $g = {
		fade: "fadeEnd",
		flash: "flashEnd",
		onset: "onset"
	}, e_ = [], t_ = null, n_ = null, r_ = {
		capture: !0,
		passive: !0
	}, i_ = { passive: !0 }, a_ = !1;
}));
// node_modules/@astryxdesign/core/dist/hooks/useClickableContainer.js
function s_(e) {
	return e.matches(__) && !e.matches(v_);
}
function c_(e, t, n = s_) {
	let r = e;
	for (; r != null && r !== t && r !== document.body;) {
		if (n(r)) return r;
		r = r.parentElement;
	}
	return null;
}
function l_(e, t) {
	return c_(e, t, u_) != null;
}
function u_(e) {
	return s_(e) || dh(e);
}
function d_(e, t, n) {
	let r = e.target;
	t != null && (e.pointerType === "touch" || Lh(t).length !== 0) && r instanceof Element && r !== e.currentTarget && l_(r, t) && n?.contains(r) !== !0 && lg(t);
}
function f_(e) {
	if (typeof document > "u" || !("getSelection" in document)) return !1;
	let t = document.getSelection();
	return t == null || t.isCollapsed ? !1 : e.contains(t.anchorNode);
}
function p_(e) {
	let { containerRef: t } = e;
	return (0, h_.useEffect)(() => {
		let e = t.current;
		e && e.setAttribute(g_, "true");
	}, [t]), m_(e);
}
function m_({ containerRef: e, interactiveRef: t, onClick: n, href: r, target: i, disabled: a = !1 }) {
	return {
		onClick: (0, h_.useCallback)((o) => {
			if (a) return;
			let s = e.current;
			if (!s || f_(s)) return;
			let c = o.target;
			if (c instanceof Element && !(c !== o.currentTarget && l_(c, s)) && (n?.(o), !o.defaultPrevented && (r != null && _h(r) && (i === "_blank" || o.ctrlKey || o.metaKey ? window.open(r, "_blank", "noopener") : t?.current ? t.current.click() : window.location.href = r), r == null && n == null && t?.current))) {
				let e = new MouseEvent("click", {
					bubbles: o.bubbles,
					cancelable: o.cancelable,
					ctrlKey: o.ctrlKey,
					metaKey: o.metaKey,
					shiftKey: o.shiftKey,
					altKey: o.altKey,
					button: o.button
				});
				t.current.dispatchEvent(e), o.stopPropagation();
			}
		}, [
			e,
			t,
			n,
			r,
			i,
			a
		]),
		onMouseUp: (0, h_.useCallback)((t) => {
			if (a) return;
			let n = e.current;
			if (!n) return;
			let i = t.target;
			i instanceof Element && t.button === 1 && r != null && _h(r) && (i === t.currentTarget || !l_(i, n)) && window.open(r, "_blank", "noopener");
		}, [
			e,
			r,
			a
		]),
		onPointerDown: (0, h_.useCallback)((n) => {
			a || d_(n, e.current, t?.current ?? null);
		}, [
			e,
			t,
			a
		])
	};
}
var h_, g_, __, v_, y_ = o((() => {
	h_ = /* @__PURE__ */ u(f(), 1), ph(), yh(), o_(), Bh(), g_ = "data-pressable-container", __ = [
		"button",
		"a",
		"input",
		"select",
		"textarea",
		"[role=\"button\"]",
		"[role=\"link\"]",
		"[role=\"checkbox\"]",
		"[role=\"radio\"]",
		"[role=\"switch\"]",
		"[role=\"tab\"]",
		"[role=\"menuitem\"]",
		"[role=\"option\"]",
		"[role=\"combobox\"]",
		"[role=\"listbox\"]",
		"[role=\"slider\"]",
		"[role=\"spinbutton\"]",
		`[${g_}]`
	].join(","), v_ = "[aria-readonly=\"true\"]";
}));
// node_modules/@astryxdesign/core/dist/utils/pressDisabled.js
function b_(e) {
	if (e.getAttribute("aria-disabled") === "true") return !0;
	try {
		return e.matches(":disabled");
	} catch {
		return !1;
	}
}
var x_ = o((() => {}));
// node_modules/@astryxdesign/core/dist/utils/interactionModality.js
function S_(e) {
	let t = e, n = t[j_];
	if (n != null) return n;
	let r = {
		modality: "keyboard",
		isTextEntrySincePointer: !1,
		isListening: !1,
		onPointerDown: () => {
			r.modality = "pointer", r.isTextEntrySincePointer = !0;
		},
		onKeyDown: (e) => {
			e.metaKey || e.altKey || e.ctrlKey || (r.modality = "keyboard", C_(e) || (r.isTextEntrySincePointer = !1));
		}
	};
	return Object.defineProperty(t, j_, { value: r }), r;
}
function C_(e) {
	let t = typeof e.composedPath == "function" ? e.composedPath()[0] : e.target;
	if (!jd(t instanceof Element ? t : null)) return !1;
	let n = typeof e.key == "string" ? e.key : "";
	return e.isComposing === !0 || [...n].length === 1 || M_.has(n);
}
function w_(e, t, n) {
	t.isListening !== n && (t.isListening = n, n ? (e.addEventListener("pointerdown", t.onPointerDown, {
		capture: !0,
		passive: !0
	}), e.addEventListener("keydown", t.onKeyDown, {
		capture: !0,
		passive: !0
	})) : (e.removeEventListener("pointerdown", t.onPointerDown, { capture: !0 }), e.removeEventListener("keydown", t.onKeyDown, { capture: !0 })));
}
function T_() {
	return typeof document > "u" || w_(document, S_(document), !0), () => {};
}
function E_(e) {
	if (typeof document < "u" && e === document) return T_();
	let t = S_(e);
	t.consumers = (t.consumers ?? 0) + 1, w_(e, t, !0);
	let n = !1;
	return () => {
		n || (n = !0, t.consumers = (t.consumers ?? 1) - 1, t.consumers === 0 && w_(e, t, !1));
	};
}
function D_(e, t = !0) {
	return (0, A_.useEffect)(() => t ? T_() : void 0, [t]), (0, A_.useEffect)(() => {
		let n = e.current?.ownerDocument;
		if (!(!t || n == null || typeof document < "u" && n === document)) return E_(n);
	}), (0, A_.useCallback)(() => O_(e.current), [e]);
}
function O_(e) {
	let t = e == null ? null : e.nodeType === 9 ? e : e.ownerDocument;
	return t == null ? typeof document > "u" ? "keyboard" : S_(document).modality : S_(t).modality;
}
function k_(e) {
	let t = e == null ? typeof document > "u" ? null : document : e.nodeType === 9 ? e : e.ownerDocument;
	if (t == null) return !1;
	let n = S_(t);
	return n.isTextEntrySincePointer ?? n.modality === "pointer";
}
var A_, j_, M_, N_ = o((() => {
	A_ = /* @__PURE__ */ u(f(), 1), Rd(), j_ = Symbol.for("@astryxdesign/core/interaction-modality/v1"), M_ = /* @__PURE__ */ new Set([
		"Backspace",
		"CapsLock",
		"Dead",
		"Delete",
		"Enter",
		"Process",
		"Shift",
		"Unidentified"
	]);
}));
// node_modules/@astryxdesign/core/dist/Layer/useTouchTrigger.js
function P_() {
	let [e] = (0, V_.useState)(F_);
	return (0, V_.useEffect)(() => () => e.forget(), [e]), e;
}
function F_() {
	let e = null, t = null, n = () => {
		e?.(), e = null;
	};
	return {
		press(r, i, a) {
			if (n(), !H_.has(r.pointerType)) return !1;
			if (i == null) return !0;
			let o = Bu();
			t = o;
			let s = () => {
				i.removeEventListener("click", c), i.removeEventListener("pointercancel", s), e === s && (e = null);
			}, c = (e) => {
				s(), Bu() === o && a(e);
			};
			return i.addEventListener("click", c), i.addEventListener("pointercancel", s), e = s, !0;
		},
		forget: n,
		isTouchPressCurrent: () => e != null && t === Bu()
	};
}
function I_(e) {
	if (b_(e)) return !1;
	let t = e.getAttribute("role");
	if (t != null && t !== "") return U_.has(t);
	switch (e.tagName) {
		case "LABEL": {
			let t = e.control;
			return t == null || !b_(t);
		}
		case "BUTTON":
		case "INPUT":
		case "SELECT":
		case "SUMMARY":
		case "TEXTAREA": return !0;
		case "A":
		case "AREA": return e.hasAttribute("href");
		default: return z_(e);
	}
}
function L_(e) {
	if (b_(e)) return !0;
	if (e.tagName === "LABEL") {
		let t = e.control;
		return t != null && b_(t);
	}
	return !1;
}
function R_(e) {
	let t = c_(e, null, (e) => s_(e) || e.tagName === "LABEL" || b_(e));
	return t != null && L_(t);
}
function z_(e) {
	if (e.isContentEditable === !0) return !0;
	let t = e.getAttribute("contenteditable");
	return t != null && t !== "false";
}
function B_(e, t, n = !1) {
	let { touchTrigger: r, isEnabled: i, isControlled: a, isOpen: o, layerId: s, triggerRef: c, show: l, hide: u } = e, d = (0, V_.useRef)(!1), f = (0, V_.useRef)(o);
	f.current = o;
	let p = (0, V_.useRef)(u);
	p.current = u;
	let m = (0, V_.useRef)(s);
	m.current = s;
	let h = (0, V_.useRef)(t);
	h.current = t;
	let g = (0, V_.useRef)(!1), _ = (0, V_.useRef)(null), v = (0, V_.useRef)([]), y = P_();
	D_(c);
	let b = (0, V_.useCallback)(() => {
		g.current = !1;
		let e = _.current;
		if (e != null) {
			_.current = null;
			for (let t of v.current) t.removeEventListener("pointerup", e, !0), t.removeEventListener("pointercancel", e, !0);
			v.current = [];
		}
	}, []), x = (0, V_.useCallback)(() => {
		if (g.current = !0, _.current != null) return;
		let e = c.current?.ownerDocument ?? document, t = e === document ? [document] : [document, e], n = (e) => {
			let n = e.target;
			if (n != null) {
				if (e.type === "pointerup" && c.current?.contains(n) === !0) return;
				if (t.some((e) => e.getElementById(m.current)?.contains(n) === !0)) {
					e.type === "pointerup" && h.current?.();
					return;
				}
			}
			b(), n != null && sh(n.ownerDocument ?? document), p.current();
		};
		_.current = n, v.current = t;
		for (let e of t) e.addEventListener("pointerup", n, !0), e.addEventListener("pointercancel", n, !0);
	}, [c, b]);
	(0, V_.useEffect)(() => b, [b]);
	let S = (0, V_.useCallback)(() => d.current && k_(c.current), [c]), C = (0, V_.useCallback)((e) => {
		d.current = e.pointerType === "touch";
	}, []), w = (0, V_.useRef)(() => {});
	w.current = (e) => {
		let t = c.current, a = td(e?.target) ? e.target : null;
		if (n && a != null && id(t)) {
			let e = Md(a, t);
			if (e != null && e !== t && !R_(a)) return;
		}
		(r === "auto" ? a != null && R_(a) ? "tap" : t != null && I_(t) ? "none" : "tap" : r) === "none" || !i || f.current || g.current ? (b(), u()) : (x(), l());
	};
	let T = (0, V_.useCallback)((e) => {
		let t = H_.has(e.pointerType);
		if (d.current = t, !t || a) return y.forget(), !1;
		let n = e.currentTarget instanceof Element ? e.currentTarget : c.current;
		return y.press(e, n, (e) => w.current(e)), !0;
	}, [
		a,
		c,
		y
	]), E = (0, V_.useRef)(o);
	return (0, V_.useEffect)(() => {
		E.current && !o && b(), E.current = o;
	}, [o, b]), {
		isTouchPointerRef: d,
		isTouchInteraction: S,
		handlePointerEnter: C,
		handlePointerDown: T,
		clearTapOpen: b,
		armOutsideDismiss: x,
		answerTap: (0, V_.useCallback)((e) => w.current(e), [])
	};
}
var V_, H_, U_, W_ = o((() => {
	V_ = /* @__PURE__ */ u(f(), 1), Wu(), lh(), y_(), x_(), ad(), Rd(), N_(), H_ = /* @__PURE__ */ new Set(["touch", "pen"]), U_ = /* @__PURE__ */ new Set([
		"button",
		"checkbox",
		"combobox",
		"link",
		"menuitem",
		"menuitemcheckbox",
		"menuitemradio",
		"option",
		"radio",
		"searchbox",
		"slider",
		"spinbutton",
		"switch",
		"tab",
		"textbox"
	]);
}));
// node_modules/@astryxdesign/core/dist/hooks/useAnnounce.js
function G_(e) {
	return () => {
		let t = e.withdraw;
		e.withdraw = null, t?.();
	};
}
function K_(e) {
	let t = Q.clearTimers[e];
	t != null && (clearTimeout(t), Q.clearTimers[e] = null);
}
function q_(e) {
	let t = Q.pendingFrames[e];
	t != null && (cancelAnimationFrame(t), Q.pendingFrames[e] = null), Q.pendingMessages[e] = [];
}
function J_(e, t) {
	K_(e), Q.clearTimers[e] = setTimeout(() => {
		Q.clearTimers[e] = null, t.textContent = "";
	}, gv);
}
function Y_(e) {
	let t = document.createElement("div");
	return t.setAttribute(mv, e), t.setAttribute("aria-live", e), t.setAttribute("aria-atomic", "true"), t.setAttribute("role", e === "assertive" ? "alert" : "status"), t.style.cssText = hv, document.body.appendChild(t), t;
}
function X_() {
	return typeof document > "u" ? null : Q.regions ? (Q.regions.polite.isConnected || document.body.appendChild(Q.regions.polite), Q.regions.assertive.isConnected || document.body.appendChild(Q.regions.assertive), Q.regions) : (Q.regions = {
		polite: Y_("polite"),
		assertive: Y_("assertive")
	}, Q.regions);
}
function Z_(e, t) {
	let n = X_();
	if (!n) return null;
	let r = t === "assertive" ? n.assertive : n.polite, i = Q.pendingMessages[t].find((t) => t.text === e);
	if (i != null) return i.holders += 1, Q.lastJoined = i, () => fv(i, t);
	let a = {
		text: e,
		holders: 1
	};
	return Q.pendingMessages[t].push(a), Q.lastJoined = a, Q.pendingFrames[t] ?? (r.textContent = "", Q.pendingFrames[t] = requestAnimationFrame(() => {
		Q.pendingFrames[t] = null, r.textContent = Q.pendingMessages[t].map((e) => e.text).join(" "), Q.pendingMessages[t] = [];
	})), J_(t, r), () => fv(a, t);
}
function Q_(e) {
	if (q_(e), K_(e), !Q.regions) return;
	let t = e === "assertive" ? Q.regions.assertive : Q.regions.polite;
	t.textContent = "";
}
function $_({ hasReplace: e = !1 } = {}) {
	let t = (0, pv.use)(vv), n = (0, pv.useRef)(null);
	return (0, pv.useCallback)((r, i = "polite") => {
		if (e) {
			let e = n.current;
			n.current = null, e?.();
		}
		let a;
		t != null && Q.modalRoute != null ? a = Q.modalRoute.announce(t, r, i) : r ? a = Z_(r, i) : (Q_(i), a = null), e && (n.current = a);
	}, [e, t]);
}
function ev(e) {
	return e != null && e.open && e.matches(":modal");
}
function tv(e) {
	let t = e?.closest("dialog") ?? null;
	for (; t != null;) {
		if (ev(t)) return t;
		t = t.parentElement?.closest("dialog") ?? null;
	}
	return null;
}
function nv(e, t, n = "polite") {
	return Q.modalRoute == null ? ev(e) ? lv(e, t, n) : Z_(t, n) : Q.modalRoute.announceInModal(e, t, n);
}
function rv(e) {
	e.frame != null && cancelAnimationFrame(e.frame), e.settleFrame != null && cancelAnimationFrame(e.settleFrame), e.timer != null && clearTimeout(e.timer);
}
function iv(e) {
	return ov(e).map((e) => e.text);
}
function av(e) {
	return e.messages.map((t) => ({
		text: t,
		receipts: e.receipts.get(t) ?? []
	}));
}
function ov(e) {
	let t = yv.get(e);
	return t == null ? [] : t.frame != null || t.settleFrame != null ? av(t) : [];
}
function sv(e, t) {
	return e.querySelector(`:scope > [${_v}="${t}"]`);
}
function cv(e, t) {
	let n = sv(e, t);
	return n ?? (n = document.createElement("div"), n.setAttribute(_v, t), n.setAttribute("role", t === "assertive" ? "alert" : "status"), n.setAttribute("aria-live", t), n.setAttribute("aria-atomic", "true"), n.style.cssText = hv, e.appendChild(n)), n;
}
function lv(e, t, n, r) {
	let i = cv(e, n), a = iv(i), o = a.includes(t) ? a : [...a, t], s = yv.get(i), c = a.length > 0 && s != null ? s.receipts : /* @__PURE__ */ new Map(), l = { withdraw: null };
	c.set(t, [...c.get(t) ?? [], l]), s != null && rv(s), i.textContent = "";
	let u = {
		messages: o,
		receipts: c,
		frame: null,
		settleFrame: null,
		timer: null
	};
	return u.frame = requestAnimationFrame(() => {
		u.frame = null, r != null && !r.isExposed() ? (yv.delete(i), r.redirect(av(u))) : (i.textContent = u.messages.join(" "), u.settleFrame = requestAnimationFrame(() => {
			u.settleFrame = null;
		}), u.timer = setTimeout(() => {
			i.textContent = "", yv.delete(i);
		}, gv));
	}), yv.set(i, u), l.withdraw = () => uv(i, t, l), G_(l);
}
function uv(e, t, n) {
	let r = yv.get(e);
	if (r == null || r.frame == null && r.settleFrame == null) return;
	let i = r.receipts.get(t), a = i?.indexOf(n) ?? -1;
	i == null || a < 0 || (i.splice(a, 1), i.length > 0 || (r.receipts.delete(t), r.messages = r.messages.filter((e) => e !== t), r.messages.length === 0 ? (rv(r), yv.delete(e), e.textContent = "") : r.frame ?? (e.textContent = r.messages.join(" "))));
}
function dv() {
	let e = Q.lastJoined;
	return Q.lastJoined = null, e;
}
function fv(e, t) {
	let n = Q.pendingMessages[t], r = n.indexOf(e);
	r < 0 || (--n[r].holders, n[r].holders <= 0 && n.splice(r, 1));
}
var pv, mv, hv, gv, Q, _v, vv, yv, bv = o((() => {
	pv = /* @__PURE__ */ u(f(), 1), yo(), Mn(), mv = "data-astryx-live-region", hv = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;inset-block-start:0;inset-inline-start:0;pointer-events:none;user-select:none;", gv = 2e3, Q = kn("hooks/use-announce/channel", 1, () => ({
		clearTimers: {
			polite: null,
			assertive: null
		},
		pendingFrames: {
			polite: null,
			assertive: null
		},
		pendingMessages: {
			polite: [],
			assertive: []
		},
		lastJoined: null,
		regions: null,
		modalRoute: null
	})), _v = "data-astryx-modal-live-region", vv = _o("ModalAnnounceContext", 1, null), vv.displayName = "ModalAnnounceContext", yv = An("hooks/use-announce/pending-by-region", 1);
}));
// node_modules/@astryxdesign/core/dist/hooks/useIsHydrating.js
function xv() {
	return (0, Sv.useSyncExternalStore)(Cv, wv, Tv);
}
var Sv, Cv, wv, Tv, Ev = o((() => {
	Sv = /* @__PURE__ */ u(f(), 1), Cv = () => () => {}, wv = () => !1, Tv = () => !0;
}));
// node_modules/@astryxdesign/core/dist/hooks/useAnnounceRenderedText.js
function Dv(e) {
	return Array.from(e.childNodes).map((e) => {
		if (e.nodeType === Node.TEXT_NODE) return (e.textContent ?? "").replace(/\s+/g, " ").trim();
		if (e.nodeType === Node.ELEMENT_NODE) {
			let t = e;
			return t.matches(Mv) ? "" : Ov(t);
		}
		return "";
	}).filter((e) => e !== "").join(" ");
}
function Ov(e) {
	let t = e.ownerDocument.defaultView, n = (e) => t?.getComputedStyle(e).display ?? "", r = [], i = (e, t) => {
		if (e.nodeType === Node.TEXT_NODE) {
			r.push(e.textContent ?? "");
			return;
		}
		if (e.nodeType !== Node.ELEMENT_NODE) return;
		let a = e;
		if (a.matches(Mv)) return;
		let o = n(a), s = a.matches(Nv) || o !== "" && o !== "contents" && !o.startsWith("inline") || /\b(flex|grid)\b/.test(t);
		s && r.push(" "), a.childNodes.forEach((e) => i(e, o)), s && r.push(" ");
	}, a = n(e);
	return e.childNodes.forEach((e) => i(e, a)), r.join("").replace(/\s+/g, " ").trim();
}
function kv(e, t, n, { skipFirstRender: r = !1, politeness: i = "polite", fallbackText: a, announce: o } = {}) {
	let s = $_(), c = o ?? s, l = (0, Av.useRef)(null), u = xv(), [d] = (0, Av.useState)(() => u || document.readyState !== "complete"), f = (0, Av.useRef)(!0);
	(0, Av.useEffect)(() => {
		let o = f.current;
		f.current = !1;
		let s = e.current;
		if (!t || s?.closest(Mv) || s?.checkVisibility?.() === !1) {
			l.current = null;
			return;
		}
		if (!s || r && s.parentElement?.closest(jv)) return;
		let u = r ? Dv(s) : Ov(s);
		if (u === "" && a !== void 0 && (u = (s.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((e) => {
			let t = s.ownerDocument.getElementById(e);
			return t == null ? "" : Ov(t);
		}).join(" ").replace(/\s+/g, " ").trim() || a), u === "") return;
		let p = `${n}\u0000${u}`;
		if (l.current === p) return;
		l.current = p;
		let m = o && d || document.readyState !== "complete";
		r && m || c(u, i);
	});
}
var Av, jv, Mv, Nv, Pv = o((() => {
	Av = /* @__PURE__ */ u(f(), 1), bv(), Ev(), jv = "[role=\"log\"], [role=\"status\"], [role=\"alert\"], [aria-live=\"polite\"], [aria-live=\"assertive\"]", Mv = "[aria-hidden=\"true\"], [hidden]", Nv = "p, div, li, br, h1, h2, h3, h4, h5, h6";
}));
// node_modules/@astryxdesign/core/dist/utils/mergeRefs.js
function Fv(...e) {
	return (t) => {
		let n = [];
		for (let r of e) if (typeof r == "function") {
			let e = r(t);
			n.push(typeof e == "function" ? e : () => r(null));
		} else if (r != null) {
			let e = r;
			e.current = t, n.push(() => {
				e.current = null;
			});
		}
		if (t != null && n.length > 0) return () => {
			for (let e of n) e();
		};
	};
}
var Iv = o((() => {}));
// node_modules/@astryxdesign/core/dist/hooks/useMergedRefs.js
function Lv(e, t, n, r, i, a) {
	return (0, Rv.useMemo)(() => Fv(e, t, n, r, i, a), [
		e,
		t,
		n,
		r,
		i,
		a
	]);
}
var Rv, zv = o((() => {
	Rv = /* @__PURE__ */ u(f(), 1), Iv();
})), Bv, Vv = o((() => {
	Ch(), M(), ne["--duration-fast-max"], Sh.duration, ie["--ease-standard"], Bv = {
		below: {
			kKVMdj: "x1l84h5g x2g3n7u xaqowwx",
			k44tkh: "x9uej1z x10got5w",
			kyAemX: "x128ha8g",
			kWV6AL: "xskzprw",
			k3nNDw: "x9r0mi6",
			$$css: !0
		},
		above: {
			kKVMdj: "x6nf8g9 x2g3n7u xaqowwx",
			k44tkh: "x9uej1z x10got5w",
			kyAemX: "x128ha8g",
			kWV6AL: "xskzprw",
			k3nNDw: "x9r0mi6",
			$$css: !0
		},
		end: {
			kKVMdj: "x1qvts2b xgma3tk x2g3n7u xaqowwx",
			k44tkh: "x9uej1z x10got5w",
			kyAemX: "x128ha8g",
			kWV6AL: "xskzprw",
			k3nNDw: "x9r0mi6",
			$$css: !0
		},
		start: {
			kKVMdj: "x15rl2is xrbqcvx x2g3n7u xaqowwx",
			k44tkh: "x9uej1z x10got5w",
			kyAemX: "x128ha8g",
			kWV6AL: "xskzprw",
			k3nNDw: "x9r0mi6",
			$$css: !0
		}
	};
}));
// node_modules/@astryxdesign/core/dist/Layer/LayerDepthContext.js
function Hv() {
	return (0, Uv.use)(Wv);
}
var Uv, Wv, Gv = o((() => {
	Uv = /* @__PURE__ */ u(f(), 1), yo(), Ro(), Wv = _o("LayerDepthContext", 1, 0), Wv.displayName = "LayerDepthContext";
}));
// node_modules/@astryxdesign/core/dist/utils/ime.js
function Kv(e) {
	return e.isComposing === !0 || e.keyCode === qv;
}
var qv, Jv = o((() => {
	qv = 229;
}));
// node_modules/@astryxdesign/core/dist/Layer/layerStack.js
function Yv(e) {
	let t = uy.seqByToken.get(e);
	if (t !== void 0) return t;
	let n = uy.nextSeq++;
	return uy.seqByToken.set(e, n), n;
}
function Xv(e, t) {
	if (e.depth !== t.depth) return e.depth - t.depth;
	let n = e.getContainer?.() ?? null, r = t.getContainer?.() ?? null;
	if (n != null && r != null && n !== r) {
		if (r.contains(n)) return 1;
		if (n.contains(r)) return -1;
	}
	return e.seq - t.seq;
}
function Zv(e) {
	return e.isPresent?.() ?? !0;
}
function Qv() {
	return uy.composingDocuments.size > 0;
}
function $v(e) {
	uy.composingDocuments.add(e.currentTarget);
}
function ey(e) {
	uy.composingDocuments.delete(e.currentTarget);
}
function ty(e) {
	let t = null;
	for (let n of uy.entries) n.ownerDocument === e && Zv(n) && (t == null || Xv(n, t) > 0) && (t = n);
	return t;
}
function ny(e) {
	let t = uy.entries.find((t) => t.token === e);
	return t != null && ty(t.ownerDocument) === t;
}
function ry() {
	return typeof document > "u" ? null : document;
}
function iy(e) {
	let t = e.target;
	return t == null ? null : t.nodeType === 9 ? t : t.ownerDocument;
}
function ay(e) {
	let t = ty(e);
	return t != null && (t.behavior === "block" || t.dismiss(), !0);
}
function oy(e) {
	if (e.key !== "Escape") return;
	let t = iy(e) ?? ry();
	Kv(e) ? ty(t) != null && e.preventDefault() : e.defaultPrevented || ay(t) && e.preventDefault();
}
function sy(e) {
	e.addEventListener("keydown", oy), e.addEventListener("compositionstart", $v, !0), e.addEventListener("compositionend", ey, !0), e.addEventListener("blur", ey, !0), uy.stopListeningByDocument.set(e, () => {
		e.removeEventListener("keydown", oy), e.removeEventListener("compositionstart", $v, !0), e.removeEventListener("compositionend", ey, !0), e.removeEventListener("blur", ey, !0);
	});
}
function cy(e) {
	uy.stopListeningByDocument.get(e)?.(), uy.stopListeningByDocument.delete(e), uy.composingDocuments.delete(e);
}
function ly(e) {
	let t = e.getContainer?.()?.ownerDocument ?? ry(), n = {
		...e,
		seq: Yv(e.token),
		ownerDocument: t
	};
	if (uy.entries.push(n), t != null) {
		let e = uy.layerCountByDocument.get(t) ?? 0;
		uy.layerCountByDocument.set(t, e + 1), e === 0 && sy(t);
	}
	return () => {
		let e = uy.entries.indexOf(n);
		if (e === -1 || (uy.entries.splice(e, 1), t == null)) return;
		let r = uy.layerCountByDocument.get(t) ?? 1;
		r > 1 ? uy.layerCountByDocument.set(t, r - 1) : (uy.layerCountByDocument.delete(t), cy(t));
	};
}
var uy, dy = o((() => {
	Jv(), Mn(), uy = kn("layer/layer-stack/state", 1, () => ({
		entries: [],
		seqByToken: /* @__PURE__ */ new WeakMap(),
		nextSeq: 0,
		layerCountByDocument: /* @__PURE__ */ new Map(),
		composingDocuments: /* @__PURE__ */ new Set(),
		stopListeningByDocument: /* @__PURE__ */ new Map()
	}));
}));
// node_modules/@astryxdesign/core/dist/Layer/useLayerDismissal.js
function fy(e) {
	return py(e, null);
}
function py(e, t) {
	let { isActive: n, onDismiss: r, escapeBehavior: i = "close", getContainer: a, isPresent: o, isEnabled: s = !0 } = e, c = Hv(), l = (0, my.useRef)({}), u = (0, my.useRef)(!1), d = (0, my.useRef)(r), f = (0, my.useRef)(a), p = (0, my.useRef)(o);
	(0, my.useEffect)(() => {
		d.current = r, f.current = a, p.current = o;
	});
	let m = n && s;
	return (0, my.useEffect)(() => {
		if (!m) u.current = !1;
		else return u.current ||= (l.current = {}, !0), ly({
			token: l.current,
			depth: c,
			behavior: i,
			getContainer: () => f.current?.() ?? null,
			isPresent: () => p.current?.() ?? !0,
			dismiss: () => d.current()
		});
	}, [
		m,
		c,
		i,
		t
	]), { shouldDismissOnCloseRequest: (0, my.useCallback)(() => m && !Qv() && ny(l.current), [m]) };
}
var my, hy = o((() => {
	my = /* @__PURE__ */ u(f(), 1), Gv(), dy();
}));
// node_modules/@astryxdesign/core/dist/Tooltip/useTooltip.js
function gy(e = {}) {
	let { placement: t = "above", alignment: n = "center", delay: r = 200, hideDelay: i = 0, focusTrigger: a = "auto", touchTrigger: o = "auto", isEnabled: s = !0, isOpen: c, isDefaultOpen: l = !1, onShow: u, onHide: d } = e, { ref: f, anchorId: p, show: m, hide: h, isOpen: g, id: _, render: v } = Um({
		mode: "context",
		onShow: u,
		onHide: d,
		keepsAnchorClear: !0
	}), y = yy.container, b = (0, $.useRef)(null), x = (0, $.useRef)(null), S = (0, $.useRef)(null), C = (0, $.use)(Xl), w = (0, $.useRef)(s);
	w.current = s;
	let T = (0, $.useRef)(0);
	s || (T.current += 1);
	let E = (0, $.useCallback)(() => {
		b.current &&= (clearTimeout(b.current), null), x.current &&= (clearTimeout(x.current), null);
	}, []), D = (0, $.useCallback)(() => {
		E(), m();
	}, [E, m]), O = (0, $.useCallback)(() => {
		E(), h();
	}, [E, h]), k = (0, $.useRef)({
		isOpen: c,
		isLayerOpen: g,
		onShow: u,
		onHide: d
	});
	k.current = {
		isOpen: c,
		isLayerOpen: g,
		onShow: u,
		onHide: d
	};
	let A = (0, $.useRef)(!1), [j, te] = (0, $.useState)(!1), ne = (0, $.useCallback)((e) => {
		A.current = e, te(e);
	}, []), re = (0, $.useRef)(!1), ie = (0, $.useRef)(!1), ae = (0, $.useCallback)(() => {
		re.current && A.current && (re.current = !1, ne(!1));
	}, [ne]), oe = (0, $.useCallback)(() => {
		if (A.current) {
			ne(!1);
			let e = k.current;
			if (e.isOpen !== void 0) {
				e.onHide?.();
				return;
			}
		}
		O();
	}, [ne, O]), { isTouchPointerRef: M, isTouchInteraction: se, handlePointerEnter: ce, handlePointerDown: le, clearTapOpen: ue, armOutsideDismiss: de, answerTap: fe } = B_({
		touchTrigger: o,
		isEnabled: s,
		isControlled: c !== void 0,
		isOpen: g,
		layerId: _,
		triggerRef: S,
		show: D,
		hide: oe
	}, ae, !0), pe = (0, $.useCallback)(() => {
		let e = k.current;
		return A.current && e.isLayerOpen && e.isOpen !== !1;
	}, []), me = (0, $.useCallback)(() => {
		ue(), ne(!1);
		let e = k.current;
		e.isOpen === void 0 ? O() : e.onHide?.();
	}, [
		ue,
		ne,
		O
	]), he = (0, $.useCallback)(() => {
		A.current && ne(!1);
	}, [ne]), ge = (0, $.useCallback)((e) => {
		if (!pe()) return;
		let t = e.relatedTarget, n = S.current, r = n?.ownerDocument.defaultView;
		if (r == null || !(t instanceof r.Node)) return;
		let i = n?.ownerDocument.getElementById(_) ?? null;
		n?.contains(t) !== !0 && i?.contains(t) !== !0 && (sh(r.document), me());
	}, [
		pe,
		_,
		me
	]), _e = j && g && c !== !1, N = (0, $.useRef)(null);
	kv(N, _e, "pinned");
	let P = Lv(N, uh), ve = (0, $.useCallback)(() => {
		if (!s || c === !1) return;
		E();
		let e = T.current;
		b.current = setTimeout(() => {
			T.current === e && m();
		}, r);
	}, [
		s,
		c,
		E,
		m,
		r
	]), ye = (0, $.useCallback)(() => {
		c === !0 || pe() || (E(), x.current = setTimeout(() => {
			h();
		}, i > 0 ? i : vy));
	}, [
		c,
		pe,
		E,
		h,
		i
	]), be = (0, $.useCallback)(() => {
		x.current &&= (clearTimeout(x.current), null);
	}, []), xe = (0, $.useCallback)(() => {
		M.current || ve();
	}, [M, ve]), Se = (0, $.useCallback)((e) => {
		if (M.current) return;
		let t = e.relatedTarget, n = t == null ? null : t.ownerDocument?.getElementById(_);
		n != null && n.contains(t) || ye();
	}, [
		M,
		_,
		ye
	]), [F] = (0, $.useState)(tu), Ce = (0, $.useCallback)((e, t) => t != null && !eu(e, t, a) ? !1 : !se() && e.matches(":focus-visible"), [a, se]), we = (0, $.useCallback)((e) => {
		if (!F.focusIn(e, a) || !s || !Ce(e.target, null)) return;
		E();
		let t = k.current;
		t.isOpen === !1 ? t.onShow?.() : m();
	}, [
		F,
		a,
		s,
		Ce,
		E,
		m
	]), Te = (0, $.useCallback)((e) => {
		F.focusOut(e, a) && ye();
	}, [
		F,
		a,
		ye
	]), Ee = (0, $.useRef)(!1), De = (0, $.useRef)(null), Oe = (0, $.useCallback)(() => {
		De.current?.();
		let e = S.current?.ownerDocument.defaultView;
		if (e == null) return;
		Ee.current = !0;
		let t = S.current, n = (r) => {
			r?.type === "pointerup" && r.target instanceof e.Node && t?.contains(r.target) === !0 && (re.current = !1), e.removeEventListener("pointerup", n, !0), e.removeEventListener("pointercancel", n, !0), Ee.current = !1, De.current = null;
		};
		e.addEventListener("pointerup", n, !0), e.addEventListener("pointercancel", n, !0), De.current = n;
	}, []), ke = (0, $.useCallback)((e) => {
		Oe(), A.current ? ie.current && (re.current = !0) : le(e) ? b.current &&= (clearTimeout(b.current), null) : c === void 0 && (E(), h());
	}, [
		le,
		Oe,
		c,
		E,
		h
	]), Ae = (0, $.useRef)({
		handleMouseEnter: xe,
		handleMouseLeave: Se,
		handleFocusIn: we,
		handleFocusOut: Te,
		handleHeldFocusOut: ge,
		handlePointerEnter: ce,
		handlePointerDown: ke,
		focusTrigger: a,
		isOpen: c,
		dropHold: he,
		hideNow: O,
		showNow: D,
		opensOnFocus: Ce,
		presentInterest: C,
		answerTap: fe
	});
	Ae.current = {
		handleMouseEnter: xe,
		handleMouseLeave: Se,
		handleFocusIn: we,
		handleFocusOut: Te,
		handleHeldFocusOut: ge,
		handlePointerEnter: ce,
		handlePointerDown: ke,
		focusTrigger: a,
		isOpen: c,
		dropHold: he,
		hideNow: O,
		showNow: D,
		opensOnFocus: Ce,
		presentInterest: C,
		answerTap: fe
	};
	let je = (0, $.useRef)(null), Me = (0, $.useRef)(!1), Ne = (0, $.useCallback)((e) => {
		if (e == null) {
			je.current?.();
			return;
		}
		if (e === S.current) return;
		je.current?.();
		let t = () => Ae.current, n = (e) => t().handlePointerEnter(e), r = () => t().handleMouseEnter(), i = (e) => t().handleMouseLeave(e), a = (e) => t().handlePointerDown(e), o = (e) => {
			t().focusTrigger !== "never" && t().handleFocusIn(e);
		}, s = (e) => {
			t().focusTrigger !== "never" && t().handleFocusOut(e);
		}, c = (e) => t().handleHeldFocusOut(e);
		e.addEventListener("pointerenter", n), e.addEventListener("mouseenter", r), e.addEventListener("mouseleave", i), e.addEventListener("pointerdown", a), e.addEventListener("focusin", o), e.addEventListener("focusout", s), e.addEventListener("focusout", c), S.current = e;
		let l = e.ownerDocument.activeElement, u = Me.current;
		w.current && (Me.current = !1), u && w.current && t().isOpen === void 0 && t().focusTrigger !== "never" && l instanceof HTMLElement && e.contains(l) && t().opensOnFocus(l, e) && t().showNow();
		let d = t().presentInterest?.current, f = d == null || d.isRead ? null : d.interest, p = d?.tapEvent ?? null;
		d != null && (d.isRead = !0), w.current && t().isOpen === void 0 && (f === "hover" ? t().handleMouseEnter() : f === "tap" ? t().answerTap(p) : f === "focus" && t().focusTrigger !== "never" && l instanceof HTMLElement && e.contains(l) && t().opensOnFocus(l, e) && t().showNow());
		let m = () => {
			je.current === m && (je.current = null), e.removeEventListener("pointerenter", n), e.removeEventListener("mouseenter", r), e.removeEventListener("mouseleave", i), e.removeEventListener("pointerdown", a), e.removeEventListener("focusin", o), e.removeEventListener("focusout", s), e.removeEventListener("focusout", c), De.current?.(), S.current === e && (S.current = null), !w.current && t().isOpen === void 0 && (Me.current = !0, t().dropHold(), t().hideNow());
		};
		return je.current = m, m;
	}, []), Pe = (0, $.useCallback)((e) => {
		f(e);
		let t = Ne(e);
		if (e != null) return () => {
			t?.(), f(null);
		};
	}, [f, Ne]);
	return (0, $.useEffect)(() => () => {
		E();
	}, [E]), (0, $.useEffect)(() => {
		l && m();
	}, []), (0, $.useEffect)(() => {
		c !== void 0 && (c ? (E(), m()) : (E(), he(), h()));
	}, [
		c,
		E,
		m,
		h,
		he
	]), fy({
		isActive: !0,
		isPresent: () => {
			let e = typeof document > "u" ? null : document.getElementById(_);
			if (e == null) return !1;
			try {
				return e.matches(":popover-open");
			} catch {
				return g;
			}
		},
		onDismiss: () => {
			E(), ue(), he(), c === void 0 ? h() : d?.();
		}
	}), {
		ref: Pe,
		positionRef: f,
		interactionRef: Ne,
		anchorId: p,
		describedBy: _,
		renderTooltip: (0, $.useCallback)((e, r) => {
			let i = r?.placement ?? t, a = {
				placement: i,
				alignment: r?.alignment ?? n,
				offset: ee["--spacing-1"],
				role: "tooltip",
				xstyle: [y, Bv[i]],
				className: Zn("tooltip").className,
				onMouseEnter: be,
				onMouseLeave: ye
			};
			return v(/*#__PURE__*/ (0, _y.jsx)("div", {
				ref: P,
				className: "xfsso4q xy143xn x12gdq22 x1djylfy xw5ewwj x13faqbe",
				children: e
			}), a);
		}, [
			v,
			t,
			n,
			y,
			be,
			ye,
			P
		]),
		show: (0, $.useCallback)(() => {
			if (E(), !s) return;
			ne(!0), de(), re.current = Ee.current, ie.current = !0, S.current?.ownerDocument.defaultView?.setTimeout(() => {
				ie.current = !1;
			}, 0);
			let e = k.current;
			e.isOpen === void 0 ? m() : e.onShow?.();
		}, [
			E,
			s,
			ne,
			de,
			m
		]),
		hide: (0, $.useCallback)(() => {
			E(), me();
		}, [E, me])
	};
}
var $, _y, vy, yy, by = o((() => {
	$ = /* @__PURE__ */ u(f(), 1), Zl(), nu(), $m(), W_(), Pv(), zv(), Vv(), ph(), lh(), hy(), Qn(), M(), _y = Ro(), vy = 100, yy = { container: {
		kWkggS: "x19aspcf",
		kMwMTN: "xrkvqaz",
		kaIpWk: "x1hviunn",
		kMv6JI: "x9ynric",
		kGuDYH: "xjm74w1",
		kLWn49: "xw6l6zx",
		$$css: !0
	} };
}));
// node_modules/@astryxdesign/core/dist/Spinner/SpinnerOwnerContext.js
yo();
var xy = _o("SpinnerOwnerContext", 1, !1);
xy.displayName = "SpinnerOwnerContext";
// node_modules/@astryxdesign/core/dist/Text/text.stylex.js
var Sy = {
	primary: {
		kMwMTN: "x1tgivj0",
		$$css: !0
	},
	secondary: {
		kMwMTN: "xv1l7n4",
		$$css: !0
	},
	disabled: {
		kMwMTN: "xnbbluu",
		$$css: !0
	},
	placeholder: {
		kMwMTN: "xv1l7n4",
		$$css: !0
	},
	accent: {
		kMwMTN: "xjse4m1",
		$$css: !0
	},
	inherit: {
		kMwMTN: "x1heor9g",
		$$css: !0
	}
}, Cy = {
	normal: {
		k63SB2: "x1sodnla",
		$$css: !0
	},
	medium: {
		k63SB2: "x1e4wzip",
		$$css: !0
	},
	semibold: {
		k63SB2: "x2mo6ok",
		$$css: !0
	},
	bold: {
		k63SB2: "x1lvx875",
		$$css: !0
	}
}, wy = {
	body: {
		k63SB2: "xxovm9e",
		$$css: !0
	},
	large: {
		k63SB2: "x149oux8",
		$$css: !0
	},
	label: {
		k63SB2: "xmhvcl5",
		$$css: !0
	},
	code: {
		k63SB2: "xx3eeay",
		$$css: !0
	},
	supporting: {
		k63SB2: "xv8on6e",
		$$css: !0
	},
	"display-1": {
		k63SB2: "x1txul5o",
		$$css: !0
	},
	"display-2": {
		k63SB2: "x1y36c3f",
		$$css: !0
	},
	"display-3": {
		k63SB2: "x1on40hk",
		$$css: !0
	},
	inherit: {
		k63SB2: "x1pd3egz",
		$$css: !0
	}
}, Ty = {
	body: {
		kGuDYH: "xjm74w1",
		kLWn49: "xw6l6zx",
		$$css: !0
	},
	large: {
		kGuDYH: "x18juvz8",
		kLWn49: "xf74fhv",
		$$css: !0
	},
	label: {
		kGuDYH: "xcr08ib",
		kLWn49: "x1kq96og",
		$$css: !0
	},
	code: {
		kGuDYH: "xp03k98",
		kLWn49: "x17iicif",
		kMv6JI: "x9m5x89",
		$$css: !0
	},
	supporting: {
		kGuDYH: "x141an7d",
		kLWn49: "x1ltkj2j",
		$$css: !0
	},
	"display-1": {
		kGuDYH: "xsub3ws",
		kLWn49: "x112ttwr",
		$$css: !0
	},
	"display-2": {
		kGuDYH: "x1yego12",
		kLWn49: "xh0iwvy",
		$$css: !0
	},
	"display-3": {
		kGuDYH: "xlgnzhf",
		kLWn49: "x1ujwuaq",
		$$css: !0
	},
	inherit: {
		kGuDYH: "x1qlqyl8",
		kLWn49: "x15bjb6t",
		$$css: !0
	}
}, Ey = {
	"4xs": {
		kGuDYH: "xxc45ev",
		$$css: !0
	},
	"3xs": {
		kGuDYH: "x10p7juq",
		$$css: !0
	},
	"2xs": {
		kGuDYH: "x16a80zy",
		$$css: !0
	},
	xsm: {
		kGuDYH: "x51wmvv",
		$$css: !0
	},
	sm: {
		kGuDYH: "x1eqnyfr",
		$$css: !0
	},
	base: {
		kGuDYH: "x1j29vfg",
		$$css: !0
	},
	lg: {
		kGuDYH: "xc7cgfe",
		$$css: !0
	},
	xl: {
		kGuDYH: "x1wqms48",
		$$css: !0
	},
	"2xl": {
		kGuDYH: "xhs0kqb",
		$$css: !0
	},
	"3xl": {
		kGuDYH: "x10srzze",
		$$css: !0
	},
	"4xl": {
		kGuDYH: "xqcvi3d",
		$$css: !0
	}
}, Dy = {
	inline: {
		k1xSpc: "xt0psk2",
		kHjlTd: "xh015us",
		$$css: !0
	},
	block: {
		k1xSpc: "x1lliihq",
		kHjlTd: "xh015us",
		$$css: !0
	}
}, Oy = {
	singleLine: {
		kVQacm: "xb3r6kr",
		kg5iWk: "xlyipyv",
		khDVqt: "xuxw1ft",
		k1xSpc: "x1lliihq",
		$$css: !0
	},
	multiLine: {
		kVQacm: "xb3r6kr",
		k1xSpc: "x104kibb",
		kgKLqz: "x1ua5tub",
		$$css: !0
	}
}, ky = {
	"break-word": {
		kTgw9: "x1lldw8n",
		kHjlTd: "x1mzt3pk",
		$$css: !0
	},
	"break-all": {
		kTgw9: "x1yn0g08",
		$$css: !0
	}
}, Ay = {
	wrap: {
		kN2L0X: "xk4td0m",
		$$css: !0
	},
	nowrap: {
		kN2L0X: "xebhuq6",
		$$css: !0
	},
	balance: {
		kN2L0X: "x1w2vvpw",
		$$css: !0
	},
	pretty: {
		kN2L0X: "x1fzhlzt",
		$$css: !0
	}
}, jy = { enabled: {
	kxwWH2: "x1b2iylo",
	kzeHkT: "xwgcxoh",
	k1xSpc: "x1lliihq",
	$$css: !0
} }, My = { strikethrough: {
	kybGjl: "xmqliwb",
	$$css: !0
} }, Ny = { enabled: {
	kcqcaj: "xss6m8b",
	$$css: !0
} }, Py = {
	start: {
		k9WMMc: "x1yc453h",
		$$css: !0
	},
	center: {
		k9WMMc: "x2b8uid",
		$$css: !0
	},
	end: {
		k9WMMc: "xp4054r",
		$$css: !0
	}
}, Fy = { content: {
	ks0D6T: "xw5ewwj",
	kTgw9: "x13faqbe",
	$$css: !0
} };
yi(), ym();
function Iy(e) {
	let { maxLines: t } = e, [n, r] = (0, z.useState)(!1), [i, a] = (0, z.useState)(""), o = (0, z.useRef)(null), s = (0, z.useRef)(null), c = (0, z.useRef)(null), l = (0, z.useCallback)((e) => {
		if (t === 0) r(!1);
		else if (a(e.textContent ?? ""), t === 1) r(e.scrollWidth > e.offsetWidth);
		else {
			let t = e.scrollHeight;
			try {
				let n = document.createRange();
				n.selectNodeContents(e), t = n.getBoundingClientRect().height, n.detach();
			} catch {}
			r(t > e.offsetHeight);
		}
	}, [t]);
	return {
		ref: (0, z.useCallback)((e) => {
			if (s.current?.(), s.current = null, c.current?.(), c.current = null, o.current = e, e && t > 0) {
				if (typeof ResizeObserver < "u") {
					let t = !1, n = mi(e), r = hi(e, () => {
						t && l(e);
					});
					t = !0, s.current = r, n && queueMicrotask(() => {
						s.current === r && l(e);
					});
				} else l(e);
				c.current = hm(e, () => {
					l(e);
				});
			} else r(!1), a("");
		}, [t, l]),
		isTruncated: n,
		fullText: i
	};
}
// node_modules/@astryxdesign/core/dist/utils/moduleLoader.js
function Ly(e) {
	let t = null, n = null;
	return {
		async load() {
			return n ??= e().then((e) => (t = e, e), (e) => {
				throw n = null, e;
			}), n;
		},
		loaded: () => t
	};
}
// node_modules/@astryxdesign/core/dist/utils/focusOutline.stylex.js
function Ry(e) {
	return (...t) => C(e, ...t);
}
var zy, By, Vy, Hy, Uy, Wy = o((() => {
	D(), M(), zy = j["--focus-outline-width"], By = j["--focus-outline-style"], Vy = j["--focus-outline-color"], j["--focus-outline-offset"], `${zy}${By}${Vy}`, Hy = {
		focusVisible: {
			kMeerF: "x1k57tk5 x1vidyx5",
			k3XXqK: "x1t137rt x1jhp3zv",
			kjBf7l: "xx47ajj",
			kInvED: "x1wfwxd8 x1vwwbsn",
			$$css: !0
		},
		focusWithin: {
			kMeerF: "x1k57tk5 x11j6mr8",
			k3XXqK: "x1t137rt xciu248",
			kjBf7l: "x1uy843r",
			kInvED: "x1wfwxd8 x1jumodi",
			$$css: !0
		},
		focusWithinFirstChild: {
			kMeerF: "x1k57tk5 xmmisi4",
			k3XXqK: "x1t137rt xfd04fr",
			kjBf7l: "xobxmqy",
			kInvED: "x1wfwxd8 x2vr5qc",
			$$css: !0
		},
		focusWithinCombobox: {
			kMeerF: "x1k57tk5 x1ufq04b",
			k3XXqK: "x1t137rt x151uj7h",
			kjBf7l: "x4jz7i8",
			kInvED: "x1wfwxd8 x1fz9cfn",
			$$css: !0
		},
		suppressed: {
			kMeerF: "x1k57tk5",
			k3XXqK: "x1t137rt",
			kInvED: "x1wfwxd8",
			$$css: !0
		},
		publishFocusVisibleVars: {
			"--_focus-outline": "x17wzz1v xqih627",
			"--_focus-outline-offset": "xgzxwq1 xqchwus",
			$$css: !0
		},
		focusWithinOrPublished: {
			kI3sdo: "xaw4jrz x16s19ga",
			kInvED: "x1kvmbwa x1jumodi",
			$$css: !0
		}
	}, Uy = {
		focusVisible: Ry(Hy.focusVisible),
		focusWithin: Ry(Hy.focusWithin),
		focusWithinFirstChild: Ry(Hy.focusWithinFirstChild),
		suppressed: Ry(Hy.suppressed),
		publishFocusVisibleVars: Ry(Hy.publishFocusVisibleVars),
		focusWithinOrPublished: Ry(Hy.focusWithinOrPublished)
	};
})), Gy = /* @__PURE__ */ c({ Tooltip: () => Jy });
function Ky(e) {
	return typeof e == "string" || typeof e == "number";
}
function qy(...e) {
	let t = e.filter(Boolean);
	return t.length > 0 ? t.join(" ") : void 0;
}
function Jy({ children: e, anchorRef: t, content: n, placement: r = "above", alignment: i = "center", delay: a = 200, hideDelay: o = 0, focusTrigger: s = "auto", touchTrigger: c = "auto", isEnabled: l = !0, onOpenChange: u, hasHoverIndication: d = "auto", isOpen: f, isDefaultOpen: p }) {
	let m = (0, Yy.useRef)(null), h = e != null && Ky(e), g = d === !0 || d === "auto" && h, _ = gy({
		placement: r,
		alignment: i,
		delay: a,
		hideDelay: o,
		focusTrigger: s,
		touchTrigger: c,
		isEnabled: l,
		isOpen: f,
		isDefaultOpen: p,
		onShow: (0, Yy.useCallback)(() => {
			u?.(!0);
		}, [u]),
		onHide: (0, Yy.useCallback)(() => {
			u?.(!1);
		}, [u])
	});
	return b(() => {
		if (!t) return;
		let e = (e) => {
			_.ref(e);
			let t = e.getAttribute("aria-describedby");
			return e.setAttribute("aria-describedby", qy(t, _.describedBy) ?? ""), () => {
				_.ref(null), t ? e.setAttribute("aria-describedby", t) : e.removeAttribute("aria-describedby");
			};
		}, n = t.current;
		if (n) return e(n);
		let r, i = !1;
		return queueMicrotask(() => {
			if (i) return;
			let n = t.current;
			n && (r = e(n));
		}), () => {
			i = !0, r?.();
		};
	}, [
		t,
		_.ref,
		_.describedBy
	]), b(() => {
		if (t || h) return;
		let e = m.current;
		if (!e) return;
		let n = e.firstElementChild;
		if (!n) return;
		_.ref(n);
		let r = n.getAttribute("aria-describedby");
		return n.setAttribute("aria-describedby", qy(r, _.describedBy) ?? ""), () => {
			_.ref(null), r ? n.setAttribute("aria-describedby", r) : n.removeAttribute("aria-describedby");
		};
	}, [
		t,
		h,
		_.ref,
		_.describedBy
	]), t && e == null ? /*#__PURE__*/ (0, Xy.jsx)(Xy.Fragment, { children: _.renderTooltip(n) }) : h ? /*#__PURE__*/ (0, Xy.jsxs)(Xy.Fragment, { children: [/*#__PURE__*/ (0, Xy.jsx)("span", {
		ref: _.ref,
		tabIndex: 0,
		"aria-describedby": _.describedBy,
		...Uy.focusVisible(Zy.wrapperInline, g && Zy.hoverIndication),
		children: e
	}), _.renderTooltip(n)] }) : /*#__PURE__*/ (0, Xy.jsxs)(Xy.Fragment, { children: [/*#__PURE__*/ (0, Xy.jsx)("div", {
		ref: m,
		className: "xjp7ctv",
		children: e
	}), _.renderTooltip(n)] });
}
var Yy, Xy, Zy, Qy = o((() => {
	Yy = /* @__PURE__ */ u(f(), 1), x(), Wy(), by(), Xy = Ro(), Zy = {
		wrapperInline: {
			k1xSpc: "xt0psk2",
			$$css: !0
		},
		hoverIndication: {
			kMnn75: "xujl8zx",
			kmVMDM: "xev0dqp",
			k1TLXF: "xycaml9",
			kcSHmL: "xrys4gj",
			$$css: !0
		}
	}, Jy.displayName = "Tooltip";
}));
W_(), ad(), Zl();
var $y = Ly(async () => Promise.resolve().then(() => (Qy(), Gy)));
function eb(e) {
	let [t, n] = (0, z.useState)(!1), [r, i] = (0, z.useState)(() => $y.loaded()?.Tooltip ?? null);
	(0, z.useEffect)(() => {
		if (!e || r != null) return;
		let t = !0;
		return $y.load().then((e) => {
			t && i(() => e.Tooltip);
		}, () => {}), () => {
			t = !1;
		};
	}, [e, r]);
	let a = (0, z.useRef)({
		interest: null,
		tapEvent: null,
		isRead: !1
	}), o = P_(), s = (0, z.useCallback)((t, r = null) => {
		let i = a.current;
		e && !i.isRead && (i.interest = t, i.tapEvent = r, n(!0));
	}, [e]), c = (0, z.useCallback)((e) => {
		let t = a.current;
		!t.isRead && t.interest === e && (t.interest = null);
	}, []);
	return {
		isWanted: t,
		tooltip: r,
		interestRef: a,
		onPointerEnter: (0, z.useCallback)((e) => {
			e.pointerType !== "touch" && s("hover");
		}, [s]),
		onPointerLeave: (0, z.useCallback)(() => c("hover"), [c]),
		onPointerDown: (0, z.useCallback)((t) => {
			!e || a.current.isRead ? o.forget() : o.press(t.nativeEvent, t.currentTarget, (e) => s("tap", e)) || c("hover");
		}, [
			e,
			o,
			s,
			c
		]),
		onFocus: (0, z.useCallback)((e) => {
			let t = e.target;
			td(t) && t.matches(":focus-visible") && !o.isTouchPressCurrent() && s("focus");
		}, [s, o]),
		onBlur: (0, z.useCallback)(() => c("focus"), [c])
	};
}
function tb({ anchorRef: e, content: t, placement: n, interest: r }) {
	let i = r.tooltip;
	return i == null ? null : /*#__PURE__*/ (0, B.jsx)(Xl, {
		value: r.interestRef,
		children: /*#__PURE__*/ (0, B.jsx)(i, {
			anchorRef: e,
			content: t,
			placement: n
		})
	});
}
// node_modules/@astryxdesign/core/dist/utils/composeEventHandlers.js
function nb(...e) {
	return (t) => {
		for (let n of e) if (n?.(t), t.defaultPrevented) return;
	};
}
// node_modules/@astryxdesign/core/dist/utils/mergeProps.js
function rb(e, t) {
	let n = {
		...e,
		...t
	}, r = [e.className, t.className].filter(Boolean).join(" ");
	r ? n.className = r : delete n.className;
	let i = t.style && e.style ? {
		...e.style,
		...t.style
	} : t.style || e.style;
	return i ? n.style = i : delete n.style, n;
}
function ib(e, t, n, r) {
	if (typeof e == "string") {
		let i = e, a = t ?? { className: "" }, o = n, s = a.className ? `${i} ${a.className}` : i;
		o && (s = `${s} ${o}`);
		let c = r && a.style ? {
			...a.style,
			...r
		} : r || a.style;
		return {
			...a,
			className: s,
			style: c
		};
	}
	let i = rb(e, typeof t == "string" ? { className: t } : t ?? {});
	return typeof n == "string" ? i = rb(i, { className: n }) : n != null && (i = rb(i, { style: n })), r != null && (i = rb(i, { style: r })), i;
}
// node_modules/@astryxdesign/core/dist/Text/textClampContext.js
lu();
var ab = ru("TextClampContext", 1, !1);
D(), zv(), Qn();
var ob = {
	body: "primary",
	large: "primary",
	label: "primary",
	supporting: "secondary",
	code: "primary",
	"display-1": "primary",
	"display-2": "primary",
	"display-3": "primary",
	inherit: "inherit"
};
function sb(e) {
	return e in Ty ? e : "body";
}
function cb(e) {
	return e in Sy ? e : "primary";
}
function lb({ type: e = "body", size: t, color: n, weight: r, display: i = "inline", maxLines: a = 0, hasTruncateTooltip: o = !0, wordBreak: s, textWrap: c, justify: l = "start", hasCapsize: u = !1, hasStrikethrough: d = !1, hasTabularNumbers: f = !1, xstyle: p, className: m, style: h, as: g = "span", children: _, ref: v, ...y }) {
	let b = n ?? ob[e] ?? "primary", x = sb(e), S = cb(b), w = s ?? (a === 1 ? "break-all" : "break-word"), T = a > 0 || u ? "block" : i, E = Iy({ maxLines: o === !1 ? 0 : a }), D = typeof o == "string" ? o : "above", O = a > 0 && o !== !1 && E.isTruncated, k = eb(O), ee = (0, z.useRef)(null), A = Lv(v, E.ref, ee), j = (0, z.use)(ab), te = a === 1 || a > 1 && !u, ne = a > 1 ? { WebkitLineClamp: a } : void 0;
	return /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [/*#__PURE__*/ (0, B.jsx)(g, {
		ref: A,
		...ib(Zn("text", {
			type: e,
			size: t,
			color: b
		}), C(Sy[S], Ty[x], t && Ey[t], wy[x], r && Cy[r], a === 1 ? Oy.singleLine : a > 1 ? Oy.multiLine : Dy[T], a > 0 && ky[w], c && Ay[c], l !== "start" && Py[l], u && jy.enabled, d && My.strikethrough, f && Ny.enabled, p), m, {
			...h,
			...ne
		}),
		...y,
		onPointerEnter: nb(k.onPointerEnter, y.onPointerEnter),
		onPointerLeave: nb(k.onPointerLeave, y.onPointerLeave),
		onPointerDown: nb(k.onPointerDown, y.onPointerDown),
		onFocus: nb(k.onFocus, y.onFocus),
		onBlur: nb(k.onBlur, y.onBlur),
		children: /*#__PURE__*/ (0, B.jsx)(ab, {
			value: te || j,
			children: _
		})
	}), O && k.isWanted && /*#__PURE__*/ (0, B.jsx)(tb, {
		anchorRef: ee,
		content: /*#__PURE__*/ (0, B.jsx)("span", {
			...C(Fy.content),
			children: E.fullText
		}),
		placement: D,
		interest: k
	})] });
}
lb.displayName = "Text";
// node_modules/@astryxdesign/core/dist/i18n/useComponentTranslator.js
function ub() {
	return (0, z.use)(Vl).translate;
}
// node_modules/@astryxdesign/core/dist/i18n/generated-english/Spinner/Spinner.generated.js
var db = { "@astryx.spinner.loading": "Loading" };
// node_modules/@astryxdesign/core/dist/Spinner/spinnerRotor.js
Mn();
var fb = { turn: {
	k6sLGO: "x1so62im",
	k44tkh: "xidn0ey x14hxw50",
	ko0y90: "xa4qsjk",
	kKVMdj: "x129v4ae",
	kyAemX: "x1esw782",
	$$css: !0
} }, pb = kn("spinner/spinner-rotor/state", 1, () => ({
	pendingRotors: /* @__PURE__ */ new Set(),
	flushScheduled: !1
}));
function mb() {
	pb.flushScheduled = !1;
	let e = [];
	for (let t of pb.pendingRotors) e.push(...t.getAnimations());
	pb.pendingRotors.clear();
	for (let t of e) t.startTime = 0;
}
function hb(e) {
	if (e != null && typeof e.getAnimations == "function") return pb.pendingRotors.add(e), pb.flushScheduled || (pb.flushScheduled = !0, requestAnimationFrame(mb)), () => {
		pb.pendingRotors.delete(e);
	};
}
D(), Iv(), Pv(), Qn(), Fl(db);
var gb = .375, _b = {
	sm: {
		diameter: 10,
		border: 2
	},
	md: {
		diameter: 14,
		border: 3
	},
	lg: {
		diameter: 18,
		border: 3
	},
	xl: {
		diameter: 28,
		border: 4
	}
}, vb = ["--_spinner-ring-diameter", "--_spinner-ring-stroke"], yb = "--_spinner-box-size";
function bb() {
	if (typeof CSS < "u" && typeof CSS.registerProperty == "function") for (let e of vb) try {
		CSS.registerProperty({
			name: e,
			syntax: "<length>",
			inherits: !0,
			initialValue: "0px"
		});
	} catch {}
}
bb();
var xb = {
	wrapper: {
		k1xSpc: "x3nfvp2",
		kXwgrk: "xdt5ytf",
		kGNEyG: "x6s0dn4",
		kOIVth: "x1txdalj",
		$$css: !0
	},
	spinner: {
		k1xSpc: "xwz0xwf",
		kgQiWS: "x1ku5rj1",
		kXLuUW: "xxymvpz",
		"--_spinner-ring-diameter": "x2lq4xu",
		"--_spinner-ring-stroke": "x10qssua",
		"--_spinner-box-size": "x69vvuq",
		kmuXW: "x2lah0s",
		$$css: !0
	},
	rotor: {
		k1xSpc: "x1lliihq",
		kJuA4N: "x15r89dc",
		kzqmXN: "x6v0vjy",
		kZKoxP: "x7yyq19",
		$$css: !0
	},
	circle: {
		kDwRjp: "xbh8q5q",
		kR8GR0: "x1764fhq",
		k3nNDw: "x1g0ag68",
		kU5bRw: "x1owpc8m",
		kPFa82: "xio8zfp",
		kfJifR: "xgw3ha0",
		$$css: !0
	},
	track: {
		kjVXCG: "xalkhop",
		$$css: !0
	}
}, Sb = {
	sm: {
		"--spinner-diameter": "x11wm0hx",
		"--spinner-stroke-width": "xls98ul",
		"--spinner-arc-fraction": "x7o5821",
		$$css: !0
	},
	md: {
		"--spinner-diameter": "x15pu9g6",
		"--spinner-stroke-width": "xr0wkrm",
		"--spinner-arc-fraction": "x7o5821",
		$$css: !0
	},
	lg: {
		"--spinner-diameter": "x1w424tr",
		"--spinner-stroke-width": "xr0wkrm",
		"--spinner-arc-fraction": "x7o5821",
		$$css: !0
	},
	xl: {
		"--spinner-diameter": "x1orj1z9",
		"--spinner-stroke-width": "x7y2bof",
		"--spinner-arc-fraction": "x7o5821",
		$$css: !0
	}
}, Cb = {
	default: {
		"--spinner-color": "xt1b8mc",
		"--spinner-track-color": "xspt9s2",
		$$css: !0
	},
	subtle: {
		"--spinner-color": "x1jevo6s",
		"--spinner-track-color": "xspt9s2",
		$$css: !0
	},
	onMedia: {
		"--spinner-color": "x13u6jys",
		"--spinner-track-color": "x1ufpcf6",
		$$css: !0
	},
	inherit: {
		"--spinner-color": "x1uzk0gl",
		"--spinner-track-color": "xbfzqbu",
		$$css: !0
	}
}, wb = {
	default: {
		kDd8S0: "x1g350g8",
		$$css: !0
	},
	subtle: {
		kDd8S0: "x1g350g8",
		$$css: !0
	},
	onMedia: {
		kDd8S0: "x1smxkh6",
		$$css: !0
	},
	inherit: {
		kDd8S0: "x7bo2k",
		$$css: !0
	}
};
function Tb({ size: e = "md", shade: t = "default", label: n, xstyle: r, className: i, style: a, "aria-label": o, "data-testid": s, ref: c, ...l }) {
	let { border: u, diameter: d } = _b[e], f = d + u * 2, p = Math.PI * d, m = p * gb, h = n != null, g = (0, z.useId)(), _ = ub(), v = (0, z.useRef)(null), y = (0, z.useMemo)(() => Fv(v, c), [c]), b = h && typeof n == "string" && o == null, x = o ?? (typeof n == "string" ? n : void 0) ?? _("@astryx.spinner.loading"), S = (0, z.use)(xy), w = l["aria-hidden"] === !0 || l["aria-hidden"] === "true", T = l.role;
	kv(v, !S && !w && (T == null || T === "progressbar"), "", {
		skipFirstRender: !0,
		fallbackText: x
	});
	let E = /*#__PURE__*/ (0, B.jsxs)("span", {
		ref: h ? void 0 : y,
		role: "progressbar",
		"aria-label": b ? void 0 : x,
		"aria-labelledby": b ? g : void 0,
		"data-testid": h ? void 0 : s,
		...h ? {} : l,
		...ib(h ? "" : Zn("spinner", {
			size: e,
			shade: t
		}), C(xb.spinner, !h && Sb[e], !h && Cb[t], !h && r), h ? void 0 : i, {
			...h ? {} : a,
			width: `var(${yb}, ${f}px)`,
			height: `var(${yb}, ${f}px)`
		}),
		children: [/*#__PURE__*/ (0, B.jsx)("svg", {
			width: 0,
			height: 0,
			"aria-hidden": "true",
			className: "xlp1x4z x1lliihq x15r89dc x6v0vjy x7yyq19 x1rea2x4",
			children: /*#__PURE__*/ (0, B.jsx)("circle", {
				cx: "50%",
				cy: "50%",
				r: d / 2,
				strokeWidth: u,
				...C(xb.circle, xb.track, wb[t])
			})
		}), /*#__PURE__*/ (0, B.jsx)("span", {
			ref: hb,
			"aria-hidden": "true",
			...C(xb.rotor, fb.turn),
			children: /*#__PURE__*/ (0, B.jsx)("svg", {
				width: f,
				height: f,
				className: "xlp1x4z x1lliihq x15r89dc x6v0vjy x7yyq19 x1rea2x4",
				children: /*#__PURE__*/ (0, B.jsx)("circle", {
					cx: "50%",
					cy: "50%",
					r: d / 2,
					strokeWidth: u,
					strokeDasharray: `${m} ${p - m}`,
					className: "xbh8q5q x1764fhq x1g0ag68 x1owpc8m xio8zfp xgw3ha0 xtve3lm x9tu13d xdv9ggb"
				})
			})
		})]
	});
	return h ? /*#__PURE__*/ (0, B.jsxs)("div", {
		ref: y,
		"data-testid": s,
		...l,
		...ib(Zn("spinner", {
			size: e,
			shade: t
		}), C(xb.wrapper, Sb[e], Cb[t], r), i, a),
		children: [E, typeof n == "string" ? /*#__PURE__*/ (0, B.jsx)(lb, {
			id: g,
			type: "body",
			weight: "bold",
			children: n
		}) : n]
	}) : E;
}
Tb.displayName = "Spinner";
// node_modules/@astryxdesign/core/dist/Icon/defaultIcons.js
var Eb = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	width: "1em",
	height: "1em",
	"aria-hidden": !0
}, Db = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	width: "1em",
	height: "1em",
	"aria-hidden": !0
}, Ob = {
	close: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M6 6l12 12M6 18L18 6" })
	}),
	chevronDown: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M6 9l6 6 6-6" })
	}),
	"numberInput:stepperDown": /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M7.5 9.75l4.5 4.5 4.5-4.5" })
	}),
	chevronLeft: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M15 6l-6 6 6 6" })
	}),
	chevronRight: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M9 6l6 6-6 6" })
	}),
	chevronsLeft: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M18 6l-6 6 6 6M11 6l-6 6 6 6" })
	}),
	chevronsRight: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M6 6l6 6-6 6M13 6l6 6-6 6" })
	}),
	check: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M5 13l4 4L19 7" })
	}),
	success: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Db,
		children: /*#__PURE__*/ (0, B.jsx)("path", {
			fillRule: "evenodd",
			clipRule: "evenodd",
			d: "M12 3a9 9 0 100 18 9 9 0 000-18zm4.06 6.56a.75.75 0 00-1.12-1l-3.94 4.4-1.94-1.94a.75.75 0 00-1.06 1.06l2.5 2.5a.75.75 0 001.09-.03l4.47-5z"
		})
	}),
	error: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Db,
		children: /*#__PURE__*/ (0, B.jsx)("path", {
			fillRule: "evenodd",
			clipRule: "evenodd",
			d: "M12 3a9 9 0 100 18 9 9 0 000-18zm-2.47 5.47a.75.75 0 00-1.06 1.06L10.94 12l-2.47 2.47a.75.75 0 101.06 1.06L12 13.06l2.47 2.47a.75.75 0 101.06-1.06L13.06 12l2.47-2.47a.75.75 0 00-1.06-1.06L12 10.94l-2.47-2.47z"
		})
	}),
	warning: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Db,
		children: /*#__PURE__*/ (0, B.jsx)("path", {
			fillRule: "evenodd",
			clipRule: "evenodd",
			d: "M10.29 3.86L2.07 19.05A2 2 0 003.78 22h16.44a2 2 0 001.71-2.95L13.71 3.86a2 2 0 00-3.42 0zM12 9a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0112 9zm0 9a1 1 0 100-2 1 1 0 000 2z"
		})
	}),
	info: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Db,
		children: /*#__PURE__*/ (0, B.jsx)("path", {
			fillRule: "evenodd",
			clipRule: "evenodd",
			d: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 4a1 1 0 100 2 1 1 0 000-2zm-.75 3.75a.75.75 0 011.5 0v5.5a.75.75 0 01-1.5 0v-5.5z"
		})
	}),
	calendar: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [/*#__PURE__*/ (0, B.jsx)("rect", {
			x: "3",
			y: "4",
			width: "18",
			height: "18",
			rx: "2"
		}), /*#__PURE__*/ (0, B.jsx)("path", { d: "M16 2v4M8 2v4M3 10h18" })]
	}),
	clock: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [/*#__PURE__*/ (0, B.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "9"
		}), /*#__PURE__*/ (0, B.jsx)("path", { d: "M12 7v5l3 3" })]
	}),
	externalLink: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [
			/*#__PURE__*/ (0, B.jsx)("path", { d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" }),
			/*#__PURE__*/ (0, B.jsx)("path", { d: "M15 3h6v6" }),
			/*#__PURE__*/ (0, B.jsx)("path", { d: "M10 14L21 3" })
		]
	}),
	menu: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		strokeWidth: 2,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M4 6h16M4 12h16M4 18h16" })
	}),
	moreHorizontal: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Db,
		children: [
			/*#__PURE__*/ (0, B.jsx)("circle", {
				cx: "5",
				cy: "12",
				r: "1.5"
			}),
			/*#__PURE__*/ (0, B.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "1.5"
			}),
			/*#__PURE__*/ (0, B.jsx)("circle", {
				cx: "19",
				cy: "12",
				r: "1.5"
			})
		]
	}),
	search: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [/*#__PURE__*/ (0, B.jsx)("circle", {
			cx: "11",
			cy: "11",
			r: "8"
		}), /*#__PURE__*/ (0, B.jsx)("path", { d: "M21 21l-4.35-4.35" })]
	}),
	upload: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M12 16V4m0 0L7 9m5-5l5 5M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4" })
	}),
	arrowUp: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M12 19V5m0 0l-7 7m7-7l7 7" })
	}),
	arrowDown: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M12 5v14m0 0l7-7m-7 7l-7-7" })
	}),
	arrowsUpDown: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" })
	}),
	funnel: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" })
	}),
	eyeSlash: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M3.98 8.223A10.477 10.477 0 001.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" })
	}),
	viewColumns: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125z" })
	}),
	copy: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [/*#__PURE__*/ (0, B.jsx)("path", { d: "M8 4v12a2 2 0 002 2h8a2 2 0 002-2V7.242a2 2 0 00-.602-1.43L16.083 2.57A2 2 0 0014.685 2H10a2 2 0 00-2 2z" }), /*#__PURE__*/ (0, B.jsx)("path", { d: "M16 18v2a2 2 0 01-2 2H6a2 2 0 01-2-2V9a2 2 0 012-2h2" })]
	}),
	checkDouble: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [/*#__PURE__*/ (0, B.jsx)("path", { d: "M2 13l4 4L14 7" }), /*#__PURE__*/ (0, B.jsx)("path", { d: "M9 13l4 4L21 7" })]
	}),
	wrench: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Eb,
		children: /*#__PURE__*/ (0, B.jsx)("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" })
	}),
	stop: /*#__PURE__*/ (0, B.jsx)("svg", {
		...Db,
		children: /*#__PURE__*/ (0, B.jsx)("rect", {
			x: "6",
			y: "6",
			width: "12",
			height: "12",
			rx: "2"
		})
	}),
	microphone: /*#__PURE__*/ (0, B.jsxs)("svg", {
		...Eb,
		children: [
			/*#__PURE__*/ (0, B.jsx)("path", { d: "M12 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3z" }),
			/*#__PURE__*/ (0, B.jsx)("path", { d: "M19 10v1a7 7 0 01-14 0v-1" }),
			/*#__PURE__*/ (0, B.jsx)("path", { d: "M12 18v4m-4 0h8" })
		]
	})
};
zn(), Fn();
var kb = Nn("icon/global-icon-registry/state", 1, () => ({ entries: {} }));
function Ab(e) {
	return typeof e == "string" ? Ln(e) : e ?? null;
}
function jb(e) {
	return e == null ? null : e.__icons ?? e.icons ?? null;
}
function Mb(e, t, n) {
	let r = Ab(t), i = r?.iconVariants, a = jb(r)?.[e];
	if (r != null && a != null) return {
		entry: a,
		variantLists: [i, r.__iconEntryVariants != null && Object.hasOwn(r.__iconEntryVariants, e) ? r.__iconEntryVariants[e] : i]
	};
	let o = kb.entries[e];
	return o == null ? {
		entry: Ob[e] ?? n,
		variantLists: []
	} : {
		entry: o,
		variantLists: [i]
	};
}
function Nb({ entry: e, variantLists: t }, { size: n, variant: r }) {
	return typeof e == "function" ? e(r !== void 0 && t.length > 0 && t.every((e) => e?.includes(r) === !0) ? {
		size: n,
		variant: r
	} : { size: n }) : e;
}
function Pb(e, t, n) {
	return Nb(Mb(e, t), n);
}
// node_modules/@astryxdesign/core/dist/Icon/IconDefaultSizeContext.js
lu();
var Fb = ru("IconDefaultSizeContext", 1, null);
Fb.displayName = "IconDefaultSizeContext";
var Ib = Fb.Provider;
function Lb(e) {
	let t = (0, z.use)(Fb);
	return e ?? t ?? "md";
}
// node_modules/@astryxdesign/core/dist/Icon/IconSize.stylex.js
var Rb = {
	xsm: {
		kzqmXN: "x13u0t82",
		kZKoxP: "x89eeu2",
		$$css: !0
	},
	sm: {
		kzqmXN: "xomy6nw",
		kZKoxP: "x14eyxzr",
		$$css: !0
	},
	md: {
		kzqmXN: "x1vvatio",
		kZKoxP: "x1jxzzob",
		$$css: !0
	},
	lg: {
		kzqmXN: "x1gbskz6",
		kZKoxP: "xol4r8t",
		$$css: !0
	}
}, zb = {
	xsm: {
		kzqmXN: "x1jw3ynk",
		kZKoxP: "xvle69y",
		kGuDYH: "xboafo0",
		$$css: !0
	},
	sm: {
		kzqmXN: "xcdlrvm",
		kZKoxP: "x1l36t39",
		kGuDYH: "x1jchvi3",
		$$css: !0
	},
	md: {
		kzqmXN: "xwqq7k2",
		kZKoxP: "xmll18r",
		kGuDYH: "x1603h9y",
		$$css: !0
	},
	lg: {
		kzqmXN: "xp8d6y2",
		kZKoxP: "xam5rvr",
		kGuDYH: "xngnso2",
		$$css: !0
	}
};
D(), Mo(), Iv(), Qn();
var Bb = {
	root: {
		kmuXW: "x2lah0s",
		$$css: !0
	},
	span: {
		k1xSpc: "x3nfvp2",
		kGNEyG: "x6s0dn4",
		kjj79g: "xl56j7k",
		kmuXW: "x2lah0s",
		$$css: !0
	}
}, Vb = {
	xsm: {
		kzqmXN: "x13u0t82",
		kZKoxP: "x89eeu2",
		kGuDYH: "x1uq1jy3",
		$$css: !0
	},
	sm: {
		kzqmXN: "xomy6nw",
		kZKoxP: "x14eyxzr",
		kGuDYH: "x1qzu985",
		$$css: !0
	},
	md: {
		kzqmXN: "x1vvatio",
		kZKoxP: "x1jxzzob",
		kGuDYH: "xhhwgqx",
		$$css: !0
	},
	lg: {
		kzqmXN: "x1gbskz6",
		kZKoxP: "xol4r8t",
		kGuDYH: "x14nqahd",
		$$css: !0
	}
}, Hb = {
	primary: {
		kMwMTN: "xtbr613",
		$$css: !0
	},
	secondary: {
		kMwMTN: "xv9yike",
		$$css: !0
	},
	tertiary: {
		kMwMTN: "xv9yike",
		$$css: !0
	},
	disabled: {
		kMwMTN: "xqa6c3m",
		$$css: !0
	},
	accent: {
		kMwMTN: "xqwr325",
		$$css: !0
	},
	info: {
		kMwMTN: "x1gc9m53",
		$$css: !0
	},
	success: {
		kMwMTN: "x1vau044",
		$$css: !0
	},
	error: {
		kMwMTN: "xskb5cx",
		$$css: !0
	},
	warning: {
		kMwMTN: "x4z9hng",
		$$css: !0
	},
	inherit: {
		kMwMTN: "x1heor9g",
		$$css: !0
	},
	blue: {
		kMwMTN: "x1fns2mt",
		$$css: !0
	},
	red: {
		kMwMTN: "xeffzf7",
		$$css: !0
	},
	green: {
		kMwMTN: "xmxeech",
		$$css: !0
	},
	gray: {
		kMwMTN: "x1eyinzz",
		$$css: !0
	},
	cyan: {
		kMwMTN: "x157w0xa",
		$$css: !0
	},
	teal: {
		kMwMTN: "x1f3zxcb",
		$$css: !0
	},
	yellow: {
		kMwMTN: "x1g6zdft",
		$$css: !0
	},
	orange: {
		kMwMTN: "xxu74a4",
		$$css: !0
	},
	pink: {
		kMwMTN: "x1kxxfg5",
		$$css: !0
	},
	purple: {
		kMwMTN: "xzdw94u",
		$$css: !0
	}
};
function Ub(e) {
	return e != null && e !== "" ? {
		role: "img",
		"aria-label": e,
		"aria-hidden": void 0
	} : { "aria-hidden": "true" };
}
function Wb({ icon: e, color: t = "inherit", size: n, variant: r, label: i, ref: a, className: o, style: s, xstyle: c, ...l }) {
	let u = Lb(n), d = Ub(i);
	return typeof e == "string" ? /*#__PURE__*/ (0, B.jsx)(Gb, {
		name: e,
		color: t,
		size: u,
		variant: r,
		a11yProps: d,
		className: o,
		style: s,
		xstyle: c,
		svgRef: a,
		spanProps: l
	}) : /*#__PURE__*/ (0, B.jsx)(e, {
		ref: a,
		...d,
		...ib(Zn("icon", {
			size: u,
			color: t
		}), C(Bb.root, Hb[t], Rb[u], c), o ?? void 0, s),
		...l
	});
}
Wb.displayName = "Icon";
function Gb({ name: e, color: t, size: n, variant: r, a11yProps: i, className: a, style: o, xstyle: s, svgRef: c, spanProps: l }) {
	let u = Do(), d = Pb(e, u, {
		size: n,
		variant: r
	}), f = (0, z.useCallback)((e) => c == null ? void 0 : Fv(c)(e?.querySelector("svg") ?? null), [
		c,
		e,
		u,
		n,
		r
	]);
	if (d == null) return null;
	let p = l ?? {};
	return /*#__PURE__*/ (0, B.jsx)("span", {
		ref: c == null ? void 0 : f,
		...i,
		...p,
		...ib(Zn("icon", {
			size: n,
			color: t
		}), C(Bb.span, Hb[t], Vb[n], s), a ?? void 0, o),
		children: d
	});
}
function Kb(e, t) {
	return typeof e == "string" || typeof e == "function" || typeof e == "object" && e && "render" in e ? /*#__PURE__*/ (0, B.jsx)(Wb, {
		icon: e,
		...t
	}) : e;
}
// node_modules/@astryxdesign/core/dist/VisuallyHidden/VisuallyHidden.js
function qb({ children: e, as: t = "span", ref: n, ...r }) {
	let { xstyle: i, className: a, style: o, ...s } = r;
	return /*#__PURE__*/ (0, z.createElement)(t, {
		ref: n,
		...s,
		className: "x10l6tqk x1i1rx1s xjm9jq1 xkdpibf x1717udv xb3r6kr xzpqnlu xuxw1ft xng3xce x13vifvy x1o0tod x47corl x87ps6o"
	}, e);
}
qb.displayName = "VisuallyHidden";
// node_modules/@astryxdesign/core/dist/Layout/edgeCompensation.stylex.js
var Jb = "data-astryx-edge-comp";
// node_modules/@astryxdesign/core/dist/SizeContext/SizeContext.js
lu();
var Yb = ru("SizeContext", 1, null);
Yb.displayName = "SizeContext";
function Xb(e, t = "md") {
	let n = (0, z.use)(Yb);
	return e ?? n ?? t;
}
// node_modules/@astryxdesign/core/dist/ButtonGroup/ButtonGroupContext.js
Yb.Provider, lu();
var Zb = ru("ButtonGroupContext", 1, null);
Zb.displayName = "ButtonGroupContext";
function Qb() {
	return (0, z.use)(Zb);
}
lu(), Zh();
var $b = ru("PressGroupContext", 1, null);
$b.displayName = "PressGroupContext";
var ex = ru("PressGroupBandContext", 1, !1);
// node_modules/@astryxdesign/core/dist/InputGroup/InputGroupContext.js
ex.displayName = "PressGroupBandContext", lu();
var tx = ru("InputGroupContext", 1, null);
tx.displayName = "InputGroupContext";
function nx() {
	return (0, z.use)(tx);
}
// node_modules/@astryxdesign/core/dist/InputGroup/InputGroupInternalContext.js
lu();
var rx = ru("InputGroupInternalContext", 1, { isDisabled: !1 });
rx.displayName = "InputGroupInternalContext";
// node_modules/@astryxdesign/core/dist/InputGroup/groupStyles.js
var ix = { "data-astryx-input-group-item": "" }, ax = {
	buttonAddon: {
		krdFHd: "x132ell6",
		kVL7Gh: "x1y3chn8",
		kfmiAY: "x1lsh8a1",
		kT0f0o: "xz46atp",
		kZKoxP: "x1y436bp",
		kY2c9j: "xf5goe6",
		$$css: !0
	},
	inGroup: {
		kUk6DE: "x98rzlu",
		k7Eaqz: "xeuugli",
		kZKoxP: "x5yr21d",
		keTefX: "xd10s4z x1pwwqoy",
		krdFHd: "x15mokao x8eehn2",
		kVL7Gh: "xbiv7yw x1xrp5p4",
		kfmiAY: "x1ga7v0g x1ursdma",
		kT0f0o: "x16uus16 x1qa286i",
		kXnDq0: "x1pc0aet",
		$$css: !0
	}
};
Nu(), ad(), Mn(), ym();
var ox = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, sx = {
	top: "--astryx-hit-inset-top",
	right: "--astryx-hit-inset-right",
	bottom: "--astryx-hit-inset-bottom",
	left: "--astryx-hit-inset-left"
};
function cx(e, t) {
	return {
		x: Math.max(t.left - e.right, e.left - t.right),
		y: Math.max(t.top - e.bottom, e.top - t.bottom)
	};
}
function lx(e, t) {
	return {
		left: e.left - t.left,
		top: e.top - t.top,
		right: e.right + t.right,
		bottom: e.bottom + t.bottom
	};
}
function ux(e, t) {
	return e.left < t.right && t.left < e.right && e.top < t.bottom && t.top < e.bottom;
}
function dx(e, t) {
	let n = Math.max(0, (t - (e.right - e.left)) / 2), r = Math.max(0, (t - (e.bottom - e.top)) / 2);
	return {
		top: r,
		right: n,
		bottom: r,
		left: n
	};
}
function fx(e, t, n = 44, r = dx(e, n)) {
	if (r.top === 0 && r.right === 0 && r.bottom === 0 && r.left === 0) return ox;
	let i = { ...r };
	for (let a of t) {
		let t = cx(e, a);
		if (t.x < 0 && t.y < 0) continue;
		let o = {
			top: Math.max(0, t.y) / 2,
			right: Math.max(0, t.x) / 2,
			bottom: Math.max(0, t.y) / 2,
			left: Math.max(0, t.x) / 2
		}, s = lx(e, r), c = lx(a, dx(a, n));
		(ux(s, lx(a, o)) || ux(c, lx(e, o)) || ux(s, c)) && (t.x >= t.y ? a.left >= e.right ? i.right = Math.min(i.right, o.right) : i.left = Math.min(i.left, o.left) : a.top >= e.bottom ? i.bottom = Math.min(i.bottom, o.bottom) : i.top = Math.min(i.top, o.top));
	}
	return i;
}
function px(e, t, n) {
	let r = Math.max(e.left - t, 0, t - e.right), i = Math.max(e.top - n, 0, n - e.bottom);
	return Math.hypot(r, i);
}
function mx(e, t) {
	for (let n of [
		"top",
		"right",
		"bottom",
		"left"
	]) e.style.setProperty(sx[n], `${t[n]}px`);
}
var hx = (/* @__PURE__ */ "a[href].area[href].button.input:not([type=\"hidden\"]).select.textarea.summary.label[for].[contenteditable=\"\"].[contenteditable=\"true\"].[role=\"button\"].[role=\"link\"].[role=\"checkbox\"].[role=\"radio\"].[role=\"switch\"].[role=\"tab\"].[role=\"menuitem\"].[role=\"menuitemcheckbox\"].[role=\"menuitemradio\"].[role=\"treeitem\"].[role=\"combobox\"].[role=\"textbox\"].[role=\"searchbox\"].[role=\"spinbutton\"].[role=\"option\"].[role=\"slider\"].[tabindex]:not([tabindex=\"-1\"])".split(".")).join(","), gx = "(pointer: coarse)", _x = 4, vx = 100, yx = 150, bx = {
	capture: !0,
	passive: !0
}, xx = {
	childList: !0,
	subtree: !0,
	attributes: !0,
	attributeFilter: [
		"href",
		"type",
		"for",
		"contenteditable",
		"role",
		"tabindex"
	]
};
function Sx() {
	return typeof performance > "u" ? Date.now() : performance.now();
}
var Cx = /* @__PURE__ */ new Map(), wx = /* @__PURE__ */ new Set(), Tx = /* @__PURE__ */ new WeakMap(), Ex = /* @__PURE__ */ new Map(), Dx = null, Ox = null, kx = null, Ax = null, jx = null, Mx = null, Nx = !1, Px = null, Fx = null, Ix = null, Lx = kn("utils/hit-area/scroll-gate", 1, () => ({
	isScrolling: !1,
	timer: void 0,
	stop: null,
	onEnd: /* @__PURE__ */ new Set()
}));
function Rx() {
	Ix?.(), Ix = null, Fx = null, Px = null;
}
function zx(e, t) {
	return e.top === t.top && e.right === t.right && e.bottom === t.bottom && e.left === t.left;
}
function Bx(e, t) {
	zx(e.last, t) || (e.last = t, e.onInsets(t));
}
function Vx(e, t) {
	let { element: n } = e;
	if (t === n || t.contains(n) || n.contains(t)) return !0;
	let r = t.control;
	return r != null && n.contains(r);
}
function Hx(e) {
	let { left: t, top: n, right: r, bottom: i } = e.getBoundingClientRect();
	return {
		left: t,
		top: n,
		right: r,
		bottom: i
	};
}
var Ux = {
	x: 1,
	y: 1
};
function Wx(e, t) {
	if (!(t > 0) || !(e > 0)) return 1;
	let n = e / t;
	return Math.abs(n - 1) < .001 ? 1 : n;
}
function Gx(e, t) {
	let n = e, r = n.offsetWidth ?? 0, i = n.offsetHeight ?? 0;
	if (r === 0 || i === 0 || Math.abs(t.right - t.left - r) <= 1 && Math.abs(t.bottom - t.top - i) <= 1) return Ux;
	let a = e.ownerDocument.defaultView?.getComputedStyle(e);
	if (a == null || !a.width.endsWith("px")) return Ux;
	let o = (e) => Number.parseFloat(e) || 0, s = a.boxSizing !== "border-box", c = o(a.width) + (s ? o(a.paddingLeft) + o(a.paddingRight) + o(a.borderLeftWidth) + o(a.borderRightWidth) : 0), l = o(a.height) + (s ? o(a.paddingTop) + o(a.paddingBottom) + o(a.borderTopWidth) + o(a.borderBottomWidth) : 0);
	return {
		x: Wx(t.right - t.left, c),
		y: Wx(t.bottom - t.top, l)
	};
}
function Kx(e, t, n) {
	return n.x === 1 && n.y === 1 ? e : {
		left: t.left + (e.left - t.left) / n.x,
		top: t.top + (e.top - t.top) / n.y,
		right: t.left + (e.right - t.left) / n.x,
		bottom: t.top + (e.bottom - t.top) / n.y
	};
}
function qx(e) {
	for (let t = e; t != null; t = t.parentElement) if (Cx.has(t)) return t;
	return null;
}
function Jx(e) {
	if (typeof MutationObserver > "u" ? Px = null : Fx === e ? gm(xx) : (Rx(), Fx = e, Ix = mm(e, xx, Xx)), Px != null) {
		for (let e of Px) e.isConnected || Px.delete(e);
		return [...Px];
	}
	let t = /* @__PURE__ */ new Set();
	return Yx(t, e), Px = t, [...t];
}
function Yx(e, t) {
	td(t) && t.matches(hx) && e.add(qx(t) ?? t);
	for (let n of t.querySelectorAll(hx)) e.add(qx(n) ?? n);
}
function Xx(e) {
	let t = Px;
	if (t != null) for (let n of e) {
		if (n.type !== "attributes") {
			n.addedNodes.forEach((e) => {
				td(e) && Yx(t, e);
			});
			continue;
		}
		let { target: e } = n;
		td(e) && (e.matches(hx) ? t.add(qx(e) ?? e) : Cx.has(e) || t.delete(e));
	}
}
function Zx(e) {
	if (e.matches(hx)) return !0;
	for (let t of e.querySelectorAll(hx)) if (qx(t) === e) return !0;
	return !1;
}
function Qx(e) {
	let t = Px;
	if (t == null) return;
	for (let n of e.querySelectorAll(hx)) t.delete(n);
	Yx(t, e);
	let n = e.parentElement == null ? null : qx(e.parentElement);
	n != null && t.has(n) && !Zx(n) && t.delete(n);
}
function $x(e) {
	let t = Px;
	t != null && (t.delete(e), Yx(t, e));
}
function eS(e) {
	return Jx(e).map((e) => ({
		element: e,
		rect: Hx(e)
	}));
}
function tS(e, t) {
	let n = Hx(e.element), r = Gx(e.element, n), i = Math.max(0, e.minSize), a = lx(n, {
		top: i * r.y,
		right: i * r.x,
		bottom: i * r.y,
		left: i * r.x
	}), o = t.filter(({ element: t, rect: n }) => n.right > n.left && n.bottom > n.top && ux(a, n) && !Vx(e, t)).map(({ rect: e }) => e);
	return {
		target: n,
		insets: fx(Kx(n, n, r), o.map((e) => Kx(e, n, r)), e.minSize, e.growth?.(Kx(n, n, r), (e) => Kx(e, n, r))),
		neighbours: o
	};
}
function nS(e) {
	return typeof e.getAnimations == "function" ? (td(e) ? e.getAnimations({ subtree: !0 }) : e.getAnimations()).filter((e) => {
		if (e.playState !== "running" && e.playState !== "paused") return !1;
		let t = e.effect?.getComputedTiming().endTime;
		return typeof t == "number" && Number.isFinite(t);
	}) : [];
}
var rS = /^(transform|translate|scale|rotate|offset[A-Z]\w*|inset\w*|top|right|bottom|left|(min|max)?(Width|Height|width|height|BlockSize|InlineSize)|blockSize|inlineSize|margin\w*|padding\w*)$/;
function iS(e) {
	let t = e.effect;
	return typeof t?.getKeyframes != "function" || t.getKeyframes().some((e) => Object.keys(e).some((e) => rS.test(e)));
}
function aS(e) {
	return nS(e).filter((e) => e.playState === "running" && iS(e));
}
function oS(e, t) {
	Promise.allSettled(e.map(async (e) => e.finished)).then(t);
}
function sS(e, t) {
	let n = !1;
	for (let r of t) {
		let t = r.effect?.target;
		t != null && t !== e.element && t.contains(e.element) && (n = !0, e.heldBy.has(r) || (e.heldBy.add(r), oS([r], () => {
			e.heldBy.delete(r), e.isVisible && Cx.get(e.element)?.watches.has(e) && pS(e);
		})));
	}
	return n;
}
function cS() {
	if (Dx = null, Lx.isScrolling) return;
	let e = [...wx].filter((e) => e.isVisible);
	if (wx.clear(), !Nx || e.length === 0) return;
	let t = e[0].element.ownerDocument, n = aS(t), r = e.filter((e) => !sS(e, n));
	if (r.length === 0) return;
	let i = eS(t), a = Sx(), o = [];
	for (let e of r) o.length > 0 && Sx() - a > _x ? wx.add(e) : o.push({
		watch: e,
		insets: tS(e, i).insets
	});
	for (let { watch: e, insets: t } of o) Bx(e, t);
	wx.size > 0 && lS();
}
function lS() {
	Dx == null && !Lx.isScrolling && typeof requestAnimationFrame == "function" && (Dx = requestAnimationFrame(cS));
}
function uS() {
	Lx.isScrolling = !0, Lx.timer !== void 0 && clearTimeout(Lx.timer), Lx.timer = setTimeout(dS, yx);
}
function dS() {
	if (Lx.timer !== void 0 && (clearTimeout(Lx.timer), Lx.timer = void 0), Lx.isScrolling) {
		Lx.isScrolling = !1;
		for (let e of [...Lx.onEnd]) e();
	}
}
function fS() {
	wx.size > 0 && lS();
}
function pS(e) {
	Nx && (wx.add(e), lS());
}
function mS() {
	for (let e of Cx.values()) e.watches.forEach(pS);
}
function hS(e) {
	for (let t = e.target instanceof Element ? e.target : null; t != null; t = t.parentElement) if (Cx.has(t)) {
		gS(t, e);
		return;
	}
}
function gS(e, t) {
	let n = Cx.get(e);
	if (n == null || (n.disarm?.(), !Nx || t.pointerType !== "touch")) return;
	let r = [...n.watches].filter((e) => e.checkAtPress);
	if (r.length === 0) return;
	let i = {
		x: t.clientX,
		y: t.clientY,
		target: t.target
	}, a = r.some((e) => e.heldBy.size > 0), o = a && yS(e, n, r, i, eS(e.ownerDocument));
	if (a && !o) return;
	let s = (t) => {
		u(), t.detail !== 0 && (o || bS(e, n, r, i)) && (t.preventDefault(), t.stopPropagation());
	}, c = e.ownerDocument, l = null, u = () => {
		e.removeEventListener("click", s, !0), e.removeEventListener("pointercancel", u, !0), l?.(), l = null, n.disarm === u && (n.disarm = null);
	};
	e.addEventListener("click", s, !0), e.addEventListener("pointercancel", u, !0);
	let d = c.defaultView;
	d != null && (l = wu(d, "pointerdown", u)), n.disarm = u;
}
function _S(e, t) {
	let n = e.ownerDocument.defaultView?.getComputedStyle(e).transform, r = /^matrix\(([^,]+),[^,]+,[^,]+,([^,]+),/.exec(n ?? "");
	if (r == null) return t;
	let i = Number.parseFloat(r[1]), a = Number.parseFloat(r[2]);
	if (!(i > 0) || !(a > 0)) return t;
	let o = (t.left + t.right) / 2, s = (t.top + t.bottom) / 2, c = (t.right - t.left) / i / 2, l = (t.bottom - t.top) / a / 2;
	return {
		left: o - c,
		top: s - l,
		right: o + c,
		bottom: s + l
	};
}
function vS(e) {
	let { element: t } = e, n = nS(t);
	n.length === 0 ? pS(e) : oS(n, () => {
		Cx.get(t)?.watches.has(e) && pS(e);
	});
}
function yS(e, t, n, r, i) {
	let a = !1;
	for (let e of n) {
		let { target: t, insets: n, neighbours: o } = tS(e, i), s = px(_S(e.element, t), r.x, r.y);
		a ||= o.some((e) => px(e, r.x, r.y) < s), zx(e.last, n) || vS(e);
	}
	let o = [...t.watches].some((e) => e.ownsDescendantTouches) && r.target instanceof Node && r.target !== e && e.contains(r.target);
	return a && !o;
}
function bS(e, t, n, r) {
	let i = e.ownerDocument, a = aS(i), o = (e, t) => a.some((n) => {
		let r = n.effect?.target;
		return r != null && r.contains(e) && (t || r !== e);
	});
	return !o(e, !1) && yS(e, t, n, r, eS(i).filter((e) => !o(e.element, !0)));
}
function xS(e) {
	let t = Ex.get(e);
	t != null && clearTimeout(t), Ex.set(e, setTimeout(() => {
		Ex.delete(e);
		for (let [t, n] of Cx) t.parentElement === e && n.watches.forEach(pS);
	}, vx));
}
function SS(e, t) {
	let n = e.parentElement;
	jx?.observe(e), Mx?.observe(e), n != null && Mx?.observe(n);
	let r = n == null ? null : hm(n, () => xS(n));
	t.release = () => {
		jx?.unobserve(e), Mx?.unobserve(e);
		let i = [...Cx.keys()].some((t) => t !== e && t.parentElement === n);
		if (n != null && !i) {
			Mx?.unobserve(n);
			let e = Ex.get(n);
			e != null && (clearTimeout(e), Ex.delete(n));
		}
		r?.(), t.disarm?.();
	};
}
function CS() {
	if (Ox != null) {
		if (Ox.addEventListener("resize", mS), Lx.stop == null) {
			let e = wu(Ox, "scroll", uS), t = wu(Ox, "scrollend", dS);
			Lx.stop = () => {
				e(), t();
			};
		}
		Lx.onEnd.add(fS), kx = Ox.document, kx.addEventListener("pointerdown", hS, bx), typeof IntersectionObserver == "function" && (jx = new IntersectionObserver((e) => {
			for (let t of e) Cx.get(t.target)?.watches.forEach((e) => {
				e.isVisible = t.isIntersecting, e.isVisible ? pS(e) : wx.delete(e);
			});
		})), typeof ResizeObserver == "function" && (Mx = new ResizeObserver((e) => {
			for (let t of e) {
				let { width: e, height: n } = t.contentRect, r = `${e}x${n}`, i = Tx.get(t.target);
				if (Tx.set(t.target, r), i !== void 0 && i !== r) for (let [e, n] of Cx) (e === t.target || e.parentElement === t.target) && n.watches.forEach(pS);
			}
		}));
		for (let [e, t] of Cx) t.watches.forEach((e) => {
			e.isVisible = jx == null;
		}), SS(e, t), jx ?? t.watches.forEach(pS);
	}
}
function wS() {
	for (let e of Cx.values()) e.release?.(), e.release = null;
	Ox?.removeEventListener("resize", mS), Lx.onEnd.delete(fS), Lx.onEnd.size === 0 && (Lx.stop?.(), Lx.stop = null, Lx.timer !== void 0 && (clearTimeout(Lx.timer), Lx.timer = void 0), Lx.isScrolling = !1), kx?.removeEventListener("pointerdown", hS, bx), kx = null, jx?.disconnect(), Mx?.disconnect(), jx = null, Mx = null, Ex.forEach((e) => clearTimeout(e)), Ex.clear(), Rx(), Dx != null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Dx), Dx = null, wx.clear();
}
function TS() {
	let e = Ax?.matches ?? !1;
	if (e !== Nx) {
		if (Nx = e, Nx) CS();
		else {
			wS();
			for (let e of Cx.values()) e.watches.forEach((e) => Bx(e, ox));
		}
	}
}
function ES(e, t, { minSize: n = 44, ownsDescendantTouches: r = !1, growth: i, checkAtPress: a = !0 } = {}) {
	let o = e.ownerDocument.defaultView;
	if (o == null) return () => {};
	Ox = o;
	let s = o.matchMedia?.(gx) ?? null;
	s !== Ax && (Ax?.removeEventListener("change", TS), Ax = s, Ax?.addEventListener("change", TS)), TS();
	let c = {
		element: e,
		minSize: n,
		ownsDescendantTouches: r,
		growth: i,
		checkAtPress: a,
		onInsets: t,
		isVisible: Nx && jx == null,
		last: ox,
		heldBy: /* @__PURE__ */ new Set()
	}, l = Cx.get(e);
	return l == null ? (l = {
		watches: /* @__PURE__ */ new Set(),
		release: null,
		disarm: null
	}, Cx.set(e, l), Qx(e), l.watches.add(c), Nx && SS(e, l)) : (c.isVisible = [...l.watches][0]?.isVisible ?? c.isVisible, l.watches.add(c)), c.isVisible && pS(c), () => {
		let t = Cx.get(e);
		t != null && t.watches.delete(c) && (wx.delete(c), t.watches.size === 0 && (t.release?.(), Cx.delete(e), $x(e)), Cx.size === 0 && (wS(), Ax?.removeEventListener("change", TS), Ax = null, Ox = null, Nx = !1));
	};
}
// node_modules/@astryxdesign/core/dist/utils/touchHitArea.js
var DS = {};
function OS(e, t, { growth: n, checkAtPress: r, ownsDescendantTouches: i = !0 }) {
	let a = () => {}, o = !1, s = !1, c = !1, l = () => {
		a(), c && (c = !1, mx(e, ox));
	}, u = () => {
		a = ES(e, (t) => {
			let n = nS(e.parentElement ?? e);
			n.length === 0 ? (c = !0, mx(e, t)) : s || (s = !0, oS(n, () => {
				s = !1, o || (l(), u());
			}));
		}, {
			minSize: t,
			ownsDescendantTouches: i,
			growth: n == null ? void 0 : (t, r) => n(t, r, e),
			checkAtPress: r
		});
	};
	return u(), () => {
		o = !0, l();
	};
}
var kS = /* @__PURE__ */ new WeakMap();
function AS(e, t) {
	let n = kS.get(e);
	n ?? (n = {
		stop: OS(e, 44, t),
		holders: 0
	}, kS.set(e, n)), n.holders += 1;
	let r = n, i = !1;
	return () => {
		i || (i = !0, --r.holders, queueMicrotask(() => {
			r.holders === 0 && kS.get(e) === r && (kS.delete(e), r.stop());
		}));
	};
}
function jS(e, t = DS) {
	return (0, z.useCallback)((n) => {
		if (e && n != null) return AS(n, t);
	}, [e, t]);
}
// node_modules/@astryxdesign/core/dist/Button/buttonHitArea.js
yo();
var MS = { ownsDescendantTouches: !1 }, NS = _o("ButtonHitAreaContext", 1, MS);
NS.displayName = "ButtonHitAreaContext";
// node_modules/@astryxdesign/core/dist/internal/touchHitArea.stylex.js
var PS = {
	layer: {
		k5JduY: "x1fjtqre",
		kwXMNM: "x7b72wb",
		kv0HGH: "x1ukc1h5",
		kJYu5r: "x1c440c0",
		$$css: !0
	},
	layerBelowChildren: {
		kgeoSG: "xrfab51",
		kEoFBp: "xjupvsi",
		kFcpXp: "xg52tuh",
		ksxFz7: "x1la2cvp",
		$$css: !0
	}
};
// node_modules/@astryxdesign/core/dist/Link/LinkContext.js
yo();
var FS = _o("LinkContext", 1, null);
// node_modules/@astryxdesign/core/dist/Link/useLinkComponent.js
FS.displayName = "LinkContext", yh();
function IS(e) {
	function t({ href: t, to: n, ref: r, ...i }) {
		return !vh(t) || !vh(n) ? /*#__PURE__*/ (0, z.createElement)("a", {
			ref: r,
			...i
		}) : e === "a" ? /*#__PURE__*/ (0, z.createElement)("a", {
			ref: r,
			...i,
			href: t
		}) : /*#__PURE__*/ (0, z.createElement)(e, {
			ref: r,
			...i,
			href: t,
			to: n ?? t
		});
	}
	return t.displayName = `SafeLink(${typeof e == "string" ? e : e.displayName || e.name || "Component"})`, t;
}
function LS(e) {
	let t = (0, z.use)(FS), n = e ?? t?.component ?? "a";
	return (0, z.useMemo)(() => IS(n), [n]);
}
Ch(), M();
var RS = {
	"--astryx-press-alpha": "var(--astryx-press-alpha)",
	__varGroupHash__: "x1qqxm5o"
};
ne["--duration-exit"], `${ne["--duration-exit"]}${Sh.duration}`;
var zS = RS["--astryx-press-alpha"];
`${k["--color-overlay-hover"]}${k["--color-overlay-hover"]}`, `${k["--color-overlay-pressed"]}${k["--color-overlay-pressed"]}`, `${k["--color-neutral"]}${k["--color-neutral"]}`, `${k["--color-overlay-pressed"]}${zS}`, ie["--ease-exit"];
var BS = {
	backgroundColor: {
		"--astryx-press-alpha": "x11z29ks xli5ek3",
		kKVMdj: "x14e4jsf",
		k44tkh: "xem8lmn xogcwkh",
		kyAemX: "x1t1ddl7",
		kWV6AL: "xziyay6",
		"--_press-paint": "xz2mauf",
		"--_press-paint-image": "x1l7afqf",
		kWkggS: "xjbqb8w x1anq1lc x1s5nr2v x13ugjdw xl8sb5e xoevpu5 xprvw0a",
		kKwaWg: "x7ngsy6 xubczrd",
		$$css: !0
	},
	backgroundImage: {
		"--astryx-press-alpha": "x11z29ks xli5ek3",
		kKVMdj: "x14e4jsf",
		k44tkh: "xem8lmn xogcwkh",
		kyAemX: "x1t1ddl7",
		kWV6AL: "xziyay6",
		"--_press-paint": "xz2mauf",
		"--_press-paint-image": "x1l7afqf",
		kKwaWg: "x7uyq82 x3f84ok x7ngsy6 xubczrd xmvprkv xetgvay",
		$$css: !0
	},
	backgroundImageOnNeutral: {
		"--astryx-press-alpha": "x11z29ks xli5ek3",
		kKVMdj: "x14e4jsf",
		k44tkh: "xem8lmn xogcwkh",
		kyAemX: "x1t1ddl7",
		kWV6AL: "xziyay6",
		"--_press-paint": "xz2mauf",
		"--_press-paint-image": "x1l7afqf",
		kKwaWg: "x14bno8m xzmimnh xvbnuu x5rw36h x1qxwyo6 x1otsd3y xo3fi6e",
		$$css: !0
	},
	pressedBackgroundColor: {
		"--astryx-press-alpha": "x11z29ks xli5ek3",
		kKVMdj: "x14e4jsf",
		k44tkh: "xem8lmn xogcwkh",
		kyAemX: "x1t1ddl7",
		kWV6AL: "xziyay6",
		"--_press-paint": "xz2mauf",
		"--_press-paint-image": "x1l7afqf",
		kWkggS: "x1anq1lc x1s5nr2v x13ugjdw xl8sb5e",
		kKwaWg: "x7ngsy6 xubczrd",
		$$css: !0
	},
	pressedAlpha: {
		"--astryx-press-alpha": "x11z29ks xli5ek3",
		kKVMdj: "x14e4jsf",
		k44tkh: "xem8lmn xogcwkh",
		kyAemX: "x1t1ddl7",
		kWV6AL: "xziyay6",
		"--_press-paint": "xz2mauf",
		"--_press-paint-image": "x1l7afqf",
		$$css: !0
	}
};
M(), Ch(), RS["--astryx-press-alpha"], `${k["--color-overlay-hover"]}${k["--color-overlay-hover"]}`, `${k["--color-overlay-pressed"]}${k["--color-overlay-pressed"]}`, ne["--duration-exit"], `${ne["--duration-exit"]}${Sh.duration}`, ie["--ease-exit"], `${A["--border-width"]}`;
var VS = {
	cell: {
		kKwaWg: "x7ngsy6 x10ogxw0 xubczrd x18xnkjv",
		kKVMdj: "x14e4jsf x6su2wr",
		kHBbk8: "xif6eam",
		kgeoSG: "x1ocadqd",
		kEoFBp: "x1ukh9kf",
		kFcpXp: "xrkptjy",
		kxmVGU: "xjscm90",
		kPB484: "x1kec4ew",
		km8f2m: "x13r5q6d",
		kLkRvE: "x1dn949c",
		k5QlbN: "xw7rim2 xr9xsjc",
		k7EzDT: "x1bxn267",
		kQZAMR: "x1osot8d xbkwwzw",
		kZiNAr: "x10t12yn",
		k8Tatv: "x1dn5vsf",
		$$css: !0
	},
	overDividers: {
		kGVxlE: "x1a8j72w x1gmmbal xnwmnb6 x1smloqv xmo6azi x1spxf8v xvofup6 xv3779j xrpmvov",
		k96MEf: "x1v1ro1q",
		k5Ofw7: "x1rj2gwv",
		$$css: !0
	},
	cellWithoutLayer: {
		kKwaWg: "x18o3ruo",
		kKVMdj: "x14e4jsf",
		kHBbk8: "xrqzsdu",
		kgeoSG: "x1995whq",
		$$css: !0
	},
	cellOnImage: {
		kKwaWg: "x7uyq82 x3f84ok x7ngsy6 x10ogxw0 xubczrd x18xnkjv xmvprkv xetgvay",
		$$css: !0
	},
	cellOnImagePressOnly: {
		kKwaWg: "x7uyq82 x3f84ok x7ngsy6 x10ogxw0 xubczrd x18xnkjv",
		$$css: !0
	}
}, HS = { control: {
	k6sLGO: "x1mrddfy",
	$$css: !0
} };
// node_modules/@astryxdesign/core/dist/hooks/usePressFeedback.js
o_();
function US() {
	return (0, z.useEffect)(() => Ig(), []), zg;
}
// node_modules/@astryxdesign/core/dist/i18n/generated-english/Button/Button.generated.js
var WS = { "@astryx.button.loading": "Loading" };
// node_modules/@astryxdesign/core/dist/utils/isRenderable.js
function GS(e) {
	return e != null && typeof e != "boolean" && e !== "";
}
D(), by(), M(), Ev(), zv(), Qn(), Wy(), Fl(WS);
var KS = /* @__PURE__ */ new Set([
	"true",
	"menu",
	"listbox"
]), qS = {
	base: {
		"--button-focus-offset": "x16bblx1",
		kInvED: "x1wfwxd8 x13aywxo",
		kVAEAm: "x1n2onr6",
		k1xSpc: "x3nfvp2",
		kGNEyG: "x6s0dn4",
		kjj79g: "xl56j7k",
		kOIVth: "x1txdalj",
		k8WAf4: "xce4md1",
		kg3NbH: "xrrkdod",
		kMzoRj: "xc342km",
		ksu8eU: "xng3xce",
		kaIpWk: "x1jxw6zd",
		kMv6JI: "xjb2p0i",
		kGuDYH: "xcr08ib",
		kLWn49: "x1kq96og",
		k63SB2: "x1e4wzip",
		khDVqt: "xuxw1ft",
		k7Eaqz: "xeuugli",
		ks0D6T: "x193iq5w",
		kkrTdU: "x1ypdohk x16khyan",
		k1ekBW: "xrafxwg",
		kIyJzY: "xuedmi6 x12w9bfk",
		kAMwcw: "xlr8y92",
		$$css: !0
	},
	pressable: {
		k3aq6I: "x3oybdh x8ppqj x1249l8d xbht4k1 x1ex9uxt x3y5scg xg3abmg xoigjuk",
		$$css: !0
	},
	trackedOverlay: {
		kgSjnq: "x1vl4g35",
		$$css: !0
	},
	pressableTracked: {
		k3aq6I: "x3oybdh x3y5scg xg3abmg xoigjuk",
		$$css: !0
	},
	inactive: {
		kkrTdU: "xt0e3qv",
		kKwaWg: "x18o3ruo",
		k3aq6I: "x1c071of x1pdlv7q x1ylxtyb",
		$$css: !0
	},
	disabled: {
		kSiTet: "xbyyjgo",
		$$css: !0
	},
	ariaDisabled: {
		kKwaWg: "x18o3ruo xuqm82a x1bev2v5",
		$$css: !0
	},
	iconOnly: {
		"--button-icon-only-aspect": "x1v15ycx",
		kOBAk4: "xioom0i",
		kg3NbH: "xnjsko4",
		k8WAf4: "xt970qd",
		kmuXW: "x2lah0s",
		ks0D6T: "x1x1rfll",
		$$css: !0
	},
	iconWrapper: {
		k1xSpc: "x3nfvp2",
		kGNEyG: "x6s0dn4",
		kjj79g: "xl56j7k",
		kmuXW: "x2lah0s",
		$$css: !0
	},
	contentWrapper: {
		k1xSpc: "x78zum5",
		kzQI83: "x1iyjqo2",
		kmuXW: "xs83m0k",
		kCS8Yb: "xdl72j9",
		kSGwAc: "xkh2ocl",
		kXwgrk: "x1beo9mf",
		kwnvtZ: "x18qz0cn",
		kGNEyG: "x1h91t0o",
		kjj79g: "xarpa2k",
		kOIVth: "x14kbac9",
		k7Eaqz: "xeuugli",
		$$css: !0
	},
	link: {
		kybGjl: "x1hl2dhg",
		$$css: !0
	}
}, JS = { width: (e) => [{
	kzqmXN: e == null ? e : "x5lhr3w",
	$$css: !0
}, { "--x-width": ((e) => typeof e == "number" ? e + "px" : e ?? void 0)(e) }] }, YS = {
	sm: {
		kZKoxP: "x7xd7g3",
		$$css: !0
	},
	md: {
		kZKoxP: "x11l75t8",
		$$css: !0
	},
	lg: {
		kZKoxP: "xbswrv2",
		$$css: !0
	}
}, XS = {
	sm: {
		kZKoxP: "x6k0iem",
		$$css: !0
	},
	md: {
		kZKoxP: "x1ueg155",
		$$css: !0
	},
	lg: {
		kZKoxP: "xssyfek",
		$$css: !0
	}
}, ZS = {
	none: {
		kGVxlE: "x1gnnqk1",
		$$css: !0
	},
	low: {
		kGVxlE: "x1i5ehqx",
		$$css: !0
	},
	med: {
		kGVxlE: "x14hfi27",
		$$css: !0
	},
	high: {
		kGVxlE: "x1kcpxr7",
		$$css: !0
	}
}, QS = {
	primary: {
		kWkggS: "x1ewilqj",
		kMwMTN: "x17wrial",
		$$css: !0
	},
	secondary: {
		kWkggS: "x17x4s8c",
		kMwMTN: "x1tgivj0",
		$$css: !0
	},
	ghost: {
		kWkggS: "xjbqb8w",
		kMwMTN: "x1tgivj0",
		$$css: !0
	},
	destructive: {
		kWkggS: "x1pjz0fi",
		kMwMTN: "x1m024r3",
		kMzoRj: "xc342km x13rsnn2",
		ksu8eU: "xng3xce xx61lck",
		kVAM5u: "x1w1tqly",
		kjBf7l: "x1e0x2sz",
		$$css: !0
	}
}, $S = {
	sm: "sm",
	md: "sm",
	lg: "md"
};
ne["--duration-medium-min"];
var eC = {
	hiddenContent: {
		kMwMTN: "x19co3pv",
		$$css: !0
	},
	hiddenContentDelayed: {
		kKVMdj: "x1ffowhz",
		k44tkh: "xjlvqhv",
		kWV6AL: "x10e4vud",
		kKxzle: "x17yabm6 x14q22ui",
		$$css: !0
	}
}, tC = {
	horizontal: {
		krdFHd: "x15mokao x8eehn2",
		kVL7Gh: "xbiv7yw x1xrp5p4",
		kfmiAY: "x1ga7v0g x1ursdma",
		kT0f0o: "x16uus16 x1qa286i",
		k2ei4v: "xgbv0en x1pjv70x",
		kVhnKS: "x1t7ytsu xyf0ibl",
		kGJrpR: "x1j92z86",
		$$css: !0
	},
	vertical: {
		krdFHd: "x15mokao x8eehn2",
		kfmiAY: "x1ga7v0g x2qxyot",
		kVL7Gh: "xbiv7yw x1muvjzw",
		kT0f0o: "x16uus16 x1qa286i",
		kEafiO: "x11xkdxz x1g31smg",
		kPef9Z: "x13fuv20 x1d9v4yf",
		kLZC3w: "x1pc3f07",
		$$css: !0
	},
	onSolidHorizontal: {
		kGJrpR: "xrvmtm5",
		$$css: !0
	},
	onSolidVertical: {
		kLZC3w: "x11npmm7",
		$$css: !0
	}
};
function nC(e) {
	if (!GS(e)) return !0;
	if (!/*#__PURE__*/ (0, z.isValidElement)(e) || e.type !== Wb) return !1;
	let { label: t } = e.props;
	return typeof t != "string" || t.trim() === "";
}
function rC({ label: e, variant: t = "secondary", size: n, type: r = "button", isDisabled: i = !1, isLoading: a = !1, isInterruptible: o = !1, clickAction: s, icon: c, isIconOnly: l = !1, width: u, elevation: d = "none", children: f, endContent: p, tooltip: m, href: h, as: g, target: _, rel: v, xstyle: y, className: b, style: x, ref: S, ...w }) {
	let T = US(), E = ub(), D = Xb(n, "md"), O = Qb(), k = (0, z.use)($b), ee = k != null && !KS.has(String(w["aria-haspopup"])) ? Jh(k) : void 0, A = ee != null, j = nx(), [te, ne] = (0, z.useTransition)(), re = (0, z.useRef)(!1), ie = a || te, [ae, oe] = (0, z.useState)(() => !ie);
	(0, z.useEffect)(() => {
		if (ae) return;
		let e = requestAnimationFrame(() => oe(!0));
		return () => cancelAnimationFrame(e);
	}, [ae]);
	let M = te || o, se = O?.isDisabled ?? !1, ce = (0, z.use)(rx), le = i || se || ce.isDisabled, ue = le || !le && ie && !o, de = xv(), fe = ue && de && (r === "submit" || r === "reset") ? "button" : r, pe = (0, z.use)(ex), me = O == null && !pe && !ue, he = jS(me, (0, z.use)(NS)), ge = LS(g), _e = h != null && !le, N = gy({
		placement: "above",
		isEnabled: m != null
	}), P = (e) => {
		ue || re.current && !o ? (e.preventDefault(), e.stopPropagation()) : (w.onClick?.(e), s && !e.defaultPrevented && (re.current = !0, ne(async () => {
			try {
				await s(e);
			} finally {
				re.current = !1;
			}
		})));
	}, ve = ue ? (e) => {
		e.key === "Enter" || e.key === " " ? e.preventDefault() : w.onKeyDown?.(e);
	} : void 0, ye = t === "ghost" ? { [Jb]: "" } : null, be = Uy.focusVisible(qS.base, l ? XS[D] : YS[D], l && qS.iconOnly, BS.backgroundImage, VS.cell, VS.cellOnImage, HS.control, A && qS.trackedOverlay, ue && qS.inactive, le && qS.disabled, ue && qS.ariaDisabled, _e && qS.link, !O && (A ? qS.pressableTracked : qS.pressable), O && (O.orientation === "horizontal" ? tC.horizontal : tC.vertical), j != null && O == null && ax.buttonAddon, O && (t === "primary" || t === "destructive") && (O.orientation === "horizontal" ? tC.onSolidHorizontal : tC.onSolidVertical), !O && ZS[d], u != null && JS.width(u), QS[t], y), xe = ib(Zn("button", {
		variant: t,
		size: D,
		elevation: O ? "none" : d
	}), be, b, x), Se = $S[D], F = /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [
		ie && /*#__PURE__*/ (0, B.jsx)("span", {
			...{
				0: { className: "x10l6tqk x13vifvy x1o0tod xtijo5x x1ey2m1c xrvj5dj x1ku5rj1" },
				1: { className: "x10l6tqk x13vifvy x1o0tod xtijo5x x1ey2m1c xrvj5dj x1ku5rj1 xqcmdr3 xb2rp9n xskzprw x17yabm6 x14q22ui" }
			}[!!M | 0],
			"aria-hidden": "true",
			children: /*#__PURE__*/ (0, B.jsx)(Tb, {
				size: "sm",
				shade: "inherit"
			})
		}),
		/*#__PURE__*/ (0, B.jsxs)("span", {
			...C(qS.contentWrapper, me && PS.layer, ie && (M ? eC.hiddenContentDelayed : eC.hiddenContent)),
			"aria-hidden": ie || void 0,
			children: [
				GS(c) && /*#__PURE__*/ (0, B.jsx)("span", {
					...C(qS.iconWrapper, zb[Se]),
					children: /*#__PURE__*/ (0, B.jsx)(Ib, {
						value: Se,
						children: c
					})
				}),
				l ? null : /*#__PURE__*/ (0, B.jsx)("span", {
					className: "xb3r6kr xlyipyv xeuugli",
					children: f ?? e
				}),
				!l && GS(p) && /*#__PURE__*/ (0, B.jsx)("span", {
					className: "x3nfvp2 x6s0dn4 x1heor9g",
					children: p
				})
			]
		}),
		/*#__PURE__*/ (0, B.jsx)(qb, {
			role: "status",
			"aria-live": "polite",
			children: ie && ae ? E("@astryx.button.loading") : ""
		})
	] }), Ce = l && e !== "" || ie && !l || f != null && f !== e, we = Ce ? { "aria-label": e } : null, Te = w["aria-labelledby"] == null ? Ce ? e : w["aria-label"] ?? (nC(c) && nC(p) ? e : void 0) : void 0, Ee = m != null && Te != null && m.trim() === Te.trim(), De = m != null && !Ee ? { "aria-describedby": [w["aria-describedby"], N.describedBy].filter(Boolean).join(" ") || void 0 } : null, Oe = Lv(S, m == null ? void 0 : N.ref, he), ke;
	return ke = _e ? /*#__PURE__*/ (0, B.jsx)(ge, {
		ref: Oe,
		href: h,
		target: _,
		rel: v,
		...j != null && O == null ? ix : void 0,
		...xe,
		...T,
		...ee,
		...w,
		...we,
		...De,
		...ye,
		"aria-busy": ie || w["aria-busy"] || void 0,
		"aria-disabled": ue || w["aria-disabled"] || void 0,
		onClick: P,
		...ve ? { onKeyDown: ve } : null,
		children: F
	}) : /*#__PURE__*/ (0, B.jsx)("button", {
		ref: Oe,
		type: fe,
		...j != null && O == null ? ix : void 0,
		...xe,
		...T,
		...ee,
		...w,
		...le ? { name: void 0 } : null,
		...we,
		...De,
		...ye,
		"aria-busy": ie || w["aria-busy"] || void 0,
		"aria-disabled": ue || w["aria-disabled"] || void 0,
		onClick: P,
		...ve ? { onKeyDown: ve } : null,
		children: F
	}), m ? /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [ke, N.renderTooltip(m)] }) : ke;
}
rC.displayName = "Button";
// node_modules/@astryxdesign/core/dist/utils/inputAria.js
function iC(...e) {
	let t = e.flatMap((e) => typeof e == "string" ? e.trim().split(/\s+/) : []).filter(Boolean);
	if (t.length !== 0) return Array.from(new Set(t)).join(" ");
}
function aC(e, t = [], n) {
	return {
		ariaLabelledBy: n ? iC(n.labelID, e) : void 0,
		ariaDescribedBy: iC(n?.describedByIDs, ...t)
	};
}
// node_modules/@astryxdesign/core/dist/i18n/firstStrongDirection.js
var oC = new RegExp(String.raw`[\p{Script=Adlam}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Mandaic}\p{Script=Nko}\p{Script=Samaritan}\p{Script=Syriac}\p{Script=Thaana}\u200F\u061C\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]`, "u");
new RegExp(String.raw`[\p{Letter}\p{Nl}\u200E]`, "u"), new RegExp(String.raw`\p{Mark}`, "u");
function sC(e) {
	for (let t of e) if (oC.test(t)) return !0;
	return !1;
}
// node_modules/@astryxdesign/core/dist/utils/textDirection.js
function cC(e) {
	return typeof e != "string" && typeof e != "number" || sC(String(e)) ? {} : { dir: "ltr" };
}
D(), Qn();
var lC = {
	base: {
		k1xSpc: "x3nfvp2",
		kGNEyG: "x6s0dn4",
		kjj79g: "xl56j7k",
		kOIVth: "xzye2dw",
		kZKoxP: "x1grt7ep",
		k8WAf4: "xt970qd",
		kg3NbH: "xf314gf",
		kaIpWk: "xjspbzw",
		kMv6JI: "xjb2p0i",
		kGuDYH: "x141an7d",
		kLWn49: "x1ltkj2j",
		k63SB2: "x1e4wzip",
		khDVqt: "xuxw1ft",
		ks0D6T: "x193iq5w",
		k7Eaqz: "xeuugli",
		$$css: !0
	},
	grows: {
		kAzted: "x1tn5z8q",
		$$css: !0
	}
}, uC = {
	neutral: {
		kWkggS: "x17x4s8c",
		kMwMTN: "x1tgivj0",
		$$css: !0
	},
	info: {
		kWkggS: "xcc0xtb",
		kMwMTN: "x1jxcxwi",
		kMeerF: "xcthrzx",
		k3XXqK: "x815t2r",
		kjBf7l: "x3teovq",
		kInvED: "xvr1dqx",
		$$css: !0
	},
	success: {
		kWkggS: "xdsz4j9",
		kMwMTN: "xri61p4",
		kMeerF: "xcthrzx",
		k3XXqK: "x815t2r",
		kjBf7l: "x3teovq",
		kInvED: "xvr1dqx",
		$$css: !0
	},
	warning: {
		kWkggS: "x1q8g9m5",
		kMwMTN: "xrebv38",
		kMeerF: "xcthrzx",
		k3XXqK: "x815t2r",
		kjBf7l: "x3teovq",
		kInvED: "xvr1dqx",
		$$css: !0
	},
	error: {
		kWkggS: "x1pjz0fi",
		kMwMTN: "x1m024r3",
		kMeerF: "xcthrzx",
		k3XXqK: "x815t2r",
		kjBf7l: "x3teovq",
		kInvED: "xvr1dqx",
		$$css: !0
	},
	blue: {
		kWkggS: "x1o0wnni",
		kMwMTN: "x1vvqiwl",
		$$css: !0
	},
	cyan: {
		kWkggS: "x1rgj867",
		kMwMTN: "x1txnczv",
		$$css: !0
	},
	green: {
		kWkggS: "x1sqjeoo",
		kMwMTN: "xltfdvo",
		$$css: !0
	},
	orange: {
		kWkggS: "x1e9xt6e",
		kMwMTN: "xm47u9q",
		$$css: !0
	},
	pink: {
		kWkggS: "xnpoty2",
		kMwMTN: "xiuofww",
		$$css: !0
	},
	purple: {
		kWkggS: "x16i6n6f",
		kMwMTN: "x1m9wyeb",
		$$css: !0
	},
	red: {
		kWkggS: "x1cibrc5",
		kMwMTN: "x1joocv1",
		$$css: !0
	},
	teal: {
		kWkggS: "x1jtji5o",
		kMwMTN: "x9x0lbs",
		$$css: !0
	},
	yellow: {
		kWkggS: "x1bo7t0x",
		kMwMTN: "xdhq94a",
		$$css: !0
	}
};
function dC({ variant: e = "neutral", label: t, icon: n, xstyle: r, className: i, style: a, ref: o, ...s }) {
	let c = typeof t == "number" ? String(t) : typeof t == "string" && t.length > 0 ? t : void 0, l = GS(t);
	return /*#__PURE__*/ (0, B.jsxs)("span", {
		ref: o,
		...ib(Zn("badge", { variant: e }), C(lC.base, l && lC.grows, uC[e], r), i, a),
		title: c,
		...s,
		children: [n, /*#__PURE__*/ (0, B.jsx)("span", {
			...cC(t),
			className: "xb3r6kr xlyipyv xeuugli x4ej8vm",
			children: t
		})]
	});
}
dC.displayName = "Badge", D(), zv(), vu(), by(), Wy(), Fl({ "@astryx.infoTip.label": "More information" });
var fC = { trigger: {
	kVAEAm: "x1n2onr6",
	k1xSpc: "x3nfvp2",
	kGNEyG: "x6s0dn4",
	kjj79g: "xl56j7k",
	kXLuUW: "xxymvpz",
	kmVPX3: "x12nba7r",
	kogj98: "x1ghz6dp",
	ksu8eU: "xng3xce",
	kWkggS: "xjbqb8w",
	kaIpWk: "xjspbzw",
	kkrTdU: "x1ypdohk x16khyan",
	kMwMTN: "xv9yike x10ue8fs",
	k1ekBW: "xt3l3uh",
	kIyJzY: "xuedmi6",
	kAMwcw: "xlr8y92",
	$$css: !0
} };
function pC({ content: e, label: t, size: n = "sm", ref: r, xstyle: i, className: a, style: o }) {
	let s = ub(), c = jS(!0), [l, u] = (0, z.useState)(!1), [d, f] = (0, z.useState)(!1), p = gy({
		onShow: (0, z.useCallback)(() => f(!0), []),
		onHide: (0, z.useCallback)(() => {
			f(!1), u(!1);
		}, [])
	}), m = Lv(r, c, p.ref), h = (0, z.useCallback)((e) => {
		e.button === 0 && e.pointerType !== "touch" && !l && d && p.show();
	}, [
		l,
		d,
		p
	]), g = (0, z.useCallback)((e) => {
		mu(e), e.preventDefault(), l ? p.hide() : (p.show(), u(!0));
	}, [l, p]);
	return /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [/*#__PURE__*/ (0, B.jsx)("button", {
		ref: m,
		type: "button",
		"aria-label": t ?? s("@astryx.infoTip.label"),
		"aria-describedby": p.describedBy,
		"aria-expanded": l,
		"aria-controls": d ? p.describedBy : void 0,
		onPointerDownCapture: h,
		onClick: g,
		...ib(C(Hy.focusVisible, fC.trigger, PS.layer, i), a, o),
		children: /*#__PURE__*/ (0, B.jsx)(Wb, {
			icon: "info",
			size: n
		})
	}), p.renderTooltip(e)] });
}
// node_modules/@astryxdesign/core/dist/hooks/useInputContainer.js
pC.displayName = "InfoTip", y_();
var mC = /* @__PURE__ */ new Set([
	"text",
	"password",
	"email",
	"number",
	"search",
	"tel",
	"url",
	"date",
	"datetime-local",
	"month",
	"time",
	"week"
]), hC = /* @__PURE__ */ new Set([
	"true",
	"menu",
	"listbox",
	"tree",
	"grid",
	"dialog"
]);
function gC(e) {
	if (e.getAttribute("role") === "combobox") return !0;
	let t = e.getAttribute("aria-haspopup");
	return t != null && hC.has(t);
}
function _C({ containerRef: e, inputRef: t, disabled: n = !1 }) {
	return p_({
		containerRef: e,
		interactiveRef: t,
		onClick: (0, z.useCallback)(() => {
			let e = t.current;
			e != null && (e instanceof HTMLElement && gC(e) ? e.click() : e instanceof HTMLInputElement && mC.has(e.type) || e instanceof HTMLTextAreaElement ? e.focus() : e instanceof HTMLElement ? e.click() : "focus" in e && e.focus());
		}, [t]),
		disabled: n
	});
}
// node_modules/@astryxdesign/core/dist/FormLayout/FormLayoutContext.js
lu();
var vC = ru("FormLayoutContext", 1, { direction: "vertical" });
vC.displayName = "FormLayoutContext";
// node_modules/@astryxdesign/core/dist/hooks/useResolvedRequired.js
function yC({ isRequired: e = !1, isOptional: t = !1 }) {
	let { defaultOptionality: n } = (0, z.use)(vC), r = t && n !== "optional";
	return {
		isRequired: !t && (e || n === "required"),
		showsRequiredMarker: !r && e && n !== "required",
		showsOptionalMarker: r
	};
}
function bC({ isRequired: e = !1, isOptional: t = !1 }) {
	return yC({
		isRequired: e,
		isOptional: t
	}).isRequired;
}
D(), Qn(), Fl({
	"@astryx.field.labelTooltip": "About {label}",
	"@astryx.field.optional": "Optional",
	"@astryx.field.required": "Required"
});
var xC = {
	label: {
		k1xSpc: "x78zum5",
		kGNEyG: "x6s0dn4",
		kOIVth: "xzye2dw",
		kMv6JI: "x9ynric",
		kGuDYH: "xcr08ib",
		kLWn49: "x1kq96og",
		k63SB2: "x1e4wzip",
		kMwMTN: "xv1l7n4",
		kkrTdU: "x1ypdohk x16khyan",
		$$css: !0
	},
	labelDisabled: {
		kMwMTN: "xnbbluu",
		kkrTdU: "xt0e3qv",
		$$css: !0
	},
	infoTipHidden: {
		kVAEAm: "x10l6tqk xs5wpqw",
		kSGwAc: "xqcrz7y",
		kMcinP: "xzpqnlu xfnbp2s",
		kVQacm: "xb3r6kr xrta9n2",
		khDVqt: "xuxw1ft",
		$$css: !0
	},
	srOnly: {
		ksu8eU: "xng3xce",
		kMcinP: "xzpqnlu",
		kZKoxP: "xjm9jq1",
		kLqNvP: "x1o0tod",
		kogj98: "xkdpibf",
		kVQacm: "xb3r6kr",
		kmVPX3: "x1717udv",
		kfzvcC: "x47corl",
		kVAEAm: "x10l6tqk",
		k87sOh: "x13vifvy",
		kfSwDN: "x87ps6o",
		khDVqt: "xuxw1ft",
		kzqmXN: "x1i1rx1s",
		$$css: !0
	}
};
function SC({ label: e, inputID: t, labelID: n, isGroupLabel: r = !1, isLabelHidden: i = !1, isDisabled: a = !1, isOptional: o = !1, isRequired: s = !1, labelIcon: c, labelTooltip: l, description: u, descriptionID: d, className: f, style: p, xstyle: m, ref: h, ...g }) {
	let _ = ub(), { showsRequiredMarker: v, showsOptionalMarker: y } = yC({
		isRequired: s,
		isOptional: o
	}), b = y ? _("@astryx.field.optional") : v ? _("@astryx.field.required") : null, x = r ? "span" : "label", S = !r && t != null, w = (0, z.useRef)(null), T = _C({
		containerRef: w,
		inputRef: (0, z.useMemo)(() => ({
			get current() {
				return t == null ? null : w.current?.ownerDocument.getElementById(t) ?? null;
			},
			set current(e) {}
		}), [t]),
		disabled: !S
	}), E = /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [
		c && Kb(c, {
			size: "sm",
			color: "inherit"
		}),
		e,
		b && /*#__PURE__*/ (0, B.jsxs)("span", {
			className: "x1sodnla x141an7d x1ltkj2j xv1l7n4",
			children: [/*#__PURE__*/ (0, B.jsx)("span", {
				"aria-hidden": "true",
				children: " ∙ "
			}), b]
		})
	] }), D = /*#__PURE__*/ (0, B.jsx)(x, {
		ref: h,
		id: n,
		htmlFor: r ? void 0 : t,
		...g,
		...ib(Zn("field-label"), C(xC.label, a && xC.labelDisabled, i && xC.srOnly, m), f, p),
		children: E
	}), O = l ? /*#__PURE__*/ (0, B.jsxs)("span", {
		...{
			0: { className: "x3nfvp2 x6s0dn4 x16dsc37 xzye2dw" },
			1: { className: "x6s0dn4 x16dsc37 xzye2dw xjp7ctv" }
		}[!!i | 0],
		children: [D, /*#__PURE__*/ (0, B.jsx)(pC, {
			content: l,
			label: _("@astryx.field.labelTooltip", { label: e }),
			xstyle: i ? xC.infoTipHidden : void 0
		})]
	}) : D;
	return u ? /*#__PURE__*/ (0, B.jsxs)("div", {
		...{
			0: { className: "x78zum5 xdt5ytf" },
			1: { className: "xdt5ytf xjp7ctv" }
		}[!!i | 0],
		children: [O, /*#__PURE__*/ (0, B.jsx)("span", {
			ref: S ? w : void 0,
			id: d,
			...S ? T : void 0,
			...{
				0: { className: "x9ynric x141an7d x1ltkj2j x1sodnla xv1l7n4" },
				2: { className: "x9ynric x141an7d x1ltkj2j x1sodnla xv1l7n4 x1ypdohk x16khyan" },
				1: { className: "x9ynric x141an7d x1ltkj2j x1sodnla xv1l7n4 xng3xce xzpqnlu xjm9jq1 x1o0tod xkdpibf xb3r6kr x1717udv x47corl x10l6tqk x13vifvy x87ps6o xuxw1ft x1i1rx1s" },
				3: { className: "x9ynric x141an7d x1ltkj2j x1sodnla xv1l7n4 x1ypdohk x16khyan xng3xce xzpqnlu xjm9jq1 x1o0tod xkdpibf xb3r6kr x1717udv x47corl x10l6tqk x13vifvy x87ps6o xuxw1ft x1i1rx1s" }
			}[!!S << 1 | !!i],
			children: u
		})]
	}) : O;
}
// node_modules/@astryxdesign/core/dist/hooks/useEntryAnimation.js
SC.displayName = "FieldLabel", Ev();
var CC = !1;
typeof window < "u" && requestAnimationFrame(() => {
	CC = !0;
});
var wC = {
	slideDown: {
		kKVMdj: "x1srr2gu x1aquc0h",
		k44tkh: "x9uej1z",
		kyAemX: "x128ha8g",
		kWV6AL: "xskzprw",
		$$css: !0
	},
	slideUp: {
		kKVMdj: "x1dvww92 x1aquc0h",
		k44tkh: "x9uej1z",
		kyAemX: "x128ha8g",
		kWV6AL: "xskzprw",
		$$css: !0
	},
	fadeIn: {
		kKVMdj: "xqcmdr3 x1aquc0h",
		k44tkh: "x9uej1z",
		kyAemX: "x128ha8g",
		kWV6AL: "xskzprw",
		$$css: !0
	},
	scaleIn: {
		kKVMdj: "x97zbip x1aquc0h",
		k44tkh: "x9uej1z",
		kyAemX: "x128ha8g",
		kWV6AL: "xskzprw",
		$$css: !0
	}
};
function TC(e = "slideDown") {
	let t = xv(), [n] = (0, z.useState)(() => !t && CC);
	return n ? wC[e] : null;
}
// node_modules/@astryxdesign/core/dist/FieldStatus/useFieldStatusAnnouncement.js
bv();
function EC(e, t) {
	let n = $_();
	(0, z.useEffect)(() => {
		e && n(e, t === "error" ? "assertive" : "polite");
	}, [
		n,
		e,
		t
	]);
}
D(), M(), Qn();
var DC = {
	warning: "warning",
	error: "error",
	success: "success"
};
`${ee["--spacing-1-5"]}`;
var OC = {
	base: {
		kMeerF: "xcthrzx",
		k3XXqK: "x815t2r",
		kjBf7l: "x3teovq",
		kInvED: "xvr1dqx",
		kMv6JI: "x9ynric",
		kGuDYH: "x141an7d",
		kLWn49: "x1ltkj2j",
		kHjlTd: "xj0a0fe",
		"--_astryx-text-overflow-wrap": "x5ujdhh",
		$$css: !0
	},
	attached: {
		keoZOQ: "x3dbumh",
		kLKAdn: "xdgtoc0",
		kGO01o: "x1wesfrj",
		kg3NbH: "xf314gf",
		kVL7Gh: "xquck67",
		kT0f0o: "x14i3lts",
		kfzvcC: "x47corl",
		$$css: !0
	},
	detached: {
		keoZOQ: "xcsaf9d",
		k8WAf4: "xce4md1",
		kg3NbH: "xf314gf",
		kaIpWk: "xh6dtrn",
		$$css: !0
	}
}, kC = {
	warning: {
		kWkggS: "x24i8r5",
		kMwMTN: "xfy1f8t",
		$$css: !0
	},
	error: {
		kWkggS: "x1pritpl",
		kMwMTN: "xl8t7bd",
		$$css: !0
	},
	success: {
		kWkggS: "xu13z74",
		kMwMTN: "xvchut",
		$$css: !0
	}
};
function AC({ ref: e, type: t, message: n, id: r, variant: i = "attached", xstyle: a, className: o, style: s, ...c }) {
	let l = TC("slideDown");
	return EC(n, t), /*#__PURE__*/ (0, B.jsx)("div", {
		ref: e,
		id: r,
		...c,
		...ib(Zn("field-status", {
			type: t,
			variant: i
		}), C(OC.base, l, i === "attached" ? OC.attached : OC.detached, kC[t], a), o, s),
		children: i === "detached" ? /*#__PURE__*/ (0, B.jsxs)("span", {
			className: "x78zum5 x1cy8zhl xzye2dw",
			children: [/*#__PURE__*/ (0, B.jsx)("span", {
				className: "x3nfvp2 x6s0dn4 x14o5nre x2lah0s",
				children: /*#__PURE__*/ (0, B.jsx)(Wb, {
					icon: DC[t],
					size: "sm",
					color: "inherit",
					...Zn("field-status-icon", { type: t })
				})
			}), /*#__PURE__*/ (0, B.jsx)("span", { children: n })]
		}) : n
	});
}
AC.displayName = "FieldStatus";
// node_modules/@astryxdesign/core/dist/hooks/useDevWarning.js
function jC(e, t, n = !0) {
	MC(e, t, n, !1);
}
function MC(e, t, n, r) {
	let [i] = (0, z.useState)(No);
	(0, z.useEffect)(() => {
		n && i(e, t, r ? t : "");
	}, [
		e,
		t,
		n,
		r,
		i
	]);
}
D(), Qn();
var NC = {
	container: {
		k1xSpc: "x78zum5",
		kXwgrk: "xdt5ytf",
		kHBbk8: "xc8icb0",
		k7Eaqz: "xeuugli",
		$$css: !0
	},
	containerGap: {
		kOIVth: "xzye2dw",
		$$css: !0
	},
	horizontalLabels: {
		k1xSpc: "xjp7ctv",
		$$css: !0
	},
	attachedStatusLayer: {
		kVAEAm: "x1n2onr6",
		kY2c9j: "x8knxv4",
		$$css: !0
	}
}, PC = { width: (e) => [{
	kzqmXN: e == null ? e : "x5lhr3w",
	$$css: !0
}, { "--x-width": ((e) => typeof e == "number" ? e + "px" : e ?? void 0)(e) }] };
function FC({ label: e, isLabelHidden: t = !1, description: n, inputID: r, labelID: i, isGroupLabel: a = !1, descriptionID: o, isOptional: s = !1, isRequired: c = !1, isDisabled: l = !1, labelIcon: u, status: d, labelTooltip: f, statusVariant: p = "attached", width: m, xstyle: h, children: g, className: _, style: v, ref: y, ...b }) {
	let { direction: x } = (0, z.use)(vC), S = x === "horizontal-labels", w = o ?? (n ? `${r}-desc` : void 0), T = d?.messageID ?? (d?.message ? `${r}-status` : void 0);
	jC("Field", "isOptional and isRequired are mutually exclusive. isOptional takes precedence.", s && c);
	let E = /*#__PURE__*/ (0, B.jsx)(SC, {
		label: e,
		inputID: r,
		labelID: i,
		isGroupLabel: a,
		isLabelHidden: t,
		isDisabled: l,
		isOptional: s,
		isRequired: c,
		labelIcon: u,
		labelTooltip: f,
		description: S ? void 0 : n,
		descriptionID: S ? void 0 : w
	});
	EC(p === "tooltip" ? d?.message : void 0, d?.type);
	let D = d?.message && p !== "tooltip" ? /*#__PURE__*/ (0, B.jsx)(AC, {
		type: d.type,
		message: d.message,
		id: T,
		variant: p,
		xstyle: p === "attached" ? NC.attachedStatusLayer : void 0
	}) : null;
	return S ? /*#__PURE__*/ (0, B.jsxs)("div", {
		ref: y,
		...b,
		...ib(Zn("field", { layout: "horizontal-labels" }), C(NC.horizontalLabels, h), _, v),
		children: [/*#__PURE__*/ (0, B.jsx)("div", {
			className: "x1enrzb7",
			children: E
		}), /*#__PURE__*/ (0, B.jsxs)("div", {
			className: "x78zum5 xdt5ytf xc8icb0 x19nvjgn xlumz0n x1qs65gq",
			children: [
				n && (t ? /*#__PURE__*/ (0, B.jsx)(qb, {
					id: w,
					children: n
				}) : /*#__PURE__*/ (0, B.jsx)(lb, {
					type: "supporting",
					display: "block",
					id: w,
					children: n
				})),
				g,
				D
			]
		})]
	}) : /*#__PURE__*/ (0, B.jsxs)("div", {
		ref: y,
		...ib(Zn("field"), C(NC.container, !t && NC.containerGap, m != null && PC.width(m), h), _, v),
		...b,
		children: [E, p === "attached" ? /*#__PURE__*/ (0, B.jsxs)("div", {
			className: "x78zum5 xdt5ytf xc8icb0 x19nvjgn xlumz0n x1qs65gq",
			children: [g, D]
		}) : /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [g, D] })]
	});
}
FC.displayName = "Field", Qn(), Fl({ "@astryx.inputClearButton.tooltip": "Clear" });
var IC = 2;
function LC(e, t, n) {
	let r = [];
	for (let e of n.parentElement?.children ?? []) {
		let i = e.getBoundingClientRect();
		e !== n && i.width > 0 && i.height > 0 && r.push(t({
			left: i.left,
			top: i.top,
			right: i.right,
			bottom: i.bottom
		}));
	}
	let i = { ...fx(e, r) };
	for (let t of r) t.top < e.bottom && e.top < t.bottom && (t.left >= e.right ? i.right = Math.min(i.right, IC) : t.right <= e.left && (i.left = Math.min(i.left, IC)));
	return i;
}
var RC = {
	...MS,
	growth: LC
}, zC = { button: {
	kZKoxP: "x1qx5ct2",
	kmuXW: "x2lah0s",
	$$css: !0
} };
function BC({ label: e, tooltip: t, onClick: n, onPointerDown: r, onClickCapture: i, xstyle: a, iconClassName: o }) {
	let { className: s } = Zn("input-clear-icon"), { className: c } = Zn("input-clear-button");
	return /*#__PURE__*/ (0, B.jsx)(NS, {
		value: RC,
		children: /*#__PURE__*/ (0, B.jsx)(rC, {
			variant: "ghost",
			size: "sm",
			label: e,
			tooltip: t,
			className: c,
			icon: /*#__PURE__*/ (0, B.jsx)(Wb, {
				icon: "close",
				size: "sm",
				color: "secondary",
				className: o == null ? s : `${s} ${o}`
			}),
			onPointerDown: (e) => {
				e.pointerType !== "touch" && e.preventDefault(), r?.(e);
			},
			onMouseDown: (e) => e.preventDefault(),
			onClick: n,
			onClickCapture: i,
			isIconOnly: !0,
			xstyle: [zC.button, a]
		})
	});
}
function VC(e) {
	let t = ub();
	return BC({
		...e,
		tooltip: t("@astryx.inputClearButton.tooltip")
	});
}
VC.displayName = "InputClearButton";
// node_modules/@astryxdesign/core/dist/Field/inputStyles.stylex.js
var HC = {
	base: {
		kB7OPa: "x9f619",
		kVAEAm: "x1n2onr6",
		kY2c9j: "x1vjfegm",
		k1xSpc: "x78zum5",
		kGNEyG: "x6s0dn4",
		kOIVth: "x1txdalj",
		k8WAf4: "xu0wf1k",
		kg3NbH: "xf314gf",
		kMzoRj: "x1litavf",
		ksu8eU: "x1y0btm7",
		kVAM5u: "xvy26l8 x6q1khz xohk9ji",
		"--_field-radius": "x1832zxr",
		kaIpWk: "xvdfih8",
		kWkggS: "x10xzikg",
		k1ekBW: "x12zzom9",
		kIyJzY: "xuedmi6 x12w9bfk",
		kAMwcw: "xlr8y92",
		kGVxlE: "x1gnnqk1 x1xqjsvb xuihb5h",
		kI3sdo: "x1a2a7pz",
		$$css: !0
	},
	disabled: {
		kkrTdU: "xt0e3qv",
		kSiTet: "xbyyjgo",
		kVAM5u: "xvy26l8",
		kGVxlE: "x1gnnqk1",
		$$css: !0
	},
	textField: {
		kIyJzY: "xuedmi6 xuh6ohu xzyh0sv",
		$$css: !0
	}
}, UC = {
	warning: {
		kVAM5u: "xrwcrn0 x1pl5oko xohk9ji",
		$$css: !0
	},
	error: {
		kVAM5u: "xw4o254 x1kaqvcv xohk9ji",
		$$css: !0
	},
	success: {
		kVAM5u: "x1cu78b5 x1lbxt8w xohk9ji",
		$$css: !0
	}
}, WC = {
	warning: {
		kGVxlE: "x1gnnqk1 x9156jc",
		$$css: !0
	},
	error: {
		kGVxlE: "x1gnnqk1 x1bgmis8",
		$$css: !0
	},
	success: {
		kGVxlE: "x1gnnqk1 x8wp45d",
		$$css: !0
	}
}, GC = {
	warning: {
		kVAM5u: "xrwcrn0 x1pl5oko xohk9ji",
		$$css: !0
	},
	error: {
		kVAM5u: "xw4o254 x1kaqvcv xohk9ji",
		$$css: !0
	},
	success: {
		kVAM5u: "x1cu78b5 x1lbxt8w xohk9ji",
		$$css: !0
	}
};
// node_modules/@astryxdesign/core/dist/utils/disabledInteraction.js
function KC(e, t) {
	return t ? Object.fromEntries(Object.entries(e).filter(([e]) => !/^on[A-Z]/.test(e) || /^on(Focus|Blur)/.test(e))) : e;
}
// node_modules/@astryxdesign/core/dist/Field/textEntryTraits.js
function qC({ enterKeyHint: e, inputMode: t, autoCapitalize: n, hasAutoCorrect: r }) {
	let i = {};
	return e != null && (i.enterKeyHint = e), t != null && (i.inputMode = t), n != null && (i.autoCapitalize = n), r != null && (i.autoCorrect = r ? "on" : "off"), i;
}
D(), by(), Qn(), Wy(), Fl({
	"@astryx.input.statusButton.error": "Error details",
	"@astryx.input.statusButton.success": "Success details",
	"@astryx.input.statusButton.warning": "Warning details"
});
var JC = {
	warning: "warning",
	error: "error",
	success: "success"
}, YC = {
	warning: "@astryx.input.statusButton.warning",
	error: "@astryx.input.statusButton.error",
	success: "@astryx.input.statusButton.success"
}, XC = { statusButton: {
	k1xSpc: "x3nfvp2",
	kGNEyG: "x6s0dn4",
	kjj79g: "xl56j7k",
	kmVPX3: "x1717udv",
	kogj98: "x1ghz6dp",
	kMzoRj: "xc342km",
	ksu8eU: "xng3xce",
	kWkggS: "xjbqb8w",
	kMwMTN: "x1heor9g",
	kkrTdU: "x1ypdohk x16khyan",
	kfzvcC: "x67bb7w",
	kaIpWk: "xjspbzw",
	kInvED: "x7s97pk",
	$$css: !0
} };
function ZC({ status: e, statusVariant: t = "attached", isInGroup: n = !1, size: r = "md" }) {
	let i = ub(), a = t === "tooltip" && !!e?.message, [o, s] = (0, z.useState)(void 0), c = gy({
		placement: "above",
		isEnabled: a,
		isOpen: o
	}), l = (0, z.useCallback)(() => {
		s(void 0);
	}, []), u = (0, z.useCallback)(() => {
		typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(hover: none)").matches && s((e) => e !== !0);
	}, []);
	if ((0, z.useEffect)(() => {
		if (o !== !0) return;
		let e = (e) => {
			e.key === "Escape" && s(void 0);
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [o]), !e || n || t === "detached") return {
		statusIcon: null,
		describedBy: void 0
	};
	let d = /*#__PURE__*/ (0, B.jsx)(Wb, {
		icon: JC[e.type],
		size: r,
		color: e.type,
		...Zn("input-status-icon", {
			size: r,
			status: e.type
		})
	});
	return a ? {
		statusIcon: /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [/*#__PURE__*/ (0, B.jsx)("button", {
			type: "button",
			ref: c.ref,
			"aria-label": i(YC[e.type]),
			"aria-describedby": c.describedBy,
			onClick: u,
			onBlur: l,
			...C(Hy.focusVisible, XC.statusButton),
			children: d
		}), c.renderTooltip(e.message)] }),
		describedBy: c.describedBy
	} : {
		statusIcon: d,
		describedBy: void 0
	};
}
// node_modules/@astryxdesign/core/dist/Field/fieldParts.js
var QC = "`xstyle`, `className`, and `style` are not supported on Field-composed inputs and were ignored. Style the field with `containerXstyle`/`containerClassName`/`containerStyle` and the control box with `controlXstyle`/`controlClassName`/`controlStyle`. `astryx upgrade` rewrites existing usage.", $C = "`containerXstyle`/`containerClassName`/`containerStyle` have no effect here because no Field box renders (inside InputGroup or a `horizontal-labels` FormLayout). Inside InputGroup, style the InputGroup.";
function ew(e, t, n) {
	let r = nx(), { direction: i } = (0, z.use)(vC), a = r == null && i !== "horizontal-labels", o = t, s = o.xstyle != null || o.className != null || o.style != null, c = t;
	if (s) {
		let { xstyle: e, className: t, style: n, ...r } = o;
		c = r;
	}
	jC(e, QC, s);
	let { containerXstyle: l, containerClassName: u, containerStyle: d } = n;
	return jC(e, $C, (l != null || u != null || d != null) && !a), {
		rest: c,
		hasFieldBox: a,
		container: a ? {
			xstyle: l,
			className: u,
			style: d
		} : {}
	};
}
// node_modules/@astryxdesign/core/dist/Field/inputDisabledFocus.js
var tw = {
	ring: {
		kVAM5u: "xvy26l8 x16it14f xqgemzk",
		kGVxlE: "x1gnnqk1 xwmge8v",
		$$css: !0
	},
	nestedRing: {
		kVAM5u: "xvy26l8 x1ta6xgg xa99h4j",
		kGVxlE: "x1gnnqk1 x151j4nw",
		$$css: !0
	},
	withinRing: {
		kVAM5u: "xvy26l8 x6q1khz xohk9ji",
		kGVxlE: "x1gnnqk1 xuihb5h",
		$$css: !0
	},
	inputFocusRing: {
		kVAM5u: "xvy26l8 x2uiyk xq9p6t4",
		kGVxlE: "x1gnnqk1 xxsos93",
		$$css: !0
	}
};
// node_modules/@astryxdesign/core/dist/hooks/useBusyAnnouncement.js
bv();
function nw(e, t, n) {
	let r = $_(), i = (0, z.useRef)(!1), a = (0, z.useRef)(null), o = (0, z.useRef)(null), s = (0, z.useRef)(null);
	return (0, z.useEffect)(() => {
		if (!e) {
			i.current = !1, o.current = null, s.current = null;
			return;
		}
		if (i.current) return;
		let c = requestAnimationFrame(() => {
			a.current = null, i.current = !0;
			let e = tv(n.current);
			e == null ? (r(t, "polite"), o.current = dv()) : s.current = nv(e, t);
		});
		return a.current = c, () => {
			cancelAnimationFrame(c), a.current = null;
		};
	}, [
		r,
		n,
		e,
		t
	]), (0, z.useCallback)(() => {
		if (a.current != null && (cancelAnimationFrame(a.current), a.current = null, i.current = !0), o.current != null && (fv(o.current, "polite"), o.current = null), s.current != null) {
			let e = s.current;
			s.current = null, e();
		}
	}, []);
}
// node_modules/@astryxdesign/core/dist/utils/setInputValue.js
function rw(e, t) {
	(Object.getOwnPropertyDescriptor(e.ownerDocument.defaultView?.HTMLInputElement.prototype ?? HTMLInputElement.prototype, "value")?.set)?.call(e, t), e.dispatchEvent(new Event("input", { bubbles: !0 }));
}
// node_modules/@astryxdesign/core/dist/i18n/generated-english/TextInput/TextInput.generated.js
var iw = {
	"@astryx.spinner.loading": "Loading",
	"@astryx.textInput.clearLabel": "Clear {label}"
};
D(), by(), Jv(), Qn(), zv();
var aw = {
	sm: {
		kZKoxP: "x6k0iem",
		$$css: !0
	},
	md: {
		kZKoxP: "x1ueg155",
		$$css: !0
	},
	lg: {
		kZKoxP: "xssyfek",
		$$css: !0
	}
};
Fl(iw);
function ow({ type: e = "text", label: t, isLabelHidden: n = !1, description: r, isOptional: i = !1, isRequired: a = !1, isDisabled: o = !1, isReadOnly: s = !1, disabledMessage: c, startIcon: l, status: u, statusVariant: d = "attached", size: f, onChange: p, changeAction: m, isLoading: h = !1, value: g, placeholder: _, labelTooltip: v, hasClear: y = !1, hasAutoFocus: b = !1, htmlName: x, onEnter: S, onKeyDown: w, enterKeyHint: T, inputMode: E, autoCapitalize: D, hasAutoCorrect: O, hasSpellCheck: k, width: ee, containerXstyle: A, containerClassName: j, containerStyle: te, controlXstyle: ne, controlClassName: re, controlStyle: ie, ref: ae, id: oe, "aria-describedby": M, "aria-labelledby": se, ...ce }) {
	let le = nx(), ue = (0, z.use)(rx), de = o || ue.isDisabled, { rest: fe, container: pe } = ew("TextInput", ce, {
		containerXstyle: A,
		containerClassName: j,
		containerStyle: te
	}), me = ub(), he = bC({
		isRequired: a,
		isOptional: i
	}), ge = KC(fe, de), _e = Xb(f, "md"), N = (0, z.useId)(), P = oe ?? N, ve = (0, z.useId)(), ye = (0, z.useId)(), be = (0, z.useId)(), xe = (0, z.useId)(), Se = (0, z.useRef)(null), F = (0, z.useRef)(null), [, Ce] = (0, z.useTransition)(), [we, Te] = (0, z.useOptimistic)(g), Ee = h || we !== g;
	nw(Ee, me("@astryx.spinner.loading"), F);
	let De = de && !!c, Oe = gy({
		placement: "above",
		focusTrigger: "always",
		isEnabled: De
	}), { statusIcon: ke, describedBy: Ae } = ZC({
		status: u,
		statusVariant: d,
		isInGroup: !!le
	}), { ariaLabelledBy: je, ariaDescribedBy: Me } = aC(ye, [
		r ? be : null,
		!le && d !== "tooltip" && u?.message ? xe : null,
		Ae,
		De ? Oe.describedBy : null
	], le), Ne = se == null ? je : iC(je ?? ve, se), Pe = (e) => {
		if (de || s) return;
		let t = e.target.value;
		p?.(t, e), m && !e.defaultPrevented && Ce(async () => {
			Te(t), await m(t, e);
		});
	}, Fe = (0, z.useCallback)((e) => {
		let t = Se.current;
		t != null && t.value !== "" && rw(t, ""), !e || e.detail === 0 ? Se.current?.focus() : Se.current?.focus({ preventScroll: !0 });
	}, []), { onClick: Ie, onMouseUp: Le } = _C({
		containerRef: F,
		inputRef: Se,
		disabled: de
	}), Re = /*#__PURE__*/ (0, B.jsxs)("div", {
		ref: (e) => {
			F.current = e, Oe.ref(e);
		},
		onClick: Ie,
		onMouseUp: Le,
		...le ? ix : void 0,
		...ib(Zn("text-input", {
			size: _e,
			status: u?.type ?? null,
			disabled: de ? "disabled" : null,
			readonly: s ? "readonly" : null
		}), C(HC.base, HC.textField, aw[_e], de && HC.disabled, de && tw.ring, u && UC[u.type], u && !de && WC[u.type], u && GC[u.type], le && ax.inGroup, ne), re, ie),
		children: [
			GS(l) && Kb(l, {
				size: "sm",
				color: "secondary"
			}),
			le && /*#__PURE__*/ (0, B.jsx)(qb, {
				id: ye,
				children: t
			}),
			/*#__PURE__*/ (0, B.jsx)("input", {
				...ge,
				ref: Lv(ae, Se),
				id: P,
				name: de ? void 0 : x,
				type: e,
				...qC({
					enterKeyHint: T,
					inputMode: E,
					autoCapitalize: D,
					hasAutoCorrect: O
				}),
				...k == null ? {} : { spellCheck: k },
				value: we,
				onChange: Pe,
				onKeyDown: de || S || w ? (e) => {
					de ? e.key === "Enter" && e.preventDefault() : (e.key === "Enter" && !Kv(e.nativeEvent) && S?.(), w?.(e));
				} : void 0,
				placeholder: _,
				"aria-disabled": de ? "true" : void 0,
				readOnly: s || de || void 0,
				autoFocus: b,
				"data-autofocus": b || void 0,
				"aria-describedby": [M, Me].filter(Boolean).join(" ") || void 0,
				"aria-required": he ? "true" : void 0,
				"aria-invalid": u?.type === "error" ? "true" : void 0,
				"aria-busy": Ee || void 0,
				"aria-labelledby": Ne,
				...{
					0: { className: "x1lliihq x98rzlu xeuugli xc342km xng3xce x1717udv x9ynric xjm74w1 xf9zqsd xw6l6zx x1tgivj0 xjbqb8w x1a2a7pz xeyghm5" },
					1: { className: "x1lliihq x98rzlu xeuugli xc342km xng3xce x1717udv x9ynric xjm74w1 xf9zqsd xw6l6zx x1tgivj0 xjbqb8w x1a2a7pz xeyghm5 xt0e3qv" }
				}[!!de | 0]
			}),
			Ee && /*#__PURE__*/ (0, B.jsx)(Tb, {
				size: "sm",
				"aria-hidden": "true"
			}),
			y && g !== "" && !de && !s && /*#__PURE__*/ (0, B.jsx)(VC, {
				label: me("@astryx.textInput.clearLabel", { label: t }),
				onClick: Fe
			}),
			ke
		]
	});
	return le ? /*#__PURE__*/ (0, B.jsxs)(B.Fragment, { children: [Re, De && Oe.renderTooltip(c)] }) : /*#__PURE__*/ (0, B.jsxs)(FC, {
		...pe,
		label: t,
		isLabelHidden: n,
		description: r,
		inputID: P,
		labelID: se == null ? void 0 : ve,
		descriptionID: r ? be : void 0,
		isOptional: i,
		isRequired: a,
		isDisabled: de,
		status: u ? {
			type: u.type,
			message: u.message,
			messageID: u.message ? xe : void 0
		} : void 0,
		statusVariant: d,
		labelTooltip: v,
		width: ee,
		children: [Re, De && Oe.renderTooltip(c)]
	});
}
ow.displayName = "TextInput";
// main.jsx
var sw = g(), cw = [];
function lw(e, t) {
	let n = (0, fc.createRoot)(e);
	cw.push(n), (0, sw.flushSync)(() => n.render(/* @__PURE__ */ (0, B.jsx)(Jl, {
		locale: "ru-RU",
		messages: { "ru-RU": Yl },
		children: t
	})));
}
function uw(e) {
	let t = {};
	for (let n of e.attributes) (n.name.startsWith("data-") || n.name.startsWith("aria-") || [
		"id",
		"title",
		"name",
		"value",
		"form",
		"target",
		"rel"
	].includes(n.name)) && (t[n.name] = n.value);
	return t;
}
function dw(e) {
	if (e.disabled || e.hasAttribute("onclick")) return;
	let t = uw(e), n = e.textContent.trim() || e.getAttribute("aria-label") || e.title;
	if (!n) return;
	let r = e.querySelector("svg"), i = r ? /* @__PURE__ */ (0, B.jsx)("span", {
		className: "woh-icon",
		"aria-hidden": "true",
		dangerouslySetInnerHTML: { __html: r.outerHTML }
	}) : void 0, a = e.className.includes("danger") ? "destructive" : e.classList.contains("btn-primary") ? "primary" : e.className.includes("ghost") ? "ghost" : "secondary", o = document.createElement("span");
	o.className = "astryx-mount", e.replaceWith(o);
	let s = e.className + " woh-button";
	lw(o, /* @__PURE__ */ (0, B.jsx)(rC, {
		...t,
		className: s,
		label: n,
		variant: a,
		size: "lg",
		icon: i,
		isIconOnly: !e.textContent.trim() && !!i,
		type: e.tagName === "BUTTON" ? e.getAttribute("type") || "submit" : void 0,
		href: e.tagName === "A" ? e.getAttribute("href") : void 0,
		children: /* @__PURE__ */ (0, B.jsx)("span", {
			"data-woh-button-label": !0,
			children: e.textContent.trim() || n
		})
	}));
}
function fw({ node: e }) {
	let [t, n] = (0, z.useState)(e.value), r = e.getAttribute("aria-label") || [...e.labels].map((e) => e.textContent.trim()).join(" ") || e.placeholder;
	return /* @__PURE__ */ (0, B.jsx)(ow, {
		...uw(e),
		id: e.id || void 0,
		htmlName: e.name,
		label: r || "Поле ввода",
		isLabelHidden: !0,
		type: e.type,
		value: t,
		onChange: n,
		isRequired: e.required,
		maxLength: e.maxLength > 0 ? e.maxLength : void 0,
		autoComplete: e.autocomplete,
		placeholder: e.placeholder,
		size: "lg",
		width: "100%"
	});
}
function pw() {
	let [e, t] = (0, z.useState)(() => {
		try {
			return localStorage.getItem("woh-astryx-mode") === "dark" ? "dark" : "light";
		} catch {
			return "light";
		}
	});
	return /* @__PURE__ */ (0, B.jsx)(qo, {
		theme: mc,
		mode: e,
		children: /* @__PURE__ */ (0, B.jsx)(rC, {
			label: e === "light" ? "Тёмная тема" : "Светлая тема",
			variant: "ghost",
			size: "sm",
			onClick: () => {
				let n = e === "light" ? "dark" : "light";
				t(n);
				try {
					localStorage.setItem("woh-astryx-mode", n);
				} catch {}
			}
		})
	});
}
async function mw() {
	for (let e of document.querySelector("#astryx-page-scripts").content.querySelectorAll("script")) {
		let t = document.createElement("script");
		e.src ? (t.src = e.src, t.async = !1, await new Promise((e, n) => {
			t.onload = e, t.onerror = n, document.body.append(t);
		})) : (t.textContent = e.textContent, document.body.append(t));
	}
}
async function hw() {
	lw(document.getElementById("astryx-theme"), /* @__PURE__ */ (0, B.jsx)(pw, {})), document.querySelectorAll("button.btn,a.btn").forEach(dw), document.querySelectorAll(".entry-form input:not([type=hidden]),input.login-input").forEach((e) => {
		if (![
			"text",
			"password",
			"email"
		].includes(e.type)) return;
		let t = document.createElement("span");
		t.className = "astryx-login-field", e.getAttribute("aria-label") || e.setAttribute("aria-label", [...e.labels].map((e) => e.textContent.trim()).join(" ") || e.placeholder), e.replaceWith(t), lw(t, /* @__PURE__ */ (0, B.jsx)(fw, { node: e }));
	}), document.querySelectorAll(".badge").forEach((e) => {
		let t = e.textContent.trim(), n = e.classList.contains("in_progress") ? "warning" : e.classList.contains("active") ? "info" : e.classList.contains("in_fact") || e.classList.contains("completed") ? "success" : e.classList.contains("cancelled") ? "error" : "neutral";
		e.classList.add("astryx-status"), lw(e, /* @__PURE__ */ (0, B.jsx)(dC, {
			label: t,
			variant: n
		}));
	});
	let e = document.getElementById("app-navigation"), t = document.getElementById("astryx-menu"), n = () => {
		e.classList.remove("show"), t.setAttribute("aria-expanded", "false");
	};
	t.addEventListener("click", () => {
		let n = e.classList.toggle("show");
		t.setAttribute("aria-expanded", String(n));
	}), document.addEventListener("keydown", (r) => {
		r.key === "Escape" && e.classList.contains("show") && (n(), t.focus());
	}), document.querySelectorAll("dialog").forEach((e) => e.addEventListener("click", (t) => {
		if (t.target === e) {
			let n = e.getBoundingClientRect();
			(t.clientX < n.left || t.clientX > n.right || t.clientY < n.top || t.clientY > n.bottom) && e.close();
		}
	})), await mw(), document.documentElement.dataset.astryxReady = "true", document.dispatchEvent(new Event("astryx:ready"));
}
hw().catch((e) => {
	console.error("Astryx initialization failed", e), document.getElementById("astryx-load-error").hidden = !1;
});
