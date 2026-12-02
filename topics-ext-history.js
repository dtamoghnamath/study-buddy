// Built-in topics: the American founding, the Industrial Revolution, the world wars, US government.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "american-founding",
      subject: "History and Social Studies",
      stage: "High school",
      title: "The American Revolution and the Constitution",
      keywords: ["american revolution", "revolutionary war", "declaration of independence", "constitution", "constitutional convention", "articles of confederation", "founding fathers", "federalists", "anti-federalists", "bill of rights", "great compromise", "boston tea party", "american history", "federalist papers", "us history"],
      theoryHeading: "Theory and analysis",
      intro: [
        "After the **French and Indian War** ($1754$-$1763$), Britain was deeply in debt and began taxing the American colonies. Colonists objected that they had no representatives in Parliament: **\"no taxation without representation.\"**",
        "Tension grew through the **Stamp Act** ($1765$), the **Boston Tea Party** ($1773$), and the **Intolerable Acts** ($1774$). Fighting began at **Lexington and Concord** in April $1775$.",
        "The **Declaration of Independence**, written mainly by **Thomas Jefferson**, was adopted on **July 4, 1776**. The war ended with the **Treaty of Paris** in $1783$.",
      ],
      key: [
        "**Turning point:** the American victory at **Saratoga** ($1777$) convinced France to ally with the colonies ($1778$). The war's last major battle was **Yorktown** ($1781$).",
        "**Articles of Confederation** ($1781$): a weak national government with no power to tax, no executive, and no national court. It could not pay war debts or keep order.",
        "**Constitutional Convention** (Philadelphia, $1787$): delegates wrote a new constitution creating a stronger federal government with three branches.",
        "**Great Compromise:** the House of Representatives is based on population and the Senate gives each state two seats. The **Three-Fifths Compromise** counted enslaved people as three fifths of a person for representation and taxes.",
        "**Ratification:** nine of thirteen states had to approve ($1788$). **Federalists** (Hamilton, Madison, Jay, writing the *Federalist Papers*) supported the Constitution, and **Anti-Federalists** opposed it without a bill of rights. The **Bill of Rights** (first ten amendments) was added in $1791$.",
      ],
      theory: [
        "**Enlightenment ideas.** John Locke argued people have natural rights to life, liberty, and property, and that governments rule by consent. Montesquieu argued for separating government powers.",
        "**The Declaration's argument.** It states that rights belong to all people, that governments exist to protect them, and that people may replace a government that abuses them, then lists specific grievances against King George III.",
        "**Why the Articles failed.** The founders feared concentrated power, so they made the central government weak, but that left it unable to raise money, regulate trade, or suppress unrest.",
        "**The contradiction of slavery.** The nation declared that all men are created equal while millions of people were enslaved. Compromises about slavery shaped the Constitution and set up later conflict.",
      ],
      proofs: [
        "**Evidence of the Articles' weakness.** In **Shays' Rebellion** ($1786$-$1787$) indebted Massachusetts farmers rose up, and the national government lacked the means to respond. This persuaded many leaders to call the Convention.",
        "**The numbers in the founding documents.** $56$ delegates signed the Declaration, $39$ signed the Constitution, and $9$ of $13$ states were needed to ratify it.",
        "**Why the Great Compromise worked.** Large states (like Virginia) wanted representation by population, small states (like New Jersey) wanted equality. Giving each side its house resolved a deadlock that threatened the Convention.",
        "**Federalist No. 10 and 51.** Madison argued that a large republic would keep factions from dominating, and that dividing power among branches and levels of government would let ambition check ambition.",
        "**Why the Bill of Rights was added.** Several states agreed to ratify only on the promise of amendments protecting individual rights, such as free speech, religion, and fair trials.",
        "**Primary sources.** The Declaration of Independence, letters of the founders, the *Federalist Papers*, and the Constitution itself are the best evidence of what the founders intended.",
      ],
      example: [
        "The Boston Tea Party ($1773$): colonists dumped $342$ chests of tea into Boston Harbor to protest the Tea Act and its tax.",
        "The House of Representatives now has $435$ members apportioned by population, while the Senate has $100$ (two per state).",
        "A state with a large population has many House seats but still only two senators, balancing large and small states.",
      ],
      mistakes: [
        "Thinking independence was declared on the day the war began. The war started in $1775$ and independence was declared in $1776$.",
        "Confusing the Articles of Confederation ($1781$) with the Constitution ($1787$).",
        "Assuming all the founders agreed. They debated fiercely over federal power, slavery, and rights.",
      ],
      formulas: [
        "$1775$ Lexington and Concord; $1776$ Declaration; $1783$ Treaty of Paris",
        "$1781$ Articles; $1787$ Constitutional Convention; $1788$ ratified; $1791$ Bill of Rights",
        "ratification: $9$ of $13$ states",
        "Congress: House $435$ (population), Senate $100$ ($2$ per state)",
      ],
      deep: {
        intro: [
          "**Who the colonists were.** Thirteen colonies, with about $2.5$ million people in $1776$, including roughly half a million enslaved people.",
          "**Loyalists and Patriots.** Not all colonists supported independence: perhaps a fifth to a third remained loyal to Britain.",
          "**Allies.** France, and later Spain and the Netherlands, supported the American cause, which was essential to winning the war.",
        ],
        key: [
          "**Key people:** George Washington (commander and first president), Thomas Jefferson (Declaration), Benjamin Franklin (diplomat), James Madison (\"Father of the Constitution\"), Alexander Hamilton.",
          "**Federalism:** the Constitution divides power between the national government and the states.",
          "**Amending the Constitution** requires a two-thirds vote of Congress and approval by three fourths of the states.",
        ],
        example: [
          "**Timeline.** $1773$ Tea Party, $1775$ first shots, $1776$ independence, $1783$ peace: ten years from protest to a new nation.",
          "**Why Yorktown.** A French fleet and American and French armies trapped British General Cornwallis, who surrendered on October $19$, $1781$.",
          "**Ratification debate.** In New York, Hamilton, Madison, and Jay wrote $85$ essays to win support for the Constitution.",
        ],
        mistakes: [
          "Believing the Constitution was written by one person. About $55$ delegates took part.",
          "Treating the Bill of Rights as part of the original Constitution of $1787$.",
          "Thinking the colonies were united from the start. Many had little in common.",
        ],
        formulas: [
          "amendment: $\\frac23$ of Congress and $\\frac34$ of states",
          "Federalist Papers: $85$ essays",
          "Yorktown surrender: October $19$, $1781$",
        ],
      },
      quiz: [
        mc("Basics", "The Declaration of Independence was adopted in", "$1776$", ["$1775$", "$1783$", "$1787$"], "On July 4."),
        mc("Basics", "\"No taxation without representation\" objected to", "taxes imposed by a Parliament with no colonial members", ["having no army", "having no courts", "tea shortages"], "A core colonial complaint."),
        mc("Key ideas", "The Articles of Confederation created a government that was", "weak, without the power to tax", ["very strong", "ruled by a king", "limited to three states"], "That led to the Constitution."),
        mc("Key ideas", "The Great Compromise gave Congress", "a House based on population and a Senate with equal states", ["two houses by population", "one house", "a king and a council"], "It balanced large and small states."),
        mc("Worked examples", "The Boston Tea Party took place in", "$1773$", ["$1763$", "$1776$", "$1781$"], "A protest of the Tea Act."),
        mc("Worked examples", "How many states had to ratify the Constitution?", "$9$ of $13$", ["$13$ of $13$", "$7$ of $13$", "$5$ of $13$"], "A supermajority of states."),
        mc("Worked examples", "The last major battle of the Revolution was", "Yorktown", ["Saratoga", "Lexington", "Gettysburg"], "Cornwallis surrendered in $1781$.", true),
        mc("Theory and analysis", "Locke's idea that influenced the Declaration is", "natural rights and government by consent", ["divine right of kings", "separation of church and state only", "rule by the wealthy"], "Life, liberty, and property."),
        mc("Theory and analysis", "Shays' Rebellion convinced leaders that", "the national government was too weak", ["the states were too strong", "taxes were too low", "Britain was returning"], "It helped call the Convention."),
        mc("Theory and analysis", "The Bill of Rights was added because", "states wanted protection of individual rights", ["the Convention forgot it", "Britain required it", "the Senate demanded it"], "A condition of ratification for several states.", true),
        mc("Common mistakes", "The Revolutionary War began in", "$1775$", ["$1776$", "$1783$", "$1763$"], "Independence was declared a year later."),
        mc("Common mistakes", "The Articles of Confederation came", "before the Constitution", ["after the Constitution", "at the same time", "after the Bill of Rights"], "$1781$ versus $1787$."),
        mc("Common mistakes", "Were all the founders in agreement?", "No, they debated fiercely", ["Yes, completely", "Only about slavery", "Only about taxes"], "Federalists and Anti-Federalists disagreed.", true),
        mc("Quick reference", "Amending the Constitution needs", "$\\frac23$ of Congress and $\\frac34$ of states", ["a simple majority", "the president alone", "the Supreme Court"], "A high bar."),
        mc("Quick reference", "The Treaty of Paris ending the war was in", "$1783$", ["$1776$", "$1781$", "$1791$"], "Britain recognized American independence."),
      ],
    },
    {
      id: "industrial-revolution",
      subject: "History and Social Studies",
      stage: "High school",
      title: "The Industrial Revolution",
      keywords: ["industrial revolution", "steam engine", "factories", "textile industry", "urbanization", "child labor", "railways", "spinning jenny", "james watt", "second industrial revolution", "labor unions", "mass production", "coal and iron", "factory system", "industrialization"],
      theoryHeading: "Theory and analysis",
      intro: [
        "The **Industrial Revolution** began in Britain in the late $1700$s and transformed how goods were made: from handwork in homes and workshops to machine production in **factories**, powered first by water and then by **steam**.",
        "It changed where people lived and worked. Millions moved from farms to growing **industrial cities**, and the economy shifted from agriculture to manufacturing.",
        "It spread from Britain to Belgium, the United States, Germany, and beyond during the $1800$s.",
      ],
      key: [
        "**Textiles led the way:** the spinning jenny ($1764$), water frame ($1769$), and power loom ($1785$) multiplied the output of cloth.",
        "**Steam power:** James Watt's improvements to the steam engine ($1769$) let factories be built away from rivers and powered mines, mills, and later locomotives and ships.",
        "**Coal and iron** provided fuel and materials. Railways (the Liverpool-Manchester line, $1830$) moved goods and people quickly.",
        "**Why Britain first:** coal and iron deposits, capital from trade and colonies, an earlier agricultural revolution that freed labor, stable government, and a strong navy and overseas markets.",
        "**Consequences:** rapid urbanization, a new working class and middle class, child labor and harsh conditions, pollution, and eventually reforms and labor unions.",
      ],
      theory: [
        "**Agricultural revolution first.** New farming methods raised food output with fewer workers, so people moved to cities and fed the growing population.",
        "**Capital and markets.** Profits from trade and colonies financed factories, and colonies supplied raw materials (like cotton) and bought finished goods.",
        "**Social change.** Factory work followed the clock rather than the seasons. Wealth grew overall, but workers often faced long hours, low pay, and unsafe conditions.",
        "**Reform movements.** Laws such as Britain's Factory Act of $1833$ limited child labor, and workers organized unions to win better pay and safety.",
      ],
      proofs: [
        "**Growth in coal output (approximate).** British coal production rose from about $10$ million tonnes in $1800$ to about $50$ million in $1850$ and over $200$ million by $1900$, a rise of more than twentyfold in a century.",
        "**Urbanization.** In England and Wales roughly a third of people lived in towns in $1800$, and about three quarters did by $1900$. Manchester grew from about $75{,}000$ people in $1801$ to over $300{,}000$ by $1851$.",
        "**Productivity.** A single worker using a power loom could weave many times more cloth than a handloom weaver, which is why cotton cloth became cheap and abundant.",
        "**Evidence on working conditions.** Parliamentary investigations such as the $1832$ Sadler Report collected testimony from child workers about long hours, which helped lead to the Factory Act of $1833$.",
        "**Why steam mattered.** Steam engines convert heat from burning coal into motion at any location, freeing production from rivers and making transport by rail and steamship possible.",
        "**Different outcomes.** Living standards for ordinary workers took decades to rise. Real wages in Britain rose noticeably only after about $1840$, which is why historians debate the human cost of early industrialization.",
      ],
      example: [
        "A cotton mill in Manchester in $1830$ employed hundreds of workers, including children, on a $12$ to $14$ hour day.",
        "The Liverpool and Manchester Railway (opened $1830$) used Stephenson's locomotive *Rocket* and carried both goods and passengers.",
        "In the United States, the Lowell mills in Massachusetts hired young women from farms to work power looms in the $1820$s and $1830$s.",
      ],
      mistakes: [
        "Thinking industrialization happened overnight. It unfolded over generations, at different speeds in different places.",
        "Believing the machines made everyone better off immediately. Many workers suffered before conditions improved.",
        "Forgetting the global side: raw cotton for the mills came largely from slave plantations in the Americas.",
      ],
      formulas: [
        "spinning jenny $1764$; Watt's engine $1769$; power loom $1785$",
        "first intercity steam passenger railway (Liverpool-Manchester): $1830$",
        "Britain's coal: $\\approx10$ Mt ($1800$), $\\approx50$ Mt ($1850$), $>200$ Mt ($1900$)",
        "urban share (England and Wales): $\\approx\\frac13$ ($1800$) to $\\approx\\frac34$ ($1900$)",
      ],
      deep: {
        intro: [
          "**Before the Revolution.** Most people farmed, and goods were made by hand in homes or small workshops (the cottage or \"putting-out\" system).",
          "**What counts as \"revolution\".** The changes were gradual, but the long-term effect was a break with thousands of years of mostly agricultural life.",
          "**Second Industrial Revolution** ($1870$-$1914$): steel, chemicals, electricity, and the assembly line, led by Germany and the United States.",
        ],
        key: [
          "**Social classes:** factory owners and managers (middle class) and wage-earning workers (working class), with new tensions between them.",
          "**Responses:** reformers and writers like Charles Dickens exposed poverty, and thinkers like Karl Marx criticized capitalism, while Adam Smith had defended free markets earlier.",
          "**Transport revolution:** canals, railways, and steamships shrank distances and tied markets together.",
        ],
        example: [
          "**Time saved.** A trip from Manchester to Liverpool that took a day by cart took about $2$ hours by train.",
          "**Adam Smith.** *The Wealth of Nations* ($1776$) described how dividing labor, as in a pin factory, multiplies output.",
          "**Reform.** The Factory Act of $1833$ banned factory work for children under $9$ and limited hours for older children.",
        ],
        mistakes: [
          "Assuming the Second Industrial Revolution was the same as the first. It featured steel, electricity, and mass production.",
          "Treating industrialization as only a British story. It transformed the United States and Germany.",
          "Ignoring environmental costs such as smoke-filled air and polluted rivers.",
        ],
        formulas: [
          "Wealth of Nations: $1776$",
          "Factory Act: $1833$",
          "Second Industrial Revolution: $\\approx1870$-$1914$",
        ],
      },
      quiz: [
        mc("Basics", "The Industrial Revolution began in", "Britain", ["the United States", "France", "Japan"], "In the late $1700$s."),
        mc("Basics", "Factories replaced", "mostly hand production at home and in workshops", ["steam engines", "railways", "cities"], "Production moved to machines."),
        mc("Key ideas", "James Watt improved the", "steam engine", ["spinning jenny", "railway track", "telegraph"], "In $1769$."),
        mc("Key ideas", "Which was NOT a reason Britain industrialized first?", "a lack of coal", ["coal and iron deposits", "capital from trade", "political stability"], "Britain had plenty of coal."),
        mc("Worked examples", "British coal output between $1800$ and $1900$ rose by about", "more than twentyfold", ["about $10\\%$", "doubled", "fell"], "About $10$ Mt to over $200$ Mt."),
        mc("Worked examples", "The Liverpool and Manchester Railway opened in", "$1830$", ["$1760$", "$1880$", "$1910$"], "The first major steam passenger line."),
        mc("Worked examples", "The Factory Act of $1833$ limited", "child labor", ["steam engines", "railway speeds", "imports"], "It banned work for the youngest children.", true),
        mc("Theory and analysis", "People moved to cities because", "farms needed fewer workers and factories needed many", ["farms were free", "cities were cheaper", "factories were hidden"], "Agriculture and industry changed together."),
        mc("Theory and analysis", "Colonies helped industrialization by", "supplying raw materials and buying goods", ["building factories", "banning machines", "stopping trade"], "Cotton is a key example."),
        mc("Theory and analysis", "Workers' real wages in Britain began rising noticeably", "after about $1840$", ["immediately in $1760$", "before $1700$", "never"], "Living standards lagged output.", true),
        mc("Common mistakes", "Industrialization was", "gradual and uneven", ["instant and uniform", "limited to one year", "only in cities"], "It unfolded over generations."),
        mc("Common mistakes", "Early industrialization was", "harsh for many workers", ["easy for everyone", "free of pollution", "ended child labor at once"], "Reforms came later."),
        mc("Common mistakes", "Raw cotton for British mills largely came from", "plantations in the Americas worked by enslaved people", ["Britain's own fields", "Russia", "Antarctica"], "A global link.", true),
        mc("Quick reference", "Watt's improved steam engine dates from", "$1769$", ["$1830$", "$1688$", "$1900$"], "Powering factories and mines."),
        mc("Quick reference", "The Second Industrial Revolution is associated with", "steel, electricity, and mass production", ["spinning wheels", "sailing ships", "hand looms"], "From about $1870$."),
      ],
    },
    {
      id: "world-wars",
      subject: "History and Social Studies",
      stage: "High school",
      title: "World War I and World War II",
      keywords: ["world war", "world war 1", "world war 2", "world war i", "world war ii", "wwi", "wwii", "treaty of versailles", "holocaust", "pearl harbor", "d-day", "league of nations", "united nations", "trench warfare", "axis powers", "allied powers", "great war"],
      theoryHeading: "Theory and analysis",
      intro: [
        "**World War I** ($1914$-$1918$) was sparked by the assassination of Archduke **Franz Ferdinand** of Austria-Hungary in Sarajevo on June $28$, $1914$. A web of alliances pulled the great powers into war: the **Allies** (Britain, France, Russia, later Italy and the United States) against the **Central Powers** (Germany, Austria-Hungary, the Ottoman Empire).",
        "Long-term causes are often summarized as **MAIN**: **M**ilitarism, **A**lliances, **I**mperialism, and **N**ationalism.",
        "**World War II** ($1939$-$1945$) began when Germany under **Adolf Hitler** invaded Poland on September $1$, $1939$. The **Axis** (Germany, Italy, Japan) fought the **Allies** (Britain, the Soviet Union, the United States, and others).",
      ],
      key: [
        "**WWI warfare:** trench warfare on the Western Front produced a stalemate and enormous casualties, with new weapons such as machine guns, poison gas, tanks, and aircraft. The United States entered in $1917$, and an armistice took effect on November $11$, $1918$.",
        "**Treaty of Versailles** ($1919$): Germany accepted blame (the \"war guilt\" clause), lost territory, and owed reparations. Many Germans resented it, and the peace left unresolved grievances.",
        "**Rise of dictators:** economic crisis in the $1930$s helped Hitler in Germany and militarists in Japan. Appeasement of Hitler (the Munich Agreement, $1938$) failed to prevent war.",
        "**WWII turning points:** the Soviet victory at Stalingrad ($1942$-$1943$), the Allied landings in Normandy on **D-Day** (June $6$, $1944$), and the war in the Pacific after Japan's attack on **Pearl Harbor** (December $7$, $1941$).",
        "**The Holocaust:** Nazi Germany murdered about six million Jews, along with millions of others. The war in Europe ended on **V-E Day** (May $8$, $1945$), and in the Pacific after the atomic bombings of Hiroshima and Nagasaki (August $1945$) and Japan's surrender (September $2$, $1945$).",
      ],
      theory: [
        "**Why alliances widened the war.** A local crisis in the Balkans triggered mutual defense commitments, and mobilization plans made it hard to stop once begun.",
        "**Links between the wars.** Historians see WWII as partly rooted in WWI's unresolved problems: the harsh peace, economic collapse, and the fear of communism and instability.",
        "**Total war.** Both wars mobilized whole societies: industry, propaganda, rationing, and women entering the workforce, and civilians became targets.",
        "**Aftermath.** WWII ended with the **United Nations** ($1945$) replacing the League of Nations, the beginning of the Cold War between the United States and the Soviet Union, and the decline of European empires.",
      ],
      proofs: [
        "**Scale of the human cost (approximate).** WWI killed about $15$-$20$ million people in total, and WWII about $70$-$85$ million, which is about four times as many.",
        "**Evidence of the Holocaust.** Nazi records, photographs and film taken by Allied soldiers at liberated camps, and testimony from survivors and perpetrators, including at the Nuremberg Trials ($1945$-$1946$), document it in detail.",
        "**The alliance chain.** Austria-Hungary declared war on Serbia, Russia mobilized to defend Serbia, Germany declared war on Russia and France, and Germany's invasion of neutral Belgium brought in Britain. Each step followed from an alliance.",
        "**Why the Western Front stalled.** Defensive weapons like machine guns and barbed wire were stronger than the attacks of the time, so offensives gained little ground at huge cost, as at the Somme ($1916$) with over a million casualties.",
        "**The role of industry.** The United States produced a large share of Allied weapons, ships, and aircraft, earning the title \"arsenal of democracy\".",
        "**Primary sources.** Letters from soldiers, treaties, speeches, official records, and photographs are the best evidence for what happened and how people experienced it.",
      ],
      example: [
        "On June $28$, $1914$ a Serbian nationalist shot Franz Ferdinand, and within weeks most of Europe's great powers were at war.",
        "On D-Day, June $6$, $1944$, about $156{,}000$ Allied troops landed on the beaches of Normandy.",
        "The United Nations was founded in $1945$ with the goal of preventing another world war.",
      ],
      mistakes: [
        "Saying the assassination alone caused WWI. It was the trigger, while alliances, militarism, imperialism, and nationalism were underlying causes.",
        "Thinking the United States was in WWI or WWII from the start. It joined in $1917$ and $1941$.",
        "Treating the Treaty of Versailles as the only cause of WWII. It was one of several factors.",
      ],
      formulas: [
        "WWI: $1914$-$1918$; armistice November $11$, $1918$",
        "WWII: $1939$-$1945$; V-E Day May $8$; V-J Day September $2$, $1945$",
        "MAIN: militarism, alliances, imperialism, nationalism",
        "deaths: WWI $\\approx15$-$20$ million; WWII $\\approx70$-$85$ million",
      ],
      deep: {
        intro: [
          "**The two sides in WWI.** Triple Entente (Britain, France, Russia) versus Triple Alliance (Germany, Austria-Hungary, Italy, though Italy later switched sides).",
          "**Fronts.** The Western Front (France and Belgium) and Eastern Front (Russia), plus battles in the Middle East and at sea.",
          "**Why it was called \"the Great War\".** Before WWII there was no need to number the wars.",
        ],
        key: [
          "**Russian Revolution ($1917$):** the war helped topple the tsar, and the Bolsheviks took Russia out of the war.",
          "**Pacific war:** island hopping by the Allies, and the Battle of Midway ($1942$) turned the tide against Japan.",
          "**Postwar order:** Germany was divided into occupation zones, and Europe split between the Western democracies and the Soviet bloc.",
        ],
        example: [
          "**The Somme.** On the first day (July $1$, $1916$) the British suffered about $57{,}000$ casualties.",
          "**Nuremberg.** Nazi leaders were tried for war crimes and crimes against humanity, setting precedents for international law.",
          "**Marshall Plan.** The United States gave about $13$ billion dollars to rebuild Western Europe after $1948$.",
        ],
        mistakes: [
          "Mixing up the Axis (Germany, Italy, Japan) and the Allies.",
          "Assuming the war ended on one date everywhere. Europe and the Pacific ended months apart.",
          "Thinking the League of Nations and the United Nations are the same body. The League failed to prevent WWII.",
        ],
        formulas: [
          "Axis: Germany, Italy, Japan",
          "Midway: June $1942$; Stalingrad: $1942$-$1943$",
          "United Nations founded $1945$",
        ],
      },
      quiz: [
        mc("Basics", "World War I began after the assassination of", "Archduke Franz Ferdinand", ["Kaiser Wilhelm", "Tsar Nicholas", "President Wilson"], "In Sarajevo, $1914$."),
        mc("Basics", "World War II in Europe began when Germany invaded", "Poland", ["France", "Britain", "Russia"], "September $1$, $1939$."),
        mc("Key ideas", "The \"M\" in MAIN stands for", "militarism", ["monarchy", "money", "migration"], "Along with alliances, imperialism, nationalism."),
        mc("Key ideas", "The Treaty of Versailles", "made Germany accept blame and pay reparations", ["created the United Nations", "ended WWII", "united Germany and Austria"], "Signed in $1919$."),
        mc("Worked examples", "D-Day took place on", "June $6$, $1944$", ["December $7$, $1941$", "May $8$, $1945$", "November $11$, $1918$"], "The Normandy landings."),
        mc("Worked examples", "The United States entered WWII after the attack on", "Pearl Harbor", ["Normandy", "Berlin", "Warsaw"], "December $7$, $1941$."),
        mc("Worked examples", "WWII killed roughly how many times more people than WWI?", "about four times", ["about the same", "about half", "about $100$ times"], "$\\approx70$-$85$ million versus $15$-$20$ million.", true),
        mc("Theory and analysis", "Alliances widened WWI because", "an attack on one member pulled in its allies", ["all countries were neutral", "the war was fought only at sea", "Italy attacked Britain"], "A chain reaction."),
        mc("Theory and analysis", "After WWII, the League of Nations was replaced by", "the United Nations", ["NATO", "the Warsaw Pact", "the European Union"], "Founded in $1945$."),
        mc("Theory and analysis", "The Nuremberg Trials prosecuted", "Nazi leaders for war crimes", ["WWI generals", "British officials", "Japanese emperors"], "$1945$-$1946$.", true),
        mc("Common mistakes", "The assassination of Franz Ferdinand was", "the trigger, not the only cause", ["the only cause", "irrelevant", "a WWII event"], "Deeper causes made the war likely."),
        mc("Common mistakes", "The United States joined WWI in", "$1917$", ["$1914$", "$1939$", "$1941$"], "Three years after it began."),
        mc("Common mistakes", "The Axis powers were", "Germany, Italy, and Japan", ["Britain, France, and Russia", "the United States and Britain", "Spain and Portugal"], "The Allies opposed them.", true),
        mc("Quick reference", "WWI's armistice took effect on", "November $11$, $1918$", ["May $8$, $1945$", "September $2$, $1945$", "June $28$, $1914$"], "Now Armistice or Veterans Day."),
        mc("Quick reference", "V-E Day marks", "victory in Europe, May $8$, $1945$", ["victory over Japan", "D-Day", "Pearl Harbor"], "Germany's surrender."),
      ],
    },
    {
      id: "us-government",
      subject: "History and Social Studies",
      stage: "High school",
      title: "How the US Government Works",
      keywords: ["us government", "american government", "three branches", "checks and balances", "separation of powers", "congress", "supreme court", "executive branch", "legislative branch", "judicial branch", "federalism", "electoral college", "how a bill becomes a law", "civics", "judicial review", "amendments"],
      theoryHeading: "Theory and analysis",
      intro: [
        "The Constitution divides the federal government into three branches so that no one holds all the power (**separation of powers**). The **legislative branch** (Congress) makes laws, the **executive branch** (the President) carries them out, and the **judicial branch** (the courts) interprets them.",
        "**Congress** has two houses. The **House of Representatives** has $435$ members serving two-year terms, apportioned by population. The **Senate** has $100$ members (two per state) serving six-year terms.",
        "**Federalism** divides power between the national government and the states. Powers not given to the federal government belong to the states or the people (the Tenth Amendment).",
      ],
      key: [
        "**Checks and balances:** each branch can limit the others. The President can **veto** bills, Congress can override a veto with a $\\frac23$ vote in each house, and the Senate confirms the President's appointments.",
        "**Judicial review:** courts can strike down laws that violate the Constitution (established by *Marbury v. Madison*, $1803$). The Supreme Court has nine justices serving for life.",
        "**How a bill becomes a law:** it is introduced, passes committee, passes both houses in the same form, and is signed by the President (or becomes law after a veto override).",
        "**Electoral College:** the President is chosen by $538$ electors, and a candidate needs $270$ to win. Presidents serve four-year terms, limited to two by the $22$nd Amendment.",
        "**Amending the Constitution** needs a $\\frac23$ vote of both houses of Congress and approval by $\\frac34$ of the states (currently $38$ of $50$). The first ten amendments are the **Bill of Rights**.",
      ],
      theory: [
        "**Why separate powers.** The founders feared tyranny. Dividing and balancing power, as Montesquieu and Madison argued, makes abuse harder because each branch has its own interests.",
        "**Representation.** The House is meant to respond quickly to public opinion (short terms), while the Senate takes a longer view (long terms).",
        "**The Supreme Court's role.** By interpreting the Constitution, the Court shapes how laws apply to current problems, which is why appointments are contested.",
        "**Federal and state powers.** Some powers are exclusive to the federal government (coining money, declaring war), some to the states (most education and policing), and some are shared (taxation).",
      ],
      proofs: [
        "**Veto override math.** To override a veto, $\\frac23$ of each house must agree: at least $290$ of $435$ House members and $67$ of $100$ senators.",
        "**Electoral College numbers.** $538=435+100+3$ (the House, the Senate, and three electors for Washington, D.C.), and a majority is $270$.",
        "**Amendment threshold.** Three fourths of the states means $\\frac34\\cdot50=37.5$, so $38$ states must ratify.",
        "**Marbury v. Madison ($1803$).** Chief Justice John Marshall ruled that a law conflicting with the Constitution is void and that courts decide what the law is, establishing judicial review without any explicit statement in the text.",
        "**Why the House is apportioned.** The Constitution requires a census every $10$ years, and House seats are redistributed among the states by population (the number $435$ was fixed by law in $1929$).",
        "**Checks in action.** A President nominates a justice, the Senate confirms (or rejects) the nominee, and the justice then serves for life. All three branches take part.",
      ],
      example: [
        "A senator introduces a bill, committees study it, both houses pass the same version, and the President signs it into law.",
        "If a President vetoes a bill and both houses pass it again by a $\\frac23$ vote, it becomes law anyway.",
        "A state with $10$ House seats has $12$ electoral votes: $10$ plus $2$ for its senators.",
      ],
      mistakes: [
        "Thinking the President can make laws. Only Congress can, though the President can sign, veto, and issue executive orders to run the government.",
        "Confusing the number of House seats ($435$, by population) with Senate seats ($100$, equal per state).",
        "Believing the Supreme Court can change the Constitution itself. It interprets it; amendments must go through the amendment process.",
      ],
      formulas: [
        "House $435$ (two-year terms); Senate $100$ (six-year terms)",
        "Electoral College: $538$, need $270$",
        "veto override: $\\frac23$ of each house",
        "amendment: $\\frac23$ of Congress and $\\frac34$ of states ($38$)",
      ],
      deep: {
        intro: [
          "**The Constitution's structure.** A preamble, seven articles (Article I is Congress, II the President, III the courts), and $27$ amendments.",
          "**The President's roles:** head of state, commander in chief, chief executive, and chief diplomat.",
          "**The courts.** District courts hear cases first, appeals courts review them, and the Supreme Court is the final authority.",
        ],
        key: [
          "**Qualifications:** a President must be at least $35$, a natural-born citizen, and a resident for $14$ years. Senators must be $30$ and Representatives $25$.",
          "**The Cabinet** advises the President and heads executive departments such as State, Treasury, and Defense.",
          "**Civil liberties:** the First Amendment protects speech, religion, press, assembly, and petition.",
        ],
        example: [
          "**Terms.** A President elected twice serves at most $8$ years (or $10$ if they first took over for less than half a term).",
          "**Impeachment.** The House can impeach (accuse) an official by majority vote, and the Senate holds the trial, where $\\frac23$ is needed to convict.",
          "**Federalism.** Driving laws are set by states, while regulating air travel is a federal power.",
        ],
        mistakes: [
          "Confusing impeachment (the accusation) with removal (the conviction).",
          "Thinking states are just administrative units. They have their own constitutions and powers.",
          "Mixing up who does what: Congress writes laws, the President enforces, the courts interpret.",
        ],
        formulas: [
          "President $\\ge35$; Senator $\\ge30$; Representative $\\ge25$",
          "impeachment: House majority; conviction: Senate $\\frac23$",
          "$27$ amendments",
        ],
      },
      quiz: [
        mc("Basics", "The branch that makes laws is the", "legislative branch (Congress)", ["executive branch", "judicial branch", "the Cabinet"], "Congress."),
        mc("Basics", "How many senators does each state have?", "$2$", ["$1$", "$435$", "it depends on population"], "Equal representation."),
        mc("Key ideas", "A presidential veto can be overridden by", "a $\\frac23$ vote of both houses", ["a simple majority of the Senate", "the Supreme Court", "the Cabinet"], "A check on the President."),
        mc("Key ideas", "A candidate needs how many electoral votes to win the presidency?", "$270$", ["$218$", "$538$", "$435$"], "A majority of $538$."),
        mc("Worked examples", "A state with $10$ House seats has how many electoral votes?", "$12$", ["$10$", "$20$", "$2$"], "House seats plus two senators."),
        mc("Worked examples", "How many states must ratify a constitutional amendment?", "$38$", ["$26$", "$50$", "$13$"], "Three fourths of $50$."),
        mc("Worked examples", "Overriding a veto needs at least how many senators?", "$67$", ["$51$", "$60$", "$100$"], "$\\frac23$ of $100$ rounded up.", true),
        mc("Theory and analysis", "Judicial review was established by", "Marbury v. Madison", ["Brown v. Board", "the Tenth Amendment", "the Bill of Rights"], "$1803$."),
        mc("Theory and analysis", "The purpose of separating powers is to", "prevent any one group from holding too much power", ["make government faster", "reduce taxes", "increase the military"], "A defense against tyranny."),
        mc("Theory and analysis", "Supreme Court justices serve", "for life", ["four years", "six years", "until age $50$"], "Which insulates them from politics.", true),
        mc("Common mistakes", "Who can write and pass federal laws?", "Congress", ["the President", "the Supreme Court", "the Cabinet"], "The President signs or vetoes."),
        mc("Common mistakes", "The Supreme Court can", "interpret the Constitution but not rewrite it", ["amend the Constitution", "pass laws", "veto bills"], "Amendments need the amendment process."),
        mc("Common mistakes", "Impeachment is", "the accusation, not the removal", ["the removal", "a presidential power", "a Supreme Court ruling"], "The Senate then holds the trial.", true),
        mc("Quick reference", "House terms last", "two years", ["four years", "six years", "life"], "Senate terms are six years."),
        mc("Quick reference", "The first ten amendments are called", "the Bill of Rights", ["the Federalist Papers", "the Articles", "the Preamble"], "Ratified in $1791$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const timeline = (items, y0, spanStart, spanEnd, w = 440) => {
    const X = (yr) => 20 + ((yr - spanStart) / (spanEnd - spanStart)) * w;
    let inner = line(20, y0, 20 + w, y0, "fg-ink");
    items.forEach(([yr, t, up], i) => { const x = X(yr), dy = up ? -(28 + (Math.floor(i / 2) % 2) * 34) : 28 + (Math.floor(i / 2) % 2) * 34; inner += circle(x, y0, 5, "fg-dot") + line(x, y0, x, y0 + dy * 0.9, "fg-grid") + text(x, y0 + dy + (up ? 0 : 10), `${yr}`, label("fg-ta", "middle", 11)) + text(x, y0 + dy + (up ? 13 : 23), t, label("fg-t", "middle", 10)); });
    return inner;
  };
  const founding = FG.svg(
    timeline([[1765, "Stamp Act", true], [1773, "Tea Party", false], [1775, "Lexington", true], [1776, "Declaration", false], [1781, "Yorktown", true], [1783, "Treaty of Paris", false], [1787, "Convention", true], [1788, "Ratified", false], [1791, "Bill of Rights", true]], 125, 1763, 1793) +
    text(240, 24, "From protest to a new nation, 1765–1791", label("fg-ta", "middle", 14)) + text(240, 232, "Articles of Confederation (1781) → Constitution (1787)", label("fg-tm", "middle", 11)),
    "A timeline of the American founding from the Stamp Act in 1765 through the Declaration of Independence, Yorktown, the Constitutional Convention and the Bill of Rights in 1791", { w: 480, h: 246 });
  const greatCompromise = FG.svg(
    rect(30, 40, 170, 110, "fg-fill-a", 10) + text(115, 62, "Virginia Plan", label("fg-ta", "middle", 14)) + text(115, 86, "representation by", label("fg-t", "middle", 12)) + text(115, 102, "population", label("fg-tb", "middle", 13)) + text(115, 126, "(favors large states)", label("fg-tm", "middle", 10)) +
    rect(280, 40, 170, 110, "fg-fill-b", 10) + text(365, 62, "New Jersey Plan", label("fg-ta", "middle", 14)) + text(365, 86, "equal representation", label("fg-t", "middle", 12)) + text(365, 102, "for each state", label("fg-tb", "middle", 13)) + text(365, 126, "(favors small states)", label("fg-tm", "middle", 10)) +
    arrow(115, 154, 200, 188, "fg-ink") + arrow(365, 154, 280, 188, "fg-ink") + rect(150, 188, 180, 48, "fg-fill-c", 10) + text(240, 208, "Great Compromise", label("fg-tc", "middle", 13)) + text(240, 226, "House: population · Senate: 2 per state", label("fg-t", "middle", 10)),
    "The Virginia Plan and the New Jersey Plan combining into the Great Compromise: a House by population and a Senate with two seats per state", { w: 480, h: 250 });
  FIGURES["american-founding"] = [
    { section: "Key ideas", caption: "A timeline of the road from the Stamp Act to the Bill of Rights.", svg: founding },
    { section: "Worked examples", caption: "The Great Compromise gave large states a House by population and small states an equal Senate.", svg: greatCompromise },
  ];

  const coalFig = (() => {
    const c = chart({ x: [1780, 1920], y: [0, 260], pad: { l: 52, r: 16, t: 16, b: 44 } });
    const data = [[1800, 11], [1850, 50], [1870, 112], [1900, 225]];
    return c.wrap(c.axes({ xlabel: "year", ylabel: "coal output (million tonnes)", origin: false, xticks: [[1800], [1850], [1900]], yticks: [[50], [100], [200]] }) + c.curve((x) => 11 * Math.exp((Math.log(225 / 11) / 100) * (x - 1800)), "fg-a", { from: 1800, to: 1900 }) + data.map(([x, v]) => c.point(x, v) + c.text(x + 2, v + 14, `${v}`, label("fg-tm", "start", 11))).join("") +
      c.text(1786, 232, "Britain's coal output (approximate)", label("fg-ta", "start", 13)) + c.text(1786, 212, "more than 20× in 100 years", label("fg-tm", "start", 12)),
      "Britain's approximate coal output rising from about 11 million tonnes in 1800 to about 225 million tonnes in 1900");
  })();
  const inventions = FG.svg(
    timeline([[1764, "Spinning jenny", true], [1769, "Watt's engine", false], [1785, "Power loom", true], [1807, "Steamboat", false], [1830, "Liverpool–Manchester rail", true], [1856, "Bessemer steel", false], [1879, "Electric light", true]], 125, 1760, 1885) +
    text(240, 24, "Key inventions of the Industrial Revolution", label("fg-ta", "middle", 14)) + text(240, 232, "Each invention built on earlier ones: coal and iron, then steam, then railways and steel", label("fg-tm", "middle", 11)),
    "A timeline of the spinning jenny, Watt's steam engine, the power loom, the steamboat, the Liverpool to Manchester railway, Bessemer steel and the electric light", { w: 480, h: 246 });
  FIGURES["industrial-revolution"] = [
    { section: "Key ideas", caption: "Fuel for the machines: Britain's coal output grew more than twentyfold in a century.", svg: coalFig },
    { section: "Worked examples", caption: "One invention led to the next, from textile machines to steam, railways and steel.", svg: inventions },
  ];

  const wars = FG.svg(
    rect(20, 50, 200, 90, "fg-fill-a", 10) + text(120, 72, "Triple Entente", label("fg-ta", "middle", 14)) + text(120, 96, "Britain · France · Russia", label("fg-t", "middle", 11)) + text(120, 116, "(+ later Italy, USA)", label("fg-tm", "middle", 10)) +
    rect(260, 50, 200, 90, "fg-fill-b", 10) + text(360, 72, "Central Powers", label("fg-ta", "middle", 14)) + text(360, 96, "Germany · Austria-Hungary", label("fg-t", "middle", 11)) + text(360, 116, "Ottoman Empire · Bulgaria", label("fg-tm", "middle", 10)) +
    text(240, 24, "World War I: two alliance blocs, 1914–1918", label("fg-ta", "middle", 14)) + arrow(222, 95, 258, 95, "fg-ink") + arrow(258, 105, 222, 105, "fg-ink") +
    text(240, 176, "June 28, 1914: assassination in Sarajevo", label("fg-t", "middle", 12)) + text(240, 196, "Austria-Hungary → Serbia · Russia → Germany → France, Belgium → Britain", label("fg-tm", "middle", 11)) + text(240, 220, "alliances turned a regional crisis into a world war", label("fg-tb", "middle", 12)),
    "The two alliance blocs of World War I, the Triple Entente and the Central Powers, and the chain of declarations that followed the assassination in Sarajevo", { w: 480, h: 236 });
  const deaths = (() => {
    const c = chart({ x: [0, 3], y: [0, 100], pad: { l: 56, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ ylabel: "deaths (millions, approximate)", origin: false, yticks: [[20], [50], [80]] }) + c.rect(0.35, 0, 1.15, 18, "fg-fill-a") + c.rect(1.65, 0, 2.45, 77, "fg-fill-b") +
      c.text(0.75, 24, "≈ 15–20", label("fg-t", "middle", 13)) + c.text(2.05, 83, "≈ 70–85", label("fg-t", "middle", 13)) + c.text(0.75, -7, "World War I", label("fg-ta", "middle", 12)) + c.text(2.05, -7, "World War II", label("fg-tb", "middle", 12)) + c.text(1.5, 97, "WWII killed about four times as many people", label("fg-tm", "middle", 11)),
      "A bar chart comparing the approximate number of deaths in World War I, about 15 to 20 million, with World War II, about 70 to 85 million");
  })();
  FIGURES["world-wars"] = [
    { section: "Key ideas", caption: "Interlocking alliances turned the Sarajevo assassination into a world war.", svg: wars },
    { section: "Worked examples", caption: "World War II was far deadlier than World War I; the numbers are approximate estimates.", svg: deaths },
  ];

  const branches = FG.svg(
    rect(30, 36, 130, 62, "fg-fill-a", 10) + text(95, 60, "Legislative", label("fg-ta", "middle", 14)) + text(95, 78, "Congress: makes laws", label("fg-t", "middle", 10)) +
    rect(175, 130, 130, 62, "fg-fill-b", 10) + text(240, 154, "Executive", label("fg-tb", "middle", 14)) + text(240, 172, "President: enforces", label("fg-t", "middle", 10)) +
    rect(320, 36, 130, 62, "fg-fill-c", 10) + text(385, 60, "Judicial", label("fg-tc", "middle", 14)) + text(385, 78, "Courts: interpret", label("fg-t", "middle", 10)) +
    arrow(165, 56, 315, 56, "fg-ink") + text(240, 48, "confirms judges, can impeach", label("fg-tm", "middle", 9)) + arrow(315, 78, 165, 78, "fg-ink") + text(240, 92, "can strike down laws", label("fg-tm", "middle", 9)) +
    arrow(130, 100, 195, 128, "fg-ink") + text(120, 122, "can override a veto", label("fg-tm", "end", 9)) + arrow(215, 128, 150, 100, "fg-ink") + text(262, 120, "vetoes bills", label("fg-tm", "start", 9)) +
    arrow(340, 100, 290, 128, "fg-ink") + text(364, 128, "judges can rule", label("fg-tm", "start", 9)) + text(364, 140, "actions unlawful", label("fg-tm", "start", 9)) + arrow(270, 128, 335, 100, "fg-ink") + text(250, 214, "President appoints judges", label("fg-tm", "middle", 9)) +
    text(240, 20, "Three branches, with checks and balances", label("fg-ta", "middle", 14)) + text(240, 238, "Each branch can limit the power of the others", label("fg-t", "middle", 12)),
    "A diagram of the legislative, executive and judicial branches with arrows showing how each can check the others", { w: 480, h: 250 });
  const billFlow = (() => {
    const steps = [["Bill introduced", "fg-fill-a"], ["Committee review", "fg-fill-a"], ["House passes", "fg-fill-b"], ["Senate passes (same text)", "fg-fill-b"], ["President signs or vetoes", "fg-fill-c"]];
    let inner = text(240, 18, "How a bill becomes a law", label("fg-ta", "middle", 14));
    steps.forEach(([t, cls], i) => { const y = 30 + i * 40; inner += rect(130, y, 220, 30, cls, 8) + text(240, y + 20, t, label("fg-t", "middle", 12)); if (i < 4) inner += arrow(240, y + 31, 240, y + 40, "fg-ink"); });
    inner += text(365, 232 - 18, "→ law", label("fg-tc", "start", 13)) + path("M350,215 C420,215 420,115 352,115", "fg-b") + text(430, 160, "veto: back to", label("fg-tb", "middle", 10)) + text(430, 172, "Congress, ⅔ vote", label("fg-tb", "middle", 10)) + text(430, 184, "in each house", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A flow chart of how a bill becomes a law: introduction, committee, House vote, Senate vote and the President's signature or veto, with a veto override by two-thirds of each house", { w: 480, h: 246 });
  })();
  FIGURES["us-government"] = [
    { section: "Key ideas", caption: "Each branch can limit the others, which spreads power around.", svg: branches },
    { section: "Worked examples", caption: "A bill must pass both houses in the same form and then be signed, or a veto must be overridden by two thirds.", svg: billFlow },
  ];
})();
