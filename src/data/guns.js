// Simple Arsenal's guns, as its in-game guide shows them (the Firearms Workbench): the same order, stats, and recipes.
//   key     names the gun's picture (img/arsenal/gun-<key>.webp) and its clip (tools/build_clips.py)
//   stats   blocks out of 5, in the order of statNames
//   needs   [material, amount], materials as in `materials`

export const statNames = ["Damage per second", "Body damage", "Head damage", "Accuracy", "Recoil control", "Magazine size", "Reload speed", "Draw speed", "Speed while aiming", "Quietness"];

// Each material's name for one and for more, and its icon in img/arsenal/item-<key>.webp
export const materials = {
  wood: ["Polished Wood Plate", "Polished Wood Plates"],
  plastic: ["Plastic Sheet", "Plastic Sheets"],
  aluminum: ["Aluminum Ingot", "Aluminum Ingots"],
  steel: ["Steel Ingot", "Steel Ingots"],
  titanium: ["Titanium Ingot", "Titanium Ingots"],
};

export const guns = [
  { key: "ak47", name: "AK-47", type: "Assault rifle", note: "Steady and easy to control, with a red dot.", stats: [3, 1, 3, 3, 4, 4, 3, 3, 3, 3], needs: [["wood", 3], ["aluminum", 2], ["steel", 3]] },
  { key: "akm", name: "AKM", type: "Assault rifle", note: "Hits harder than the AK-47, but kicks more.", stats: [5, 2, 4, 2, 3, 4, 2, 3, 3, 2], needs: [["plastic", 2], ["steel", 6]] },
  { key: "m4a1", name: "M4A1", type: "Assault rifle", note: "The fastest-firing assault rifle, at 960 RPM.", stats: [3, 1, 2, 2, 3, 4, 2, 3, 3, 2], needs: [["plastic", 4], ["aluminum", 4]] },
  { key: "ar15", name: "AR-15", type: "Marksman rifle", note: "One accurate shot per click, with a red dot.", stats: [4, 3, 5, 4, 3, 3, 1, 3, 3, 2], needs: [["wood", 2], ["aluminum", 3], ["steel", 4]] },
  { key: "hk417", name: "HK417", type: "Marksman rifle", note: "Hard-hitting, with an ACOG scope for longer shots.", stats: [5, 3, 5, 3, 2, 3, 1, 3, 3, 2], needs: [["plastic", 3], ["steel", 3], ["titanium", 3]] },
  { key: "p90", name: "P90", type: "SMG", note: "50 rounds at 1200 RPM. Best up close.", stats: [4, 1, 1, 1, 5, 5, 2, 5, 3, 4], needs: [["plastic", 2], ["aluminum", 6]] },
  { key: "ump45", name: "UMP-45", type: "SMG", note: "Slower than the P90, but every shot hits harder.", stats: [2, 2, 2, 3, 4, 4, 4, 5, 3, 4], needs: [["plastic", 2], ["aluminum", 2], ["steel", 4]] },
  { key: "mk13", name: "MK13", type: "Sniper", note: "The hardest hitter, with two zoom levels on its scope.", stats: [2, 5, 5, 5, 1, 1, 3, 1, 3, 1], needs: [["wood", 3], ["steel", 2], ["titanium", 5]] },
  { key: "awm", name: "AWM", type: "Sniper", note: "Twice the MK13's magazine, for a little less damage.", stats: [2, 4, 5, 4, 1, 2, 2, 1, 3, 1], needs: [["wood", 1], ["aluminum", 12], ["titanium", 2]] },
  { key: "remington870", name: "Remington 870", type: "Shotgun", note: "Eight pellets a shot. Deadly up close.", stats: [1, 4, 5, 1, 2, 2, 1, 3, 3, 3], needs: [["wood", 4], ["steel", 4]] },
  { key: "desert-eagle", name: "Desert Eagle", type: "Pistol", note: "Heavy damage for a pistol, and quick to draw.", stats: [2, 3, 4, 2, 2, 2, 3, 5, 3, 2], needs: [["wood", 1], ["steel", 3], ["titanium", 1]] },
];
