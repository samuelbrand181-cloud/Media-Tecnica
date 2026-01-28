// Animación 3D para los cubos de productos
const cubes = Array.from(document.querySelectorAll('.product .cube'));
if(cubes.length){
	let last = performance.now();
	const state = cubes.map((cube, i) => ({
		cube,
		y: Math.random() * 360,
		x: (Math.random() - 0.5) * 20,
		speed: (parseFloat(cube.closest('.product').dataset.speed) || 0.6) * (i % 2 === 0 ? 1 : -1),
		pause: false
	}));

	function frame(now){
		const dt = (now - last) / 1000;
		last = now;
		state.forEach(s => {
			if(s.pause) return;
			// Rotación removida completamente para imágenes estáticas
			// s.cube.style.transform = `rotateY(${s.y}deg) rotateX(${s.x}deg)`;
		});
		requestAnimationFrame(frame);
	}

	/* Toggle de menú móvil y efecto brillo para mockups */
	(() => {
		const toggle = document.getElementById('menu-toggle');
		const mobileToggles = Array.from(document.querySelectorAll('#menu-toggle-mobile'));
		function openMobile() {
			const nav = document.querySelector('.site-nav');
			if(!nav) return;
			nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
			nav.style.flexDirection = 'column';
			nav.style.background = 'linear-gradient(180deg, rgba(7,25,43,0.98), rgba(11,18,32,0.98))';
			nav.style.position = 'absolute';
			nav.style.right = '18px';
			nav.style.top = '56px';
			nav.style.padding = '12px';
			nav.style.borderRadius = '10px';
			nav.style.boxShadow = '0 8px 20px rgba(2,6,23,0.3)';
		}
		if(toggle) toggle.addEventListener('click', openMobile);
		mobileToggles.forEach(bt => bt.addEventListener('click', openMobile));

		// Efecto shimmer sobre mockups (iPhone/Mac) usando overlay animado
		const mockups = document.querySelectorAll('svg, img.product-hero, .face img');
		mockups.forEach(node => {
			node.style.position = 'relative';
			node.style.overflow = 'visible';
			const shine = document.createElement('div');
			shine.className = 'mockup-shine';
			node.parentElement.style.position = 'relative';
			node.parentElement.appendChild(shine);
		});
	})();


	// Interacciones: pausa al hover y pequeño parallax con el mouse
	state.forEach(s => {
		const parent = s.cube.closest('.product');
		parent.addEventListener('mouseenter', () => { s.pause = true; parent.classList.add('hover'); });
		parent.addEventListener('mouseleave', () => { s.pause = false; s.y = 0; s.x = 0; s.cube.style.transform = `rotateY(0deg) rotateX(0deg)`; parent.classList.remove('hover'); });
		parent.addEventListener('mousemove', (e) => {
			const r = parent.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
			const py = (e.clientY - r.top) / r.height - 0.5;
			const tiltY = s.y + px * 20;
			const tiltX = s.x - py * 20;
			s.cube.style.transform = `rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
		});
	});

	requestAnimationFrame(frame);
}

// Dropdown toggle for sidebar
document.addEventListener('DOMContentLoaded', function() {
    const navDropdown = document.querySelector('.nav-dropdown');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    if (navDropdown && dropdownMenu) {
        navDropdown.addEventListener('mouseenter', () => {
            dropdownMenu.style.display = 'flex';
            dropdownMenu.style.flexDirection = 'row';
            dropdownMenu.style.gap = '5px';
        });
        navDropdown.addEventListener('mouseleave', () => {
            dropdownMenu.style.display = 'none';
        });
    }

    // Fade-in animation for main content
    let mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transform = 'translateY(20px)';
        mainContent.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(() => {
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
        }, 100);
    }

    // Sidebar collapse toggle
    const sidebar = document.querySelector('.sidebar');
    const sidebarTab = document.querySelector('.sidebar-tab');
    const siteFooter = document.querySelector('.site-footer');
    if (sidebar && sidebarTab && mainContent && siteFooter) {
        sidebarTab.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            const isCollapsed = sidebar.classList.contains('collapsed');
            mainContent.style.marginLeft = isCollapsed ? '50px' : '250px';
            siteFooter.style.marginLeft = isCollapsed ? '50px' : '250px';
        });
    }
});

function addToCart(name, price) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} agregado al carrito!`);
}

// Tema oscuro toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeToggle.textContent = currentTheme === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Oscuro';

    themeToggle.addEventListener('click', function() {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Oscuro';
    });
});

// Buscador global
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = searchInput.value.toLowerCase().trim();
            if (query) {
                // Redirigir a página de resultados o mostrar en modal
                window.location.href = `pages/search.html?q=${encodeURIComponent(query)}`;
            }
        });
    }
});
