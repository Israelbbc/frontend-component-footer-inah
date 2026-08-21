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

ensureConfig([
  'LMS_BASE_URL',
  'LOGO_TRADEMARK_URL',
], 'Footer component');

const EVENT_NAMES = {
  FOOTER_LINK: 'edx.bi.footer.link',
};

const SiteFooter = ({
  supportedLanguages,
  onLanguageSelected,
  logo,
}) => {
  const intl = useIntl();
  const { config } = useContext(AppContext);
  const showLanguageSelector = supportedLanguages.length > 0 && onLanguageSelected;

  const externalLinkClickHandler = (event) => {
    const label = event.currentTarget.getAttribute('href');
    sendTrackEvent(EVENT_NAMES.FOOTER_LINK, {
      category: 'outbound_link',
      label,
    });
  };

  return (
    <footer role="contentinfo" className="footer-inah">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="footer-title">SOBRE EL AULA INAH</h5>
            <ul className="footer-links links-left">
              <li>
                <a href="/faq" onClick={externalLinkClickHandler}>
                  <span className="icon-chevron">&rsaquo;</span> Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="mailto:datos@inah.gob.mx" onClick={externalLinkClickHandler}>
                  <span className="icon-chevron">&rsaquo;</span> Contacto aula@inah.gob.mx
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="footer-title">OTROS PORTALES DEL INAH</h5>
            <ul className="footer-links links-right">
              {[
                ['https://www.inah.gob.mx', 'INAH'],
                ['https://repositorio.inah.gob.mx', 'Repositorio INAH'],
                ['https://revistas.inah.gob.mx', 'Revistas INAH'],
                ['https://lugares.inah.gob.mx', 'Lugares INAH'],
                ['https://investigacion.inah.gob.mx', 'Investigación INAH'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" onClick={externalLinkClickHandler}>
                    {label} <span className="icon-chevron">&rsaquo;</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4 text-center">
            <a href={config.LMS_BASE_URL} aria-label={intl.formatMessage(messages['footer.logo.ariaLabel'])} onClick={externalLinkClickHandler}>
              <img src={logo || logoInahBlanco} alt="Logo INAH" className="logo-main" />
            </a>
            <h6>Instituto Nacional de Antropología e Historia</h6>
            <p>
              Hamburgo 135, Colonia Juárez, Alcaldía Cuauhtémoc<br />
              CP 06600 Ciudad de México, México
            </p>
            {showLanguageSelector && (
              <LanguageSelector options={supportedLanguages} onSubmit={onLanguageSelected} />
            )}
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="row text-center">
          <div className="col-12">
            <img src={logosGobierno} alt="Secretaría de Cultura e INAH" className="logos-gov" />
	    <p className="footer-credit">
	  	Dirección de Innovación / Coordinación Nacional de Desarrollo Institucional / Instituto Nacional de Antropología e Historia
	    </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

SiteFooter.propTypes = {
  logo: PropTypes.string,
  onLanguageSelected: PropTypes.func,
  supportedLanguages: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })),
};

SiteFooter.defaultProps = {
  logo: undefined,
  onLanguageSelected: undefined,
  supportedLanguages: [],
};

export default SiteFooter;
export { EVENT_NAMES };
