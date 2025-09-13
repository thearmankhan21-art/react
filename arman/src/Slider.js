function Slider(){
return (
    <div style={{ width: '80%', margin: 'auto', paddingTop: '50px' }}>
        <Swiper
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop={true}
        >
            <SwiperSlide>
                <div className="slide" style={slideStyle}>Slide 1</div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide" style={slideStyle}>Slide 2</div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide" style={slideStyle}>Slide 3</div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide" style={slideStyle}>Slide 4</div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide" style={slideStyle}>Slide 5</div>
            </SwiperSlide>
        </Swiper>
    </div>
)
}

const slideStyle = {
    height: '200px',
    backgroundColor: '#61dafb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    borderRadius: '8px'
};