export const ch1 = {
  id: 'ch1',
  number: 1,
  roman: 'I',
  title: 'The Cold Seat',
  subtitle: 'Highbarrow Keep, Late Autumn',
  blocks: [
    'The iron seat in Highbarrow Keep has not been warm for three nights. Your father, Warden Halvard, died of the winter fever before the first snow could seal the Ashen Pass, and the damp oak logs in the great hearth still hiss as if they resent the flame. Below the basalt crag, the Greyford runs dark and swollen with mountain melt, carrying dead leaves past the river-gate toward the southern fens.',
    'At dawn, Steward Oswin waits beside the high table with an ink-stained thumb wedged into the marcher ledger. Behind him stands Ser Garrick Vance, captain of the household guard, his mail shirt oiled against the mist and a fresh nick across his knuckle-guard. Neither man sits until you take your father’s chair.',
    '“The silver chest holds one hundred and twenty marks, my lord,” Oswin says without ceremony. “Half the autumn tolls are still uncollected along the Greyford, and the winter salt-barges have not yet cleared the shoals. Worse, the lesser houses are watching the smoke from our chimney. Baron Corvus of Redmire sent no mourning-banner, and Lady Maren of Thorneholt keeps her riders on her own ridges.”',
    'Ser Garrick taps the pommel of his sword. “We have one hundred and twenty spears on the rolls, Warden, but forty of them are river-levies who have never seen steel drawn in earnest. Outriders from the Ashen Pass report Red-Tusk Freebooters burning shepherd huts on the high meadows—and everyone in the march knows Duke Malrik of the Iron Vale pays their wages. Word even came of a quiet clerk calling himself Master Kell asking questions at the ford.”',
    'Outside, a cold wind rattles the shuttered lancets. You are the Warden of Oakhaven now, and before the sun drops behind the western hills, your first command will tell the march what manner of lord sits in Halvard’s place.'
  ],
  prompt: 'How do you open your rule at Highbarrow Keep?',
  choices: [
    {
      id: 'ch1_feast_and_mourn',
      label: 'Host a solemn funeral feast and remit the autumn hearth-tax',
      detail: 'Spend silver to bind the river-thanes and lesser houses to your name before winter closes the roads.',
      requires: { stat: 'treasury', min: 40 },
      effects: { treasury: -40, vassals: 10, renown: 10 },
      outcomeText: 'You order the cellars opened and tallow-cressets lit along the hall. Oswin winces as forty silver marks leave the chest for salt beef, ale, and remitted tallies, yet by midnight the river-thanes and Thorneholt’s envoys are pounding their cups on the oak, swearing that Halvard’s heir knows the weight of a lord’s hand.',
      next: 'ch2'
    },
    {
      id: 'ch1_inspect_garrison',
      label: 'Walk the battlements with Ser Garrick and double the watch',
      detail: 'Drill the green levies on the Greyford wall and buy mail and spear-heads for the outer gate.',
      effects: { treasury: -15, army: 15, renown: 5 },
      outcomeText: 'You leave the ledger closed and climb to the icy parapet in your riding cloak. For two days you and Garrick drill the levies until their shield-wall locks without a gap, spending fifteen marks on iron spear-heads and bowstrings. Travellers crossing the Greyford carry word southward that the new Warden sleeps in mail.',
      next: 'ch2'
    },
    {
      id: 'ch1_audit_ledgers',
      label: 'Lock yourself in the solar with Oswin to audit the chests',
      detail: 'Call in overdue river-tolls and pare back the keep’s household stipends.',
      effects: { treasury: 25, vassals: -5 },
      outcomeText: 'You spend the afternoon by tallow-light combing your father’s tallies. Bailiffs ride down to the Greyford landings before dusk, returning with twenty-five marks in overdue barge-tolls. The coffers swell, though grumbling lesser lords mutter over their wine that Halvard’s heir counts copper like a salt-factor.',
      next: 'ch2'
    },
    {
      id: 'ch1_demand_oaths',
      label: 'Dispatch riders to Redmire and Thorneholt demanding immediate oaths',
      detail: 'Assert your father’s authority across the march without spending silver.',
      effects: { vassals: 5, renown: 5 },
      outcomeText: 'Before noon, four fast riders thunder across the drawbridge bearing your black-wax seal. Lady Maren replies with a polite, noncommittal promise of loyalty; Baron Corvus sends back only a dead heron tied to a reed-staff, yet the bold summons earns grudging respect along the border.',
      next: 'ch2'
    }
  ]
};

export default ch1;
