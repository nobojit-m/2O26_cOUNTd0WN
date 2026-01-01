document.addEventListener('DOMContentLoaded', () => {
    // Configuration: Target is the end of 2026 (Jan 1, 2027)
    const targetDate = new Date('January 1, 2027 00:00:00').getTime();

    // UI Elements
    const elements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
        totalHours: document.getElementById('total-hours'),
        totalMinutes: document.getElementById('total-minutes'),
        totalSeconds: document.getElementById('total-seconds'),
        liveDate: document.getElementById('live-date'),
        historyContainer: document.getElementById('history-container'),
        quoteText: document.getElementById('quote-text'),
        quoteRef: document.getElementById('quote-ref')
    };

    const gitaQuotes = [
        { text: "Thinking about objects, person becomes attached to them, as attachment comes desire and from desire comes anger.", ref: "2.62" },
        { text: "Change is the law of the universe. You can be a millionaire or a pauper in an instant.", ref: "9.33" },
        { text: "We are kept from our goal not by obstacles, but by a clear path to a lesser goal.", ref: "2.47" },
        { text: "Man is made by his belief. As he believes, so he is.", ref: "17.3" },
        { text: "A person can rise through the efforts of his own mind; or draw himself down, in the same manner. Because each person is his own friend or enemy.", ref: "6.5" },
        { text: "The peace of God is with them whose mind and soul are in harmony, who are free from desire and wrath.", ref: "5.26" },
        { text: "You have the right to work, but for the work's sake only. You have no right to the fruits of work.", ref: "2.47" },
        { text: "Calmness, gentleness, silence, self-restraint, and purity: these are the disciplines of the mind.", ref: "17.16" }
    ];

    function updateQuote() {
        const randomIndex = Math.floor(Math.random() * gitaQuotes.length);
        const quote = gitaQuotes[randomIndex];
        elements.quoteText.textContent = `"${quote.text}"`;
        elements.quoteRef.textContent = `— Bhagavad Gita ${quote.ref}`;
    }

    // Historical Events Data (Sample)
    const historicalEvents = {
        "Jan 01": "1801: The United Kingdom of Great Britain and Ireland is formed.",
        "Jan 02": "1492: Reconquista ends as Granada is surrendered to Spain.",
        "Jan 03": "1959: Alaska is admitted as the 49th U.S. state.",
        "Jan 04": "1643: Birth of Isaac Newton, English mathematician and physicist.",
        "Jan 05": "1914: Ford Motor Company announces an eight-hour workday.",
        "Jan 06": "1912: New Mexico is admitted as the 47th U.S. state.",
        "Jan 07": "1610: Galileo Galilei makes his first observation of Jupiter's moons.",
        "Jan 08": "1815: Battle of New Orleans, final major battle of the War of 1812.",
        "Jan 09": "2007: Steve Jobs unveils the first iPhone at Macworld.",
        "Jan 10": "1920: The League of Nations is established as the Treaty of Versailles takes effect.",
        "Jan 11": "1922: First insulin injection used to treat diabetes.",
        "Jan 12": "1908: A wireless message is sent from the Eiffel Tower for the first time.",
        "Jan 13": "1910: The first public radio broadcast takes place in New York City.",
        "Jan 14": "1784: The United States ratifies the Treaty of Paris, ending the Revolutionary War.",
        "Jan 15": "1759: The British Museum opens its doors to the public.",
        "Jan 16": "1919: The 18th Amendment (Prohibition) is ratified in the U.S.",
        "Jan 17": "1706: Birth of Benjamin Franklin, American statesman and scientist.",
        "Jan 18": "1911: First successful aircraft landing on a ship deck (USS Pennsylvania).",
        "Jan 19": "1883: Thomas Edison's first overhead electric lighting system begins service.",
        "Jan 20": "1981: Ronald Reagan is inaugurated; Iran releases 52 U.S. hostages.",
        "Jan 21": "1793: King Louis XVI of France is executed by guillotine.",
        "Jan 22": "1901: Queen Victoria dies after a 63-year reign.",
        "Jan 23": "1556: The Shaanxi earthquake, history's deadliest, kills 830,000.",
        "Jan 24": "1848: Gold is discovered at Sutter's Mill, sparking the California Gold Rush.",
        "Jan 25": "1924: The first Winter Olympics opens in Chamonix, France.",
        "Jan 26": "1788: The British First Fleet arrives at Sydney Cove to establish a penal colony.",
        "Jan 27": "1945: The Red Army liberates the Auschwitz concentration camp.",
        "Jan 28": "1986: Space Shuttle Challenger disintegrates shortly after liftoff.",
        "Jan 29": "1886: Karl Benz patents the first successful gasoline-powered automobile.",
        "Jan 30": "1948: Mahatma Gandhi is assassinated by Nathuram Godse.",
        "Jan 31": "1958: The U.S. launches Explorer 1, its first successful satellite.",
        "Feb 01": "1884: The first volume of the Oxford English Dictionary is published.",
        "Feb 02": "1848: Treaty of Guadalupe Hidalgo ends the Mexican-American War.",
        "Feb 03": "1966: Soviet Union's Luna 9 becomes the first spacecraft to soft-land on the Moon.",
        "Feb 04": "2004: Facebook (then TheFacebook.com) is launched by Mark Zuckerberg.",
        "Feb 05": "1919: United Artists is formed by Chaplin, Pickford, Fairbanks, and Griffith.",
        "Feb 06": "1952: Elizabeth II becomes Queen of the United Kingdom.",
        "Feb 07": "1964: The Beatles arrive in the United States for the first time.",
        "Feb 08": "1924: The first execution by lethal gas in the United States.",
        "Feb 09": "1895: William G. Morgan creates the game of Volleyball.",
        "Feb 10": "1996: IBM's Deep Blue defeats Garry Kasparov at chess for the first time.",
        "Feb 11": "1990: Nelson Mandela is released from Victor Verster Prison.",
        "Feb 12": "1809: Birth of Abraham Lincoln and Charles Darwin.",
        "Feb 13": "1633: Galileo Galilei arrives in Rome for trial before the Inquisition.",
        "Feb 14": "1946: ENIAC, the first general-purpose electronic computer, is dedicated.",
        "Feb 15": "2005: YouTube is launched by three former PayPal employees.",
        "Feb 16": "1923: Howard Carter opens the burial chamber of Tutankhamun.",
        "Feb 17": "1867: The first ship passes through the Suez Canal.",
        "Feb 18": "1930: Clyde Tombaugh discovers Pluto while studying photographs.",
        "Feb 19": "1473: Birth of Nicolaus Copernicus, Polish astronomer.",
        "Feb 20": "1962: John Glenn becomes the first American to orbit the Earth.",
        "Feb 21": "1848: The Communist Manifesto is published by Marx and Engels.",
        "Feb 22": "1732: Birth of George Washington, first U.S. President.",
        "Feb 23": "1954: The first mass inoculation of children against polio begins.",
        "Feb 24": "1582: Pope Gregory XIII announces the Gregorian calendar.",
        "Feb 25": "1964: Cassius Clay (Muhammad Ali) defeats Sonny Liston for title.",
        "Feb 26": "1993: A truck bomb explodes in the World Trade Center parking garage.",
        "Feb 27": "1933: The Reichstag building in Berlin is set on fire.",
        "Feb 28": "1953: James Watson and Francis Crick announce the discovery of DNA structure.",
        "Mar 01": "1872: Yellowstone becomes the world's first National Park.",
        "Mar 02": "1969: The Concorde makes its first test flight.",
        "Mar 03": "1915: NACA (the predecessor to NASA) is founded.",
        "Mar 04": "1789: The first United States Congress meets in New York City.",
        "Mar 05": "1946: Winston Churchill delivers his 'Iron Curtain' speech.",
        "Mar 10": "1876: Alexander Graham Bell makes the first successful telephone call.",
        "Mar 12": "1930: Mahatma Gandhi starts the Salt March to the sea.",
        "Mar 14": "1879: Birth of Albert Einstein, German-born physicist.",
        "Apr 12": "1961: Yuri Gagarin becomes the first human in outer space.",
        "Apr 15": "1912: The RMS Titanic sinks in the North Atlantic.",
        "May 08": "1945: VE Day marks the end of WWII in Europe.",
        "Jul 20": "1969: Neil Armstrong and Buzz Aldrin land on the Moon.",
        "Aug 06": "1945: The first atomic bomb is dropped on Hiroshima.",
        "Sep 11": "2001: Terrorist attacks on the World Trade Center and Pentagon.",
        "Oct 24": "1945: The United Nations is officially established.",
        "Nov 09": "1989: The Berlin Wall begins to fall.",
        "Dec 17": "1903: Wright brothers make the first powered flight.",
        "Dec 31": "1999: The Panama Canal is officially handed over to Panama."
    };

    /**
     * Update Countdown
     */
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            document.querySelector('.glitch-text').textContent = "2026 HAS CONCLUDED";
            return;
        }

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        const th = Math.floor(distance / (1000 * 60 * 60));
        const tm = Math.floor(distance / (1000 * 60));
        const ts = Math.floor(distance / 1000);

        elements.days.textContent = d.toString().padStart(3, '0');
        elements.hours.textContent = h.toString().padStart(2, '0');
        elements.minutes.textContent = m.toString().padStart(2, '0');
        elements.seconds.textContent = s.toString().padStart(2, '0');

        elements.totalHours.textContent = th.toLocaleString();
        elements.totalMinutes.textContent = tm.toLocaleString();
        elements.totalSeconds.textContent = ts.toLocaleString();

        const todayDisplay = new Date();
        const options = { month: 'short', day: '2-digit', year: 'numeric' };
        elements.liveDate.textContent = todayDisplay.toLocaleDateString('en-US', options).toUpperCase();
    }

    /**
     * Generate History Grid (365 days of 2026)
     */
    function generateHistory() {
        const startDate = new Date('January 1, 2026');
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 365; i++) {
            const currentDay = new Date(startDate);
            currentDay.setDate(startDate.getDate() + i);

            const card = document.createElement('div');
            card.className = 'day-card';

            if (currentDay < today) {
                card.classList.add('passed');
            } else if (currentDay.getTime() === today.getTime()) {
                card.classList.add('today');
            }

            const month = currentDay.toLocaleDateString('en-US', { month: 'short' });
            const dayNum = currentDay.getDate();
            const dateKey = `${month} ${dayNum.toString().padStart(2, '0')}`;

            // Get historical event or default string
            const event = historicalEvents[dateKey] || "Significant discovery/event pending in the historical archives for this specific date.";

            card.innerHTML = `
                <div class="day-info">
                    <span class="day-month">${month}</span>
                    <span class="day-label">Day ${dayNum}</span>
                </div>
                <div class="day-event">${event}</div>
                <span class="day-num">${(i + 1).toString().padStart(3, '0')}</span>
            `;

            card.addEventListener('click', () => {
                const status = card.classList.contains('passed') ? 'HISTORY' :
                    card.classList.contains('today') ? 'PRESENT' : 'FUTURE';
                console.log(`Analyzing Day ${i + 1}: ${currentDay.toDateString()} [${status}]`);
            });

            elements.historyContainer.appendChild(card);
        }
    }

    const timerInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
    generateHistory();
    updateQuote();
    setInterval(updateQuote, 10000); // Change quote every 10 seconds

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        const orb1 = document.getElementById('orb-1');
        const orb2 = document.getElementById('orb-2');
        if (orb1) orb1.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px)`;
        if (orb2) orb2.style.transform = `translate(${-x * 0.05}px, ${-y * 0.05}px)`;
    });
});
