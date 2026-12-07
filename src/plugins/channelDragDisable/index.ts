/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Devs } from "@utils/constants";
import definePlugin from "@utils/types";

export default definePlugin({
    name: "channelDragDisable",
    description: "Disables dragging channels, even when you have the permission to do so.",
    authors: [Devs.Rivista],
    patches: [{
        find: '"DRAGGABLE_GUILD_CHANNEL";function',
        replacement: [
            {
                match: /(if\(null==(\i)\)return)!0(?=;switch\(\2\.reason\)\{case"no-permission":)/,
                replace: "$1!1"
            }
        ]
    }]
});
