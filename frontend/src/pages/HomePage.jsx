import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from "swiper/modules";
import 'swiper/css';

import firstImage from '@images/first-image.png';

import ServiceCard from '../components/Cards/ServiceCard';
import { useEffect, useState } from 'react';
import api from '../api/client';



function HomePage() {

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/services")
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className='first-sec'>
        <div className="cont">
          <div className="first-sec__wrap">
            <div className="first-sec__subtitle">
              Послуги салону краси для твого ідеального образу
            </div>
            <h1 className="first-sec__title">
              Знайди послугу, яка відповідає твоїм потребам
            </h1>

            <a href="/services" className="btn">
              Послуги
            </a>
          </div>

          <div className="first-sec__image">
            <img src={firstImage} alt="First image" />
          </div>
        </div>
      </section>

      { services.length !== 0 ? (
        <section className="services-sec">
          <div className="cont">
            <div className="services-sec__nav">
              <h2 className="services-sec__title">
                Наші послуги
              </h2>
            </div>

            <div className="services-sec__wrap">
              <Swiper
                modules={[Navigation]}
                slidesPerView={1}
                spaceBetween={12}
                breakpoints={{
                  640:  { slidesPerView: 1, spaceBetween: 16 },
                  768:  { slidesPerView: 2, spaceBetween: 20 },
                  1024: { slidesPerView: 3, spaceBetween: 24 },
                }}
                navigation={{
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }}
                watchOverflow
              >
                {services?.slice(0, 6).map((service) => (
                  <SwiperSlide>
                    <ServiceCard card={service} cardClass="swiper-slide" />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="swiper-buttons">
                <div className="swiper-button swiper-button-prev"></div>
                <div className="swiper-button swiper-button-next"></div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="cont !py-10">
          <div className="heading-20">Список послуг наразі пустий</div>
        </div>
      )}
      <section className="contacts-sec">
        <h2 className="contacts-sec__title">Контакти</h2>

    <div className="contacts-sec__map-wrap">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2516.4224918138875!2d34.81670887658377!3d50.897398171680955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4129011ffbbb0567%3A0xa7572f8e6a70b3ae!2z0KHRg9C80YHRjNC60LjQuSDQvNGW0YHRjNC60LjQuSDRhtC10L3RgtGAINGB0L7RhtGW0LDQu9GM0L3QuNGFINGB0LvRg9C20LEg0LTQu9GPINGB0ZbQvOKAmdGXLCDQtNGW0YLQtdC5INGC0LAg0LzQvtC70L7QtNGW!5e0!3m2!1sru!2sua!4v1763818383296!5m2!1sru!2sua"
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="contacts-sec__map"
    ></iframe>
    
    <div className="contacts-sec__info">
      <div className="contacts-sec__icon">📞</div>

      <a href="tel:+380665519405" className="contacts-sec__phone">
        +380 (66) 551-94-05
      </a>
      <a href="tel:+380665519317" className="contacts-sec__phone">
        +380 (66) 551-93-17
      </a>

      <div className="contacts-sec__schedule">
        <strong>Час роботи:</strong>
        <br /> Пн–Пт: 09:00–18:00
        <br /> Сб–Нд: 09:00–14:00
      </div>

      <div className="contacts-sec__address">
        <strong>Адреса:</strong>
        <br /> м. Суми, вул. Харківська 42
      </div>
    </div>
  </div>
</section>

    </>
  )
}

export default HomePage