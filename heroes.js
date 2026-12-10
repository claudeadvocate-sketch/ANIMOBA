// THE ANIMOBA hero data. Add new heroes to the H list below.
const S=["Jujutsu Kaisen","Attack on Titan","One Piece","Fullmetal Alchemist: Brotherhood","Bleach","Fairy Tail","Naruto","Demon Slayer","My Hero Academia","Hunter x Hunter","Frieren: Beyond Journey’s End"];
const R={F:["Fighter","--F"],A:["Assassin","--A"],M:["Mage","--M"],T:["Tank","--T"],S:["Support","--S"],K:["Marksman","--K"]};
const H=[{n:"Satoru Gojo",x:"images/satoru-gojo/art.webp",c:"images/satoru-gojo/card.webp",s:0,r:["M"],title:"The Strongest Sorcerer",spec:"Control, Burst",lane:["Mid","Roam"],d:4,
ov:"A cocky prodigy who bends space itself, Gojo wins fights by deciding where everyone stands. He pulls enemies in, blasts them apart, and traps whoever is left in his domain. Mastering the Blue-Red combo is what separates a good Gojo from an unbeatable one.",
q:"Relax. I've already won. You're just catching up.",p:"images/satoru-gojo/portrait.webp",
skills:[
{slot:"Passive",name:"Infinity",i:"images/satoru-gojo/skill-1.webp",meta:[["Trigger","Taking damage from an enemy champion"],["Cooldown","12s"]],d:"The first hit is absorbed (up to 250 damage +15% AP). The attacker is slowed 30% for 1.5s as space stretches between them."},
{slot:"Ability 1",name:"Lapse: Blue",i:"images/satoru-gojo/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","8s"],["Damage type","Magic"]],d:"Launches a sphere to a target location (range 800) that hovers for 1.25s, then implodes. Enemies within 300 units are pulled to the center and take 90 (+60% AP) magic damage."},
{slot:"Ability 2",name:"Reversal: Red",i:"images/satoru-gojo/skill-3.webp",meta:[["Type","Skillshot"],["Cooldown","10s"],["Damage type","Magic"]],d:"Fires a repulsion bolt that knocks back the first enemy hit and deals 100 (+65% AP) magic damage. If it passes through Blue's sphere, the two fuse into Hollow Purple: a piercing beam dealing 260 (+110% AP) magic damage to all enemies in a line. Red then goes on a 14s cooldown."},
{slot:"Ability 3",name:"Six Eyes: Flicker",i:"images/satoru-gojo/skill-4.webp",meta:[["Type","Dash"],["Cooldown","13s"],["Damage type","None"]],d:"Blinks 450 units, passing through units. On arrival, nearby enemies are revealed for 2s, and his next ability cast within 4s has 20% reduced cooldown."},
{slot:"Ultimate",name:"Domain Expansion: Unlimited Void",i:"images/satoru-gojo/skill-5.webp",meta:[["Type","Area"],["Cooldown","110s"],["Damage type","Magic"]],d:"Expands a 700-radius domain for 3s. Enemy champions inside are stunned for 2.5s and take 60 (+25% AP) magic damage every 0.5s. Gojo moves and casts freely inside."}
]},
{n:"Levi Ackerman",x:"images/levi-ackerman/art.webp",c:"images/levi-ackerman/card.webp",s:1,r:["A"],title:"Humanity's Strongest Soldier",spec:"Mobility, Burst",lane:["Jungle"],d:5,
ov:"A ruthless, cleanliness-obsessed ace who treats the jungle like a rooftop. He zips between targets, shreds squishy carries, and is gone before anyone reacts. Every grapple has to count, since his gas runs on his cooldowns.",
q:"Clean cuts. Clean kills. Try not to make a mess of it.",p:"images/levi-ackerman/portrait.webp",
skills:[
{slot:"Passive",name:"ODM Momentum",i:"images/levi-ackerman/skill-1.webp",meta:[["Trigger","Using a movement ability"],["Cooldown","None (stacks last 4s)"]],d:"Each use grants a stack (max 3): +8% movement speed and +10% attack speed per stack. At 3 stacks, his next basic attack deals 40 (+40% bonus AD) bonus physical damage and consumes all stacks."},
{slot:"Ability 1",name:"Grapple Anchor",i:"images/levi-ackerman/skill-2.webp",meta:[["Type","Dash"],["Cooldown","9s"],["Damage type","Physical"]],d:"Fires a hook (range 650) at an enemy, minion, jungle monster, or terrain, and zips to it. Enemies along the path take 60 (+50% bonus AD) physical damage. Hooking a champion makes his next ability against them within 3s deal 15% more damage."},
{slot:"Ability 2",name:"Spinning Slash",i:"images/levi-ackerman/skill-3.webp",meta:[["Type","Area"],["Cooldown","7s"],["Damage type","Physical"]],d:"Whirls through nearby enemies for 90 (+80% bonus AD) physical damage and a 30% slow for 1.5s. Cast right after Grapple Anchor, it becomes an airborne Tornado Slash with 40% larger radius."},
{slot:"Ability 3",name:"Ackerman Reflex",i:"images/levi-ackerman/skill-4.webp",meta:[["Type","Evade"],["Cooldown","16s"],["Damage type","None"]],d:"Becomes untargetable for 0.6s while dodging 300 units. If an enemy attack or ability would have hit him, Grapple Anchor's cooldown is reduced by 50% and he gains a Momentum stack."},
{slot:"Ultimate",name:"Titan-Killer Combination",i:"images/levi-ackerman/skill-5.webp",meta:[["Type","Targeted Dash"],["Cooldown","90s"],["Damage type","Physical"]],d:"Targets an enemy champion within 700 range. Levi becomes untargetable and lands 5 chained slashes over 2s, each dealing 80 (+45% bonus AD) physical damage, with each hit boosting the next by 10%. The final slash adds 15% of the target's missing health. A kill refunds 50% of the cooldown."}
]},
{n:"Roronoa Zoro",x:"images/roronoa-zoro/art.webp",c:"images/roronoa-zoro/card.webp",s:2,r:["F"],title:"Pirate Hunter",spec:"Duelist, Sustain",lane:["Top","Jungle"],d:3,
ov:"A relentless three-sword duelist who never backs down from a 1v1. Zoro snowballs through trades and refuses to die when it matters. He may take the scenic route to lane, but once he arrives, nobody leaves.",
q:"Wrong lane? No. The enemy just keeps showing up where I'm standing.",p:"images/roronoa-zoro/portrait.webp",
skills:[
{slot:"Passive",name:"Unfazed",i:"images/roronoa-zoro/skill-1.webp",meta:[["Trigger","First time dropping below 30% max HP"],["Cooldown","120s"]],d:"For 3s, Zoro takes 30% reduced damage, ignores slows, and heals 8% of his max HP over the duration."},
{slot:"Ability 1",name:"Oni Giri",i:"images/roronoa-zoro/skill-2.webp",meta:[["Type","Dash"],["Cooldown","8s"],["Damage type","Physical"]],d:"Crosses his three swords and dashes 400 units through enemies, dealing 80 (+70% bonus AD) physical damage to everything in his path."},
{slot:"Ability 2",name:"Tatsu Maki",i:"images/roronoa-zoro/skill-3.webp",meta:[["Type","Skillshot"],["Cooldown","11s"],["Damage type","Physical"]],d:"Spins his blades into a traveling whirlwind (range 700) that knocks enemies airborne for 0.75s and deals 100 (+60% bonus AD) physical damage."},
{slot:"Ability 3",name:"Santoryu Stance",i:"images/roronoa-zoro/skill-4.webp",meta:[["Type","Self-buff"],["Cooldown","15s"],["Damage type","None"]],d:"For 5s, he grips the third blade in his teeth: +20 armor and magic resist, 15% physical vamp, and his basic attacks hit in a short arc."},
{slot:"Ultimate",name:"Asura: Ichibugin",i:"images/roronoa-zoro/skill-5.webp",meta:[["Type","Transformation"],["Cooldown","100s"],["Damage type","Physical"]],d:"For 6s, a demonic aura grants +30% attack speed, +20% movement speed, and 40% reduced ability cooldowns. His basic attacks slash in a cone. When Asura ends, he unleashes Ichibugin: a massive slash dealing 200 (+120% bonus AD) physical damage to all enemies in front of him."}
]},
{n:"Riza Hawkeye",x:"images/riza-hawkeye/art.webp",c:"images/riza-hawkeye/card.webp",s:3,r:["K"],title:"The Hawk's Eye",spec:"Precision, Poke",lane:["Bot"],d:3,
ov:"A calm, deadly sniper whose bullets land exactly where she intends. She rewards patience and positioning, punishing anyone who steps into her sightline. Standing still is her superpower, as long as the team can protect her while she does it.",
q:"Hold still. It'll be over before you hear it.",p:"images/riza-hawkeye/portrait.webp",
skills:[
{slot:"Passive",name:"Steady Aim",i:"images/riza-hawkeye/skill-1.webp",meta:[["Trigger","Standing still for 1.5s"],["Cooldown","6s"]],d:"Her next basic attack gains +150 range and deals 40% bonus damage."},
{slot:"Ability 1",name:"Warning Shot",i:"images/riza-hawkeye/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","7s"],["Damage type","Physical"]],d:"Fires a bullet in a line. The first enemy hit takes 70 (+90% AD) physical damage and is slowed 30% for 1.5s."},
{slot:"Ability 2",name:"Tactical Roll",i:"images/riza-hawkeye/skill-3.webp",meta:[["Type","Dash"],["Cooldown","11s"],["Damage type","None"]],d:"Rolls 350 units in a chosen direction and reloads, granting +40% attack speed for her next 3 basic attacks."},
{slot:"Ability 3",name:"Spotter's Mark",i:"images/riza-hawkeye/skill-4.webp",meta:[["Type","Targeted"],["Cooldown","14s"],["Damage type","Physical"]],d:"Marks an enemy champion in sight for 5s, revealing them to her team. Her attacks against the marked target deal bonus physical damage equal to 5% of their max HP."},
{slot:"Ultimate",name:"Eagle-Eye Verdict",i:"images/riza-hawkeye/skill-5.webp",meta:[["Type","Skillshot"],["Cooldown","100s"],["Damage type","Physical"]],d:"Sets up her rifle and channels for 1.5s (immobile) while a targeting line is revealed. She then fires a map-spanning round (3000 range). The first enemy champion hit takes 250 (+130% AD) physical damage plus 20% of their missing health, is stunned for 0.75s, and is revealed for 3s."}
]},
{n:"Orihime Inoue",x:"images/orihime-inoue/art.webp",c:"images/orihime-inoue/card.webp",s:4,r:["S"],title:"Heart of the Six Flowers",spec:"Heal, Shield",lane:["Roam","Bot"],d:2,
ov:"Orihime fights with kindness and an unshakable belief that nobody on her team should fall. Her fairies mend wounds and rewrite near-defeats, while Tsubaki reminds enemies she can bite back. Her kit turns bad trades into good ones.",
q:"Nobody's falling today. Not on my watch!",p:"images/orihime-inoue/portrait.webp",
skills:[
{slot:"Passive",name:"Hairpin Fairies",i:"images/orihime-inoue/skill-1.webp",meta:[["Trigger","Ally within 700 units drops below 40% HP"],["Cooldown","20s per ally"]],d:"A fairy heals that ally for 40 (+15% AP) over 2s."},
{slot:"Ability 1",name:"Tsubaki Strike",i:"images/orihime-inoue/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","8s"],["Damage type","Magic"]],d:"Tsubaki fires a bolt (range 750) dealing 80 (+60% AP) magic damage and slowing enemies 20% for 1s. If it passes through an ally instead, they gain 15% movement speed for 1.5s."},
{slot:"Ability 2",name:"Santen Kesshun",i:"images/orihime-inoue/skill-3.webp",meta:[["Type","Targeted Shield"],["Cooldown","12s"],["Damage type","None"]],d:"Raises a triangular barrier on an ally (or herself) for 2.5s, absorbing 100 (+60% AP) damage."},
{slot:"Ability 3",name:"Soten Kisshun",i:"images/orihime-inoue/skill-4.webp",meta:[["Type","Targeted Heal"],["Cooldown","14s"],["Damage type","None"]],d:"Rejects an ally's recent harm, healing them for 100% of the damage they took in the last 3s (minimum 60 +30% AP, maximum 250 +60% AP)."},
{slot:"Ultimate",name:"Shiten Koshun",i:"images/orihime-inoue/skill-5.webp",meta:[["Type","Area"],["Cooldown","120s"],["Damage type","None"]],d:"Projects a vast golden dome (650 radius) for 3s. Allies inside take 30% reduced damage and heal 250 (+100% AP) over the duration. Enemy projectiles that enter the dome are destroyed."}
]},
{n:"Erza Scarlet",x:"images/erza-scarlet/art.webp",c:"images/erza-scarlet/card.webp",s:5,r:["T","F"],title:"Titania, the Fairy Queen",spec:"Stances, Engage",lane:["Top","Roam"],d:4,
ov:"A disciplined knight who changes armor mid-fight to match whatever the battle demands. In Adamantine she is an unbreakable wall, and in Flame Empress she carves through anyone who gets close. Reading the fight and swapping at the right moment is what makes her a nightmare to lane against.",
q:"Armor on. Anyone who threatens my guild goes through me first.",p:"images/erza-scarlet/portrait.webp",
skills:[
{slot:"Passive",name:"Titania's Poise",i:"images/erza-scarlet/skill-1.webp",meta:[["Trigger","Swapping armor"],["Cooldown","None"]],d:"Each armor swap grants a shield of 100 (+8% bonus HP) for 2s."},
{slot:"Ability 1",name:"Circle Sword",i:"images/erza-scarlet/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","8s"],["Damage type","Physical"]],d:"Fires a fan of 3 floating blades (range 600), each dealing 50 (+25% bonus armor) physical damage. Enemies hit by 2 or more blades are slowed 25% for 1.5s. In Flame Empress, the blades also burn for 20 (+10% bonus armor) magic damage over 2s."},
{slot:"Ability 2",name:"Knight's Charge",i:"images/erza-scarlet/skill-3.webp",meta:[["Type","Dash"],["Cooldown","11s"],["Damage type","Physical / Magic"]],d:"Dashes 450 units. In Adamantine, she bashes the first enemy hit for 70 (+40% bonus armor) physical damage and a 0.75s stun. In Flame Empress, she leaves a burning trail for 2s that deals 60 (+30% bonus armor) magic damage to enemies crossing it."},
{slot:"Ability 3",name:"Requip: Armor Swap",i:"images/erza-scarlet/skill-4.webp",meta:[["Type","Toggle"],["Cooldown","6s"],["Damage type","None"]],d:"Swaps between two armors, each lasting until swapped. Adamantine Armor: +30 armor and magic resist, and 20% tenacity. Flame Empress Armor: +15% damage dealt, and her basic attacks ignite enemies for 20 magic damage over 2s."},
{slot:"Ultimate",name:"Purgatory Armor: Colossal Slam",i:"images/erza-scarlet/skill-5.webp",meta:[["Type","Targeted Area"],["Cooldown","100s"],["Damage type","Physical"]],d:"Erza leaps to a target location (range 700) in massive Purgatory Armor and lands with a giant mace strike. Enemies within 350 units take 120 (+60% bonus armor) physical damage and are knocked airborne for 1s. She then takes 40% reduced damage for 3s."}
]},
{n:"Gaara",x:"images/gaara/art.webp",c:"images/gaara/card.webp",s:6,r:["T","M"],title:"The Sand Guardian",spec:"Shield, Control",lane:["Roam","Mid"],d:3,
ov:"A guardian whose sand moves on his will, shielding his allies and crushing anyone who threatens them. Gaara locks enemies in place so his team can finish the job. The longer a fight drags on, the more his sand armor hardens around him.",
q:"My sand protects what I choose. Choose carefully.",p:"images/gaara/portrait.webp",
skills:[
{slot:"Passive",name:"Sand Armor",i:"images/gaara/skill-1.webp",meta:[["Trigger","Hitting an enemy champion with an ability"],["Cooldown","None (stacks last 5s)"]],d:"Each hit grants a stack (max 4): +6 armor and magic resist per stack. At 4 stacks, Gaara gains a 120 (+6% max HP) shield for 3s and consumes all stacks."},
{slot:"Ability 1",name:"Sand Wave",i:"images/gaara/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","8s"],["Damage type","Magic"]],d:"Sends a surge of sand forward (range 700) that deals 70 (+5% bonus HP) magic damage and slows enemies 30% for 1.5s."},
{slot:"Ability 2",name:"Sand Shield",i:"images/gaara/skill-3.webp",meta:[["Type","Targeted Shield"],["Cooldown","12s"],["Damage type","None"]],d:"Wraps an ally (or himself) in a sand shell for 2.5s, absorbing 100 (+8% max HP) damage. Enemies that attack the shielded target are slowed 20% for 1s."},
{slot:"Ability 3",name:"Sand Coffin",i:"images/gaara/skill-4.webp",meta:[["Type","Area"],["Cooldown","14s"],["Damage type","Magic"]],d:"Targets a location (range 650). After 0.5s, sand seizes enemies within 300 units, rooting them for 1.25s and dealing 60 (+4% max HP) magic damage."},
{slot:"Ultimate",name:"Sand Burial: Desert Funeral",i:"images/gaara/skill-5.webp",meta:[["Type","Targeted"],["Cooldown","110s"],["Damage type","Magic"]],d:"Engulfs an enemy champion within 700 range, lifting and stunning them for 1.5s, then crushes them for 200 (+10% max HP) magic damage. Other enemies within 400 units of the target are slowed 40% for 2s."}
]},
{n:"Tanjiro Kamado",x:"images/tanjiro-kamado/art.webp",c:"images/tanjiro-kamado/card.webp",s:7,r:["F"],title:"The Kind-Hearted Slayer",spec:"Sustain, Combo",lane:["Jungle","Top"],d:3,
ov:"A kind-hearted swordsman who simply refuses to stay down. Water Breathing keeps him flowing and healthy through the jungle, while Hinokami Kagura turns stubborn determination into raw burst. His nose for blood leads him straight to the weakest enemy.",
q:"Still standing. Still breathing. Still fighting.",p:"images/tanjiro-kamado/portrait.webp",
skills:[
{slot:"Passive",name:"Keen Nose",i:"images/tanjiro-kamado/skill-1.webp",meta:[["Trigger","Enemy champion within 1000 units drops below 40% HP"],["Cooldown","12s"]],d:"The weakened enemy is marked for 4s, revealing their position, and Tanjiro gains 20% movement speed toward them for 2s."},
{slot:"Ability 1",name:"Water Breathing: Surface Slash",i:"images/tanjiro-kamado/skill-2.webp",meta:[["Type","Dash"],["Cooldown","8s"],["Damage type","Physical"]],d:"Dashes 400 units in a flowing slash, dealing 70 (+70% bonus AD) physical damage. Recast within 2s to dash another 300 units and hit again for 50 (+50% bonus AD) physical damage."},
{slot:"Ability 2",name:"Water Wheel",i:"images/tanjiro-kamado/skill-3.webp",meta:[["Type","Area"],["Cooldown","9s"],["Damage type","Physical"]],d:"Spins in a wide vertical arc around him, dealing 90 (+80% bonus AD) physical damage and slowing enemies 30% for 1.5s. Heals him for 5% of his missing HP per champion hit (max 15%)."},
{slot:"Ability 3",name:"Total Concentration Breathing",i:"images/tanjiro-kamado/skill-4.webp",meta:[["Type","Self-buff"],["Cooldown","15s"],["Damage type","None"]],d:"For 4s, he steadies his breathing: +20% attack speed, +25% tenacity, and heals 100 (+50% bonus AD) over the duration."},
{slot:"Ultimate",name:"Hinokami Kagura: Sun Halo Dragon Dance",i:"images/tanjiro-kamado/skill-5.webp",meta:[["Type","Transformation"],["Cooldown","100s"],["Damage type","Physical"]],d:"For 6s, his blade ignites. His abilities deal 40 (+30% bonus AD) bonus magic damage, he heals for 12% of damage dealt, and every 2s a Sun Halo bursts around him for 80 (+50% bonus AD) physical damage."}
]},
{n:"All Might",x:"images/all-might/art.webp",c:"images/all-might/card.webp",s:8,r:["F"],title:"The Symbol of Peace",spec:"Burst, Knockback",lane:["Top"],d:2,
ov:"The world's greatest hero holds the lane like a wall that hits back. He grows stronger with every blow he takes and ends fights with a single earth-shaking barrage. Just remember that even the Symbol of Peace gets winded.",
q:"Stand behind me. This lane is already safe.",p:"images/all-might/portrait.webp",
skills:[
{slot:"Passive",name:"Plus Ultra",i:"images/all-might/skill-1.webp",meta:[["Trigger","Taking damage from an enemy champion (once per 0.5s)"],["Cooldown","None (stacks last 5s)"]],d:"Each hit taken grants a stack (max 5): +3% damage reduction and +4% bonus AD per stack. At 5 stacks, his next ability is empowered and deals 30% bonus damage."},
{slot:"Ability 1",name:"Texas Smash",i:"images/all-might/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","9s"],["Damage type","Physical"]],d:"Punches the air into a shockwave (range 650) that deals 90 (+80% bonus AD) physical damage to all enemies hit and knocks them back 250 units."},
{slot:"Ability 2",name:"Carolina Smash",i:"images/all-might/skill-3.webp",meta:[["Type","Dash"],["Cooldown","11s"],["Damage type","Physical"]],d:"Dashes 450 units with a flying kick, hitting the first champion in his path for 80 (+70% bonus AD) physical damage and slowing them 25% for 1.5s."},
{slot:"Ability 3",name:"Muscle Form",i:"images/all-might/skill-4.webp",meta:[["Type","Self-buff"],["Cooldown","16s"],["Damage type","None"]],d:"For 4s, he inflates to full muscle form: +35 armor and magic resist, +30% tenacity, and his basic attacks deal 20% bonus damage."},
{slot:"Ultimate",name:"United States of Smash",i:"images/all-might/skill-5.webp",meta:[["Type","Area"],["Cooldown","110s"],["Damage type","Physical"]],d:"Winds up for 0.75s, then unleashes a barrage of punches in a wide cone (range 750). Enemies hit take 300 (+150% bonus AD) physical damage and are knocked back 400 units. Afterward he is winded, losing 20% movement speed for 2s."}
]},
{n:"Killua Zoldyck",x:"images/killua-zoldyck/art.webp",c:"images/killua-zoldyck/card.webp",s:9,r:["A"],title:"The Lightning Assassin",spec:"Speed, Stun",lane:["Jungle","Mid"],d:4,
ov:"A prodigy raised as a killer who has chosen a different path. He strikes with lightning in an instant and is gone before the shock fades. Chaining Static stacks into back-to-back stuns is what makes him lethal in skilled hands.",
q:"Blink and you'll miss me. Actually, you probably already did.",p:"images/killua-zoldyck/portrait.webp",
skills:[
{slot:"Passive",name:"Static Charge",i:"images/killua-zoldyck/skill-1.webp",meta:[["Trigger","Hitting an enemy champion with an ability or attack"],["Cooldown","None (stacks last 4s)"]],d:"Each hit applies a Static stack to the target (max 3). At 3 stacks, the target is shocked for 60 (+30% bonus AD) magic damage and stunned for 0.5s, consuming all stacks."},
{slot:"Ability 1",name:"Thunderbolt",i:"images/killua-zoldyck/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","8s"],["Damage type","Magic"]],d:"Hurls a lightning bolt (range 650) that deals 80 (+60% bonus AD) magic damage to the first enemy hit and applies 2 Static stacks."},
{slot:"Ability 2",name:"Godspeed",i:"images/killua-zoldyck/skill-3.webp",meta:[["Type","Dash"],["Cooldown","11s"],["Damage type","Magic"]],d:"Becomes lightning and dashes 500 units through enemies, dealing 70 (+50% bonus AD) magic damage. Hitting a champion refunds 3s of this cooldown."},
{slot:"Ability 3",name:"Silent Step",i:"images/killua-zoldyck/skill-4.webp",meta:[["Type","Stealth"],["Cooldown","16s"],["Damage type","Physical"]],d:"Camouflages for 2s with +20% movement speed. His first basic attack from stealth ends it and deals 40 (+40% bonus AD) bonus physical damage."},
{slot:"Ultimate",name:"Godspeed: Full Output",i:"images/killua-zoldyck/skill-5.webp",meta:[["Type","Transformation"],["Cooldown","100s"],["Damage type","Magic"]],d:"For 5s, he lights up with lightning: +35% movement speed, +30% attack speed, and ignores unit collision. His basic attacks chain to up to 2 nearby enemies for 50% damage, applying Static to each."}
]},
{n:"Frieren",x:"images/frieren/art.webp",c:"images/frieren/card.webp",s:10,r:["M"],title:"The Thousand-Year Mage",spec:"Poke, Mobility",lane:["Mid","Bot"],d:3,
ov:"A calm elf mage who has lived a thousand years and keeps most of her power hidden. She out-patiences opponents, striking from range with precise spells and revealing her true strength only when it counts. Waiting for the perfect moment is her greatest weapon.",
q:"Take your time. I have plenty of it.",p:"images/frieren/portrait.webp",
skills:[
{slot:"Passive",name:"Mana Suppression",i:"images/frieren/skill-1.webp",meta:[["Trigger","Going 4s without dealing damage"],["Cooldown","None (until consumed)"]],d:"Her mana is hidden away. Her next ability deals 25% bonus damage and ignores 15% of the target's magic resist."},
{slot:"Ability 1",name:"Zoltraak",i:"images/frieren/skill-2.webp",meta:[["Type","Skillshot"],["Cooldown","7s"],["Damage type","Magic"]],d:"Fires a piercing beam of concentrated mana (range 900) that deals 100 (+70% AP) magic damage to all enemies in a line."},
{slot:"Ability 2",name:"Judradjim",i:"images/frieren/skill-3.webp",meta:[["Type","Targeted"],["Cooldown","9s"],["Damage type","Magic"]],d:"Calls down lightning on an enemy champion within 700 range, dealing 90 (+60% AP) magic damage. The bolt then arcs to up to 2 nearby enemies for 50% damage."},
{slot:"Ability 3",name:"Flight Magic",i:"images/frieren/skill-4.webp",meta:[["Type","Dash"],["Cooldown","14s"],["Damage type","None"]],d:"Takes to the air and flies 450 units, passing over terrain. On arrival, she raises a barrier that absorbs 80 (+40% AP) damage for 1.5s."},
{slot:"Ultimate",name:"Full Mana Release: Century Barrage",i:"images/frieren/skill-5.webp",meta:[["Type","Area"],["Cooldown","110s"],["Damage type","Magic"]],d:"After a 0.75s cast, she releases her full mana, raining Zoltraak across a 600-radius area for 2s. Enemies inside take 50 (+30% AP) magic damage every 0.5s and are slowed 40%. Frieren can keep moving at half speed while it rains."}
]}
];

// Extra hero data (stats, skill ranks, signature item). Add one entry per hero, keyed by hero name.
const UP={
"Satoru Gojo":{dm:4,to:2,pri:"Magic",rng:"Ranged",res:"Mana",fl:0,
 s:[1150,100,650,90,52,6,.65,.02,6,.7,3,.3,305,1.4,550],
 k:[[8,80,800,300],[10,70,0,0],[13,50,450,0],[110,200,0,700]],
 it:["Blindfold of the Six Eyes","Accessory","Gojo only. Infinity’s cooldown is 3 s shorter, and Flicker’s reveal lasts 1 s longer.",14000]},
"Levi Ackerman":{dm:5,to:2,pri:"Physical",rng:"Melee",res:"Gas",fl:1,
 s:[1300,112,250,0,68,9.6,.95,.036,8,.9,1.6,.24,325,1.8,250],
 k:[[9,30,650,0],[7,25,0,0],[16,40,0,0],[90,80,700,0]],
 it:["Ultrahard Steel Blades","Blade","Levi only. Momentum stacks last 2 s longer, and the three-stack basic attack also refunds 1 s of Grapple Anchor’s cooldown.",13500]},
"Roronoa Zoro":{dm:4,to:4,pri:"Physical",rng:"Melee",res:"Stamina",fl:1,
 s:[1500,135,300,5,66,10.5,.85,.03,10,1,1.8,.27,310,1.5,250],
 k:[[8,40,400,0],[11,50,700,0],[15,30,0,0],[100,100,0,0]],
 it:["Wado Ichimonji","Meito Blade","Zoro only. Santoryu Stance lasts 2 s longer, and Unfazed triggers below 40% max HP instead of 30%.",15000]},
"Riza Hawkeye":{dm:5,to:1,pri:"Physical",rng:"Ranged",res:"Focus",fl:1,
 s:[1150,98,100,0,60,8.8,.8,.04,6,.7,1.5,.22,305,1.4,650],
 k:[[7,15,0,0],[11,20,350,0],[14,25,0,0],[100,60,3000,0]],
 it:["Hawk’s Eye Rifle","Firearm","Riza only. Eagle-Eye Verdict’s channel is 0.5 s shorter, and Steady Aim also grants +10% armor penetration.",14500]},
"Orihime Inoue":{dm:2,to:2,pri:"Magic",rng:"Ranged",res:"Mana",fl:0,
 s:[1200,104,700,95,48,5,.65,.02,7,.8,2.4,.3,305,1.4,550],
 k:[[8,60,750,0],[12,70,0,0],[14,80,0,0],[120,220,0,650]],
 it:["Six Flowers Hairpins","Accessory","Orihime only. Hairpin Fairies’ per-ally cooldown is 5 s shorter, and Santen Kesshun lasts 0.5 s longer.",12500]},
"Erza Scarlet":{dm:3,to:5,pri:"Hybrid",rng:"Melee",res:"Mana",fl:0,
 s:[1600,145,400,50,62,8.5,.75,.025,14,1.4,2.8,.4,310,1.2,250],
 k:[[8,60,600,0],[11,70,450,0],[6,40,0,0],[100,200,700,350]],
 it:["Heart Kreuz Armor","Armor","Erza only. Titania’s Poise shields are 50% stronger, and Requip: Armor Swap has a 1 s shorter cooldown.",14500]},
"Gaara":{dm:2,to:4,pri:"Magic",rng:"Ranged",res:"Sand",fl:1,
 s:[1550,140,300,0,55,6.5,.7,.02,12,1.3,2.6,.36,305,1.2,450],
 k:[[8,30,700,0],[12,40,0,0],[14,50,650,300],[110,100,700,400]],
 it:["Sand Gourd","Accessory","Gaara only. Sand Armor stacks last 3 s longer, and the shield at 4 stacks is 40% larger.",13000]},
"Tanjiro Kamado":{dm:3,to:3,pri:"Physical",rng:"Melee",res:"Breath",fl:1,
 s:[1450,128,200,0,64,9.8,.88,.03,9,1,1.8,.26,315,1.6,250],
 k:[[8,25,400,0],[9,30,0,0],[15,40,0,0],[100,80,0,0]],
 it:["Nichirin Blade","Blade","Tanjiro only. Hinokami Kagura lasts 1.5 s longer, and the Sun Halo bursts every 1.5 s instead of every 2 s.",14000]},
"All Might":{dm:4,to:4,pri:"Physical",rng:"Melee",res:"Power",fl:1,
 s:[1550,138,250,0,66,10.2,.78,.028,11,1.1,1.9,.27,310,1.5,250],
 k:[[9,35,650,0],[11,30,450,0],[16,45,0,0],[110,100,750,0]],
 it:["Golden Age Costume","Costume","All Might only. Plus Ultra stacks last 2 s longer, and the winded slow after United States of Smash is halved.",15000]},
"Killua Zoldyck":{dm:4,to:2,pri:"Hybrid",rng:"Melee",res:"Aura",fl:1,
 s:[1250,108,250,0,66,9.2,1,.038,7,.8,1.5,.22,330,1.8,250],
 k:[[8,25,650,0],[11,35,500,0],[16,30,0,0],[100,70,0,0]],
 it:["Killua’s Yo-Yos","Weapon","Killua only. Godspeed refunds 4 s instead of 3 s on a champion hit, and Static stacks last 2 s longer.",13000]},
"Frieren":{dm:5,to:2,pri:"Magic",rng:"Ranged",res:"Mana",fl:0,
 s:[1080,92,760,105,46,4.5,0.62,0.018,5,0.6,3.6,0.32,310,1.3,600],
 k:[[7,70,900,0],[9,65,700,0],[14,55,450,0],[110,260,0,600]],
 it:["Frieren’s Staff","Staff","Frieren only. Mana Suppression needs only 3 s without dealing damage, and Century Barrage lasts 0.5 s longer.",14500]}
};
