// Built-in topics (Computer Science, high school, batch 6: the internet and the web): how the
// internet works, HTML and CSS, cybersecurity basics, digital privacy.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  // Fenced blocks: HTML, CSS or Python code, or plain text (one string per line).
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const html = (...lines) => block("html", ...lines);
  const css = (...lines) => block("css", ...lines);
  const python = (...lines) => block("python", ...lines);

  TOPICS.push(
    {
      id: "how-the-internet-works-ip-dns-packets",
      subject: "Computer Science",
      stage: "High school",
      title: "How the Internet Works",
      keywords: ["how does the internet work", "what is an ip address", "what is dns", "how does dns work", "what is a packet", "domain name system dns lookup", "packets and routers", "what happens when you type a url", "http request and response", "internet protocol tcp ip", "client and server", "bandwidth and latency", "ipv4 and ipv6"],
      intro: [
        "The **internet** is a worldwide network of networks: millions of computers, phones and servers connected by cables, fiber optics, radio and satellites. It is not one machine or one company; it is an agreement about how to talk to each other, so any device can reach any other.",
        "The **web** is just one service that runs on the internet (along with email, video calls and games). A **browser** is a program that asks web servers for pages, and a **server** is a computer that answers.",
        "Everything on the internet depends on a few ideas: every device has an **address**, messages are cut into small **packets**, **routers** pass packets along, and shared rules called **protocols** make it all work.",
      ],
      key: [
        "**IP address:** a number that identifies a device on a network, like a postal address. IPv4 addresses have four numbers from $0$ to $255$, such as `203.0.113.7`; that is $32$ bits, about $4.3$ billion addresses. IPv6 uses $128$ bits to provide far more.",
        "**Domain name and DNS:** people use names like `example.com`; the **Domain Name System** is a lookup service that turns the name into an IP address.",
        "**Packets:** a message or file is cut into small pieces (often about $1500$ bytes each). Each packet carries the address it is going to and a number saying where it fits.",
        "**Routers:** devices that read each packet's destination and pass it to the next router toward it. Packets may take different routes.",
        "**Protocols:** agreed rules. **TCP/IP** moves packets and puts them back in order (resending any that are lost), and **HTTP** (**HTTPS** when encrypted) is how a browser and a web server exchange pages.",
        "**Bandwidth and latency:** bandwidth is how much data can be moved per second (like the width of a pipe); latency is the delay before data starts to arrive (like the length of the pipe).",
      ],
      theory: [
        "**Why packets?** Sending a file as one long stream would tie up a connection and a single error would ruin all of it. Small packets let many people share the same links, let routers choose free routes, and mean only a lost packet needs to be sent again. This design is called **packet switching**.",
        "**Layers.** Networking is built in layers, each doing one job and hiding the details from the layer above: physical links (cables, radio), the internet layer (IP addresses and routing), the transport layer (TCP puts packets back in order) and the application layer (HTTP for the web, SMTP for email). A web page does not need to know whether the link is Wi-Fi or fiber.",
        "**Client and server.** Your device is the **client**: it asks. A **server** listens for requests and replies. Large websites spread their work over many servers in different places so that a request can be answered close to you.",
        "**Reliable over an unreliable network.** Packets can be lost, delayed or arrive out of order. TCP numbers the packets, the receiver acknowledges the ones that arrive, and the sender repeats any that are missing, so the web page appears complete even though the network itself guarantees nothing.",
      ],
      proofs: [
        "**What happens when you open a web page.** Typing `https://example.com/photos` starts these steps: (1) the browser asks DNS for the IP address of `example.com` and gets, say, `203.0.113.7`; (2) it opens a connection to that address; (3) it sends an HTTP request, `GET /photos`; (4) the server sends back a response containing the page (in packets); (5) the browser puts the packets together and draws the page, then asks for the images and style files the page mentions.",
        "**An address is a number written in pieces.** The IPv4 address `192.168.1.1` is four numbers from $0$ to $255$, each stored in one byte, so in binary it is `11000000.10101000.00000001.00000001`. Four bytes make $32$ bits, so there are $2^{32}=4{,}294{,}967{,}296$ possible addresses. That is fewer than the number of devices now in use, which is why IPv6, with $2^{128}\\approx3.4\\times10^{38}$ addresses, was created.",
        "**Splitting a file into packets.** A $10$ MB file is $10{,}000{,}000$ bytes. If each packet carries about $1460$ bytes of the file, the file needs $\\frac{10{,}000{,}000}{1460}=6849.3$, so $6850$ packets. Each is numbered, so the receiver can put them in order even if packet $2$ arrives after packet $3$.",
        "**Download time.** A connection with $100$ megabits per second moves $\\frac{100}{8}=12.5$ megabytes per second. A $10$ MB file takes $\\frac{10}{12.5}=0.8$ seconds at full speed. The extra delay in practice comes from latency and sharing the link.",
        "**Why latency has a floor.** Light in fiber travels about $200{,}000$ km per second. A server $5000$ km away is $\\frac{5000}{200{,}000}=0.025$ s, that is $25$ ms, one way, so a round trip cannot be less than $50$ ms. Faster equipment cannot beat the speed of light, which is why companies put servers near users.",
        "**Round trips add up.** If a page needs $10$ requests one after another and each round trip takes $50$ ms, the delay alone is $10\\times50=500$ ms, half a second, before counting any download time. Browsers open several connections at once, and newer versions of HTTP send many requests together, to avoid this.",
        "**Reading a URL.** In `https://www.example.com:443/photos/cat.html?size=large`, `https` is the protocol, `www.example.com` is the host name (found through DNS), `443` is the port (the usual port for HTTPS, often left out), `/photos/cat.html` is the path to the resource and `size=large` is extra information sent to the server (the query).",
      ],
      example: [
        "**Sending a message to a friend.** Your message is split into packets, each addressed to your friend's device; routers pass them along different routes; at the other end TCP puts them in order. The message appears whole, usually within a fraction of a second.",
        "**Why a name is easier than a number.** Remembering `example.com` is easy; remembering `203.0.113.7` is not. DNS is like a phone book that turns names into numbers, and the number behind a name can change without you noticing.",
        "**Checking the delay.** The `ping` command measures the round-trip time to a server. A result of $30$ ms to a nearby server and $180$ ms to one on another continent shows how distance sets latency.",
      ],
      mistakes: [
        "Thinking the internet and the web are the same thing. The web is one service that uses the internet.",
        "Believing a message travels as a single piece along one fixed route; it is cut into packets that may take different routes.",
        "Confusing bandwidth (how much per second) with latency (how long before it starts). A fast connection can still have high delay.",
        "Thinking a web address is the same as the IP address. The name is looked up through DNS.",
        "Assuming HTTPS means a website is trustworthy. It means the connection is encrypted, not that the site is honest.",
        "Thinking \"the cloud\" is not anywhere. It is other people's computers in data centers.",
      ],
      formulas: [
        "IPv4: $32$ bits, $2^{32}=4{,}294{,}967{,}296$ addresses; IPv6: $128$ bits",
        "packets needed $=\\lceil\\text{file size}\\div\\text{bytes per packet}\\rceil$",
        "transfer time $=\\frac{\\text{size}}{\\text{bandwidth}}$; bits $\\div8=$ bytes",
        "one-way delay $\\geq\\frac{\\text{distance}}{200{,}000\\text{ km/s}}$ in fiber",
        "DNS: name $\\to$ IP address; HTTP: request and response",
      ],
      deep: {
        intro: [
          "**DNS in more detail.** DNS is a distributed hierarchy. Your device asks a **resolver**, which may ask a **root** server (where to find `.com`), then a `.com` server (where to find `example.com`), then the server for `example.com` itself. Answers are **cached** so that most lookups are answered instantly.",
          "**Reliable delivery and congestion.** TCP slows down when it notices packets being lost, since lost packets usually mean the network is crowded. This shared behavior is why the internet does not collapse under heavy load.",
          "**Encryption in transit.** HTTPS wraps HTTP in **TLS**. The browser and server agree on a secret key using public-key cryptography, then use it to encrypt everything, so someone watching the network sees only scrambled data.",
        ],
        key: [
          "**Caching:** remembering recent DNS answers.",
          "**Congestion control:** TCP slows down when packets are lost.",
          "**TLS:** the encryption used by HTTPS.",
        ],
        example: [
          "**DNS hierarchy.** For `www.example.com` the lookup goes root, then `.com`, then `example.com`: about $4$ servers to consult the first time, and none after the answer is cached.",
          "**Lost packet.** If packet $4$ of $10$ does not arrive, the receiver never acknowledges it, and the sender resends it after a short wait; the page still arrives complete.",
          "**IPv6.** An IPv6 address looks like `2001:db8::1`, written in hexadecimal; the block `2001:db8::/32` is reserved for documentation.",
        ],
        mistakes: [
          "Assuming each DNS lookup goes all the way to the top; most are answered from a cache.",
          "Thinking that a packet lost on the internet means the file is damaged; TCP repairs it.",
          "Believing encryption hides who you are talking to; it hides the contents, not the destination address.",
        ],
        formulas: [
          "DNS: resolver $\\to$ root $\\to$ top-level domain $\\to$ site's server",
          "TCP: number, acknowledge, resend",
          "HTTPS = HTTP + TLS",
        ],
      },
      quiz: [
        mc("Basics", "An IP address is", "a number that identifies a device on a network", ["a type of website", "a kind of password", "a web browser"], "Like a postal address."),
        mc("Basics", "DNS is used to", "turn a domain name into an IP address", ["encrypt messages", "store web pages", "make the connection faster"], "It works like a phone book."),
        mc("Key ideas", "A big file sent over the internet is", "cut into small numbered packets", ["sent as one piece", "sent only by satellite", "compressed to zero"], "Packets may take different routes."),
        mc("Key ideas", "Latency is", "the delay before data starts to arrive", ["the amount of data per second", "the size of a file", "the number of routers"], "Bandwidth is the amount per second."),
        mc("Worked examples", "How many IPv4 addresses are possible?", "about $4.3$ billion", ["about $65{,}000$", "about $1$ million", "about $340$ undecillion"], "$2^{32}$."),
        mc("Worked examples", "At $100$ Mb/s, a $10$ MB file takes about", "$0.8$ seconds", ["$8$ seconds", "$80$ seconds", "$0.08$ seconds"], "$100$ Mb/s is $12.5$ MB/s."),
        mc("Worked examples", "A server $5000$ km away has a minimum round-trip time of about", "$50$ ms", ["$5$ ms", "$500$ ms", "$5$ s"], "$2\\times25$ ms in fiber.", true),
        mc("Theory and proofs", "Why does the internet use packets?", "many users can share links, and only lost packets are resent", ["it makes files smaller", "it hides the data", "it avoids routers"], "Packet switching."),
        mc("Theory and proofs", "TCP puts packets back in order by", "numbering them and resending missing ones", ["encrypting them", "making them bigger", "using only one route"], "It makes an unreliable network reliable."),
        mc("Theory and proofs", "In `https://www.example.com/photos/cat.html`, `/photos/cat.html` is the", "path to the resource", ["protocol", "host name", "port"], "It tells the server which page.", true),
        mc("Common mistakes", "The internet and the web are", "not the same: the web is one service on the internet", ["the same thing", "two kinds of browser", "owned by one company"], "Email and games use the internet too."),
        mc("Common mistakes", "A website with HTTPS", "has an encrypted connection, but may still be dishonest", ["is always safe", "is run by the government", "cannot be copied"], "Encryption is not trust."),
        mc("Common mistakes", "A fast connection (high bandwidth) can still be", "slow to respond if latency is high", ["impossible", "free", "unencrypted"], "Distance sets latency.", true),
        mc("Quick reference", "Which protocol do browsers use to ask for web pages?", "HTTP or HTTPS", ["DNS", "SMTP", "ping"], "Request and response."),
        mc("Quick reference", "Routers", "pass packets along toward their destination", ["store your passwords", "draw web pages", "translate names"], "They read the destination address."),
      ],
    },
    {
      id: "html-and-css-basics-web-pages",
      subject: "Computer Science",
      stage: "High school",
      title: "HTML and CSS Basics",
      keywords: ["html tags and elements", "css selectors and properties", "html page structure", "css box model", "how to make a web page", "html links and images", "html headings and lists", "css colors and fonts", "html and css", "what is html"],
      intro: [
        "Every web page you see is built from three languages. **HTML** (HyperText Markup Language) describes the **content and structure**: headings, paragraphs, links, images. **CSS** (Cascading Style Sheets) describes the **appearance**: colors, fonts, spacing, layout. **JavaScript** makes the page **interactive**. This guide covers the first two.",
        "HTML is not a programming language, because it makes no decisions or loops; it is a **markup** language that labels the parts of a page. The browser reads the HTML and draws the page.",
        "You can make a page with a text editor: save a file ending in `.html` and open it in a browser.",
      ],
      key: [
        "**Element:** most elements have an opening tag, content and a closing tag, such as `<p>Hello</p>`. Elements can be nested inside each other.",
        "**Attributes** give extra information inside the opening tag: `<a href='https://example.com'>a link</a>` and `<img src='cat.jpg' alt='A grey cat'>`. The `alt` text describes the image for people who cannot see it.",
        "**Page structure:** `<html>` contains a `<head>` (the title and settings) and a `<body>` (everything the reader sees).",
        "**Common elements:** headings `<h1>` to `<h6>`, paragraphs `<p>`, lists `<ul>` (bullets) and `<ol>` (numbers) with `<li>` items, links `<a>`, images `<img>`, and `<div>` and `<span>` as generic containers.",
        "**CSS rule:** a **selector** says what to style and the declarations in braces say how: `p { color: blue; font-size: 18px; }`.",
        "**Box model:** every element is a box with content, then **padding**, then a **border**, then **margin**.",
      ],
      theory: [
        "**Separate content from style.** Keeping HTML for meaning and CSS for looks means you can change the whole appearance of a site by editing one stylesheet, and a page works with different screens and for people using screen readers. Use `<h1>` because something is a main heading, not because you want big text.",
        "**Semantic HTML.** Elements such as `<header>`, `<nav>`, `<main>`, `<article>` and `<footer>` say what each part is for. Search engines and assistive software use these meanings, so a page is easier to find and to use.",
        "**The cascade and specificity.** Several rules may apply to one element. When they conflict, the more specific selector wins (an id beats a class, a class beats a tag), and for equal specificity the **later** rule wins. This \"cascading\" is what the C in CSS stands for.",
        "**The document tree.** Nesting makes HTML a **tree**: `<html>` is the root, with `<head>` and `<body>` as children, and so on. The browser builds this tree (the DOM), and CSS selectors and JavaScript both work by finding parts of it.",
      ],
      proofs: [
        "**A complete page.**\n" + html("<!DOCTYPE html>", "<html>", "  <head>", "    <title>My Page</title>", "  </head>", "  <body>", "    <h1>Hello</h1>", "    <p>This is my first page.</p>", "  </body>", "</html>") + "The title appears on the browser tab, and the heading and paragraph appear on the page. Each opening tag is closed in the reverse order it was opened.",
        "**Links and images.**\n" + html("<p>Visit <a href='https://example.com'>this site</a>.</p>", "<img src='cat.jpg' alt='A grey cat on a sofa'>") + "The text between the `<a>` tags is clickable and goes to the address in `href`. The `<img>` tag has no closing tag, and `alt` is read aloud by screen readers and shown if the picture cannot load.",
        "**A list.**\n" + html("<ul>", "  <li>Apples</li>", "  <li>Pears</li>", "</ul>") + "This shows two bullet points. Changing `ul` to `ol` numbers them $1$ and $2$ instead.",
        "**A CSS rule.**\n" + css("h1 {", "  color: #3b5bdb;", "  font-size: 32px;", "}", "", ".note {", "  background-color: #fff3bf;", "  padding: 10px;", "}") + "The first rule styles every `<h1>`. The second styles every element with `class='note'`. A color like `#3b5bdb` is three hexadecimal bytes, red `3b`, green `5b` and blue `db`, the same scheme as the data representation guide.",
        "**The box model arithmetic.** For a box with `width: 200px`, `padding: 10px` and `border: 2px`, the visible box is $200+10\\cdot2+2\\cdot2=224$ pixels wide (padding and border are added on both sides). With a `margin` of $15$ pixels on each side, the box uses $224+15\\cdot2=254$ pixels of the row. Adding up the layers is how you work out why something does not fit.",
        "**The cascade in action.**\n" + css("p { color: black; }", ".note { color: green; }", "p { color: red; }") + "A `<p class='note'>` is green: the class `.note` is more specific than the tag `p`, so it wins over both `p` rules. A plain `<p>` is red, because the later `p` rule overrides the earlier one.",
        "**The page as a tree.** The page above has `<html>` at the top with two children, `<head>` and `<body>`. `<head>` has one child, `<title>`; `<body>` has two children, `<h1>` and `<p>`. A selector such as `body p` means \"a `<p>` somewhere inside `<body>`\", following branches of this tree.",
      ],
      example: [
        "**A simple profile page.** An `<h1>` for the name, a `<p>` with a short description, an `<img>` with a photo and `alt`, and a `<ul>` of hobbies. Then a CSS file sets the font and colors for the whole page.",
        "**Linking a stylesheet.** `<link rel='stylesheet' href='style.css'>` inside `<head>` loads the rules from the file `style.css`, so many pages can share one style.",
        "**Why alt text matters.** A blind visitor using a screen reader hears \"A grey cat on a sofa\" instead of nothing, and the text is also shown if the image fails to download.",
      ],
      mistakes: [
        "Forgetting a closing tag (or closing tags in the wrong order), which makes the page break in confusing ways.",
        "Using headings only to make text bigger instead of to show structure; use CSS for size.",
        "Leaving out `alt` on images.",
        "Writing CSS without the semicolon after each declaration, so the next line is ignored.",
        "Forgetting that padding and border add to the width of a box.",
        "Expecting HTML to run instructions or calculate; it only describes content.",
      ],
      formulas: [
        "`<tag attribute='value'>content</tag>`",
        "`selector { property: value; }`",
        "box width $=$ content $+$ $2\\times$ padding $+$ $2\\times$ border (margin extra)",
        "specificity: id $>$ class $>$ tag; later rule wins on a tie",
        "color `#RRGGBB`: two hexadecimal digits each for red, green and blue",
      ],
      deep: {
        intro: [
          "**Layout with flexbox and grid.** Modern CSS has two layout systems. **Flexbox** arranges items in a row or column and shares out the space; **grid** arranges items in rows and columns at once. They replaced older tricks that used tables and floats.",
          "**Responsive design.** A page should work on a phone and on a wide monitor. Percentages, flexible layouts and **media queries** such as `@media (max-width: 600px) { ... }` change the style for small screens.",
          "**Accessibility.** Good pages work with keyboards and screen readers: proper headings, `alt` text, labels on form fields and enough color contrast. Accessibility is a requirement in many places and helps everyone.",
        ],
        key: [
          "**Flexbox:** one-direction layout, `display: flex`.",
          "**Media query:** a CSS rule that applies only for certain screen sizes.",
          "**Contrast:** text must stand out from its background.",
        ],
        example: [
          "**Flexbox.** `nav { display: flex; gap: 12px; }` puts the links in a row with $12$ pixels between them.",
          "**Media query.** `@media (max-width: 600px) { .menu { display: none; } }` hides the menu on screens narrower than $600$ pixels.",
          "**Percent widths.** `width: 50%` makes a box half as wide as its container, whatever the screen size.",
        ],
        mistakes: [
          "Fixing widths in pixels so the page overflows on a phone.",
          "Hiding information with color only, which people with color blindness cannot see.",
          "Using images of text instead of real text.",
        ],
        formulas: [
          "`display: flex` for rows and columns of items",
          "`@media (max-width: 600px)` for small screens",
          "`width: 50%` is relative to the container",
        ],
      },
      quiz: [
        mc("Basics", "HTML describes a page's", "content and structure", ["colors and fonts", "interactive behavior", "network address"], "CSS handles the look."),
        mc("Basics", "CSS is used for", "the appearance of a page", ["storing data", "sending email", "naming computers"], "Colors, fonts and spacing."),
        mc("Key ideas", "What does `alt` in an `<img>` tag provide?", "a text description of the image", ["the image's size", "a link", "a border"], "Screen readers read it aloud."),
        mc("Key ideas", "Which tag makes a link?", "`<a href='...'>`", ["`<link>`", "`<url>`", "`<go>`"], "The `href` holds the address."),
        mc("Worked examples", "A box has `width: 200px`, `padding: 10px` and `border: 2px`. How wide is the visible box?", "$224$ pixels", ["$200$ pixels", "$212$ pixels", "$214$ pixels"], "$200+20+4$."),
        mc("Worked examples", "Given `p { color: black; }`, `.note { color: green; }` and `p { color: red; }`, a `<p class='note'>` is", "green", ["black", "red", "blue"], "A class is more specific than a tag."),
        mc("Worked examples", "In `#3b5bdb`, the part `5b` is the", "green amount", ["red amount", "blue amount", "transparency"], "Red, green, blue in order.", true),
        mc("Theory and proofs", "Why keep HTML and CSS separate?", "you can change the appearance of a whole site by editing the stylesheet", ["HTML cannot contain text", "CSS runs faster", "browsers require it"], "Content stays the same."),
        mc("Theory and proofs", "When two CSS rules conflict and are equally specific, the", "later one wins", ["earlier one wins", "longer one wins", "browser picks at random"], "That is the \"cascade\"."),
        mc("Theory and proofs", "HTML nesting forms a", "tree", ["table", "loop", "queue"], "`<html>` is the root.", true),
        mc("Common mistakes", "A missing closing tag usually", "breaks the layout of the page", ["has no effect", "deletes the file", "makes it faster"], "Tags must be closed in order."),
        mc("Common mistakes", "Using `<h1>` just to get big text is a mistake because", "headings should show structure, and CSS sets size", ["`<h1>` cannot be styled", "it is slow", "it is not valid"], "Use CSS for appearance."),
        mc("Common mistakes", "HTML is best described as", "a markup language, not a programming language", ["a programming language", "a database", "a browser"], "It has no loops or decisions.", true),
        mc("Quick reference", "Which makes a bulleted list?", "`<ul>` with `<li>` items", ["`<ol>` alone", "`<p>` with dots", "`<list>`"], "`<ol>` is numbered."),
        mc("Quick reference", "In CSS the part `color: red;` is called a", "declaration", ["selector", "tag", "attribute"], "A property and a value."),
      ],
    },
    {
      id: "cybersecurity-basics-passwords-phishing-encryption",
      subject: "Computer Science",
      stage: "High school",
      title: "Cybersecurity Basics",
      keywords: ["cybersecurity basics", "phishing emails and scams", "strong password length and randomness", "two factor authentication", "malware viruses and ransomware", "caesar cipher encryption", "social engineering attacks", "security updates and backups", "confidentiality integrity availability", "how hackers steal accounts", "what is phishing", "how to make a strong password", "how to create a strong password", "what is ransomware", "what is a password manager"],
      intro: [
        "**Cybersecurity** is protecting computers, accounts and data from people who should not have access. It matters because so much of life (money, messages, schoolwork, health records) is stored and sent digitally.",
        "Most successful attacks do not break clever technology; they trick a person (**social engineering**) or use a weakness that was already fixed in an update, a weak password or the same password reused. So good habits protect you far more than technical skill.",
        "Security is about reducing risk, not removing it: you cannot be perfectly safe, but a few simple habits stop most attacks.",
      ],
      key: [
        "**CIA triad:** security protects **confidentiality** (only the right people see data), **integrity** (data is not changed without permission) and **availability** (the data and services work when needed).",
        "**Phishing:** a fake message (email, text, website) that tricks you into giving a password or money, or into opening something harmful. Warning signs: urgency, threats, strange sender addresses, unexpected attachments, links that do not match the real site.",
        "**Malware:** harmful software, such as **viruses**, **spyware** and **ransomware** (which locks your files until you pay).",
        "**Strong passwords:** long, unique for each account, and not guessable. A **password manager** remembers them for you.",
        "**Multi-factor authentication (MFA):** a password plus something else (a code from your phone, a security key), so a stolen password alone is not enough.",
        "**Updates, backups and encryption:** install updates (they fix known holes), keep **backups** of important files, and use encryption such as HTTPS to hide data in transit.",
      ],
      theory: [
        "**Why length beats cleverness.** Attackers try huge numbers of guesses, so what matters is how many possibilities there are. Each extra character multiplies the number of possible passwords, so a longer password is much harder to guess than a short one with a few symbols.",
        "**Never reuse passwords.** When a company is hacked and its password list leaks, attackers try the same email and password on other sites (**credential stuffing**). If you reuse a password, one leak opens many accounts.",
        "**How sites store passwords.** A well-built site does not store your password; it stores a **hash**, a scrambled fingerprint made by a one-way function. When you log in, it hashes what you typed and compares. A leaked list of hashes is much harder to use than a list of passwords.",
        "**Encryption.** Encryption scrambles data using a **key** so that only someone with the right key can read it. Old methods like the **Caesar cipher** are easy to break, while modern methods such as AES are secure against any known attack when used correctly.",
      ],
      proofs: [
        "**Counting passwords.** A $6$-digit PIN has $10^6=1{,}000{,}000$ possibilities. A password of $8$ lowercase letters has $26^8=208{,}827{,}064{,}576$, about $2.1\\times10^{11}$. With upper and lower case and digits ($62$ symbols) it is $62^8\\approx2.2\\times10^{14}$. With $12$ characters from $94$ typeable symbols it is $94^{12}\\approx4.8\\times10^{23}$.",
        "**How long would guessing take?** Suppose an attacker can try $10^{10}$ guesses per second. The PIN takes $10^{6}/10^{10}=0.0001$ s. $8$ lowercase letters take about $21$ seconds. $8$ mixed characters ($62^8$) take about $6$ hours. $12$ random characters ($94^{12}$) take $\\frac{4.8\\times10^{23}}{10^{10}}=4.8\\times10^{13}$ seconds, about $1.5$ million years. Length makes the difference.",
        "**A Caesar cipher.** It shifts each letter forward by a fixed number. With a shift of $3$, HELLO becomes KHOOR. In Python:\n" + python("def caesar(text, shift):", "    result = ''", "    for ch in text:", "        if ch.isalpha():", "            result += chr((ord(ch) - 65 + shift) % 26 + 65)", "        else:", "            result += ch", "    return result", "", "print(caesar('HELLO', 3))", "print(caesar('KHOOR', -3))") + "The output is `KHOOR` and then `HELLO`: shifting back by $3$ decrypts it. It is easy to break because there are only $25$ possible shifts to try.",
        "**Why MFA helps.** Suppose a thief steals your password. With only a password they log in. With MFA they also need the code from your phone, which changes every $30$ seconds. A code with $6$ digits has $10^6$ possibilities, and the thief gets only a few guesses before being locked out, so a stolen password alone is useless.",
        "**Spotting a phishing message.** An email says: \"Your account will be closed in $24$ hours! Click here to confirm your password\", from `support@examp1e-bank.com`. Warning signs: urgency, a request for a password, and a sender domain that uses the digit `1` in place of the letter `l`. The safe response is to ignore the link and go to the bank's site by typing its address yourself.",
        "**The $3$-$2$-$1$ backup rule.** Keep $3$ copies of important data, on $2$ different kinds of storage, with $1$ copy kept somewhere else (offsite or in the cloud). If ransomware locks your computer, the offsite copy lets you recover without paying.",
        "**Why updates matter.** A weakness found in software is published once it is fixed. Attackers then scan for computers that have not installed the fix. Installing updates promptly closes holes that attackers already know about.",
      ],
      example: [
        "**Choosing a good password.** Four unrelated random words, such as `maple-orbit-quiet-seven`, is long, easy to remember and hard to guess. A short password like `P@ssw0rd!` looks complex but is on every attacker's list.",
        "**Reporting a suspicious text.** A message claims to be a delivery company and asks you to pay a small fee through a link. Rather than clicking, you check the delivery in the real app or website, and delete or report the message.",
        "**Public Wi-Fi.** A website that uses HTTPS stays encrypted even on public Wi-Fi, but passwords and private information should not be entered on sites without the padlock.",
      ],
      mistakes: [
        "Reusing the same password for many accounts.",
        "Choosing a short password with a symbol swapped in (`P@ssw0rd`), which is not strong.",
        "Clicking a link in an unexpected message instead of going to the site directly.",
        "Sharing a verification code with anyone, even someone who claims to be from the company.",
        "Delaying updates, or ignoring backups until something goes wrong.",
        "Believing that you are too unimportant to be targeted. Most attacks are automated and aimed at everyone.",
      ],
      formulas: [
        "number of passwords $=(\\text{symbols})^{\\text{length}}$",
        "time to guess $=\\frac{\\text{possibilities}}{\\text{guesses per second}}$",
        "CIA: confidentiality, integrity, availability",
        "Caesar cipher: shift each letter by $k$; decrypt with $-k$",
        "backups: $3$ copies, $2$ kinds of storage, $1$ offsite",
      ],
      deep: {
        intro: [
          "**Public-key cryptography.** Two people who have never met can communicate securely. Each has a **public key** (shared with everyone) and a **private key** (kept secret). Anyone can encrypt a message with your public key, but only your private key decrypts it. This is how a browser sets up HTTPS with a site it has never visited.",
          "**Hashing and salt.** A hash function maps any input to a fixed-length output and cannot be run backwards. Sites add random **salt** to each password before hashing, so two users with the same password get different hashes, and precomputed tables of hashes are useless.",
          "**Threat modeling.** Security work starts by asking who might attack, what they want and what could go wrong. A school's biggest risks (stolen accounts, ransomware) differ from a bank's, so they defend differently.",
        ],
        key: [
          "**Public and private keys:** encrypt with the public key, decrypt with the private key.",
          "**Salt:** random data added before hashing a password.",
          "**Threat model:** who, what they want, and what could go wrong.",
        ],
        example: [
          "**Salt.** If Ana and Ben both choose `maple-orbit`, adding different random salts gives different hashes, so an attacker cannot tell they chose the same password.",
          "**Public key.** You publish your public key; a friend encrypts a note with it; only you can decrypt it with your private key.",
          "**A hash changes completely.** Changing a single letter in a password gives a completely different hash, which is why a hash can check a password without revealing it.",
        ],
        mistakes: [
          "Saying that hashing is encryption. A hash cannot be reversed, but encrypted data can be decrypted with the key.",
          "Writing your own encryption instead of using a well-tested library.",
          "Sharing a private key.",
        ],
        formulas: [
          "encrypt: public key; decrypt: private key",
          "stored value $=\\text{hash}(\\text{salt}+\\text{password})$",
          "never invent your own cryptography",
        ],
      },
      quiz: [
        mc("Basics", "Phishing is", "a fake message that tricks you into giving up information", ["a type of backup", "a fast internet connection", "a kind of password"], "Often by email or text."),
        mc("Basics", "Ransomware", "locks your files until you pay", ["speeds up your computer", "backs up your data", "blocks advertisements"], "A kind of malware."),
        mc("Key ideas", "The three parts of the CIA triad are", "confidentiality, integrity and availability", ["copying, indexing and archiving", "code, internet and apps", "cookies, installs and accounts"], "Protect, trust and access."),
        mc("Key ideas", "Multi-factor authentication means logging in with", "a password plus something else, like a phone code", ["only a longer password", "the same password twice", "no password"], "A stolen password is not enough."),
        mc("Worked examples", "How many passwords are possible with $8$ lowercase letters?", "about $2.1\\times10^{11}$", ["$26\\times8=208$", "about $2.1\\times10^{4}$", "about $10^{23}$"], "$26^8$."),
        mc("Worked examples", "With a shift of $3$, HELLO becomes", "KHOOR", ["EBIIL", "IFMMP", "HELLO3"], "H to K, E to H, L to O, O to R."),
        mc("Worked examples", "An email demands your password within $24$ hours from `support@examp1e-bank.com`. The best response is to", "ignore the link and go to the bank's real site yourself", ["click quickly before the deadline", "reply with your password", "forward it to friends"], "Urgency and a lookalike address are red flags.", true),
        mc("Theory and proofs", "A longer password is stronger mainly because", "each extra character multiplies the number of possibilities", ["longer words are rarer", "computers dislike long text", "it is harder to type"], "Possibilities grow as symbols to the power of length."),
        mc("Theory and proofs", "Websites should store a password as", "a hash, not the password itself", ["plain text", "a picture", "the first letter"], "A one-way function."),
        mc("Theory and proofs", "A Caesar cipher is easy to break because", "there are only $25$ possible shifts", ["it is too long", "it uses numbers", "it needs a computer"], "An attacker tries them all.", true),
        mc("Common mistakes", "Reusing one password on many sites is dangerous because", "one leak can open all your accounts", ["it is slower", "sites refuse it", "it is expensive"], "Credential stuffing."),
        mc("Common mistakes", "Which is true about `P@ssw0rd!`?", "it is short and on attackers' lists, so it is weak", ["it is very strong", "it cannot be guessed", "it is a good example"], "Predictable substitutions."),
        mc("Common mistakes", "A caller claiming to be from your bank asks for the code just sent to your phone. You should", "never share it", ["read it out", "text it back", "post it online"], "Sharing it defeats MFA.", true),
        mc("Quick reference", "The $3$-$2$-$1$ backup rule keeps", "$3$ copies, on $2$ kinds of storage, $1$ offsite", ["$3$ passwords, $2$ keys, $1$ lock", "$3$ viruses, $2$ scans, $1$ update", "$3$ devices, $2$ users, $1$ account"], "So one disaster cannot destroy everything."),
        mc("Quick reference", "Installing software updates", "closes known security holes", ["slows the computer down on purpose", "is never necessary", "deletes your files"], "Attackers target out-of-date software."),
      ],
    },
    {
      id: "digital-privacy-footprint-tracking-data",
      subject: "Computer Science",
      stage: "High school",
      title: "Digital Privacy",
      keywords: ["digital privacy", "digital footprint", "cookies and tracking online", "personal data and metadata", "data brokers and targeted ads", "privacy settings on social media", "re identification of anonymous data", "terms of service and consent", "gdpr and coppa privacy laws", "protecting your privacy online", "how do cookies track me", "what are cookies", "what is a cookie", "what is a digital footprint", "how to keep my data private"],
      intro: [
        "**Privacy** is your ability to control what information about you is collected and who can see it. Online, almost everything you do leaves data behind: searches, purchases, locations, photos, messages and the time you spend on each page.",
        "Your **digital footprint** is the trail of data you leave. Some of it you create on purpose (a post), and some is collected without you noticing, such as cookies, your device's details and your location history.",
        "Privacy is not about hiding wrongdoing. It is about choosing what to share, with whom and for what purpose, and understanding the trade-offs of free services that are paid for with data.",
      ],
      key: [
        "**Active and passive data:** active data is what you share deliberately (posts, forms); passive data is collected as you use a service (clicks, location, device, IP address).",
        "**Cookies and trackers:** small pieces of data a site stores in your browser. **First-party** cookies belong to the site you visit (for example, keeping you logged in); **third-party** cookies and trackers come from other companies and can follow you across many sites.",
        "**Metadata:** data about data, such as who you called, when, from where and for how long, or the location and time stored in a photo. It can reveal a lot even without the contents.",
        "**Data brokers and targeted ads:** companies collect and sell profiles about people. Ads are chosen using your behavior, which is why free services collect so much data.",
        "**Privacy laws:** **COPPA** (US) limits collecting data from children under $13$; **GDPR** (European Union, $2018$) gives people rights to see, correct and delete their data; California's **CCPA** gives similar rights.",
        "**Good habits:** review privacy settings, share less, use strong passwords and MFA, think before posting (it can be copied and may stay forever), and use browser tools that block trackers.",
      ],
      theory: [
        "**Free is not free.** Many services cost nothing in money because they make money from advertising, which depends on collecting information about their users. This is a trade-off, not necessarily a bad one, but you should know you are making it.",
        "**Permanence and copies.** Once something is posted, others can copy, screenshot or share it, so deleting your own copy may not remove it. Employers, colleges and strangers may later see it. The test \"would I be fine with a stranger or a future employer seeing this?\" is a good one before posting.",
        "**Anonymous data is often not anonymous.** Removing names from a data set does not make people unidentifiable, because a few ordinary facts together can single out one person. Researchers have re-identified people in \"anonymous\" data sets by matching them with public records.",
        "**Consent and terms of service.** Apps ask you to agree to long terms. Agreeing usually permits the collection described, but the terms are rarely read. Look at what permissions an app asks for (camera, microphone, contacts, location) and refuse what it does not need.",
      ],
      proofs: [
        "**How many facts does it take to identify someone?** There are about $8$ billion people, and $\\log_2(8\\times10^9)\\approx32.9$, so about $33$ bits of information single out one person. A birth date (about $365\\times80$ possible dates, $\\log_2\\approx14.8$ bits), a ZIP code (about $42{,}000$ codes, $15.4$ bits) and gender ($1$ bit) add up to about $31.2$ bits: nearly enough, on their own, to identify most people. Studies using these three facts found that between about $63\\%$ and $87\\%$ of Americans could be singled out.",
        "**Why \"anonymous\" data can be traced.** A hospital releases records without names but with birth date, ZIP code and gender. A public voter list has names with the same three facts. Matching the two joins a name to a medical record. This kind of **linkage attack** is why privacy experts use methods such as differential privacy (see the Statistics guide on it), which adds carefully chosen noise to published results.",
        "**What a cookie does.** When you log in, the site stores a small token in a first-party cookie, so it does not ask for your password on every page. A third-party tracker on many sites can store its own cookie and recognize you on each of them: if $100$ sites each embed it, it sees your visits to all $100$ and can build a profile.",
        "**Metadata can reveal more than content.** A phone log shows the same person called a medical clinic at $9$ am, a cancer charity at $9{:}30$, and then called a relative for $40$ minutes. No conversation was recorded, yet the pattern says a lot. Photos can also store the GPS position and time, so a photo posted from home can reveal the address.",
        "**Reading a permission request.** A flashlight app asks for access to your contacts and location. A flashlight needs neither, so the request is a warning sign. Denying permissions it does not need keeps the app working while limiting what it collects.",
        "**Fingerprinting without cookies.** Even with cookies blocked, a site can combine your screen size, fonts, language, time zone and browser version. If each of $5$ settings splits people into $10$ roughly equal groups, together they distinguish $10^5=100{,}000$ groups, enough to recognize a device fairly well. Privacy tools try to make settings look the same for everyone.",
        "**Rights in practice.** Under GDPR a person can ask a company for a copy of the data it holds, to correct it or to delete it, and the company must respond (generally within a month). In the US, COPPA means that a site aimed at children under $13$ must get a parent's permission before collecting their data.",
      ],
      example: [
        "**A privacy checkup.** Open the privacy settings of a social media account: who can see posts (everyone, friends, only you), whether the location is attached to posts, and which apps have access. Making the audience \"friends only\" takes a minute.",
        "**Blocking trackers.** A browser extension or setting that blocks third-party cookies can stop many ads from following you from site to site, although it may break a few pages.",
        "**Photos and location.** Turning off location tagging in the camera app stops photos from carrying GPS coordinates when you share them.",
      ],
      mistakes: [
        "Assuming that deleting a post removes every copy of it.",
        "Believing that data without names is always anonymous.",
        "Accepting every permission an app asks for without checking whether it needs them.",
        "Using the same email and password everywhere, so one data leak links all your accounts.",
        "Treating \"private mode\" as invisible. It only stops your own browser from saving history; websites and your network can still see you.",
        "Giving up because \"they already have everything\". Limiting what you share still reduces the risks.",
      ],
      formulas: [
        "bits to identify one person among $N$: $\\log_2N$ (about $33$ for $8$ billion)",
        "first-party cookie: set by the site you visit; third-party: set by another company",
        "metadata: data about data (who, when, where)",
        "COPPA: under $13$; GDPR: rights to access, correct and delete",
        "share less $\\Rightarrow$ less to leak",
      ],
      deep: {
        intro: [
          "**k-anonymity.** A data set is **$k$-anonymous** if every person's combination of identifying facts matches at least $k$ people. Making the facts less precise (age ranges instead of birth dates, the first three digits of a ZIP code) raises $k$. It helps, but it is not a complete protection against clever linkage.",
          "**Differential privacy.** A stronger idea: the published results should be almost the same whether or not any one person's record is included. Statistics agencies and technology companies use it when releasing data, and the Statistics guide explains how it works mathematically.",
          "**Surveillance and tracking at scale.** Data about large groups can be used for good (traffic planning, health research) or for harm (discrimination, manipulation). Privacy law, company policies and public pressure all shape what is allowed.",
        ],
        key: [
          "**$k$-anonymity:** each combination of facts matches at least $k$ people.",
          "**Differential privacy:** results barely change if one person is added or removed.",
          "**Dual use:** the same data can help or harm.",
        ],
        example: [
          "**Making data less precise.** Replacing exact ages with ranges such as $10$-$19$ and ZIP codes with their first three digits can put at least $20$ people in each group, giving $20$-anonymity.",
          "**Noise.** A published count of $1000$ patients with a condition might be released as $1003$ by adding random noise of a few units, which barely changes the picture but hides any one person.",
          "**Dual use.** Location data from phones helps plan buses, and the same data can reveal where a person lives and works.",
        ],
        mistakes: [
          "Believing $k$-anonymity makes data perfectly safe.",
          "Assuming that large data sets cannot reveal individuals.",
          "Forgetting that new public data can make old \"anonymous\" data identifiable later.",
        ],
        formulas: [
          "$k$-anonymous: every group has at least $k$ people",
          "differential privacy: output nearly unchanged by one person",
          "less precise facts $\\to$ larger groups",
        ],
      },
      quiz: [
        mc("Basics", "Your digital footprint is", "the trail of data you leave online", ["your device's screen size", "your password", "a type of cookie"], "Both deliberate and automatic."),
        mc("Basics", "Metadata is", "data about data, like who, when and where", ["the content of a message only", "a kind of virus", "a strong password"], "It can reveal a lot."),
        mc("Key ideas", "Third-party cookies are", "set by other companies and can follow you across sites", ["set only by the site you visit", "always harmless", "the same as passwords"], "First-party cookies belong to the site."),
        mc("Key ideas", "COPPA protects", "children under $13$", ["teachers", "people over $65$", "all adults"], "It limits data collection from children."),
        mc("Worked examples", "About how many bits of information identify one person among $8$ billion?", "about $33$", ["about $8$", "about $330$", "about $3$"], "$\\log_2(8\\times10^9)$."),
        mc("Worked examples", "A birth date, ZIP code and gender together", "can identify most people in a population", ["identify nobody", "are always private", "are only used for ads"], "About $31$ of the needed $33$ bits."),
        mc("Worked examples", "A flashlight app that asks for your contacts and location", "is asking for permissions it does not need", ["is normal", "cannot work without them", "is required by law"], "Deny what is not needed.", true),
        mc("Theory and proofs", "Removing names from a data set", "does not guarantee anonymity", ["always makes it anonymous", "makes it illegal", "deletes the data"], "Other facts can single people out."),
        mc("Theory and proofs", "Matching an anonymous medical data set to a public voter list is a", "linkage attack", ["backup", "firewall", "DNS lookup"], "Shared facts join the two."),
        mc("Theory and proofs", "Blocking cookies still allows a site to recognize your device by", "fingerprinting from settings like screen size and fonts", ["nothing at all", "your password", "your name"], "Many settings together are distinctive.", true),
        mc("Common mistakes", "Deleting a post you made", "may not remove copies others made", ["removes every copy", "makes it illegal", "tells the world"], "Screenshots and shares persist."),
        mc("Common mistakes", "Private browsing mode", "does not make you invisible to websites or your network", ["hides you from everyone", "blocks all ads", "deletes your accounts"], "It only stops local history."),
        mc("Common mistakes", "\"They already have all my data, so privacy is pointless\" is", "wrong: sharing less still reduces risk", ["correct", "required by GDPR", "a kind of encryption"], "Every extra piece shared adds risk.", true),
        mc("Quick reference", "GDPR gives people the right to", "see, correct and delete their data", ["free internet", "unlimited storage", "ignore all terms"], "A European Union law from $2018$."),
        mc("Quick reference", "Most online ads are targeted using", "your behavior and profile data", ["the weather only", "random chance only", "your handwriting"], "Free services run on advertising."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // The journey of a web request: DNS lookup, connection, request, response.
  const requestJourney = (() => {
    const step = (x, y, n, title, sub, cls) => rect(x, y, 128, 56, cls, 8) + circle(x + 14, y + 14, 10, "fg-solid-a") + text(x + 14, y + 18, String(n), label("fg-ta", "middle", 11)) + text(x + 70, y + 24, title, label("fg-ta", "middle", 12)) + text(x + 70, y + 42, sub, label("fg-tm", "middle", 10));
    return FG.svg(
      step(10, 14, 1, "Ask DNS", "example.com ?", "fg-fill-d") + arrow(138, 42, 176, 42, "fg-ink") +
      step(176, 14, 2, "DNS answers", "203.0.113.7", "fg-fill-d") + arrow(304, 42, 342, 42, "fg-ink") +
      step(342, 14, 3, "Connect", "to 203.0.113.7", "fg-fill-a") +
      line(406, 70, 406, 100, "fg-ink") + arrow(406, 100, 304, 100, "fg-ink") +
      step(176, 76, 4, "Send request", "GET /photos", "fg-fill-b") + arrow(176, 104, 138, 104, "fg-ink") +
      step(10, 76, 5, "Server replies", "page, in packets", "fg-fill-c") +
      text(240, 162, "Your device (client)  ↔  routers  ↔  the web server", label("fg-tm", "middle", 12)) +
      text(240, 184, "Each message is cut into packets that may take different routes", label("fg-tm", "middle", 12)),
      "Five numbered steps of opening a web page: the browser asks DNS for the address of example.com, DNS answers with an IP address, the browser connects, sends an HTTP request and the server replies with the page in packets", { w: 480, h: 198 });
  })();
  // Packets: a file cut into numbered pieces that take different routes and are put back in order.
  const packetRoutes = (() => {
    const packet = (x, y, n) => rect(x, y, 30, 24, "fg-fill-b", 4) + text(x + 15, y + 17, String(n), label("fg-ta", "middle", 12));
    return FG.svg(
      rect(10, 78, 70, 44, "fg-fill-d", 8) + text(45, 98, "Your", label("fg-ta", "middle", 12)) + text(45, 114, "device", label("fg-ta", "middle", 12)) +
      rect(400, 78, 70, 44, "fg-fill-c", 8) + text(435, 98, "Server", label("fg-ta", "middle", 12)) + text(435, 114, "(receiver)", label("fg-tm", "middle", 10)) +
      line(80, 100, 150, 44, "fg-ink") + line(150, 44, 330, 44, "fg-ink") + line(330, 44, 400, 100, "fg-ink") +
      line(80, 100, 150, 156, "fg-ink") + line(150, 156, 330, 156, "fg-ink") + line(330, 156, 400, 100, "fg-ink") +
      packet(180, 32, 1) + packet(225, 32, 3) + packet(270, 32, 4) + packet(180, 144, 2) + packet(240, 144, 5) +
      text(240, 20, "route A", label("fg-tm", "middle", 11)) + text(240, 186, "route B", label("fg-tm", "middle", 11)) +
      text(240, 208, "The receiver puts packets 1, 2, 3, 4, 5 back in order; a 10 MB file is about 6,850 packets", label("fg-tm", "middle", 11)),
      "A file split into five numbered packets, with packets 1, 3 and 4 travelling by one route and 2 and 5 by another, and the receiver reassembling them in order", { w: 480, h: 222 });
  })();
  FIGURES["how-the-internet-works-ip-dns-packets"] = [
    { section: "Key ideas", caption: "Opening a web page takes five steps: a DNS lookup, a connection, a request and a reply.", svg: requestJourney },
    { section: "Worked examples", caption: "A file is cut into numbered packets that may take different routes and are reassembled in order.", svg: packetRoutes },
  ];

  // HTML as a tree, and the CSS box model with its arithmetic.
  const htmlTree = (() => {
    const node = (cx, y, txt, cls = "fg-fill-a", w = 74) => rect(cx - w / 2, y, w, 28, cls, 6) + text(cx, y + 19, txt, label("fg-ta", "middle", 12));
    return FG.svg(
      node(240, 8, "<html>", "fg-fill-d") + line(240, 36, 130, 66, "fg-ink") + line(240, 36, 350, 66, "fg-ink") +
      node(130, 66, "<head>", "fg-fill-a") + node(350, 66, "<body>", "fg-fill-a") +
      line(130, 94, 130, 124, "fg-ink") + node(130, 124, "<title>", "fg-fill-c", 80) +
      line(350, 94, 290, 124, "fg-ink") + line(350, 94, 350, 124, "fg-ink") + line(350, 94, 410, 124, "fg-ink") +
      node(290, 124, "<h1>", "fg-fill-c", 56) + node(350, 124, "<p>", "fg-fill-c", 56) + node(410, 124, "<a>", "fg-fill-c", 56) +
      text(130, 172, "My Page", label("fg-tm", "middle", 11)) + text(290, 172, "Hello", label("fg-tm", "middle", 11)) + text(350, 172, "text", label("fg-tm", "middle", 11)) + text(410, 172, "link", label("fg-tm", "middle", 11)) +
      text(240, 200, "Nested tags form a tree; CSS and JavaScript find parts of the page by their place in it", label("fg-tm", "middle", 11)),
      "A tree of HTML elements: html at the top with head and body as children, title under head, and h1, p and a under body", { w: 480, h: 214 });
  })();
  const boxModel = (() => {
    return FG.svg(
      rect(30, 10, 240, 196, "fg-fill-b", 6) + text(44, 28, "margin 15", label("fg-tm", "start", 11)) +
      rect(52, 34, 196, 150, "fg-fill-d", 4) + text(66, 52, "border 2", label("fg-tm", "start", 11)) +
      rect(58, 58, 184, 120, "fg-fill-a", 4) + text(72, 76, "padding 10", label("fg-tm", "start", 11)) +
      rect(84, 90, 132, 62, "fg-fill-c", 4) + text(150, 118, "content", label("fg-ta", "middle", 13)) + text(150, 136, "width 200", label("fg-tm", "middle", 11)) +
      text(290, 62, "visible box", label("fg-ta", "start", 13)) + text(290, 82, "200 + 2×10 + 2×2", label("fg-t", "start", 12)) + text(290, 100, "= 224 pixels wide", label("fg-ta", "start", 12)) +
      text(290, 138, "with the margin", label("fg-ta", "start", 13)) + text(290, 158, "224 + 2×15", label("fg-t", "start", 12)) + text(290, 176, "= 254 pixels of row", label("fg-ta", "start", 12)),
      "Nested boxes showing the CSS box model: the content in the middle, then padding, border and margin, with the arithmetic for a visible width of 224 pixels and 254 pixels including the margin", { w: 480, h: 220 });
  })();
  FIGURES["html-and-css-basics-web-pages"] = [
    { section: "Key ideas", caption: "HTML tags nest inside each other, forming a tree that the browser draws as a page.", svg: htmlTree },
    { section: "Worked examples", caption: "The box model: add the layers to find out how much room an element takes.", svg: boxModel },
  ];

  // CIA triad and the growth of password possibilities.
  const ciaTriad = (() => {
    // A line between two circle centers that stops at the circles' edges (radius 50).
    const edge = ([x1, y1], [x2, y2]) => {
      const length = Math.hypot(x2 - x1, y2 - y1);
      const [dx, dy] = [(x2 - x1) / length * 50, (y2 - y1) / length * 50];
      return line(x1 + dx, y1 + dy, x2 - dx, y2 - dy, "fg-ink");
    };
    const corner = (cx, cy, title, sub, cls) => circle(cx, cy, 50, cls) + text(cx, cy - 2, title, label("fg-ta", "middle", 12)) + text(cx, cy + 14, sub, label("fg-tm", "middle", 10));
    return FG.svg(
      edge([240, 56], [110, 170]) + edge([240, 56], [370, 170]) + edge([110, 170], [370, 170]) +
      corner(240, 56, "Confidentiality", "who can see it", "fg-fill-a") + corner(110, 170, "Integrity", "not altered", "fg-fill-b") + corner(370, 170, "Availability", "works when needed", "fg-fill-c") +
      text(240, 128, "protect all three", label("fg-ta", "middle", 13)) + text(240, 146, "passwords, updates, backups", label("fg-tm", "middle", 10)),
      "A triangle with confidentiality, integrity and availability at its three corners", { w: 480, h: 236 });
  })();
  const passwordStrength = (() => {
    const rows = [["6-digit PIN", 6, "0.0001 seconds"], ["8 lowercase letters", 11.32, "21 seconds"], ["8 letters and digits", 14.34, "6 hours"], ["12 characters from 94 symbols", 23.68, "1.5 million years"]];
    let inner = text(20, 18, "bar length = log₁₀ of the possibilities", label("fg-tm", "start", 11)) + text(460, 18, "time at 10 billion tries/s", label("fg-tm", "end", 11));
    rows.forEach(([name, logValue, time], i) => {
      const y = 32 + i * 46;
      inner += text(20, y + 14, name, label("fg-t", "start", 12)) + rect(20, y + 20, logValue * 11, 14, i === 3 ? "fg-fill-c" : "fg-fill-a", 3) + text(440, y + 32, time, label("fg-ta", "end", 12));
    });
    inner += text(240, 226, "Each added character multiplies the possibilities", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Bars showing how the number of possible passwords grows from a six digit PIN to twelve random characters, with the time an attacker would need to try them all", { w: 480, h: 240 });
  })();
  FIGURES["cybersecurity-basics-passwords-phishing-encryption"] = [
    { section: "Key ideas", caption: "Security aims to protect confidentiality, integrity and availability together.", svg: ciaTriad },
    { section: "Worked examples", caption: "Length wins: twelve random characters would take about 1.5 million years to guess at 10 billion tries a second.", svg: passwordStrength },
  ];

  // Digital footprint: active and passive data, and the bits needed to single out one person.
  const footprint = (() => {
    const column = (x, title, cls, items) => rect(x, 14, 214, 168, cls, 10) + text(x + 107, 38, title, label("fg-ta", "middle", 13)) + items.map((s, i) => text(x + 16, 66 + i * 24, "• " + s, label("fg-t", "start", 11))).join("");
    return FG.svg(
      column(10, "Data you share (active)", "fg-fill-a", ["posts and photos", "forms and sign-ups", "messages you send", "reviews and comments"]) +
      column(256, "Data collected (passive)", "fg-fill-b", ["cookies and trackers", "location history", "device and IP address", "what you click and watch"]) +
      text(240, 206, "Both make up your digital footprint", label("fg-tm", "middle", 12)),
      "Two columns: data you share on purpose such as posts and forms, and data collected as you use services such as cookies, location and device details", { w: 480, h: 220 });
  })();
  const identityBits = (() => {
    const scale = 12;
    const parts = [["birth date", 14.83, "fg-fill-a"], ["ZIP code", 15.36, "fg-fill-b"], ["gender", 1, "fg-fill-c"]];
    let x = 20, inner = text(20, 22, "bits needed to single out one of 8 billion people: about 33", label("fg-ta", "start", 13));
    inner += rect(20, 40, 33 * scale * 0.88, 34, "fg-box", 4);
    parts.forEach(([name, bits, cls]) => {
      const w = bits * scale * 0.88;
      inner += rect(x, 40, w, 34, cls, 4) + (bits > 3 ? text(x + w / 2, 62, name + " " + bits.toFixed(1), label("fg-ta", "middle", 11)) : "");
      x += w;
    });
    inner += text(x - 6, 92, "gender", label("fg-tc", "end", 11)) + arrow(x - 4, 82, x - 3, 76, "fg-ink");
    inner += text(20, 122, "These three ordinary facts add up to about 31.2 of the 32.9 bits,", label("fg-t", "start", 12)) + text(20, 142, "so they can single out most people even with the name removed.", label("fg-t", "start", 12));
    inner += text(20, 176, "Removing the name is not enough: the other facts still identify you.", label("fg-ta", "start", 12));
    return FG.svg(inner, "A bar showing that birth date, ZIP code and gender together provide about 31 of the roughly 33 bits needed to identify one person among 8 billion", { w: 480, h: 196 });
  })();
  FIGURES["digital-privacy-footprint-tracking-data"] = [
    { section: "Key ideas", caption: "Your footprint includes what you share and what is collected about you.", svg: footprint },
    { section: "Worked examples", caption: "A few ordinary facts together can single out almost anyone, even in data with no names.", svg: identityBits },
  ];
})();
