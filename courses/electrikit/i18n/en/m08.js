/* Mission 8 · Treasure Chest Alarm — English */
Quest.i18n.add("en", { m08: {
  pageTitle: "Treasure Chest Alarm · Mission 8",
  art: { dark: "Pulpo's treasure chest, with a sneaky crab", lit: "Pulpo's treasure chest, guarded by an alarm" },
  hook: [
    { t: "Cadet, I have a problem. A <b>sneaky</b> problem with eight legs and two claws.", mood: "oops" },
    "Someone keeps opening my treasure chest at night and pinching my shiniest bottle caps. I found claw marks... and crumbs of seaweed toast. I suspect <b>Pinchy the crab</b>!",
    { t: "We need an <b>alarm</b>: something that makes a terrible noise the moment the chest is opened.", mood: "think" },
    { t: "For that we'll use two new parts: a <b>buzzer</b>, and a very clever switch that is flipped by a <b>magnet</b>. No fingers needed!", mood: "wow" }
  ],
  sensor: {
    label: "A secret switch", h2: "The magnet switch",
    intro: [
      "This is a <b>magnet switch</b>. Scientists call it a <b>reed switch</b>. Inside the little glass tube are two thin metal strips, almost touching.",
      { t: "Tap the magnet to bring it close, then tap it again to take it away. Listen!", mood: "think" }
    ],
    near: { t: "BZZZZ! The magnet pulled the two metal strips together. They touch, the loop is closed, and the buzzer screams!", mood: "wow" },
    away: { t: "Magnet away: the strips spring apart, the loop opens, and it's quiet again.", mood: "happy" },
    progress: "Bring the magnet close, then take it away",
    done: [
      { t: "A switch you can flip <b>without touching it</b>! The magnet works right through the glass.", mood: "proud" },
      "And the <b>buzzer</b>? It's a tiny disc that shakes back and forth thousands of times a second when electricity flows through it. That shaking is the noise."
    ]
  },
  play: {
    l1name: "Make it buzz", l2name: "The magnet alarm",
    l1intro: { t: "First, let's get the buzzer buzzing: battery, switch and buzzer in one loop.", mood: "happy" },
    l2intro: { t: "Now the real alarm: swap the switch for the <b>magnet switch</b>. Then test it with the magnet!", mood: "happy" },
    l1win: { t: "BZZZ! Ow, my ears! It works!", mood: "wow" },
    l2win: { t: "Magnet close: BZZZ. Magnet away: silence. Our alarm sensor works!", mood: "proud" },
    testIt: { t: "The loop looks good. Now tap the magnet to bring it close and test your alarm!", mood: "think" },
    noReed: { t: "It buzzes even with the magnet far away! The magnet switch must be <b>inside</b> the loop, or it can't stop anything.", mood: "think" },
    hint1: { t: "Battery <b>+</b> → switch → buzzer → battery <b>−</b>. Then close the switch.", mood: "think" },
    hint2: { t: "Battery <b>+</b> → magnet switch → buzzer → battery <b>−</b>. Then bring the magnet close.", mood: "think" }
  },
  chest: {
    label: "The plan", h2: "Where does the sensor go?",
    intro: [
      "Here's my chest from the side. I glued a magnet on the lid. Where should we put the magnet switch so the alarm goes off <b>when the lid opens</b>?",
      { t: "Pick a spot, then open and close the lid to test it. Experiment!", mood: "think" }
    ],
    spots: { front: "Front", back: "Back", bottom: "Underneath" },
    pick: "1. Put the sensor:", lid: "2. Test it:",
    open: "🔓 Open the lid", close: "🔒 Close the lid",
    frontClosed: { t: "BZZZ! It buzzes while the chest is <b>closed</b>, all night long. I'd never sleep! And Pinchy would get the quiet part.", mood: "oops" },
    frontOpen: { t: "The lid is open... and the alarm goes quiet! That's exactly backwards.", mood: "oops" },
    bottom: { t: "Silence, whatever the lid does. The magnet never gets close to the sensor, so Pinchy could take everything!", mood: "think" },
    backClosed: { t: "Lid closed: quiet. Good! Now open it...", mood: "think" },
    backOpen: { t: "BZZZ! When the lid opens, it swings back and the magnet lands right next to the sensor. Caught you, Pinchy!", mood: "wow" },
    progress: "Find the spot that catches Pinchy",
    done: { t: "Brilliant plan! Put the sensor <b>where the magnet arrives</b> when the lid opens.", mood: "proud" }
  },
  build: {
    intro: "Let's guard a real treasure box! You need a box with a lid that opens backwards: a shoebox works well.",
    steps: [
      "Build the loop: battery <b>+</b> → magnet switch → buzzer → battery <b>−</b>. Test it by holding the magnet near the switch.",
      "Tape a small magnet to the <b>top</b> of the lid, near the front edge.",
      "Open the lid all the way. Where does the magnet end up? Tape the magnet switch on the back of the box, right there (stack a few books behind the box if you need to).",
      "Close the lid: silence? Open it: BZZZ? Move the switch until it works.",
      "No magnet switch in your box? Use the normal switch instead: tape it so that the opening lid pushes its handle closed.",
      "Put your treasure inside and wait for a thief... 😼"
    ],
    done: { t: "A working alarm, built by you! Pinchy doesn't stand a chance.", mood: "proud" }
  },
  mystery: {
    h2: "The Shop Door Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Shop doors have a magnet sensor too. But there, the magnet sits right next to the sensor when the door is <b>closed</b>. So how does the shop know when someone opens the door?",
    opts: { stronger: "The magnet gets stronger", other: "Their sensor works the other way round", magic: "Magic" },
    test: "Think about our chest: what if the alarm listened for the electricity to <b>stop</b>, instead of waiting for it to start?",
    answer: "🔄 <b>Their sensor works the other way round!</b> While the door is shut, the magnet holds the switch <b>closed</b>, and a tiny current flows all the time. When the door opens, the switch springs <b>open</b> and the current stops. The alarm box notices, and rings!",
    fact: "🧪 <b>True story:</b> the reed switch was invented in 1936. Today, magnet sensors are everywhere: in burglar alarms, bike speedometers, some fridge doors, and many laptops, which notice when you close the lid.",
    star: "A good alarm stays quiet almost all the time and only makes noise when something important happens. When is it better to stay calm and quiet, and when should <i>you</i> raise the alarm?"
  },
  draw: {
    h2: "Draw an alarm plan",
    intro: [
      "Draw an alarm plan for <b>your</b> bedroom door: where would the magnet go, and where would the sensor go?",
      { t: "Draw the loop too: battery, magnet switch, buzzer. And maybe a very surprised thief!", mood: "think" }
    ],
    check: ["🚪 your door", "🧲 the magnet", "🔘 the sensor", "🚨 the buzzer in the loop"],
    nice: { t: "Excellent plan, very sneaky. I mean, very <i>secure</i>!", mood: "proud" },
    file: "chest-alarm.png"
  },
  badge: {
    h1: "The treasure is safe!", name: "Alarm Engineer",
    lines: [
      { t: "Pinchy tried again last night. BZZZZ! He dropped my bottle caps and ran off sideways. Very fast, sideways. 🦀", mood: "proud" },
      "Today you learned about the <b>buzzer</b>, which turns electricity into sound, and the <b>magnet switch</b>, which a magnet opens and closes without touching it.",
      { t: "Next: we run out of batteries! Can we make electricity from... fruit? See you on the map!", mood: "happy" }
    ]
  }
}});
