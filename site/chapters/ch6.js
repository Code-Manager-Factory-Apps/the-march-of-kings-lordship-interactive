export const ch6 = {
  id: 'ch6',
  number: 6,
  roman: 'VI',
  title: 'The Grand Muster',
  subtitle: 'Banners beneath Highbarrow before the snows close the pass',
  onEnter(s) {
    let score = 0;
    if (s.flags.corvusPaid || s.flags.corvusChecked) score += 1;
    if (s.flags.marriage && s.flags.marriage !== 'none') score += 1;
    if (s.flags.pikesHired) score += 1;
    if (s.flags.spyUncovered) score += 1;
    if (s.stats.vassals >= 50) score += 1;
    if (s.stats.army >= 170) score += 1;

    if (score >= 4) {
      s.flags.musterStrength = 'strong';
    } else if (score >= 2) {
      s.flags.musterStrength = 'mixed';
    } else {
      s.flags.musterStrength = 'weak';
    }
  },
  blocks: [
    'At first light, the great iron horn of Highbarrow sounds across the Greyford valley. Snow dusts the crags of the Ashen Pass, and smoke from a hundred cookfires rises straight into the pale winter sky as the March of Oakhaven gathers beneath your late father Warden Halvard’s oak-and-iron standard.',
    {
      when: (s) => s.flags.corvusPaid || s.flags.corvusChecked,
      text: 'Out of the river mist rides Baron Corvus of Redmire at the head of his marsh-billmen. His cloak is stiff with rime and his gaze remains guarded, yet his banner stands planted on your left flank—proof that Redmire will not sit out the storm.'
    },
    {
      when: (s) => !s.flags.corvusPaid && !s.flags.corvusChecked,
      text: 'On your left flank, the ground allotted to Redmire stands bare. Only a breathless courier arrives from Baron Corvus, swearing that sunken causeways and autumn floods keep his billmen penned behind the marshes.'
    },
    {
      when: (s) => s.flags.marriage === 'isolde',
      text: 'Beside your dais, the silver-and-blue pennons of Crestfall snap in the freezing wind. Lady Isolde’s household knights have ridden through the night to join the muster, lending royal authority and heavy lances to your centre.'
    },
    {
      when: (s) => s.flags.marriage === 'eveline',
      text: 'Along the river road, Lady Eveline’s Saltbridge convoy rolls in with iron-rimmed supply wagons and two companies of guild crossbowmen. Their crisp volleys on the practice butts draw appreciative murmurs from your levies.'
    },
    {
      when: (s) => s.flags.marriage === 'beren',
      text: 'From the eastern ridge, Lord Beren of Thorneholt brings a long column of hill-archers in green-and-ochre, their yew staves already strung and their quivers bristling with bodkin arrows.'
    },
    {
      when: (s) => !s.flags.marriage || s.flags.marriage === 'none',
      text: 'No marriage-bond brings foreign steel to your field today. Your own Oakhaven banner flies alone at the centre of the line, flanked only by the sworn houses of the march.'
    },
    {
      when: (s) => s.flags.pikesHired,
      text: 'On the right wing, Captain Varga forms the Ashen Pikes into tight, silent hedgehogs of ash-wood and iron. Even the rawest ploughboy levy stands taller with those scarred veterans anchoring the flank.'
    },
    {
      when: (s) => !s.flags.pikesHired,
      text: 'Where mercenary pikes might have anchored your right wing, green spearmen shift uneasily in the frost. Word that the Ashen Pikes took another road has already passed down the ranks.'
    },
    {
      when: (s) => s.flags.spyUncovered,
      text: 'With Master Kell’s cipher-ring broken, the muster camp keeps brisk order. No false tallies circulate among the sergeants, and every wagon reaching the gatehouse is accounted for.'
    },
    {
      when: (s) => !s.flags.spyUncovered,
      text: 'Rumours still coil through the horse-lines like marsh-fog—whispered counts of Duke Malrik’s siege engines, missing oat-sacks, and two picket-riders who vanished before dawn with Master Kell’s silver in their boots.'
    },
    {
      when: (s) => s.flags.marriage === 'beren',
      text: 'Lady Maren of Thorneholt rides up the slope beside her brother Beren, her hill-lancers reining in behind her. She surveys the valley with a soldier’s eye, warning you that Malrik’s vanguard is already two days’ march below the pass.'
    },
    {
      when: (s) => s.flags.marriage !== 'beren',
      text: 'Lady Maren of Thorneholt trots up the Greyford slope with her hill-lancers, her mail coat dusted with sleet. She clasps your forearm in salute and points north toward the Ashen Pass: Duke Malrik’s vanguard is already descending into the timberline.'
    },
    {
      when: (s) => s.flags.musterStrength === 'strong',
      text: 'From the gatehouse gallery, Steward Oswin and Ser Garrick Vance look out over a bristling forest of spears, bows, and banners. Whatever Duke Malrik brings down from the Iron Vale, Oakhaven stands ready to meet him in full force.'
    },
    {
      when: (s) => s.flags.musterStrength === 'mixed',
      text: 'Ser Garrick Vance studies the ranks and lets out a measured breath. You have enough steel to hold Highbarrow if discipline holds—though every gap in the line will demand careful watching once the siege begins.'
    },
    {
      when: (s) => s.flags.musterStrength === 'weak',
      text: 'The spaces between the banners are too wide to disguise. Ser Garrick Vance quietly orders the outer timber palisades stripped so every spare beam and spearman can be drawn tight around the stone keep.'
    }
  ],
  prompt: 'The host is assembled and Malrik’s outriders are in the pass. What is your command before the siege closes in?',
  choices: [
    {
      id: 'blood_vanguard',
      label: 'Lead a heavy sortie to Greyford Crossing and shatter Malrik’s vanguard',
      detail: 'Use your overwhelming numbers to strike first before his siege train arrives.',
      requires: { stat: 'army', min: 200 },
      effects: { army: -15, renown: 15, vassals: 5 },
      setFlags: { malrikWeakened: true },
      outcomeText: 'Your banners surge across the Greyford at dawn, catching Duke Malrik’s forward horsemen strung out along the icy causeway. You lose good steel in the crush, yet Malrik’s vanguard reels back into the pass with burned wagons and a humbled name.',
      next: 'ch7'
    },
    {
      id: 'summon_fence_sitters',
      label: 'Send herald-riders bearing your seal to rally the wavering border barons',
      detail: 'Trade on your growing name to draw hesitant lances into Highbarrow before the gates shut.',
      requires: { stat: 'renown', min: 45 },
      effects: { treasury: -15, vassals: 10, army: 25, renown: 10 },
      outcomeText: 'Your name carries weight in the border halls. Within two days, three lesser knights who had waited on the wind ride into Highbarrow with fresh lances and full pack-mules.',
      next: 'ch7'
    },
    {
      id: 'drill_combined_host',
      label: 'Hold the Greyford plain and drill the combined host behind the walls',
      detail: 'Weld levies, house guards, and allies into one disciplined garrison.',
      effects: { treasury: -10, army: 15, vassals: 5 },
      outcomeText: 'For three bitter days you keep the horn blowing from dawn to dusk, drilling pike-blocks and bowmen at the gatehouse until every sergeant knows his post on the curtain wall.',
      next: 'ch7'
    },
    {
      id: 'scorched_approaches',
      label: 'Withdraw inside the keep and burn the outer granaries along the Ashen Pass',
      detail: 'Deny Malrik forage and shelter, though your borderers will curse the ash.',
      effects: { treasury: 10, army: 10, vassals: -5 },
      outcomeText: 'Smoke blackens the northern sky as your outriders put the border barns to the torch and herd the last cattle through Highbarrow’s gate. Duke Malrik will find only frozen mud and cinder waiting below your walls.',
      next: 'ch7'
    }
  ]
};

export default ch6;
