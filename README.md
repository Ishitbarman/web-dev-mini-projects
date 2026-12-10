# 🧩 Web Dev Mini Projects

Small browser projects built with plain **HTML, CSS and JavaScript** while learning web development (Apna College course). No frameworks and no build step: open any `index.html` in a browser.

| Project | What it does | Concepts practised |
|---|---|---|
| [🎮 Simon Says Game](./Simon%20Says%20Game) | Memory game: repeat a growing sequence of flashing colours | DOM events, arrays, `setTimeout`, game state |
| [✅ Todo App](./Todo%20App) | Add and delete tasks | Creating and removing elements, event delegation |
| [🔢 Guessing Game](./Guessing%20Game) | Guess a random number with "too big / too small" hints | Loops, `prompt`, input validation |
| [🎨 Random Color Generator](./Random%20Color%20Generator) | Generate a random colour and see its RGB value | `Math.random`, template literals, inline styles |

## 🎮 Simon Says Game

Press any key to start. Each level flashes one more colour; click the colours back in the same order. One wrong click ends the game and shows how many levels you completed.

## ✅ Todo App

Type a task and press **Enter** or click **Add Task**. Click **Delete** to remove a task. Empty tasks are ignored.

## 🔢 Guessing Game

Choose a maximum number, then guess the secret number. Each prompt tells you whether your last guess was too big or too small. Type `quit` or press **Cancel** to give up; the result is shown on the page, with a **Play again** button.

## 🎨 Random Color Generator

Click **Generate Color** to fill the box with a random colour. The heading shows its value, for example `rgb(120,45,200)`. Each channel ranges over the full 0–255.

## Run Them

```bash
git clone https://github.com/Ishitbarman/web-dev-mini-projects.git
```

Open any project's HTML file in your browser (`Simon Says Game/index.html`, `Todo App/todo.html`, `Guessing Game/index.html` or `Random Color Generator/index.html`). VS Code's Live Server extension also works.

## Tech

HTML5 · CSS3 · Vanilla JavaScript (ES6)
