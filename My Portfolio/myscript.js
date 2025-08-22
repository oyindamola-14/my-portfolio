document.addEventListener('DOMContentLoaded', function() {
	// friendly welcome (non-blocking)
	console.log('welcome to my page');

	// If you want to set text on an element with class "demo", select the first match:
	const firstDemo = document.querySelector('.demo');
	if (firstDemo) {
		firstDemo.innerHTML = '<h2>hello world</h2>';
	}
});

// Scroll reveal using IntersectionObserver. Add class 'fade-in' to elements you want to reveal.
document.addEventListener('DOMContentLoaded', function() {
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.1 });

	document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});