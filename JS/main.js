(function () {
	document.addEventListener('DOMContentLoaded', () => {
		const favIcons = document.querySelectorAll('.fav-icon');

		favIcons.forEach(icon => {
			// stop propagation to handle modal or default behavior
			icon.addEventListener('click', (e) => {
				e.stopImmediatePropagation();
				e.stopPropagation();
				e.preventDefault();

				// toggle
				icon.classList.toggle('liked');

				// switch Font Awesome regular by solid to show filled heart
				if (icon.classList.contains('fa-regular')) {
					icon.classList.remove('fa-regular');
					icon.classList.add('fa-solid');
				} else {
					icon.classList.remove('fa-solid');
					icon.classList.add('fa-regular');
				}
			});

			// if click the container around the icon map that to the icon click
			const container = icon.closest('.fav-icon-container');
			if (container) {
				container.addEventListener('click', (e) => {
					e.stopImmediatePropagation();
					e.stopPropagation();
					e.preventDefault();
					icon.click();
				});
			}
		});
	});
})();

