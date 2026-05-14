import * as __WEBPACK_EXTERNAL_MODULE__wordpress_interactivity_8e89b257__ from "@wordpress/interactivity";
/******/ var __webpack_modules__ = ({

/***/ "@wordpress/interactivity"
/*!*******************************************!*\
  !*** external "@wordpress/interactivity" ***!
  \*******************************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__wordpress_interactivity_8e89b257__;

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ var __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	var cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	var module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/make namespace object */
/******/ (() => {
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ })();
/******/ 
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!******************************************!*\
  !*** ./src/blocks/score-counter/view.js ***!
  \******************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_interactivity__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/interactivity */ "@wordpress/interactivity");
/**
 * Score Counter – Interactivity API View Module.
 *
 * Uses IntersectionObserver to trigger a count-up animation
 * when the counter scrolls into the viewport. Manages state
 * for the displayed value and health bar width.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */



/**
 * Formats a number with a thousands separator.
 *
 * @param {number} value     The number to format.
 * @param {string} separator The separator character.
 * @return {string} Formatted number string.
 */
function formatNumber(value, separator) {
  const rounded = Math.round(value);
  if (!separator) {
    return String(rounded);
  }
  return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

/**
 * Easing function: easeOutExpo.
 *
 * @param {number} t Progress (0–1).
 * @return {number} Eased value.
 */
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}
(0,_wordpress_interactivity__WEBPACK_IMPORTED_MODULE_0__.store)('arcb/score-counter', {
  state: {
    get displayValue() {
      const ctx = (0,_wordpress_interactivity__WEBPACK_IMPORTED_MODULE_0__.getContext)();
      return formatNumber(ctx.currentValue ?? ctx.startValue, ctx.separator);
    },
    get healthBarWidth() {
      const ctx = (0,_wordpress_interactivity__WEBPACK_IMPORTED_MODULE_0__.getContext)();
      const range = ctx.endValue - ctx.startValue;
      if (range <= 0) {
        return '0%';
      }
      const current = ctx.currentValue ?? ctx.startValue;
      const pct = Math.min((current - ctx.startValue) / range * 100, 100);
      return pct + '%';
    }
  },
  callbacks: {
    /**
     * Initializes the IntersectionObserver on block mount.
     */
    init() {
      const ctx = (0,_wordpress_interactivity__WEBPACK_IMPORTED_MODULE_0__.getContext)();
      const {
        ref
      } = (0,_wordpress_interactivity__WEBPACK_IMPORTED_MODULE_0__.getElement)();

      // Set initial current value.
      ctx.currentValue = ctx.startValue;

      // Create the IntersectionObserver.
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !ctx.hasStarted) {
            ctx.hasStarted = true;
            startCountUp(ctx);
            observer.unobserve(ref);
          }
        });
      }, {
        threshold: 0.2
      });
      observer.observe(ref);
    }
  }
});

/**
 * Animates the count-up using requestAnimationFrame.
 *
 * @param {Object} ctx The block context (reactive).
 */
function startCountUp(ctx) {
  const {
    startValue,
    endValue,
    duration,
    slotMachine
  } = ctx;
  const startTime = performance.now();

  /**
   * Animation frame callback.
   *
   * @param {number} now Current timestamp.
   */
  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    if (slotMachine) {
      // Slot machine effect: rapid random digits before settling.
      if (progress < 0.8) {
        const range = endValue - startValue;
        ctx.currentValue = startValue + Math.floor(Math.random() * range);
      } else {
        // Settle into final value in last 20%.
        const settleProgress = (progress - 0.8) / 0.2;
        const eased = easeOutExpo(settleProgress);
        ctx.currentValue = startValue + Math.round((endValue - startValue) * (0.8 + 0.2 * eased));
      }
    } else {
      // Standard easeOutExpo count-up.
      const eased = easeOutExpo(progress);
      ctx.currentValue = startValue + Math.round((endValue - startValue) * eased);
    }
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // Ensure we land exactly on endValue.
      ctx.currentValue = endValue;
    }
  }
  requestAnimationFrame(animate);
}
})();


//# sourceMappingURL=view.js.map