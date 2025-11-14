import React from 'react';
import './App.css';
import image from './assets/image.png'
import image2 from './assets/image copy.png'
import icon from './assets/fc08c5ed9b34a3c9cb5cd00c35391b5de6edbfb0.png'
import icon2 from './assets/f7a1f8b3dc170abda4f16fe747192cb2f9a8e34f.png'
import icon3 from './assets/ea3dd51eb7690bed5efac0e6fddb52f952f87201.png'
import icon4 from './assets/bf63f997d78a7387c548a3ee64ddd9fe6eb906c4.png'
import icon5 from './assets/abde14d702115beea282b28ddbc0bcceb6202331.png'
import icon6 from './assets/a28ca0c4a9db2a85f5e195baac16792ef588eda7.png'
import icon7 from './assets/851c03b1d953fda0e5ffa1ef90d85e47609a8832.png'
import icon8 from './assets/3cc21453e1c5326a43dd7d5ec6d9176f5f4c578b.png'
import image3 from './assets/image copy 2.png'
import image4 from './assets/image copy 3.png'
import iconca from './assets/image copy 4.png'
import iconca2 from './assets/image copy 5.png'
import iconca3 from './assets/image copy 6.png'
import iconca4 from './assets/image copy 7.png'
import image5 from './assets/image copy 8.png'
import computer from './assets/8eb321424f19a62559ee7e9bbcf56d3ff041dc2a.jpg'
import computer3 from './assets/e66363669e968d8144f35a44387a64bf6f825110.jpg'
import computer4 from './assets/003af5a967e8116deb4f6c5af16090608b8ee61a.jpg'
import computer5 from './assets/180776ab37cee08c0ad695aa06aff468ef4e123d.jpg'
import image6 from './assets/image copy 9.png'
import computer6 from './assets/8fdb7085bfafc74daeac239cfab2f8db5e8e1ed2.jpg'
import computer7 from './assets/ad1a833925659fa300da5e933b4797864236f1ed.jpg'
import computer8 from './assets/e7e4215a3b8d63718ec9ba1df67ed6265b8b2e5b.jpg'
import computer9 from './assets/c953f28ea102f86fbab67ad39b22f89ccb4dc78b.jpg'
import image10 from './assets/image copy 10.png'
import image11 from './assets/image copy 11.png'
import image12 from './assets/image copy 12.png'
import image13 from './assets/image copy 13.png'
import image14 from './assets/image copy 14.png'
import image15 from './assets/image copy 15.png'
import image16 from './assets/image copy 16.png'
import image17 from './assets/image copy 17.png'
import { useTranslation } from 'react-i18next';
import i18n from './i18n';

const App = () => {
  const { t } = useTranslation();

  const ChangeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };
  return (
    <div className="app">
      <header className="header">
        <div className="container header-container">
          <div className="header-left">
            <span className="header-address">
              <img src={image} alt="" />
              {t('address_not_selected')}
            </span>
          </div>
          <div className="header-right">
            <img src={image2} alt="" />
            <span className="header-auth">{t('register_login')}</span>
            <select value={i18n.language} onChange={ChangeLanguage} className="language-select">
              <option value="ru">RU</option>
              <option value="uz">UZ</option>
              <option value="en">EN</option>
            </select>
          </div>
        </div>
      </header>
      <section className="main-section">
        <div className="container main-container">
          <aside className="sidebar">
            <ul>
              <li>
                <img src={icon} alt={t('components')} className="sidebar-icon" />
                {t('components')}
              </li>
              <li>
                <img src={icon2} alt={t('consoles_vr')} className="sidebar-icon" />
                {t('consoles_vr')}
              </li>
              <li>
                <img src={icon5} alt={t('network_equipment')} className="sidebar-icon" />
                {t('network_equipment')}
              </li>
              <li>
                <img src={icon6} alt={t('peripherals')} className="sidebar-icon" />
                {t('peripherals')}
              </li>
              <li>
                <img src={icon4} alt={t('monitors_monoblocks')} className="sidebar-icon" />
                {t('monitors_monoblocks')}
              </li>
              <li>
                <img src={icon8} alt={t('gaming_furniture')} className="sidebar-icon" />
                {t('gaming_furniture')}
              </li>
              <li>
                <img src={icon7} alt={t('promo')} className="sidebar-icon" />
                {t('promo')}
              </li>
              <li>
                <img src={icon3} alt={t('new_items')} className="sidebar-icon" />
                {t('new_items')}
              </li>
            </ul>
          </aside>
          <main className="main-content">
            <div className="top-bar">
              <div className="shop-brand">
                <img className='imga' src={image3} alt="G-SHOP logo" />
              </div>
              <div className="search-bar">
                <input type="text" placeholder={t('search_placeholder')} />
                <button>{t('search_button')}</button>
              </div>
              <nav className="category-nav">
                <a href="#">{t('monitors')}</a>
                <a href="#">{t('headphones')}</a>
                <a href="#">{t('mice')}</a>
                <a href="#">{t('keyboards')}</a>
              </nav>
              <div className="user-actions">
                <img src={iconca} alt="Profile" />
                <img src={iconca2} alt="Wishlist" />
                <img src={iconca3} alt="Compare" />
                <img src={iconca4} alt="Cart" />
              </div>
            </div>
            <img className='banner-image' src={image4} alt="Banner" style={{ width: '100%', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }} />
          </main>
        </div>
      </section>
      <section className='computer-section'>
        <div className='computer-container'>
          <div className='content'>
            <div className='group2'>
              <h3>NVIDIA Blackwell</h3>
              <h3>Sale 30% 50%</h3>
              <h3>Lamzu New arrival</h3>
              <h3>Thermaltake's Views and Towers</h3>
            </div>
            <h3>NVIDIA Blackwell</h3>
          </div>
          <div className='card'>
            <img src={image5} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>42 827 400 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer} alt="" />
            <h3>Gigabyte GeForce RTX™ 5070 EAGLE OC ICE SFF 12G</h3>
            <h4>9 072 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer3} alt="" />
            <h3>Gigabyte GeForce RTX™ 5070 EAGLE OC SFF 12G</h3>
            <h4>8 946 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={image6} alt="" />
            <h3>Gigabyte GeForce RTX™ 5070 GAMING OC 12G</h3>
            <h4>9 375 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer3} alt="" />
            <h3>Gigabyte GeForce RTX™ 5070 Ti EAGLE OC SFF 16G</h3>
            <h4>12 285 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer5} alt="" />
            <h3>Gigabyte GeForce RTX™ 5080 AERO OC SFF 16G</h3>
            <h4>18 900 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={image6} alt="" />
            <h3>Gigabyte GeForce RTX™ 5080 GAMING OC 16G</h3>
            <h4>18 900 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={image6} alt="" />
            <h3>Gigabyte GeForce RTX™ 5090 GAMING OC 32G</h3>
            <h4>42 827 400 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer6} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>15 120 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer7} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>14 112 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer8} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>20 160 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer7} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>19 530 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer4} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>18 270 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer9} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>18 900 000 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
          <div className='card'>
            <img src={computer9} alt="" />
            <h3>Gigabyte AORUS GeForce RTX™ 5090 MASTER ICE 32G</h3>
            <h4>40 307 400 UZS</h4>
            <button>{t('add_to_cart')}</button>
          </div>
        </div>
      </section>
      <section className='klaviatura'>
        <div className='klaviatura-container'>
          <div className='group3'>
            <h3>Royal Kludge</h3>
            <h3>Durgod</h3>
            <h3>VGN</h3>
          </div>
          <div className='qoshma'>
            <div className='card2'>
              <img src={image10} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image11} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image12} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image13} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image10} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image11} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image12} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image13} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image10} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image11} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image12} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image13} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image10} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image11} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image12} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image13} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
            <div className='card2'>
              <img src={image10} alt="" />
              <h3>ROYAL KLUDGE H81 Star Night, Sky Cyan Switch, RGB LED, Hot-Swap, RU Layout</h3>
              <h4>882 000 UZS</h4>
              <button>{t('add_to_cart')}</button>
            </div>
          </div>
        </div>
      </section>
      <section className='hero'>
        <div className='hero-container'>
          <h2>{t('news')}</h2>
          <div className='hero-content'>
            <img src={image14} alt="" />
            <img src={image15} alt="" />
            <img src={image16} alt="" />
            <img src={image17} alt="" />
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col logo-col">
            <div className="footer-logo">G-SHOP</div>
            <div className="footer-contact">
              <div>+998 99 511 48 88</div>
              <div>info@gshop.uz</div>
            </div>
          </div>
          <div className="footer-col">
            <div className="footer-title">{t('order')}</div>
            <div>{t('delivery')}</div>
            <div>{t('payment')}</div>
            <div>{t('return')}</div>
            <div>{t('personal_account')}</div>
          </div>
          <div className="footer-col">
            <div className="footer-title">G-Shop</div>
            <div>{t('about_us')}</div>
            <div>{t('discount_card')}</div>
            <div>{t('privacy_policy')}</div>
            <div>{t('contacts')}</div>
            <div>{t('promotions')}</div>
          </div>
          <div className="footer-col">
            <div className="footer-title">{t('payment_methods')}</div>
            <div>{t('cash')}</div>
            <div>{t('uzcard_humo')}</div>
            <div>{t('payme_click')}</div>
            <div>{t('visa_mastercard')}</div>
          </div>
        </div>
        <div className="footer-bottom">
          {t('footer_text')}
        </div>
      </footer>
    </div>
  );
};

export default App;