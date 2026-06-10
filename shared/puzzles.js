const puzzles = [
  {
    id: "first-suspects",
    title: "The First Suspects",
    desc: "Two strangers make claims about each other. Only one assignment is consistent.",
    timeLimit: 90,
    suspects: [
      { id: "alice", name: "Alice", initials: "AL", av: "av-purple" },
      { id: "bob", name: "Bob", initials: "BO", av: "av-teal" }
    ],
    statements: [
      { speaker: "alice", text: "Bob is a liar.", rule: { type: "role", suspect: "bob", role: "liar" } },
      {
        speaker: "alice",
        text: "At least one of Alice or Bob is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["alice", "bob"], role: "truth" }
      },
      { speaker: "bob", text: "Alice is a liar.", rule: { type: "role", suspect: "alice", role: "liar" } }
    ],
    solution: { alice: "truth", bob: "liar" },
    hint: "Start with Alice. If Alice tells the truth, Bob must be a liar. Then Bob's statement about Alice must be false.",
    explanation: "Alice truthfully identifies Bob as a liar. Bob lies when he says Alice is a liar."
  },
  {
    id: "three-witnesses",
    title: "The Three Witnesses",
    desc: "Three people saw something. Their statements form a logic chain.",
    timeLimit: 100,
    constraints: { truthCount: 2 },
    suspects: [
      { id: "carol", name: "Carol", initials: "CA", av: "av-purple" },
      { id: "dave", name: "Dave", initials: "DV", av: "av-coral" },
      { id: "eve", name: "Eve", initials: "EV", av: "av-blue" }
    ],
    statements: [
      { speaker: "carol", text: "Dave is a liar.", rule: { type: "role", suspect: "dave", role: "liar" } },
      { speaker: "dave", text: "Eve is a liar.", rule: { type: "role", suspect: "eve", role: "liar" } },
      { speaker: "eve", text: "Carol is a truth-teller.", rule: { type: "role", suspect: "carol", role: "truth" } }
    ],
    solution: { carol: "truth", dave: "liar", eve: "truth" },
    hint: "Carol can be tested first. If she is truthful, Dave is a liar. That forces Eve to be truthful.",
    explanation:
      "Carol tells the truth about Dave. Dave lies about Eve, so Eve is a truth-teller. Eve truthfully says Carol is a truth-teller."
  },
  {
    id: "courtroom",
    title: "The Courtroom",
    desc: "Four defendants. Two tell the truth. Two lie. Find the valid arrangement.",
    timeLimit: 120,
    constraints: { truthCount: 2 },
    suspects: [
      { id: "frank", name: "Frank", initials: "FR", av: "av-purple" },
      { id: "grace", name: "Grace", initials: "GR", av: "av-teal" },
      { id: "henry", name: "Henry", initials: "HE", av: "av-coral" },
      { id: "iris", name: "Iris", initials: "IR", av: "av-blue" }
    ],
    statements: [
      { speaker: "frank", text: "Grace is a liar.", rule: { type: "role", suspect: "grace", role: "liar" } },
      {
        speaker: "frank",
        text: "At least one of Henry or Iris is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["henry", "iris"], role: "truth" }
      },
      { speaker: "grace", text: "Henry is a truth-teller.", rule: { type: "role", suspect: "henry", role: "truth" } },
      { speaker: "henry", text: "Iris is a liar.", rule: { type: "role", suspect: "iris", role: "liar" } },
      { speaker: "iris", text: "Frank is a truth-teller.", rule: { type: "role", suspect: "frank", role: "truth" } }
    ],
    solution: { frank: "truth", grace: "liar", henry: "liar", iris: "truth" },
    hint: "Try Frank as truthful. His two claims tell you Grace is lying and that Henry or Iris must be truthful.",
    explanation:
      "Frank and Iris tell the truth. Grace lies about Henry, and Henry lies about Iris, so the two-truth-teller clue fits exactly."
  },
  {
    id: "council-of-five",
    title: "The Council of Five",
    desc: "Five councillors, each pointing fingers. Logic chains get longer.",
    timeLimit: 150,
    suspects: [
      { id: "alan", name: "Alan", initials: "AN", av: "av-purple" },
      { id: "betty", name: "Betty", initials: "BE", av: "av-teal" },
      { id: "carl", name: "Carl", initials: "CL", av: "av-coral" },
      { id: "diana", name: "Diana", initials: "DI", av: "av-blue" },
      { id: "ethan", name: "Ethan", initials: "ET", av: "av-amber" }
    ],
    constraints: { truthCount: 3 },
    statements: [
      { speaker: "alan", text: "Betty is a truth-teller.", rule: { type: "role", suspect: "betty", role: "truth" } },
      { speaker: "betty", text: "Carl is a liar.", rule: { type: "role", suspect: "carl", role: "liar" } },
      { speaker: "carl", text: "Diana is a truth-teller.", rule: { type: "role", suspect: "diana", role: "truth" } },
      { speaker: "diana", text: "Ethan is a liar.", rule: { type: "role", suspect: "ethan", role: "liar" } },
      { speaker: "ethan", text: "Alan is a truth-teller.", rule: { type: "role", suspect: "alan", role: "truth" } }
    ],
    solution: { alan: "truth", betty: "truth", carl: "liar", diana: "liar", ethan: "truth" },
    hint: "Assume Alan is truthful and walk clockwise through the statements. The fifth statement should close the loop.",
    explanation:
      "Alan, Betty, and Ethan tell the truth. Carl and Diana lie, and the five-person chain closes without contradiction."
  },
  {
    id: "night-market",
    title: "The Night Market",
    desc: "Vendors argue about who sold fake goods. An at-least-one statement changes the rhythm.",
    timeLimit: 140,
    suspects: [
      { id: "maya", name: "Maya", initials: "MA", av: "av-purple" },
      { id: "nate", name: "Nate", initials: "NT", av: "av-teal" },
      { id: "omar", name: "Omar", initials: "OM", av: "av-coral" },
      { id: "priya", name: "Priya", initials: "PR", av: "av-blue" }
    ],
    statements: [
      {
        speaker: "maya",
        text: "At least one of Nate or Omar is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["nate", "omar"], role: "truth" }
      },
      { speaker: "nate", text: "Priya is a liar.", rule: { type: "role", suspect: "priya", role: "liar" } },
      { speaker: "omar", text: "Maya is a liar.", rule: { type: "role", suspect: "maya", role: "liar" } },
      { speaker: "priya", text: "Nate is a liar.", rule: { type: "role", suspect: "nate", role: "liar" } }
    ],
    solution: { maya: "truth", nate: "truth", omar: "liar", priya: "liar" },
    hint: "Nate and Priya directly oppose each other. Resolve them first, then test Maya's at-least-one claim.",
    explanation:
      "Maya's at-least-one claim is satisfied by Nate. Nate truthfully identifies Priya as a liar, Omar lies about Maya, and Priya lies about Nate."
  },
  {
    id: "academy-trial",
    title: "The Academy Trial",
    desc: "Three truth-tellers among five. A harder constraint to satisfy.",
    timeLimit: 160,
    constraints: { truthCount: 4 },
    suspects: [
      { id: "quinn", name: "Quinn", initials: "QN", av: "av-purple" },
      { id: "rose", name: "Rose", initials: "RO", av: "av-teal" },
      { id: "sam", name: "Sam", initials: "SM", av: "av-coral" },
      { id: "tara", name: "Tara", initials: "TA", av: "av-blue" },
      { id: "uri", name: "Uri", initials: "UR", av: "av-amber" }
    ],
    statements: [
      { speaker: "quinn", text: "Rose is a truth-teller.", rule: { type: "role", suspect: "rose", role: "truth" } },
      { speaker: "rose", text: "Sam is a liar.", rule: { type: "role", suspect: "sam", role: "liar" } },
      { speaker: "sam", text: "Tara is a liar.", rule: { type: "role", suspect: "tara", role: "liar" } },
      { speaker: "tara", text: "Uri is a truth-teller.", rule: { type: "role", suspect: "uri", role: "truth" } },
      { speaker: "uri", text: "Quinn is a truth-teller.", rule: { type: "role", suspect: "quinn", role: "truth" } }
    ],
    solution: { quinn: "truth", rose: "truth", sam: "liar", tara: "truth", uri: "truth" },
    hint: "There are many truth-tellers here. Try Quinn as truthful and follow the chain until Uri speaks.",
    explanation: "Quinn, Rose, Tara, and Uri tell the truth. Sam lies about Tara, which lets the chain stay consistent."
  },
  {
    id: "grand-deception",
    title: "The Grand Deception",
    desc: "Six suspects. Longer circular logic with alternating pressure.",
    timeLimit: 180,
    suspects: [
      { id: "victor", name: "Victor", initials: "VI", av: "av-purple" },
      { id: "wanda", name: "Wanda", initials: "WA", av: "av-teal" },
      { id: "xena", name: "Xena", initials: "XE", av: "av-coral" },
      { id: "yuki", name: "Yuki", initials: "YU", av: "av-blue" },
      { id: "zack", name: "Zack", initials: "ZK", av: "av-amber" },
      { id: "amber", name: "Amber", initials: "AM", av: "av-purple" }
    ],
    statements: [
      { speaker: "victor", text: "Wanda is a liar.", rule: { type: "role", suspect: "wanda", role: "liar" } },
      {
        speaker: "victor",
        text: "At least one of Zack or Amber is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["zack", "amber"], role: "truth" }
      },
      { speaker: "wanda", text: "Xena is a truth-teller.", rule: { type: "role", suspect: "xena", role: "truth" } },
      { speaker: "xena", text: "Yuki is a liar.", rule: { type: "role", suspect: "yuki", role: "liar" } },
      { speaker: "yuki", text: "Zack is a truth-teller.", rule: { type: "role", suspect: "zack", role: "truth" } },
      { speaker: "zack", text: "Amber is a liar.", rule: { type: "role", suspect: "amber", role: "liar" } },
      { speaker: "amber", text: "Victor is a liar.", rule: { type: "role", suspect: "victor", role: "liar" } }
    ],
    solution: { victor: "truth", wanda: "liar", xena: "liar", yuki: "truth", zack: "truth", amber: "liar" },
    hint: "Victor and Amber connect the ends of the chain. Try Victor as truthful, then follow each forced role.",
    explanation:
      "Victor starts a consistent chain: Wanda lies, Xena lies, Yuki tells the truth, Zack tells the truth, and Amber lies about Victor."
  },
  {
    id: "final-verdict",
    title: "The Final Verdict",
    desc: "The ultimate puzzle. Seven suspects, one clean assignment, pure logic required.",
    timeLimit: 200,
    constraints: { truthCount: 3 },
    suspects: [
      { id: "leo", name: "Leo", initials: "LE", av: "av-purple" },
      { id: "mia", name: "Mia", initials: "MI", av: "av-teal" },
      { id: "noah", name: "Noah", initials: "NO", av: "av-coral" },
      { id: "olive", name: "Olive", initials: "OL", av: "av-blue" },
      { id: "pete", name: "Pete", initials: "PT", av: "av-amber" },
      { id: "quinn2", name: "Quinn", initials: "QN", av: "av-purple" },
      { id: "ruby", name: "Ruby", initials: "RB", av: "av-teal" }
    ],
    statements: [
      { speaker: "leo", text: "Mia is a liar.", rule: { type: "role", suspect: "mia", role: "liar" } },
      { speaker: "mia", text: "Noah is a truth-teller.", rule: { type: "role", suspect: "noah", role: "truth" } },
      { speaker: "noah", text: "Olive is a liar.", rule: { type: "role", suspect: "olive", role: "liar" } },
      { speaker: "olive", text: "Pete is a liar.", rule: { type: "role", suspect: "pete", role: "liar" } },
      { speaker: "pete", text: "Quinn is a truth-teller.", rule: { type: "role", suspect: "quinn2", role: "truth" } },
      { speaker: "quinn2", text: "Ruby is a liar.", rule: { type: "role", suspect: "ruby", role: "liar" } },
      { speaker: "ruby", text: "Leo is a truth-teller.", rule: { type: "role", suspect: "leo", role: "truth" } }
    ],
    solution: { leo: "truth", mia: "liar", noah: "liar", olive: "truth", pete: "liar", quinn2: "liar", ruby: "truth" },
    hint: "Leo and Ruby reinforce each other. If Leo is truthful, Ruby's final statement should agree.",
    explanation:
      "Leo and Ruby tell the truth. Mia, Noah, Pete, and Quinn lie. Olive tells the truth, giving the final chain one consistent shape."
  },
  {
    id: "harbor-ledger",
    title: "The Harbor Ledger",
    desc: "Four dock clerks give overlapping claims about a missing shipment record.",
    timeLimit: 125,
    constraints: { truthCount: 2 },
    suspects: [
      { id: "juno", name: "Juno", initials: "JU", av: "av-purple" },
      { id: "kade", name: "Kade", initials: "KD", av: "av-teal" },
      { id: "lina", name: "Lina", initials: "LN", av: "av-coral" },
      { id: "milo", name: "Milo", initials: "MO", av: "av-blue" }
    ],
    statements: [
      { speaker: "milo", text: "Juno is a liar.", rule: { type: "role", suspect: "juno", role: "liar" } },
      {
        speaker: "juno",
        text: "At least one of Juno or Milo is a liar.",
        rule: { type: "atLeastOne", suspects: ["juno", "milo"], role: "liar" }
      },
      {
        speaker: "lina",
        text: "At least one of Juno or Milo is a liar.",
        rule: { type: "atLeastOne", suspects: ["juno", "milo"], role: "liar" }
      },
      { speaker: "kade", text: "Juno is a liar.", rule: { type: "role", suspect: "juno", role: "liar" } },
      { speaker: "milo", text: "Kade is a truth-teller.", rule: { type: "role", suspect: "kade", role: "truth" } }
    ],
    solution: { juno: "truth", kade: "liar", lina: "truth", milo: "liar" },
    hint: "Milo makes two claims. If Milo is lying, both of those claims must be false.",
    explanation:
      "Juno and Lina tell the truth. Kade and Milo lie, and the two-truth-teller clue rules out the mirrored assignment."
  },
  {
    id: "observatory-shift",
    title: "The Observatory Shift",
    desc: "Five night-watchers argue over who logged the telescope readings.",
    timeLimit: 150,
    constraints: { truthCount: 3 },
    suspects: [
      { id: "nova", name: "Nova", initials: "NV", av: "av-purple" },
      { id: "orion", name: "Orion", initials: "OR", av: "av-teal" },
      { id: "pax", name: "Pax", initials: "PX", av: "av-coral" },
      { id: "sable", name: "Sable", initials: "SB", av: "av-blue" },
      { id: "tess", name: "Tess", initials: "TS", av: "av-amber" }
    ],
    statements: [
      { speaker: "pax", text: "Nova is a liar.", rule: { type: "role", suspect: "nova", role: "liar" } },
      { speaker: "orion", text: "Pax is a truth-teller.", rule: { type: "role", suspect: "pax", role: "truth" } },
      {
        speaker: "sable",
        text: "At least one of Nova or Pax is a liar.",
        rule: { type: "atLeastOne", suspects: ["nova", "pax"], role: "liar" }
      },
      {
        speaker: "nova",
        text: "At least one of Pax or Tess is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["pax", "tess"], role: "truth" }
      },
      { speaker: "tess", text: "Tess is a truth-teller.", rule: { type: "role", suspect: "tess", role: "truth" } },
      {
        speaker: "tess",
        text: "At least one of Nova or Tess is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["nova", "tess"], role: "truth" }
      }
    ],
    solution: { nova: "truth", orion: "liar", pax: "liar", sable: "truth", tess: "truth" },
    hint: "The three-truth-teller clue is important. Tess also gives you a strong anchor.",
    explanation:
      "Nova, Sable, and Tess are truthful. Orion and Pax lie, which makes the observatory log chain settle into one arrangement."
  },
  {
    id: "museum-afterhours",
    title: "Museum Afterhours",
    desc: "A gallery alarm went off, and the staff are not all being honest.",
    timeLimit: 155,
    constraints: { truthCount: 3 },
    suspects: [
      { id: "asher", name: "Asher", initials: "AS", av: "av-purple" },
      { id: "blair", name: "Blair", initials: "BL", av: "av-teal" },
      { id: "cora", name: "Cora", initials: "CO", av: "av-coral" },
      { id: "dev", name: "Dev", initials: "DV", av: "av-blue" },
      { id: "elena", name: "Elena", initials: "EL", av: "av-amber" }
    ],
    statements: [
      {
        speaker: "asher",
        text: "At least one of Asher or Dev is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["asher", "dev"], role: "truth" }
      },
      {
        speaker: "elena",
        text: "At least one of Asher or Blair is a liar.",
        rule: { type: "atLeastOne", suspects: ["asher", "blair"], role: "liar" }
      },
      {
        speaker: "blair",
        text: "At least one of Asher or Blair is a liar.",
        rule: { type: "atLeastOne", suspects: ["asher", "blair"], role: "liar" }
      },
      { speaker: "cora", text: "Dev is a liar.", rule: { type: "role", suspect: "dev", role: "liar" } },
      {
        speaker: "dev",
        text: "At least one of Cora or Elena is a liar.",
        rule: { type: "atLeastOne", suspects: ["cora", "elena"], role: "liar" }
      },
      { speaker: "elena", text: "Dev is a liar.", rule: { type: "role", suspect: "dev", role: "liar" } }
    ],
    solution: { asher: "liar", blair: "truth", cora: "truth", dev: "liar", elena: "truth" },
    hint: "Cora and Elena agree about Dev. Decide whether that agreement can come from two liars.",
    explanation:
      "Blair, Cora, and Elena tell the truth. Asher and Dev lie, and the exact count locks the museum case down."
  },
  {
    id: "railway-platform",
    title: "Railway Platform",
    desc: "Six passengers give tangled accounts before the last train leaves.",
    timeLimit: 175,
    constraints: { truthCount: 3 },
    suspects: [
      { id: "faye", name: "Faye", initials: "FA", av: "av-purple" },
      { id: "glen", name: "Glen", initials: "GL", av: "av-teal" },
      { id: "hana", name: "Hana", initials: "HA", av: "av-coral" },
      { id: "ivan", name: "Ivan", initials: "IV", av: "av-blue" },
      { id: "jules", name: "Jules", initials: "JL", av: "av-amber" },
      { id: "kai", name: "Kai", initials: "KI", av: "av-purple" }
    ],
    statements: [
      { speaker: "glen", text: "Ivan is a truth-teller.", rule: { type: "role", suspect: "ivan", role: "truth" } },
      { speaker: "kai", text: "Ivan is a truth-teller.", rule: { type: "role", suspect: "ivan", role: "truth" } },
      { speaker: "faye", text: "Kai is a liar.", rule: { type: "role", suspect: "kai", role: "liar" } },
      {
        speaker: "jules",
        text: "At least one of Glen or Jules is a liar.",
        rule: { type: "atLeastOne", suspects: ["glen", "jules"], role: "liar" }
      },
      {
        speaker: "hana",
        text: "At least one of Ivan or Kai is a liar.",
        rule: { type: "atLeastOne", suspects: ["ivan", "kai"], role: "liar" }
      },
      {
        speaker: "ivan",
        text: "At least one of Faye or Jules is a liar.",
        rule: { type: "atLeastOne", suspects: ["faye", "jules"], role: "liar" }
      },
      {
        speaker: "hana",
        text: "At least one of Faye or Jules is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["faye", "jules"], role: "truth" }
      }
    ],
    solution: { faye: "truth", glen: "liar", hana: "truth", ivan: "liar", jules: "truth", kai: "liar" },
    hint: "Glen and Kai make the same claim. If Ivan is not truthful, both of them become suspicious.",
    explanation:
      "Faye, Hana, and Jules tell the truth. Glen, Ivan, and Kai lie, satisfying the railway platform's three-truth-teller clue."
  },
  {
    id: "cipher-room",
    title: "The Cipher Room",
    desc: "Six codebreakers debate which decoded message can be trusted.",
    timeLimit: 185,
    constraints: { truthCount: 3 },
    suspects: [
      { id: "lyra", name: "Lyra", initials: "LY", av: "av-purple" },
      { id: "moss", name: "Moss", initials: "MS", av: "av-teal" },
      { id: "nyx", name: "Nyx", initials: "NX", av: "av-coral" },
      { id: "opal", name: "Opal", initials: "OP", av: "av-blue" },
      { id: "reed", name: "Reed", initials: "RD", av: "av-amber" },
      { id: "sol", name: "Sol", initials: "SO", av: "av-purple" }
    ],
    statements: [
      {
        speaker: "sol",
        text: "At least one of Opal or Reed is a liar.",
        rule: { type: "atLeastOne", suspects: ["opal", "reed"], role: "liar" }
      },
      {
        speaker: "reed",
        text: "At least one of Nyx or Opal is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["nyx", "opal"], role: "truth" }
      },
      {
        speaker: "opal",
        text: "At least one of Nyx or Reed is a liar.",
        rule: { type: "atLeastOne", suspects: ["nyx", "reed"], role: "liar" }
      },
      {
        speaker: "moss",
        text: "At least one of Nyx or Reed is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["nyx", "reed"], role: "truth" }
      },
      { speaker: "nyx", text: "Nyx is a truth-teller.", rule: { type: "role", suspect: "nyx", role: "truth" } },
      {
        speaker: "lyra",
        text: "At least one of Moss or Reed is a liar.",
        rule: { type: "atLeastOne", suspects: ["moss", "reed"], role: "liar" }
      },
      {
        speaker: "opal",
        text: "At least one of Nyx or Opal is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["nyx", "opal"], role: "truth" }
      }
    ],
    solution: { lyra: "liar", moss: "truth", nyx: "liar", opal: "truth", reed: "truth", sol: "liar" },
    hint: "Nyx makes a self-claim. Test whether that claim can survive the three-truth-teller clue.",
    explanation:
      "Moss, Opal, and Reed tell the truth. Lyra, Nyx, and Sol lie, and the cipher room has only one consistent decoding."
  },
  {
    id: "storm-council",
    title: "Storm Council",
    desc: "Seven islanders give testimony while a storm cuts off every easy answer.",
    timeLimit: 215,
    constraints: { truthCount: 4 },
    suspects: [
      { id: "aria", name: "Aria", initials: "AR", av: "av-purple" },
      { id: "bryn", name: "Bryn", initials: "BR", av: "av-teal" },
      { id: "cyrus", name: "Cyrus", initials: "CY", av: "av-coral" },
      { id: "dove", name: "Dove", initials: "DO", av: "av-blue" },
      { id: "ezra", name: "Ezra", initials: "EZ", av: "av-amber" },
      { id: "fern", name: "Fern", initials: "FE", av: "av-purple" },
      { id: "gale", name: "Gale", initials: "GA", av: "av-teal" }
    ],
    statements: [
      {
        speaker: "cyrus",
        text: "At least one of Cyrus or Ezra is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["cyrus", "ezra"], role: "truth" }
      },
      { speaker: "dove", text: "Bryn is a truth-teller.", rule: { type: "role", suspect: "bryn", role: "truth" } },
      {
        speaker: "aria",
        text: "At least one of Aria or Fern is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["aria", "fern"], role: "truth" }
      },
      {
        speaker: "ezra",
        text: "At least one of Cyrus or Dove is a liar.",
        rule: { type: "atLeastOne", suspects: ["cyrus", "dove"], role: "liar" }
      },
      {
        speaker: "gale",
        text: "At least one of Cyrus or Gale is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["cyrus", "gale"], role: "truth" }
      },
      {
        speaker: "fern",
        text: "At least one of Dove or Fern is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["dove", "fern"], role: "truth" }
      },
      { speaker: "bryn", text: "Fern is a truth-teller.", rule: { type: "role", suspect: "fern", role: "truth" } },
      { speaker: "ezra", text: "Bryn is a liar.", rule: { type: "role", suspect: "bryn", role: "liar" } }
    ],
    solution: { aria: "truth", bryn: "liar", cyrus: "truth", dove: "liar", ezra: "truth", fern: "liar", gale: "truth" },
    hint: "Ezra speaks twice. In hard cases, repeated speakers are often the hinge.",
    explanation:
      "Aria, Cyrus, Ezra, and Gale tell the truth. Bryn, Dove, and Fern lie, and the storm council has no second valid arrangement."
  },
  {
    id: "midnight-archive",
    title: "Midnight Archive",
    desc: "Seven archivists leave a maze of claims beside a sealed evidence box.",
    timeLimit: 225,
    constraints: { truthCount: 4 },
    suspects: [
      { id: "heath", name: "Heath", initials: "HE", av: "av-purple" },
      { id: "isla", name: "Isla", initials: "IS", av: "av-teal" },
      { id: "jon", name: "Jon", initials: "JO", av: "av-coral" },
      { id: "kira", name: "Kira", initials: "KR", av: "av-blue" },
      { id: "luca", name: "Luca", initials: "LC", av: "av-amber" },
      { id: "mina", name: "Mina", initials: "MI", av: "av-purple" },
      { id: "nolan", name: "Nolan", initials: "NL", av: "av-teal" }
    ],
    statements: [
      { speaker: "heath", text: "Heath is a truth-teller.", rule: { type: "role", suspect: "heath", role: "truth" } },
      {
        speaker: "mina",
        text: "At least one of Heath or Jon is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["heath", "jon"], role: "truth" }
      },
      {
        speaker: "nolan",
        text: "At least one of Jon or Nolan is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["jon", "nolan"], role: "truth" }
      },
      { speaker: "isla", text: "Nolan is a truth-teller.", rule: { type: "role", suspect: "nolan", role: "truth" } },
      { speaker: "kira", text: "Jon is a liar.", rule: { type: "role", suspect: "jon", role: "liar" } },
      {
        speaker: "luca",
        text: "At least one of Jon or Mina is a liar.",
        rule: { type: "atLeastOne", suspects: ["jon", "mina"], role: "liar" }
      },
      {
        speaker: "jon",
        text: "At least one of Heath or Mina is a liar.",
        rule: { type: "atLeastOne", suspects: ["heath", "mina"], role: "liar" }
      },
      {
        speaker: "isla",
        text: "At least one of Isla or Kira is a truth-teller.",
        rule: { type: "atLeastOne", suspects: ["isla", "kira"], role: "truth" }
      }
    ],
    solution: { heath: "liar", isla: "truth", jon: "truth", kira: "liar", luca: "liar", mina: "truth", nolan: "truth" },
    hint: "Heath's self-claim cannot be taken at face value. Use Isla and Nolan to anchor the archive.",
    explanation:
      "Isla, Jon, Mina, and Nolan tell the truth. Heath, Kira, and Luca lie, making this archive case uniquely consistent."
  }
];

function publicPuzzle(puzzle) {
  const { solution: _solution, ...safePuzzle } = puzzle;
  return safePuzzle;
}

function getPuzzle(index) {
  return puzzles[index] || null;
}

function evaluateRule(rule, assignments) {
  if (rule.type === "role") {
    const role = assignments[rule.suspect];
    return role ? role === rule.role : null;
  }

  if (rule.type === "atLeastOne") {
    const roles = rule.suspects.map((id) => assignments[id]);
    if (roles.some((role) => !role)) return null;
    return roles.some((role) => role === rule.role);
  }

  return null;
}

function evaluateStatement(statement, assignments) {
  const speakerRole = assignments[statement.speaker];
  const ruleResult = evaluateRule(statement.rule, assignments);

  if (!speakerRole || ruleResult === null) {
    return { evaluated: false, consistent: null, ruleResult };
  }

  return {
    evaluated: true,
    consistent: speakerRole === "truth" ? ruleResult : !ruleResult,
    ruleResult
  };
}

function checkPuzzle(index, assignments) {
  const puzzle = getPuzzle(index);
  if (!puzzle) {
    return { ok: false, error: "Puzzle not found." };
  }

  const missing = puzzle.suspects.filter((suspect) => !["truth", "liar"].includes(assignments[suspect.id]));
  if (missing.length > 0) {
    return { ok: false, error: "Assign every suspect before checking." };
  }

  const correct = puzzle.suspects.every((suspect) => assignments[suspect.id] === puzzle.solution[suspect.id]);
  const evaluations = puzzle.statements.map((statement) => evaluateStatement(statement, assignments));
  const constraints = evaluateConstraints(puzzle, assignments);
  const consistent =
    evaluations.every((result) => result.consistent === true) && constraints.every((result) => result.consistent);

  return {
    ok: true,
    correct,
    consistent,
    evaluations,
    constraints,
    explanation: correct ? puzzle.explanation : null
  };
}

function evaluateConstraints(puzzle, assignments) {
  const truthCount = puzzle.suspects.filter((suspect) => assignments[suspect.id] === "truth").length;
  const results = [];

  if (puzzle.constraints?.truthCount) {
    results.push({
      type: "truthCount",
      expected: puzzle.constraints.truthCount,
      actual: truthCount,
      consistent: truthCount === puzzle.constraints.truthCount
    });
  }

  return results;
}

module.exports = {
  puzzles,
  publicPuzzle,
  getPuzzle,
  evaluateRule,
  evaluateStatement,
  evaluateConstraints,
  checkPuzzle
};
