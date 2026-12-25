export const ch2 = {
  id: 'ch2',
  number: 2,
  roman: 'II',
  title: 'The Marsh Baron’s Price',
  subtitle: 'Highbarrow Causeway, Ten Days Later',
  blocks: [
    'Ten days after your father’s burial, the mist rising off the Greyford brings horns from the southern causeway. Baron Corvus of Redmire does not come alone: thirty mud-spattered lances ride behind his reed-and-pike banner, their horses steamed with sweat and their wool cloaks reeking of peat smoke.',
    {
      when: (s) => s.stats.vassals >= 45,
      text: 'Your early overtures have already steadied the river-thanes, and two of Lady Maren’s outriders sit quietly in the gallery—watchers sent from Thorneholt to see how you handle the marsh-lord.'
    },
    {
      when: (s) => s.stats.vassals < 45,
      text: 'The hall feels thin as Corvus’s boots ring on the flagstones. Without strong backing from the lesser houses, every man in the bailey knows the marsh-lord has come to test the strength of your grip.'
    },
    'Corvus drops onto a bench without waiting for your leave and tosses a damp parchment onto the table. “A hard season, Warden,” he says, flashing a crooked grin. “Duke Malrik’s riders visited Redmire three nights ago with Iron Vale silver in their saddlebags. They offered to leave my reed-barges untouched if I keep my spears at home when the snow flies.”',
    'Steward Oswin’s jaw tightens beside you. “Redmire owes thirty spears by ancient compact, my lord, and a third of the bog-iron tribute besides.”',
    '“Old ink dries fast when the dikes are flooding,” Corvus replies smoothly, eyeing your silver chest. “I am no traitor to Oakhaven, but my fen-men cannot march on empty bellies and rotted boots. Forty marks to drain my causeways and shoe my horses, and Redmire’s lances are yours for the winter. Refuse me, and I must look to my own borders.”',
    'Ser Garrick’s hand rests lightly on his sword-hilt, waiting for your nod. Behind the marsh-lord, his captains watch you with half-hooded eyes, weighing whether Highbarrow Keep still commands the march—or begs for it.'
  ],
  prompt: 'How do you answer Baron Corvus of Redmire?',
  choices: [
    {
      id: 'ch2_pay_corvus',
      label: 'Count out forty silver marks and buy Corvus’s full muster',
      detail: 'Pay the marsh-lord’s price to secure thirty fen-lances and keep the southern barges moving.',
      requires: { stat: 'treasury', min: 40 },
      effects: { treasury: -40, army: 30, vassals: 10 },
      setFlags: { corvusPaid: true, corvusChecked: false },
      outcomeText: 'Oswin unlocks the ironbound chest and counts forty marks onto the oak in four neat stacks. Corvus sweeps the silver into a leather satchel with a mocking bow. Thirty fen-lances file into your outer bailey before dusk—real steel for the coming winter, though Garrick mutters that rented loyalty lasts only until someone bids higher.',
      next: 'ch3'
    },
    {
      id: 'ch2_check_corvus',
      label: 'Invoke the marcher compact and shame Corvus before the hall',
      detail: 'Use your standing with the houses to compel his oath without paying a single mark.',
      requires: { stat: 'vassals', min: 40 },
      effects: { army: 20, renown: 15 },
      setFlags: { corvusPaid: false, corvusChecked: true },
      outcomeText: 'You rise from the iron seat and read Halvard’s border compact aloud while the river-thanes and Thorneholt’s envoys look on. When Corvus starts to scoff, half a dozen lesser bannermen step forward beside Ser Garrick, hands on their hilts. Cornered before his peers, the marsh-lord drops to one knee and pledges twenty spears—though his cold stare promises he has not forgotten the slight.',
      next: 'ch3'
    },
    {
      id: 'ch2_compromise_corvus',
      label: 'Offer twenty marks now and salvage rights along the Ashen Pass',
      detail: 'Strike a narrower bargain for half his detachment without emptying the chest.',
      effects: { treasury: -20, army: 15, vassals: 5 },
      setFlags: { corvusPaid: true, corvusChecked: false },
      outcomeText: 'Corvus weighs the twenty-mark pouch in his palm, spits into the rushes, and agrees with ill grace. He leaves fifteen wiry marsh-scouts under Ser Garrick’s banner and rides back toward the fens with the rest, muttering that a half-paid lord gives half a war.',
      next: 'ch3'
    },
    {
      id: 'ch2_refuse_corvus',
      label: 'Refuse his extortion and bar Redmire’s riders from the keep',
      detail: 'Keep your silver intact and let the marsh-lord sulk behind his dikes.',
      effects: { vassals: -10, renown: 5 },
      setFlags: { corvusPaid: false, corvusChecked: false },
      outcomeText: '“Not a copper,” you tell him, and signal the gatehouse horn. Corvus laughs without warmth and wheels his destrier back into the mist. Your garrison cheers your spine from the wall-walk, yet Oswin reminds you quietly that the southern fen-roads now lie unguarded.',
      next: 'ch3'
    }
  ]
};

export default ch2;
