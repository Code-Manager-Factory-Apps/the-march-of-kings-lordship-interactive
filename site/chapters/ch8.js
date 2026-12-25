export const ch8 = {
  id: 'ch8',
  number: 8,
  roman: 'VIII',
  title: 'The Ash and the Crown',
  subtitle: 'When the snow melts, the march must decide what it has survived for.',
  blocks: [
    'Winter does not end cleanly. It loosens its grip one thaw at a time, leaving the roads black with mud and the fields stippled with old ash. The siege has changed the sound of Highbarrow. No bells ring without making you remember the alarms; no pot scrapes empty without making you count the mouths at the table. Yet the keep still stands over Greyford, and the Ashen Pass is no longer a road Malrik can travel unchallenged.',
    'If you held the walls, the duke’s camps thinned as provisions and patience ran short. If you struck out, his baggage train burned and his captains spent the thaw arguing over blame. If you parleyed, the killing slowed, but Malrik’s seal now hangs over agreements your people must live with. None of these outcomes feels like victory from the rooms where the wounded sleep. Oswin has turned the old map room into a ward and keeps the names of the dead beside his ledgers.',
    'Garrick brings the last dispatch to your solar. The Iron Vale has withdrawn beyond the pass, for now. Its duke may be weakened, humiliated, or satisfied with the submission he extracted; in every case he remains alive and remembers this winter. The roads are opening. The question is whether your banners will gather beneath one rule before the next army comes.',
    'Your allies have come to Highbarrow’s hall. Corvus smells of marsh smoke and asks who will protect the crossings. Maren asks what will become of the hill villages. Varga’s pikes wait outside, their contract ending with the thaw. Those who followed your muster watch the place where your father’s chair stands empty. They have seen what you spent to keep it. They have also seen who was fed, who was heard, and who was left to wait beyond the walls.',
    'The crown is not a circlet waiting on a cushion. It is the work of persuading tired people that tomorrow’s order will be fairer than yesterday’s fear. You could claim the power to bind the march into a new realm, asking your allies to recognize you as sovereign. You could keep the Warden’s charge, answerable to the old bounds and the living people within them. Or you could lay down the claim and leave before the next winter turns your name into another reason for men to die.',
    'At the hall’s center, three candles burn beside the map. One is set above the pass, one over the river, and one over the open road south. You stand where Halvard once stood, with no father left to tell you which flame to choose. The people assembled here will remember the choice, but they will remember what you do after it longer.'
  ],
  prompt: 'What form will your rule take after the siege?',
  choices: [
    {
      id: 'claim_sovereignty',
      label: 'Claim sovereignty and bind the march into a realm',
      detail: 'Ask your allies to recognize a power built from the winter’s answer.',
      effects: { renown: 8, vassals: -2 },
      setFlags: { crownClaim: true },
      outcomeText: 'You place your hand on the map and name the realm you mean to build. The hall answers in voices, not all of them certain.',
      next: 'ending:sovereign'
    },
    {
      id: 'remain_warden',
      label: 'Keep the Warden’s charge and rebuild the march',
      detail: 'Choose a bounded duty that leaves room for old rivals to stand beside you.',
      effects: { vassals: 5, renown: 3 },
      setFlags: { crownClaim: false },
      outcomeText: 'You leave the crown unnamed and take up the Warden’s work: bridges, stores, judgments, and the long repair of trust.',
      next: 'ending:warden'
    },
    {
      id: 'leave_the_march',
      label: 'Renounce the claim and go south',
      detail: 'Let another hand govern the border you could not make peaceful.',
      effects: { renown: -8, vassals: -5 },
      setFlags: { crownClaim: false },
      outcomeText: 'You fold the map and leave it on the empty chair. Before dawn, you pass through the south gate alone.',
      next: 'ending:exile'
    }
  ]
};

export default ch8;
