export const ch3 = {
  id: 'ch3',
  number: 3,
  roman: 'III',
  title: 'Stone and Granary',
  subtitle: 'A wall can be raised in a season. Trust takes longer.',
  blocks: [
    'The thaw comes reluctantly to Oakhaven. It loosens the road to Highbarrow Keep into brown ruts, uncovers the ribs of dead branches, and brings the Greyford down hard against its banks. From the east tower you can see the river bend below you and, beyond it, the narrow grey mouth of Ashen Pass. Every merchant cart and every armed column that crosses the March must eventually choose one of those approaches. Your father used to say that a border is a promise made in stone. You have inherited the promise and the bill.',
    'Steward Oswin sets both on your table. The outer wall has a split parapet where winter ice pried loose the coping stones. The western gate sags on its hinges. In the lower yard, the granary floor is sound, but its bins are nearly empty. If Malrik sends men before harvest, Highbarrow can endure a siege only as long as its people can eat. If you spend the spring treasury on food, the wall will remain a ladder waiting to happen. If you spend it all on stone, you may defend a storehouse with nothing in it.',
    { when: (s) => s.flags.corvusPaid, text: 'A folded marsh map lies beside Oswin’s ledger: Corvus accepted your payment and marked the fords that a hostile army could use. He has kept his bargain, at least for now. His survey makes the weak western approach plain, and his seal gives your builders a reason to expect timber and carts from Redmire.' },
    { when: (s) => s.flags.corvusChecked, text: 'Corvus’s answer was less generous than his smile. He has inspected the river approaches and sent you a list of dangers, but no men or coin. Oswin taps the page where the baron notes a shallow ford below the western wall. “Useful,” he says. “Though a warning does not fill a bin.”' },
    { when: (s) => !s.flags.corvusPaid && !s.flags.corvusChecked, text: 'No word has come from Redmire. The marsh road is a blank space on Oswin’s map, and you cannot tell whether Corvus is merely slow or making you wait to see what sort of lord you will be.' },
    'Ser Garrick Vance walks the wall with you at dawn. The captain has spent the winter patching what he could with spare timber and stubbornness. He points out the places where an archer would have a clean field of fire, and the places where a climber could reach the stones unseen. He does not ask whether you mean to reinforce the keep. He asks how much you can promise the masons before they begin.',
    'At the western gate, Garrick makes you stand where a sentry would stand during an alarm. The river wind finds the seam in your cloak. Below, a cart labors up the road with one wheel sunk in thawing earth. You watch the driver stop twice to coax the horse onward. A wall is not only the stones that face an enemy: it is the road that brings your own people safely through, the men who can stay awake on it, and the food that lets them keep watch. You take the captain’s measure of the garrison seriously. He has enough hands to guard the towers, but only if you stop asking them to mend everything with scrap.',
    'By noon, the guildmaster and the reeve have both come to the hall. The guildmaster wants payment in silver before he brings his cutters up from Greyford. The reeve wants seed grain reserved before the farmers begin planting. Both have reasons to distrust a lord who says “later.” You let them wait while you study the March through the narrow windows: river, pass, muddy road, and the low smoke of villages that will be the first to hear Malrik’s riders.',
    'Oswin lays out the cost in neat columns. The numbers are smaller than the cost of a failed defense and larger than you would like to admit. He has already dismissed one clerk for rounding optimistically; you will not ask him to make the sums kinder. Instead, you ask which promises can be kept together. Outside, a mason’s boy carries a basket of broken stone toward the yard, and the reeve’s daughter waits by the kitchen door with a list of the villages that have sent what little grain they can spare. Their faces make the ledger difficult to treat as an abstraction.'
  ],
  prompt: 'Choose what Highbarrow can afford this spring.',
  choices: [
    {
      id: 'stone_and_grain',
      label: 'Fund the wall and fill the granary',
      detail: 'Spend heavily now to prepare for a long siege.',
      requires: { stat: 'treasury', min: 85 },
      effects: { treasury: -85 },
      setFlags: { wallsFortified: true, grainBought: true },
      outcomeText: 'You pay the masons and the reeve together. Fresh stone closes the breach, and wagons of grain roll beneath the gate before the spring mud dries.',
      next: 'ch4'
    },
    {
      id: 'raise_wall',
      label: 'Raise the western wall',
      detail: 'Repair the parapet and strengthen the gate before the pass is tested.',
      requires: { stat: 'treasury', min: 55 },
      effects: { treasury: -55 },
      setFlags: { wallsFortified: true },
      outcomeText: 'The guildmaster gets his silver. By the end of the month, new stone crowns the western wall and the gate sits square on its hinges.',
      next: 'ch4'
    },
    {
      id: 'buy_grain',
      label: 'Buy grain for the keep and villages',
      detail: 'Build reserves before the roads become unsafe.',
      requires: { stat: 'treasury', min: 35 },
      effects: { treasury: -35 },
      setFlags: { grainBought: true },
      outcomeText: 'The reeve receives coin for barley, oats, and salt meat. The new stores are counted twice and sealed under the names of the villages they are meant to feed.',
      next: 'ch4'
    },
    {
      id: 'inspect_works',
      label: 'Inspect the works and defer the contracts',
      detail: 'Keep your silver in hand while Garrick organizes the garrison’s repairs.',
      effects: { army: 5, renown: 2 },
      outcomeText: 'You refuse to sign a contract you cannot honor. Garrick puts the garrison to work on the worst gaps with salvaged timber; the effort steadies the men, but stone and grain remain unfinished business.',
      next: 'ch4'
    },
    {
      id: 'ration_local',
      label: 'Set a careful ration and hear the reeve',
      detail: 'Avoid a rushed purchase; keep the villages involved in the plan.',
      effects: { vassals: 3, renown: 2 },
      outcomeText: 'You ask the reeve to coordinate local stores and promise that no village will be stripped without its consent. The farmers leave wary, but willing to speak with you again.',
      next: 'ch4'
    }
  ]
};

export default ch3;
