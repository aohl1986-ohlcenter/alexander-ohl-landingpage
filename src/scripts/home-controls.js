// Run after the section markup is parsed so the fallback can be enhanced before paint.
(() => {
	for (const group of document.querySelectorAll('.home-page [data-tabs]')) {
		const list = group.querySelector('[role="tablist"]');
		const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
		const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

		function selectTab(selected) {
			tabs.forEach((tab, index) => {
				const active = index === selected;
				tab.setAttribute('aria-selected', String(active));
				tab.tabIndex = active ? 0 : -1;
				panels[index].hidden = !active;
			});
		}

		tabs.forEach((tab, index) => {
			const panel = panels[index];
			panel.setAttribute('role', 'tabpanel');
			panel.setAttribute('aria-labelledby', tab.id);
			panel.tabIndex = 0;
			tab.addEventListener('click', () => selectTab(index));
		});

		list.addEventListener('keydown', event => {
			const current = tabs.indexOf(event.target);
			const vertical = list.getAttribute('aria-orientation') === 'vertical';
			const next = vertical ? 'ArrowDown' : 'ArrowRight';
			const previous = vertical ? 'ArrowUp' : 'ArrowLeft';
			let selected;
			switch (event.key) {
				case next:
					selected = (current + 1) % tabs.length;
					break;
				case previous:
					selected = (current + tabs.length - 1) % tabs.length;
					break;
				case 'Home':
					selected = 0;
					break;
				case 'End':
					selected = tabs.length - 1;
					break;
				default:
					return;
			}
			event.preventDefault();
			selectTab(selected);
			tabs[selected].focus();
		});

		selectTab(tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));
		list.hidden = false;
	}

	for (const directory of document.querySelectorAll('[data-project-directory]')) {
		const filters = directory.querySelector('.filter-pills');
		const buttons = filters.querySelectorAll('[data-filter]');
		const projects = directory.querySelectorAll('[data-category]');
		for (const button of buttons) {
			button.addEventListener('click', () => {
				const filter = button.dataset.filter;
				for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
				for (const project of projects) project.hidden = filter !== 'all' && project.dataset.category !== filter;
			});
		}
		filters.hidden = false;
	}
})();
