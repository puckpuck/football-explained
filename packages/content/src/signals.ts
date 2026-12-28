/** One thing that the referee does with his arms. The drawings are in `@football/field`. */
export interface Signal {
  /** Permanent. Links and drawings use it. */
  id: string;
  /** What the reader sees, in a few words. */
  name: string;
  /** Other words a reader might type. */
  words: string;
}

const signal = (id: string, name: string, words: string): Signal => ({ id, name, words: `${words} arms` });

/** In the order of the picker: arms in front, then hips, head, and out wide. */
export const SIGNALS: Signal[] = [
  signal(
    "rolling-forearms",
    "Rolls his forearms over each other",
    "spin spinning circle circling rotating travel",
  ),
  signal("hands-on-hips", "Puts both hands on his hips", "waist standing"),
  signal("grab-wrist-fist", "Grabs his wrist, with a closed fist", "holds arm pulls hold"),
  signal("grab-wrist-open", "Grabs his wrist, with an open hand", "holds arm pulls palm"),
  signal("both-hands-forward", "Pushes both open hands forward", "push shove palms two"),
  signal("one-hand-forward", "Pushes one open hand forward", "push palm stop single"),
  signal(
    "wrist-strike",
    "Hits one wrist against the other, above his head",
    "chop chopping overhead karate arms crossed",
  ),
  signal("throwing-arm", "Swings his arm like a throw", "throwing pass passing"),
  signal("swinging-leg", "Swings his leg like a kick", "kicking foot"),
  signal("thigh-strike", "Hits the sides of his thighs", "legs slaps hands"),
  signal("front-thigh-strike", "Hits the front of his thighs", "legs slaps hands"),
  signal("calf-strike", "Hits the back of his calf", "leg slaps hand"),
  signal("heel-tap", "Taps his heel with the other foot", "trip foot leg kick behind"),
  signal("face-grasp", "Grabs and pulls in front of his face", "mask fist helmet"),
  signal("folded-arms", "Folds his arms", "crossed chest genie"),
  signal("hands-on-head", "Puts both hands on top of his head", "two cap hat"),
  signal("one-hand-on-head", "Puts his right hand on top of his cap", "one hat single"),
  signal("one-arm-sweep", "Sweeps one arm flat to the side", "horizontal single wave across"),
  signal("two-arm-sweep", "Sweeps both arms flat to the sides", "horizontal wave across two"),
  signal("diagonal-wave", "Waves both arms across his body, toward the ground", "diagonal down sweep"),
  signal("hands-behind-head", "Puts both hands behind his head", "relaxing back"),
  signal("hand-behind-back", "Waves one hand behind his back", "hidden"),
  signal("hand-above-head", "Waves one hand above his head", "high up"),
  signal("arms-out", "Holds both arms straight out, palms down", "airplane plane wings t wide"),
];
export const signalById: Record<string, Signal> = Object.fromEntries(SIGNALS.map((s) => [s.id, s]));
