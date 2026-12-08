import { world, system, ItemStack } from "@minecraft/server";

// Blocks the miner villager can gather, all requiring a pickaxe.
// Key: block id, value: item id given when gathered.
const GATHERABLE = {
    "minecraft:stone": "minecraft:cobblestone",
    "minecraft:cobblestone": "minecraft:cobblestone",
    "minecraft:andesite": "minecraft:andesite",
    "minecraft:diorite": "minecraft:diorite",
    "minecraft:granite": "minecraft:granite",
    "minecraft:deepslate": "minecraft:cobbled_deepslate",
    "minecraft:coal_ore": "minecraft:coal",
    "minecraft:deepslate_coal_ore": "minecraft:coal",
    "minecraft:iron_ore": "minecraft:raw_iron",
    "minecraft:deepslate_iron_ore": "minecraft:raw_iron",
    "minecraft:copper_ore": "minecraft:raw_copper",
    "minecraft:deepslate_copper_ore": "minecraft:raw_copper",
    "minecraft:gold_ore": "minecraft:raw_gold",
    "minecraft:deepslate_gold_ore": "minecraft:raw_gold",
    "minecraft:lapis_ore": "minecraft:lapis_lazuli",
    "minecraft:deepslate_lapis_ore": "minecraft:lapis_lazuli",
    "minecraft:redstone_ore": "minecraft:redstone",
    "minecraft:deepslate_redstone_ore": "minecraft:redstone",
    "minecraft:diamond_ore": "minecraft:diamond",
    "minecraft:deepslate_diamond_ore": "minecraft:diamond",
    "minecraft:emerald_ore": "minecraft:emerald",
    "minecraft:deepslate_emerald_ore": "minecraft:emerald"
};

const SCAN_RADIUS = 2;
const SCAN_INTERVAL_TICKS = 100; // every 5 seconds
const MAX_BLOCKS_PER_CYCLE = 3;

// entity.id -> { itemId: count }
const stored = new Map();

function getStore(id) {
    if (!stored.has(id)) stored.set(id, {});
    return stored.get(id);
}

function tryGather(entity) {
    const loc = entity.location;
    let mined = 0;
    for (let dx = -SCAN_RADIUS; dx <= SCAN_RADIUS && mined < MAX_BLOCKS_PER_CYCLE; dx++) {
        for (let dy = -1; dy <= SCAN_RADIUS && mined < MAX_BLOCKS_PER_CYCLE; dy++) {
            for (let dz = -SCAN_RADIUS; dz <= SCAN_RADIUS && mined < MAX_BLOCKS_PER_CYCLE; dz++) {
                const pos = {
                    x: Math.floor(loc.x) + dx,
                    y: Math.floor(loc.y) + dy,
                    z: Math.floor(loc.z) + dz
                };
                let block;
                try {
                    block = entity.dimension.getBlock(pos);
                } catch {
                    continue;
                }
                if (!block || block.isAir || block.isLiquid) continue;
                const itemId = GATHERABLE[block.typeId];
                if (!itemId) continue;
                try {
                    block.dimension.runCommand(
                        `setblock ${pos.x} ${pos.y} ${pos.z} air destroy`
                    );
                } catch {
                    continue;
                }
                const s = getStore(entity.id);
                s[itemId] = (s[itemId] || 0) + 1;
                mined++;
            }
        }
    }
}

system.runInterval(() => {
    for (const entity of world.getEntities()) {
        if (entity.typeId !== "enderdev:miner_villager") continue;
        tryGather(entity);
    }
}, SCAN_INTERVAL_TICKS);

// Players collect what the miner gathered by interacting with it.
world.afterEvents.playerInteractWithEntity.subscribe((event) => {
    const entity = event.target;
    if (!entity || entity.typeId !== "enderdev:miner_villager") return;
    const s = stored.get(entity.id);
    if (!s || Object.keys(s).length === 0) {
        event.player.sendMessage("The miner villager has not gathered anything yet.");
        return;
    }
    const lines = [];
    for (const [itemId, count] of Object.entries(s)) {
        try {
            const stack = new ItemStack(itemId, count);
            const remainder = event.player.getComponent("minecraft:inventory")
                .container.addItem(stack);
            if (remainder && remainder.amount > 0) {
                event.player.sendMessage(`Your inventory is full, some ${itemId.replace("minecraft:", "")} was left behind.`);
            }
            lines.push(`${count}x ${itemId.replace("minecraft:", "")}`);
        } catch {
            event.player.sendMessage(`Could not deliver ${itemId.replace("minecraft:", "")}.`);
        }
    }
    event.player.sendMessage(`The miner villager hands over: ${lines.join(", ")}`);
    stored.set(entity.id, {});
});

// Cleanup when a miner dies so the map does not grow forever.
world.afterEvents.entityDie.subscribe((event) => {
    if (event.deadEntity && event.deadEntity.typeId === "enderdev:miner_villager") {
        stored.delete(event.deadEntity.id);
    }
});
