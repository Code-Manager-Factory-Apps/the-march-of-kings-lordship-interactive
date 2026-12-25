export const ch4 = {
  id: 'ch4',
  number: 4,
  roman: 'IV',
  title: 'The Marriage Court',
  subtitle: 'A household alliance is a public answer to a private future.',
  blocks: [
    'The first clear weeks of spring bring three sealed invitations and a dozen unsealed opinions. Oswin reads the invitations at breakfast, then reads them again because each one changes the shape of the March. The court is not a tournament. No one will win your hand by riding prettily beneath the keep’s windows. These are offers of households, obligations, and kin who may answer your call when winter closes the roads.',
    { when: (s) => s.flags.wallsFortified && s.flags.grainBought, text: 'The strengthened wall and stocked granary have altered the tone of the court. Envoys praise your foresight, though Oswin warns that a full bin and a sound gate do not make a fortune. The silver left in your chest will still decide which promises you can afford.' },
    { when: (s) => s.flags.wallsFortified && !s.flags.grainBought, text: 'The western wall is newly crowned in pale stone. The Crestfall envoy admires it; the Saltbridge factor asks how long it would take to fill the granary behind it. Their questions carry the same message in different clothes: strength must be provisioned.' },
    { when: (s) => !s.flags.wallsFortified && s.flags.grainBought, text: 'Your stores are better than they have been in years, and the villagers have noticed. The keep’s cracked parapet is visible from the river road, however. Each visitor sees the same gap between the food you have gathered and the danger you have not yet mended.' },
    { when: (s) => !s.flags.wallsFortified && !s.flags.grainBought, text: 'The invitations arrive while the masons and reeve are still waiting for a firm answer. You can feel the court weighing your household against an empty granary and a battered wall. A marriage may bring help, but it cannot quietly replace every decision you deferred.' },
    'Lady Isolde of Crestfall arrives beneath a white banner embroidered with the royal crown. She is composed, quick to notice the old portraits in the solar, and frank about her family’s reach. Her dowry would restore the treasury. In return, Crestfall expects a place at your table and a voice in questions of succession. Isolde tells you that she has no interest in being displayed as a seal on a document. If she comes to Highbarrow, she means to help shape its future.',
    'Lady Eveline of Saltbridge comes with ledgers instead of heralds. Her family controls river warehouses and the contracts that move salt, iron, and grain. She speaks warmly but never vaguely: a marriage would bring dependable credit and trade, while Oakhaven would protect Saltbridge’s river traffic from raiders and toll-hungry neighbors. She asks what you intend to build, and listens carefully when you answer.',
    'Lord Beren of Thorneholt travels with a modest escort and no chest of silver. Lady Maren’s brother is a patient listener, a capable rider, and heir to a hill country known for its archers. He does not pretend his house can erase your debts. He offers a partnership with fewer immediate demands, a contingent of bowmen when the pass is threatened, and a place at Thorneholt’s hearth. His quiet confidence makes the absence of ceremony feel deliberate.',
    'You spend the following day with each envoy in turn. Isolde asks to see the old charter that granted Halvard the March; she reads its clauses as carefully as a lawyer and asks whether you mean to honor the rights of the river villages. Eveline walks the quay and points out where a proper storehouse could keep damp from spoiling a winter’s trade. Beren rides with Garrick along the ridge and returns with a practical sketch of where hill archers could cover the pass. None of them offers a perfect answer. Each sees a different Oakhaven, and you must decide which vision you can live inside.',
    'You meet them separately in the map room, where the river is a blue thread and the Ashen Pass a charcoal slash. Garrick waits by the door, close enough to hear if a courtesy turns into a threat. Oswin has prepared four versions of the household accounts, each with a different future written between the columns. You ask the envoys to speak plainly. One speaks of blood, one of commerce, one of kinship. The fourth possibility is to bind yourself to none of them yet, and keep the decision in your own hands.'
  ],
  prompt: 'Whose household will stand beside yours?',
  choices: [
    {
      id: 'crestfall',
      label: 'Accept Lady Isolde of Crestfall',
      detail: 'A royal-blood alliance and substantial dowry; Crestfall gains a voice in succession.',
      requires: { stat: 'treasury', min: 85 },
      effects: { treasury: 45, vassals: 5, renown: 8 },
      setFlags: { marriage: 'crestfall' },
      outcomeText: 'You accept Isolde’s terms and the Crestfall dowry. Her banner joins yours above the hall, and a royal connection now follows every promise you make.',
      next: 'ch5'
    },
    {
      id: 'saltbridge',
      label: 'Accept Lady Eveline of Saltbridge',
      detail: 'A merchant alliance with a useful dowry and reliable river credit.',
      requires: { stat: 'treasury', min: 50 },
      effects: { treasury: 30, vassals: 3, renown: 5 },
      setFlags: { marriage: 'saltbridge' },
      outcomeText: 'You accept Eveline’s offer. Saltbridge’s factor opens a line of credit for Oakhaven, and the river merchants begin treating the keep as a partner rather than a toll gate.',
      next: 'ch5'
    },
    {
      id: 'thorneholt',
      label: 'Accept Lord Beren of Thorneholt',
      detail: 'A match with Lady Maren’s house, built on kinship and the promise of hill archers.',
      effects: { vassals: 8, army: 12, renown: 3 },
      setFlags: { marriage: 'thorneholt' },
      outcomeText: 'You accept Beren’s hand. Thorneholt’s archers are not yours to command, but the promise of kinship gives their captains reason to answer when the pass calls.',
      next: 'ch5'
    },
    {
      id: 'defer_marriage',
      label: 'Defer the marriage court',
      detail: 'Keep the household independent and leave all three offers open to future diplomacy.',
      effects: { vassals: 2, renown: 4 },
      setFlags: { marriage: 'none' },
      outcomeText: 'You refuse to let urgency choose your household. The envoys depart without a match, and your independence earns a measure of respect as well as uncertainty.',
      next: 'ch5'
    }
  ]
};

export default ch4;
