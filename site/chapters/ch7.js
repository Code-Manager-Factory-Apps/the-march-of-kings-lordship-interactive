export const ch7 = {
  id: 'ch7',
  number: 7,
  roman: 'VII',
  title: 'The Siege of Highbarrow',
  subtitle: 'The first snow comes with Iron Vale banners beneath it.',
  blocks: [
    'The ravens arrive before dawn, black flecks against a sky the color of old pewter. Their messages are brief because the riders who carry them have spent their breath on the road: Malrik has crossed the Ashen Pass. Red-Tusk Freebooters ride ahead of his wagons, burning the farmsteads that might otherwise feed you. By noon, the first smoke lifts from the western valley. By dusk, the duke’s standards have closed around Highbarrow Keep.',
    'You climb the wall walk with Ser Garrick Vance while the bells call every able hand indoors. Below, the Greyford river is a dark, moving seam, and the bridges are already under Iron Vale bowshot. The Ashen Pass lies behind Malrik; the river and its ice lie before you. Highbarrow stands between them, its stone old enough to have outlasted three dynasties and its mortar young enough to remember your father’s repairs. Where you spent coin on the walls, fresh timber braces the parapets and new lime seals the cracks. Elsewhere, men wedge doors shut with furniture and pray the old stone holds.',
    'Steward Oswin has counted the grain twice. If you bought the winter stores, the lower vaults are full of barley, smoked peas, and salt meat, carefully divided against damp and rats. If you did not, the count is a thin column in his ledger, and every loaf will have to be watched. He has ordered the ovens to bake smaller rounds. “A hungry guard is still a guard,” he tells you, “until someone offers him a warmer hearth.”',
    'That someone may be Master Kell. The spy’s name, once only a whisper passed through locked rooms, is now a fact your captains can act upon if you exposed him. Garrick has searched the gatehouse and changed the night signals. If Kell remains hidden, the siege makes every routine suspect: a missing key, a late lantern, a sentry who cannot meet your eye. You do not know whether he has sent a message to Malrik. You know only that the duke has placed ladders opposite the weakest stretch of wall.',
    'Your muster has brought its answer. Some banners fill the courtyard: Corvus’s marsh men, Maren’s hill riders, perhaps the archers lent through Thorneholt. Some arrive late, some with too few spears, and some do not arrive at all. The pikes you hired, if they came, drill in a neat hedge of iron under Captain Varga’s cold stare. If you refused their price, your own levy must learn to hold a pike line from Garrick’s battered manuals. Men look toward you when thunder rolls over the valley, as if a Warden might order the weather to wait.',
    'Malrik sends a parley beneath a white cloth. He offers to spare the town if you open the gates, swear service, and surrender the claim your father kept alive. Behind his herald, the Red-Tusks drag a captured miller forward to demonstrate what refusal costs. You can answer with stone and patience, or gamble on the duke’s impatience. Either road asks a price from people who have already paid too much.'
  ],
  prompt: 'How will you meet the siege, and what future will you name aloud?',
  choices: [
    {
      id: 'hold_the_walls',
      label: 'Hold Highbarrow and reject Malrik’s terms',
      detail: 'Keep the march’s claim alive through the winter, whatever the cost.',
      effects: { army: -12, renown: 8, vassals: 3 },
      setFlags: { siegeStrategy: 'hold', crownClaim: true },
      outcomeText: 'You send the herald back beneath the white cloth and order every gate barred. The answer travels farther than the duke’s offer.',
      next: 'ch8'
    },
    {
      id: 'parley_for_lives',
      label: 'Parley for the people trapped beyond the walls',
      detail: 'Trade the contest for the crown for a chance to end the killing.',
      effects: { vassals: -4, renown: -2, army: -8 },
      setFlags: { siegeStrategy: 'parley', crownClaim: false },
      outcomeText: 'You accept a guarded meeting at the river ford. The terms may save lives, but they will leave the old claim in the snow.',
      next: 'ch8'
    },
    {
      id: 'sortie_at_dawn',
      label: 'Strike the siege camp before dawn',
      detail: 'Use surprise to break the ring and make the duke pay for every mile.',
      effects: { army: -24, renown: 12, vassals: -3 },
      setFlags: { siegeStrategy: 'sally', crownClaim: true, malrikWeakened: true },
      outcomeText: 'You lead a sortie through the postern as sleet blinds the watch. The attack buys space and a story; it does not buy back the dead.',
      next: 'ch8'
    }
  ]
};

export default ch7;
