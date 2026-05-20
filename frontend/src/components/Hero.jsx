import React, { useState, useEffect, useRef } from "react";

const slidesData = [
	{
		src: "./images/hero-1.jpeg",
		alt: "Beauty studio",
		title: "Discover Your Sound",
		description: "Upload your voice clips, songs, and original music to share your talent with listeners around the world."
		,btnText : "Start Uploading",
		btnLink : ""
	    
	},
	{
		src: "./images/hero-2.jpeg",
		alt: "Makeup artist",
		title: "Connect With Music Lovers",
		description: "Follow artists, like tracks, and leave comments to support creators and build your music community.",
		btnText : "Explore Music",
		btnLink : ""
	},
	{
		src: "./images/hero-3.jpeg",
		alt: "Promote Your Music Career",
		title: "Promote Your Music Career",
		description: "Create your artist profile, showcase your best work, and grow your audience from one place."
		,btnText : "Build Profile",
		btnLink : ""},
	{
	 	src: "./images/hero-4.jpeg",
	 	alt: "Luxury facial",
	 	title: "Turn Creativity Into Identity",
	 	description: "Every beat, lyric, and voice tells a story. Share your passion and let the world hear your journey."
	,	btnText : "Join Studio",
	 	btnLink : ""
	    
	}
];

const Hero = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const touchStartX = useRef(0);
	const touchEndX = useRef(0);
	const intervalRef = useRef(null);

	const totalSlides = slidesData.length;

	// Go to specific slide
	const goToSlide = (index) => {
		setCurrentIndex((prev) => (index + totalSlides) % totalSlides);
	};

	// Next & Previous
	const nextSlide = () => goToSlide(currentIndex + 1);
	const prevSlide = () => goToSlide(currentIndex - 1);

	// Auto slide
	useEffect(() => {
		if (isPaused) {
			clearInterval(intervalRef.current);
			return;
		}

		intervalRef.current = setInterval(nextSlide, 5000);

		return () => clearInterval(intervalRef.current);
	}, [currentIndex, isPaused]);

	// Touch swipe support
	const handleTouchStart = (e) => {
		touchStartX.current = e.touches[0].clientX;
	};

	const handleTouchMove = (e) => {
		touchEndX.current = e.touches[0].clientX;
	};

	const handleTouchEnd = () => {
		const diff = touchStartX.current - touchEndX.current;

		if (Math.abs(diff) > 60) {
			if (diff > 0) {
				nextSlide();
			} else {
				prevSlide();
			}
		}
	};

	return (
		<div
			id='home'
			className='carousel-wrapper'
			onMouseEnter={() => setIsPaused(true)}
			onMouseLeave={() => setIsPaused(false)}
			onTouchStart={handleTouchStart}
			onTouchMove={handleTouchMove}
			onTouchEnd={handleTouchEnd}>
			<div className='carousel'>
				<div
					className='slides'
					style={{
						transform: `translateX(-${currentIndex * 100}%)`
					}}>
					{slidesData.map((slide, index) => (
						<div
							key={index}
							className={`slide ${index === currentIndex ? "active" : ""}`}>
							<img src={slide.src} alt={slide.alt} />
							<div className='slide-content'>
								<h2>{slide.title}</h2>
								<p>{slide.description}</p>
							</div>
						</div>
					))}
				</div>

				<button className='carousel-btn prev' onClick={prevSlide}>
					←
				</button>
				<button className='carousel-btn next' onClick={nextSlide}>
					→
				</button>

				<div className='dots'>
					{slidesData.map((_, index) => (
						<div
							key={index}
							className={`dot ${index === currentIndex ? "active" : ""}`}
							onClick={() => goToSlide(index)}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default Hero;

