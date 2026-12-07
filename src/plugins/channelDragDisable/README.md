# channelDragDisable

A small Vencord plugin that prevents accidental channel reordering in Discord.

I built it after clicking the wrong monitor several times mid-game and accidentally dragging a channel out of alphabetical order. Annoying!

I looked for a plugin that would block channel dragging, couldn’t find one, and decided to make it myself.

With `channelDragDisable` enabled, text and voice channels can’t be dragged to reorder them, even if you have Administrator permissions. When you want to rearrange things on purpose, just turn the plugin off.


## AI disclosure
I used ChatGPT Codex (GPT‑6.2 Sol, medium reasoning) to trace the drag-and-drop logic in Discord’s minified JavaScript and write the regex replacement at the core of the plugin.
