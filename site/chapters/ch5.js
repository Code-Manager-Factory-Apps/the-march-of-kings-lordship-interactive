export const ch5 = {
  id: 'ch5',
  number: 5,
  roman: 'V',
  title: 'Iron and Silver',
  subtitle: 'Mercenaries at the gate, and a shadow in the ledger',
  blocks: [
    'By the turn of the frost moon, the Greyford runs dark and sluggish beneath Highbarrow Keep. Riders limping down from the Ashen Pass bring the same grim word: Duke Malrik of the Iron Vale has called in his siegewrights, and Red-Tusk Freebooters are already burning sheepfolds along the northern verge.',
    'Before midday, a column of sixty seasoned pikemen and crossbowmen halts below your outer gatehouse. Their captain—a scarred woman in oiled brigandine named Varga—plants a charred ash-wood pike in the frozen mud and asks for an audience. Her company, the Ashen Pikes, has marched down from the borderlands with steel to sell.',
    {
      when: (s) => s.flags.wallsFortified,
      text: 'Up on the curtain wall, masons are still tapping the last wedge-stones into the newly raised battlements. Varga eyes the fresh mortar with a professional nod before stepping into your hall.'
    },
    {
      when: (s) => s.flags.marriage === 'isolde',
      text: 'Lady Isolde sits at your right hand in the solar, her Crestfall retainers standing watch by the hearth. She warns you that Malrik never buys peace when he smells division—only steel buys time.'
    },
    {
      when: (s) => s.flags.marriage === 'eveline',
      text: 'Lady Eveline’s Saltbridge clerks have already spread your ledgers across the oak table. She taps the ink-stained columns with a silver stylus: mercenaries are dear, she notes, yet cheaper than a sacked keep.'
    },
    {
      when: (s) => s.flags.marriage === 'beren',
      text: 'Lord Beren of Thorneholt leans against the arrow-slit, testing a yew bowstring. He knows the Ashen Pikes by reputation: ruthless, punctual, and loyal only so long as the coin-chest stays heavy.'
    },
    'Yet Steward Oswin’s worries do not end at the gate. That evening, Ser Garrick Vance lays a wax-sealed packet upon your map table—dispatches bound for Duke Malrik, seized from a miller’s cart at Greyford. The cipher is unmistakable: Master Kell, a former treasury clerk with friends in every tavern from Highbarrow to Redmire, has been feeding Malrik counts of your grain, your garrison, and your quarrels.',
    'Captain Varga wants an answer before dawn, or the Ashen Pikes will march south to seek another lord’s silver. Meanwhile, Master Kell’s couriers are still slipping through the postern alleys under cover of dusk.'
  ],
  prompt: 'How do you spend your silver and your authority before the pass freezes shut?',
  choices: [
    {
      id: 'hire_pikes',
      label: 'Pay Captain Varga’s price and retain the Ashen Pikes',
      detail: 'Empty the coffers to put sixty hardened veterans on your walls.',
      effects: { treasury: -45, army: 60, renown: 5 },
      setFlags: { pikesHired: true },
      outcomeText: 'Coin-chests are hauled into the courtyard by torchlight. Captain Varga bites a silver piece, pockets the rest, and orders her Ashen Pikes into the lower bailey—though Master Kell’s shadows still linger in the town.',
      next: 'ch6'
    },
    {
      id: 'hunt_kell',
      label: 'Loose Ser Garrick’s men to root out Master Kell’s spy ring',
      detail: 'Fund informants and seal the Greyford crossings, letting Varga march on.',
      effects: { treasury: -15, vassals: 10, renown: 10 },
      setFlags: { spyUncovered: true },
      outcomeText: 'Ser Garrick Vance seals the river gates before midnight. By dawn, Master Kell’s cipher-books and three of his couriers are in irons, earning quiet relief from your bannermen—even as the Ashen Pikes pack their tents and vanish down the southern road.',
      next: 'ch6'
    },
    {
      id: 'vassal_cordon',
      label: 'Call on loyal vassal levies to cordon the keep and bargain Varga down',
      detail: 'Use your houses’ strength to unmask Kell and secure the Ashen Pikes at half-coin.',
      requires: { stat: 'vassals', min: 50 },
      effects: { treasury: -20, army: 45, vassals: 5, renown: 10 },
      setFlags: { pikesHired: true, spyUncovered: true },
      outcomeText: 'Your vassals’ men-at-arms lock down every lane around Highbarrow before sunset, flushing Master Kell’s agents out of the granary cellars. Impressed by a march that answers as one, Captain Varga accepts half-silver now and winter quarters in the keep.',
      next: 'ch6'
    },
    {
      id: 'patrol_pass',
      label: 'Hold your silver and send outriders to harry Red-Tusk scouts',
      detail: 'Keep the treasury intact and rely on Oakhaven’s own horsemen.',
      effects: { treasury: -10, army: 20, vassals: 5 },
      outcomeText: 'You decline Varga’s steep terms and keep the bulk of your silver behind iron doors. Your outriders drive a handful of Red-Tusk scouts back into the pines, yet both the Ashen Pikes and Master Kell slip beyond your reach.',
      next: 'ch6'
    }
  ]
};

export default ch5;
