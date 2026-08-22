function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { useIntl } from '@edx/frontend-platform/i18n';
import { sendTrackEvent } from '@edx/frontend-platform/analytics';
import { ensureConfig } from '@edx/frontend-platform';
import { AppContext } from '@edx/frontend-platform/react';
import messages from './Footer.messages';
import LanguageSelector from './LanguageSelector';
import logoInahBlanco from '../assets/Ollin-blanco.png';
import logosGobierno from '../assets/cultura_inah.png';
ensureConfig(['LMS_BASE_URL', 'LOGO_TRADEMARK_URL'], 'Footer component');
var EVENT_NAMES = {
  FOOTER_LINK: 'edx.bi.footer.link'
};
var SiteFooter = function SiteFooter(_ref) {
  var supportedLanguages = _ref.supportedLanguages,
    onLanguageSelected = _ref.onLanguageSelected,
    logo = _ref.logo;
  var intl = useIntl();
  var _useContext = useContext(AppContext),
    config = _useContext.config;
  var showLanguageSelector = supportedLanguages.length > 0 && onLanguageSelected;
  var externalLinkClickHandler = function externalLinkClickHandler(event) {
    var label = event.currentTarget.getAttribute('href');
    sendTrackEvent(EVENT_NAMES.FOOTER_LINK, {
      category: 'outbound_link',
      label: label
    });
  };
  return /*#__PURE__*/React.createElement("footer", {
    role: "contentinfo",
    className: "footer-inah"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-md-4 mb-4 mb-md-0"
  }, /*#__PURE__*/React.createElement("h5", {
    className: "footer-title"
  }, "SOBRE EL AULA INAH"), /*#__PURE__*/React.createElement("ul", {
    className: "footer-links links-left"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "/faq",
    onClick: externalLinkClickHandler
  }, /*#__PURE__*/React.createElement("span", {
    className: "icon-chevron"
  }, "\u203A"), " Preguntas frecuentes")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "mailto:datos@inah.gob.mx",
    onClick: externalLinkClickHandler
  }, /*#__PURE__*/React.createElement("span", {
    className: "icon-chevron"
  }, "\u203A"), " Contacto aula@inah.gob.mx")))), /*#__PURE__*/React.createElement("div", {
    className: "col-md-4 mb-4 mb-md-0"
  }, /*#__PURE__*/React.createElement("h5", {
    className: "footer-title"
  }, "OTROS PORTALES DEL INAH"), /*#__PURE__*/React.createElement("ul", {
    className: "footer-links links-right"
  }, [['https://www.inah.gob.mx', 'INAH'], ['https://repositorio.inah.gob.mx', 'Repositorio INAH'], ['https://revistas.inah.gob.mx', 'Revistas INAH'], ['https://lugares.inah.gob.mx', 'Lugares INAH'], ['https://investigacion.inah.gob.mx', 'Investigación INAH']].map(function (_ref2) {
    var _ref3 = _slicedToArray(_ref2, 2),
      href = _ref3[0],
      label = _ref3[1];
    return /*#__PURE__*/React.createElement("li", {
      key: href
    }, /*#__PURE__*/React.createElement("a", {
      href: href,
      target: "_blank",
      rel: "noopener noreferrer",
      onClick: externalLinkClickHandler
    }, label, " ", /*#__PURE__*/React.createElement("span", {
      className: "icon-chevron"
    }, "\u203A")));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "col-md-4 text-center"
  }, /*#__PURE__*/React.createElement("a", {
    href: config.LMS_BASE_URL,
    "aria-label": intl.formatMessage(messages['footer.logo.ariaLabel']),
    onClick: externalLinkClickHandler
  }, /*#__PURE__*/React.createElement("img", {
    src: logo || logoInahBlanco,
    alt: "Logo INAH",
    className: "logo-main"
  })), /*#__PURE__*/React.createElement("h6", null, "Instituto Nacional de Antropolog\xEDa e Historia"), /*#__PURE__*/React.createElement("p", null, "Hamburgo 135, Colonia Ju\xE1rez, Alcald\xEDa Cuauht\xE9moc", /*#__PURE__*/React.createElement("br", null), "CP 06600 Ciudad de M\xE9xico, M\xE9xico"), showLanguageSelector && /*#__PURE__*/React.createElement(LanguageSelector, {
    options: supportedLanguages,
    onSubmit: onLanguageSelected
  }))), /*#__PURE__*/React.createElement("hr", {
    className: "footer-divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "row text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-12"
  }, /*#__PURE__*/React.createElement("img", {
    src: logosGobierno,
    alt: "Secretar\xEDa de Cultura e INAH",
    className: "logos-gov"
  }), /*#__PURE__*/React.createElement("p", {
    className: "footer-credit"
  }, "Direcci\xF3n de Innovaci\xF3n / Coordinaci\xF3n Nacional de Desarrollo Institucional / Instituto Nacional de Antropolog\xEDa e Historia")))));
};
SiteFooter.propTypes = {
  logo: PropTypes.string,
  onLanguageSelected: PropTypes.func,
  supportedLanguages: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired
  }))
};
SiteFooter.defaultProps = {
  logo: undefined,
  onLanguageSelected: undefined,
  supportedLanguages: []
};
export default SiteFooter;
export { EVENT_NAMES };
//# sourceMappingURL=Footer.js.map