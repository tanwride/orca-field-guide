/**
 * Orca ecotypes: populations that differ in diet, range, appearance and behavior.
 *
 * This is the app's only data source for now. It is bundled with the app, so the
 * guide works offline. Keep entries general and well established; do not add
 * population counts or other numbers that go out of date.
 */

export type Region = 'North Pacific' | 'Antarctic' | 'Subantarctic';

export type Ecotype = {
  /** Stable kebab-case identifier. Never reuse or rename an id. */
  id: string;
  name: string;
  alsoKnownAs: string[];
  region: Region;
  /** Where they are usually found. */
  range: string;
  /** One short line for list rows. */
  dietSummary: string;
  diet: string;
  identification: string;
  behavior: string;
};

export const ecotypes: Ecotype[] = [
  {
    id: 'resident',
    name: 'Resident',
    alsoKnownAs: ['Fish-eating orca', 'Northern Resident', 'Southern Resident'],
    region: 'North Pacific',
    range:
      'Coastal waters of the northeastern Pacific, from Alaska to the Pacific Northwest, with related fish-eating populations off Russia and Japan.',
    dietSummary: 'Fish, mostly salmon',
    diet: 'Fish specialists. Salmon is the main prey, and Chinook salmon matters most to the Southern Residents.',
    identification:
      'Dorsal fin with a rounded tip. The gray saddle patch behind the fin is often "open", with black reaching into it.',
    behavior:
      'Live in stable family groups led by older females. Sons and daughters stay with their mother for life. Very vocal, and each pod has its own dialect of calls.',
  },
  {
    id: 'biggs',
    name: "Bigg's",
    alsoKnownAs: ['Transient', 'Mammal-eating orca'],
    region: 'North Pacific',
    range:
      'Coastal waters of the northeastern Pacific, from Alaska to California, often overlapping with Residents.',
    dietSummary: 'Marine mammals',
    diet: 'Hunt marine mammals: seals, sea lions, porpoises, dolphins and sometimes the calves of larger whales.',
    identification:
      'Dorsal fin tends to be more pointed and triangular. The saddle patch is solid gray, without black running into it.',
    behavior:
      'Travel in small groups and stay quiet while hunting, because their prey can hear them. Named for researcher Michael Bigg.',
  },
  {
    id: 'offshore',
    name: 'Offshore',
    alsoKnownAs: [],
    region: 'North Pacific',
    range:
      'Mostly far from shore along the outer continental shelf of the northeastern Pacific, so they are seen far less often.',
    dietSummary: 'Fish and sharks',
    diet: 'Fish and sharks, including Pacific sleeper sharks. Their teeth are often worn flat, likely from rough shark skin.',
    identification:
      'Slightly smaller than Residents and Bigg\'s, with a rounded dorsal fin tip that often carries many nicks.',
    behavior: 'Often travel in large groups, sometimes of dozens of whales.',
  },
  {
    id: 'antarctic-type-a',
    name: 'Antarctic Type A',
    alsoKnownAs: [],
    region: 'Antarctic',
    range: 'Open, ice-free water around Antarctica.',
    dietSummary: 'Mostly minke whales',
    diet: 'Thought to hunt mainly Antarctic minke whales.',
    identification:
      'Large, classic black-and-white orca with a medium-sized eye patch that sits level with the body.',
    behavior: 'Stays in open water rather than moving into the pack ice.',
  },
  {
    id: 'pack-ice',
    name: 'Pack Ice orca',
    alsoKnownAs: ['Large Type B', 'Type B1'],
    region: 'Antarctic',
    range: 'Loose pack ice around Antarctica.',
    dietSummary: 'Seals',
    diet: 'Seals, especially Weddell seals resting on ice floes.',
    identification:
      'Gray and white rather than black and white, with a darker "cape" on the back and a very large eye patch. Often looks yellowish from a film of diatoms on the skin.',
    behavior:
      'Famous for "wave washing": several whales swim side by side to make a wave that knocks a seal off an ice floe.',
  },
  {
    id: 'gerlache',
    name: 'Gerlache orca',
    alsoKnownAs: ['Small Type B', 'Type B2'],
    region: 'Antarctic',
    range: 'More open water around the Antarctic Peninsula, including the Gerlache Strait.',
    dietSummary: 'Penguins, likely fish',
    diet: 'Seen hunting penguins. Probably also eats fish.',
    identification:
      'Similar gray, caped pattern to the Pack Ice orca but noticeably smaller, with a narrower eye patch.',
    behavior: 'Often seen in larger groups than the Pack Ice orca.',
  },
  {
    id: 'ross-sea',
    name: 'Ross Sea orca',
    alsoKnownAs: ['Type C'],
    region: 'Antarctic',
    range: 'Dense pack ice off East Antarctica, including the Ross Sea.',
    dietSummary: 'Fish, including Antarctic toothfish',
    diet: 'Fish eaters. Known to take Antarctic toothfish.',
    identification:
      'The smallest known orca. Gray with a dark cape and a narrow eye patch that slants forward.',
    behavior: 'Moves through cracks and channels deep inside the sea ice.',
  },
  {
    id: 'subantarctic-type-d',
    name: 'Subantarctic Type D',
    alsoKnownAs: ['Type D'],
    region: 'Subantarctic',
    range: 'Rough, open subantarctic waters all the way around the Southern Ocean.',
    dietSummary: 'Probably fish',
    diet: 'Poorly known. Thought to eat fish, and has been seen taking Patagonian toothfish from fishing lines.',
    identification:
      'A tiny eye patch, a rounded, bulging forehead and a narrow, swept-back dorsal fin.',
    behavior: 'Rarely seen because it lives far offshore in some of the stormiest seas on Earth.',
  },
];
