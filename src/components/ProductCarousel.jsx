import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

/**
 * Карусель изображений товара (Swiper).
 * compact — уменьшенная версия для карточки в каталоге.
 */
export function ProductCarousel({ images, title, compact = false }) {
  const modules = compact ? [Pagination] : [Navigation, Pagination];

  return (
    <div
      className={`product-gallery overflow-hidden bg-stone-950 ${compact ? 'product-gallery--card' : ''}`}
    >
      <Swiper
        modules={modules}
        navigation={!compact}
        pagination={{ clickable: true }}
        loop={images.length > 1}
        className={compact ? 'h-44 sm:h-48' : 'h-[360px]'}
        onClick={(_, event) => {
          if (event.target.closest('.swiper-pagination')) {
            event.stopPropagation();
          }
        }}
      >
        {images.map((src, i) => (
          <SwiperSlide key={`${src}-${i}`}>
            <img
              src={src}
              alt={`${title}, вид ${i + 1}`}
              loading="lazy"
              className={`h-full w-full ${compact ? 'object-cover' : 'object-contain'}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
