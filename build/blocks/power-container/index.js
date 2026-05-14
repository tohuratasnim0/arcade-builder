/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/blocks/power-container/components/shape-dividers.js"
/*!*****************************************************************!*\
  !*** ./src/blocks/power-container/components/shape-dividers.js ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SHAPE_OPTIONS: () => (/* binding */ SHAPE_OPTIONS),
/* harmony export */   "default": () => (/* binding */ ShapeDivider)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

/**
 * Shape Divider SVG Presets.
 *
 * Provides 5 SVG shape divider components: waves, mountains,
 * zigzag, triangle, and curved. Used in both edit.js and save.js.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */

/**
 * Shape preset definitions.
 *
 * Each preset returns an SVG path string for a viewBox of "0 0 1200 120".
 */
const SHAPE_PRESETS = {
  waves: 'M0,0 C200,80 400,0 600,60 C800,120 1000,40 1200,80 L1200,120 L0,120 Z',
  mountains: 'M0,120 L200,40 L400,100 L600,20 L800,90 L1000,30 L1200,70 L1200,120 L0,120 Z',
  zigzag: 'M0,120 L100,40 L200,120 L300,40 L400,120 L500,40 L600,120 L700,40 L800,120 L900,40 L1000,120 L1100,40 L1200,120 Z',
  triangle: 'M0,120 L600,0 L1200,120 Z',
  curved: 'M0,120 Q600,-40 1200,120 Z'
};

/**
 * List of available shape options for select controls.
 *
 * @type {Array<{label: string, value: string}>}
 */
const SHAPE_OPTIONS = [{
  label: 'None',
  value: 'none'
}, {
  label: 'Waves',
  value: 'waves'
}, {
  label: 'Mountains',
  value: 'mountains'
}, {
  label: 'Zigzag',
  value: 'zigzag'
}, {
  label: 'Triangle',
  value: 'triangle'
}, {
  label: 'Curved',
  value: 'curved'
}];

/**
 * Renders an SVG shape divider.
 *
 * @param {Object}  props          Component props.
 * @param {string}  props.shape    Shape preset key.
 * @param {string}  props.color    SVG fill color.
 * @param {number}  props.height   Height in pixels.
 * @param {boolean} props.flip     Whether to flip horizontally.
 * @param {string}  props.position "top" or "bottom".
 * @return {JSX.Element|null} The SVG element or null.
 */
function ShapeDivider({
  shape,
  color,
  height,
  flip,
  position
}) {
  if (!shape || shape === 'none' || !SHAPE_PRESETS[shape]) {
    return null;
  }
  const style = {
    position: 'absolute',
    left: 0,
    right: 0,
    width: '100%',
    height: height + 'px',
    overflow: 'hidden',
    lineHeight: 0,
    pointerEvents: 'none'
  };
  if (position === 'top') {
    style.top = 0;
    style.transform = flip ? 'rotateY(180deg)' : 'none';
  } else {
    style.bottom = 0;
    style.transform = flip ? 'rotateX(180deg) rotateY(180deg)' : 'rotateX(180deg)';
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
    className: `arcb-shape-divider arcb-shape-divider--${position}`,
    style: style,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 1200 120",
      preserveAspectRatio: "none",
      style: {
        width: '100%',
        height: '100%',
        display: 'block'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
        d: SHAPE_PRESETS[shape],
        fill: color
      })
    })
  });
}

/***/ },

/***/ "./src/blocks/power-container/edit.js"
/*!********************************************!*\
  !*** ./src/blocks/power-container/edit.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Edit)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./editor.scss */ "./src/blocks/power-container/editor.scss");
/* harmony import */ var _components_shape_dividers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/shape-dividers */ "./src/blocks/power-container/components/shape-dividers.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);
/**
 * Power Container – Editor Component.
 *
 * Full-featured editor with 5 InspectorControl panels:
 * Container Settings, Layout Mode, Shape Dividers,
 * Glassmorphism, and Sticky/Pin.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */







/**
 * Allowed HTML wrapper tags.
 */

const TAG_NAME_OPTIONS = [{
  label: 'div',
  value: 'div'
}, {
  label: 'section',
  value: 'section'
}, {
  label: 'article',
  value: 'article'
}, {
  label: 'aside',
  value: 'aside'
}, {
  label: 'main',
  value: 'main'
}, {
  label: 'header',
  value: 'header'
}, {
  label: 'footer',
  value: 'footer'
}];
const LAYOUT_MODE_OPTIONS = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default (Flow)', 'arcade-builder'),
  value: 'default'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flexbox', 'arcade-builder'),
  value: 'flex'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('CSS Grid', 'arcade-builder'),
  value: 'grid'
}];
const FLEX_DIRECTION_OPTIONS = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Row', 'arcade-builder'),
  value: 'row'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Row Reverse', 'arcade-builder'),
  value: 'row-reverse'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Column', 'arcade-builder'),
  value: 'column'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Column Reverse', 'arcade-builder'),
  value: 'column-reverse'
}];
const FLEX_WRAP_OPTIONS = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('No Wrap', 'arcade-builder'),
  value: 'nowrap'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Wrap', 'arcade-builder'),
  value: 'wrap'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Wrap Reverse', 'arcade-builder'),
  value: 'wrap-reverse'
}];
const JUSTIFY_OPTIONS = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Start', 'arcade-builder'),
  value: 'flex-start'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Center', 'arcade-builder'),
  value: 'center'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('End', 'arcade-builder'),
  value: 'flex-end'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Space Between', 'arcade-builder'),
  value: 'space-between'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Space Around', 'arcade-builder'),
  value: 'space-around'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Space Evenly', 'arcade-builder'),
  value: 'space-evenly'
}];
const ALIGN_ITEMS_OPTIONS = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Stretch', 'arcade-builder'),
  value: 'stretch'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Start', 'arcade-builder'),
  value: 'flex-start'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Center', 'arcade-builder'),
  value: 'center'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('End', 'arcade-builder'),
  value: 'flex-end'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Baseline', 'arcade-builder'),
  value: 'baseline'
}];

/**
 * Builds inline CSS variables from block attributes.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} Style object with CSS custom properties.
 */
function buildContainerStyles(attributes) {
  const {
    layoutMode,
    flexDirection,
    flexWrap,
    justifyContent,
    alignItems,
    gridColumns,
    gridGap,
    enableGlassmorphism,
    glassBlur,
    glassOpacity,
    isSticky,
    stickyOffset
  } = attributes;
  const styles = {};

  // Layout mode.
  if (layoutMode === 'flex') {
    styles.display = 'flex';
    styles.flexDirection = flexDirection;
    styles.flexWrap = flexWrap;
    styles.justifyContent = justifyContent;
    styles.alignItems = alignItems;
    styles.gap = gridGap;
  } else if (layoutMode === 'grid') {
    styles.display = 'grid';
    styles.gridTemplateColumns = `repeat(${gridColumns}, 1fr)`;
    styles.gap = gridGap;
  }

  // Glassmorphism.
  if (enableGlassmorphism) {
    styles.backdropFilter = `blur(${glassBlur}px)`;
    styles.WebkitBackdropFilter = `blur(${glassBlur}px)`;
    styles.backgroundColor = `rgba(255, 255, 255, ${glassOpacity / 100})`;
    styles.border = '1px solid rgba(255, 255, 255, 0.18)';
  }

  // Sticky.
  if (isSticky) {
    styles.position = 'sticky';
    styles.top = stickyOffset + 'px';
    styles.zIndex = 100;
  }
  return styles;
}

/**
 * Edit component for the Power Container block.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to update attributes.
 * @return {JSX.Element} The editor markup.
 */
function Edit({
  attributes,
  setAttributes
}) {
  const {
    tagName,
    layoutMode,
    flexDirection,
    flexWrap,
    justifyContent,
    alignItems,
    gridColumns,
    gridGap,
    shapeDividerTop,
    shapeDividerBottom,
    shapeDividerTopColor,
    shapeDividerBottomColor,
    shapeDividerTopHeight,
    shapeDividerBottomHeight,
    shapeDividerTopFlip,
    shapeDividerBottomFlip,
    enableGlassmorphism,
    glassBlur,
    glassOpacity,
    isSticky,
    stickyOffset
  } = attributes;
  const containerStyles = buildContainerStyles(attributes);
  const blockProps = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useBlockProps)({
    className: `arcade-power-container arcb-layout--${layoutMode}${enableGlassmorphism ? ' arcb-glass' : ''}${isSticky ? ' arcb-sticky' : ''}`,
    style: containerStyles
  });
  const innerBlocksProps = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useInnerBlocksProps)(blockProps, {
    template: [['core/paragraph', {
      placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Add content inside the Power Container…', 'arcade-builder')
    }]],
    templateLock: false
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.InspectorControls, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Container Settings', 'arcade-builder'),
        initialOpen: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('HTML Tag', 'arcade-builder'),
          value: tagName,
          options: TAG_NAME_OPTIONS,
          onChange: value => setAttributes({
            tagName: value
          }),
          help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Choose the semantic HTML element.', 'arcade-builder')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Layout Mode', 'arcade-builder'),
        initialOpen: false,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Display Mode', 'arcade-builder'),
          value: layoutMode,
          options: LAYOUT_MODE_OPTIONS,
          onChange: value => setAttributes({
            layoutMode: value
          })
        }), layoutMode === 'flex' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Direction', 'arcade-builder'),
            value: flexDirection,
            options: FLEX_DIRECTION_OPTIONS,
            onChange: value => setAttributes({
              flexDirection: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Wrap', 'arcade-builder'),
            value: flexWrap,
            options: FLEX_WRAP_OPTIONS,
            onChange: value => setAttributes({
              flexWrap: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Justify Content', 'arcade-builder'),
            value: justifyContent,
            options: JUSTIFY_OPTIONS,
            onChange: value => setAttributes({
              justifyContent: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Align Items', 'arcade-builder'),
            value: alignItems,
            options: ALIGN_ITEMS_OPTIONS,
            onChange: value => setAttributes({
              alignItems: value
            })
          })]
        }), layoutMode === 'grid' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Columns', 'arcade-builder'),
          value: gridColumns,
          onChange: value => setAttributes({
            gridColumns: value
          }),
          min: 1,
          max: 12
        }), (layoutMode === 'flex' || layoutMode === 'grid') && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalNumberControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gap', 'arcade-builder'),
          value: parseInt(gridGap, 10) || 16,
          onChange: value => setAttributes({
            gridGap: value + 'px'
          }),
          min: 0,
          max: 200,
          suffix: "px"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Shape Dividers', 'arcade-builder'),
        initialOpen: false,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "components-base-control__label",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Divider', 'arcade-builder')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
          value: shapeDividerTop,
          options: _components_shape_dividers__WEBPACK_IMPORTED_MODULE_4__.SHAPE_OPTIONS,
          onChange: value => setAttributes({
            shapeDividerTop: value
          })
        }), shapeDividerTop !== 'none' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
            className: "components-base-control__label",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Divider Color', 'arcade-builder')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ColorPalette, {
            value: shapeDividerTopColor,
            onChange: value => setAttributes({
              shapeDividerTopColor: value || '#ffffff'
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Height (px)', 'arcade-builder'),
            value: shapeDividerTopHeight,
            onChange: value => setAttributes({
              shapeDividerTopHeight: value
            }),
            min: 10,
            max: 300
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Top Horizontally', 'arcade-builder'),
            checked: shapeDividerTopFlip,
            onChange: value => setAttributes({
              shapeDividerTopFlip: value
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("hr", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "components-base-control__label",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Divider', 'arcade-builder')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
          value: shapeDividerBottom,
          options: _components_shape_dividers__WEBPACK_IMPORTED_MODULE_4__.SHAPE_OPTIONS,
          onChange: value => setAttributes({
            shapeDividerBottom: value
          })
        }), shapeDividerBottom !== 'none' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
            className: "components-base-control__label",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Divider Color', 'arcade-builder')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ColorPalette, {
            value: shapeDividerBottomColor,
            onChange: value => setAttributes({
              shapeDividerBottomColor: value || '#ffffff'
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Height (px)', 'arcade-builder'),
            value: shapeDividerBottomHeight,
            onChange: value => setAttributes({
              shapeDividerBottomHeight: value
            }),
            min: 10,
            max: 300
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Bottom Horizontally', 'arcade-builder'),
            checked: shapeDividerBottomFlip,
            onChange: value => setAttributes({
              shapeDividerBottomFlip: value
            })
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Glassmorphism', 'arcade-builder'),
        initialOpen: false,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Enable Glass Effect', 'arcade-builder'),
          checked: enableGlassmorphism,
          onChange: value => setAttributes({
            enableGlassmorphism: value
          }),
          help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Applies a frosted-glass backdrop-filter effect.', 'arcade-builder')
        }), enableGlassmorphism && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Blur Intensity (px)', 'arcade-builder'),
            value: glassBlur,
            onChange: value => setAttributes({
              glassBlur: value
            }),
            min: 1,
            max: 40
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Background Opacity (%)', 'arcade-builder'),
            value: glassOpacity,
            onChange: value => setAttributes({
              glassOpacity: value
            }),
            min: 0,
            max: 100
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Sticky / Pin', 'arcade-builder'),
        initialOpen: false,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Enable Sticky Position', 'arcade-builder'),
          checked: isSticky,
          onChange: value => setAttributes({
            isSticky: value
          }),
          help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pin this container when scrolling past it.', 'arcade-builder')
        }), isSticky && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalNumberControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Offset (px)', 'arcade-builder'),
          value: stickyOffset,
          onChange: value => setAttributes({
            stickyOffset: parseInt(value, 10) || 0
          }),
          min: 0,
          max: 500
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      ...innerBlocksProps,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_shape_dividers__WEBPACK_IMPORTED_MODULE_4__["default"], {
        shape: shapeDividerTop,
        color: shapeDividerTopColor,
        height: shapeDividerTopHeight,
        flip: shapeDividerTopFlip,
        position: "top"
      }), innerBlocksProps.children, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_shape_dividers__WEBPACK_IMPORTED_MODULE_4__["default"], {
        shape: shapeDividerBottom,
        color: shapeDividerBottomColor,
        height: shapeDividerBottomHeight,
        flip: shapeDividerBottomFlip,
        position: "bottom"
      })]
    })]
  });
}

/***/ },

/***/ "./src/blocks/power-container/index.js"
/*!*********************************************!*\
  !*** ./src/blocks/power-container/index.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/blocks/power-container/style.scss");
/* harmony import */ var _edit__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./edit */ "./src/blocks/power-container/edit.js");
/* harmony import */ var _save__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./save */ "./src/blocks/power-container/save.js");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./block.json */ "./src/blocks/power-container/block.json");
/**
 * Power Container – Block Registration.
 *
 * Registers the Power Container block on the client side
 * using metadata from block.json.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */







/**
 * Register the Power Container block.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)(_block_json__WEBPACK_IMPORTED_MODULE_4__.name, {
  /**
   * @see ./edit.js
   */
  edit: _edit__WEBPACK_IMPORTED_MODULE_2__["default"],
  /**
   * @see ./save.js
   */
  save: _save__WEBPACK_IMPORTED_MODULE_3__["default"]
});

/***/ },

/***/ "./src/blocks/power-container/save.js"
/*!********************************************!*\
  !*** ./src/blocks/power-container/save.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Save)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_shape_dividers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/shape-dividers */ "./src/blocks/power-container/components/shape-dividers.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);
/**
 * Power Container – Save Component.
 *
 * Renders the front-end markup with shape dividers,
 * CSS variable inline styles, glassmorphism, and sticky.
 *
 * @package ArcadeBuilder
 * @since   1.0.0
 */




/**
 * Builds inline styles from block attributes.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} Style object.
 */

function buildSaveStyles(attributes) {
  const {
    layoutMode,
    flexDirection,
    flexWrap,
    justifyContent,
    alignItems,
    gridColumns,
    gridGap,
    enableGlassmorphism,
    glassBlur,
    glassOpacity,
    isSticky,
    stickyOffset
  } = attributes;
  const styles = {};
  if (layoutMode === 'flex') {
    styles.display = 'flex';
    styles.flexDirection = flexDirection;
    styles.flexWrap = flexWrap;
    styles.justifyContent = justifyContent;
    styles.alignItems = alignItems;
    styles.gap = gridGap;
  } else if (layoutMode === 'grid') {
    styles.display = 'grid';
    styles.gridTemplateColumns = `repeat(${gridColumns}, 1fr)`;
    styles.gap = gridGap;
  }
  if (enableGlassmorphism) {
    styles.backdropFilter = `blur(${glassBlur}px)`;
    styles.WebkitBackdropFilter = `blur(${glassBlur}px)`;
    styles.backgroundColor = `rgba(255, 255, 255, ${glassOpacity / 100})`;
    styles.border = '1px solid rgba(255, 255, 255, 0.18)';
  }
  if (isSticky) {
    styles.position = 'sticky';
    styles.top = stickyOffset + 'px';
    styles.zIndex = 100;
  }
  return styles;
}

/**
 * Save component for the Power Container block.
 *
 * @param {Object} props            Block props.
 * @param {Object} props.attributes Block attributes.
 * @return {JSX.Element} The saved markup.
 */
function Save({
  attributes
}) {
  const {
    tagName: TagName = 'div',
    layoutMode,
    enableGlassmorphism,
    isSticky,
    shapeDividerTop,
    shapeDividerBottom,
    shapeDividerTopColor,
    shapeDividerBottomColor,
    shapeDividerTopHeight,
    shapeDividerBottomHeight,
    shapeDividerTopFlip,
    shapeDividerBottomFlip
  } = attributes;
  const saveStyles = buildSaveStyles(attributes);
  const blockProps = _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.useBlockProps.save({
    className: `arcade-power-container arcb-layout--${layoutMode}${enableGlassmorphism ? ' arcb-glass' : ''}${isSticky ? ' arcb-sticky' : ''}`,
    style: saveStyles
  });
  const innerBlocksProps = _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.useInnerBlocksProps.save(blockProps);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(TagName, {
    ...innerBlocksProps,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components_shape_dividers__WEBPACK_IMPORTED_MODULE_1__["default"], {
      shape: shapeDividerTop,
      color: shapeDividerTopColor,
      height: shapeDividerTopHeight,
      flip: shapeDividerTopFlip,
      position: "top"
    }), innerBlocksProps.children, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components_shape_dividers__WEBPACK_IMPORTED_MODULE_1__["default"], {
      shape: shapeDividerBottom,
      color: shapeDividerBottomColor,
      height: shapeDividerBottomHeight,
      flip: shapeDividerBottomFlip,
      position: "bottom"
    })]
  });
}

/***/ },

/***/ "./src/blocks/power-container/editor.scss"
/*!************************************************!*\
  !*** ./src/blocks/power-container/editor.scss ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/blocks/power-container/style.scss"
/*!***********************************************!*\
  !*** ./src/blocks/power-container/style.scss ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/blocks"
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
(module) {

module.exports = window["wp"]["blocks"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "./src/blocks/power-container/block.json"
/*!***********************************************!*\
  !*** ./src/blocks/power-container/block.json ***!
  \***********************************************/
(module) {

module.exports = /*#__PURE__*/JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"arcb/power-container","version":"1.0.0","title":"Power Container","category":"arcade-builder","icon":"screenoptions","description":"A versatile container block with Flexbox/Grid layouts, SVG shape dividers, glassmorphism effects, and sticky positioning.","keywords":["container","wrapper","layout","section","group","flex","grid"],"supports":{"anchor":true,"align":["wide","full"],"html":false,"color":{"background":true,"text":true,"gradients":true,"link":true},"spacing":{"margin":true,"padding":true,"blockGap":true},"typography":{"fontSize":true,"lineHeight":true},"dimensions":{"minHeight":true},"layout":{"default":{"type":"constrained"},"allowSizingOnChildren":true},"interactivity":true},"attributes":{"tagName":{"type":"string","default":"div"},"containerWidth":{"type":"string","default":"full"},"layoutMode":{"type":"string","default":"default"},"flexDirection":{"type":"string","default":"row"},"flexWrap":{"type":"string","default":"nowrap"},"justifyContent":{"type":"string","default":"flex-start"},"alignItems":{"type":"string","default":"stretch"},"gridColumns":{"type":"number","default":3},"gridGap":{"type":"string","default":"16px"},"shapeDividerTop":{"type":"string","default":"none"},"shapeDividerBottom":{"type":"string","default":"none"},"shapeDividerTopColor":{"type":"string","default":"#ffffff"},"shapeDividerBottomColor":{"type":"string","default":"#ffffff"},"shapeDividerTopHeight":{"type":"number","default":60},"shapeDividerBottomHeight":{"type":"number","default":60},"shapeDividerTopFlip":{"type":"boolean","default":false},"shapeDividerBottomFlip":{"type":"boolean","default":false},"enableGlassmorphism":{"type":"boolean","default":false},"glassBlur":{"type":"number","default":10},"glassOpacity":{"type":"number","default":20},"isSticky":{"type":"boolean","default":false},"stickyOffset":{"type":"number","default":0}},"textdomain":"arcade-builder","editorScript":"file:./index.js","editorStyle":"file:./index.css","style":"file:./style-index.css"}');

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"power-container/index": 0,
/******/ 			"power-container/style-index": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkarcade_builder"] = globalThis["webpackChunkarcade_builder"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["power-container/style-index"], () => (__webpack_require__("./src/blocks/power-container/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=index.js.map