# Miner Villager — Minecraft Bedrock Behavior Pack

Miner Villager is a Minecraft Bedrock Edition behavior pack add-on that adds a custom mob, `enderdev:miner_villager`, which automatically gathers materials that require a pickaxe. The miner villager spawns naturally in mountain biomes, holds an iron pickaxe and a torch, takes no fall damage, and every 5 seconds mines up to 3 pickaxe-required blocks near itself — stone, deepslate, andesite, granite, diorite, cobblestone, coal ore, iron ore, copper ore, gold ore, lapis ore, redstone ore, diamond ore and emerald ore (including their deepslate variants). Interact with the villager to receive everything it has gathered.

## Install

1. Open the packed `.mcaddon` file on a device with Minecraft Bedrock Edition. Minecraft will import the behavior pack automatically.
2. Create or edit a world and enable the "Miner Villager" behavior pack under Add-Ons.
3. Enable cheats/experiments if prompted — the pack needs cheats because it uses the `setblock ... destroy` command to break blocks.
4. Start the world. Miner villagers will spawn naturally in mountain biomes, or you can summon one manually with `/summon enderdev:miner_villager`.

## Use

1. Find a miner villager in a mountain biome (or summon one as described above). It spawns holding an iron pickaxe in its main hand and a torch in its off hand.
2. Let it roam near stone and ores. Every 5 seconds it mines up to 3 gatherable blocks within a small radius (2 blocks horizontally, 1 block below) around itself and stores the resulting items internally.
3. Right-click / interact with the miner villager at any time. It hands over everything it has gathered — for example "3x cobblestone, 1x raw_iron" — directly into your inventory, and a chat message confirms the delivery.
4. If nothing has been gathered yet, it tells you so. If your inventory is full, it warns you about leftover items.
5. You can also name the villager, and if you kill it, it drops an iron pickaxe plus a small randomized loot bundle (cobblestone, raw iron or coal) based on its loot table.

Notes:
- Cheats must be enabled in the world for the mining logic to work.
- Gathered items are stored per world session and are not saved after a world reload — collect them before leaving.
- No resource pack is included: the mob uses the default villager model and texture.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/bd7b0a61-996b-459c-8262-d078e5f06d59?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=bd7b0a61-996b-459c-8262-d078e5f06d59
