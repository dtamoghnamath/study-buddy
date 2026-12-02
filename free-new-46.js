// Free-response questions for guides added after the first library (batch 46: computer science, high school, the internet and the web).

(() => {
  // Fenced blocks (one string per line); the page draws them as <pre> blocks.
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const html = (...lines) => block("html", ...lines);
  const css = (...lines) => block("css", ...lines);

  Object.assign(FREE_RESPONSE, {
    "how-the-internet-works-ip-dns-packets": [
      fr(
        "A student downloads a $25$ MB video from a server $8000$ km away over a $50$ Mb/s connection. (a) How long does the download take at full speed? (b) About how many packets are needed if each carries $1460$ bytes? (c) What is the smallest possible round-trip time to the server, using $200{,}000$ km/s for light in fiber? (d) A page needs $6$ requests one after another; what delay does latency alone add? (e) Write the IPv4 address `10.0.0.5` in binary.",
        "**(a)** $25$ MB is $25\\times8=200$ megabits. At $50$ Mb/s, $\\frac{200}{50}=4$ seconds.",
        "**(b)** $25{,}000{,}000\\div1460=17{,}123.3$, so $17{,}124$ packets are needed (the last one is only partly full).",
        "**(c)** One way is $\\frac{8000}{200{,}000}=0.04$ s, $40$ ms, so the round trip is at least $80$ ms. No faster hardware can beat the speed of light.",
        "**(d)** $6\\times80=480$ ms, almost half a second, before any downloading. This is why websites use nearby servers and send several requests at once.",
        "**(e)** Each number is one byte: $10=00001010$, $0=00000000$, $0=00000000$, $5=00000101$. So `10.0.0.5` is `00001010.00000000.00000000.00000101`.",
      ),
      fr(
        "You type `https://www.school.org/library/books.html` into a browser. (a) Name each part of the address. (b) List in order what happens until the page appears. (c) Why might the second visit to the page start sooner? (d) A gamer and a person downloading movies both say their internet is \"slow\". Which property of the connection matters most to each?",
        "**(a)** `https` is the protocol (encrypted HTTP); `www.school.org` is the host name; `/library/books.html` is the path to the page. (The port, $443$, is implied.)",
        "**(b)** The browser asks DNS for the IP address of `www.school.org`; it opens a connection to that address; it sends a request for `/library/books.html`; the server replies with the page, split into packets; TCP puts the packets in order; the browser draws the page and asks for the images and style files it mentions.",
        "**(c)** The DNS answer may be **cached**, so no lookup is needed, and the browser may also keep copies of images and style files, so fewer packets must travel.",
        "**(d)** The gamer cares most about **latency** (delay), since every action must go to the server and back quickly. The movie downloader cares about **bandwidth** (data per second), since the file is large. A connection can be good at one and poor at the other.",
      ),
    ],
    "html-and-css-basics-web-pages": [
      fr(
        "(a) Write HTML for a page titled \"My Hobbies\" with a main heading, a short paragraph and a bulleted list of two hobbies. (b) A box has `width: 150px`, `padding: 12px`, `border: 3px` and `margin: 10px`. How wide is the visible box, and how much room does it take in a row? (c) Why should an image have `alt` text?",
        "**(a)**\n" + html("<!DOCTYPE html>", "<html>", "  <head>", "    <title>My Hobbies</title>", "  </head>", "  <body>", "    <h1>My Hobbies</h1>", "    <p>These are things I enjoy.</p>", "    <ul>", "      <li>Chess</li>", "      <li>Cycling</li>", "    </ul>", "  </body>", "</html>"),
        "**(b)** The visible box is $150+2\\cdot12+2\\cdot3=180$ pixels wide. With the margin on both sides it takes $180+2\\cdot10=200$ pixels of the row.",
        "**(c)** Screen readers read `alt` aloud for people who cannot see the picture, and the text is shown if the image fails to load. Search engines also use it to understand the image.",
      ),
      fr(
        "A stylesheet contains:\n" + css("p { color: black; }", ".warn { color: red; }", "#title { color: blue; }", "p { font-size: 16px; }") + "(a) What color is `<p class='warn'>`? (b) And `<p class='warn' id='title'>`? (c) Why? (d) What colors are `#FF8000` and `#00FF00`?",
        "**(a)** Red: the class `.warn` is more specific than the tag `p`, so it wins over `p { color: black; }`.",
        "**(b)** Blue: an id is more specific than a class, so `#title` wins.",
        "**(c)** When rules conflict, the more specific selector wins (id, then class, then tag), and for equal specificity the later rule wins. The last `p` rule does not conflict, because it sets a different property (`font-size`), so the paragraph also gets $16$ pixel text.",
        "**(d)** `#FF8000` has red $\\text{FF}=255$, green $\\text{80}=128$ and blue $0$, an orange. `#00FF00` has only green at full strength, so it is bright green.",
      ),
    ],
    "cybersecurity-basics-passwords-phishing-encryption": [
      fr(
        "An attacker can try $10^{10}$ guesses per second. (a) How long to try every password of $10$ random lowercase letters? (b) A passphrase of $4$ random words from a list of $7776$ words has how many possibilities, and how long would it take? (c) What about $6$ words? (d) Decrypt WKLV LV IXQ, which was encrypted with a Caesar shift of $3$.",
        "**(a)** $26^{10}=141{,}167{,}095{,}653{,}376\\approx1.4\\times10^{14}$ passwords. At $10^{10}$ per second that is $\\approx14{,}100$ seconds, about $3.9$ hours.",
        "**(b)** $7776^4\\approx3.7\\times10^{15}$ possibilities, which takes $\\approx3.7\\times10^{5}$ seconds, about $4.2$ days.",
        "**(c)** $7776^6\\approx2.2\\times10^{23}$ possibilities, taking $\\approx2.2\\times10^{13}$ seconds, about $700{,}000$ years. Each extra word multiplies the work by $7776$, and a phrase is easy to remember.",
        "**(d)** Shift each letter back by $3$: W to T, K to H, L to I, V to S, so \"THIS IS FUN\". There are only $25$ possible shifts, so a Caesar cipher is easy to break by trying them all.",
      ),
      fr(
        "You get this email: \"URGENT: Your school account will be deleted in $12$ hours. Confirm your password at the link below.\" from `helpdesk@sch00l-support.net`. (a) List four warning signs. (b) What should you do? (c) Explain how multi-factor authentication would protect you if you did enter your password on a fake site. (d) Describe a $3$-$2$-$1$ backup plan for your coursework.",
        "**(a)** Urgency and a threat (deleted in $12$ hours); a request for your password (a real school will not ask); a lookalike sender address (`sch00l` with zeros instead of letters, and not the school's real domain); and a link instead of directions to a site you already know.",
        "**(b)** Do not click or reply. Go to the school's website by typing its address, or ask the school's IT office, and report the message as phishing.",
        "**(c)** The thief has your password but not your second factor (a code from your phone or a security key). The code changes every $30$ seconds and has $10^6$ possibilities, and the thief gets only a few tries, so the stolen password alone does not let them in. (You should still change the password.)",
        "**(d)** Keep $3$ copies of your work (the working file plus two backups), on $2$ kinds of storage (such as your laptop and a USB drive), with $1$ copy somewhere else (a cloud folder). Then one failure, such as a stolen laptop or ransomware, does not lose everything.",
      ),
    ],
    "digital-privacy-footprint-tracking-data": [
      fr(
        "A school has $1200$ students. An \"anonymous\" survey file removes names but keeps each student's grade level ($4$ possible values) and birthday (day and month, $365$ possible values). (a) About how many bits are needed to single out one student? (b) How many bits do the two facts supply? (c) What does this suggest about how anonymous the file is? (d) Suggest two ways to make the file safer.",
        "**(a)** $\\log_2(1200)\\approx10.2$ bits.",
        "**(b)** Grade level gives $\\log_2 4=2$ bits and birthday gives $\\log_2 365\\approx8.5$ bits: about $10.5$ bits in all, which is $4\\times365=1460$ different combinations for $1200$ students.",
        "**(c)** The combinations outnumber the students, so many students have a combination that **nobody else** shares. The file is far from anonymous: anyone who knows a classmate's grade and birthday can find their row.",
        "**(d)** Make the facts less precise (birth month instead of the exact day, or an age range), remove facts that are not needed, report only group results for groups of at least a minimum size, or release results with added random noise (differential privacy).",
      ),
      fr(
        "(a) What is the difference between a first-party and a third-party cookie? (b) A site blocks third-party cookies, but still seems to recognize a visitor using their screen size, fonts, language and browser version. What is this called? If each of $4$ settings splits people into $8$ equal groups, how many groups do they make, and how many people share a group in a population of $100{,}000$? (c) Why is deleting an embarrassing post not a guarantee that it is gone? (d) A calculator app asks for your camera, contacts and location. What do you do?",
        "**(a)** A **first-party** cookie is set by the site you are visiting, for example to keep you logged in. A **third-party** cookie is set by another company whose content is embedded in the page (an ad or tracker), and it can recognize you across all the sites that embed it.",
        "**(b)** This is **fingerprinting**. The four settings together give $8^4=4096$ groups, so in a population of $100{,}000$ about $\\frac{100{,}000}{4096}\\approx24$ people share each group. Adding a few more settings quickly narrows this to one device, so blocking cookies alone does not stop recognition.",
        "**(c)** Other people may already have copied, shared or taken screenshots of it, and websites and archives may keep copies. Deleting removes your own copy only, so think before posting.",
        "**(d)** A calculator needs none of those permissions, so deny them (or choose a different app). The request is a warning sign that the app collects data it does not need.",
      ),
    ],
  });
})();
