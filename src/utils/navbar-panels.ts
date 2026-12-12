function controlsFor(panel: HTMLElement) {
	return document.querySelectorAll<HTMLElement>(
		`#navbar [aria-controls="${panel.id}"]`,
	);
}

function openPanels() {
	return document.querySelectorAll<HTMLElement>(
		"#navbar [data-navbar-panel]:not([inert])",
	);
}

export function setNavbarPanelOpen(panel: HTMLElement, open: boolean): void {
	panel.inert = !open;
	panel.classList.toggle("float-panel-closed", !open);
	for (const control of controlsFor(panel)) {
		if (control.hasAttribute("aria-expanded")) {
			control.setAttribute("aria-expanded", String(open));
		}
	}
}

export function closeNavbarPanels(target?: Node): void {
	for (const panel of openPanels()) {
		if (
			target &&
			(panel.contains(target) ||
				Array.from(controlsFor(panel)).some((control) =>
					control.contains(target),
				))
		) {
			continue;
		}
		setNavbarPanelOpen(panel, false);
	}
}

export function dismissNavbarPanel(event: KeyboardEvent): void {
	if (event.key !== "Escape" || event.defaultPrevented) return;

	const panels = Array.from(openPanels());
	const active = document.activeElement;
	const panel =
		panels.find(
			(panel) =>
				panel.contains(active) ||
				Array.from(controlsFor(panel)).some((control) =>
					control.contains(active),
				),
		) ?? panels.at(-1);
	if (!panel) return;

	const control = Array.from(controlsFor(panel)).find(
		(control) => control.getClientRects().length > 0,
	);
	setNavbarPanelOpen(panel, false);
	control?.focus();
	event.preventDefault();
}
