# Miner Villager (Behavior Pack)

A custom `enderdev:miner_villager` mob for Minecraft Bedrock Edition that
gathers materials that require a pickaxe.

## What it does
- Spawns naturally in mountain biomes (also summonable with
  `/summon enderdev:miner_villager`).
- Spawns holding an iron pickaxe (and a torch).
- Takes no fall damage, so it can work down a mineshaft or mountainside.
- Every 5 seconds it mines up to 3 pickaxe-required blocks near itself
  (stone, deepslate, andesite, granite, diorite, cobblestone, coal, iron,
  copper, gold, lapis, redstone, diamond and emerald ores).
- Right-click / interact with the villager to receive everything it
  gathered so far.

## Files
- `manifest.json` — pack manifest with a data module and a script module
  (`@minecraft/server` 2.9.0, entry `scripts/gather.js`).
- `entities/miner_villager.json` — the entity definition.
- `spawn_rules/miner_villager.json` — natural spawning rules.
- `loot_tables/entities/miner_villager.json` — drops when killed.
- `scripts/gather.js` — the gathering and collection logic.

## Install
Open the packed `.mcaddon` on a device with Minecraft Bedrock Edition and
it will import the behavior pack. Enable it on a world (with
experiments/cheats as prompted) and the miner villager will appear in
mountain biomes.

## Notes
- Uses `runCommand("setblock ... air destroy")`, so cheats must be
  enabled in the world.
- The gathered-items storage is per world session; items are not saved
  after a world reload.
- No resource pack included: the mob uses the default villager model and
  texture, so no custom art is needed.
