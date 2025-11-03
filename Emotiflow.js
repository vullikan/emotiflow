
function initUserMenus() {
	const menus = document.querySelectorAll('.user-menu');
	menus.forEach(menu => {
		const btn = menu.querySelector('.user-btn');
		const panel = menu.querySelector('.user-panel');
		if (!btn || !panel) return;

		btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') || 'false');
		panel.setAttribute('aria-hidden', panel.getAttribute('aria-hidden') || 'true');

		btn.addEventListener('click', function (e) {
			e.stopPropagation();
			panel.classList.toggle('open');
			const opened = panel.classList.contains('open');
			panel.setAttribute('aria-hidden', String(!opened));
			btn.setAttribute('aria-expanded', String(opened));
		});
	});

	document.addEventListener('click', function (e) {
		menus.forEach(menu => {
			const panel = menu.querySelector('.user-panel');
			const btn = menu.querySelector('.user-btn');
			if (!panel || !btn) return;
			if (!e.target.closest('.user-menu')) {
				panel.classList.remove('open');
				panel.setAttribute('aria-hidden', 'true');
				btn.setAttribute('aria-expanded', 'false');
			}
		});
	});
}


function initEmotionMenus() {
	const wrappers = document.querySelectorAll('.emotion-menu');
	wrappers.forEach(wrap => {
		const btn = wrap.querySelector('.emotion-btn');
		const panel = wrap.querySelector('.emotion-panel');
		if (!btn || !panel) return;

		btn.addEventListener('click', function (e) {
			e.stopPropagation();
			panel.classList.toggle('open');
			const opened = panel.classList.contains('open');
			btn.setAttribute('aria-expanded', String(opened));
		});
	});

	document.addEventListener('click', function (e) {
		wrappers.forEach(wrap => {
			if (!e.target.closest('.emotion-menu')) {
				const panel = wrap.querySelector('.emotion-panel');
				if (panel) panel.classList.remove('open');
			}
		});
	});
}


if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', function () {
		initUserMenus();
		initEmotionMenus();
	});
} else {
	initUserMenus();
	initEmotionMenus();
}


function mostrarSugerencia() {
	const emotionEl = document.getElementById('emotion');
	const suggestionEl = document.getElementById('sugerencia');
	if (!emotionEl || !suggestionEl) return;

	const emotion = emotionEl.value;
	const noteEl = document.getElementById('note');
	const note = noteEl ? noteEl.value.trim() : '';


	const htmlLang = (document.documentElement.lang || '').toLowerCase();
	const isEnglish = htmlLang.startsWith('en');

	const maps = {
		en: {
			happy: 'Good to hear — keep doing what makes you happy!',
			sad: "I'm sorry you feel sad. It's okay to take time to process. If you want, talk to someone you trust.",
			stressed: 'Try short breathing exercises or a quick walk to clear your mind.',
			encouraged: 'Great — keep that momentum! Small, consistent steps bring results.',
			angry: 'Take a pause before reacting. Deep breaths help cool down intense emotions.'
		},
		es: {
			feliz: 'Me alegro bro, tienes algun problema o quieres hablarme de algo',
			triste: 'Animate bro, todo va estar bien, te quiero mucho',
			estresado: 'Busca maneras para relajarte, yo si quieres puedo hablar contigo.',
			motivado: 'Bueno, rompete una pierna ;).',
			enojado: 'Tengo fé en que te va ir bien.'
		}
	};

	const lang = isEnglish ? 'en' : 'es';
	const messageMap = maps[lang] || maps.es;

	const rawMessage = messageMap[emotion] || (lang === 'en' ? 'Please choose an emotion to get a suggestion.' : 'Seleccioná una emoción para recibir una sugerencia.');

	const finalMessage = note ? rawMessage + '\n\n' + (lang === 'en' ? 'Your note:' : 'Tu nota:') + '\n' + note : rawMessage;

	suggestionEl.textContent = finalMessage;
	suggestionEl.style.display = 'block';
}


