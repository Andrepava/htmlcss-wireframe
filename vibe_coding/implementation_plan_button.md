# Implementation Plan: "Contattaci" Button & Modal Dialog (HTML + CSS + Basic JavaScript)

This document explains in simple terms how the **"Contattaci"** button and its **overlay modal dialog** are added to the DevFest 2026 webpage using only plain HTML, native CSS, and basic JavaScript—without modifying any previous versions of the webpage and without introducing frameworks, backends, or message submission.

---

## 1. Folder & File Structure

| File | Action | Purpose |
| :--- | :--- | :--- |
| `webpage/index.html` | **Keep untouched** | Original manual HTML version preserved as-is. |
| `vibe_coding/index-styled.html` | **Keep untouched** | Styled HTML + CSS version preserved as-is. |
| `vibe_coding/style.css` | **Keep untouched** | Original DevFest 2026 stylesheet preserved as-is. |
| `vibe_coding/index-contact.html` | **Created** | Starting from `index-styled.html`, adds the **"Contattaci"** button, the Italian modal dialog HTML, and links to `modal.css` and `contact.js`. |
| `vibe_coding/modal.css` | **Created** | Separate CSS file styling the full-screen dark overlay, centered modal window, form inputs, and buttons while reusing the existing CSS color and font variables from `style.css`. |
| `vibe_coding/contact.js` | **Created** | Short, beginner-friendly JavaScript file that opens and closes the modal dialog when the buttons are clicked. |
| `vibe_coding/implementation_plan_button.md` | **Created** | Final approved implementation plan. |

---

## 2. How the Overlay Modal Works

Opening **in overlay** means the contact window appears directly on top of the current webpage:

1. **No new tab or page jump:** Clicking **"Contattaci"** keeps the user on the exact same webpage without pushing or shifting the page content.
2. **Full-screen dark backdrop (`.modal-overlay`):** Uses `position: fixed; inset: 0;` and a high `z-index` (above the page content and sticky top navigation bar) with a semi-transparent dark background (`rgba(8, 20, 37, 0.8)`). This gently dims the webpage behind the modal while keeping it visible underneath.
3. **Centered dialog window (`.modal-box`):** Sits centered inside the overlay using Flexbox (`align-items: center; justify-content: center;`) and matches the existing dark card design (`--bg-card`, `--border-color`, `--radius-lg`).
4. **Clean return:** Clicking **"Chiudi"** hides both the dialog window and the overlay backdrop, returning immediately to the webpage underneath.

---

## 3. User-Facing Elements (All in Italian)

1. **"Contattaci" Button (`#open-modal-btn`)**
   - Placed in the Hero section's `.hero-actions` button row alongside *"Esplora il programma"* and *"Vedi la checklist"*.
   - Styled with the existing `.btn btn-secondary` pill style and a `mail` Material Symbols icon.

2. **Modal Dialog (`#contact-modal`)**
   - Eyebrow: `CONTATTI`
   - Title: `Contattaci`
   - Short helper text: `Compila i campi qui sotto per lasciarci un messaggio.`
   - Input field for first name: label `Nome` (`<input type="text" id="first-name">`)
   - Input field for surname: label `Cognome` (`<input type="text" id="last-name">`)
   - Textarea for the message: label `Messaggio` (`<textarea id="message" rows="4">`)
   - Close button: `Chiudi` (`<button type="button" id="close-modal-btn" class="btn btn-primary">`)
   - No message submission, email sending, database, or backend is implemented.

---

## 4. Basic JavaScript (`vibe_coding/contact.js`)

To keep the code easy to read and learn from, `contact.js` uses only three basic JavaScript concepts:

1. **Select HTML elements** using `document.getElementById(...)`:
   - `open-modal-btn` (the **"Contattaci"** button)
   - `close-modal-btn` (the **"Chiudi"** button)
   - `contact-modal` (the modal overlay container)
2. **Listen for user clicks** using `.addEventListener("click", ...)`.
3. **Show or hide the modal** by adding or removing a CSS class (`.is-open`):
   - Clicking **"Contattaci"** adds `.is-open` (`display: flex;`), showing the overlay and dialog box.
   - Clicking **"Chiudi"** removes `.is-open` (`display: none;`), hiding the overlay and dialog box.

---

## 5. Verification Checklist

- `webpage/index.html`, `vibe_coding/index-styled.html`, and `vibe_coding/style.css` remain completely unmodified.
- All existing content, layout, and local images are preserved in `vibe_coding/index-contact.html`.
- Clicking **"Contattaci"** opens the modal in overlay on the same webpage.
- The **Nome**, **Cognome**, and **Messaggio** fields all accept text input normally.
- Clicking **"Chiudi"** closes the modal and overlay cleanly.
- No backend, email service, database, external framework, or Git operations are used.
